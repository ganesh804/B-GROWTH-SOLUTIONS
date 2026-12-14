import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { ArrowRight, ArrowUpRight, Star, Zap, Globe, Layers, Search, Compass, PenTool, Code2, Gauge, TrendingUp } from 'lucide-react';
import HomeFaqAccordion from '@/components/home/HomeFaqAccordion';
import HeroPointSphere from '@/components/home/HeroPointSphere';
import SectionReveal from '@/components/home/SectionReveal';

export const revalidate = 0;

export const metadata = {
  title: 'B Growth Solutions — Digital Solutions, Engineering & Creative Studio',
  description:
    'B Growth Solutions is a full-service digital solutions and technology company delivering Web & App Development, Branding, UI/UX, Video Production, SEO, AI Agents & n8n Automation.',
};

export default async function HomePage() {
  let testimonials: any[] = [];
  let faqs: any[] = [];

  try {
    [testimonials, faqs] = await Promise.all([
      prisma.testimonial.findMany({ where: { isFeatured: true }, orderBy: { order: 'asc' }, take: 6 }),
      prisma.fAQ.findMany({ orderBy: { order: 'asc' }, take: 6 }),
    ]);
  } catch (err) {
    console.error('HomePage database query error:', err);
  }

  const fallbackReviews = [
    {
      id: 'fallback-1',
      clientName: 'Rajesh Varma',
      role: 'Managing Partner',
      company: 'Apex Wealth Partners',
      content:
        'B Growth Solutions delivered beyond our wildest expectations. Our new Next.js platform is blazing fast, and the credibility boost directly helped us sign institutional accounts.',
    },
    {
      id: 'fallback-2',
      clientName: 'Priya Sundaram',
      role: 'Founder',
      company: 'FitVerse Technologies',
      content:
        'Their video editing team is unmatched in retention engineering. The Reels they produced for our fitness app went viral repeatedly, bringing tens of thousands of organic downloads.',
    },
    {
      id: 'fallback-3',
      clientName: 'Alexander Hayes',
      role: 'Creative Director',
      company: 'Solaria Festival Collective',
      content:
        'The campaign visuals and brand system created by B Growth Solutions turned heads everywhere. The typography, color treatment, and execution helped us sell out in 48 hours.',
    },
    {
      id: 'fallback-4',
      clientName: 'Meera Krishnan',
      role: 'Head of Growth',
      company: 'Zenith AI Labs',
      content:
        'Their n8n workflow automation and AI agent pipeline cut our manual lead qualification time by 80%. Every sprint shipped on schedule with crystal-clear communication.',
    },
    {
      id: 'fallback-5',
      clientName: 'Daniel Brooks',
      role: 'VP of Product',
      company: 'Vanguard Cloud',
      content:
        'From Figma prototypes to a Lighthouse 99 production web app, the engineering discipline at B Growth Solutions feels like having a world-class internal product team.',
    },
    {
      id: 'fallback-6',
      clientName: 'Ananya Rao',
      role: 'Co-Founder',
      company: 'Pulse Organics',
      content:
        'Our D2C conversion rate jumped 42% within weeks of launching the redesigned storefront and UGC ad creatives. Truly full-stack execution under one roof.',
    },
  ];

  const displayedTestimonials = [
    ...testimonials.map((t) => ({
      ...t,
      content: String(t.content || '').replace(/B Growth Agency/gi, 'B Growth Solutions'),
    })),
    ...fallbackReviews.slice(0, Math.max(0, 6 - testimonials.length)),
  ].slice(0, 6);

  const stats = [
    { num: '150+', label: 'Projects Delivered' },
    { num: '98%', label: 'Client Satisfaction' },
    { num: '24/7', label: 'Support Available' },
  ];

  const whyUs = [
    {
      icon: Zap,
      title: 'Speed to Market',
      desc: 'Most projects delivered in 2–4 weeks, not months. Agile sprints with daily updates.',
      gradient: 'from-[#1853CF] via-[#6095F8] to-white',
    },
    {
      icon: Globe,
      title: 'Global Standards',
      desc: 'Next.js, Lighthouse 95+, WCAG AA — built to international engineering benchmarks.',
      gradient: 'from-[#1D4ED8] via-[#6DA5FA] to-white',
    },
    {
      icon: Layers,
      title: 'Full-Stack Creative',
      desc: 'Web, apps, branding, video, AI agents, and n8n automation all under one roof.',
      gradient: 'from-[#2563EB] via-[#78AEFB] to-white',
    },
    {
      icon: Star,
      title: 'Fixed-Price Clarity',
      desc: 'No hidden retainer fees. Clear milestones, deliverables agreed before work begins.',
      gradient: 'from-[#1E40AF] via-[#5988EF] to-white',
    },
  ];

  const steps = [
    {
      n: '01',
      icon: Search,
      title: 'Diagnose',
      subtitle: 'Growth Audit & Leaks',
      gradient: 'from-[#4E8BFF] via-[#C3DBFF] to-white',
      iconColor: 'text-[#1853CF]',
    },
    {
      n: '02',
      icon: Compass,
      title: 'Prescribe',
      subtitle: 'AI & Tech Blueprint',
      gradient: 'from-[#5B94FF] via-[#CBE0FF] to-white',
      iconColor: 'text-[#1853CF]',
    },
    {
      n: '03',
      icon: PenTool,
      title: 'Prototype',
      subtitle: 'Figma UI & Motion',
      gradient: 'from-[#4583FD] via-[#BBD6FF] to-white',
      iconColor: 'text-[#1853CF]',
    },
    {
      n: '04',
      icon: Code2,
      title: 'Engineer',
      subtitle: 'Full-Stack & 4K Shoot',
      gradient: 'from-[#4E8BFF] via-[#C3DBFF] to-white',
      iconColor: 'text-[#1853CF]',
    },
    {
      n: '05',
      icon: Gauge,
      title: 'Validate',
      subtitle: 'Lighthouse 98+ & CRO',
      gradient: 'from-[#5B94FF] via-[#CBE0FF] to-white',
      iconColor: 'text-[#1853CF]',
    },
    {
      n: '06',
      icon: TrendingUp,
      title: 'Scale',
      subtitle: 'Live Client Portal',
      gradient: 'from-[#4583FD] via-[#BBD6FF] to-white',
      iconColor: 'text-[#1853CF]',
    },
  ];

  const marqueeBrands = [
    { name: 'APEX WEALTH', sector: 'FINANCE & WEALTH', iconPath: 'M3 17l6-6 4 4 8-8M17 7h4v4' },
    { name: 'ZENITH AI', sector: 'ENTERPRISE TECH', iconPath: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
    { name: 'SOLARIA FESTIVAL', sector: 'GLOBAL EVENTS', iconPath: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M12 7a5 5 0 100 10 5 5 0 000-10z' },
    { name: 'PULSE ORGANICS', sector: 'D2C COMMERCE', iconPath: 'M22 12h-4l-3 9L9 3l-3 9H2' },
    { name: 'LUMINA STUDIOS', sector: 'CINEMA & VFX', iconPath: 'M15 10l4.55-2.27A1 1 0 0121 8.62v6.76a1 1 0 01-1.45.89L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' },
    { name: 'FITVERSE', sector: 'HEALTH & ATHLETICS', iconPath: 'M14.4 14.4L9.6 9.6M18.65 7.35a2 2 0 112.83 2.83L9.83 21.83a2 2 0 11-2.83-2.83l11.65-11.65zM5.35 16.65a2 2 0 11-2.83-2.83L14.17 2.17a2 2 0 112.83 2.83L5.35 16.65z' },
    { name: 'HYPERDRIVE', sector: 'AUTO & PERFORMANCE', iconPath: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
    { name: 'URBAN KICKZ', sector: 'STREETWEAR RETAIL', iconPath: 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7' },
    { name: 'VANGUARD CLOUD', sector: 'INFRASTRUCTURE', iconPath: 'M17.5 19H9a7 7 0 116.71-9h1.79a4.5 4.5 0 110 9z' },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0B1420]">

      {/* ================================================================
          1. HERO — Full-Screen Logo-Blue (#1853CF) to White + Corner Bar
          ================================================================ */}
      <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#1853CF] via-[#3B76EA] to-white pt-24 sm:pt-28 pb-6 sm:pb-8">
        {/* Soft Atmospheric Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_75%_55%_at_50%_15%,rgba(147,197,253,0.22),transparent_70%)]"
        />

        {/* Ambient Sky Stars & Sparkles */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden z-[1]">
          {[
            { top: '12%', left: '8%', size: 'w-1.5 h-1.5', op: 'bg-white/80' },
            { top: '18%', left: '19%', size: 'w-1 h-1', op: 'bg-blue-100/70' },
            { top: '9%', left: '34%', size: 'w-1 h-1', op: 'bg-white/65' },
            { top: '11%', left: '68%', size: 'w-1 h-1', op: 'bg-white/70' },
            { top: '17%', left: '82%', size: 'w-1.5 h-1.5', op: 'bg-blue-100/80' },
            { top: '13%', left: '92%', size: 'w-1 h-1', op: 'bg-white/65' },
            { top: '31%', left: '6%', size: 'w-1 h-1', op: 'bg-white/60' },
            { top: '42%', left: '14%', size: 'w-1.5 h-1.5', op: 'bg-blue-100/70' },
            { top: '54%', left: '9%', size: 'w-1 h-1', op: 'bg-white/55' },
            { top: '29%', left: '90%', size: 'w-1.5 h-1.5', op: 'bg-white/75' },
            { top: '44%', left: '86%', size: 'w-1 h-1', op: 'bg-blue-100/65' },
            { top: '57%', left: '93%', size: 'w-1 h-1', op: 'bg-white/50' },
            { top: '22%', left: '47%', size: 'w-1 h-1', op: 'bg-white/55' },
            { top: '26%', left: '76%', size: 'w-1 h-1', op: 'bg-blue-100/60' },
          ].map((dot, idx) => (
            <span
              key={idx}
              style={{ top: dot.top, left: dot.left }}
              className={`absolute rounded-full ${dot.size} ${dot.op} shadow-[0_0_10px_rgba(255,255,255,0.85)]`}
            />
          ))}

          {/* 4-Point Sparkle Stars */}
          {[
            { top: '15%', left: '13%', size: 'w-3.5 h-3.5', delay: '0s' },
            { top: '20%', left: '87%', size: 'w-4 h-4', delay: '1.2s' },
            { top: '37%', left: '18%', size: 'w-3 h-3', delay: '0.6s' },
            { top: '35%', left: '81%', size: 'w-3.5 h-3.5', delay: '1.8s' },
            { top: '10%', left: '53%', size: 'w-2.5 h-2.5', delay: '0.9s' },
          ].map((star, idx) => (
            <svg
              key={`star-${idx}`}
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{ top: star.top, left: star.left, animationDelay: star.delay }}
              className={`absolute ${star.size} text-white/80 drop-shadow-[0_0_8px_rgba(255,255,255,0.9)] animate-pulse`}
            >
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
            </svg>
          ))}
        </div>

        {/* Giant Background Brand Watermark (masked softly at sphere center, shifted up) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none flex items-center justify-center overflow-hidden px-2 z-0 -translate-y-24 sm:-translate-y-32"
          style={{
            maskImage: 'radial-gradient(circle at 50% 68%, transparent 6%, rgba(0,0,0,0.42) 16%, rgba(0,0,0,0.88) 28%, black 38%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 68%, transparent 6%, rgba(0,0,0,0.42) 16%, rgba(0,0,0,0.88) 28%, black 38%)',
          }}
        >
          <span className="text-[clamp(3.1rem,9.4vw,9.6rem)] font-bold uppercase tracking-[-0.03em] text-white/[0.12] whitespace-nowrap leading-none">
            B GROWTH SOLUTIONS
          </span>
        </div>

        {/* Interactive 3D Particle Point Sphere */}
        <HeroPointSphere />

        <div className="relative z-10 w-full flex-1 flex flex-col justify-between px-6 sm:px-10 lg:px-14">

          {/* Centered Hero Copy */}
          <div className="max-w-4xl mx-auto text-center my-auto py-4 sm:py-6 translate-y-2 sm:translate-y-4">
            <h1 className="font-sans text-[clamp(2.25rem,4.6vw,3.85rem)] font-normal leading-[1.08] tracking-[-0.03em] text-white sm:pb-16 sm:-translate-x-10">
              We Build{' '}
              <span className="relative inline-block italic font-semibold text-blue-100">
                Brands
                <span className="block sm:absolute sm:left-0 sm:top-full sm:mt-1 not-italic font-semibold whitespace-nowrap text-white">
                  That <span className="font-normal text-blue-100">Grow.</span>
                </span>
              </span>
            </h1>
          </div>

          {/* Bottom Bar: Description + Start Your Project (Left Corner) + Compact Stats (Right Corner) */}
          <div id="stats" className="pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-lg space-y-4">
              <p className="text-xs sm:text-[13px] text-[#0B1420] font-medium leading-relaxed">
                An AI-powered technology company that transforms complex
                <br className="hidden sm:inline" /> business challenges into intelligent practical solutions.
              </p>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#3B82F6] hover:from-[#1446B0] hover:to-[#2563EB] text-white text-xs sm:text-sm font-bold rounded-full transition-all shadow-[0_10px_24px_rgba(24,83,207,0.35)] hover:-translate-y-0.5"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-6 sm:gap-8 sm:ml-auto">
              {stats.map((s, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <span className="text-[22px] sm:text-[26px] font-extrabold text-[#0B1420] tracking-tight font-heading">
                    {s.num}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0B1420]/75 leading-tight max-w-[84px]">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ================================================================
          6-PHASE WORKFLOW — Pastel-Fade Category Strip (Image 2 Concept)
          ================================================================ */}
      <section className="bg-white py-16 sm:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <SectionReveal>
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1420] tracking-tight">
                From Diagnosis <span className="text-slate-400">to Production</span>
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {steps.map((step, i) => (
              <SectionReveal key={step.n} delay={i * 0.04}>
                <div
                  className={`h-full rounded-2xl bg-gradient-to-b ${step.gradient} border border-blue-200/70 shadow-[0_12px_30px_rgba(24,83,207,0.09)] px-4 pt-8 pb-7 text-center flex flex-col items-center justify-between hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(24,83,207,0.16)] transition-all duration-300 group`}
                >
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/90 shadow-[0_8px_20px_rgba(11,20,32,0.06)] flex items-center justify-center group-hover:scale-105 transition-transform">
                      <step.icon className={`w-7 h-7 ${step.iconColor}`} strokeWidth={1.8} />
                    </div>
                    <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-white text-[9px] font-extrabold text-slate-500 shadow-xs">
                      {step.n}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#0B1420] tracking-tight mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[11px] font-medium text-slate-500">
                      {step.subtitle}
                    </p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          CLIENT LOGOS MARQUEE — Clean Editorial Wordmark Strip
          ================================================================ */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mb-8 text-center">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-slate-600">
            Trusted by ambitious startups &amp; commercial brands
          </p>
        </div>

        <div className="relative flex overflow-hidden group">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="flex items-center gap-12 sm:gap-16 animate-marquee whitespace-nowrap py-2 group-hover:[animation-play-state:paused]">
            {[...marqueeBrands, ...marqueeBrands].map((brand, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 text-[#0B1420] hover:text-[#1853CF] transition-colors duration-300 group/logo flex-shrink-0 select-none"
              >
                <svg
                  className="w-5 h-5 text-[#0B1420]/80 group-hover/logo:text-[#1853CF] transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d={brand.iconPath} />
                </svg>
                <span className="text-base sm:text-lg font-bold tracking-[-0.02em]">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          WHY CHOOSE US — Editorial 4-Pillar Grid
          ================================================================ */}
      <section className="bg-white py-20 sm:py-28 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <SectionReveal>
            <div className="mb-14 text-center max-w-3xl mx-auto">
              <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-[#0B1420] leading-[1.04]">
                THE STANDARD<br />
                <span className="text-slate-400">WE HOLD OURSELVES TO.</span>
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((w, i) => (
              <SectionReveal key={i} delay={i * 0.06}>
                <div
                  className={`group relative h-full min-h-[370px] rounded-3xl bg-gradient-to-b ${w.gradient} p-7 flex flex-col justify-between overflow-hidden border border-blue-100/70 shadow-[0_10px_32px_rgba(24,83,207,0.08)] hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(24,83,207,0.16)] transition-all duration-300`}
                >
                  {/* Top Headline */}
                  <div>
                    <h3 className="text-xl sm:text-[22px] font-extrabold text-white leading-tight tracking-tight">
                      {w.title}
                    </h3>
                  </div>

                  {/* Center Sculptural Icon Cutout */}
                  <div className="relative my-6 flex items-center justify-center">
                    <div className="w-28 h-28 rounded-[2.25rem] bg-white/30 backdrop-blur-sm rotate-12 flex items-center justify-center shadow-inner transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                      <div className="w-20 h-20 rounded-2xl bg-white shadow-[0_12px_28px_rgba(24,83,207,0.18)] -rotate-12 flex items-center justify-center transition-transform duration-500 group-hover:-rotate-6">
                        <w.icon className="w-9 h-9 text-[#1853CF]" strokeWidth={1.8} />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Description */}
                  <div className="pt-2">
                    <p className="text-xs sm:text-[13px] text-[#0B1420]/80 font-medium leading-relaxed">
                      {w.desc}
                    </p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          TESTIMONIALS — 6-Card Client Reviews Grid
          ================================================================ */}
      <section className="bg-[#F8FAFF] py-20 sm:py-28 border-b border-blue-100/70">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase text-[#0B1420] leading-[1.06] tracking-tight">
                TRUSTED BY <span className="text-slate-400">GROWING BRANDS.</span>
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedTestimonials.map((t, i) => {
              const avatarSrc = `/images/clients/client-${(i % 6) + 1}.jpg`;

              return (
                <SectionReveal key={t.id} delay={i * 0.05}>
                  <div className="h-full bg-white border border-slate-200/80 rounded-2xl p-7 shadow-[0_8px_28px_rgba(15,23,42,0.04)] hover:border-[#1853CF]/35 hover:shadow-[0_14px_34px_rgba(24,83,207,0.09)] transition-all duration-300 flex flex-col items-center justify-between text-center">
                    <div className="flex flex-col items-center">
                      <img
                        src={avatarSrc}
                        alt={t.clientName || 'Client portrait'}
                        className="w-14 h-14 rounded-full object-cover object-top ring-2 ring-blue-100 mb-3.5 shadow-sm"
                      />
                      <div className="font-bold text-[15px] text-[#0B1420] leading-tight">
                        {t.clientName}
                      </div>
                      <div className="text-xs text-[#1853CF]/80 font-medium mt-0.5 mb-4">
                        {[t.role, t.company].filter(Boolean).join(' · ')}
                      </div>
                      <p className="text-[13px] sm:text-sm text-slate-600 leading-relaxed mb-6">
                        {t.content}
                      </p>
                    </div>

                    <div
                      aria-hidden="true"
                      className="w-9 h-9 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-xl font-serif leading-none pt-1"
                    >
                      &ldquo;
                    </div>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          FAQ ACCORDION
          ================================================================ */}
      {faqs.length > 0 && (
        <section className="bg-white py-20 sm:py-28 border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-6 sm:px-10">
            <SectionReveal>
              <div className="mb-12 text-center">
                <h2 className="text-3xl sm:text-5xl font-extrabold uppercase text-[#0B1420] leading-[1.06] tracking-tight">
                  ANSWERS TO <span className="text-slate-400">EVERYTHING.</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-500 max-w-xl mx-auto leading-relaxed">
                  Clear details on our delivery sprints, creative workflows, ownership, and transparent pricing.
                </p>
              </div>
            </SectionReveal>

            <HomeFaqAccordion faqs={faqs} />
          </div>
        </section>
      )}

    </div>
  );
}
