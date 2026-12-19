import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import PricingCardVisual from '@/components/pricing/PricingCardVisual';
import {
  ArrowRight, Check, Star,
  Code2, Palette, Video, Globe, Layers, Megaphone, Smartphone,
  ShoppingCart, Film, Workflow, Cpu, Layout, PenTool
} from 'lucide-react';

export const metadata = {
  title: 'Pricing — Transparent, Fixed-Price Packages | B Growth Solutions',
  description: 'B Growth Solutions pricing plans for website development, graphic design, and video editing. No hidden fees.',
};

export const revalidate = 0;

const plans = [
  {
    name: 'Starter Sprint',
    price: '14,999',
    period: 'per project',
    desc: 'Perfect for small businesses and founders launching their first high-performance digital presence.',
    color: 'border-blue-100 hover:border-[#1853CF]',
    cta: 'bg-blue-50 text-[#1853CF] hover:bg-[#1853CF] hover:text-white',
    features: [
      'Up to 5 custom pages (Next.js 14)',
      '100% Mobile-responsive architecture',
      'Interactive contact / lead capture flows',
      'Fundamental SEO & metadata indexing',
      'Google Analytics 4 setup',
      '7-day delivery turnaround',
      '30-day post-launch warranty',
    ],
  },
  {
    name: 'Growth Engine',
    price: '34,999',
    period: 'per project',
    desc: 'The complete enterprise solution for ambitious scaling businesses requiring conversion dominance.',
    color: 'border-[#1853CF] shadow-xl ring-2 ring-[#1853CF]/20',
    badge: 'Most Popular',
    cta: 'bg-[#1853CF] text-white hover:bg-blue-700 shadow-md',
    features: [
      'Up to 15 custom pages (Next.js 14)',
      'Bespoke Figma UI/UX design system',
      'Admin CMS / Client portal module',
      'Advanced JSON-LD Schema & SEO rankings',
      'Studio Insights / Blog architecture',
      'Lighthouse 98+ performance guarantee',
      '14-day delivery turnaround',
      '60-day dedicated post-launch support',
    ],
  },
  {
    name: 'Enterprise Bespoke',
    price: '74,999',
    period: 'per project',
    desc: 'Custom-engineered full-stack platforms, digital commerce engines, and dedicated sprint pods.',
    color: 'border-blue-200 hover:border-[#1853CF]',
    cta: 'bg-[#1853CF] text-white hover:bg-blue-700 shadow-md',
    features: [
      'Unlimited scalable pages & routes',
      'Custom backend (Prisma SQLite / PostgreSQL)',
      'Payment gateways (Razorpay / Stripe / UPI)',
      'Multi-role agency manager & client portal',
      'Full API integrations & webhooks',
      'Automated client notifications',
      'Priority direct founder hotline',
      '90-day dedicated SLA warranty',
    ],
  },
];

function getIcon(name: string) {
  switch (name) {
    case 'Code':
    case 'Code2':
      return <Code2 className="w-5 h-5" />;
    case 'Palette':
      return <Palette className="w-5 h-5" />;
    case 'Video':
      return <Video className="w-5 h-5" />;
    case 'Globe':
      return <Globe className="w-5 h-5" />;
    case 'Layers':
      return <Layers className="w-5 h-5" />;
    case 'Megaphone':
      return <Megaphone className="w-5 h-5" />;
    case 'Smartphone':
      return <Smartphone className="w-5 h-5" />;
    case 'ShoppingCart':
      return <ShoppingCart className="w-5 h-5" />;
    case 'Film':
      return <Film className="w-5 h-5" />;
    case 'Workflow':
      return <Workflow className="w-5 h-5" />;
    case 'Cpu':
      return <Cpu className="w-5 h-5" />;
    case 'Layout':
      return <Layout className="w-5 h-5" />;
    case 'PenTool':
      return <PenTool className="w-5 h-5" />;
    default:
      return <Code2 className="w-5 h-5" />;
  }
}

