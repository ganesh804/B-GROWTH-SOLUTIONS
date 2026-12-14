import React from 'react';
import Link from 'next/link';
import QuoteWizard from '@/components/quote/QuoteWizard';
import { CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'Get an Instant Project Quote | B Growth Solutions',
  description: 'Interactive multi-step quote calculator for website development, poster design, and video editing. Receive an itemized proposal.',
};

export default function QuotePage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#1853CF] via-[#3B76EA] via-75% to-[#EDF3FF]">
      {/* Ambient Sky Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.35) 1.25px, transparent 1.25px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* ================================================================
          TOP BAR — B Growth Solutions Logo Only
          ================================================================ */}
      <header className="relative z-20 w-full px-5 sm:px-8 lg:px-10 py-4 sm:py-5">
        <Link href="/" className="inline-flex items-center group">
          <img
            src="/nav-logo.png"
            alt="B Growth Solutions"
            className="h-9 sm:h-10 lg:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </Link>
      </header>

      {/* ================================================================
          HERO HEADER
          ================================================================ */}
      <section className="relative z-10 pt-8 sm:pt-10 pb-10 sm:pb-12">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 text-center space-y-5">
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
            Calculate Your<br />
            <span className="italic font-normal text-blue-100">Project Scope.</span>
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-normal">
            Answer a few quick questions to receive a tailored milestone breakdown and formal proposal within 24 hours.
          </p>
        </div>
      </section>

      {/* ================================================================
          WIZARD SECTION
          ================================================================ */}
      <section className="relative z-10 pb-20 sm:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

          <div className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(24,83,207,0.09)] border border-blue-200/70 p-6 sm:p-10">
            <QuoteWizard />
          </div>

          {/* Confidence Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              'No obligation proposal & consultation',
              'Clear fixed-fee milestone pricing',
              'Full source code & asset ownership',
            ].map((text, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-blue-200/70 shadow-[0_8px_24px_rgba(24,83,207,0.05)]"
              >
                <CheckCircle className="w-5 h-5 text-[#1853CF] flex-shrink-0" />
                <span className="text-xs font-semibold text-[#0B1420]">
                  {text}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}

