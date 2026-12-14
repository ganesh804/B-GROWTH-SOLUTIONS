import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import prisma from '@/lib/prisma';
import { Plus, Edit3, Eye } from 'lucide-react';
import AdminServiceDeleteButton from '@/components/admin/AdminServiceDeleteButton';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: { order: 'asc' },
  });

  const publishedCount = services.filter((s) => s.status === 'published').length;
  const featuredCount = services.filter((s) => s.isFeatured).length;

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <AdminIllustration name="websites" className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">
              Services Manager
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {services.length} services · {publishedCount} published · {featuredCount} featured
            </p>
          </div>
        </div>

        <Link
          href="/admin/services/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#2B68E8] hover:from-[#1447B3] hover:to-[#1E56D0] text-white text-xs font-semibold rounded-full shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </Link>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F8FAFF] border-b border-slate-100 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
                <th className="py-4 px-6">Service</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Starting Rate</th>
                <th className="py-4 px-6">Featured</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-[#F8FAFF] transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <div className="relative w-12 h-10 rounded-xl overflow-hidden bg-slate-100 border border-slate-200/70 flex-shrink-0">
                        <Image src={service.coverImage} alt={service.title} fill className="object-cover" />
                      </div>
                      <div>
                        <div className="font-semibold text-[#0B1420]">{service.title}</div>
                        <div className="text-[11px] text-slate-400">/{service.slug}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-6">
                    <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-[#EEF4FF] text-[#1853CF]">
                      {service.category}
                    </span>
                  </td>

                  <td className="py-4 px-6 font-bold text-[#1853CF]">
                    ₹{service.startingPrice.toLocaleString('en-IN')}
                  </td>

                  <td className="py-4 px-6">
                    {service.isFeatured ? (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/70">
                        ★ Featured
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">—</span>
                    )}
                  </td>

                  <td className="py-4 px-6">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase ${
                        service.status === 'published'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {service.status}
                    </span>
                  </td>

                  <td className="py-4 px-6 text-right space-x-1.5 whitespace-nowrap">
                    <Link
                      href={`/services/${service.slug}`}
                      target="_blank"
                      className="p-2 rounded-xl text-slate-400 hover:text-[#0B1420] hover:bg-slate-100 inline-flex"
                      title="View Live"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <Link
                      href={`/admin/services/${service.id}`}
                      className="p-2 rounded-xl text-[#1853CF] hover:bg-[#EEF4FF] inline-flex"
                      title="Edit Service"
                    >
                      <Edit3 className="w-4 h-4" />
                    </Link>
                    <AdminServiceDeleteButton serviceId={service.id} serviceTitle={service.title} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
