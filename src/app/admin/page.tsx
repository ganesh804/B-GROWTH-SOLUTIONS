import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import {
  ArrowRight,
  Plus,
  FileEdit,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import AdminIllustration, { IllustrationName } from '@/components/admin/AdminIllustration';
import { formatDate } from '@/lib/utils';
import AdminDashboardCharts from '@/components/admin/AdminDashboardCharts';
import InquiryStatusSelect from '@/components/admin/InquiryStatusSelect';

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const [
    portfolioCount,
    inquiriesCount,
    newInquiriesCount,
    activePortalsCount,
    dealsCount,
    openTasksCount,
    recentInquiries,
    recentPortals,
    portfolioItems,
    paidInvoices,
  ] = await Promise.all([
    prisma.portfolioItem.count(),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: 'New' } }),
    prisma.clientPortal.count({ where: { isActive: true } }),
    prisma.deal.count(),
    prisma.task.count({ where: { status: { not: 'Done' } } }),
    prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.clientPortal.findMany({
      orderBy: { createdAt: 'desc' },
      take: 4,
    }),
    prisma.portfolioItem.findMany({
      select: { type: true, createdAt: true },
    }),
    prisma.invoice.aggregate({
      _sum: { total: true },
      where: { status: 'PAID' },
    }),
  ]);

  const paidInvoicesList = await prisma.invoice.findMany({
    where: { status: 'PAID' },
    select: { total: true, createdAt: true },
  });

  const now = new Date();
  const monthlySeries = Array.from({ length: 12 }).map((_, idx) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (11 - idx), 1);
    const monthLabel = d.toLocaleString('en-US', { month: 'short' });
    const monthProjects = portfolioItems.filter((p) => {
      const pd = new Date(p.createdAt);
      return pd.getFullYear() === d.getFullYear() && pd.getMonth() === d.getMonth();
    }).length;
    const monthRevenue = paidInvoicesList
      .filter((inv) => {
        const id = new Date(inv.createdAt);
        return id.getFullYear() === d.getFullYear() && id.getMonth() === d.getMonth();
      })
      .reduce((sum, inv) => sum + (inv.total || 0), 0);
    return {
      month: monthLabel,
      projects: monthProjects,
      revenue: Number((monthRevenue / 100000).toFixed(2)),
    };
  });

  const worksByType = {
    Websites: portfolioItems.filter((p) => p.type === 'Website').length,
    Posters: portfolioItems.filter((p) => p.type === 'Poster Design').length,
    Videos: portfolioItems.filter((p) => p.type === 'Edited Video').length,
  };

  const totalRevenue = paidInvoices._sum.total || 0;

  const kpis: {
    label: string;
    value: string;
    trend: string;
    sub: string;
    href: string;
    illustration: IllustrationName;
  }[] = [
    {
      label: 'Paid Revenue',
      value: `₹${totalRevenue.toLocaleString('en-IN')}`,
      trend: `${paidInvoicesList.length} paid`,
      sub: 'Manage invoices & billing',
      href: '/admin/invoices',
      illustration: 'revenue',
    },
    {
      label: 'Website Projects',
      value: String(portfolioCount),
      trend: `${portfolioCount} live`,
      sub: 'Edit projects & media',
      href: '/admin/portfolio',
      illustration: 'projects',
    },
    {
      label: 'Active Leads & CRM',
      value: String(inquiriesCount + dealsCount),
      trend: `${newInquiriesCount} new`,
      sub: 'Open leads & deals pipeline',
      href: '/admin/deals',
      illustration: 'clients',
    },
    {
      label: 'Open Operations Tasks',
      value: String(openTasksCount),
      trend: `${activePortalsCount} ${activePortalsCount === 1 ? 'portal' : 'portals'}`,
      sub: 'View team task board',
      href: '/admin/tasks',
      illustration: 'tasks',
    },
  ];

  const quickActions: {
    title: string;
    desc: string;
    href: string;
    illustration: IllustrationName;
  }[] = [
    { title: 'New Project', desc: 'Add portfolio work', href: '/admin/portfolio/new', illustration: 'projects' },
    { title: 'Upload Media', desc: 'Manage site images', href: '/admin/media', illustration: 'media' },
    { title: 'Edit Names & Copy', desc: 'Pages & team text', href: '/admin/pages', illustration: 'content' },
    { title: 'Client Portal', desc: 'Temporary status link', href: '/admin/portals', illustration: 'portal' },
    { title: 'Add CRM Deal', desc: 'Track sales pipeline', href: '/admin/deals', illustration: 'deals' },
    { title: 'Log Timesheet', desc: 'Team hours & ops', href: '/admin/timesheets', illustration: 'timesheet' },
  ];

  return (
    <div className="space-y-7 max-w-[1440px] mx-auto">
      {/* Welcome Banner (Salesly-inspired with Cobalt Accent) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-400 flex items-center gap-1.5 mb-1">
            <Calendar className="w-3.5 h-3.5 text-[#1853CF]" />
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0B1420] tracking-tight">
            Welcome back, Admin
          </h1>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Link
            href="/admin/pages"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200/80 hover:border-[#1853CF]/40 text-xs font-semibold text-[#0B1420] shadow-xs transition-all"
          >
            <FileEdit className="w-3.5 h-3.5 text-[#1853CF]" />
            <span>Edit Website Content</span>
          </Link>
          <Link
            href="/admin/portals"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#1853CF] to-[#2563EB] hover:from-[#1447B3] hover:to-[#1D4ED8] text-white text-xs font-semibold shadow-[0_8px_20px_rgba(24,83,207,0.28)] transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Client Portal</span>
          </Link>
        </div>
      </div>

      {/* 4 KPI Cards (Salesly Style in Cobalt/Sky Palette) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.03)] p-5 flex flex-col justify-between hover:border-[#1853CF]/35 transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <AdminIllustration name={kpi.illustration} className="w-12 h-12" />
                  <div>
                    <div className="text-xs font-medium text-slate-500">{kpi.label}</div>
                    <div className="text-2xl font-bold text-[#0B1420] tracking-tight mt-0.5">
                      {kpi.value}
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-semibold">
                  {kpi.trend}
                </span>
              </div>

              <Link
                href={kpi.href}
                className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500 hover:text-[#1853CF] transition-colors group"
              >
                <span>{kpi.sub}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
        ))}
      </div>

      {/* Analytics Row */}
      <AdminDashboardCharts
        worksByType={worksByType}
        totalInquiries={inquiriesCount}
        newInquiries={newInquiriesCount}
        activePortals={activePortalsCount}
        dealsCount={dealsCount}
        monthlySeries={monthlySeries}
      />

      {/* Quick Actions + Temporary Client Portal Access */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions 6-Tile Grid */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-semibold text-[#0B1420] tracking-tight">Quick Actions</h3>
              <p className="text-xs text-slate-500">One-click access to website CMS, CRM, and operations</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {quickActions.map((action) => (
                <Link
                  key={action.title}
                  href={action.href}
                  className="p-4 rounded-2xl bg-[#F8FAFF] hover:bg-[#EEF4FF] border border-blue-100/80 hover:border-[#1853CF]/35 transition-all group"
                >
                  <AdminIllustration name={action.illustration} className="w-11 h-11 mb-3 group-hover:scale-105 transition-transform" />
                  <div className="text-xs font-semibold text-[#0B1420]">{action.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{action.desc}</div>
                </Link>
            ))}
          </div>
        </div>

        {/* Temporary Client Portal Card */}
        <div className="lg:col-span-1 rounded-3xl bg-gradient-to-b from-[#E5EEFF] via-[#F4F8FF] to-white border border-blue-200/80 shadow-[0_12px_32px_rgba(24,83,207,0.08)] p-6 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1853CF]">
                <ShieldCheck className="w-4 h-4" /> Temporary Client Portals
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white text-[10px] font-bold text-[#1853CF] border border-blue-200/70">
                {activePortalsCount} Active
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Generate time-limited, read-only project status portals with live milestones and deliverable previews.
            </p>
          </div>

          <div className="space-y-2">
            {recentPortals.length === 0 ? (
              <div className="p-4 rounded-2xl bg-white/80 text-xs text-slate-500 text-center">
                No client portals created yet.
              </div>
            ) : (
              recentPortals.map((portal) => (
                <Link
                  key={portal.id}
                  href={`/portal/${portal.token}`}
                  target="_blank"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white border border-blue-100 hover:border-[#1853CF]/40 transition-all"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#0B1420] truncate">{portal.projectName}</div>
                    <div className="text-[10px] text-slate-400 truncate">{portal.company} · {portal.progress}%</div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EEF4FF] text-[#1853CF]">
                    {portal.status}
                  </span>
                </Link>
              ))
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin/portals"
              className="flex-1 py-2.5 rounded-full bg-[#1853CF] hover:bg-[#1447B3] text-white text-xs font-semibold text-center transition-colors"
            >
              Manage Portals →
            </Link>
            <Link
              href="/admin/portals/logs"
              className="px-4 py-2.5 rounded-full bg-white border border-blue-200/80 text-xs font-semibold text-[#1853CF] hover:bg-blue-50 transition-colors"
            >
              Logs
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Inquiries Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#0B1420] tracking-tight">Recent Client Inquiries</h3>
            <p className="text-xs text-slate-500 mt-0.5">Latest leads from Contact &amp; Quote forms</p>
          </div>
          <Link href="/admin/inquiries" className="text-xs font-semibold text-[#1853CF] hover:underline flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-[#F8FAFF] text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-6">Client</th>
                <th className="py-3.5 px-6">Service</th>
                <th className="py-3.5 px-6">Budget</th>
                <th className="py-3.5 px-6">Date</th>
                <th className="py-3.5 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {recentInquiries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-slate-400">
                    No inquiries received yet.
                  </td>
                </tr>
              ) : (
                recentInquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-[#F8FAFF] transition-colors">
                    <td className="py-3.5 px-6">
                      <div className="font-semibold text-[#0B1420]">{inq.name}</div>
                      <div className="text-[11px] text-slate-400">{inq.email}</div>
                    </td>
                    <td className="py-3.5 px-6 text-slate-700 font-medium">
                      {inq.serviceInterest || 'General Inquiry'}
                    </td>
                    <td className="py-3.5 px-6 text-slate-600">{inq.budget || 'Flexible'}</td>
                    <td className="py-3.5 px-6 text-slate-400">{formatDate(inq.createdAt)}</td>
                    <td className="py-3.5 px-6">
                      <InquiryStatusSelect inquiryId={inq.id} currentStatus={inq.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
