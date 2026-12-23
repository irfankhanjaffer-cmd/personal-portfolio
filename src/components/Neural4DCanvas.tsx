"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "tesseract" | "neural" | "signal";

const MODES: { id: Mode; label: string; color: string }[] = [
  { id: "tesseract", label: "4D Cube", color: "#00E5FF" },
  { id: "neural", label: "AI Net", color: "#9B5CFF" },
  { id: "signal", label: "IK Core", color: "#FF4D7D" },
];

type Vec4 = [number, number, number, number];

// 16 vertices of a true 4D Hypercube (Tesseract)
const TESSERACT_VERTS: Vec4[] = [];
for (let i = 0; i < 16; i++) {
  TESSERACT_VERTS.push([
    i & 1 ? 1 : -1,
    i & 2 ? 1 : -1,
    i & 4 ? 1 : -1,
    i & 8 ? 1 : -1,
  ]);
}

// 32 edges connecting vertices differing by 1 bit
const TESSERACT_EDGES: [number, number][] = [];
for (let i = 0; i < 16; i++) {
  for (let j = i + 1; j < 16; j++) {
    const diff = i ^ j;
    if (diff === 1 || diff === 2 || diff === 4 || diff === 8) {
      TESSERACT_EDGES.push([i, j]);
    }
  }
}

function rotate4D(v: Vec4, aXW: number, aYW: number, aZW: number, aXY: number): Vec4 {
  let [x, y, z, w] = v;

  // XW plane
  let c = Math.cos(aXW), s = Math.sin(aXW);
  [x, w] = [x * c - w * s, x * s + w * c];

  // YW plane
  c = Math.cos(aYW); s = Math.sin(aYW);
  [y, w] = [y * c - w * s, y * s + w * c];

  // ZW plane
  c = Math.cos(aZW); s = Math.sin(aZW);
  [z, w] = [z * c - w * s, z * s + w * c];

  // XY plane
  c = Math.cos(aXY); s = Math.sin(aXY);
  [x, y] = [x * c - y * s, x * s + y * c];

  return [x, y, z, w];
}

function project4Dto2D(v: Vec4, cx: number, cy: number, scale: number) {
  const wDist = 2.85;
  const p4 = 1 / (wDist - v[3]);
  const x3 = v[0] * p4 * 1.4;
  const y3 = v[1] * p4 * 1.4;
  const z3 = v[2] * p4 * 1.4;

  const zDist = 3.2;
  const p3 = 1 / (zDist - z3);
  return {
    x: cx + x3 * p3 * scale,
    y: cy + y3 * p3 * scale,
    depth: p4 * p3,
    w: v[3],
  };
}

