import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { globeHighlights } from "../data/profile";

/**
 * 3D neural-network globe drawn on a 2D canvas (no 3D library needed).
 * It tours through labelled nodes (skills, AI work, experience): it turns each one
 * to the front, zooms in, shows its message below, then zooms out and moves on.
 * Drag to explore, tap a label or use the arrows to jump. Pauses when off-screen.
 */

type P = { x: number; y: number; z: number };

const N = 140;
const LINKS = 3;
const HOLD_MS = 3200;
const RESUME_MS = 5000;
const STOPS = [
  [245, 178, 27], // amber
  [255, 107, 74], // coral
  [139, 92, 246], // violet
];
const KIND_STYLE = {
  AI: "text-primary bg-primary/10 ring-primary/30",
  Skill: "text-coral bg-coral/10 ring-coral/30",
  Experience: "text-violet bg-violet/10 ring-violet/30",
} as const;

const mix = (t: number) => {
  const s = t * (STOPS.length - 1);
  const i = Math.min(Math.floor(s), STOPS.length - 2);
  const f = s - i;
  const [a, b] = [STOPS[i], STOPS[i + 1]];
  return [0, 1, 2].map((k) => Math.round(a[k] + (b[k] - a[k]) * f));
};

const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

// Evenly spread background points (Fibonacci lattice) plus one point per highlight.
const buildPoints = (): P[] => {
  const pts: P[] = [];
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    pts.push({ x: Math.cos(g * i) * r, y, z: Math.sin(g * i) * r });
  }
  const ys = [0.3, -0.35, 0.05, 0.45, -0.15, 0.25, -0.45, 0.15, -0.25, 0.4, -0.05];
  globeHighlights.forEach((_, k) => {
    const y = ys[k % ys.length];
    const r = Math.sqrt(1 - y * y);
    const t = k * 2.4; // about 137 degrees apart, so every move is a real turn
    pts.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r });
  });
  return pts;
};

const buildEdges = (pts: P[]) => {
  const edges: [number, number][] = [];
  const seen = new Set<string>();
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, LINKS)
      .forEach(({ j }) => {
        const k = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(k)) {
          seen.add(k);
          edges.push([i, j]);
        }
      });
  });
  return edges;
};

