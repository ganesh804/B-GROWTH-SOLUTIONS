'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // If inside Admin Portal, Client Portal, or standalone Invoice/Contract views, do NOT render public website navbar
  if (
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/portal') ||
    pathname?.startsWith('/invoice') ||
    pathname?.startsWith('/contract') ||
    pathname?.startsWith('/quote')
  ) {
    return null;
  }

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

  const isHome = pathname === '/' || pathname === '/services' || pathname === '/pricing' || pathname === '/about' || pathname === '/contact' || pathname === '/quote' || pathname === '/portal';

  return (
    <header
      className={
        isHome
          ? 'absolute top-0 left-0 right-0 z-30 w-full bg-transparent py-4 sm:py-5'
          : 'sticky top-0 z-50 w-full bg-[#106CD9] py-3.5 sm:py-4'
      }
    >
      <div className="w-full px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-4">

          {/* ── LEFT: B Growth Solutions Logo directly on brand blue ── */}
          <Link href="/" className="flex-shrink-0 flex items-center group">
            <img
              src="/nav-logo.png"
              alt="B Growth Solutions"
              className="h-9 sm:h-10 lg:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </Link>

          {/* ── CENTER: Compact Floating Pill Nav (shifted right ~1.5cm on desktop) ── */}
          <nav className="hidden lg:flex items-center gap-1 lg:translate-x-6 xl:translate-x-14 bg-white/95 backdrop-blur-md p-1 rounded-full shadow-[0_8px_24px_rgba(11,20,32,0.12)] border border-white">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full transition-all duration-200 whitespace-nowrap ${
                    active
                      ? 'px-6 py-2 text-[13px] bg-gradient-to-r from-[#1853CF] to-[#3B82F6] text-white font-bold shadow-[0_4px_14px_rgba(24,83,207,0.35)]'
                      : 'px-4 py-2 text-[13px] font-semibold text-[#0B1420]/80 hover:text-[#1853CF] hover:bg-blue-50/70'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* ── RIGHT: Compact Pill Action Container ── */}
          <div className="hidden lg:flex items-center flex-shrink-0 bg-white/95 backdrop-blur-md p-1 rounded-full shadow-[0_8px_24px_rgba(11,20,32,0.12)] border border-white">
            <Link
              href="/portal"
              className="px-4 py-2 text-[13px] font-semibold text-[#0B1420]/80 hover:text-[#1853CF] transition-colors whitespace-nowrap"
            >
              Portal
            </Link>
            <Link
              href="/quote"
              className="inline-flex items-center gap-1.5 px-5 py-2 bg-gradient-to-r from-[#1853CF] to-[#3B82F6] hover:from-[#1446B0] hover:to-[#2563EB] text-white text-[13px] font-bold tracking-wide rounded-full transition-all duration-200 shadow-[0_4px_14px_rgba(24,83,207,0.35)] whitespace-nowrap"
            >
              <span>Get Free Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* ── MOBILE MENU BUTTON ── */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-full text-[#0B1420] bg-white/95 hover:bg-white transition-colors shadow-md"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </div>

      {/* ── MOBILE MENU DRAWER ── */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200/80 px-6 py-6 mt-3 space-y-2 shadow-xl">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 text-xs font-bold tracking-wider rounded-full uppercase ${
                  active
                    ? 'bg-gradient-to-r from-[#1853CF] to-[#3B82F6] text-white'
                    : 'text-slate-700 hover:text-[#1853CF] hover:bg-blue-50'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <Link
              href="/portal"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 rounded-full border border-slate-200"
            >
              Client Portal
            </Link>
            <Link
              href="/quote"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-3 bg-[#1853CF] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md"
            >
              Get Free Quote →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
