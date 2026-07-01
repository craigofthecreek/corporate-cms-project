import React from 'react';
import Link from 'next/link';
import { fetchFromAPI, FALLBACK_BLOGS } from '../../lib/api.ts';
import { ArrowRight } from 'lucide-react';

export default async function BlogIndexPage() {
  const blogsRes = await fetchFromAPI('/posts?publishedOnly=true');
  const blogs = blogsRes?.blogs || FALLBACK_BLOGS;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 text-left">
      <div className="space-y-4 max-w-3xl mb-16">
        <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Engineering Journal</span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
          Apex Technical Insights
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          Deep-dives on web architectures, microservices, database strategies, and scalable system engineering blueprints.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {blogs.map((post: any) => (
          <div key={post.slug} className="bg-white rounded-4xl overflow-hidden border border-slate-100 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all flex flex-col">
            {post.featuredImage && (
              <img src={post.featuredImage} alt={post.title} className="aspect-video w-full object-cover" />
            )}
            <div className="p-10 space-y-4 flex-grow flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">{post.category || 'Architecture'}</span>
                <h3 className="text-xl font-extrabold text-slate-900 line-clamp-2 mt-4">{post.title}</h3>
                <p className="text-slate-500 text-xs line-clamp-3 mt-2 leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="pt-6 border-t border-slate-50 flex justify-between items-center text-xs text-slate-400 mt-8">
                <span>By {post.author?.name || 'Administrator'}</span>
                <Link href={`/blog/${post.slug}`} className="text-blue-600 font-bold hover:text-blue-750 flex items-center space-x-1">
                  <span>Read Article</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
