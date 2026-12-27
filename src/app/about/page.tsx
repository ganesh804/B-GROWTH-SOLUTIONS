import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Target, Eye, Shield, Zap, Sparkles, HeartHandshake } from 'lucide-react';

export const metadata = {
  title: 'About B Growth Solutions — Our Story, Vision & Team',
  description: 'Learn about B Growth Solutions, founded by Adharsh Katari. Meet our leadership, creative directors, and full-stack engineers.',
};

const teamMembers = [
  {
    name: 'Adharsh Katari',
    role: 'Founder & Lead Developer',
    discipline: 'Full-Stack Development & Strategy',
    avatar: '/founder-suit.png',
    bio: 'Founder & Lead Developer at B Growth Solutions in Madanapalle (MPL). Architecting full-stack Next.js web applications, AI automation workflows, and high-conversion digital experiences for ambitious brands.',
    isFounder: true,
    skills: ['Full-Stack Next.js 14', 'TypeScript & APIs', 'AI & n8n Automation', 'Growth Architecture'],
  },
  {
    name: 'Shahid Khan',
    role: 'Full-Stack Developer',
    discipline: 'Next.js & Cloud Systems',
    avatar: '/images/team/shahid.png',
    bio: 'Full-stack developer building scalable Next.js web applications, clean APIs, and ultra-fast digital products with sub-second page loads and Lighthouse 98+ scores.',
    skills: ['Next.js 14', 'TypeScript', 'Prisma / SQL', 'Cloud Deployments'],
  },
  {
    name: 'Ganesh Boggiti',
    role: 'Senior UI/UX & Brand Designer',
    discipline: 'Design Systems & Brand Identity',
    avatar: '/images/team/ganesh.jpg',
    bio: 'Digital designer specializing in conversion-driven user interfaces, Swiss architectural typography, and multi-platform visual identity systems.',
    skills: ['Figma Mastery', 'Design Systems', 'Commercial Posters', 'UI/UX Design'],
  },
  {
    name: 'Phani Charan SM',
    role: 'Content & Media',
    discipline: 'Content & Media Production',
    avatar: '/images/team/phani.png',
    bio: 'Content & media specialist directing high-retention video cuts, commercial reels, color grading, and engaging visual storytelling for fast-growing brands.',
    skills: ['Content Strategy', 'Video Production', 'Commercial Reels', 'Color Grading'],
  },
  {
    name: 'Ghouse Bhasha',
    role: 'Marketing',
    discipline: 'Growth Marketing & SEO',
    avatar: '/images/team/ghouse.png',
    bio: 'Data-driven marketing specialist managing performance campaigns, technical SEO, conversion rate optimization (CRO), and organic customer acquisition funnels.',
    skills: ['Performance Marketing', 'Technical SEO', 'CRO Audits', 'Growth Strategy'],
  },
  {
    name: 'Harish',
    role: 'Social Media Management',
    discipline: 'Social Media & Community Growth',
    avatar: '/images/team/harish.png',
    bio: 'Social media strategist managing content calendars, viral reel campaigns, audience engagement, and cross-platform brand growth across Instagram, LinkedIn, and YouTube.',
    skills: ['Social Media Strategy', 'Reels & Carousels', 'Community Growth', 'Campaign Analytics'],
  },
  {
    name: 'Roshan Raj',
    role: 'Sales Executive',
    discipline: 'Client Acquisition & Partnerships',
    avatar: '/images/team/roshan.png',
    bio: 'Sales executive driving client acquisition, discovery consultations, tailored proposal delivery, and long-term partnership growth.',
    skills: ['Client Acquisition', 'Consultative Sales', 'Proposal Strategy', 'Account Growth'],
  },
  {
    name: 'Maniteja Katari',
    role: 'Video Editor',
    discipline: 'Video Post-Production & Motion',
    avatar: '/images/team/maniteja.png',
    bio: 'Video editor specializing in high-retention reels, commercial ad cuts, dynamic motion graphics, and cinematic color grading.',
    skills: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Commercial Reels'],
  },
];

const values = [
  {
    icon: Sparkles,
    title: 'Zero Mediocrity',
    desc: 'We never deliver template work. Every line of code, poster composition, and video cut is custom-crafted to dominate its market.',
  },
  {
    icon: Zap,
    title: 'Speed with Precision',
    desc: 'Slow execution kills brand momentum. We run in rapid 7-to-14 day sprints without compromising an ounce of craft.',
  },
  {
    icon: Shield,
    title: 'Extreme Ownership',
    desc: 'From kickoff to launch and beyond, we treat your business as our own. No excuses, transparent tracking, guaranteed outcomes.',
  },
  {
    icon: HeartHandshake,
    title: 'Measurable ROI',
    desc: 'Beauty that does not convert is just art. We design and build specifically to generate pipeline, inquiries, and revenue.',
  },
];

