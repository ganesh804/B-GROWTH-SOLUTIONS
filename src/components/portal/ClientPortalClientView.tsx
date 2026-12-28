'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  FolderKanban,
  MessageSquare,
  CreditCard,
  FileText,
  FolderUp,
  CheckCircle2,
  Bell,
  History,
  Send,
  ShieldCheck,
  Download,
  Calendar,
  ExternalLink,
  ArrowRight,
  Clock,
  Menu,
  X,
  Headphones,
  Upload,
  ThumbsUp,
  RotateCcw,
  LogOut,
  FileCheck,
  Sparkles,
} from 'lucide-react';
import AdminIllustration from '@/components/admin/AdminIllustration';

interface Props {
  portal: any;
  contract: any;
}

type ModuleId =
  | 'dashboard'
  | 'projects'
  | 'messages'
  | 'payments'
  | 'contracts'
  | 'files'
  | 'approvals'
  | 'notifications'
  | 'history'
  | 'profile';

export default function ClientPortalClientView({ portal, contract }: Props) {
  const [activeTab, setActiveTab] = useState<ModuleId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Client Profile State
  const [profileName, setProfileName] = useState<string>(portal.clientName || 'Client');
  const [profileCompany, setProfileCompany] = useState<string>(portal.company || '');
  const [profileEmail, setProfileEmail] = useState<string>(portal.clientEmail || '');
  const [savingProfile, setSavingProfile] = useState(false);

  // Live Chat State
  const [messages, setMessages] = useState<any[]>(portal.messages || []);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);

  // Parsed JSON fields
  let initialMilestones: any[] = [];
  try {
    initialMilestones = JSON.parse(portal.milestones || '[]');
  } catch {}

  let initialDeliverables: any[] = [];
  try {
    initialDeliverables = JSON.parse(portal.deliverables || '[]');
  } catch {}

  const [deliverables, setDeliverables] = useState<any[]>(initialDeliverables);
  const [feedbackNote, setFeedbackNote] = useState('');
  const [actionBanner, setActionBanner] = useState('');

  // Client File Sharing State (local upload preview + message notification)
  const [sharedFiles, setSharedFiles] = useState<any[]>([
    ...initialDeliverables.map((d, i) => ({
      id: d.id || `del-${i}`,
      name: d.name,
      category: d.type || 'Deliverable',
      size: 'Ready',
      url: d.fileUrl || '#',
      uploadedBy: 'B-Growth Team',
      date: portal.startDate || 'Recent',
    })),
  ]);

  const invoices: any[] = portal.invoices || [];
  const totalInvoiced = invoices.reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);
  const paidAmount = invoices
    .filter((inv) => inv.status === 'PAID')
    .reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);
  const pendingAmount = Math.max(0, totalInvoiced - paidAmount);

  const firstName = (profileName || 'Client').split(' ')[0];

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim() || savingProfile) return;
    setSavingProfile(true);
    try {
      const res = await fetch(`/api/portal/${portal.token}/profile`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: profileName.trim(),
          company: profileCompany.trim(),
          clientEmail: profileEmail.trim(),
        }),
      });
      const data = await res.json();
      if (data.success && data.profile) {
        setProfileName(data.profile.clientName);
        setProfileCompany(data.profile.company);
        setProfileEmail(data.profile.clientEmail);
        setActionBanner('Your profile details have been updated.');
        setTimeout(() => setActionBanner(''), 3500);
      }
    } catch {
      setActionBanner('Could not save profile changes. Please try again.');
      setTimeout(() => setActionBanner(''), 3500);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent, customText?: string) => {
    e.preventDefault();
    const text = (customText ?? newMessage).trim();
    if (!text || sending) return;

    setSending(true);
    try {
      const res = await fetch(`/api/portal/${portal.token}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: 'CLIENT',
          senderName: portal.clientName,
          message: text,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, data.message]);
        if (!customText) setNewMessage('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const handleApprovalAction = async (
    id: string,
    name: string,
    decision: 'Approved' | 'Revision Requested'
  ) => {
    setDeliverables((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: decision } : d))
    );
    const noteSuffix = feedbackNote.trim() ? ` — Note: "${feedbackNote.trim()}"` : '';
    setActionBanner(`${decision}: ${name}`);
    setTimeout(() => setActionBanner(''), 3500);
    setFeedbackNote('');

    // Notify agency team in chat log
    try {
      const res = await fetch(`/api/portal/${portal.token}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: 'CLIENT',
          senderName: portal.clientName,
          message: `[Approval Update] ${decision} for "${name}"${noteSuffix}`,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, data.message]);
      }
    } catch {}
  };

  const handleClientFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newEntry = {
      id: `client-${Date.now()}`,
      name: file.name,
      category: 'Client Requirement',
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      url: '#',
      uploadedBy: portal.clientName,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
    };

    setSharedFiles((prev) => [newEntry, ...prev]);
    setActionBanner(`Uploaded "${file.name}" to workspace`);
    setTimeout(() => setActionBanner(''), 3000);

    try {
      const res = await fetch(`/api/portal/${portal.token}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: 'CLIENT',
          senderName: portal.clientName,
          message: `[File Shared] Uploaded "${file.name}" (${newEntry.size})`,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, data.message]);
      }
    } catch {}
  };

  const navItems: { id: ModuleId; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'My Projects', icon: FolderKanban },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: messages.length || undefined },
    { id: 'payments', label: 'Payments & Invoices', icon: CreditCard },
    { id: 'contracts', label: 'Contracts & Agreements', icon: FileText },
    { id: 'files', label: 'Files & Sharing', icon: FolderUp },
    {
      id: 'approvals',
      label: 'Approvals & Feedback',
      icon: CheckCircle2,
      badge: deliverables.filter((d) => d.status !== 'Approved').length || undefined,
    },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'history', label: 'Service History & Support', icon: History },
  ];

  const notificationsList = [
    ...messages.slice(-3).reverse().map((m, idx) => ({
      id: `msg-${idx}`,
      title: `Message from ${m.senderName}`,
      desc: m.message,
      time: new Date(m.createdAt).toLocaleDateString(),
      type: 'message',
    })),
    ...deliverables
      .filter((d) => d.status !== 'Approved')
      .map((d, idx) => ({
        id: `app-${idx}`,
        title: `Approval Needed: ${d.name}`,
        desc: 'Review submitted work and approve or request revisions.',
        time: 'Pending Review',
        type: 'approval',
      })),
    ...(pendingAmount > 0
      ? [
          {
            id: 'pay-due',
            title: `Pending Payment: ₹${pendingAmount.toLocaleString('en-IN')}`,
            desc: 'View invoice schedule and payment receipts in Payments & Invoices.',
            time: 'Upcoming',
            type: 'payment',
          },
        ]
      : []),
  ];

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div>
        {/* Brand Header — Matching Admin Portal Font Style */}
        <div className="px-5 pt-6 pb-5 space-y-3">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/images/bgrowth-icon.jpg"
              alt="B Growth Solutions"
              className="w-9 h-9 rounded-xl object-cover shadow-[0_6px_14px_rgba(11,20,32,0.2)] flex-shrink-0"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              Growth Solutions
            </span>
          </Link>
          <div>
            <span className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-white text-[#1853CF] font-sans text-[15px] font-bold tracking-tight shadow-[0_6px_16px_rgba(11,20,32,0.14)]">
              Client Portal
            </span>
          </div>
        </div>

        {/* 9 Modules Navigation — Crisp White Text */}
        <nav className="px-3.5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                style={{ color: active ? '#1853CF' : '#FFFFFF' }}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-full text-[13px] transition-all ${
                  active
                    ? 'bg-white text-[#1853CF] font-semibold shadow-[0_6px_18px_rgba(11,20,32,0.14)]'
                    : 'text-white font-medium hover:bg-white/15'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-[#1853CF]' : 'text-white'}`} />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      active ? 'bg-[#EEF4FF] text-[#1853CF]' : 'bg-white/20 text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Client Support + Account Card + Logout */}
      <div className="p-4 space-y-3">
        <div className="rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-4 text-white space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center flex-shrink-0">
              <Headphones className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-xs font-bold">Client Support</div>
              <p className="text-[11px] text-blue-100/90 leading-snug mt-0.5">
                Need help? Our team is here for you.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveTab('history');
              setMobileMenuOpen(false);
            }}
            className="w-full py-2 rounded-full bg-white text-[#1853CF] text-[11px] font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Contact Us →</span>
          </button>
        </div>

        {/* Logout */}
        <Link
          href="/portal"
          className="rounded-2xl bg-black/15 hover:bg-black/25 border border-white/15 px-3.5 py-2.5 flex items-center justify-center gap-2.5 text-xs font-semibold text-white transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="h-screen overflow-hidden bg-[#F6F9FF] text-[#0B1420] flex">
      {/* Desktop Cobalt Sidebar */}
      <aside className="hidden lg:flex flex-col w-[264px] bg-gradient-to-b from-[#1853CF] via-[#1C55D6] to-[#2B68E8] flex-shrink-0 shadow-xl z-30">
        {sidebarContent}
      </aside>

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header — Clean Title + Right Notifications & Profile */}
        <header className="bg-[#F6F9FF]/95 backdrop-blur-md px-4 sm:px-8 pt-6 pb-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white border border-slate-200 text-slate-700"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-sans text-2xl sm:text-[1.75rem] font-bold text-[#0B1420] tracking-tight">
              {navItems.find((n) => n.id === activeTab)?.label || 'Dashboard'}
            </h1>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              style={{ color: '#0B1420' }}
              className="relative w-11 h-11 rounded-full bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(15,23,42,0.03)] flex items-center justify-center text-[#0B1420] hover:text-[#1853CF] transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5 text-[#0B1420]" strokeWidth={2} />
              {notificationsList.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#1853CF] text-white text-[9px] font-bold flex items-center justify-center">
                  {notificationsList.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              title="Update your profile details"
              className="flex items-center gap-3 pl-2.5 pr-4 py-2 rounded-full bg-white border border-slate-200/80 hover:border-[#1853CF]/40 shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition-all cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1853CF] to-[#3B76EA] text-white flex items-center justify-center text-xs font-bold">
                {firstName.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <div className="text-xs font-semibold text-[#0B1420]">{profileName}</div>
                <div className="text-[10px] text-slate-400 font-medium">{profileCompany}</div>
              </div>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6">
          {actionBanner && (
            <div className="max-w-[1440px] mx-auto px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{actionBanner}</span>
            </div>
          )}

          {/* ==============================================================
              1. DASHBOARD TAB
              ============================================================== */}
          {activeTab === 'dashboard' && (
            <div className="max-w-[1440px] mx-auto space-y-6">
              {/* Welcome Hero Banner (3D Executive + Growth Bars + Tagline) */}
              <div className="relative rounded-3xl bg-gradient-to-r from-[#EEF4FF] via-[#DCEBFF] to-[#CFE2FF] border border-blue-200/70 shadow-[0_12px_32px_rgba(24,83,207,0.08)] overflow-hidden px-6 sm:px-9 py-6 sm:py-0 min-h-[148px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative z-10 space-y-1.5 py-2">
                  <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-[#0B1420] tracking-tight">
                    Welcome back, {portal.company}!
                  </h2>
                  <p className="text-xs text-slate-500">
                    Here&apos;s your project overview and latest updates.
                  </p>
                </div>

                <div className="relative z-10 flex items-center gap-6 sm:ml-auto">
                  <img
                    src="/images/portal-banner-exec.jpg"
                    alt="B-Growth Strategist"
                    className="hidden sm:block h-36 w-52 object-cover object-top flex-shrink-0"
                    style={{
                      maskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 85%, transparent 100%)',
                      WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 85%, transparent 100%)',
                    }}
                  />
                  <div className="text-right hidden md:block pr-2">
                    <div className="text-base font-bold italic text-[#1853CF] leading-snug">
                      We Decode.
                      <br />
                      We Strategize.
                      <br />
                      We Grow.
                    </div>
                  </div>
                </div>
              </div>

              {/* Top 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.03)] p-5 flex items-center gap-4">
                  <AdminIllustration name="projects" className="w-12 h-12" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">Project Progress</div>
                    <div className="text-2xl font-bold text-[#0B1420]">{portal.progress}%</div>
                    <div className="text-[11px] text-[#1853CF] font-semibold">{portal.status}</div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.03)] p-5 flex items-center gap-4">
                  <AdminIllustration name="revenue" className="w-12 h-12" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">Total Investment</div>
                    <div className="text-2xl font-bold text-[#0B1420]">
                      ₹{totalInvoiced.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[11px] text-emerald-600 font-semibold">
                      ₹{paidAmount.toLocaleString('en-IN')} paid
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.03)] p-5 flex items-center gap-4">
                  <AdminIllustration name="deals" className="w-12 h-12" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">Pending Dues</div>
                    <div className="text-2xl font-bold text-[#0B1420]">
                      ₹{pendingAmount.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[11px] text-slate-400">{invoices.length} invoice(s)</div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.03)] p-5 flex items-center gap-4">
                  <AdminIllustration name="portal" className="w-12 h-12" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">Contracts &amp; Approvals</div>
                    <div className="text-2xl font-bold text-[#0B1420]">
                      {contract ? contract.status : 'Active'}
                    </div>
                    <div className="text-[11px] text-[#1853CF] font-semibold">
                      {deliverables.length} deliverables
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle Grid: Projects + Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Active Project & Milestones */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-semibold text-[#0B1420]">Active Project &amp; Milestones</h2>
                      <p className="text-xs text-slate-500">{portal.projectName}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('projects')}
                      className="px-4 py-2 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-semibold transition-colors"
                    >
                      View Details →
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100/80 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0B1420]">{portal.projectName}</span>
                      <span className="font-bold text-[#1853CF]">{portal.progress}% Complete</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-blue-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1853CF] to-[#3B76EA]"
                        style={{ width: `${portal.progress}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 pt-1">
                      <span>Lead: {portal.agencyContactName || 'Adharsh Katari'}</span>
                      <span>Target Delivery: {portal.deliveryDate || 'On Schedule'}</span>
                    </div>
                  </div>

                  {/* Horizontal Project Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {initialMilestones.slice(0, 4).map((m, idx) => (
                      <div
                        key={m.id || idx}
                        className="p-3.5 rounded-2xl bg-[#F8FAFF] border border-blue-100/80 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                              m.status === 'Completed'
                                ? 'bg-emerald-50 text-emerald-700'
                                : m.status === 'In Progress'
                                ? 'bg-[#EEF4FF] text-[#1853CF]'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {m.status}
                          </span>
                          <span className="text-[10px] text-slate-400">{m.date}</span>
                        </div>
                        <div className="text-xs font-semibold text-[#0B1420]">{m.title}</div>
                        <div className="text-[11px] text-slate-500 line-clamp-2">{m.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Recent Activity + Quick Actions */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-[#0B1420]">Recent Activity</h3>
                      <button
                        type="button"
                        onClick={() => setActiveTab('notifications')}
                        className="text-xs font-semibold text-[#1853CF] hover:underline"
                      >
                        View All →
                      </button>
                    </div>
                    <div className="space-y-3">
                      {notificationsList.length === 0 ? (
                        <p className="text-xs text-slate-400 py-4 text-center">All caught up!</p>
                      ) : (
                        notificationsList.slice(0, 4).map((n) => (
                          <div key={n.id} className="p-3 rounded-2xl bg-[#F8FAFF] border border-blue-100/60">
                            <div className="text-xs font-semibold text-[#0B1420] truncate">{n.title}</div>
                            <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{n.desc}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6 space-y-4">
                    <h3 className="text-base font-semibold text-[#0B1420]">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { label: 'View Invoices', tab: 'payments' as ModuleId },
                        { label: 'Upload Files', tab: 'files' as ModuleId },
                        { label: 'Send Message', tab: 'messages' as ModuleId },
                        { label: 'Approve Work', tab: 'approvals' as ModuleId },
                      ].map((q) => (
                        <button
                          key={q.label}
                          type="button"
                          onClick={() => setActiveTab(q.tab)}
                          className="p-3 rounded-2xl bg-[#F8FAFF] hover:bg-[#EEF4FF] border border-blue-100/80 text-xs font-semibold text-[#1853CF] transition-colors text-left flex items-center justify-between"
                        >
                          <span>{q.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Account Overview Progress Ring + Need Assistance Card */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    {/* Circular Progress Ring */}
                    <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" stroke="#E2E8F0" strokeWidth="10" fill="none" />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="#10B981"
                          strokeWidth="10"
                          strokeLinecap="round"
                          fill="none"
                          strokeDasharray={`${2 * Math.PI * 40}`}
                          strokeDashoffset={`${2 * Math.PI * 40 * (1 - (portal.progress || 0) / 100)}`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-xl font-bold text-[#0B1420]">{portal.progress}%</span>
                        <span className="text-[9px] font-semibold text-slate-400">Progress</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-base font-semibold text-[#0B1420]">Your Account Overview</h3>
                      <div className="flex flex-wrap gap-4 text-xs">
                        <span className="flex items-center gap-1.5 text-slate-600">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          Completed Milestones: <strong>{initialMilestones.filter((m) => m.status === 'Completed').length}</strong>
                        </span>
                        <span className="flex items-center gap-1.5 text-slate-600">
                          <span className="w-2 h-2 rounded-full bg-amber-500" />
                          Remaining: <strong>{initialMilestones.filter((m) => m.status !== 'Completed').length}</strong>
                        </span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Your account is in good standing!</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="text-xs font-semibold text-[#1853CF] hover:underline self-start sm:self-center whitespace-nowrap"
                  >
                    View Details →
                  </button>
                </div>

                <div className="lg:col-span-1 rounded-3xl bg-gradient-to-br from-[#1853CF] to-[#2B68E8] p-6 text-white flex flex-col justify-between gap-4 shadow-[0_12px_30px_rgba(24,83,207,0.24)]">
                  <div>
                    <h3 className="text-lg font-bold">Need Assistance?</h3>
                    <p className="text-xs text-blue-100 mt-1">Our team is just a message away.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('messages')}
                    className="w-fit px-5 py-2.5 rounded-full bg-white text-[#1853CF] text-xs font-bold hover:bg-blue-50 transition-colors"
                  >
                    Chat with Us →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              2. MY PROJECTS TAB
              ============================================================== */}
          {activeTab === 'projects' && (
            <div className="max-w-[1440px] mx-auto space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-[#EEF4FF] text-[#1853CF] text-[10px] font-bold uppercase tracking-wider">
                      {portal.serviceType}
                    </span>
                    <h2 className="text-2xl font-bold text-[#0B1420] mt-2">{portal.projectName}</h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Assigned Lead: {portal.agencyContactName || 'Adharsh Katari'} ({portal.agencyContactRole || 'Founder & Principal'})
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {portal.stagingUrl && (
                      <a
                        href={portal.stagingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1853CF] text-white text-xs font-semibold"
                      >
                        <span>Live Staging</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {portal.figmaUrl && (
                      <a
                        href={portal.figmaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8FAFF] border border-blue-200 text-[#1853CF] text-xs font-semibold"
                      >
                        <span>Figma Prototype</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Progress & Deadlines */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100">
                    <div className="text-[11px] text-slate-500 font-medium">Completion</div>
                    <div className="text-2xl font-bold text-[#1853CF]">{portal.progress}%</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100">
                    <div className="text-[11px] text-slate-500 font-medium">Kickoff Date</div>
                    <div className="text-base font-semibold text-[#0B1420] mt-1">{portal.startDate || 'Active Sprint'}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100">
                    <div className="text-[11px] text-slate-500 font-medium">Target Delivery</div>
                    <div className="text-base font-semibold text-[#0B1420] mt-1">{portal.deliveryDate || 'TBD'}</div>
                  </div>
                </div>

                {/* Full Milestones Roadmap */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Milestones &amp; Sprint Roadmap</h3>
                  <div className="space-y-3">
                    {initialMilestones.map((m, idx) => (
                      <div key={m.id || idx} className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100/90 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-9 h-9 rounded-xl bg-white text-[#1853CF] font-bold text-xs flex items-center justify-center border border-blue-100">
                            {String(idx + 1).padStart(2, '0')}
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-[#0B1420]">{m.title}</div>
                            <div className="text-xs text-slate-500">{m.desc}</div>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="px-3 py-1 rounded-full bg-white border border-blue-200 text-[10px] font-bold text-[#1853CF]">
                            {m.status}
                          </span>
                          <div className="text-[10px] text-slate-400 mt-1">{m.date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              3. COMMUNICATION / MESSAGES TAB
              ============================================================== */}
          {activeTab === 'messages' && (
            <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden flex flex-col h-[calc(100vh-11rem)]">
              <div className="px-6 py-4 bg-[#F8FAFF] border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-[#0B1420]">Direct Team Communication</h2>
                  <p className="text-xs text-slate-500">Project-specific chat with B-Growth Solutions</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                  Team Active
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.length === 0 ? (
                  <div className="text-center py-16 text-xs text-slate-400">
                    No messages yet. Start a conversation with your B-Growth sprint team below!
                  </div>
                ) : (
                  messages.map((m, idx) => {
                    const isClient = m.sender === 'CLIENT';
                    return (
                      <div key={m.id || idx} className={`flex flex-col ${isClient ? 'items-end' : 'items-start'}`}>
                        <span className="text-[10px] font-semibold text-slate-400 mb-1 px-1">
                          {m.senderName}
                        </span>
                        <div
                          className={`max-w-md px-4 py-3 rounded-2xl text-xs leading-relaxed ${
                            isClient
                              ? 'bg-[#1853CF] text-white rounded-br-sm'
                              : 'bg-[#F4F8FF] text-[#0B1420] border border-blue-100 rounded-bl-sm'
                          }`}
                        >
                          {m.message}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form onSubmit={(e) => handleSendMessage(e)} className="p-4 border-t border-slate-100 bg-[#F8FAFF] flex items-center gap-3">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Write a message, question, or update for your team..."
                  className="flex-1 px-4 py-3 rounded-full bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#1853CF]"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="px-5 py-3 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          )}

          {/* ==============================================================
              4. PAYMENTS & INVOICES TAB
              ============================================================== */}
          {activeTab === 'payments' && (
            <div className="max-w-[1440px] mx-auto space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-3xl border border-slate-200/80 p-5">
                  <div className="text-xs text-slate-500">Total Billed</div>
                  <div className="text-2xl font-bold text-[#0B1420] mt-1">₹{totalInvoiced.toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-white rounded-3xl border border-slate-200/80 p-5">
                  <div className="text-xs text-slate-500">Total Paid</div>
                  <div className="text-2xl font-bold text-emerald-600 mt-1">₹{paidAmount.toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-white rounded-3xl border border-slate-200/80 p-5">
                  <div className="text-xs text-slate-500">Pending Dues</div>
                  <div className="text-2xl font-bold text-[#1853CF] mt-1">₹{pendingAmount.toLocaleString('en-IN')}</div>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
                <div className="px-6 py-4 bg-[#F8FAFF] border-b border-slate-100 font-semibold text-sm text-[#0B1420]">
                  Invoices, Receipts &amp; Payment Schedule
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-500 uppercase text-[10px] font-bold">
                        <th className="py-3.5 px-6">Invoice #</th>
                        <th className="py-3.5 px-6">Date</th>
                        <th className="py-3.5 px-6">Due Date</th>
                        <th className="py-3.5 px-6">Amount</th>
                        <th className="py-3.5 px-6">Status</th>
                        <th className="py-3.5 px-6 text-right">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {invoices.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-10 text-center text-slate-400">
                            No invoices issued yet for this workspace.
                          </td>
                        </tr>
                      ) : (
                        invoices.map((inv) => (
                          <tr key={inv.id} className="hover:bg-[#F8FAFF]">
                            <td className="py-4 px-6 font-semibold text-[#0B1420]">{inv.invoiceNumber}</td>
                            <td className="py-4 px-6 text-slate-500">{inv.date}</td>
                            <td className="py-4 px-6 text-slate-500">{inv.dueDate}</td>
                            <td className="py-4 px-6 font-bold text-[#1853CF]">₹{Number(inv.total).toLocaleString('en-IN')}</td>
                            <td className="py-4 px-6">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                                  inv.status === 'PAID'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-amber-50 text-amber-700'
                                }`}
                              >
                                {inv.status}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-right">
                              <Link
                                href={`/invoice/${inv.id}`}
                                target="_blank"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1853CF] hover:underline"
                              >
                                <span>Open Invoice</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </Link>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              5. CONTRACTS & AGREEMENTS TAB
              ============================================================== */}
          {activeTab === 'contracts' && (
            <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3.5">
                  <AdminIllustration name="content" className="w-11 h-11" />
                  <div>
                    <h2 className="text-lg font-semibold text-[#0B1420]">Contracts &amp; Service Agreements</h2>
                    <p className="text-xs text-slate-500">Signed agreements, scope proposals, and terms</p>
                  </div>
                </div>
              </div>

              {contract ? (
                <div className="p-5 rounded-2xl bg-[#F8FAFF] border border-blue-100 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-[#1853CF]">{contract.contractNumber}</div>
                      <h3 className="text-base font-bold text-[#0B1420]">{contract.title}</h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                      {contract.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{contract.serviceScope}</p>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-blue-100">
                    <span className="text-xs font-semibold text-[#0B1420]">
                      Agreement Value: ₹{Number(contract.totalValue || 0).toLocaleString('en-IN')}
                    </span>
                    <Link
                      href={`/contract/${contract.id}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#1853CF] text-white text-xs font-semibold"
                    >
                      <FileCheck className="w-3.5 h-3.5" />
                      <span>View &amp; Sign Contract</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-2xl bg-[#F8FAFF] border border-blue-100 text-center space-y-2">
                  <FileText className="w-8 h-8 text-[#1853CF] mx-auto opacity-60" />
                  <div className="text-sm font-semibold text-[#0B1420]">Standard Master Service Agreement Active</div>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Your engagement is protected under B-Growth Solutions NDA, full IP ownership upon settlement, and 60-day post-launch warranty.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ==============================================================
              6. FILE SHARING TAB
              ============================================================== */}
          {activeTab === 'files' && (
            <div className="max-w-[1440px] mx-auto space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-[#0B1420]">Files, Requirements &amp; Deliverables</h2>
                    <p className="text-xs text-slate-500">Upload brand guidelines or reference files and download project deliverables</p>
                  </div>
                  <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-semibold cursor-pointer shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all w-fit">
                    <Upload className="w-4 h-4" />
                    <span>Upload Requirement File</span>
                    <input type="file" className="hidden" onChange={handleClientFileUpload} />
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sharedFiles.map((f) => (
                    <div key={f.id} className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100/90 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0B1420] truncate">{f.name}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {f.category} · {f.uploadedBy}
                        </div>
                      </div>
                      <a
                        href={f.url}
                        target={f.url.startsWith('http') ? '_blank' : undefined}
                        className="p-2 rounded-xl bg-white border border-blue-100 text-[#1853CF] hover:bg-[#1853CF] hover:text-white transition-colors flex-shrink-0"
                        title="Download / Open"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              7. APPROVALS & FEEDBACK TAB
              ============================================================== */}
          {activeTab === 'approvals' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="text-lg font-semibold text-[#0B1420]">Deliverable Approvals &amp; Feedback</h2>
                  <p className="text-xs text-slate-500">Review submitted work, approve milestones, or request revisions</p>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Optional Revision / Feedback Note
                  </label>
                  <input
                    type="text"
                    value={feedbackNote}
                    onChange={(e) => setFeedbackNote(e.target.value)}
                    placeholder="Add feedback before clicking Approve or Request Revision..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#F8FAFF] border border-slate-200/80 text-xs focus:bg-white focus:outline-none focus:border-[#1853CF]"
                  />
                </div>

                <div className="space-y-3">
                  {deliverables.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-400 bg-[#F8FAFF] rounded-2xl">
                      No deliverables queued for approval yet.
                    </div>
                  ) : (
                    deliverables.map((d, idx) => (
                      <div
                        key={d.id || idx}
                        className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-[#0B1420]">{d.name}</span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                                d.status === 'Approved'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : d.status === 'Revision Requested'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-[#EEF4FF] text-[#1853CF]'
                              }`}
                            >
                              {d.status}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{d.type}</div>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() => handleApprovalAction(d.id || String(idx), d.name, 'Approved')}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApprovalAction(d.id || String(idx), d.name, 'Revision Requested')}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-amber-400 text-slate-700 text-xs font-semibold transition-colors"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Request Revision</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              8. NOTIFICATIONS TAB
              ============================================================== */}
          {activeTab === 'notifications' && (
            <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-[#0B1420]">Project Notifications</h2>
                <span className="text-xs text-slate-400">{notificationsList.length} updates</span>
              </div>
              <div className="space-y-3">
                {notificationsList.length === 0 ? (
                  <p className="text-xs text-slate-400 py-8 text-center">No new notifications.</p>
                ) : (
                  notificationsList.map((n) => (
                    <div key={n.id} className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100 flex items-start justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold text-[#0B1420]">{n.title}</div>
                        <div className="text-xs text-slate-500 mt-1">{n.desc}</div>
                      </div>
                      <span className="text-[10px] font-semibold text-[#1853CF] whitespace-nowrap">{n.time}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ==============================================================
              9. SERVICE HISTORY & SUPPORT TAB
              ============================================================== */}
          {activeTab === 'history' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6 sm:p-8 space-y-4">
                <h2 className="text-lg font-semibold text-[#0B1420]">Service History &amp; Engagement</h2>
                <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-blue-100 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-[#0B1420]">{portal.projectName}</div>
                    <div className="text-xs text-slate-500">{portal.serviceType} · Started {portal.startDate || 'Active'}</div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#EEF4FF] text-[#1853CF] text-xs font-semibold">
                    {portal.status}
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#1853CF] to-[#2B68E8] rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-lg">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-100">
                    <Sparkles className="w-4 h-4" /> Direct Founder Support
                  </div>
                  <h3 className="text-xl font-bold">{portal.agencyContactName || 'Adharsh Katari'}</h3>
                  <p className="text-xs text-blue-100">
                    {portal.agencyContactPhone || '+91 63091 89339'} · {portal.agencyContactEmail || 'bgrowthsolutions8@gmail.com'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`https://wa.me/${(portal.agencyContactPhone || '916309189339').replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-full bg-white text-[#1853CF] text-xs font-bold hover:bg-blue-50 transition-colors"
                  >
                    WhatsApp Support →
                  </a>
                  <Link
                    href="/services"
                    className="px-5 py-2.5 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold hover:bg-white/25 transition-colors"
                  >
                    Explore More Services
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              10. PROFILE / ACCOUNT DETAILS TAB
              ============================================================== */}
          {activeTab === 'profile' && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-[0_10px_30px_rgba(15,23,42,0.04)] space-y-6">
                <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1853CF] to-[#3B76EA] text-white flex items-center justify-center text-xl font-bold shadow-md">
                    {firstName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#0B1420]">My Account Details</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Update your name, company, and contact email for this project portal
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F3F5F9] border border-transparent text-sm font-medium text-[#0B1420] focus:outline-none focus:border-[#1853CF]/40 focus:bg-white focus:ring-4 focus:ring-[#1853CF]/10 transition-all"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Company / Brand Name
                    </label>
                    <input
                      type="text"
                      value={profileCompany}
                      onChange={(e) => setProfileCompany(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F3F5F9] border border-transparent text-sm font-medium text-[#0B1420] focus:outline-none focus:border-[#1853CF]/40 focus:bg-white focus:ring-4 focus:ring-[#1853CF]/10 transition-all"
                      placeholder="Company or brand"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F3F5F9] border border-transparent text-sm font-medium text-[#0B1420] focus:outline-none focus:border-[#1853CF]/40 focus:bg-white focus:ring-4 focus:ring-[#1853CF]/10 transition-all"
                      placeholder="you@company.com"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab('dashboard')}
                      className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B1420] transition-colors"
                    >
                      Back to Dashboard
                    </button>
                    <button
                      type="submit"
                      disabled={savingProfile}
                      className="px-6 py-2.5 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-colors disabled:opacity-60"
                    >
                      {savingProfile ? 'Saving...' : 'Save Details'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-72 bg-gradient-to-b from-[#1853CF] via-[#1C55D6] to-[#2B68E8] h-full z-10 overflow-y-auto">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/15 text-white"
            >
              <X className="w-5 h-5" />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}
    </div>
  );
}
