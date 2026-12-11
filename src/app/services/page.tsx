import React from 'react';
import Link from 'next/link';
import { 
  ArrowRight, Code2, Palette, Video, Film, Sparkles,
  ShieldCheck, Clock, Zap, Workflow, Megaphone, Layout, PenTool, Smartphone
} from 'lucide-react';

export const metadata = {
  title: 'Services & Capabilities — Full-Stack Web, Design, Cinema Ads | B Growth Agency',
  description: 'Enterprise Next.js development, graphic design, cinematic video editing, and commercial film shooting in Hyderabad.',
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ================================================================
          2-COLUMN HERO — Balanced, Rich, Responsive, No Empty Right Void
          ================================================================ */}
      <section className="hero-blue pt-20 sm:pt-24 pb-20 sm:pb-28">
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* Left Column: Heading & Value Prop */}
            <div className="lg:col-span-12 max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold tracking-widest uppercase shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-blue-200" />
                <span>B GROWTH AGENCY · STUDIO CAPABILITIES</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] tracking-tight uppercase text-white">
                SERVICES<br />
                <span className="text-blue-200">BUILT TO</span><br />
                DOMINATE.
              </h1>

              <p className="text-blue-100 text-base sm:text-lg leading-relaxed max-w-xl">
                From high-performance Next.js 14 web applications to commercial brand identity and cinema-grade advertising film production — every capability engineered for compounding ROI.
              </p>

              {/* Service Commitments */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-white/15 text-white border border-white/15">
                  <Clock className="w-3.5 h-3.5 text-blue-200" /> 7–14 Day Delivery Sprints
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-white/15 text-white border border-white/15">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> 100% Code Ownership
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-white/15 text-white border border-white/15">
                  <Zap className="w-3.5 h-3.5 text-amber-300" /> Live Tracking Portal
                </span>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#1853CF] hover:bg-blue-50 text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
                >
                  <span>GET FREE PROPOSAL</span>
                  <ArrowRight className="w-4 h-4 text-[#1853CF]" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-black uppercase tracking-wider rounded-xl border border-white/20 transition-all duration-200"
                >
                  <span>VIEW PRICING TIERS</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================================
          SERVICE CATEGORIES OVERVIEW — Soft Ice Mist Background (#F8FAFF)
          ================================================================ */}
      <section className="bg-[#F8FAFF] py-16 sm:py-20 border-b border-blue-100/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Code2, title: 'Web Development', desc: 'Next.js 14, React, TypeScript. SEO-optimised, performance-first websites.' },
              { icon: Smartphone, title: 'App Development', desc: 'Cross-platform iOS & Android apps, SaaS platforms, and scalable API backends.' },
              { icon: Palette, title: 'Graphic Design', desc: 'Commercial posters, brand identity, social media campaign graphics.' },
              { icon: Video, title: 'Video Editing', desc: 'Cinematic reels, ad cuts, YouTube edits with custom color grading.' },
              { icon: Film, title: 'Commercial Film Shoot', desc: 'Cinema 4K commercial ads, corporate brand films, multi-camera sets.' },
              { icon: Workflow, title: 'n8n Automation', desc: 'End-to-end n8n workflows, CRM sync, webhooks, and AI agent orchestration.' },
              { icon: Megaphone, title: 'UGC Content Creation', desc: 'Authentic creator-led reels, product demos, and high-converting ad hooks for social.' },
              { icon: Layout, title: 'UI/UX Design', desc: 'Interactive Figma prototypes, user flows, and conversion-focused product UI.' },
              { icon: PenTool, title: 'Logo Design', desc: 'Bespoke geometric logos, responsive wordmarks, and scalable vector brand kits.' },
            ].map((cat, i) => (
              <div key={i} className="bg-white border border-blue-100/80 rounded-2xl p-7 hover:border-[#1853CF] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-5 group-hover:bg-[#1853CF] transition-colors">
                  <cat.icon className="w-6 h-6 text-[#1853CF] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-black text-[#0B1420] uppercase mb-2">{cat.title}</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

