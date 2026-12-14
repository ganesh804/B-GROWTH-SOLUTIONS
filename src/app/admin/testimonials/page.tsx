import React from 'react';
import prisma from '@/lib/prisma';
import AdminTestimonialsClient from '@/components/admin/AdminTestimonialsClient';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminTestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { order: 'asc' },
  });

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center gap-3.5">
        <AdminIllustration name="deals" className="w-12 h-12" />
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">
            Client Reviews &amp; Testimonials
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Add, edit, and feature verified reviews from founders and clients.
          </p>
        </div>
      </div>

      <AdminTestimonialsClient initialItems={testimonials} />
    </div>
  );
}
