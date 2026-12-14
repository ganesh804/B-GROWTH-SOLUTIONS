'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Eye, ExternalLink, ArrowLeft } from 'lucide-react';

interface AccessLog {
  id: string;
  token: string;
  visitorIp?: string;
  userAgent?: string;
  createdAt: string;
  portal: {
    clientName: string;
    company: string;
    projectName: string;
    status: string;
    isActive: boolean;
    expiresAt?: string;
  };
}

export default function AdminPortalLogsPage() {
  const [logs, setLogs] = useState<AccessLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/admin/portals/logs');
        if (res.ok) setLogs(await res.json());
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">Client Portal Access Logs</h1>
          <p className="text-xs text-slate-500 mt-0.5">Audit trail of temporary client portal visits and expiry status</p>
        </div>
        <Link
          href="/admin/portals"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/80 text-xs font-semibold text-[#0B1420] hover:border-[#1853CF]/40 transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portals</span>
        </Link>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-[#F8FAFF] text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-6">Client &amp; Project</th>
                <th className="py-3.5 px-6">Token</th>
                <th className="py-3.5 px-6">Portal Status</th>
                <th className="py-3.5 px-6">Accessed At</th>
                <th className="py-3.5 px-6 text-right">Open</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {loading ? (
                <tr><td colSpan={5} className="py-10 text-center text-slate-400">Loading access logs...</td></tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    <Eye className="w-6 h-6 mx-auto mb-2 text-slate-300" />
                    No client portal views recorded yet. Views are logged automatically when a client opens their temporary link.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#F8FAFF] transition-colors">
                    <td className="py-3.5 px-6">
                      <div className="font-semibold text-[#0B1420]">{log.portal.projectName}</div>
                      <div className="text-[11px] text-slate-400">{log.portal.clientName} · {log.portal.company}</div>
                    </td>
                    <td className="py-3.5 px-6 font-mono text-[#1853CF] font-semibold">{log.token}</td>
                    <td className="py-3.5 px-6">
                      <span className="px-2.5 py-1 rounded-full bg-[#EEF4FF] text-[#1853CF] text-[10px] font-semibold">
                        {log.portal.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-slate-500">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <Link
                        href={`/portal/${log.token}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1853CF] hover:underline"
                      >
                        <span>View</span>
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
  );
}
