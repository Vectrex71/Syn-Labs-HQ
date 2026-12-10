import React, { useEffect, useRef } from 'react';

export const AmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // 1. Soft Ambient Floating Neon Glow Orbs in the background
    const orbCount = Math.min(Math.floor((width * height) / 45000), 12);
    // Vibrant Neon Hues: Electric Cyan, Neon Magenta, Electric Violet, Neon Emerald, Vivid Amber
    const neonOrbHues = [185, 290, 270, 160, 38, 205];
    const orbs = Array.from({ length: orbCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 150 + 90,
      hue: neonOrbHues[Math.floor(Math.random() * neonOrbHues.length)],
      alpha: Math.random() * 0.09 + 0.05
    }));

    // 2. Interactive Neon Connected Particle Network Nodes
    const particleCount = Math.min(Math.floor((width * height) / 14000), 70);
    const neonParticleHues = [185, 280, 305, 155, 38, 205]; // Cyan, Violet, Pink/Magenta, Mint, Amber, Azure

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      radius: Math.random() * 2.4 + 1.8,
      baseAlpha: Math.random() * 0.4 + 0.45, // Vivid visibility
      hue: neonParticleHues[Math.floor(Math.random() * neonParticleHues.length)],
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.03 + 0.015
    }));

    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // --- LAYER 1: Ambient Floating Neon Orbs ---
      for (let i = 0; i < orbs.length; i++) {
        const orb = orbs[i];
        orb.x += orb.vx;
        orb.y += orb.vy;

        if (orb.x < -orb.radius) orb.x = width + orb.radius;
        if (orb.x > width + orb.radius) orb.x = -orb.radius;
        if (orb.y < -orb.radius) orb.y = height + orb.radius;
        if (orb.y > height + orb.radius) orb.y = -orb.radius;

        const gradient = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.radius
        );
        gradient.addColorStop(0, `hsla(${orb.hue}, 95%, 68%, ${orb.alpha})`);
        gradient.addColorStop(0.65, `hsla(${orb.hue}, 90%, 80%, ${orb.alpha * 0.45})`);
        gradient.addColorStop(1, 'rgba(238, 242, 247, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // --- LAYER 2: Delicate Precision Grid Lines ---
      const gridSize = 60;
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = 'rgba(180, 196, 218, 0.32)'; // Clean light blueprint grid

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // --- LAYER 3: Interactive Laser Crosshairs near Cursor ---
      if (mouseX > -500) {
        const startX = Math.floor((mouseX - 260) / gridSize) * gridSize;
        const endX = Math.floor((mouseX + 260) / gridSize) * gridSize;
        const startY = Math.floor((mouseY - 260) / gridSize) * gridSize;
        const endY = Math.floor((mouseY + 260) / gridSize) * gridSize;

        for (let gx = startX; gx <= endX; gx += gridSize) {
          for (let gy = startY; gy <= endY; gy += gridSize) {
            const d = Math.hypot(gx - mouseX, gy - mouseY);
            if (d < 240) {
              const crossAlpha = (1 - d / 240) * 0.55;
              ctx.strokeStyle = `rgba(6, 182, 212, ${crossAlpha})`;
              ctx.lineWidth = 1.3;
              ctx.beginPath();
              ctx.moveTo(gx - 5, gy);
              ctx.lineTo(gx + 5, gy);
              ctx.moveTo(gx, gy - 5);
              ctx.lineTo(gx, gy + 5);
              ctx.stroke();
            }
          }
        }
      }

      // --- LAYER 4: Neon Connected Mesh Network Lines ---
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 155) {
            const lineAlpha = (1 - dist / 155) * 0.45;
            
            // Gradient neon line between two nodes
            const lineGrad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            lineGrad.addColorStop(0, `hsla(${p1.hue}, 95%, 52%, ${lineAlpha})`);
            lineGrad.addColorStop(1, `hsla(${p2.hue}, 95%, 52%, ${lineAlpha})`);

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = lineGrad;
            ctx.lineWidth = lineAlpha > 0.22 ? 1.5 : 1.0;
            ctx.stroke();
          }
        }
      }

      // --- LAYER 5: Glowing Neon Particle Nodes with Mouse Physics ---
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Dynamic mouse interaction: gentle repulsion
        const dxMouse = mouseX - p.x;
        const dyMouse = mouseY - p.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < 180) {
          const force = (1 - distMouse / 180) * 1.8;
          p.x -= (dxMouse / distMouse) * force;
          p.y -= (dyMouse / distMouse) * force;
        }

        const currentAlpha = p.baseAlpha + Math.sin(p.pulse) * 0.22;
        const currentRadius = p.radius + Math.sin(p.pulse) * 0.6;

        // 1. Saturated Neon Aura Halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${currentAlpha * 0.28})`;
        ctx.fill();

        // 2. High-intensity Vivid Neon Core with Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 50%, ${currentAlpha})`;
        ctx.shadowColor = `hsla(${p.hue}, 100%, 58%, 0.9)`;
        ctx.shadowBlur = 14;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};
