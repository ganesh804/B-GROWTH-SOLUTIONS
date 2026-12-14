import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import prisma from '@/lib/prisma';
import { Plus, Edit3, Eye } from 'lucide-react';
import AdminPortfolioDeleteButton from '@/components/admin/AdminPortfolioDeleteButton';
import AdminIllustration, { IllustrationName } from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminPortfolioPage() {
  const items = await prisma.portfolioItem.findMany({
    orderBy: { order: 'asc' },
  });

  const websiteCount = items.filter((i) => i.type === 'Website').length;
  const posterCount = items.filter((i) => i.type === 'Poster Design').length;
  const videoCount = items.filter((i) => i.type === 'Edited Video').length;

  const stats: { label: string; value: number; illustration: IllustrationName }[] = [
    { label: 'Total Projects', value: items.length, illustration: 'projects' },
    { label: 'Websites', value: websiteCount, illustration: 'websites' },
    { label: 'Poster Designs', value: posterCount, illustration: 'design' },
    { label: 'Edited Videos', value: videoCount, illustration: 'video' },
  ];

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">
            Portfolio Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage showcase projects, images, client names, and case studies across your website.
          </p>
        </div>

        <Link
          href="/admin/portfolio/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#2B68E8] hover:from-[#1447B3] hover:to-[#1E56D0] text-white text-xs font-semibold rounded-full shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </Link>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.03)] p-5 flex items-center gap-4"
            >
              <AdminIllustration name={stat.illustration} className="w-12 h-12" />
              <div>
                <div className="text-xs font-medium text-slate-500">{stat.label}</div>
                <div className="text-2xl font-bold text-[#0B1420] tracking-tight">{stat.value}</div>
              </div>
            </div>
        ))}
      </div>

      {/* Projects Table Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F8FAFF] border-b border-slate-100 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
                <th className="py-4 px-6">Project</th>
                <th className="py-4 px-6">Type</th>
                <th className="py-4 px-6">Client</th>
                <th className="py-4 px-6">Featured</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No portfolio projects added yet. Click &ldquo;Add New Project&rdquo; to create one.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F8FAFF] transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3.5">
                        <div className="relative w-14 h-10 rounded-xl overflow-hidden bg-slate-100 border border-slate-200/70 flex-shrink-0">
                          <Image src={item.thumbnail} alt={item.title} fill className="object-cover" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-[#0B1420] truncate">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate">
                            /{item.slug}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6">
                      <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-[#EEF4FF] text-[#1853CF]">
                        {item.type}
                      </span>
                    </td>

                    <td className="py-4 px-6 font-medium text-slate-700">
                      {item.clientName}
                    </td>

                    <td className="py-4 px-6">
                      {item.isFeatured ? (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/70">
                          ★ Featured
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400">—</span>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wide ${
                          item.status === 'published'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="py-4 px-6 text-right space-x-1.5 whitespace-nowrap">
                      <Link
                        href={`/portfolio/${item.slug}`}
                        target="_blank"
                        className="p-2 rounded-xl text-slate-400 hover:text-[#0B1420] hover:bg-slate-100 inline-flex items-center justify-center transition-colors"
                        title="View Live"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>

                      <Link
                        href={`/admin/portfolio/${item.id}`}
                        className="p-2 rounded-xl text-[#1853CF] hover:bg-[#EEF4FF] inline-flex items-center justify-center transition-colors"
                        title="Edit Project"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>

                      <AdminPortfolioDeleteButton itemId={item.id} itemTitle={item.title} />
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
