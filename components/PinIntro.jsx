"use client";
import { useEffect, useRef, useState } from "react";

const DURATION = 1800; // ms for the curtain to reach the bottom
const COVER = "#2A1409"; // ink
const COLORS = ["#8F4513", "#F8E6D6", "#FDF3EA", "#C46A2B"];

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function PinIntro() {
  const canvasRef = useRef(null);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const pins = [];
    const spawn = (edgeY, edgeSpeed) => {
      const count = Math.ceil(W / 40);
      for (let i = 0; i < count; i++) {
        pins.push({
          x: Math.random() * W,
          y: edgeY - Math.random() * 30,
          vy: edgeSpeed * (0.6 + Math.random() * 0.9) + 2,
          len: 8 + Math.random() * 14,
          r: 1.6 + Math.random() * 1.6,
          color: COLORS[(Math.random() * COLORS.length) | 0],
          life: 1,
        });
      }
    };

    const start = performance.now();
    let prevEdge = 0;
    let raf;
    let first = true;

    const frame = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      const edge = easeInOut(t) * H;
      const edgeSpeed = edge - prevEdge;
      prevEdge = edge;

      ctx.clearRect(0, 0, W, H);

      // Remaining cover below the curtain edge.
      ctx.fillStyle = COVER;
      ctx.fillRect(0, edge, W, H - edge);

      if (t < 1) spawn(edge, edgeSpeed);

      // Falling pins: round head on top, needle pointing down.
      for (let i = pins.length - 1; i >= 0; i--) {
        const p = pins[i];
        p.vy += 0.35;
        p.y += p.vy;
        if (p.y < edge) p.life -= 0.04; // fade once above the edge, over the site
        if (p.life <= 0 || p.y - p.len > H) {
          pins.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.strokeStyle = p.color;
        ctx.fillStyle = p.color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - p.len);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(p.x, p.y - p.len, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (first) {
        first = false;
        setStarted(true); // canvas now paints the cover itself
      }

      if (t < 1 || pins.length) raf = requestAnimationFrame(frame);
      else setDone(true);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  if (done) return null;

  return (
    <div aria-hidden="true" className={`pin-intro pointer-events-none fixed inset-0 z-[100] ${
        started ? "" : "bg-[#2A1409]"
      }`}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
