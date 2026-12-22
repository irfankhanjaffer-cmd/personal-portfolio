"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type ParticleData = {
  target: Float32Array;
  scattered: Float32Array;
  network: Float32Array;
  colors: Float32Array;
  count: number;
  hasPhoto: boolean;
};

/**
 * Generates a sculptural 3D signal portrait silhouette fallback
 * when /images/portrait.jpg is not yet placed in public/images/.
 */
function buildProceduralSignalPortrait(count: number): ParticleData {
  const target = new Float32Array(count * 3);
  const scattered = new Float32Array(count * 3);
  const network = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const cCream = new THREE.Color("#F4F1EA");
  const cAqua = new THREE.Color("#6EE7F9");
  const cIris = new THREE.Color("#7C5CFF");
  const cCoral = new THREE.Color("#FF5C39");
  const tempColor = new THREE.Color();

  let i = 0;
  while (i < count) {
    const r = Math.random();
    let x = 0;
    let y = 0;
    let z = 0;
    let isEdge = false;

    if (r < 0.56) {
      // Sculpted head ellipsoid with subtle facial plane relief
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      const rx = 0.86;
      const ry = 1.08;
      const rz = 0.78;
      x = Math.sin(v) * Math.cos(u) * rx;
      y = Math.cos(v) * ry + 0.34;
      z = Math.sin(v) * Math.sin(u) * rz;

      // Subtle brow / nose bridge / cheekbone signal relief on front hemisphere
      if (z > 0.15) {
        const nose = Math.exp(-Math.pow(x * 7.5, 2) - Math.pow((y - 0.32) * 3.8, 2));
        const brow = Math.exp(-Math.pow((y - 0.58) * 10, 2)) * Math.exp(-Math.pow(x * 2.2, 2));
        const eyeL = Math.exp(-Math.pow((x + 0.28) * 9, 2) - Math.pow((y - 0.44) * 11, 2));
        const eyeR = Math.exp(-Math.pow((x - 0.28) * 9, 2) - Math.pow((y - 0.44) * 11, 2));
        z += nose * 0.2 + brow * 0.08 - (eyeL + eyeR) * 0.14;
      }

      // Bias slightly toward front view
      if (z < -0.35 && Math.random() < 0.6) continue;
      tempColor.copy(cCream).lerp(cAqua, Math.max(0, (x + 1) * 0.18));
    } else if (r < 0.78) {
      // Neck & shoulders contour
      const t = Math.random();
      if (t < 0.28) {
        const a = Math.random() * Math.PI * 2;
        x = Math.cos(a) * 0.34;
        y = -0.68 - Math.random() * 0.45;
        z = Math.sin(a) * 0.32;
        tempColor.copy(cCream).multiplyScalar(0.8);
      } else {
        const sx = (Math.random() - 0.5) * 3.1;
        const shoulderCurve = -1.06 - Math.pow(sx * 0.68, 2) * 0.45;
        x = sx;
        y = shoulderCurve - Math.random() * 0.65;
        z = (Math.random() - 0.5) * 0.65 - Math.abs(sx) * 0.12;
        tempColor.copy(cIris).lerp(cCream, 0.48);
      }
    } else {
      // Outer orbital data halo ("Signal from Noise")
      const ring = i % 3;
      const angle = Math.random() * Math.PI * 2;
      const rad = 1.75 + ring * 0.32 + (Math.random() - 0.5) * 0.06;
      x = Math.cos(angle) * rad;
      y = Math.sin(angle) * rad * 0.88 + 0.08;
      z = Math.sin(angle * 2 + ring) * 0.35 - 0.25;
      isEdge = true;
      tempColor.copy(ring === 0 ? cAqua : ring === 1 ? cIris : cCoral);
    }

    target[i * 3] = x;
    target[i * 3 + 1] = y;
    target[i * 3 + 2] = z;

    // Initial scattered cloud before assembly
    const sTheta = Math.random() * Math.PI * 2;
    const sPhi = Math.acos(2 * Math.random() - 1);
    const sRad = 3.2 + Math.random() * 3.8;
    scattered[i * 3] = Math.sin(sPhi) * Math.cos(sTheta) * sRad;
    scattered[i * 3 + 1] = Math.cos(sPhi) * sRad * 0.7;
    scattered[i * 3 + 2] = Math.sin(sPhi) * Math.sin(sTheta) * sRad * 0.6;

    // Dissolved network state on scroll
    const col = (i % 16) - 7.5;
    const row = Math.floor(i / 16) % 12 - 5.5;
    network[i * 3] = col * 0.48 + (Math.random() - 0.5) * 0.45;
    network[i * 3 + 1] = row * 0.38 + (Math.random() - 0.5) * 0.45;
    network[i * 3 + 2] = (Math.sin(col * 0.6) + Math.cos(row * 0.6)) * 0.85;

    if (isEdge && Math.random() < 0.25) tempColor.copy(cCoral);
    colors[i * 3] = tempColor.r;
    colors[i * 3 + 1] = tempColor.g;
    colors[i * 3 + 2] = tempColor.b;

    i += 1;
  }

  return { target, scattered, network, colors, count, hasPhoto: false };
}

