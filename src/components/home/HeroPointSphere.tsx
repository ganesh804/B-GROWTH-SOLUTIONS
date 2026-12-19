'use client';

import React, { useEffect, useRef } from 'react';

interface SpherePoint {
  bx: number;
  by: number;
  bz: number;
  size: number;
  phase: number;
  tone: 'white' | 'ice' | 'sky';
}

export default function HeroPointSphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const POINT_COUNT = 3600;
    const points: SpherePoint[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < POINT_COUNT; i++) {
      const y = 1 - (i / (POINT_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      // Subtle organic jitter so the sphere feels alive like Antimatter's point cloud
      const jitter = 0.93 + Math.sin(i * 12.9898) * 0.07;

      points.push({
        bx: Math.cos(theta) * radiusAtY * jitter,
        by: y * jitter,
        bz: Math.sin(theta) * radiusAtY * jitter,
        size: 0.55 + ((i * 7) % 10) * 0.105,
        phase: (i * 0.37) % (Math.PI * 2),
        tone: i % 5 === 0 ? 'sky' : i % 2 === 0 ? 'ice' : 'white',
      });
    }

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };

    resize();
    window.addEventListener('resize', resize);

    let mouseX = 0;
    let mouseY = 0;
    let cursorCanvasX = -9999;
    let cursorCanvasY = -9999;
    let isPointerInside = false;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      mouseX = Math.max(-1.2, Math.min(1.2, nx));
      mouseY = Math.max(-1.2, Math.min(1.2, ny));
      cursorCanvasX = e.clientX - rect.left;
      cursorCanvasY = e.clientY - rect.top;
      isPointerInside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
    };

    const onPointerLeave = () => {
      isPointerInside = false;
      mouseX = 0;
      mouseY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let rotY = 0;
    let rotX = 0.18;
    let smoothTiltX = 0;
    let smoothTiltY = 0;
    let rafId = 0;
    let startTime = performance.now();

    const render = (now: number) => {
      if (width < 640 || height === 0) {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      const t = (now - startTime) * 0.001;
      rotY += 0.0028;

      smoothTiltY += (mouseX * 0.55 - smoothTiltY) * 0.06;
      smoothTiltX += (-mouseY * 0.42 - smoothTiltX) * 0.06;

      const angleY = rotY + smoothTiltY;
      const angleX = rotX + smoothTiltX;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 640;
      const cx = width * 0.5;
      const cy = isMobile ? height * 0.39 : height * 0.50;
      const sphereRadius = Math.min(width, height) * (isMobile ? 0.285 : 0.345);
      const perspective = sphereRadius * 3.1;

      // Soft ambient core glow behind the sphere
      const glow = ctx.createRadialGradient(cx, cy, sphereRadius * 0.1, cx, cy, sphereRadius * 1.25);
      glow.addColorStop(0, 'rgba(191, 219, 254, 0.22)');
      glow.addColorStop(0.55, 'rgba(96, 165, 250, 0.09)');
      glow.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, sphereRadius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < POINT_COUNT; i++) {
        const p = points[i];
        const pulse = 1 + Math.sin(t * 1.6 + p.phase) * 0.025;

        const px = p.bx * sphereRadius * pulse;
        const py = p.by * sphereRadius * pulse;
        const pz = p.bz * sphereRadius * pulse;

        // Rotate around Y
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;

        // Rotate around X
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const scale = perspective / (perspective - z2);
        let sx = cx + x1 * scale;
        let sy = cy + y2 * scale;

        let cursorBoost = 0;
        if (isPointerInside) {
          const dx = sx - cursorCanvasX;
          const dy = sy - cursorCanvasY;
          const distSq = dx * dx + dy * dy;
          const repelRadius = 115;
          if (distSq < repelRadius * repelRadius && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / repelRadius) * 24;
            sx += (dx / dist) * force;
            sy += (dy / dist) * force;
            cursorBoost = (1 - dist / repelRadius) * 0.45;
          }
        }

        // Depth-based alpha & size (front hemisphere bright, back hemisphere subtle)
        const depthNorm = (z2 / sphereRadius + 1) * 0.5; // 0 = back, 1 = front
        const alpha = Math.min(0.95, Math.max(0.08, 0.12 + depthNorm * 0.78 + cursorBoost));
        const dotSize = p.size * scale * (0.65 + depthNorm * 0.65 + cursorBoost * 0.7);

        if (p.tone === 'white') {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        } else if (p.tone === 'ice') {
          ctx.fillStyle = `rgba(219, 234, 254, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(147, 197, 253, ${alpha.toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(sx, sy, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-[1]"
    />
  );
}
