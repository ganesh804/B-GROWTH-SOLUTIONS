'use client';

import React, { useState, useEffect } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

interface Props {
  worksByType: {
    Websites: number;
    Posters: number;
    Videos: number;
  };
  totalInquiries: number;
  newInquiries: number;
  activePortals: number;
  dealsCount: number;
  monthlySeries: {
    month: string;
    projects: number;
    revenue: number;
  }[];
}

export default function AdminDashboardCharts({
  worksByType,
  totalInquiries,
  newInquiries,
  activePortals,
  dealsCount,
  monthlySeries,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [range, setRange] = useState<'6m' | '12m'>('6m');

  useEffect(() => {
    setMounted(true);
  }, []);

  const growthSeries = range === '6m' ? monthlySeries.slice(-6) : monthlySeries;

  const totalWorks = worksByType.Websites + worksByType.Posters + worksByType.Videos || 1;
  const breakdown = [
    { label: 'Web & App Builds', count: worksByType.Websites, pct: Math.round((worksByType.Websites / totalWorks) * 100), color: 'bg-[#1853CF]' },
    { label: 'Design & Branding', count: worksByType.Posters, pct: Math.round((worksByType.Posters / totalWorks) * 100), color: 'bg-[#3B76EA]' },
    { label: 'Cinema & Video', count: worksByType.Videos, pct: Math.round((worksByType.Videos / totalWorks) * 100), color: 'bg-sky-400' },
  ];

  if (!mounted) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200/80 h-80 flex items-center justify-center text-xs text-slate-400">
          Loading analytics...
        </div>
        <div className="lg:col-span-1 bg-white p-6 rounded-3xl border border-slate-200/80 h-80 flex items-center justify-center text-xs text-slate-400">
          Loading breakdown...
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left 2 Cols: Smooth Cobalt Area Analytics (Salesly Style) */}
      <div className="lg:col-span-2 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-base font-semibold text-[#0B1420] tracking-tight">
              Agency Growth &amp; Delivery Analytics
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Monthly project velocity &amp; revenue trajectory (in ₹ Lakhs)
            </p>
          </div>
          <div className="inline-flex items-center p-1 rounded-full bg-[#F4F8FF] border border-blue-100">
            <button
              type="button"
              onClick={() => setRange('6m')}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                range === '6m' ? 'bg-white text-[#1853CF] shadow-xs' : 'text-slate-500'
              }`}
            >
              6 Months
            </button>
            <button
              type="button"
              onClick={() => setRange('12m')}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                range === '12m' ? 'bg-white text-[#1853CF] shadow-xs' : 'text-slate-500'
              }`}
            >
              12 Months
            </button>
          </div>
        </div>

        <div className="h-64 w-full">
          {growthSeries.every((m) => m.revenue === 0 && m.projects === 0) ? (
            <div className="h-full w-full rounded-2xl bg-[#F8FAFF] border border-dashed border-blue-200/80 flex flex-col items-center justify-center text-center px-6">
              <p className="text-sm font-semibold text-[#0B1420]">No revenue or delivery data yet</p>
              <p className="text-xs text-slate-500 mt-1 max-w-sm">
                Add portfolio projects or mark invoices as paid to see your monthly growth trajectory here.
              </p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthSeries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="cobaltArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1853CF" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#1853CF" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} stroke="#94A3B8" />
                <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="#94A3B8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '16px',
                    boxShadow: '0 12px 30px rgba(15,23,42,0.08)',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue (₹L)"
                  stroke="#1853CF"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#cobaltArea)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Right 1 Col: Website & CRM Breakdown */}
      <div className="lg:col-span-1 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] flex flex-col justify-between space-y-6">
        <div>
          <h3 className="text-base font-semibold text-[#0B1420] tracking-tight">
            Studio Pipeline Mix
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Live portfolio &amp; CRM distribution
          </p>
        </div>

        <div className="space-y-4">
          {breakdown.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700">{item.label}</span>
                <span className="font-semibold text-[#0B1420]">
                  {item.count} <span className="text-slate-400 font-normal">({item.pct}%)</span>
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full ${item.color} transition-all duration-500`}
                  style={{ width: `${item.count === 0 ? 0 : Math.max(item.pct, 8)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-slate-100">
          <div className="p-3 rounded-2xl bg-[#F4F8FF] text-center">
            <div className="text-base font-bold text-[#1853CF]">{newInquiries}</div>
            <div className="text-[10px] font-medium text-slate-500">New Leads</div>
          </div>
          <div className="p-3 rounded-2xl bg-[#F4F8FF] text-center">
            <div className="text-base font-bold text-[#1853CF]">{dealsCount}</div>
            <div className="text-[10px] font-medium text-slate-500">CRM Deals</div>
          </div>
          <div className="p-3 rounded-2xl bg-[#F4F8FF] text-center">
            <div className="text-base font-bold text-[#1853CF]">{activePortals}</div>
            <div className="text-[10px] font-medium text-slate-500">Portals</div>
          </div>
        </div>

        <div className="text-[11px] text-slate-400 flex items-center justify-between">
          <span>Total Inquiries Tracked</span>
          <span className="font-semibold text-[#0B1420]">{totalInquiries}</span>
        </div>
      </div>
    </div>
  );
}