const fallbackServices = [
  {
    id: 'fallback-web',
    slug: 'custom-website-development',
    title: 'Custom Website Development',
    category: 'Web Development',
    startingPrice: 14999,
    isFeatured: true,
    features: JSON.stringify([
      'Custom Next.js & React App Architecture',
      'Mobile-First & Pixel-Perfect Responsive Design',
      'Search Engine Optimization (Technical & On-Page)',
      'Content Management System (CMS) Integration',
      'Speed Optimization with 95+ Lighthouse Score',
      'Security Hardened & SSL Configured',
    ]),
    pricingTiers: JSON.stringify([{ name: 'Starter Website', price: 14999 }]),
  },
  {
    id: 'fallback-app',
    slug: 'app-development',
    title: 'Mobile & Web App Development',
    category: 'App Development',
    startingPrice: 29999,
    isFeatured: true,
    features: JSON.stringify([
      'iOS & Android Cross-Platform (React Native)',
      'Full-Stack SaaS & Real-Time APIs',
      'Push Notifications & Payment Gateways',
      'App Store & Google Play Deployment',
    ]),
    pricingTiers: JSON.stringify([{ name: 'MVP App Sprint', price: 29999 }]),
  },
  {
    id: 'fallback-poster',
    slug: 'poster-and-graphic-design',
    title: 'Poster & Graphic Design',
    category: 'Poster & Graphic Design',
    startingPrice: 499,
    isFeatured: true,
    features: JSON.stringify([
      'High-Resolution Print-Ready Artwork (300 DPI CMYK)',
      'Social Media Optimized Formats (1:1, 9:16, 16:9)',
      'Bespoke Typography & Color Theory Hierarchy',
      'Editable Master Files (PSD, AI, or Figma)',
      'Fast Turnaround within 24-48 Hours',
    ]),
    pricingTiers: JSON.stringify([{ name: 'Single Poster', price: 499 }]),
  },
  {
    id: 'fallback-video',
    slug: 'cinematic-video-editing',
    title: 'Cinematic Video Editing & Motion Graphics',
    category: 'Video Editing',
    startingPrice: 1999,
    isFeatured: true,
    features: JSON.stringify([
      'Fast-Paced Hook Editing & Narrative Flow',
      'Kinetic Subtitles & Animated Overlays',
      'Hollywood-Grade Color Grading & Lut Application',
      'Pro Sound Design & Licensed Music Track Sync',
      'Export Optimized for 4K YouTube & 1080p Vertical Reels',
    ]),
    pricingTiers: JSON.stringify([{ name: 'Single Reel / Short', price: 1999 }]),
  },
  {
    id: 'fallback-branding',
    slug: 'brand-identity-and-strategy',
    title: 'Brand Identity & Strategy',
    category: 'Branding',
    startingPrice: 12999,
    isFeatured: true,
    features: JSON.stringify([
      'Primary & Secondary Logo Variations',
      'Curated Typography & Color Palette Architecture',
      'Comprehensive 30+ Page Brand Guidelines PDF',
      'Stationery Design (Business cards, Letterheads, Envelopes)',
      'Social Media Kit & Favicon Suite',
    ]),
    pricingTiers: JSON.stringify([{ name: 'Core Identity', price: 12999 }]),
  },
  {
    id: 'fallback-social',
    slug: 'social-media-growth-marketing',
    title: 'Social Media Growth & Management',
    category: 'Social Media',
    startingPrice: 9999,
    isFeatured: false,
    features: JSON.stringify([
      'Monthly Content Calendar & Theme Planning',
      'High-Converting Graphic Carousel & Reel Posts',
      'Copywriting with Engaging Calls to Action',
      'Hashtag Research & Audience Targeting',
      'Monthly Performance & Analytics Reports',
    ]),
    pricingTiers: JSON.stringify([{ name: 'Starter Social', price: 9999 }]),
  },
  {
    id: 'fallback-seo',
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization (SEO)',
    category: 'SEO',
    startingPrice: 7999,
    isFeatured: false,
    features: JSON.stringify([
      'Comprehensive Technical SEO & Speed Audit',
      'Competitor Keyword Gap Analysis',
      'On-Page Schema & Metadata Optimization',
      'High-Quality Content Strategy & Articles',
      'Google Search Console & GA4 Setup',
    ]),
    pricingTiers: JSON.stringify([{ name: 'Local SEO Audit & Fix', price: 7999 }]),
  },
  {
    id: 'fallback-uiux',
    slug: 'ui-ux-design-systems',
    title: 'UI/UX & Product Design',
    category: 'Web Development',
    startingPrice: 15999,
    isFeatured: false,
    features: JSON.stringify([
      'User Journey Mapping & Wireframes',
      'Interactive Figma Clickable Prototypes',
      'Component-Driven Design Systems',
      'Developer Handoff with Design Tokens',
    ]),
    pricingTiers: JSON.stringify([{ name: 'App Wireframing', price: 15999 }]),
  },
  {
    id: 'fallback-ecommerce',
    slug: 'ecommerce-store-solutions',
    title: 'E-Commerce Store Setup & Scaling',
    category: 'Web Development',
    startingPrice: 24999,
    isFeatured: false,
    features: JSON.stringify([
      'Custom E-Commerce Architecture',
      'Multi-Currency & Payment Gateway Integration',
      'Abandoned Cart Automated Recovery',
      'Product Catalog Management & Filtering',
    ]),
    pricingTiers: JSON.stringify([{ name: 'Boutique Store', price: 24999 }]),
  },
  {
    id: 'fallback-n8n',
    slug: 'n8n-automation',
    title: 'n8n Automation & AI Workflows',
    category: 'Automation',
    startingPrice: 14999,
    isFeatured: true,
    features: JSON.stringify([
      'Custom n8n Multi-Step Workflows',
      'AI Agent & LLM Tool Orchestration',
      'CRM, WhatsApp & Webhook Integrations',
      'Error Handling & Retry Monitoring',
    ]),
    pricingTiers: JSON.stringify([{ name: 'Starter Workflows', price: 14999 }]),
  },
  {
    id: 'fallback-ugc',
    slug: 'ugc-content-creation',
    title: 'UGC Content Creation',
    category: 'Content & Ads',
    startingPrice: 9999,
    isFeatured: true,
    features: JSON.stringify([
      'Hook-Tested Direct Response Scripts',
      'Creator-Led Product Demos & Unboxings',
      'Multiple Hook & CTA Variations per Ad',
      'Ready-to-Run 9:16 Vertical Ad Exports',
    ]),
    pricingTiers: JSON.stringify([{ name: 'UGC Starter Pack', price: 9999 }]),
  },
  {
    id: 'fallback-logo',
    slug: 'logo-design',
    title: 'Logo Design & Brand Marks',
    category: 'Branding',
    startingPrice: 4999,
    isFeatured: true,
    features: JSON.stringify([
      '3–5 Original Logo Concepts',
      'Vector Source Files (SVG, AI, EPS, PNG)',
      'Light, Dark & Monochrome Lockups',
      'Mini Brand Color & Typography Guide',
    ]),
    pricingTiers: JSON.stringify([{ name: 'Essential Logo', price: 4999 }]),
  },
];

