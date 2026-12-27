'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Services: [
    { label: 'Web & App Development', href: '/services' },
    { label: 'UI/UX & Logo Design', href: '/services' },
    { label: 'Graphic Design', href: '/services' },
    { label: 'Video & Commercial Film', href: '/services' },
    { label: 'n8n & AI Automation', href: '/services' },
  ],
  Company: [
    { label: 'About & Team', href: '/about' },
    { label: 'Pricing Plans', href: '/pricing' },
    { label: 'Get a Free Quote', href: '/quote' },
    { label: 'Contact Studio', href: '/contact' },
  ],
  ClientAccess: [
    { label: 'Client Portal', href: '/portal' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};

function formatIstClock(date: Date) {
  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(date);

  const hour = parts.find((p) => p.type === 'hour')?.value ?? '12';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const second = parts.find((p) => p.type === 'second')?.value ?? '00';
  const dayPeriod = (parts.find((p) => p.type === 'dayPeriod')?.value ?? 'AM').toUpperCase();

  return { time: `${hour}:${minute}:${second}`, period: dayPeriod };
}

export default function Footer() {
  const pathname = usePathname();
  const [clock, setClock] = useState<{ time: string; period: string }>({
    time: '--:--:--',
    period: 'IST',
  });

  useEffect(() => {
    const update = () => setClock(formatIstClock(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // If inside Admin Portal, Client Portal, or standalone Invoice/Contract views, do NOT render public website footer
  if (
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/portal') ||
    pathname?.startsWith('/invoice') ||
    pathname?.startsWith('/contract')
  ) {
    return null;
  }

  return (
    <footer className="relative overflow-hidden bg-white border-t border-slate-100 text-[#0B1420]">
      {/* Subtle Cobalt Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_100%,rgba(24,83,207,0.14),rgba(59,130,246,0.05)_50%,transparent_80%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">

          {/* Left Column: Direct Email, Location & Live Studio Clock */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <a
                href="mailto:bgrowthsolutions8@gmail.com"
                className="block text-base sm:text-lg font-medium text-[#0B1420] hover:text-[#1853CF] transition-colors"
              >
                bgrowthsolutions8@gmail.com
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#1853CF] underline underline-offset-4 transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-slate-500 font-medium">
                <span className="text-[#0B1420] font-semibold">Based in Madanapalle (MPL), IN</span>
                <span className="mx-2 text-slate-300">·</span>
                Serving clients globally
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1420] tabular-nums">
                  {clock.time}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1853CF]">
                  {clock.period}
                </span>
              </div>
            </div>
          </div>

          {/* Right Columns: Clean 3-Column Directory */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:justify-items-end">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="space-y-3">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {title === 'ClientAccess' ? 'Client Access' : title}
                </h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs sm:text-[13px] text-[#0B1420]/80 hover:text-[#1853CF] font-medium transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            B Growth Solutions © {new Date().getFullYear()}. All rights reserved. Founded by Adharsh Katari.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#1853CF] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#1853CF] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