export default function AboutPage() {
  const founder = teamMembers.find((m) => m.isFounder)!;

  return (
    <div className="min-h-screen bg-white">

      {/* ================================================================
          HERO — Asymmetric 2-Column Editorial Studio Showcase
          ================================================================ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[linear-gradient(180deg,#0F5BC2_0%,#106CD9_50%,#1A73E8_100%)] pt-32 sm:pt-36 pb-24 sm:pb-32">
        {/* Small bottom white fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-10 bg-gradient-to-t from-white via-white/60 to-transparent z-[5]"
        />
        {/* Soft Atmospheric Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_75%_55%_at_25%_20%,rgba(147,197,253,0.22),transparent_70%)]"
        />

        {/* Ambient Sky Dots (hidden on mobile) */}
        <div aria-hidden="true" className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden z-[1]">
          {[
            { top: '14%', left: '10%', size: 'w-1 h-1', op: 'bg-white/60' },
            { top: '24%', left: '24%', size: 'w-1.5 h-1.5', op: 'bg-blue-100/70' },
            { top: '16%', left: '44%', size: 'w-1 h-1', op: 'bg-white/50' },
            { top: '19%', left: '66%', size: 'w-1.5 h-1.5', op: 'bg-blue-100/65' },
            { top: '15%', left: '88%', size: 'w-1 h-1', op: 'bg-white/55' },
            { top: '38%', left: '8%', size: 'w-1.5 h-1.5', op: 'bg-white/55' },
            { top: '46%', left: '54%', size: 'w-1 h-1', op: 'bg-blue-100/60' },
            { top: '36%', left: '92%', size: 'w-1 h-1', op: 'bg-white/60' },
            { top: '60%', left: '16%', size: 'w-1 h-1', op: 'bg-white/45' },
            { top: '56%', left: '50%', size: 'w-1.5 h-1.5', op: 'bg-blue-100/50' },
          ].map((dot, idx) => (
            <span
              key={idx}
              style={{ top: dot.top, left: dot.left }}
              className={`absolute rounded-full ${dot.size} ${dot.op} shadow-[0_0_8px_rgba(255,255,255,0.65)]`}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* Left Column: Editorial Headline & Story */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-sans text-[clamp(2.5rem,5.2vw,4.4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                We Replace{' '}
                <span className="block italic font-light text-blue-100">
                  Generic
                </span>
                With Great.
              </h1>

              <p className="text-blue-50/95 text-sm sm:text-base leading-relaxed max-w-xl">
                Founded on the conviction that ambitious brands deserve world-class engineering
                and culture-defining creative design — never templates, never agencies-in-a-box.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#1853CF] to-[#3B82F6] hover:from-[#1446B0] hover:to-[#2563EB] text-white text-xs sm:text-sm font-bold rounded-full transition-all shadow-[0_12px_28px_rgba(24,83,207,0.35)] hover:-translate-y-0.5"
                >
                  <span>EXPLORE SERVICES</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#team"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/95 hover:bg-white text-[#1853CF] text-xs sm:text-sm font-bold rounded-full border border-blue-200/80 shadow-[0_8px_22px_rgba(24,83,207,0.16)] transition-all"
                >
                  <span>MEET THE TEAM</span>
                </a>
              </div>
            </div>

            {/* Right Column: Clean Portrait Card */}
            <div className="lg:col-span-5">
              <div className="relative h-[370px] sm:h-[400px] max-w-sm lg:ml-auto rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(11,20,32,0.22)] border border-white/25 bg-[#0B1420]">
                <Image
                  src="/founder.jpg"
                  alt={founder.name}
                  fill
                  className="object-cover object-[50%_15%]"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1420]/90 via-[#0B1420]/45 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-center text-white">
                  <div className="text-xl font-extrabold tracking-tight leading-tight">
                    {founder.name}
                  </div>
                  <div className="text-xs font-medium text-blue-200 mt-1">
                    Founder &amp; CEO
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================================
          OUR STORY — Dotted Studio Map & Editorial Split (Reference 2 & 3)
          ================================================================ */}
      <section className="bg-white py-20 sm:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#1853CF] mb-3">
              Our Story
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1420] leading-[1.2] tracking-tight">
              B Growth Solutions operates at the intersection of cutting-edge technology and transformative design.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Accurate Dotted India Map with Cobalt Madanapalle (MPL) Pin */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full max-w-md p-6 rounded-3xl bg-[#F8FAFF] border border-blue-100/80">
                <svg viewBox="0 0 320 260" className="w-full h-auto" fill="none">
                  {[
                    // Jammu & Kashmir / Ladakh crown
                    [116,18],[126,18],
                    [106,28],[116,28],[126,28],[136,28],
                    [106,38],[116,38],[126,38],[136,38],
                    // Himachal, Punjab, Uttarakhand
                    [96,48],[106,48],[116,48],[126,48],[136,48],
                    [86,58],[96,58],[106,58],[116,58],[126,58],[136,58],[146,58],
                    // Rajasthan, UP, Bihar, Nepal gap, Sikkim
                    [76,68],[86,68],[96,68],[106,68],[116,68],[126,68],[136,68],[146,68],[156,68],
                    [66,78],[76,78],[86,78],[96,78],[106,78],[116,78],[126,78],[136,78],[146,78],[156,78],[166,78],[176,78],[186,78],[226,78],[236,78],[246,78],
                    // Gujarat bulge + MP + Jharkhand + West Bengal + Assam/Northeast
                    [66,88],[76,88],[86,88],[96,88],[106,88],[116,88],[126,88],[136,88],[146,88],[156,88],[166,88],[176,88],[186,88],[196,88],[206,88],[216,88],[226,88],[236,88],[246,88],[256,88],
                    [56,98],[66,98],[76,98],[86,98],[96,98],[106,98],[116,98],[126,98],[136,98],[146,98],[156,98],[166,98],[176,98],[186,98],[196,98],[216,98],[226,98],[236,98],[246,98],
                    // Saurashtra peninsula + Maharashtra + Chhattisgarh + Odisha
                    [56,108],[66,108],[76,108],[86,108],[96,108],[106,108],[116,108],[126,108],[136,108],[146,108],[156,108],[166,108],[176,108],[186,108],[226,108],[236,108],
                    [66,118],[76,118],[96,118],[106,118],[116,118],[126,118],[136,118],[146,118],[156,118],[166,118],[176,118],
                    // Konkan / Deccan / Telangana / Andhra
                    [96,128],[106,128],[116,128],[126,128],[136,128],[146,128],[156,128],[166,128],
                    [96,138],[106,138],[116,138],[126,138],[136,138],[146,138],[156,138],
                    [96,148],[106,148],[116,148],[126,148],[136,148],[146,148],
                    // Karnataka / Andhra / Tamil Nadu
                    [96,158],[106,158],[116,158],[126,158],[136,158],[146,158],
                    [106,168],[116,168],[126,168],[136,168],
                    [106,178],[116,178],[126,178],[136,178],
                    // Kerala / Tamil Nadu taper
                    [116,188],[126,188],[136,188],
                    [116,198],[126,198],
                    [126,208],
                    [126,218],
                  ].map(([cx, cy], idx) => (
                    <circle key={idx} cx={cx} cy={cy} r="2.6" fill="#CBD5E1" />
                  ))}
                  {/* Glowing Madanapalle (MPL) HQ Pin */}
                  <circle cx="126" cy="178" r="14" fill="#1853CF" fillOpacity="0.18" />
                  <circle cx="126" cy="178" r="6" fill="#1853CF" />
                  <circle cx="126" cy="178" r="2.5" fill="#FFFFFF" />
                  <text x="142" y="182" fill="#0B1420" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                    Madanapalle (MPL)
                  </text>
                </svg>
              </div>
            </div>

            {/* Right: Story Copy */}
            <div className="lg:col-span-6">
              <p className="text-lg sm:text-2xl text-[#0B1420] font-medium leading-relaxed">
                Founded in Madanapalle (MPL) by{' '}
                <span className="text-[#1853CF] font-semibold">
                  marketers, designers, and engineers,
                </span>{' '}
                we set out to make digital growth accessible, human, and visually inspiring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          MISSION & VISION — Clean White & Soft Blue-Fade Cards
          ================================================================ */}
      <section className="bg-white py-20 sm:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {[
              {
                icon: Target,
                label: 'Our Mission',
                title: 'Build digital products that pay for themselves.',
                desc: 'To empower entrepreneurs, creators, and enterprises with websites, designs, and video content that convert cold visitors into lifelong paying clients — generating compounding growth.',
              },
              {
                icon: Eye,
                label: 'Our Vision',
                title: 'The studio brands partner with, forever.',
                desc: 'To become the premier creative engineering partner for ambitious founders building category-defining brands globally with absolute reliability.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative rounded-3xl bg-gradient-to-b from-[#EFF5FF] via-[#F8FAFF] to-white border border-blue-200/70 p-8 sm:p-10 shadow-[0_12px_30px_rgba(24,83,207,0.07)] hover:border-[#1853CF]/40 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex items-center justify-center">
                    <div className="w-14 h-14 rounded-2xl bg-[#1853CF]/15 rotate-6 flex items-center justify-center transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1853CF] to-[#3B82F6] -rotate-6 flex items-center justify-center shadow-[0_8px_20px_rgba(24,83,207,0.3)] transition-transform duration-300 group-hover:-rotate-3">
                        <item.icon className="w-5 h-5 text-white" strokeWidth={2} />
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 border border-blue-200/80 text-[11px] font-bold uppercase tracking-widest text-[#1853CF] shadow-xs">
                    {item.label}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1420] mb-3 leading-tight tracking-tight">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          CORE VALUES — Blue-to-White Gradient Pillars
          ================================================================ */}
      <section className="bg-[#F8FAFF] border-b border-slate-100 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="mb-14 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase text-[#0B1420] leading-[1.06] tracking-tight">
              THE PRINCIPLES WE <span className="text-slate-400">LIVE AND SHIP BY.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const gradients = [
                'from-[#1853CF] via-[#6095F8] to-[#EDF4FF]',
                'from-[#1D4ED8] via-[#6DA5FA] to-[#EDF4FF]',
                'from-[#2563EB] via-[#78AEFB] to-[#EDF4FF]',
                'from-[#1E40AF] via-[#5988EF] to-[#EDF4FF]',
              ];
              return (
                <div
                  key={i}
                  className={`group relative h-full min-h-[340px] rounded-3xl bg-gradient-to-b ${gradients[i % gradients.length]} p-7 flex flex-col justify-between overflow-hidden border border-blue-300/80 shadow-[0_12px_32px_rgba(24,83,207,0.12)] hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(24,83,207,0.18)] transition-all duration-300`}
                >
                  <div>
                    <h3 className="text-xl font-extrabold text-white leading-tight tracking-tight">
                      {v.title}
                    </h3>
                  </div>

                  <div className="relative my-5 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-[2rem] bg-white/30 backdrop-blur-sm rotate-12 flex items-center justify-center shadow-inner transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                      <div className="w-16 h-16 rounded-2xl bg-white shadow-[0_12px_28px_rgba(24,83,207,0.18)] -rotate-12 flex items-center justify-center transition-transform duration-500 group-hover:-rotate-6">
                        <v.icon className="w-8 h-8 text-[#1853CF]" strokeWidth={1.8} />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <p className="text-xs sm:text-[13px] text-[#0B1420]/80 font-medium leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          TEAM & LEADERSHIP — Antimatter-Style Portrait Cards
          ================================================================ */}
      <section id="team" className="bg-white py-20 sm:py-28 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 space-y-14">

          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B1420] tracking-tight leading-[1.1]">
              Meet the Team<br />
              <span className="text-slate-400">Behind B Growth</span>
            </h2>
          </div>

          {/* All Team Members Grid — Hover/Tap Reveal Portrait Cards (Image 2 Concept) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                tabIndex={0}
                className="group relative h-[390px] bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:border-[#1853CF]/40 hover:shadow-[0_18px_42px_rgba(24,83,207,0.13)] transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-[#1853CF]/40"
              >
                {/* Portrait Container: Full card at rest, slides up to h-40 on hover/focus */}
                <div className="relative w-full h-full group-hover:h-44 group-focus-within:h-44 transition-all duration-500 ease-out overflow-hidden bg-slate-100">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover object-[50%_18%] mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1420]/85 via-[#0B1420]/45 to-transparent group-hover:h-20 transition-all duration-500" />
                  <div className="absolute bottom-3.5 left-5 right-5 text-center transition-all duration-500">
                    <h3 className="text-lg font-extrabold text-white tracking-tight leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-blue-200 mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Slide-Up Details Drawer (revealed on hover/tap) */}
                <div className="px-6 pt-2 pb-6 bg-white flex flex-col justify-between h-[214px] opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-500 ease-out text-center">
                  <div className="space-y-3">
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {member.bio}
                    </p>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {member.skills?.slice(0, 3).map((s, si) => (
                        <span
                          key={si}
                          className="text-[10px] font-semibold bg-[#F8FAFF] border border-blue-100 text-[#0B1420] px-2.5 py-0.5 rounded-full"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={member.isFounder ? '/contact' : `/quote?specialist=${encodeURIComponent(member.name)}`}
                    className="w-full py-2.5 bg-[#1853CF] hover:bg-[#1446B0] text-white text-xs font-bold uppercase tracking-wider rounded-full text-center block transition-colors shadow-xs"
                  >
                    {member.isFounder ? 'Direct Connect →' : 'Request on Sprint →'}
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}

