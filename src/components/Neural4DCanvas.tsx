"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "tesseract" | "neural" | "signal";

const MODES: { id: Mode; label: string; color: string }[] = [
  { id: "tesseract", label: "4D Cube", color: "#3B5BDB" },
  { id: "neural", label: "AI Net", color: "#0F766E" },
  { id: "signal", label: "IK Core", color: "#0F172A" },
];

type Vec4 = [number, number, number, number];

const TESSERACT_VERTS: Vec4[] = [];
for (let i = 0; i < 16; i++) {
  TESSERACT_VERTS.push([
    i & 1 ? 1 : -1,
    i & 2 ? 1 : -1,
    i & 4 ? 1 : -1,
    i & 8 ? 1 : -1,
  ]);
}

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
  let c = Math.cos(aXW), s = Math.sin(aXW);
  [x, w] = [x * c - w * s, x * s + w * c];
  c = Math.cos(aYW); s = Math.sin(aYW);
  [y, w] = [y * c - w * s, y * s + w * c];
  c = Math.cos(aZW); s = Math.sin(aZW);
  [z, w] = [z * c - w * s, z * s + w * c];
  c = Math.cos(aXY); s = Math.sin(aXY);
  [x, y] = [x * c - y * s, x * s + y * c];
  return [x, y, z, w];
}

