import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const GoldenParticlesCanvas = forwardRef(function GoldenParticlesCanvas(
  { dense = false },
  ref
) {
  const canvasRef = useRef(null);
  const burstsRef = useRef([]);

  useImperativeHandle(ref, () => ({
    burst(count = 48) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      for (let i = 0; i < count; i++) {
        burstsRef.current.push({
          x: w / 2 + (Math.random() - 0.5) * 260,
          y: h * 0.5,
          vx: (Math.random() - 0.5) * 5,
          vy: -1.8 - Math.random() * 4.5,
          r: 1.5 + Math.random() * 2.8,
          alpha: 0.92,
          decay: 0.008 + Math.random() * 0.008,
        });
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const ambientCount = dense ? 42 : 24;
    const dust = Array.from({ length: ambientCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.9,
      vy: -0.14 - Math.random() * 0.28,
      vx: (Math.random() - 0.5) * 0.2,
      alpha: 0.16 + Math.random() * 0.3,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -10) {
          d.y = height + 10;
          d.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 162, 101, ${d.alpha})`;
        ctx.fill();
      }

      const bursts = burstsRef.current;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 162, 101, ${p.alpha})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [dense]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
});

export default GoldenParticlesCanvas;