/**
 * Samples pixels from /images/portrait.jpg if present so Irfan's real face
 * becomes the WebGL particle portrait.
 */
function sampleImagePortrait(
  img: HTMLImageElement,
  isMobile: boolean
): ParticleData {
  const cols = isMobile ? 74 : 118;
  const rows = Math.round(cols * (img.naturalHeight / img.naturalWidth || 1.15));
  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext("2d");
  if (!ctx) return buildProceduralSignalPortrait(isMobile ? 2200 : 4800);

  ctx.drawImage(img, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);

  const pts: { x: number; y: number; z: number; r: number; g: number; b: number }[] = [];
  const scale = 3.2;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const idx = (y * cols + x) * 4;
      const r = data[idx] / 255;
      const g = data[idx + 1] / 255;
      const b = data[idx + 2] / 255;
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      // Skip deep dark background pixels cleanly
      if (lum < 0.09) continue;

      const px = (x / cols - 0.5) * scale;
      const py = -(y / rows - 0.5) * scale * (rows / cols);
      const pz = (lum - 0.5) * 0.95;

      // Slight editorial cream + aqua tint so it integrates into #07070A
      pts.push({
        x: px,
        y: py,
        z: pz,
        r: Math.min(1, r * 0.9 + 0.14),
        g: Math.min(1, g * 0.9 + 0.12),
        b: Math.min(1, b * 0.9 + 0.16),
      });
    }
  }

  const count = pts.length;
  const target = new Float32Array(count * 3);
  const scattered = new Float32Array(count * 3);
  const network = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const p = pts[i];
    target[i * 3] = p.x;
    target[i * 3 + 1] = p.y;
    target[i * 3 + 2] = p.z;

    const a = Math.random() * Math.PI * 2;
    const rad = 2.8 + Math.random() * 3.4;
    scattered[i * 3] = Math.cos(a) * rad;
    scattered[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
    scattered[i * 3 + 2] = Math.sin(a) * rad * 0.7;

    network[i * 3] = p.x * 2.1 + (Math.random() - 0.5) * 0.5;
    network[i * 3 + 1] = p.y * 1.8 + (Math.random() - 0.5) * 0.5;
    network[i * 3 + 2] = Math.sin(p.x * 1.4) * 1.1;

    colors[i * 3] = p.r;
    colors[i * 3 + 1] = p.g;
    colors[i * 3 + 2] = p.b;
  }

  return { target, scattered, network, colors, count, hasPhoto: true };
}

