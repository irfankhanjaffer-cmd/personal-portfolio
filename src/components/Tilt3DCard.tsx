"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";

export function Tilt3DCard({
  children,
  className = "",
  glowColor = "rgba(0, 229, 255, 0.22)",
  maxTilt = 7,
}: {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );
  const [sheen, setSheen] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = -(py - 0.5) * maxTilt * 2;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`
    );
    setSheen({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleLeave = () => {
    setTransform(
      "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
    );
    setSheen((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform }}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {/* Dynamic holographic sheen following pointer on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: sheen.opacity,
          background: `radial-gradient(360px circle at ${sheen.x}% ${sheen.y}%, ${glowColor}, transparent 68%)`,
        }}
      />
      {children}
    </div>
  );
}
