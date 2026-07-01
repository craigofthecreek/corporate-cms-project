import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchFromAPI, FALLBACK_BLOGS } from '../../../lib/api.ts';
import { ArrowLeft, Calendar, User } from 'lucide-react';

interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blogRes = await fetchFromAPI(`/posts/${slug}`);
  let post = blogRes?.blog || blogRes?.post;

  // Match fallback if offline
  if (!post) {
    post = FALLBACK_BLOGS.find((b) => b.slug === slug);
  }

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-8 py-20 text-left">
      <Link href="/blog" className="inline-flex items-center space-x-2 text-xs font-bold text-slate-500 hover:text-slate-900 mb-10 transition-colors">
        <ArrowLeft size={16} />
        <span>Back to Blog</span>
      </Link>

      <article className="space-y-8">
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center space-x-6 text-xs text-slate-400">
            <div className="flex items-center space-x-1.5 font-semibold">
              <User size={14} />
              <span>{post.author?.name || 'Administrator'}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Calendar size={14} />
              <span>{formattedDate}</span>
            </div>
          </div>
        </div>

        {post.featuredImage && (
          <img src={post.featuredImage} alt={post.title} className="w-full rounded-4xl object-cover aspect-video shadow-soft border border-slate-100" />
        )}

        <div className="prose max-w-none pt-6 text-slate-600 text-sm leading-relaxed space-y-6">
          <p className="font-medium text-slate-900 text-base italic leading-relaxed bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-8">{post.excerpt}</p>
          <div className="whitespace-pre-line text-sm leading-relaxed text-slate-600 space-y-4">
            {post.content}
          </div>
        </div>
      </article>
    </div>
  );
}
