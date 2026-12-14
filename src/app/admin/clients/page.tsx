import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import prisma from '@/lib/prisma';
import { Plus, Building2, Edit3, ExternalLink } from 'lucide-react';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminClientsPage() {
  const clients = await prisma.clientLogo.findMany({ orderBy: { order: 'asc' } });

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <AdminIllustration name="clients" className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">Clients &amp; Logos</h1>
            <p className="text-xs text-slate-500 mt-0.5">{clients.length} client brand partners</p>
          </div>
        </div>
        <Link
          href="/admin/clients/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#2B68E8] hover:from-[#1447B3] hover:to-[#1E56D0] text-white text-xs font-semibold rounded-full shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add Client</span>
        </Link>
      </div>

      {clients.length === 0 ? (
        <div className="text-center py-24 bg-white border border-slate-200/80 rounded-3xl shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
          <Building2 className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <p className="text-slate-500 text-xs font-semibold">No client logos yet. Add your first client.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {clients.map((client) => (
            <div
              key={client.id}
              className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.03)] hover:border-[#1853CF]/40 transition-all group relative"
            >
              <div className="relative h-14 w-full mb-3">
                <Image
                  src={client.logoUrl}
                  alt={client.name}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="text-xs font-semibold text-[#0B1420] text-center truncate">{client.name}</div>

              {/* Actions overlay */}
              <div className="absolute inset-0 bg-white/95 backdrop-blur-xs rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Link
                  href={`/admin/clients/${client.id}`}
                  className="p-2.5 bg-[#EEF4FF] text-[#1853CF] rounded-xl hover:bg-[#1853CF] hover:text-white transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </Link>
                {client.websiteUrl && (
                  <a
                    href={client.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 bg-slate-100 text-slate-600 rounded-xl hover:bg-[#0B1420] hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
