import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { Plus, BookOpen, Edit3, Eye, EyeOff } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import AdminIllustration from '@/components/admin/AdminIllustration';

export const revalidate = 0;

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({ orderBy: { publishedAt: 'desc' } });

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <AdminIllustration name="content" className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-semibold text-[#0B1420] tracking-tight">Blog &amp; Articles</h1>
            <p className="text-xs text-slate-500 mt-0.5">{posts.length} articles published &amp; drafted</p>
          </div>
        </div>
        <Link
          href="/admin/blog/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#1853CF] to-[#2B68E8] hover:from-[#1447B3] hover:to-[#1E56D0] text-white text-xs font-semibold rounded-full shadow-[0_8px_20px_rgba(24,83,207,0.25)] transition-all w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>New Article</span>
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-24 bg-white border border-slate-200/80 rounded-3xl shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
          <BookOpen className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <p className="text-slate-500 text-xs font-semibold">No articles yet. Create your first blog post.</p>
          <Link href="/admin/blog/new" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#1853CF] hover:underline">
            <Plus className="w-4 h-4" /> Create Article
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-3xl shadow-[0_10px_30px_rgba(15,23,42,0.04)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8FAFF] border-b border-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                  <th className="py-4 px-6">Title</th>
                  <th className="py-4 px-6 hidden md:table-cell">Category</th>
                  <th className="py-4 px-6 hidden lg:table-cell">Author</th>
                  <th className="py-4 px-6 hidden md:table-cell">Published</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-[#F8FAFF] transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-semibold text-[#0B1420] line-clamp-1">{post.title}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{post.readTime}</div>
                    </td>
                    <td className="py-4 px-6 hidden md:table-cell">
                      <span className="px-3 py-1 bg-[#EEF4FF] text-[#1853CF] text-[10px] font-semibold rounded-full">{post.category}</span>
                    </td>
                    <td className="py-4 px-6 hidden lg:table-cell text-slate-500">{post.authorName}</td>
                    <td className="py-4 px-6 hidden md:table-cell text-slate-400">{formatDate(post.publishedAt)}</td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase ${
                          post.status === 'published'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {post.status === 'published' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {post.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-1.5 whitespace-nowrap">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="p-2 text-slate-400 hover:text-[#0B1420] hover:bg-slate-100 rounded-xl inline-flex transition-colors"
                        title="View post"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/admin/blog/${post.id}`}
                        className="p-2 text-[#1853CF] hover:bg-[#EEF4FF] rounded-xl inline-flex transition-colors"
                        title="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