export default async function PricingPage() {
  let faqs: any[] = [];
  let services: any[] = [];
  try {
    [faqs, services] = await Promise.all([
      prisma.fAQ.findMany({
        where: { category: 'Pricing' },
        orderBy: { order: 'asc' },
      }),
      prisma.service.findMany({
        where: { status: 'published' },
        orderBy: { order: 'asc' },
      }),
    ]);
  } catch (err) {
    console.error('PricingPage query error:', err);
  }

  const displayedServices = services.length > 0 ? services : fallbackServices;

  return (
    <div className="min-h-screen bg-white">

      {/* ================================================================
          HERO — Brand Blue (#1853CF) to White (Matches Home & Services)
          ================================================================ */}
      <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[linear-gradient(180deg,#0F5BC2_0%,#106CD9_50%,#1A73E8_100%)] pt-24 sm:pt-28 pb-10 sm:pb-12">
        {/* Small bottom white fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-10 bg-gradient-to-t from-white via-white/60 to-transparent z-[5]"
        />

        {/* Ambient Sky Dots (hidden on mobile) */}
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
          <span className="text-[clamp(1.65rem,7vw,7.2rem)] font-bold uppercase tracking-[-0.03em] text-white/30 whitespace-nowrap leading-none">
            TRANSPARENT PRICING
          </span>
        </div>

        <div className="relative z-10 w-full flex-1 flex flex-col justify-between px-6 sm:px-10 lg:px-14">

          {/* Centered Hero Copy */}
          <div className="max-w-4xl mx-auto text-center my-auto py-4 sm:py-6 -translate-y-4 sm:translate-y-10">
            <h1 className="font-sans text-[clamp(2rem,4.6vw,3.85rem)] font-normal leading-[1.08] tracking-[-0.03em] text-white sm:pb-16 sm:-translate-x-10">
              Flexible Prices.{' '}
              <span className="block mt-1 sm:mt-0 sm:relative sm:inline-block italic font-semibold text-blue-100">
                Zero{' '}
                <span className="sm:block sm:mt-1 sm:absolute sm:left-0 sm:top-full not-italic font-semibold whitespace-nowrap text-white">
                  Surprises<span className="font-normal text-blue-100">.</span>
                </span>
              </span>
            </h1>
          </div>

          {/* Bottom-Left Corner: Description + CTA */}
          <div className="pt-6 max-w-lg space-y-4">
            <p className="text-xs sm:text-[13px] text-white/95 font-medium leading-relaxed">
              Every sprint engagement is priced transparently upfront. No retainers you don&apos;t need, no scope creep, and zero hidden agency overhead.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#3B82F6] hover:from-[#1446B0] hover:to-[#2563EB] text-white text-xs sm:text-sm font-bold rounded-full transition-all shadow-[0_10px_24px_rgba(24,83,207,0.35)] hover:-translate-y-0.5"
            >
              <span>CALCULATE CUSTOM ESTIMATE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>

      {/* ================================================================
          PRICING TIERS — Crisp Pure White Section (#FFFFFF)
          ================================================================ */}
      <section className="bg-white py-20 sm:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="mb-14 text-center">
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase text-[#0B1420] tracking-tight">
              CHOOSE YOUR <span className="text-slate-400">WEB PACKAGE.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl border p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  plan.badge
                    ? 'bg-gradient-to-b from-[#EFF5FF] via-[#F8FAFF] to-white border-[#1853CF]/40 shadow-[0_18px_42px_rgba(24,83,207,0.12)]'
                    : 'bg-white border-slate-200/80 shadow-[0_8px_28px_rgba(15,23,42,0.04)] hover:border-[#1853CF]/40 hover:shadow-[0_16px_36px_rgba(24,83,207,0.10)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-xl font-extrabold uppercase text-[#0B1420]">{plan.name}</h3>
                    {plan.badge && (
                      <span className="px-3 py-1 rounded-full bg-[#1853CF] text-white text-[10px] font-bold uppercase tracking-wider shadow-xs">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {plan.desc}
                  </p>

                  <div className="mb-6 pb-6 border-b border-slate-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm font-bold text-slate-500">₹</span>
                      <span className="text-4xl font-extrabold text-[#0B1420] tracking-tight">{plan.price}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{plan.period}</span>
                  </div>

                  <div className="space-y-3 mb-8">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Included Deliverables</div>
                    {plan.features.map((f, fi) => (
                      <div key={fi} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-[#1853CF] flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/quote?package=${encodeURIComponent(plan.name)}`}
                  className={`w-full py-3.5 rounded-full text-center text-xs font-bold uppercase tracking-wider transition-all block ${
                    plan.badge
                      ? 'bg-gradient-to-r from-[#1853CF] to-[#3B82F6] text-white shadow-[0_10px_24px_rgba(24,83,207,0.28)] hover:from-[#1446B0] hover:to-[#2563EB]'
                      : 'bg-slate-100 text-[#0B1420] hover:bg-[#1853CF] hover:text-white'
                  }`}
                >
                  Select Package →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          ALL SERVICES & CAPABILITIES PRICING GRID
          ================================================================ */}
      <section className="bg-white py-20 sm:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

          <div className="mb-14 text-center">
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase text-[#0B1420] tracking-tight">
              CHOOSE YOUR <span className="text-slate-400">ENGAGEMENT.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayedServices.map((service, idx) => {
              const features = service.features ? JSON.parse(service.features) : [];
              const pricing = service.pricingTiers ? JSON.parse(service.pricingTiers) : [];
              const starterPrice = pricing[0]?.price || service.startingPrice;
              const themes = [
                {
                  gradient: 'from-[#1853CF] via-[#6095F8] to-white',
                  accentHex: '#1853CF',
                  softBgHex: '#DBEAFE',
                  pillText: 'text-blue-100',
                },
                {
                  gradient: 'from-[#1D4ED8] via-[#6DA5FA] to-white',
                  accentHex: '#0284C7',
                  softBgHex: '#E0F2FE',
                  pillText: 'text-blue-100',
                },
                {
                  gradient: 'from-[#2563EB] via-[#78AEFB] to-white',
                  accentHex: '#2563EB',
                  softBgHex: '#EFF6FF',
                  pillText: 'text-blue-100',
                },
                {
                  gradient: 'from-[#1E40AF] via-[#5988EF] to-white',
                  accentHex: '#1D4ED8',
                  softBgHex: '#DBEAFE',
                  pillText: 'text-blue-100',
                },
                {
                  gradient: 'from-[#1853CF] via-[#6095F8] to-white',
                  accentHex: '#0369A1',
                  softBgHex: '#E0F2FE',
                  pillText: 'text-blue-100',
                },
                {
                  gradient: 'from-[#1D4ED8] via-[#6DA5FA] to-white',
                  accentHex: '#1E40AF',
                  softBgHex: '#EFF6FF',
                  pillText: 'text-blue-100',
                },
              ];
              const theme = themes[idx % themes.length];

              return (
                <div
                  key={service.id}
                  className={`group relative rounded-3xl bg-gradient-to-b ${theme.gradient} p-7 border border-slate-200/70 shadow-[0_12px_34px_rgba(15,23,42,0.07)] hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(15,23,42,0.14)] transition-all duration-300 flex flex-col justify-between overflow-hidden`}
                >
                  {/* Top Header: Category, Popular & Title + Price */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-white/25 backdrop-blur-sm border border-white/30 text-white text-[10px] font-bold uppercase tracking-wider">
                        {service.category}
                      </span>
                      {service.isFeatured && (
                        <span className="px-2.5 py-1 rounded-full bg-white text-[#0B1420] text-[10px] font-extrabold uppercase flex items-center gap-1 shadow-xs">
                          <Star className="w-2.5 h-2.5 text-amber-500" fill="currentColor" /> Popular
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-extrabold text-white leading-snug tracking-tight mb-1.5 drop-shadow-[0_1px_8px_rgba(11,20,32,0.18)]">
                      <Link href={`/services/${service.slug}`} className="hover:underline">
                        {service.title}
                      </Link>
                    </h3>

                    <div className={`flex items-baseline gap-1.5 ${theme.pillText}`}>
                      <span className="text-[11px] font-semibold uppercase tracking-wider">Starting at</span>
                      <span className="text-lg font-extrabold text-white">₹{starterPrice.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Middle Sculptural Studio Visual Cutout */}
                  <div className="relative my-6 flex items-center justify-center">
                    <div className="relative w-full max-w-[240px] h-36 rounded-[2rem] bg-white/35 backdrop-blur-sm p-2 shadow-inner transition-transform duration-500 group-hover:scale-105">
                      <div className="w-full h-full rounded-[1.5rem] overflow-hidden bg-white shadow-[0_12px_28px_rgba(11,20,32,0.12)]">
                        <PricingCardVisual
                          title={service.title}
                          category={service.category}
                          accentHex={theme.accentHex}
                          softBgHex={theme.softBgHex}
                        />
                      </div>
                      <div
                        className="absolute -bottom-2.5 -right-2.5 w-10 h-10 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center"
                        style={{ color: theme.accentHex }}
                      >
                        {getIcon(service.icon)}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Details + Features + Actions */}
                  <div className="pt-1 flex flex-col">
                    <p className="text-xs sm:text-[13px] text-[#0B1420]/80 font-medium leading-relaxed mb-4 line-clamp-2">
                      {service.shortDescription}
                    </p>

                    <div className="space-y-1.5 mb-5">
                      {features.slice(0, 3).map((f: string, i: number) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                          <Check className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: theme.accentHex }} />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2.5 pt-2 border-t border-slate-200/70">
                      <Link
                        href={`/services/${service.slug}`}
                        className="px-4 py-2 bg-white border border-slate-200 text-[#0B1420] hover:border-[#1853CF] hover:text-[#1853CF] text-xs font-bold uppercase tracking-wider rounded-full transition-all"
                      >
                        Details
                      </Link>
                      <Link
                        href={`/quote?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#0B1420] hover:bg-[#1853CF] text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-sm"
                      >
                        <span>Get Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}

