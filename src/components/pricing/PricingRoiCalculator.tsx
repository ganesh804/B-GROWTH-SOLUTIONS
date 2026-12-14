'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calculator, ArrowRight, TrendingUp, Sparkles } from 'lucide-react';

export default function PricingRoiCalculator() {
  const [budget, setBudget] = useState(35000);
  const [inquiries, setInquiries] = useState(40);

  // Approximate metrics calculation
  const estimatedRevenue = Math.round(inquiries * 25000 * 0.15); // 15% conversion at 25k avg ticket
  const roiMultiplier = ((estimatedRevenue / budget)).toFixed(1);
  const paybackDays = Math.max(7, Math.round(30 / Math.max(1, parseFloat(roiMultiplier))));

  return (
    <div className="bg-white rounded-3xl p-5 shadow-[0_20px_50px_rgba(11,20,32,0.18)] border border-white/90 text-[#0B1420] max-w-md lg:ml-auto">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3.5 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-[#EFF5FF] border border-blue-100 text-[#1853CF] flex items-center justify-center flex-shrink-0">
            <Calculator className="w-4 h-4" />
          </span>
          <div>
            <h3 className="text-sm font-extrabold text-[#0B1420] tracking-tight leading-tight">
              Live Agency ROI Estimator
            </h3>
            <p className="text-[11px] text-slate-500">
              Forecast return from sprint budget
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Real-time
        </span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="p-3.5 rounded-2xl bg-[#F8FAFF] border border-blue-100/80">
          <div className="flex justify-between items-center text-xs font-bold mb-1.5">
            <span className="text-slate-700">Monthly Project / Sprint Budget</span>
            <span className="text-[#1853CF] font-extrabold text-sm">₹{budget.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="15000"
            max="150000"
            step="5000"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-[#1853CF] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-semibold text-slate-400 mt-0.5">
            <span>₹15,000</span>
            <span>₹1,50,000</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#F8FAFF] border border-blue-100/80">
          <div className="flex justify-between items-center text-xs font-bold mb-1.5">
            <span className="text-slate-700">Expected Monthly Leads / Inquiries</span>
            <span className="text-[#1853CF] font-extrabold text-sm">{inquiries} Leads</span>
          </div>
          <input
            type="range"
            min="10"
            max="200"
            step="5"
            value={inquiries}
            onChange={(e) => setInquiries(Number(e.target.value))}
            className="w-full accent-[#1853CF] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-semibold text-slate-400 mt-0.5">
            <span>10 Leads</span>
            <span>200 Leads</span>
          </div>
        </div>
      </div>

      {/* Projected ROI Card */}
      <div className="rounded-2xl bg-gradient-to-b from-[#1853CF] via-[#2B66DF] to-[#1E40AF] p-4 text-white shadow-[0_14px_30px_rgba(24,83,207,0.22)] space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-white/12 backdrop-blur-sm border border-white/15">
            <div className="text-[10px] font-bold uppercase tracking-wider text-blue-100/85 mb-0.5">
              Projected Value
            </div>
            <div className="text-base sm:text-lg font-extrabold text-white tracking-tight">
              ₹{estimatedRevenue.toLocaleString()}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-white/12 backdrop-blur-sm border border-white/15">
            <div className="text-[10px] font-bold uppercase tracking-wider text-blue-100/85 mb-0.5">
              Est. Payback Time
            </div>
            <div className="text-base sm:text-lg font-extrabold text-emerald-300 tracking-tight">
              ~{paybackDays} Days
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-blue-100 px-0.5">
          <span>Estimated Capital Efficiency</span>
          <span className="font-extrabold text-white text-xs">{roiMultiplier}x</span>
        </div>

        <Link
          href={`/quote?budget=${budget}`}
          className="w-full py-2.5 px-4 bg-white hover:bg-blue-50 text-[#1853CF] text-xs font-extrabold uppercase tracking-wider rounded-full transition-all shadow-md flex items-center justify-center gap-2"
        >
          <span>Lock Budget</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

