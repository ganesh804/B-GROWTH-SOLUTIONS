import React from 'react';
import prisma from '@/lib/prisma';
import SubscribersClient from '@/components/admin/SubscribersClient';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminSubscribersPage() {
  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center gap-3.5">
        <AdminIllustration name="deals" className="w-12 h-12" />
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">
            Newsletter Subscribers
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Export email lists to Mailchimp, Brevo, or SendGrid ({subscribers.length} subscribers).
          </p>
        </div>
      </div>

      <SubscribersClient initialSubscribers={subscribers} />
    </div>
  );
}
