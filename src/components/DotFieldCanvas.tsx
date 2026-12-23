"use client";

import { useEffect, useRef, useState } from "react";

type Stage = "scatter" | "chart" | "monogram";

const STAGES: { id: Stage; label: string }[] = [
  { id: "scatter", label: "Scatter" },
  { id: "chart", label: "Chart" },
  { id: "monogram", label: "IK" },
];

type Point = { x: number; y: number; accent?: boolean };

function buildScatterTargets(w: number, h: number, count: number): Point[] {
  const pts: Point[] = [];
  const pad = 22;
  for (let i = 0; i < count; i++) {
    const rx = Math.abs(Math.sin(i * 12.9898 + 1.3) * 43758.5453) % 1;
    const ry = Math.abs(Math.sin(i * 78.233 + 4.7) * 43758.5453) % 1;
    pts.push({
      x: pad + rx * Math.max(20, w - pad * 2),
      y: pad + ry * Math.max(20, h - pad * 2),
      accent: i % 9 === 0,
    });
  }
  return pts;
}

function buildChartTargets(w: number, h: number, count: number): Point[] {
  const pts: Point[] = [];
  const marginX = w * 0.14;
  const marginTop = h * 0.22;
  const baseBottom = h * 0.8;
  const usableW = w - marginX * 2;
  const usableH = baseBottom - marginTop;

  const bars = [0.28, 0.44, 0.38, 0.62, 0.56, 0.78, 0.72, 0.92];
  const barDots = Math.floor(count * 0.72);
  const perBar = Math.floor(barDots / bars.length);
  const gap = usableW / bars.length;

  for (let b = 0; b < bars.length; b++) {
    const cx = marginX + gap * b + gap * 0.5;
    const barH = bars[b] * usableH;
    const cols = count < 220 ? 2 : 3;
    const rows = Math.ceil(perBar / cols);
    for (let j = 0; j < perBar; j++) {
      const col = j % cols;
      const row = Math.floor(j / cols);
      const x =
        cx + (col - (cols - 1) / 2) * Math.min(8, gap * 0.2);
      const y = baseBottom - (row / Math.max(1, rows - 1)) * barH;
      pts.push({
        x,
        y,
        accent: b === bars.length - 1 || row === rows - 1,
      });
    }
  }

  const remaining = count - pts.length;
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

  return pts.slice(0, count);
}

function buildMonogramTargets(w: number, h: number, count: number): Point[] {
  const off = document.createElement("canvas");
  off.width = Math.max(1, Math.floor(w));
  off.height = Math.max(1, Math.floor(h));
  const ctx = off.getContext("2d");
  if (!ctx) return buildScatterTargets(w, h, count);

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

  if (candidates.length === 0) return buildScatterTargets(w, h, count);

  const pts: Point[] = [];
  for (let i = 0; i < count; i++) {
    const pick = candidates[Math.floor((i / count) * candidates.length)];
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
  const canHoverRef = useRef(false);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    canHoverRef.current = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStage("monogram");
      return;
    }

    const t1 = window.setTimeout(() => setStage("chart"), 1050);
    const t2 = window.setTimeout(() => setStage("monogram"), 2800);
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
    const dotCount = window.innerWidth < 640 ? 180 : 340;
    let width = 0;
    let height = 0;
    let targets: Record<Stage, Point[]> = {
      scatter: [],
      chart: [],
      monogram: [],
    };
    const current = Array.from({ length: dotCount }, () => ({
      x: 0,
      y: 0,
    }));

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(220, rect.width);
      height = Math.max(180, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      targets = {
        scatter: buildScatterTargets(width, height, dotCount),
        chart: buildChartTargets(width, height, dotCount),
        monogram: buildMonogramTargets(width, height, dotCount),
      };

      const initSet = targets[reduced ? "monogram" : stageRef.current];
      for (let i = 0; i < dotCount; i++) {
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

      ctx.strokeStyle = "rgba(17, 17, 17, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.moveTo(width / 2, 0);
      ctx.lineTo(width / 2, height);
      ctx.stroke();

      const targetSet = targets[stageRef.current];
      const ease = reduced ? 1 : 0.08;
      const p = pointerRef.current;

      for (let i = 0; i < dotCount; i++) {
        const tgt = targetSet[i];
        const pt = current[i];

        let tx = tgt.x;
        let ty = tgt.y;

        if (!reduced && stageRef.current === "scatter") {
          tx += Math.sin(time * 0.0009 + i) * 4;
          ty += Math.cos(time * 0.0008 + i * 1.2) * 4;
        }

        if (!reduced && canHoverRef.current && p.active) {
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
        ctx.globalAlpha = tgt.accent
          ? 0.92
          : stageRef.current === "scatter"
          ? 0.52
          : 0.85;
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
          if (!canHoverRef.current) return;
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
        className="relative aspect-[16/10] w-full overflow-hidden border border-[rgba(17,17,17,0.14)] bg-[#ECE9E2]/60 sm:aspect-[5/4] lg:aspect-[4/4]"
        role="img"
        aria-label="Interactive dot-field canvas transitioning from random scatter to a data chart and an IK monogram"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
        <span className="pointer-events-none absolute left-3 top-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#66645F]">
          Fig. 01 —{" "}
          {stage === "scatter"
            ? "Raw Scatter"
            : stage === "chart"
            ? "Structured Signal"
            : "Monogram IK"}
        </span>
      </div>

      {/* Accessible 44px touch targets */}
      <div
        className="mt-1.5 flex items-center justify-between gap-2"
        role="group"
        aria-label="Dot-field state"
      >
        <div className="flex items-center gap-1 sm:gap-3">
          {STAGES.map((s, idx) => {
            const active = stage === s.id;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStage(s.id)}
                className={`inline-flex min-h-[44px] items-center px-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors sm:px-1 sm:text-[10px] sm:tracking-[0.16em] ${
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
