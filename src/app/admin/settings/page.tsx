import React from 'react';
import prisma from '@/lib/prisma';
import AdminSettingsClient from '@/components/admin/AdminSettingsClient';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminSettingsPage() {
  const settingsList = await prisma.siteSetting.findMany();
  const settings = settingsList.reduce((acc, s) => {
    acc[s.key] = s.value;
    return acc;
  }, {} as Record<string, string>);

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center gap-3.5">
        <AdminIllustration name="websites" className="w-12 h-12" />
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">
            Global Site Settings
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure business details, WhatsApp chat number, logo paths, and analytics.
          </p>
        </div>
      </div>

      <AdminSettingsClient initialSettings={settings} />
    </div>
  );
}
