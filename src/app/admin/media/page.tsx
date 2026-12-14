import React from 'react';
import prisma from '@/lib/prisma';
import MediaLibraryClient from '@/components/admin/MediaLibraryClient';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminMediaPage() {
  const mediaFiles = await prisma.mediaFile.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center gap-3.5">
        <AdminIllustration name="media" className="w-12 h-12" />
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">
            Images &amp; Media Library
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Upload, preview, copy URLs, and manage all website images and brand assets ({mediaFiles.length} files).
          </p>
        </div>
      </div>

      <MediaLibraryClient initialFiles={mediaFiles} />
    </div>
  );
}
