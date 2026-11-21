import React, { useEffect, useRef } from "react";

export const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Multi-color palette for particles
    const particleColors = [
      { r: 214, g: 180, b: 106, hex: "#D6B46A" }, // Gold
      { r: 253, g: 224, b: 150, hex: "#FDE096" }, // Champagne Gold
      { r: 139, g: 92,  b: 246, hex: "#8B5CF6" }, // Violet
      { r: 196, g: 181, b: 253, hex: "#C4B5FD" }, // Soft Violet
      { r: 56,  g: 189, b: 248, hex: "#38BDF8" }, // Sky Cyan
      { r: 244, g: 63,  b: 94,  hex: "#F43F5E" }, // Rose / Magenta
      { r: 255, g: 255, b: 255, hex: "#FFFFFF" }  // White
    ];

    // Responsive optimized particle count
    const numParticles = Math.min(Math.floor((width * height) / 16000), 65);
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: typeof particleColors[0];
      alpha: number;
    }> = [];

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 0.8,
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
        alpha: Math.random() * 0.5 + 0.3
      });
    }

    let mouseX = width / 2;
    let mouseY = height * 0.35;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);

    // Pause canvas completely when scrolled offscreen!
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !animationFrameId) {
            animationFrameId = requestAnimationFrame(render);
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let time = 0;
    const maxLineDistSq = 110 * 110;

    // Render loop
    const render = () => {
      if (!isVisible) {
        animationFrameId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      time += 0.015;

      // Smooth mouse lerping
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      // 1. Ambient Gold Nebula
      const goldNebula = ctx.createRadialGradient(
        width * 0.35,
        height * 0.3,
        15,
        width * 0.35,
        height * 0.3,
        width * 0.45
      );
      goldNebula.addColorStop(0, "rgba(214, 180, 106, 0.14)");
      goldNebula.addColorStop(0.6, "rgba(214, 180, 106, 0.02)");
      goldNebula.addColorStop(1, "rgba(8, 8, 11, 0)");
      ctx.fillStyle = goldNebula;
      ctx.fillRect(0, 0, width, height);

      // 2. Ambient Violet Nebula
      const violetNebula = ctx.createRadialGradient(
        width * 0.7,
        height * 0.35,
        20,
        width * 0.7,
        height * 0.35,
        width * 0.45
      );
      violetNebula.addColorStop(0, "rgba(139, 92, 246, 0.16)");
      violetNebula.addColorStop(0.6, "rgba(91, 33, 182, 0.03)");
      violetNebula.addColorStop(1, "rgba(8, 8, 11, 0)");
      ctx.fillStyle = violetNebula;
      ctx.fillRect(0, 0, width, height);

      // Fast multi-color constellation connections (comparing squared distances)
      ctx.lineWidth = 0.75;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxLineDistSq) {
            const distRatio = 1 - Math.sqrt(distSq) / 110;
            const alpha = distRatio * 0.25;
            ctx.strokeStyle = `rgba(${p1.color.r}, ${p1.color.g}, ${p1.color.b}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 opacity-90 transform-gpu"
      aria-hidden="true"
    />
  );
};
