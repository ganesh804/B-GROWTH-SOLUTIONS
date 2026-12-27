'use client';

import React, { useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import AdminIllustration from '@/components/admin/AdminIllustration';

export default function AdminSettingsClient({ initialSettings }: { initialSettings: Record<string, string> }) {
  const [settings, setSettings] = useState(initialSettings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (key: string, val: string) => {
    setSettings((prev) => ({ ...prev, [key]: val }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full text-sm font-medium text-[#0B1420] px-4 py-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFF] focus:bg-white focus:outline-none focus:border-[#1853CF] focus:ring-4 focus:ring-[#1853CF]/10 transition-all';

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        {saved ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings saved successfully!</span>
          </div>
        ) : (
          <div />
        )}
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#2B68E8] hover:from-[#1447B3] hover:to-[#1E56D0] text-white text-xs font-semibold rounded-full flex items-center gap-2 shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Site Settings'}</span>
        </button>
      </div>

      {/* Brand & Identity Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="px-6 sm:px-8 py-5 bg-[#F8FAFF] border-b border-slate-100 flex items-center gap-3.5">
          <AdminIllustration name="websites" className="w-10 h-10" />
          <div>
            <h3 className="font-semibold text-sm text-[#0B1420] tracking-tight">Brand &amp; Identity</h3>
            <p className="text-[11px] text-slate-500">Primary studio name, tagline, and brand logo assets</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Site Title
            </label>
            <input
              type="text"
              value={settings.siteName || 'B Growth Solutions'}
              onChange={(e) => handleChange('siteName', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Tagline
            </label>
            <input
              type="text"
              value={settings.tagline || 'We Build Brands That Grow'}
              onChange={(e) => handleChange('tagline', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Logo URL Path
            </label>
            <input
              type="text"
              value={settings.logoUrl || '/nav-logo.png'}
              onChange={(e) => handleChange('logoUrl', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Favicon URL Path
            </label>
            <input
              type="text"
              value={settings.faviconUrl || '/images/bgrowth-icon.jpg'}
              onChange={(e) => handleChange('faviconUrl', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Contact Details & WhatsApp Chat Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="px-6 sm:px-8 py-5 bg-[#F8FAFF] border-b border-slate-100 flex items-center gap-3.5">
          <AdminIllustration name="clients" className="w-10 h-10" />
          <div>
            <h3 className="font-semibold text-sm text-[#0B1420] tracking-tight">Contact Details &amp; WhatsApp Chat</h3>
            <p className="text-[11px] text-slate-500">Direct studio communication channels and office location</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 whitespace-nowrap">
                Contact Email
              </label>
              <input
                type="email"
                value={settings.contactEmail || 'bgrowthsolutions8@gmail.com'}
                onChange={(e) => handleChange('contactEmail', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 whitespace-nowrap">
                Contact Phone
              </label>
              <input
                type="text"
                value={settings.contactPhone || '+91 63091 89339'}
                onChange={(e) => handleChange('contactPhone', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 whitespace-nowrap">
                WhatsApp Number
              </label>
              <input
                type="text"
                value={settings.whatsappNumber || '+916309189339'}
                onChange={(e) => handleChange('whatsappNumber', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Studio Address
            </label>
            <input
              type="text"
              value={settings.address || 'Tech Innovation Hub, 4th Floor, HITEC City, Hyderabad, India'}
              onChange={(e) => handleChange('address', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>
    </form>
  );
}
