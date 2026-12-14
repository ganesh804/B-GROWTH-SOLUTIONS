import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { Plus, HelpCircle, Edit3 } from 'lucide-react';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminFaqsPage() {
  const faqs = await prisma.fAQ.findMany({ orderBy: { order: 'asc' } });

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <AdminIllustration name="content" className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">FAQ Manager</h1>
            <p className="text-xs text-slate-500 mt-0.5">{faqs.length} questions configured</p>
          </div>
        </div>
        <Link
          href="/admin/faqs/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#2B68E8] hover:from-[#1447B3] hover:to-[#1E56D0] text-white text-xs font-semibold rounded-full shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add FAQ</span>
        </Link>
      </div>

      {faqs.length === 0 ? (
        <div className="text-center py-24 bg-white border border-slate-200/80 rounded-3xl shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
          <HelpCircle className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <p className="text-slate-500 text-xs font-semibold">No FAQs yet. Add your first question.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={faq.id}
              className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-[0_6px_20px_rgba(15,23,42,0.03)] hover:border-[#1853CF]/40 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <span className="w-9 h-9 rounded-2xl bg-[#EEF4FF] text-[#1853CF] text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 bg-[#EEF4FF] text-[#1853CF] text-[10px] font-semibold rounded-full uppercase tracking-wider">
                        {faq.category}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm text-[#0B1420] mb-1">{faq.question}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{faq.answer}</p>
                  </div>
                </div>
                <Link
                  href={`/admin/faqs/${faq.id}`}
                  className="p-2 text-slate-400 hover:text-[#1853CF] hover:bg-[#EEF4FF] rounded-xl transition-colors flex-shrink-0"
                  title="Edit"
                >
                  <Edit3 className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
