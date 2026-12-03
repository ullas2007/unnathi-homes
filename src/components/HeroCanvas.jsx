import { useEffect, useRef } from "react";

/* Faint 3D background for the hero only: slow-drifting soft orbs and thin
   rotating outlines in navy and gold, at very low opacity. Pauses when the
   hero is off screen or the tab is hidden. Nothing renders at all when the
   user prefers reduced motion. */
function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    function resize() {
      const rect = parent.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const shapes = [];
    for (let i = 0; i < 14; i++) {
      const gold = i % 3 === 0;
      shapes.push({
        x: Math.random(),
        y: Math.random(),
        r: 30 + Math.random() * 90,
        vx: (Math.random() - 0.5) * 0.00004,
        vy: (Math.random() - 0.5) * 0.00004,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.0002,
        sides: 3 + Math.floor(Math.random() * 3),
        gold,
        alpha: gold ? 0.1 + Math.random() * 0.08 : 0.05 + Math.random() * 0.06,
        depth: 0.3 + Math.random() * 0.7,
      });
    }

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let tx = 0.5;
    let ty = 0.5;
    function onMove(e) {
      tx = e.clientX / window.innerWidth;
      ty = e.clientY / window.innerHeight;
    }
    if (finePointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(parent);

    let raf = 0;
    let last = performance.now();
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(now - last, 50);
      last = now;
      mouseX += (tx - mouseX) * 0.02;
      mouseY += (ty - mouseY) * 0.02;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const s of shapes) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.vr * dt;
        if (s.x < -0.2) s.x = 1.2;
        if (s.x > 1.2) s.x = -0.2;
        if (s.y < -0.2) s.y = 1.2;
        if (s.y > 1.2) s.y = -0.2;
        const px = (s.x + (mouseX - 0.5) * 0.06 * s.depth) * w;
        const py = (s.y + (mouseY - 0.5) * 0.06 * s.depth) * h;
        const color = s.gold ? "245, 158, 11" : "190, 205, 255";
        const g = ctx.createRadialGradient(px, py, 0, px, py, s.r);
        g.addColorStop(0, `rgba(${color}, ${s.alpha})`);
        g.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(s.rot);
        ctx.strokeStyle = `rgba(${color}, ${s.alpha + 0.08})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let k = 0; k <= s.sides; k++) {
          const a = (k / s.sides) * Math.PI * 2;
          const rr = s.r * 0.55;
          const x = Math.cos(a) * rr;
          const y = Math.sin(a) * rr;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      if (finePointer) {
        window.removeEventListener("pointermove", onMove);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}

export default HeroCanvas;
