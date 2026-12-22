"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import Link from "next/link";

type SharedProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
  ariaLabel?: string;
};

type MagneticButtonProps = SharedProps &
  (
    | { href: string; external?: boolean; onClick?: () => void; type?: never; disabled?: never }
    | { href?: never; external?: never; onClick?: () => void; type?: "button" | "submit" | "reset"; disabled?: boolean }
  );

export function MagneticButton({
  children,
  className = "",
  strength = 0.22,
  ariaLabel,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  };

  const innerClass = `inline-flex items-center justify-center gap-2 transition-transform duration-200 ease-out will-change-transform ${className}`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-flex transition-transform duration-200 ease-out will-change-transform"
    >
      {"href" in rest && rest.href ? (
        rest.external ? (
          <a
            href={rest.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            onClick={rest.onClick}
            className={innerClass}
          >
            {children}
          </a>
        ) : (
          <Link
            href={rest.href}
            aria-label={ariaLabel}
            onClick={rest.onClick}
            className={innerClass}
          >
            {children}
          </Link>
        )
      ) : (
        <button
          type={rest.type ?? "button"}
          disabled={rest.disabled}
          onClick={rest.onClick}
          aria-label={ariaLabel}
          className={innerClass}
        >
          {children}
        </button>
      )}
    </div>
  );
}
