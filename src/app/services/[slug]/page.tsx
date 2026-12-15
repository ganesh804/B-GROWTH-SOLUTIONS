import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import prisma from '@/lib/prisma';
import {
  ArrowRight,
  Check,
  Sparkles,
  PackageCheck,
  CheckCircle2,
} from 'lucide-react';
import ServiceRequestForm from '@/components/services/ServiceRequestForm';

export const revalidate = 0;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
  });

  if (!service) return { title: 'Service Not Found' };

  return {
    title: service.seoTitle || `${service.title} | B Growth Solutions`,
    description: service.seoDescription || service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
  });

  if (!service) {
    notFound();
  }

  const features: string[] = service.features ? JSON.parse(service.features) : [];
  const deliverables: string[] = service.deliverables ? JSON.parse(service.deliverables) : [];
  const pricingTiers = service.pricingTiers ? JSON.parse(service.pricingTiers) : [];

  return (
    <div className="min-h-screen bg-[#F8FAFF]">
      {/* ================================================================
          HERO BANNER — Full Cobalt Blue + Ambient Sky Dots
          ================================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#1853CF] via-[#225FE0] to-[#2662E0] pt-32 sm:pt-36 pb-20 sm:pb-24">
        {/* Soft Radial Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 30% 35%, rgba(147, 197, 253, 0.22) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white text-[#1853CF] text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] shadow-[0_10px_24px_rgba(11,20,32,0.18)]">
                {service.category}
              </div>

              <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-white leading-[1.08] tracking-[-0.03em]">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-blue-100/95 leading-relaxed max-w-2xl font-normal">
                {service.shortDescription}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 text-white border border-white/30 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-sm transition-all hover:bg-white hover:text-[#1853CF] hover:border-white hover:shadow-[0_12px_28px_rgba(11,20,32,0.22)] hover:-translate-y-0.5 active:bg-white active:text-[#1853CF] focus:bg-white focus:text-[#1853CF]"
                >
                  <span>View Packages &amp; Pricing</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#request-form"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 text-white border border-white/30 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-sm transition-all hover:bg-white hover:text-[#1853CF] hover:border-white hover:shadow-[0_12px_28px_rgba(11,20,32,0.22)] hover:-translate-y-0.5 active:bg-white active:text-[#1853CF] focus:bg-white focus:text-[#1853CF]"
                >
                  Request Custom Quote
                </a>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-blue-100/95 font-medium">
                <span>Direct communication with our team</span>
                <span aria-hidden="true" className="text-blue-200/60">·</span>
                <span>Collaborative feedback &amp; revisions</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(11,20,32,0.3)] border border-white/25 bg-[#0B1420]">
                <Image
                  src={service.coverImage}
                  alt={service.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          DETAILED OVERVIEW, DELIVERABLES, PRICING & REQUEST FORM
          ================================================================ */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Detailed Overview */}
            <div className="bg-white p-7 sm:p-9 rounded-3xl border border-blue-200/70 shadow-[0_10px_30px_rgba(24,83,207,0.05)] space-y-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1853CF]">
                Service Overview
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0B1420]">
                Detailed Overview
              </h2>
              <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
                {service.fullDescription}
              </p>
            </div>

            {/* What's Included (Features) */}
            <div className="bg-white p-7 sm:p-9 rounded-3xl border border-blue-200/70 shadow-[0_10px_30px_rgba(24,83,207,0.05)] space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#EEF4FF] text-[#1853CF] flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1853CF]">
                    Scope &amp; Standards
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0B1420]">
                    What&apos;s Included In Every Engagement
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {features.map((feature: string, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100/90 hover:border-[#1853CF]/35 transition-colors"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#1853CF]/10 text-[#1853CF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#0B1420] leading-snug">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Guaranteed Deliverables */}
            {deliverables.length > 0 && (
              <div className="bg-white p-7 sm:p-9 rounded-3xl border border-blue-200/70 shadow-[0_10px_30px_rgba(24,83,207,0.05)] space-y-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <PackageCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600">
                      Handover Checklist
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0B1420]">
                      Guaranteed Project Deliverables
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {deliverables.map((del: string, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/70 text-xs sm:text-sm text-[#0B1420] font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Service Packages & Pricing */}
            {pricingTiers.length > 0 && (
              <div id="pricing" className="space-y-6 pt-4 scroll-mt-28">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1853CF] mb-1.5">
                    Transparent Packages
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0B1420]">
                    Service Packages &amp; Pricing
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {pricingTiers.map((tier: any, idx: number) => (
                    <div
                      key={idx}
                      tabIndex={0}
                      className="group bg-white rounded-3xl p-6 border border-blue-200/70 shadow-[0_8px_24px_rgba(24,83,207,0.04)] flex flex-col justify-between transition-all duration-300 cursor-pointer hover:border-[#1853CF] hover:ring-2 hover:ring-[#1853CF]/20 hover:shadow-[0_18px_40px_rgba(24,83,207,0.14)] hover:-translate-y-1 active:border-[#1853CF] active:ring-2 active:ring-[#1853CF]/20 focus-within:border-[#1853CF] focus-within:ring-2 focus-within:ring-[#1853CF]/20 focus:outline-none"
                    >
                      <div>
                        <div className="min-h-[28px] mb-2">
                          {tier.isPopular && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-600 group-hover:bg-[#1853CF] group-hover:text-white group-focus-within:bg-[#1853CF] group-focus-within:text-white text-[10px] font-bold uppercase tracking-wider transition-colors">
                              Most Popular
                            </span>
                          )}
                        </div>
                        <h4 className="font-semibold text-lg text-[#0B1420] tracking-tight">
                          {tier.name}
                        </h4>
                        <div className="text-3xl font-bold text-[#1853CF] mt-2 mb-5 tracking-tight">
                          ₹{Number(tier.price).toLocaleString()}
                        </div>
                        <ul className="space-y-2.5 text-xs text-slate-600 mb-6">
                          {(tier.features || []).map((f: string, i: number) => (
                            <li key={i} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-[#1853CF] flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        href={`/quote?service=${encodeURIComponent(service.title)}&plan=${encodeURIComponent(tier.name)}`}
                        className="w-full text-center py-3 rounded-full text-xs font-bold tracking-wide transition-all bg-[#EEF4FF] text-[#1853CF] group-hover:bg-[#1853CF] group-hover:text-white group-hover:shadow-[0_8px_20px_rgba(24,83,207,0.28)] group-active:bg-[#1853CF] group-active:text-white group-focus-within:bg-[#1853CF] group-focus-within:text-white"
                      >
                        Choose Plan
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Proposal Form */}
          <div className="lg:col-span-4 lg:sticky lg:top-28" id="request-form">
            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-blue-200/80 shadow-[0_20px_50px_rgba(24,83,207,0.08)]">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1853CF] mb-1.5">
                Fast Response · 24h
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0B1420] mb-2">
                Request This Service
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-500 mb-6 leading-relaxed">
                Receive an itemized quote and implementation timeline within 24 hours.
              </p>
              <ServiceRequestForm serviceTitle={service.title} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