const NeuralSphere = ({ className = "" }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const goRef = useRef<(i: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = globeHighlights.length;
  const item = globeHighlights[active];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const pts = buildPoints();
    const edges = buildEdges(pts);
    const colors = pts.map((p) => mix((p.y + 1) / 2));
    const firstFeature = N;
    const pulses: { e: number; t: number; speed: number }[] = [];

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(document.body).fontFamily;

    // Rotation that brings point p to the front-centre of the globe.
    const targetFor = (p: P) => {
      const r = Math.hypot(p.x, p.z);
      return { y: Math.atan2(-p.x, -p.z), x: Math.atan2(-p.y, r) };
    };

    let current = 0;
    let rotY = targetFor(pts[firstFeature]).y + 1.2;
    let rotX = 0;
    let goal = targetFor(pts[firstFeature]);
    let zoom = 0.92;
    let arrivedAt = 0;
    let pausedUntil = 0;
    let tiltX = 0;
    let tiltY = 0;
    let dragging = false;
    let moved = 0;
    let lastX = 0;
    let lastY = 0;
    let visible = true;
    let raf = 0;
    let w = 0;
    let h = 0;
    let proj: { x: number; y: number; z: number; s: number }[] = [];

    const focus = (i: number, snap = false) => {
      current = (i + total) % total;
      goal = targetFor(pts[firstFeature + current]);
      arrivedAt = 0;
      setActive(current);
      if (snap) {
        rotY = goal.y;
        rotX = goal.x;
        zoom = 1.12;
        draw();
      }
    };
    goRef.current = (i) => {
      pausedUntil = performance.now() + RESUME_MS;
      focus(i, reduce);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const light = document.documentElement.classList.contains("light");
      const R = Math.min(w, h) * 0.38 * zoom;
      const cx = w / 2;
      const cy = h / 2;
      const ay = rotY + tiltY;
      const ax = rotX + tiltX;
      const [sy, cyR, sx, cxR] = [Math.sin(ay), Math.cos(ay), Math.sin(ax), Math.cos(ax)];

      proj = pts.map((p) => {
        const x1 = p.x * cyR - p.z * sy;
        const z1 = p.x * sy + p.z * cyR;
        const y2 = p.y * cxR - z1 * sx;
        const z2 = p.y * sx + z1 * cxR;
        const persp = 2.6 / (2.6 + z2);
        return { x: cx + x1 * R * persp, y: cy + y2 * R * persp, z: z2, s: persp };
      });
      const front = (z: number) => 1 - (z + 1) / 2;

      // Connections, faded by depth.
      ctx.lineWidth = 1;
      for (const [a, b] of edges) {
        const pa = proj[a];
        const pb = proj[b];
        const alpha = front((pa.z + pb.z) / 2) * (light ? 0.35 : 0.3) + 0.04;
        const c = colors[a];
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Background nodes, back to front.
      const order = proj.map((_, i) => i).sort((i, j) => proj[j].z - proj[i].z);
      for (const i of order) {
        if (i >= firstFeature) continue;
        const p = proj[i];
        const f = front(p.z);
        const c = colors[i];
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${0.25 + f * 0.75})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.1 + f * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Signals travelling along connections.
      ctx.globalCompositeOperation = light ? "source-over" : "lighter";
      for (const pu of pulses) {
        const [a, b] = edges[pu.e];
        const pa = proj[a];
        const pb = proj[b];
        const x = pa.x + (pb.x - pa.x) * pu.t;
        const y = pa.y + (pb.y - pa.y) * pu.t;
        const f = front(pa.z + (pb.z - pa.z) * pu.t);
        const rad = 9 * f + 3;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, rad);
        grad.addColorStop(0, `rgba(255,255,255,${0.9 * f})`);
        grad.addColorStop(0.4, `rgba(255,178,60,${0.6 * f})`);
        grad.addColorStop(1, "rgba(255,120,60,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      // Labelled highlight nodes. Place labels front to back so nearer ones win,
      // skip any that would overlap, then draw back to front.
      const t = performance.now() / 1000;
      const placed: { k: number; f: number; x: number; y: number; bw: number; bh: number; size: number }[] = [];
      const byDepth = globeHighlights.map((_, k) => k).sort((a, b) => proj[firstFeature + a].z - proj[firstFeature + b].z);
      for (const k of [current, ...byDepth.filter((k) => k !== current)]) {
        const p = proj[firstFeature + k];
        const f = front(p.z);
        if (f < 0.5) continue;
        const isActive = k === current;
        const size = isActive ? 13 : 11;
        ctx.font = `${isActive ? 600 : 500} ${size}px ${font}`;
        const bw = ctx.measureText(globeHighlights[k].label).width + 18;
        const bh = size + 10;
        const x = Math.max(4, Math.min(w - bw - 4, p.x - bw / 2));
        const y = p.y - (isActive ? 36 : 30);
        const clash = placed.some((o) => x < o.x + o.bw + 4 && o.x < x + bw + 4 && y < o.y + o.bh + 3 && o.y < y + bh + 3);
        if (!clash) placed.push({ k, f, x, y, bw, bh, size });
      }
      for (const { k, f, x, y, bw, bh, size } of placed.sort((a, b) => a.f - b.f)) {
        const p = proj[firstFeature + k];
        const isActive = k === current;
        const c = colors[firstFeature + k];
        const a = Math.min(1, (f - 0.5) / 0.25);

        if (isActive) {
          const phase = (t * 1.4) % 1;
          ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${(1 - phase) * 0.8 * a})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 10 + phase * 16, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = isActive ? a : a * 0.85;
        ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isActive ? 6 : 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = `${isActive ? 600 : 500} ${size}px ${font}`;
        ctx.fillStyle = light ? "rgba(255,255,255,0.92)" : "rgba(12,13,20,0.82)";
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${isActive ? 0.9 : 0.4})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, bh / 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = light ? "#18181b" : "#f4f4f5";
        ctx.textBaseline = "middle";
        ctx.fillText(globeHighlights[k].label, x + 9, y + bh / 2 + 0.5);
        ctx.globalAlpha = 1;
      }
    };

    const step = (now: number) => {
      if (!dragging) {
        const dy = wrap(goal.y - rotY);
        const dx = goal.x - rotX;
        rotY += dy * 0.07;
        rotX += dx * 0.07;
        const close = Math.abs(dy) < 0.05 && Math.abs(dx) < 0.05;
        if (close && !arrivedAt) arrivedAt = now;
        zoom += ((close ? 1.12 : 0.92) - zoom) * 0.05; // zoom in on arrival, out while turning
        if (arrivedAt && now - arrivedAt > HOLD_MS && now > pausedUntil) focus(current + 1);
      }
      if (pulses.length < 12 && Math.random() < 0.16) {
        pulses.push({ e: Math.floor(Math.random() * edges.length), t: 0, speed: 0.012 + Math.random() * 0.02 });
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].t += pulses[i].speed;
        if (pulses[i].t >= 1) pulses.splice(i, 1);
      }
      draw();
      if (visible) raf = requestAnimationFrame(step);
    };

    // The highlight label closest to a point on screen, if any.
    const hit = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      let best = -1;
      let bestD = 34;
      globeHighlights.forEach((_, k) => {
        const p = proj[firstFeature + k];
        if (!p || p.z > 0.3) return;
        const d = Math.min(Math.hypot(p.x - x, p.y - y), Math.hypot(p.x - x, p.y - 26 - y));
        if (d < bestD) {
          bestD = d;
          best = k;
        }
      });
      return best;
    };

    // After dragging, settle on whichever highlight ended up closest to the front.
    const nearestFront = () => {
      let best = current;
      globeHighlights.forEach((_, k) => {
        if (proj[firstFeature + k].z < proj[firstFeature + best].z) best = k;
      });
      return best;
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        moved += Math.abs(dx) + Math.abs(dy);
        rotY += dx * 0.008;
        rotX = Math.max(-1.2, Math.min(1.2, rotX + dy * 0.008));
        zoom += (0.95 - zoom) * 0.1;
        lastX = e.clientX;
        lastY = e.clientY;
        if (reduce) draw();
      } else {
        tiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.25;
        tiltX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.2;
        canvas.style.cursor = hit(e.clientX, e.clientY) >= 0 ? "pointer" : "";
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      pausedUntil = performance.now() + RESUME_MS;
      const k = moved < 6 ? hit(e.clientX, e.clientY) : -1;
      focus(k >= 0 ? k : nearestFront(), reduce);
    };
    const onLeave = () => {
      tiltX = 0;
      tiltY = 0;
    };

    resize();
    if (reduce) focus(0, true);
    else draw();

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(step);
    });
    io.observe(canvas);

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [total]);

  return (
    <div className={`flex flex-col ${className}`}>
      <canvas
        ref={canvasRef}
        className="relative w-full flex-1 min-h-0 touch-pan-y cursor-grab active:cursor-grabbing"
        aria-label="3D globe of skills and experience. Drag to explore or use the arrows."
        role="img"
      />

      <div className="relative mx-auto w-full max-w-md flex items-center gap-2" aria-live="polite">
        <button
          type="button"
          onClick={() => goRef.current(active - 1)}
          aria-label="Previous highlight"
          className="icon-btn shrink-0 !w-9 !h-9"
        >
          <ChevronLeft size={16} />
        </button>

        <div key={active} className="flex-1 min-w-0 text-center animate-fade-up">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className={`px-2 py-0.5 rounded-full ring-1 text-[10px] font-mono uppercase tracking-[0.15em] ${KIND_STYLE[item.kind]}`}>
              {item.kind}
            </span>
            <span className="text-[10px] font-mono text-zinc-500">
              {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
          <p className="font-display font-semibold text-white text-base sm:text-lg leading-tight">{item.label}</p>
          <p className="text-xs sm:text-sm text-zinc-400 leading-snug mt-1 min-h-[2.5em]">{item.text}</p>
        </div>

        <button
          type="button"
          onClick={() => goRef.current(active + 1)}
          aria-label="Next highlight"
          className="icon-btn shrink-0 !w-9 !h-9"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default NeuralSphere;
