"use client";

import { useEffect, useRef, useState } from "react";

type Stage = "scatter" | "chart" | "monogram";

const DOT_COUNT = 340;
const STAGES: { id: Stage; label: string }[] = [
  { id: "scatter", label: "Scatter" },
  { id: "chart", label: "Chart" },
  { id: "monogram", label: "IK" },
];

type Point = { x: number; y: number; accent?: boolean };

function buildScatterTargets(w: number, h: number): Point[] {
  const pts: Point[] = [];
  const pad = 28;
  for (let i = 0; i < DOT_COUNT; i++) {
    // Deterministic pseudo-random distribution so it looks calm and balanced
    const rx = Math.abs(Math.sin(i * 12.9898 + 1.3) * 43758.5453) % 1;
    const ry = Math.abs(Math.sin(i * 78.233 + 4.7) * 43758.5453) % 1;
    pts.push({
      x: pad + rx * (w - pad * 2),
      y: pad + ry * (h - pad * 2),
      accent: i % 9 === 0,
    });
  }
  return pts;
}

function buildChartTargets(w: number, h: number): Point[] {
  const pts: Point[] = [];
  const marginX = w * 0.14;
  const marginTop = h * 0.2;
  const baseBottom = h * 0.8;
  const usableW = w - marginX * 2;
  const usableH = baseBottom - marginTop;

  // Clean editorial bar heights (visual metaphor of structured signal)
  const bars = [0.28, 0.44, 0.38, 0.62, 0.56, 0.78, 0.72, 0.92];
  const barDots = Math.floor(DOT_COUNT * 0.72);
  const perBar = Math.floor(barDots / bars.length);
  const gap = usableW / bars.length;

  for (let b = 0; b < bars.length; b++) {
    const cx = marginX + gap * b + gap * 0.5;
    const barH = bars[b] * usableH;
    const cols = 3;
    const rows = Math.ceil(perBar / cols);
    for (let j = 0; j < perBar; j++) {
      const col = j % cols;
      const row = Math.floor(j / cols);
      const x = cx + (col - 1) * Math.min(8, gap * 0.18);
      const y = baseBottom - (row / Math.max(1, rows - 1)) * barH;
      pts.push({
        x,
        y,
        accent: b === bars.length - 1 || row === rows - 1,
      });
    }
  }

  // Remaining dots form a crisp baseline axis & rising trendline
  const remaining = DOT_COUNT - pts.length;
  for (let i = 0; i < remaining; i++) {
    const t = i / Math.max(1, remaining - 1);
    if (i % 2 === 0) {
      pts.push({ x: marginX + t * usableW, y: baseBottom + 10, accent: false });
    } else {
      const curve = Math.pow(t, 0.85) * 0.78 + Math.sin(t * Math.PI * 2) * 0.05;
      pts.push({
        x: marginX + t * usableW,
        y: baseBottom - Math.min(0.95, Math.max(0.1, curve)) * usableH,
        accent: true,
      });
    }
  }

  return pts.slice(0, DOT_COUNT);
}

