import React from 'react';
import prisma from '@/lib/prisma';
import PageContentEditorClient from '@/components/admin/PageContentEditorClient';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminPagesEditorPage() {
  const homeRecord = await prisma.pageContent.findUnique({
    where: { key: 'home' },
  });

  const homeData = homeRecord?.data ? JSON.parse(homeRecord.data) : null;
  if (homeData?.hero?.badge) {
    homeData.hero.badge = homeData.hero.badge.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim();
  }

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center gap-3.5">
        <AdminIllustration name="content" className="w-12 h-12" />
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">
            Pages, Content &amp; Names Editor
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Edit website headlines, subtext, stats counters, framework steps, and CTA banners live.
          </p>
        </div>
      </div>

      <PageContentEditorClient initialData={homeData} />
    </div>
  );
}
