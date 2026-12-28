import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import ClientPortalClientView from '@/components/portal/ClientPortalClientView';

export const revalidate = 0;

export async function generateMetadata({ params }: { params: { token: string } }) {
  try {
    const portal = await prisma.clientPortal.findUnique({
      where: { token: params.token },
    });

    if (!portal) return { title: 'Project Tracking Portal | B Growth Solutions' };

    return {
      title: `${portal.projectName} — Live Client Tracking Portal | B Growth Solutions`,
      description: `Private tracking portal for ${portal.clientName} (${portal.company}). Monitor project milestones, deliverables, staging builds, and communicate directly with B Growth Solutions.`,
    };
  } catch {
    return { title: 'Project Tracking Portal | B Growth Solutions' };
  }
}

export default async function ClientPortalPage({ params }: { params: { token: string } }) {
  let portal: any = null;
  try {
    portal = await prisma.clientPortal.findUnique({
      where: { token: params.token },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
        },
        invoices: {
          orderBy: { date: 'desc' },
        },
      },
    });
  } catch (err) {
    console.error('ClientPortalPage query error:', err);
  }

  if (!portal || !portal.isActive) {
    return (
      <div className="min-h-screen bg-[#F6F9FF] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-blue-100 shadow-xl p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#1853CF] flex items-center justify-center mx-auto font-bold text-xl">
            ?
          </div>
          <h1 className="text-xl font-bold text-[#0B1420]">Project Portal Not Found</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            No active client portal matches the access token <strong className="text-[#0B1420]">{params.token}</strong>. Please double-check your token or create a portal in the Admin Panel.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/portal"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#1853CF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1447B3] transition-colors"
            >
              Back to Portal Gateway
            </Link>
            <Link
              href="/admin/portals"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-slate-100 text-[#0B1420] text-xs font-bold uppercase tracking-wider hover:bg-slate-200 transition-colors"
            >
              Admin Portals
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (portal.expiresAt && new Date(portal.expiresAt) < new Date()) {
    return (
      <div className="min-h-screen bg-[#F6F9FF] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-blue-100 shadow-xl p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto font-bold text-xl">
            !
          </div>
          <h1 className="text-xl font-bold text-[#0B1420]">Temporary Portal Expired</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            This temporary client access link for <strong>{portal.projectName}</strong> has expired. Contact B Growth Solutions to request an updated link.
          </p>
          <Link
            href="/portal"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#1853CF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1447B3] transition-colors"
          >
            Back to Portal Gateway
          </Link>
        </div>
      </div>
    );
  }

  // Record access log (non-blocking)
  try {
    await prisma.portalAccessLog.create({
      data: {
        portalId: portal.id,
        token: portal.token,
        visitorIp: 'Client Browser',
        userAgent: 'Portal View',
      },
    });
  } catch {
    // Non-fatal if logging fails
  }

  // Also fetch contract if any for this client email
  const contract = await prisma.contract.findFirst({
    where: { clientEmail: portal.clientEmail },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <ClientPortalClientView
      portal={portal}
      contract={contract}
    />
  );
}