export function Neural4DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("tesseract");
  const modeRef = useRef<Mode>("tesseract");
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const scrollDepthRef = useRef(0);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const onScroll = () => {
      scrollDepthRef.current = Math.min(1, window.scrollY / 900);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 640;

    let width = 0;
    let height = 0;

    // Orbital AI particle field
    const particleCount = isMobile ? 55 : 110;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      angle: (i / particleCount) * Math.PI * 2 + Math.random() * 0.4,
      rad: 0.55 + Math.random() * 0.48,
      speed: (Math.random() * 0.00045 + 0.00018) * (i % 2 === 0 ? 1 : -1),
      yOffset: (Math.random() - 0.5) * 0.8,
      hue: i % 3 === 0 ? "#00E5FF" : i % 3 === 1 ? "#9B5CFF" : "#FF4D7D",
    }));

    // Layered AI neural network nodes
    const layerSizes = isMobile ? [3, 4, 4, 2] : [4, 6, 6, 3];
    const buildNeuralNodes = (w: number, h: number) => {
      const nodes: { x: number; y: number; layer: number; idx: number }[] = [];
      const padX = w * 0.14;
      const usableW = w - padX * 2;
      layerSizes.forEach((count, l) => {
        const lx = padX + (l / (layerSizes.length - 1)) * usableW;
        for (let i = 0; i < count; i++) {
          const ly =
            h * 0.18 + ((i + 0.5) / count) * (h * 0.64);
          nodes.push({ x: lx, y: ly, layer: l, idx: i });
        }
      });
      return nodes;
    };

    // IK Monogram sampled points
    let monogramPts: { x: number; y: number; color: string }[] = [];
    const buildMonogram = (w: number, h: number) => {
      const off = document.createElement("canvas");
      off.width = Math.max(1, Math.floor(w));
      off.height = Math.max(1, Math.floor(h));
      const octx = off.getContext("2d");
      if (!octx) return [];
      const fs = Math.min(w * 0.56, h * 0.64);
      octx.fillStyle = "#ffffff";
      octx.font = `700 ${fs}px system-ui, sans-serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText("IK", w / 2, h / 2 + fs * 0.04);
      const img = octx.getImageData(0, 0, off.width, off.height).data;
      const pts: { x: number; y: number; color: string }[] = [];
      const step = isMobile ? 9 : 7;
      for (let y = step; y < off.height - step; y += step) {
        for (let x = step; x < off.width - step; x += step) {
          if (img[(y * off.width + x) * 4 + 3] > 120) {
            const palette = ["#00E5FF", "#9B5CFF", "#FF4D7D", "#10F0A4"];
            pts.push({
              x,
              y,
              color: palette[(x + y) % palette.length],
            });
          }
        }
      }
      return pts;
    };

    let neuralNodes: { x: number; y: number; layer: number; idx: number }[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(220, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      neuralNodes = buildNeuralNodes(width, height);
      monogramPts = buildMonogram(width, height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;

      const t = reduced ? 1.2 : (now - start) * 0.001;
      const cx = width / 2;
      const cy = height / 2;
      const base = Math.min(width, height);
      const p = pointerRef.current;
      const px = p.active ? (p.x / width - 0.5) * 0.8 : 0;
      const py = p.active ? (p.y / height - 0.5) * 0.8 : 0;
      const scrollWarp = scrollDepthRef.current * 0.65;

      ctx.clearRect(0, 0, width, height);

      // Soft central holographic core glow
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, base * 0.48);
      if (modeRef.current === "tesseract") {
        glow.addColorStop(0, "rgba(0, 229, 255, 0.22)");
        glow.addColorStop(0.55, "rgba(155, 92, 255, 0.09)");
      } else if (modeRef.current === "neural") {
        glow.addColorStop(0, "rgba(155, 92, 255, 0.24)");
        glow.addColorStop(0.55, "rgba(16, 240, 164, 0.08)");
      } else {
        glow.addColorStop(0, "rgba(255, 77, 125, 0.22)");
        glow.addColorStop(0.55, "rgba(0, 229, 255, 0.09)");
      }
      glow.addColorStop(1, "rgba(6, 7, 17, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Background subtle orbital particles
      for (const pt of particles) {
        const ang = pt.angle + t * pt.speed * 1000;
        const rx = Math.cos(ang) * base * pt.rad * 0.48;
        const ry = Math.sin(ang) * base * pt.rad * 0.36 + pt.yOffset * 28;
        const x = cx + rx + px * 16;
        const y = cy + ry + py * 16;
        ctx.beginPath();
        ctx.fillStyle = pt.hue;
        ctx.globalAlpha = 0.36;
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (modeRef.current === "tesseract") {
        // True 4D Hypercube rotating across XW, YW, ZW, XY planes
        const projected = TESSERACT_VERTS.map((v) => {
          const rot = rotate4D(
            v,
            t * 0.48 + px + scrollWarp,
            t * 0.36 + py,
            t * 0.28,
            t * 0.19
          );
          return project4Dto2D(rot, cx, cy, base * 0.92);
        });

        // Glowing edges with traveling AI signal pulses
        TESSERACT_EDGES.forEach(([a, b], idx) => {
          const va = projected[a];
          const vb = projected[b];
          const grad = ctx.createLinearGradient(va.x, va.y, vb.x, vb.y);
          grad.addColorStop(0, idx % 2 === 0 ? "#00E5FF" : "#9B5CFF");
          grad.addColorStop(1, idx % 3 === 0 ? "#FF4D7D" : "#10F0A4");

          ctx.strokeStyle = grad;
          ctx.lineWidth = Math.max(0.8, (va.depth + vb.depth) * 1.4);
          ctx.globalAlpha = Math.min(0.88, Math.max(0.18, (va.depth + vb.depth) * 0.7));
          ctx.beginPath();
          ctx.moveTo(va.x, va.y);
          ctx.lineTo(vb.x, vb.y);
          ctx.stroke();

          // Traveling signal packet along alternating edges
          if (!reduced && idx % 4 === 0) {
            const pulseT = (t * 0.75 + idx * 0.17) % 1;
            const sx = va.x + (vb.x - va.x) * pulseT;
            const sy = va.y + (vb.y - va.y) * pulseT;
            ctx.beginPath();
            ctx.fillStyle = "#FFFFFF";
            ctx.globalAlpha = 0.95;
            ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // Glowing vertices
        projected.forEach((v, i) => {
          ctx.beginPath();
          ctx.fillStyle =
            i % 4 === 0
              ? "#00E5FF"
              : i % 4 === 1
              ? "#FF4D7D"
              : i % 4 === 2
              ? "#10F0A4"
              : "#9B5CFF";
          ctx.globalAlpha = 0.96;
          ctx.arc(v.x, v.y, Math.max(2.4, v.depth * 4.8), 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      } else if (modeRef.current === "neural") {
        // Animated multi-layer AI Neural Network with signal waves
        for (let i = 0; i < neuralNodes.length; i++) {
          for (let j = i + 1; j < neuralNodes.length; j++) {
            const a = neuralNodes[i];
            const b = neuralNodes[j];
            if (b.layer !== a.layer + 1) continue;

            const wave = Math.sin(t * 2.2 - a.layer * 1.1 + (i + j) * 0.3);
            const active = wave > 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x + px * 8, a.y + py * 8);
            ctx.lineTo(b.x + px * 8, b.y + py * 8);
            ctx.strokeStyle = active ? "#00E5FF" : "#9B5CFF";
            ctx.globalAlpha = active ? 0.55 : 0.16;
            ctx.lineWidth = active ? 1.5 : 0.9;
            ctx.stroke();

            if (!reduced && active && (i + j) % 3 === 0) {
              const pT = (t * 0.9 + (i + j) * 0.12) % 1;
              const sx = a.x + (b.x - a.x) * pT + px * 8;
              const sy = a.y + (b.y - a.y) * pT + py * 8;
              ctx.beginPath();
              ctx.fillStyle = "#10F0A4";
              ctx.globalAlpha = 0.95;
              ctx.arc(sx, sy, 2.6, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Layer nodes
        neuralNodes.forEach((n, idx) => {
          const pulse = 1 + Math.sin(t * 3 + idx) * 0.2;
          const nx = n.x + px * 8;
          const ny = n.y + py * 8;
          ctx.beginPath();
          ctx.fillStyle =
            n.layer === 0
              ? "#00E5FF"
              : n.layer === 1
              ? "#9B5CFF"
              : n.layer === 2
              ? "#FF4D7D"
              : "#10F0A4";
          ctx.globalAlpha = 0.95;
          ctx.arc(nx, ny, 5 * pulse, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.fillStyle = "#FFFFFF";
          ctx.arc(nx, ny, 2.1, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      } else {
        // Pulsing colorful IK Signal Core
        monogramPts.forEach((pt, idx) => {
          const dx = pt.x - cx;
          const dy = pt.y - cy;
          const wave = reduced ? 0 : Math.sin(t * 2.4 + (dx + dy) * 0.03) * 3.2;
          const rx = pt.x + px * 18 + (idx % 2 === 0 ? wave * 0.4 : 0);
          const ry = pt.y + py * 18 + wave;
          ctx.beginPath();
          ctx.fillStyle = pt.color;
          ctx.globalAlpha = 0.9;
          ctx.arc(rx, ry, isMobile ? 2.1 : 2.3, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const activeModeMeta = MODES.find((m) => m.id === mode) ?? MODES[0];

  return (
    <div className="flex flex-col">
      <div
        ref={containerRef}
        onMouseMove={(e) => {
          if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
            return;
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
        }}
        onMouseLeave={() => {
          pointerRef.current.active = false;
        }}
        className="glass-panel relative aspect-[4/3] w-full overflow-hidden rounded-3xl sm:aspect-[5/4] lg:aspect-square"
        role="img"
        aria-label="Interactive 4D tesseract, AI neural network, and IK signal visualization"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />

        <div className="pointer-events-none absolute left-4 top-3.5 flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: activeModeMeta.color }}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A2A7C8]">
            {activeModeMeta.label} · Live 4DX
          </span>
        </div>
      </div>

      {/* Mode Switcher — 44px touch targets */}
      <div
        className="mt-3 grid grid-cols-3 gap-2"
        role="group"
        aria-label="Switch 4DX animation mode"
      >
        {MODES.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(m.id)}
              className={`min-h-[44px] rounded-full border font-mono text-[11px] uppercase tracking-[0.12em] transition-all duration-200 ${
                active
                  ? "border-transparent font-semibold text-[#060711]"
                  : "border-[rgba(162,167,200,0.2)] bg-[#0E1022]/80 text-[#A2A7C8] hover:border-[rgba(245,246,255,0.4)] hover:text-[#F5F6FF]"
              }`}
              style={active ? { backgroundColor: m.color } : undefined}
            >
              {m.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
