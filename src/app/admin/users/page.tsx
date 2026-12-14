import React from 'react';
import prisma from '@/lib/prisma';
import { formatDate } from '@/lib/utils';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminUsersPage() {
  const [users, logs] = await Promise.all([
    prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    }),
    prisma.activityLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 15,
    }),
  ]);

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center gap-3.5">
        <AdminIllustration name="portal" className="w-12 h-12" />
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">
            Users, Roles &amp; Audit Activity
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Review authorized team members and system audit logs.
          </p>
        </div>
      </div>

      {/* Users table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="px-6 py-4 bg-[#F8FAFF] border-b border-slate-100">
          <h3 className="font-semibold text-xs uppercase tracking-wider text-[#0B1420]">
            Authorized Admin Users
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#F8FAFF]/60 border-b border-slate-100 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                <th className="py-3.5 px-6">Name</th>
                <th className="py-3.5 px-6">Email</th>
                <th className="py-3.5 px-6">Role</th>
                <th className="py-3.5 px-6">Account Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-[#F8FAFF] transition-colors">
                  <td className="py-4 px-6 font-semibold text-[#0B1420]">{u.name}</td>
                  <td className="py-4 px-6 text-slate-500">{u.email}</td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-[#EEF4FF] text-[#1853CF]">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Logs */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="px-6 py-4 bg-[#F8FAFF] border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-semibold text-xs uppercase tracking-wider text-[#0B1420]">
            Recent System Activity Logs
          </h3>
          <span className="text-[11px] text-slate-400">Last 15 actions</span>
        </div>
        <div className="divide-y divide-slate-100 text-xs">
          {logs.length === 0 ? (
            <div className="p-8 text-center text-slate-400">No system activity recorded yet.</div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#F8FAFF] transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-[#EEF4FF] text-[#1853CF] flex-shrink-0">
                    {log.action}
                  </span>
                  <span className="font-semibold text-[#0B1420] truncate">
                    {log.details || `${log.action} on ${log.entityType}`}
                  </span>
                  <span className="text-[11px] text-slate-400 flex-shrink-0">by {log.userName}</span>
                </div>
                <span className="text-[11px] text-slate-400 flex-shrink-0">{formatDate(log.createdAt)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
