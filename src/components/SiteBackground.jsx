import { useEffect, useRef, useState } from "react";

function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}

export default function SiteBackground() {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const frameRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0, has: false });
  const themeRef = useRef({ light: false });
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function syncTheme() {
      const light = document.documentElement.classList.contains("light");
      themeRef.current.light = light;
      setIsLight(light);
    }

    const particles = [];
    const maxParticles = prefersReduced ? 28 : 60;

    const state = {
      w: 1,
      h: 1,
      dpr: 1,
    };

    function resize() {
      state.w = window.innerWidth;
      state.h = window.innerHeight;
      state.dpr = clamp(window.devicePixelRatio || 1, 1, 2);

      canvas.width = Math.floor(state.w * state.dpr);
      canvas.height = Math.floor(state.h * state.dpr);
      canvas.style.width = `${state.w}px`;
      canvas.style.height = `${state.h}px`;

      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

      // Re-seed particles on resize to avoid clustering.
      particles.length = 0;
      for (let i = 0; i < maxParticles; i += 1) {
        particles.push({
          x: Math.random() * state.w,
          y: Math.random() * state.h,
          vx: (Math.random() - 0.5) * (prefersReduced ? 0.12 : 0.28),
          vy: (Math.random() - 0.5) * (prefersReduced ? 0.12 : 0.28),
          r: 1.2 + Math.random() * 1.8,
        });
      }
    }

    function onPointerMove(e) {
      mouseRef.current = { x: e.clientX, y: e.clientY, has: true };
    }

    function onPointerLeave() {
      mouseRef.current.has = false;
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    syncTheme();
    const themeObs = new MutationObserver(() => syncTheme());
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    resize();

    const linkDist = prefersReduced ? 110 : 140;
    const linkDist2 = linkDist * linkDist;

    function tick() {
      frameRef.current += 1;

      // Clear with slight alpha to create soft trails
      ctx.clearRect(0, 0, state.w, state.h);

      // Update + draw particles
      const m = mouseRef.current;
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReduced && m.has) {
          const dx = m.x - p.x;
          const dy = m.y - p.y;
          const d2 = dx * dx + dy * dy;
          // Very subtle attraction within a radius.
          const r = 220;
          if (d2 < r * r) {
            const d = Math.sqrt(d2) || 1;
            const pull = (1 - d / r) * 0.018;
            p.vx += (dx / d) * pull;
            p.vy += (dy / d) * pull;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        // Gentle damping so it doesn't accelerate forever.
        p.vx *= 0.985;
        p.vy *= 0.985;

        if (p.x < -40) p.x = state.w + 40;
        if (p.x > state.w + 40) p.x = -40;
        if (p.y < -40) p.y = state.h + 40;
        if (p.y > state.h + 40) p.y = -40;
      }

      // Lines
      const light = themeRef.current.light;
      ctx.lineWidth = light ? 1.15 : 1;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDist2) {
            const alpha = 1 - d2 / linkDist2;
            if (light) {
              ctx.strokeStyle = `rgba(37, 99, 235, ${0.10 + alpha * 0.36})`;
            } else {
              ctx.strokeStyle = `rgba(120, 190, 255, ${0.05 + alpha * 0.22})`;
            }
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Dots
      ctx.fillStyle = light ? "rgba(37, 99, 235, 0.75)" : "rgba(160, 220, 255, 0.65)";
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = window.requestAnimationFrame(tick);
    }

    if (!prefersReduced) {
      rafRef.current = window.requestAnimationFrame(tick);
    } else {
      // Render one static frame for reduced motion users.
      tick();
      window.cancelAnimationFrame(rafRef.current);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      themeObs.disconnect();
      window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Global background (no image) */}
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isLight
            ? "radial-gradient(circle at 20% 10%, rgba(124,58,237,0.22), transparent 58%), radial-gradient(circle at 80% 35%, rgba(34,211,238,0.14), transparent 55%), radial-gradient(circle at 50% 90%, rgba(59,130,246,0.12), transparent 60%)"
            : "radial-gradient(circle at 20% 10%, rgba(124,58,237,0.20), transparent 55%), radial-gradient(circle at 80% 35%, rgba(34,211,238,0.14), transparent 50%), radial-gradient(circle at 50% 90%, rgba(99,102,241,0.10), transparent 55%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />

      {/* Moving network overlay */}
      <canvas ref={canvasRef} className="absolute inset-0" style={{ opacity: isLight ? 0.78 : 0.7 }} />
    </div>
  );
}
