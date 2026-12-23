"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  gold: boolean;
}

interface SnowfallProps {
  /** Flakes per 10,000 px² of the parent. Kept low so it reads as ambience. */
  density?: number;
  className?: string;
}

/**
 * Seasonal snowfall drawn to a canvas that fills its positioned parent. It
 * only reads on the dark sections: cream flakes vanish against cream.
 *
 * A canvas instead of a few hundred DOM nodes keeps layout and paint cheap.
 * The animation stops while the section is offscreen or the tab is hidden,
 * and it never starts for users who prefer reduced motion.
 */
export function Snowfall({ density = 0.9, className }: SnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let visible = true;
    let last = performance.now();

    const spawn = (anywhere: boolean): Flake => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -6,
      r: 0.8 + Math.random() * 2.2,
      speed: 18 + Math.random() * 32,
      drift: 6 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      // A few gold flakes that twinkle, to tie in with the brand's gold.
      gold: Math.random() < 0.14,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.min(220, Math.round(((width * height) / 10000) * density));
      flakes = Array.from({ length: target }, () => spawn(true));
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += dt * 0.9;
        f.y += f.speed * dt;
        f.x += Math.sin(f.phase) * f.drift * dt;
        if (f.y > height + 6) flakes[i] = spawn(false);

        const alpha = f.gold ? 0.45 + Math.sin(f.phase * 3) * 0.35 : 0.55;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold
          ? `rgba(237, 217, 163, ${alpha})` // --color-gold-pale
          : `rgba(247, 241, 232, ${alpha})`; // --color-cream
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (frame || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersection.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("absolute inset-0 h-full w-full pointer-events-none", className)}
    />
  );
}