function ParticleCloud({
  data,
  scrollRef,
  reducedMotion,
}: {
  data: ParticleData;
  scrollRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const assemblyRef = useRef(reducedMotion ? 1 : 0);
  const pointerSmooth = useRef(new THREE.Vector2(0, 0));

  const currentPositions = useMemo(() => new Float32Array(data.count * 3), [data.count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const initial = reducedMotion ? data.target : data.scattered;
    currentPositions.set(initial);
    geo.setAttribute("position", new THREE.BufferAttribute(currentPositions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(data.colors, 3));
    return geo;
  }, [data, currentPositions, reducedMotion]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const dt = Math.min(delta, 0.05);
    if (!reducedMotion && assemblyRef.current < 1) {
      assemblyRef.current = Math.min(1, assemblyRef.current + dt * 0.85);
    }

    // Ease-out cubic assembly
    const easeA = 1 - Math.pow(1 - assemblyRef.current, 3);
    const dissolve = reducedMotion ? 0 : Math.min(1, Math.max(0, scrollRef.current));

    pointerSmooth.current.lerp(state.pointer, 0.08);
    const px = pointerSmooth.current.x * 2.2;
    const py = pointerSmooth.current.y * 1.8;
    const t = state.clock.elapsedTime;

    const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < data.count; i++) {
      const i3 = i * 3;
      const sx = data.scattered[i3];
      const sy = data.scattered[i3 + 1];
      const sz = data.scattered[i3 + 2];

      const tx = data.target[i3];
      const ty = data.target[i3 + 1];
      const tz = data.target[i3 + 2];

      const nx = data.network[i3];
      const ny = data.network[i3 + 1];
      const nz = data.network[i3 + 2];

      let x = sx + (tx - sx) * easeA;
      let y = sy + (ty - sy) * easeA;
      let z = sz + (tz - sz) * easeA;

      // Blend smoothly into network lattice on scroll
      if (dissolve > 0.001) {
        x = x + (nx - x) * dissolve;
        y = y + (ny - y) * dissolve;
        z = z + (nz - z) * dissolve;
      }

      // Gentle breathing noise when assembled
      if (!reducedMotion) {
        const wave = Math.sin(t * 1.15 + i * 0.03) * 0.018;
        x += wave;
        y += Math.cos(t * 0.9 + i * 0.025) * 0.018;

        // Subtle pointer repulsion
        const dx = x - px;
        const dy = y - py;
        const distSq = dx * dx + dy * dy;
        if (distSq < 0.72 && distSq > 0.0001) {
          const force = (0.72 - distSq) * 0.24;
          const inv = 1 / Math.sqrt(distSq);
          x += dx * inv * force;
          y += dy * inv * force;
          z += force * 0.35;
        }
      }

      arr[i3] = x;
      arr[i3 + 1] = y;
      arr[i3 + 2] = z;
    }

    posAttr.needsUpdate = true;

    // Gentle parallax rotation
    if (!reducedMotion) {
      pts.rotation.y = THREE.MathUtils.lerp(
        pts.rotation.y,
        pointerSmooth.current.x * 0.22 + dissolve * 0.35,
        0.06
      );
      pts.rotation.x = THREE.MathUtils.lerp(
        pts.rotation.x,
        -pointerSmooth.current.y * 0.14,
        0.06
      );
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={data.hasPhoto ? 0.038 : 0.044}
        vertexColors
        transparent
        opacity={0.92}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

export function HeroParticlePortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const [data, setData] = useState<ParticleData | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mobile = window.innerWidth < 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduced);

    // Check WebGL availability
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      if (!gl) {
        setWebglFailed(true);
        return;
      }
    } catch {
      setWebglFailed(true);
      return;
    }

    // Attempt to load /images/portrait.jpg; otherwise build procedural signal bust
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      setData(sampleImagePortrait(img, mobile));
    };
    img.onerror = () => {
      if (!active) return;
      setData(buildProceduralSignalPortrait(mobile ? 2100 : 4600));
    };
    img.src = "/images/portrait.jpg";

    return () => {
      active = false;
    };
  }, []);

  // Scroll dissolve progress
  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 800;
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / (vh * 0.9)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pause rendering when scrolled offscreen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (webglFailed) {
    return (
      <div
        ref={containerRef}
        className="relative flex aspect-[4/5] w-full max-w-[460px] items-center justify-center overflow-hidden rounded-3xl border border-[rgba(244,241,234,0.1)] bg-[#111119]"
      >
        <img
          src="/images/portrait.jpg"
          alt="Irfan Khan J portrait"
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        <span className="font-display text-6xl font-bold tracking-tighter text-[#F4F1EA]/25">
          IK
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/5] w-full max-w-[480px] select-none sm:aspect-square lg:max-w-[540px]"
      aria-label="Interactive particle portrait representing turning raw data into signal"
    >
      {/* Subtle radial vignette grounding the particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(110,231,249,0.08)_0%,rgba(124,92,255,0.05)_38%,transparent_72%)]"
      />

      {data && (
        <Canvas
          frameloop={isVisible ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.1, 4.6], fov: 44 }}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setWebglFailed(true);
            });
          }}
        >
          <ParticleCloud
            data={data}
            scrollRef={scrollRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      )}

      {data && !data.hasPhoto && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[rgba(244,241,234,0.1)] bg-[#07070A]/75 px-3 py-1 backdrop-blur-md">
          <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-[#A3A1AD]">
            Signal Portrait · Interactive WebGL
          </span>
        </div>
      )}
    </div>
  );
}
