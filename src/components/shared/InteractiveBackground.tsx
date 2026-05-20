import { useEffect, useRef } from "react";

export function InteractiveBackground() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = Math.min(1.5, window.devicePixelRatio || 1);
    let raf = 0;
    let active = true;
    let visible = true;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -9999, y: -9999 };
    const dots: { x: number; y: number; vx: number; vy: number }[] = [];

    const resize = () => {
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      // Cap to viewport size — prevents allocating a canvas buffer as tall as all sections
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      dots.length = 0;
      // Cap at 60 dots — O(n²) line pass is 60*59/2 = 1,770 iters vs 180*179/2 = 16,110
      const count = Math.min(60, Math.max(30, Math.floor((w * h) / 12000)));
      for (let i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
        });
      }
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const start = () => {
      if (!raf && active) raf = requestAnimationFrame(draw);
    };

    const updateActivity = () => {
      active = visible && !document.hidden && !prefersReducedMotion.matches;
      if (active) start();
      else stop();
    };

    const draw = () => {
      raf = 0;
      if (!active) return;

      ctx.clearRect(0, 0, w, h);

      // Update positions and draw all dots in one batched path
      ctx.fillStyle = "hsla(32, 100%, 39%, 1.00)";
      ctx.beginPath();
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq > 0 && distSq < 90000) {
          const dist = Math.sqrt(distSq);
          d.x += (dx / dist) * 2.8;
          d.y += (dy / dist) * 2.8;
        }
        // moveTo start-of-arc prevents a line connecting consecutive arcs
        ctx.moveTo(d.x + 1.4, d.y);
        ctx.arc(d.x, d.y, 1.4, 0, Math.PI * 2);
      }
      ctx.fill();

      // Draw all connections in one batched stroke — single fill/stroke call per frame
      ctx.beginPath();
      ctx.strokeStyle = "rgba(201, 169, 97, 0.4)";
      ctx.lineWidth = 0.6;
      const MAX_DIST_SQ = 4900; // 70px — reduced from 90px, cuts ~40% of pair checks
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          if (dx * dx + dy * dy < MAX_DIST_SQ) {
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
          }
        }
      }
      ctx.stroke();

      raf = requestAnimationFrame(draw);
    };

    const onResize = () => {
      resize();
      init();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        updateActivity();
      },
      { rootMargin: "200px" },
    );

    resize();
    init();
    updateActivity();
    io.observe(wrapper);
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", updateActivity);
    prefersReducedMotion.addEventListener("change", updateActivity);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", updateActivity);
      prefersReducedMotion.removeEventListener("change", updateActivity);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: -1 }}
      aria-hidden
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-90"
      />
    </div>
  );
}
