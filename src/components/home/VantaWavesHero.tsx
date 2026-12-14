'use client';

import { useEffect, useRef } from 'react';

/**
 * Animated 3D Vanta.js WAVES atmospheric backdrop for the Home Hero section.
 */
export default function VantaWavesHero() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let vantaEffect: { destroy: () => void } | null = null;
    let cancelled = false;

    async function initWaves() {
      try {
        const THREE = await import('three');
        const vantaModule = await import('vanta/dist/vanta.waves.min');
        const WAVES = vantaModule.default ?? vantaModule;

        if (cancelled || !containerRef.current) return;

        vantaEffect = WAVES({
          el: containerRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 400.0,
          minWidth: 400.0,
          scale: 1.0,
          scaleMobile: 1.0,
          waveHeight: 20.0,
          color: 0x1243b5,
          waveSpeed: 0.5,
          zoom: 0.85,
        });

        window.dispatchEvent(new Event('resize'));
      } catch (err) {
        console.warn('Vanta WAVES hero failed to initialize:', err);
      }
    }

    initWaves();

    return () => {
      cancelled = true;
      if (vantaEffect) {
        vantaEffect.destroy();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none opacity-65"
    />
  );
}