function buildMonogramTargets(w: number, h: number): Point[] {
  // Offscreen canvas samples crisp geometric "IK" letterforms into exact dot coordinates
  const off = document.createElement("canvas");
  off.width = Math.max(1, Math.floor(w));
  off.height = Math.max(1, Math.floor(h));
  const ctx = off.getContext("2d");
  if (!ctx) return buildScatterTargets(w, h);

  ctx.clearRect(0, 0, off.width, off.height);
  ctx.fillStyle = "#111111";
  const fontSize = Math.min(off.width * 0.62, off.height * 0.72);
  ctx.font = `400 ${fontSize}px Georgia, "Times New Roman", serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("IK", off.width / 2, off.height / 2 + fontSize * 0.04);

  const img = ctx.getImageData(0, 0, off.width, off.height).data;
  const candidates: Point[] = [];
  const step = Math.max(5, Math.floor(Math.min(off.width, off.height) / 38));

  for (let y = step; y < off.height - step; y += step) {
    for (let x = step; x < off.width - step; x += step) {
      const alpha = img[(y * off.width + x) * 4 + 3];
      if (alpha > 120) {
        candidates.push({ x, y });
      }
    }
  }

  if (candidates.length === 0) return buildScatterTargets(w, h);

  const pts: Point[] = [];
  for (let i = 0; i < DOT_COUNT; i++) {
    const pick = candidates[Math.floor((i / DOT_COUNT) * candidates.length)];
    pts.push({
      x: pick.x,
      y: pick.y,
      accent: i % 11 === 0,
    });
  }
  return pts;
}

export function DotFieldCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState<Stage>("scatter");
  const stageRef = useRef<Stage>("scatter");
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  // Automatic progression: Scatter -> Chart -> IK monogram
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStage("monogram");
      return;
    }

    const t1 = window.setTimeout(() => setStage("chart"), 1150);
    const t2 = window.setTimeout(() => setStage("monogram"), 3100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let targets: Record<Stage, Point[]> = {
      scatter: [],
      chart: [],
      monogram: [],
    };
    const current = Array.from({ length: DOT_COUNT }, () => ({
      x: 0,
      y: 0,
      r: 2.2,
    }));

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

      targets = {
        scatter: buildScatterTargets(width, height),
        chart: buildChartTargets(width, height),
        monogram: buildMonogramTargets(width, height),
      };

      const initSet = targets[reduced ? "monogram" : stageRef.current];
      for (let i = 0; i < DOT_COUNT; i++) {
        if (current[i].x === 0 && current[i].y === 0) {
          current[i].x = initSet[i].x;
          current[i].y = initSet[i].y;
        }
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural frame hairlines
      ctx.strokeStyle = "rgba(17, 17, 17, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.moveTo(width / 2, 0);
      ctx.lineTo(width / 2, height);
      ctx.stroke();

      const targetSet = targets[stageRef.current];
      const ease = reduced ? 1 : 0.075;
      const p = pointerRef.current;

      for (let i = 0; i < DOT_COUNT; i++) {
        const tgt = targetSet[i];
        const pt = current[i];

        let tx = tgt.x;
        let ty = tgt.y;

        if (!reduced && stageRef.current === "scatter") {
          tx += Math.sin(time * 0.0009 + i) * 5;
          ty += Math.cos(time * 0.0008 + i * 1.2) * 5;
        }

        if (!reduced && p.active) {
          const dx = pt.x - p.x;
          const dy = pt.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 64 && dist > 0.1) {
            const push = (64 - dist) * 0.28;
            tx += (dx / dist) * push;
            ty += (dy / dist) * push;
          }
        }

        pt.x += (tx - pt.x) * ease;
        pt.y += (ty - pt.y) * ease;

        ctx.beginPath();
        ctx.fillStyle = tgt.accent ? "#2F4BFF" : "#111111";
        ctx.globalAlpha = tgt.accent ? 0.92 : stageRef.current === "scatter" ? 0.52 : 0.85;
        ctx.arc(pt.x, pt.y, tgt.accent ? 2.4 : 2.0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div className="flex flex-col">
      <div
        ref={containerRef}
        onMouseMove={(e) => {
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
        className="relative aspect-[4/3] w-full overflow-hidden border border-[rgba(17,17,17,0.14)] bg-[#ECE9E2]/60 sm:aspect-[5/4] lg:aspect-[4/4]"
        role="img"
        aria-label="Interactive dot-field canvas transitioning from random scatter to a data chart and an IK monogram"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
        <span className="pointer-events-none absolute left-3.5 top-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#66645F]">
          Fig. 01 — {stage === "scatter" ? "Raw Scatter" : stage === "chart" ? "Structured Signal" : "Monogram IK"}
        </span>
      </div>

      {/* Quiet editorial state selector */}
      <div
        className="mt-3 flex items-center justify-between"
        role="group"
        aria-label="Dot-field state"
      >
        <div className="flex items-center gap-4">
          {STAGES.map((s, idx) => {
            const active = stage === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStage(s.id)}
                className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "text-[#2F4BFF] underline underline-offset-4"
                    : "text-[#66645F] hover:text-[#111111]"
                }`}
              >
                0{idx + 1} {s.label}
              </button>
            );
          })}
        </div>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#66645F] sm:inline">
          Canvas · 2D
        </span>
      </div>
    </div>
  );
}
