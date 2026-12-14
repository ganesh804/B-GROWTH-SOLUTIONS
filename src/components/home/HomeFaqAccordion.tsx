'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function HomeFaqAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  return (
    <div className="space-y-3.5">
      {faqs.map((faq, idx) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
              isOpen
                ? 'bg-white border-[#1853CF]/40 shadow-[0_14px_34px_rgba(24,83,207,0.10)]'
                : 'bg-slate-50/90 border-slate-200/80 hover:bg-slate-100/70 hover:border-slate-300/80'
            }`}
          >
            <button
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 bg-transparent transition-colors"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-4">
                <span
                  className={`w-8 h-8 rounded-xl text-[11px] font-extrabold flex items-center justify-center flex-shrink-0 tabular-nums transition-all duration-300 ${
                    isOpen
                      ? 'bg-gradient-to-br from-[#1853CF] to-[#3B82F6] text-white shadow-sm shadow-[#1853CF]/25'
                      : 'bg-white border border-slate-200/80 text-[#1853CF]/75'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-bold text-sm sm:text-base text-[#0B1420] leading-snug">
                  {faq.question}
                </span>
              </div>
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isOpen
                    ? 'bg-[#1853CF] text-white shadow-sm shadow-[#1853CF]/25'
                    : 'bg-white border border-slate-200/80 text-slate-400'
                }`}
              >
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </div>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? 'max-h-96' : 'max-h-0'
              }`}
            >
              <div className="px-6 pb-6 pt-0 bg-white">
                <div className="pl-12">
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

