'use client';

import React, { useState, useEffect } from 'react';
import { TrendingUp, Plus, Trash2, X, Building2, IndianRupee } from 'lucide-react';

interface Deal {
  id: string;
  title: string;
  clientName: string;
  clientEmail?: string;
  company?: string;
  value: number;
  stage: string;
  source: string;
  expectedClose?: string;
  notes?: string;
}

const STAGES = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];

export default function AdminDealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStage, setFilterStage] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [company, setCompany] = useState('');
  const [value, setValue] = useState('50000');
  const [stage, setStage] = useState('Lead');
  const [source, setSource] = useState('Website');
  const [expectedClose, setExpectedClose] = useState('');

  const fetchDeals = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/deals');
      if (res.ok) setDeals(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeals();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/deals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, clientName, clientEmail, company, value, stage, source, expectedClose }),
    });
    if (res.ok) {
      setModalOpen(false);
      setTitle('');
      setClientName('');
      setClientEmail('');
      setCompany('');
      setValue('50000');
      fetchDeals();
    }
  };

  const handleStageChange = async (id: string, nextStage: string) => {
    setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, stage: nextStage } : d)));
    await fetch('/api/admin/deals', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, stage: nextStage }),
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this deal?')) return;
    await fetch(`/api/admin/deals?id=${id}`, { method: 'DELETE' });
    setDeals((prev) => prev.filter((d) => d.id !== id));
  };

  const filtered = filterStage === 'All' ? deals : deals.filter((d) => d.stage === filterStage);
  const pipelineValue = deals.filter((d) => d.stage !== 'Lost').reduce((acc, d) => acc + d.value, 0);
  const wonValue = deals.filter((d) => d.stage === 'Won').reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">CRM Deals Pipeline</h1>
          <p className="text-xs text-slate-500 mt-0.5">Track client proposals, deal values, and conversion stages</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-semibold shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Deal</span>
        </button>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-[#EEF4FF] text-[#1853CF] flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Active Pipeline</div>
            <div className="text-xl font-bold text-[#0B1420]">₹{pipelineValue.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <IndianRupee className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Closed Won</div>
            <div className="text-xl font-bold text-[#0B1420]">₹{wonValue.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-[#EEF4FF] text-[#1853CF] flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Total Deals</div>
            <div className="text-xl font-bold text-[#0B1420]">{deals.length}</div>
          </div>
        </div>
      </div>

      {/* Stage Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {['All', ...STAGES].map((s) => (
          <button
            key={s}
            onClick={() => setFilterStage(s)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              filterStage === s
                ? 'bg-[#1853CF] text-white shadow-xs'
                : 'bg-white border border-slate-200/80 text-slate-600 hover:text-[#1853CF]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Deals Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-[#F8FAFF] text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-6">Deal &amp; Company</th>
                <th className="py-3.5 px-6">Client Contact</th>
                <th className="py-3.5 px-6">Value</th>
                <th className="py-3.5 px-6">Source</th>
                <th className="py-3.5 px-6">Stage</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {loading ? (
                <tr><td colSpan={6} className="py-10 text-center text-slate-400">Loading deals...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} className="py-10 text-center text-slate-400">No deals in this stage yet.</td></tr>
              ) : (
                filtered.map((deal) => (
                  <tr key={deal.id} className="hover:bg-[#F8FAFF] transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-semibold text-[#0B1420]">{deal.title}</div>
                      <div className="text-[11px] text-slate-400">{deal.company || 'Direct Client'}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-medium text-slate-700">{deal.clientName}</div>
                      {deal.clientEmail && <div className="text-[11px] text-slate-400">{deal.clientEmail}</div>}
                    </td>
                    <td className="py-4 px-6 font-bold text-[#1853CF]">₹{deal.value.toLocaleString('en-IN')}</td>
                    <td className="py-4 px-6">
                      <span className="px-2.5 py-1 rounded-full bg-[#EEF4FF] text-[#1853CF] text-[10px] font-semibold">
                        {deal.source}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <select
                        value={deal.stage}
                        onChange={(e) => handleStageChange(deal.id, e.target.value)}
                        className="px-3 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-semibold text-[#0B1420] focus:outline-none focus:border-[#1853CF]"
                      >
                        {STAGES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => handleDelete(deal.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Deal Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#0B1420]">Add CRM Deal</h3>
              <button onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Deal title (e.g. Next.js E-Commerce Rebuild)"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Client Name"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                />
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="Client Email"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                />
                <input
                  type="number"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Value (₹)"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                >
                  {STAGES.map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                >
                  <option value="Website">Website</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Referral">Referral</option>
                  <option value="Direct">Direct</option>
                </select>
              </div>
              <input
                value={expectedClose}
                onChange={(e) => setExpectedClose(e.target.value)}
                placeholder="Expected Close (e.g. Dec 30, 2026)"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-bold uppercase tracking-wider"
              >
                Save Deal
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
