// MoneyRainBackground.jsx
import { useEffect, useRef } from "react";

export default function MoneyRainBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0); // reset transform
      ctx.scale(dpr, dpr); // scale for sharpness
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const symbols = [];
    const SYMBOL_COUNT = 150;
    const chars = ["$", "€", "₿"];

    for (let i = 0; i < SYMBOL_COUNT; i++) {
      symbols.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        speedY: Math.random() * 2 + 1,
        speedX: Math.random() * 0.5 - 0.25,
        size: Math.random() * 20 + 10,
        char: chars[Math.floor(Math.random() * chars.length)],
        color: Math.random() > 0.5 ? "#FFD700" : "#0B5D1E",
      });
    }

    let animationId;
    const animate = () => {
      const gradient = ctx.createLinearGradient(0, 0, window.innerWidth, window.innerHeight);
      gradient.addColorStop(0, "#FFFFFF");
      gradient.addColorStop(1, "#FFFFFF");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      symbols.forEach((s) => {
        ctx.fillStyle = s.color;
        ctx.font = `bold ${s.size}px Arial`;
        ctx.fillText(s.char, s.x, s.y);

        s.y += s.speedY;
        s.x += s.speedX;

        if (s.y > window.innerHeight) s.y = 0;
        if (s.x > window.innerWidth) s.x = 0;
        if (s.x < 0) s.x = window.innerWidth;
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
}
