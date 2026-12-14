import React from 'react';
import prisma from '@/lib/prisma';
import InquiriesInboxClient from '@/components/admin/InquiriesInboxClient';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center gap-3.5">
        <AdminIllustration name="clients" className="w-12 h-12" />
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">
            Leads &amp; Inquiries CRM
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Review, filter, track status, add internal notes, and export incoming leads ({inquiries.length} total).
          </p>
        </div>
      </div>

      <InquiriesInboxClient initialInquiries={inquiries} />
    </div>
  );
}
