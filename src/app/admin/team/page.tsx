import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import prisma from '@/lib/prisma';
import { Plus, Users, Edit3, Linkedin, Twitter } from 'lucide-react';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminTeamPage() {
  const members = await prisma.teamMember.findMany({ orderBy: { order: 'asc' } });

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <AdminIllustration name="clients" className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">Team Members</h1>
            <p className="text-xs text-slate-500 mt-0.5">{members.length} team members on About page</p>
          </div>
        </div>
        <Link
          href="/admin/team/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#2B68E8] hover:from-[#1447B3] hover:to-[#1E56D0] text-white text-xs font-semibold rounded-full shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add Member</span>
        </Link>
      </div>

      {members.length === 0 ? (
        <div className="text-center py-24 bg-white border border-slate-200/80 rounded-3xl shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
          <Users className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <p className="text-slate-500 text-xs font-semibold">No team members yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {members.map((member) => {
            let socials: Record<string, string> = {};
            try { socials = JSON.parse(member.socials); } catch {}
            return (
              <div
                key={member.id}
                className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:border-[#1853CF]/45 transition-all group"
              >
                <div className="relative h-48 bg-slate-100">
                  <Image src={member.avatar} alt={member.name} fill className="object-cover object-top" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1420]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{member.name}</div>
                      <div className="text-[11px] text-blue-200 truncate">{member.role}</div>
                    </div>
                    <Link
                      href={`/admin/team/${member.id}`}
                      className="p-2 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-[#1853CF] transition-colors flex-shrink-0"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{member.bio}</p>
                  <div className="mt-3 flex gap-2">
                    {socials.linkedin && (
                      <a
                        href={socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-[#F4F8FF] rounded-xl text-[#1853CF] hover:bg-[#EEF4FF]"
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {socials.twitter && (
                      <a
                        href={socials.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-[#F4F8FF] rounded-xl text-[#1853CF] hover:bg-[#EEF4FF]"
                      >
                        <Twitter className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
