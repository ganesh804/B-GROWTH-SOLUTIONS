import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionReveal from '@/components/home/SectionReveal';

export const metadata = {
  title: 'Services & Capabilities — Full-Stack Web, Design, Cinema Ads | B Growth Solutions',
  description: 'Enterprise Next.js development, graphic design, cinematic video editing, and commercial film shooting in Hyderabad.',
};

const serviceCapabilities = [
  {
    key: 'web',
    title: 'Web Development',
    desc: 'Next.js 14, React, TypeScript. SEO-optimised, performance-first websites.',
    image: '/images/services/service-1.jpg',
  },
  {
    key: 'app',
    title: 'App Development',
    desc: 'Cross-platform iOS & Android apps, SaaS platforms, and scalable API backends.',
    image: '/images/services/service-2.jpg',
  },
  {
    key: 'graphic',
    title: 'Graphic Design',
    desc: 'Commercial posters, brand identity, social media campaign graphics.',
    image: '/images/services/service-3.jpg',
  },
  {
    key: 'video',
    title: 'Video Editing',
    desc: 'Cinematic reels, ad cuts, YouTube edits with custom color grading.',
    image: '/images/services/service-4.jpg',
  },
  {
    key: 'film',
    title: 'Commercial Film Shoot',
    desc: 'Cinema 4K commercial ads, corporate brand films, multi-camera sets.',
  },
  {
    key: 'n8n',
    title: 'n8n Automation',
    desc: 'End-to-end n8n workflows, CRM sync, webhooks, and AI agent orchestration.',
    image: '/images/services/service-6.jpg',
  },
  {
    key: 'ugc',
    title: 'UGC Content Creation',
    desc: 'Authentic creator-led reels, product demos, and high-converting ad hooks for social.',
    image: '/images/services/service-7.jpg',
  },
  {
    key: 'uiux',
    title: 'UI/UX Design',
    desc: 'Interactive Figma prototypes, user flows, and conversion-focused product UI.',
    image: '/images/services/service-8.jpg',
  },
  {
    key: 'logo',
    title: 'Logo Design',
    desc: 'Bespoke geometric logos, responsive wordmarks, and scalable vector brand kits.',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-[#0B1420]">

      {/* ================================================================
          HERO — Full-Screen Brand Blue (#1853CF) to White + 3D Point Sphere
          ================================================================ */}
      <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[linear-gradient(180deg,#0F5BC2_0%,#106CD9_50%,#1A73E8_100%)] pt-24 sm:pt-28 pb-10 sm:pb-12">
        {/* Small bottom white fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-10 bg-gradient-to-t from-white via-white/60 to-transparent z-[5]"
        />

        {/* UnitPay-Style Ambient Sky Dots (hidden on mobile) */}
        <div aria-hidden="true" className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden z-[1]">
          {[
            { top: '16%', left: '12%', size: 'w-1 h-1', op: 'bg-white/60' },
            { top: '24%', left: '22%', size: 'w-1.5 h-1.5', op: 'bg-blue-100/70' },
            { top: '19%', left: '38%', size: 'w-1 h-1', op: 'bg-white/45' },
            { top: '14%', left: '64%', size: 'w-1 h-1', op: 'bg-white/65' },
            { top: '27%', left: '78%', size: 'w-1.5 h-1.5', op: 'bg-blue-100/65' },
            { top: '21%', left: '89%', size: 'w-1 h-1', op: 'bg-white/50' },
            { top: '38%', left: '8%', size: 'w-1.5 h-1.5', op: 'bg-white/55' },
            { top: '44%', left: '19%', size: 'w-1 h-1', op: 'bg-blue-100/60' },
            { top: '35%', left: '84%', size: 'w-1 h-1', op: 'bg-white/60' },
            { top: '48%', left: '92%', size: 'w-1.5 h-1.5', op: 'bg-blue-100/55' },
            { top: '57%', left: '14%', size: 'w-1 h-1', op: 'bg-white/45' },
            { top: '62%', left: '29%', size: 'w-1 h-1', op: 'bg-blue-100/50' },
            { top: '54%', left: '73%', size: 'w-1 h-1', op: 'bg-white/55' },
            { top: '65%', left: '82%', size: 'w-1.5 h-1.5', op: 'bg-white/45' },
            { top: '31%', left: '49%', size: 'w-1 h-1', op: 'bg-white/50' },
            { top: '59%', left: '53%', size: 'w-1 h-1', op: 'bg-blue-100/60' },
          ].map((dot, idx) => (
            <span
              key={idx}
              style={{ top: dot.top, left: dot.left }}
              className={`absolute rounded-full ${dot.size} ${dot.op} shadow-[0_0_8px_rgba(255,255,255,0.65)]`}
            />
          ))}
        </div>

        {/* Bright Background Watermark */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none flex items-center justify-center overflow-hidden px-4 z-0 -translate-y-28 sm:-translate-y-28"
        >
          <span className="text-[clamp(1.6rem,6.4vw,7.2rem)] font-bold uppercase tracking-[-0.03em] text-white/30 whitespace-nowrap leading-none">
            STUDIO CAPABILITIES
          </span>
        </div>

        <div className="relative z-10 w-full flex-1 flex flex-col justify-between px-6 sm:px-10 lg:px-14">

          {/* Centered Hero Copy */}
          <div className="relative max-w-4xl mx-auto text-center my-auto py-4 sm:py-6 -translate-y-4 sm:translate-y-10">
            <h1 className="font-sans text-[clamp(2.25rem,4.6vw,3.85rem)] font-normal leading-[1.08] tracking-[-0.03em] text-white sm:pb-16 sm:-translate-x-10">
              Services{' '}
              <span className="sm:relative sm:inline-block italic font-semibold text-blue-100">
                Built To
                <span className="block mt-1 sm:absolute sm:left-0 sm:top-full not-italic font-semibold whitespace-nowrap text-white">
                  Dominate<span className="font-normal text-blue-100">.</span>
                </span>
              </span>
            </h1>
          </div>

          {/* Bottom Bar: Description + CTAs (Left) */}
          <div className="pt-6 flex flex-col items-start justify-end gap-4 max-w-xl">
            <p className="text-xs sm:text-[13px] text-white/95 font-medium leading-relaxed">
              Full-stack Next.js engineering, brand systems, cinematic video production, and AI automation — engineered under one roof for measurable growth.
            </p>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#3B82F6] hover:from-[#1446B0] hover:to-[#2563EB] text-white text-[11px] sm:text-sm font-bold rounded-full transition-all shadow-[0_10px_24px_rgba(24,83,207,0.35)] hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>GET FREE PROPOSAL</span>
                <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-6 py-2.5 bg-white hover:bg-blue-50 text-[#0B1420] hover:text-[#1853CF] text-[11px] sm:text-sm font-bold rounded-full border border-slate-200 hover:border-[#1853CF] transition-all shadow-xs whitespace-nowrap"
              >
                <span>VIEW PRICING TIERS</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ================================================================
          SERVICES GRID — Clean SaaS Catalog Cards (Image 2 Reference)
          ================================================================ */}
      <section className="bg-gradient-to-b from-white via-[#F8FAFF] to-white py-20 sm:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between gap-4 mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1420] tracking-tight">
              Studio Capabilities
            </h2>
            <Link
              href="/pricing"
              className="text-xs sm:text-sm font-bold text-[#1853CF] hover:underline flex items-center gap-1"
            >
              <span>View Pricing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCapabilities.map((cat, i) => (
              <SectionReveal key={cat.title} delay={i * 0.03} className="h-full">
                <div className="h-full bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:border-[#1853CF]/40 hover:shadow-[0_18px_40px_rgba(24,83,207,0.10)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between text-center">
                  <div>
                    {/* Top Visual Showcase Stage */}
                    <div className="w-full h-44 rounded-xl bg-white flex items-center justify-center mb-4 overflow-hidden">
                      {cat.image ? (
                        <img
                          src={cat.image}
                          alt={cat.title}
                          className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : cat.key === 'film' ? (
                        <svg viewBox="0 0 180 120" className="w-36 h-28 transition-transform duration-300 group-hover:scale-105" fill="none">
                          <rect x="28" y="34" width="84" height="54" rx="10" fill="#0B1420" />
                          <rect x="36" y="42" width="38" height="26" rx="4" fill="#1853CF" opacity="0.25" stroke="#3B82F6" strokeWidth="1.5" />
                          <path d="M112 46l34-14v58l-34-14V46z" fill="#1853CF" />
                          <circle cx="54" cy="24" r="12" fill="#E2E8F0" stroke="#0B1420" strokeWidth="3" />
                          <circle cx="86" cy="24" r="12" fill="#E2E8F0" stroke="#0B1420" strokeWidth="3" />
                          <circle cx="148" cy="61" r="6" fill="#60A5FA" />
                          <rect x="44" y="92" width="52" height="6" rx="3" fill="#CBD5E1" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 180 120" className="w-36 h-28 transition-transform duration-300 group-hover:scale-105" fill="none">
                          <rect x="30" y="16" width="120" height="88" rx="14" fill="#F8FAFF" stroke="#DBEAFE" strokeWidth="1.5" />
                          <circle cx="90" cy="60" r="30" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 4" />
                          <circle cx="90" cy="60" r="18" stroke="#3B82F6" strokeWidth="1.5" />
                          <path d="M74 74L90 36l16 38-16-8-16 8z" fill="#1853CF" />
                          <circle cx="90" cy="36" r="3" fill="#FFFFFF" stroke="#1853CF" strokeWidth="2" />
                          <circle cx="74" cy="74" r="3" fill="#FFFFFF" stroke="#1853CF" strokeWidth="2" />
                          <circle cx="106" cy="74" r="3" fill="#FFFFFF" stroke="#1853CF" strokeWidth="2" />
                        </svg>
                      )}
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-[17px] font-extrabold text-[#0B1420] tracking-tight mb-1.5 group-hover:text-[#1853CF] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-[13px] leading-relaxed mb-6 px-1">
                      {cat.desc}
                    </p>
                  </div>

                  {/* Full-Width Bottom Pill Action */}
                  <Link
                    href="/quote"
                    className="w-full py-2.5 px-4 rounded-full bg-slate-100 hover:bg-[#1853CF] text-[#0B1420] hover:text-white text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 transition-all duration-200"
                  >
                    <span>+ Get Proposal</span>
                  </Link>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