function project4Dto2D(v: Vec4, cx: number, cy: number, scale: number) {
  const p4 = 1 / (2.85 - v[3]);
  const x3 = v[0] * p4 * 1.4;
  const y3 = v[1] * p4 * 1.4;
  const z3 = v[2] * p4 * 1.4;
  const p3 = 1 / (3.2 - z3);
  return {
    x: cx + x3 * p3 * scale,
    y: cy + y3 * p3 * scale,
    depth: p4 * p3,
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

    const particleCount = isMobile ? 45 : 85;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      angle: (i / particleCount) * Math.PI * 2 + Math.random() * 0.4,
      rad: 0.55 + Math.random() * 0.46,
      speed: (Math.random() * 0.0004 + 0.00016) * (i % 2 === 0 ? 1 : -1),
      yOffset: (Math.random() - 0.5) * 0.7,
      hue: i % 3 === 0 ? "#3B5BDB" : i % 3 === 1 ? "#0F766E" : "#64748B",
    }));

    const layerSizes = isMobile ? [3, 4, 4, 2] : [4, 5, 5, 3];
    const buildNeuralNodes = (w: number, h: number) => {
      const nodes: { x: number; y: number; layer: number }[] = [];
      const padX = w * 0.14;
      const usableW = w - padX * 2;
      layerSizes.forEach((count, l) => {
        const lx = padX + (l / (layerSizes.length - 1)) * usableW;
        for (let i = 0; i < count; i++) {
          nodes.push({
            x: lx,
            y: h * 0.18 + ((i + 0.5) / count) * (h * 0.64),
            layer: l,
          });
        }
      });
      return nodes;
    };

    let monogramPts: { x: number; y: number; color: string }[] = [];
    const buildMonogram = (w: number, h: number) => {
      const off = document.createElement("canvas");
      off.width = Math.max(1, Math.floor(w));
      off.height = Math.max(1, Math.floor(h));
      const octx = off.getContext("2d");
      if (!octx) return [];
      const fs = Math.min(w * 0.56, h * 0.64);
      octx.fillStyle = "#0F172A";
      octx.font = `700 ${fs}px system-ui, sans-serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText("IK", w / 2, h / 2 + fs * 0.04);
      const img = octx.getImageData(0, 0, off.width, off.height).data;
      const pts: { x: number; y: number; color: string }[] = [];
      const step = isMobile ? 9 : 7;
      const palette = ["#0F172A", "#3B5BDB", "#0F766E", "#475569"];
      for (let y = step; y < off.height - step; y += step) {
        for (let x = step; x < off.width - step; x += step) {
          if (img[(y * off.width + x) * 4 + 3] > 120) {
            pts.push({ x, y, color: palette[(x + y) % palette.length] });
          }
        }
      }
      return pts;
    };

    let neuralNodes: { x: number; y: number; layer: number }[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(200, rect.height);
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

      // Soft airy center wash
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, base * 0.48);
      if (modeRef.current === "tesseract") {
        glow.addColorStop(0, "rgba(59, 91, 219, 0.10)");
        glow.addColorStop(0.6, "rgba(15, 118, 110, 0.04)");
      } else if (modeRef.current === "neural") {
        glow.addColorStop(0, "rgba(15, 118, 110, 0.10)");
        glow.addColorStop(0.6, "rgba(59, 91, 219, 0.04)");
      } else {
        glow.addColorStop(0, "rgba(15, 23, 42, 0.06)");
      }
      glow.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Orbital subtle points
      for (const pt of particles) {
        const ang = pt.angle + t * pt.speed * 1000;
        const x = cx + Math.cos(ang) * base * pt.rad * 0.48 + px * 14;
        const y = cy + Math.sin(ang) * base * pt.rad * 0.36 + pt.yOffset * 24 + py * 14;
        ctx.beginPath();
        ctx.fillStyle = pt.hue;
        ctx.globalAlpha = 0.28;
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (modeRef.current === "tesseract") {
        const projected = TESSERACT_VERTS.map((v) =>
          project4Dto2D(
            rotate4D(v, t * 0.44 + px + scrollWarp, t * 0.32 + py, t * 0.24, t * 0.16),
            cx,
            cy,
            base * 0.92
          )
        );

        TESSERACT_EDGES.forEach(([a, b], idx) => {
          const va = projected[a];
          const vb = projected[b];
          ctx.strokeStyle = idx % 2 === 0 ? "#3B5BDB" : "#0F766E";
          ctx.lineWidth = Math.max(0.9, (va.depth + vb.depth) * 1.35);
          ctx.globalAlpha = Math.min(0.78, Math.max(0.16, (va.depth + vb.depth) * 0.65));
          ctx.beginPath();
          ctx.moveTo(va.x, va.y);
          ctx.lineTo(vb.x, vb.y);
          ctx.stroke();

          if (!reduced && idx % 5 === 0) {
            const pulseT = (t * 0.68 + idx * 0.17) % 1;
            ctx.beginPath();
            ctx.fillStyle = "#0F172A";
            ctx.globalAlpha = 0.9;
            ctx.arc(
              va.x + (vb.x - va.x) * pulseT,
              va.y + (vb.y - va.y) * pulseT,
              2.2,
              0,
              Math.PI * 2
            );
            ctx.fill();
          }
        });

        projected.forEach((v, i) => {
          ctx.beginPath();
          ctx.fillStyle = i % 3 === 0 ? "#3B5BDB" : i % 3 === 1 ? "#0F766E" : "#0F172A";
          ctx.globalAlpha = 0.92;
          ctx.arc(v.x, v.y, Math.max(2.4, v.depth * 4.5), 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      } else if (modeRef.current === "neural") {
        for (let i = 0; i < neuralNodes.length; i++) {
          for (let j = i + 1; j < neuralNodes.length; j++) {
            const a = neuralNodes[i];
            const b = neuralNodes[j];
            if (b.layer !== a.layer + 1) continue;
            const active = Math.sin(t * 2.1 - a.layer * 1.1 + (i + j) * 0.3) > 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x + px * 8, a.y + py * 8);
            ctx.lineTo(b.x + px * 8, b.y + py * 8);
            ctx.strokeStyle = active ? "#3B5BDB" : "#94A3B8";
            ctx.globalAlpha = active ? 0.55 : 0.22;
            ctx.lineWidth = active ? 1.5 : 0.9;
            ctx.stroke();

            if (!reduced && active && (i + j) % 3 === 0) {
              const pT = (t * 0.85 + (i + j) * 0.12) % 1;
              ctx.beginPath();
              ctx.fillStyle = "#0F766E";
              ctx.globalAlpha = 0.95;
              ctx.arc(
                a.x + (b.x - a.x) * pT + px * 8,
                a.y + (b.y - a.y) * pT + py * 8,
                2.5,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }
          }
        }

        neuralNodes.forEach((n, idx) => {
          const pulse = 1 + Math.sin(t * 2.8 + idx) * 0.16;
          ctx.beginPath();
          ctx.fillStyle = n.layer === 0 ? "#3B5BDB" : n.layer === 3 ? "#0F766E" : "#0F172A";
          ctx.globalAlpha = 0.92;
          ctx.arc(n.x + px * 8, n.y + py * 8, 4.6 * pulse, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      } else {
        monogramPts.forEach((pt, idx) => {
          const wave = reduced ? 0 : Math.sin(t * 2.2 + (pt.x + pt.y) * 0.03) * 2.6;
          ctx.beginPath();
          ctx.fillStyle = pt.color;
          ctx.globalAlpha = 0.88;
          ctx.arc(
            pt.x + px * 14 + (idx % 2 === 0 ? wave * 0.3 : 0),
            pt.y + py * 14 + wave,
            isMobile ? 2.1 : 2.3,
            0,
            Math.PI * 2
          );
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

  const activeMeta = MODES.find((m) => m.id === mode) ?? MODES[0];

  return (
    <div className="flex flex-col">
      <div
        ref={containerRef}
        onMouseMove={(e) => {
          if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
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
        className="glass-panel relative aspect-[5/4] max-h-[300px] w-full overflow-hidden rounded-3xl sm:aspect-[4/3] sm:max-h-none lg:aspect-square"
        role="img"
        aria-label="Interactive 4D tesseract, AI neural network, and IK signal visualization"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
        <div className="pointer-events-none absolute left-4 top-3.5 flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: activeMeta.color }}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#475569]">
            {activeMeta.label}
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="Switch animation mode">
        {MODES.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(m.id)}
              className={`min-h-[44px] rounded-full border font-mono text-[11px] uppercase tracking-[0.1em] transition-all duration-200 ${
                active
                  ? "border-transparent font-semibold text-white shadow-sm"
                  : "border-[rgba(15,23,42,0.12)] bg-white text-[#475569] hover:border-[#3B5BDB] hover:text-[#0F172A]"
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
