import { useEffect, useRef } from "react";

export function LiveBg({ cover, isPlaying }: { cover: string; isPlaying: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const particles = Array.from({ length: 38 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.5 + 1,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -Math.random() * 1.2 - 0.3,
      hue: Math.random() > 0.5 ? 275 : 320,
    }));

    let t = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      t += isPlaying ? 0.03 : 0.005;

      // Smooth Neon Laser Waves
      for (let line = 0; line < 3; line++) {
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle =
          line === 0
            ? "rgba(168, 85, 247, 0.35)"
            : line === 1
            ? "rgba(236, 72, 153, 0.3)"
            : "rgba(6, 182, 212, 0.25)";

        for (let x = 0; x <= w; x += 24) {
          const amp = isPlaying ? 45 + line * 15 : 12;
          const y =
            h * 0.55 +
            Math.sin(x * 0.004 + t + line * 1.5) * amp +
            Math.cos(x * 0.008 - t * 1.2) * (amp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Floating Neon Sparks
      for (const p of particles) {
        p.x += p.vx * (isPlaying ? 1.8 : 0.4);
        p.y += p.vy * (isPlaying ? 1.8 : 0.4);
        if (p.y < 0) {
          p.y = h;
          p.x = Math.random() * w;
        }
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 95%, 65%, ${isPlaying ? 0.75 : 0.3})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [isPlaying]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#090512]">
      {/* Fast Static Radial Glows (Zero GPU lag) */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(168,85,247,0.28), transparent 50%), radial-gradient(circle at 80% 75%, rgba(236,72,153,0.25), transparent 50%)",
        }}
      />
      {/* Subtle Album Art Tint */}
      <img
        src={cover}
        alt=""
        className="size-full object-cover opacity-15 mix-blend-screen"
      />
      {/* Smooth 60FPS Neon Waves & Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}