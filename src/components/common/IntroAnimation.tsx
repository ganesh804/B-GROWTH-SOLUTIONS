'use client';

import React, { useEffect, useState } from 'react';

export default function IntroAnimation() {
  const [logoIn, setLogoIn] = useState(false);
  const [tagIn, setTagIn] = useState(false);
  const [split, setSplit] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('bg_intro_v4')) {
      setGone(true);
      return;
    }

    const t0 = setTimeout(() => setLogoIn(true), 120);
    const t1 = setTimeout(() => setTagIn(true), 420);
    const t2 = setTimeout(() => setSplit(true), 2100);
    const t3 = setTimeout(() => {
      setGone(true);
      sessionStorage.setItem('bg_intro_v4', '1');
    }, 2800);

    return () => {
      [t0, t1, t2, t3].forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      id="bg-intro-overlay"
      aria-hidden="true"
      className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden select-none"
      style={{
        transform: split ? 'translateY(-100%)' : 'translateY(0)',
        transition: split ? 'transform 0.72s cubic-bezier(0.76, 0, 0.24, 1)' : 'none',
      }}
    >
      {/* Rich Royal-Blue Gradient Backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0F5BC2_0%,#106CD9_50%,#1A73E8_100%)]" />

      {/* Centre Lockup */}
      <div
        className="relative z-10 h-full flex flex-col items-center justify-center px-6"
        style={{
          opacity: split ? 0 : 1,
          transition: split ? 'opacity 0.28s ease' : 'none',
        }}
      >
        {/* Official Logo */}
        <div
          style={{
            opacity: logoIn ? 1 : 0,
            transform: logoIn ? 'scale(1) translateY(0)' : 'scale(0.92) translateY(12px)',
            transition: 'opacity 0.5s ease, transform 0.6s cubic-bezier(0.34, 1.4, 0.64, 1)',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/nav-logo.png"
            alt="B Growth Solutions"
            width={240}
            height={52}
            className="w-48 sm:w-60 h-auto object-contain drop-shadow-[0_10px_30px_rgba(11,20,32,0.2)]"
          />
        </div>

        {/* Tagline */}
        <div
          className="mt-5 text-center"
          style={{
            opacity: tagIn ? 1 : 0,
            transform: tagIn ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.45s ease, transform 0.45s ease',
          }}
        >
          <p className="font-sans text-xs sm:text-sm font-medium tracking-[0.16em] text-white/90">
            We Decode. We Strategize. We Grow.
          </p>
        </div>

        {/* Sleek Progress Pill */}
        <div className="mt-10 w-36 h-1 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full"
            style={{
              width: logoIn ? '100%' : '0%',
              transition: logoIn ? 'width 1.9s cubic-bezier(0.4, 0, 0.2, 1) 0.1s' : 'none',
            }}
          />
        </div>
      </div>
    </div>
  );
}
