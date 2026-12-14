'use client';

import React, { useState } from 'react';
import { Save, CheckCircle2, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import AdminIllustration from '@/components/admin/AdminIllustration';

export default function PageContentEditorClient({ initialData }: { initialData: any }) {
  const [data, setData] = useState(
    initialData || {
      hero: {
        badge: 'Top Rated Digital Growth Agency',
        headline: 'We Build Brands That Grow.',
        subheadline:
          'An AI-powered technology company that transforms complex business challenges into intelligent practical solutions.',
        primaryCta: 'Start Your Project',
        secondaryCta: 'Explore Services',
        stats: [
          { label: 'Projects Delivered', value: '150+' },
          { label: 'Client Satisfaction', value: '98%' },
          { label: 'Support Available', value: '24/7' },
          { label: 'Average ROI Boost', value: '3.8x' },
        ],
      },
      ctaBanner: {
        headline: 'Ready To Scale Your Digital Presence?',
        subheadline:
          'Book a free 30-minute discovery consultation and get a tailored growth proposal.',
        buttonText: 'Start Your Project Today',
      },
    }
  );

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const handleStatChange = (index: number, field: 'label' | 'value', val: string) => {
    const updatedStats = [...data.hero.stats];
    updatedStats[index][field] = val;
    setData({
      ...data,
      hero: {
        ...data.hero,
        stats: updatedStats,
      },
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSaved(false);

    try {
      const res = await fetch('/api/admin/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'home', data }),
      });

      if (!res.ok) throw new Error('Failed to save content');

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      setError('Error saving content');
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full text-sm font-medium text-[#0B1420] px-4 py-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFF] focus:bg-white focus:outline-none focus:border-[#1853CF] focus:ring-4 focus:ring-[#1853CF]/10 transition-all';

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {saved && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Published Live to Public Homepage!</span>
            </div>
          )}
          {error && <span className="text-rose-600 text-xs font-semibold">{error}</span>}
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-full bg-white border border-slate-200/80 text-[#0B1420] hover:border-[#1853CF]/40 hover:text-[#1853CF] transition-all"
          >
            <span>Preview Homepage</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#2B68E8] hover:from-[#1447B3] hover:to-[#1E56D0] text-white text-xs font-semibold rounded-full shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Publishing...' : 'Save Live Content'}</span>
          </button>
        </div>
      </div>

      {/* Homepage Hero Section Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="px-6 sm:px-8 py-5 bg-[#F8FAFF] border-b border-slate-100 flex items-center gap-3.5">
          <AdminIllustration name="websites" className="w-10 h-10" />
          <div>
            <h3 className="font-semibold text-sm text-[#0B1420] tracking-tight">Homepage Hero Section</h3>
            <p className="text-[11px] text-slate-500">Primary headline, subheadline copy, and hero action buttons</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Top Badge Pill Text
              </label>
              <input
                type="text"
                value={data.hero?.badge || ''}
                onChange={(e) => setData({ ...data, hero: { ...data.hero, badge: e.target.value } })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Main Headline *
              </label>
              <input
                type="text"
                required
                value={data.hero?.headline || ''}
                onChange={(e) => setData({ ...data, hero: { ...data.hero, headline: e.target.value } })}
                className={`${inputClass} font-semibold`}
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Subheadline Paragraph
            </label>
            <textarea
              rows={3}
              value={data.hero?.subheadline || ''}
              onChange={(e) => setData({ ...data, hero: { ...data.hero, subheadline: e.target.value } })}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Primary Button Text
              </label>
              <input
                type="text"
                value={data.hero?.primaryCta || ''}
                onChange={(e) => setData({ ...data, hero: { ...data.hero, primaryCta: e.target.value } })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Secondary Button Text
              </label>
              <input
                type="text"
                value={data.hero?.secondaryCta || ''}
                onChange={(e) => setData({ ...data, hero: { ...data.hero, secondaryCta: e.target.value } })}
                className={inputClass}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Counters Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="px-6 sm:px-8 py-5 bg-[#F8FAFF] border-b border-slate-100 flex items-center gap-3.5">
          <AdminIllustration name="deals" className="w-10 h-10" />
          <div>
            <h3 className="font-semibold text-sm text-[#0B1420] tracking-tight">Animated Stats Counter Strip</h3>
            <p className="text-[11px] text-slate-500">Key proof metrics displayed on the hero bottom bar</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(data.hero?.stats || []).map((stat: { label: string; value: string }, idx: number) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100/80 space-y-2.5"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#1853CF] text-[10px] font-bold uppercase tracking-wider">
                Stat #{idx + 1}
              </span>
              <input
                type="text"
                value={stat.value}
                onChange={(e) => handleStatChange(idx, 'value', e.target.value)}
                placeholder="150+"
                className="w-full text-lg font-bold text-[#1853CF] px-3 py-2 rounded-xl border border-slate-200/80 bg-white focus:outline-none focus:border-[#1853CF]"
              />
              <input
                type="text"
                value={stat.label}
                onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                placeholder="Projects Delivered"
                className="w-full text-xs font-medium px-3 py-2 rounded-xl border border-slate-200/80 bg-white focus:outline-none focus:border-[#1853CF] text-[#0B1420]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA Banner Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="px-6 sm:px-8 py-5 bg-[#F8FAFF] border-b border-slate-100 flex items-center gap-3.5">
          <AdminIllustration name="content" className="w-10 h-10" />
          <div>
            <h3 className="font-semibold text-sm text-[#0B1420] tracking-tight">Homepage Bottom CTA Banner</h3>
            <p className="text-[11px] text-slate-500">Closing conversion headline and call-to-action subtext</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Banner Headline
            </label>
            <input
              type="text"
              value={data.ctaBanner?.headline || ''}
              onChange={(e) => setData({ ...data, ctaBanner: { ...data.ctaBanner, headline: e.target.value } })}
              className={`${inputClass} font-semibold`}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Banner Subtitle
            </label>
            <input
              type="text"
              value={data.ctaBanner?.subheadline || ''}
              onChange={(e) => setData({ ...data, ctaBanner: { ...data.ctaBanner, subheadline: e.target.value } })}
              className={inputClass}
            />
          </div>
        </div>
      </div>
    </form>
  );
}
