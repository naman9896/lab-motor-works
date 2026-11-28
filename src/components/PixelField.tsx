"use client";

import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  /**
   * "ripple": diamond-shaped ripples spawn on their own and where the pointer moves (hero).
   * "cursor": squares near the pointer are pushed outward, swelling and brightening
   *           in a soft lens that trails the cursor (footer, after the OrisDental recording).
   */
  mode?: "ripple" | "cursor";
  /** Fade the squares out toward the top (for the hero's white-to-blue gradient). */
  fadeTop?: boolean;
  /** Resting opacity of each square. */
  baseAlpha?: number;
};

const GAP = 22; // grid spacing (css px)
const BASE = 2; // resting square size

// ripple mode
const SPEED = 0.16; // px per ms
const BAND = 34; // ripple thickness
const LIFE = 2600; // ms

// cursor mode
const RADIUS = 170; // reach of the lens
const PUSH = 16; // max outward displacement (px)

export default function PixelField({ className = "", mode = "ripple", fadeTop = false, baseAlpha = 0.16 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    type Ripple = { x: number; y: number; t0: number };
    let ripples: Ripple[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let lastAuto = 0;
    let lastPointer = 0;

    // Cursor lens state: `target` is the raw pointer, `lens` eases toward it
    const target = { x: -9999, y: -9999, on: 0 };
    const lens = { x: -9999, y: -9999, on: 0 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      if (mode === "ripple") ripples = ripples.filter((r) => now - r.t0 < LIFE);

      const cols = Math.ceil(w / GAP) + 1;
      const rows = Math.ceil(h / GAP) + 1;
      const ox = (w - (cols - 1) * GAP) / 2;
      const oy = (h - (rows - 1) * GAP) / 2;

      for (let j = 0; j < rows; j++) {
        const gy = oy + j * GAP;
        const fade = fadeTop ? Math.min(1, Math.max(0, (gy / h - 0.22) / 0.45)) : 1;
        if (fade <= 0) continue;

        for (let i = 0; i < cols; i++) {
          const gx = ox + i * GAP;
          let x = gx;
          let y = gy;
          let boost = 0;

          if (mode === "ripple") {
            for (const r of ripples) {
              const age = now - r.t0;
              const off = Math.abs(gx - r.x) + Math.abs(gy - r.y) - age * SPEED;
              if (off > BAND || off < -BAND * 2.5) continue;
              const band = Math.exp(-(off * off) / (2 * (BAND / 2) ** 2));
              boost = Math.max(boost, band * (1 - age / LIFE));
            }
          } else if (lens.on > 0.001) {
            const dx = gx - lens.x;
            const dy = gy - lens.y;
            const d = Math.hypot(dx, dy);
            if (d < RADIUS) {
              const t = 1 - d / RADIUS;
              const f = t * t * (3 - 2 * t) * lens.on; // smoothstep falloff
              const push = PUSH * f;
              if (d > 0.001) {
                x += (dx / d) * push;
                y += (dy / d) * push;
              }
              boost = f;
            }
          }

          const size = BASE + boost * (mode === "ripple" ? 5 : 4);
          const alpha = (baseAlpha + boost * 0.55) * fade;
          ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;

      if (mode === "ripple") {
        if (now - lastAuto > 2400) {
          lastAuto = now;
          ripples.push({ x: w * (0.15 + Math.random() * 0.7), y: h * (0.55 + Math.random() * 0.4), t0: now });
          if (ripples.length > 6) ripples.shift();
        }
        draw(now);
        return;
      }

      // cursor: ease the lens toward the pointer, and its strength in/out
      const settled =
        Math.abs(lens.x - target.x) < 0.3 && Math.abs(lens.y - target.y) < 0.3 && Math.abs(lens.on - target.on) < 0.002;
      if (settled) return; // nothing moving, skip the redraw
      if (lens.on < 0.001 && target.on > 0) {
        lens.x = target.x; // appear at the pointer rather than sliding in from far away
        lens.y = target.y;
      }
      lens.x += (target.x - lens.x) * 0.14;
      lens.y += (target.y - lens.y) * 0.14;
      lens.on += (target.on - lens.on) * 0.08;
      draw(now);
    };

    const last = { x: -1, y: -1 };
    const onPointer = (e: PointerEvent | { clientX: number; clientY: number; pointerType?: string }) => {
      if (e.pointerType === "touch") return;
      last.x = e.clientX;
      last.y = e.clientY;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const inside = x >= 0 && y >= 0 && x <= w && y <= h;

      if (mode === "cursor") {
        target.on = inside ? 1 : 0;
        if (inside) {
          target.x = x;
          target.y = y;
        }
        return;
      }

      const now = performance.now();
      if (!inside || now - lastPointer < 650) return;
      lastPointer = now;
      ripples.push({ x, y, t0: now });
      if (ripples.length > 6) ripples.shift();
    };
    const onLeave = () => (target.on = 0);
    // The page can scroll under a still mouse: re-check where the pointer now sits
    const onScroll = () => {
      if (mode === "cursor" && last.x >= 0) onPointer({ clientX: last.x, clientY: last.y });
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    if (!reduce) {
      raf = requestAnimationFrame(loop);
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [mode, fadeTop, baseAlpha]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
