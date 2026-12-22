"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function DataCoreMesh({
  accentColor,
  reducedMotion,
}: {
  accentColor: string;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreMatRef = useRef<THREE.PointsMaterial>(null);
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const targetColor = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  const { positions, geometry } = useMemo(() => {
    const count = 900;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Fibonacci sphere distribution for balanced data nodes
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      const shell = i % 5 === 0 ? 1.62 : 1.18 + (Math.random() - 0.5) * 0.08;
      pos[i * 3] = Math.cos(theta) * radiusAtY * shell;
      pos[i * 3 + 1] = y * shell;
      pos[i * 3 + 2] = Math.sin(theta) * radiusAtY * shell;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return { positions: pos, geometry: geo };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry, positions]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += dt * 0.22;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.14;
    }
    if (coreMatRef.current) {
      coreMatRef.current.color.lerp(targetColor, 0.08);
    }
    if (wireMatRef.current) {
      wireMatRef.current.color.lerp(targetColor, 0.08);
    }
  });

  return (
    <group ref={groupRef}>
      <points geometry={geometry}>
        <pointsMaterial
          ref={coreMatRef}
          color={accentColor}
          size={0.048}
          transparent
          opacity={0.92}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      <mesh>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshBasicMaterial
          ref={wireMatRef}
          color={accentColor}
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.2, 0.3, 0]}>
        <torusGeometry args={[1.68, 0.008, 8, 96]} />
        <meshBasicMaterial color="#F4F1EA" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

export function SkillDataCore({ accentColor }: { accentColor: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") || c.getContext("webgl"))) {
        setWebglFailed(true);
      }
    } catch {
      setWebglFailed(true);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (webglFailed) {
    return (
      <div className="flex aspect-square w-full max-w-[360px] items-center justify-center rounded-full border border-[rgba(244,241,234,0.12)] bg-[#111119]">
        <div
          className="h-32 w-32 rounded-full border-2 transition-colors duration-300"
          style={{ borderColor: accentColor }}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-square w-full max-w-[400px]"
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-10 rounded-full opacity-25 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: accentColor }}
      />
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.4], fov: 42 }}
        gl={{ antialias: false, alpha: true }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setWebglFailed(true);
          });
        }}
      >
        <DataCoreMesh accentColor={accentColor} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
