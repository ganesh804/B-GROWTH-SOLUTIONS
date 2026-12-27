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
      prisma.testimonial.findMany({ where: { isFeatured: true }, orderBy: { order: 'asc' }, take: 2 }),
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
      rating: 5,
      content:
        'B Growth Solutions delivered beyond our wildest expectations. Our new Next.js platform is blazing fast, and the credibility boost directly helped us sign institutional accounts.',
    },
    {
      id: 'fallback-2',
      clientName: 'Priya Sundaram',
      role: 'Founder',
      company: 'FitVerse Technologies',
      rating: 5,
      content:
        'Their video editing team is unmatched in retention engineering. The Reels they produced for our fitness app went viral repeatedly, bringing tens of thousands of organic downloads.',
    },
  ];

  const displayedTestimonials = [
    ...testimonials.map((t) => ({
      ...t,
      content: String(t.content || '').replace(/B Growth Agency/gi, 'B Growth Solutions'),
    })),
    ...fallbackReviews.slice(0, Math.max(0, 2 - testimonials.length)),
  ].slice(0, 2);

  const stats = [
    { num: '10+', label: 'Projects Delivered' },
    { num: '98%', label: 'Client Satisfaction' },
    { num: '24/7', label: 'Support Available' },
  ];

  const whyUs = [
    {
      icon: Zap,
      title: 'Speed to Market',
      desc: 'Most projects delivered in 2–4 weeks, not months. Agile sprints with daily updates.',
      gradient: 'from-[#1853CF] via-[#6095F8] to-[#EDF4FF]',
    },
    {
      icon: Globe,
      title: 'Global Standards',
      desc: 'Next.js, Lighthouse 95+, WCAG AA — built to international engineering benchmarks.',
      gradient: 'from-[#1D4ED8] via-[#6DA5FA] to-[#EDF4FF]',
    },
    {
      icon: Layers,
      title: 'Full-Stack Creative',
      desc: 'Web, apps, branding, video, AI agents, and n8n automation all under one roof.',
      gradient: 'from-[#2563EB] via-[#78AEFB] to-[#EDF4FF]',
    },
    {
      icon: Star,
      title: 'Fixed-Price Clarity',
      desc: 'No hidden retainer fees. Clear milestones, deliverables agreed before work begins.',
      gradient: 'from-[#1E40AF] via-[#5988EF] to-[#EDF4FF]',
    },
  ];

  const steps = [
    {
      n: '01',
      icon: Search,
      title: 'Diagnose',
      subtitle: 'Growth Audit & Leaks',
      gradient: 'from-[#4E8BFF] via-[#C3DBFF] to-[#EDF4FF]',
      iconColor: 'text-[#1853CF]',
    },
    {
      n: '02',
      icon: Compass,
      title: 'Prescribe',
      subtitle: 'AI & Tech Blueprint',
      gradient: 'from-[#5B94FF] via-[#CBE0FF] to-[#EDF4FF]',
      iconColor: 'text-[#1853CF]',
    },
    {
      n: '03',
      icon: PenTool,
      title: 'Prototype',
      subtitle: 'Figma UI & Motion',
      gradient: 'from-[#4583FD] via-[#BBD6FF] to-[#EDF4FF]',
      iconColor: 'text-[#1853CF]',
    },
    {
      n: '04',
      icon: Code2,
      title: 'Engineer',
      subtitle: 'Full-Stack & 4K Shoot',
      gradient: 'from-[#4E8BFF] via-[#C3DBFF] to-[#EDF4FF]',
      iconColor: 'text-[#1853CF]',
    },
    {
      n: '05',
      icon: Gauge,
      title: 'Validate',
      subtitle: 'Lighthouse 98+ & CRO',
      gradient: 'from-[#5B94FF] via-[#CBE0FF] to-[#EDF4FF]',
      iconColor: 'text-[#1853CF]',
    },
    {
      n: '06',
      icon: TrendingUp,
      title: 'Scale',
      subtitle: 'Live Client Portal',
      gradient: 'from-[#4583FD] via-[#BBD6FF] to-[#EDF4FF]',
      iconColor: 'text-[#1853CF]',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0B1420]">

      {/* ================================================================
          1. HERO — Full-Screen Rich Blue Gradient (#0F5BC2 -> #106CD9 -> #1A73E8)
          ================================================================ */}
      <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[linear-gradient(180deg,#0F5BC2_0%,#106CD9_50%,#1A73E8_100%)] pt-20 sm:pt-28 pb-8 sm:pb-12">
        {/* Small bottom white fade after hero text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-10 bg-gradient-to-t from-white via-white/60 to-transparent z-[5]"
        />

        {/* Ambient Sky Dots (hidden on mobile) */}
        <div aria-hidden="true" className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden z-[1]">
          {[
            { top: '12%', left: '8%', size: 'w-1 h-1', op: 'bg-white/75' },
            { top: '18%', left: '19%', size: 'w-1 h-1', op: 'bg-blue-100/70' },
            { top: '9%', left: '34%', size: 'w-1 h-1', op: 'bg-white/65' },
            { top: '11%', left: '68%', size: 'w-1 h-1', op: 'bg-white/70' },
            { top: '17%', left: '82%', size: 'w-1 h-1', op: 'bg-blue-100/75' },
            { top: '13%', left: '92%', size: 'w-1 h-1', op: 'bg-white/65' },
            { top: '31%', left: '6%', size: 'w-1 h-1', op: 'bg-white/60' },
            { top: '42%', left: '14%', size: 'w-1 h-1', op: 'bg-blue-100/70' },
            { top: '54%', left: '9%', size: 'w-1 h-1', op: 'bg-white/55' },
            { top: '29%', left: '90%', size: 'w-1 h-1', op: 'bg-white/70' },
            { top: '44%', left: '86%', size: 'w-1 h-1', op: 'bg-blue-100/65' },
            { top: '57%', left: '93%', size: 'w-1 h-1', op: 'bg-white/50' },
            { top: '22%', left: '47%', size: 'w-1 h-1', op: 'bg-white/55' },
            { top: '26%', left: '76%', size: 'w-1 h-1', op: 'bg-blue-100/60' },
            { top: '15%', left: '13%', size: 'w-1 h-1', op: 'bg-white/70' },
            { top: '20%', left: '87%', size: 'w-1 h-1', op: 'bg-white/70' },
            { top: '37%', left: '18%', size: 'w-1 h-1', op: 'bg-blue-100/65' },
            { top: '35%', left: '81%', size: 'w-1 h-1', op: 'bg-white/65' },
            { top: '10%', left: '53%', size: 'w-1 h-1', op: 'bg-white/60' },
          ].map((dot, idx) => (
            <span
              key={idx}
              style={{ top: dot.top, left: dot.left }}
              className={`absolute rounded-full ${dot.size} ${dot.op}`}
            />
          ))}
        </div>

        {/* Giant Background Brand Watermark (masked softly at sphere center, shifted up) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none flex items-center justify-center overflow-hidden px-4 z-0 -translate-y-28 sm:-translate-y-32"
          style={{
            maskImage: 'radial-gradient(circle at 50% 68%, transparent 6%, rgba(0,0,0,0.42) 16%, rgba(0,0,0,0.88) 28%, black 38%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 68%, transparent 6%, rgba(0,0,0,0.42) 16%, rgba(0,0,0,0.88) 28%, black 38%)',
          }}
        >
          <span className="text-[clamp(1.7rem,7vw,3rem)] sm:text-[clamp(3.1rem,9.4vw,9.6rem)] font-bold uppercase tracking-[-0.03em] text-white/30 sm:text-white/[0.12] whitespace-nowrap leading-none">
            B GROWTH SOLUTIONS
          </span>
        </div>

        {/* Interactive 3D Particle Point Sphere */}
        <HeroPointSphere />

        <div className="relative z-10 w-full flex-1 flex flex-col justify-between px-6 sm:px-10 lg:px-14">

          {/* Centered Hero Copy */}
          <div className="max-w-4xl mx-auto text-center my-auto py-4 sm:py-6 translate-y-6 sm:translate-y-4">
            <h1 className="font-sans text-[clamp(2.25rem,4.6vw,3.85rem)] font-normal leading-[1.08] tracking-[-0.03em] text-white sm:pb-16 sm:-translate-x-10">
              We Build{' '}
              <span className="sm:relative sm:inline-block italic font-semibold text-blue-100">
                Brands
                <span className="block mt-1 sm:mt-1 sm:absolute sm:left-0 sm:top-full not-italic font-semibold whitespace-nowrap text-white">
                  That <span className="font-normal text-blue-100">Grow.</span>
                </span>
              </span>
            </h1>
          </div>

          {/* Bottom Bar: Description + Start Your Project (Left Corner) + Compact Stats (Right Corner) */}
          <div id="stats" className="pt-4 sm:pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-lg space-y-3 sm:space-y-4">
              <p className="text-xs sm:text-[13px] text-white/95 font-medium leading-relaxed">
                An AI-powered technology company that transforms complex
                <br className="hidden sm:inline" /> business challenges into intelligent practical solutions.
              </p>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-white hover:bg-blue-50 text-[#106CD9] text-xs sm:text-sm font-bold rounded-full transition-all shadow-[0_10px_24px_rgba(11,20,32,0.2)] hover:-translate-y-0.5"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-end sm:gap-8 sm:ml-auto">
              {stats.map((s, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2.5">
                  <span className="text-xl sm:text-[26px] font-extrabold text-white tracking-tight font-heading">
                    {s.num}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/85 leading-tight sm:max-w-[84px]">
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
                  className={`h-full rounded-2xl bg-gradient-to-b ${step.gradient} border border-blue-300/80 shadow-[0_12px_30px_rgba(24,83,207,0.12)] px-4 pt-8 pb-7 text-center flex flex-col items-center justify-between hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(24,83,207,0.18)] transition-all duration-300 group`}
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
                  className={`group relative h-full min-h-[370px] rounded-3xl bg-gradient-to-b ${w.gradient} p-7 flex flex-col justify-between overflow-hidden border border-blue-300/80 shadow-[0_12px_32px_rgba(24,83,207,0.12)] hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(24,83,207,0.18)] transition-all duration-300`}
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
          TESTIMONIALS — Client Reviews Grid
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

          <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6">
            {displayedTestimonials.map((t, i) => {
              const avatarSrc = `/images/clients/client-${(i % 6) + 1}.jpg`;
              const starCount = Math.max(1, Math.min(5, Number(t.rating) || 5));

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
                      <div className="text-xs text-[#1853CF]/80 font-medium mt-0.5 mb-3">
                        {[t.role || t.clientRole, t.company].filter(Boolean).join(' · ')}
                      </div>
                      <div className="flex items-center justify-center gap-1 mb-4" aria-label={`${starCount} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className={`w-4 h-4 ${sIdx < starCount
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-slate-200 text-slate-200'
                              }`}
                          />
                        ))}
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
