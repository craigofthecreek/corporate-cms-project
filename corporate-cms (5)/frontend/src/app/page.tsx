import React from 'react';
import Link from 'next/link';
import { fetchFromAPI, FALLBACK_BLOGS, FALLBACK_SERVICES, FALLBACK_CAREERS } from '../lib/api.ts';
import { ArrowRight, CheckCircle2, Star, Users, Database, Globe } from 'lucide-react';

export default async function StorefrontHome() {
  // Try fetching dynamic data from backend API
  const blogsRes = await fetchFromAPI('/posts?publishedOnly=true&limit=3');
  const servicesRes = await fetchFromAPI('/services?limit=3');
  const careersRes = await fetchFromAPI('/careers?publishedOnly=true&limit=3');

  const blogs = blogsRes?.blogs?.slice(0, 3) || FALLBACK_BLOGS;
  const services = servicesRes?.services?.slice(0, 3) || FALLBACK_SERVICES;
  const careers = careersRes?.careers?.slice(0, 3) || FALLBACK_CAREERS;

  const highlights = [
    { label: 'Cloud Migrations', desc: 'Secure transitions and zero cold-start configurations.', icon: <Globe className="text-blue-600" /> },
    { label: 'Relational Safety', desc: 'Enterprise data safety powered by PostgreSQL databases.', icon: <Database className="text-blue-600" /> },
    { label: 'High Performance', desc: 'Sub-second rendering speeds built on Next.js architectures.', icon: <Users className="text-blue-600" /> },
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* 1. Hero Section */}
      <section className="relative pt-16 pb-20 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
              <span>Next Generation Web CMS</span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Decoupled Systems. <span className="text-blue-600">Enterprise Scale.</span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed max-w-2xl">
              Establish ultra-fast, robust headless environments. Manage content fluidly with a React administrative dashboard and stream hyper-optimized pages with a Next.js App Router.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/services" className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-7 py-4 rounded-xl transition-all shadow-lg shadow-blue-200 flex items-center space-x-2">
                <span>Explore Solutions</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/about" className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-bold px-7 py-4 rounded-xl transition-all">
                Learn More
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="aspect-square bg-gradient-to-tr from-blue-100 to-indigo-100 rounded-[2.5rem] absolute inset-4 -rotate-3 scale-105 z-0" />
            <img 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop&q=80" 
              alt="Engineering Team"
              className="rounded-[2.5rem] shadow-soft-lg border-4 border-white relative z-10 w-full object-cover aspect-square"
            />
          </div>
        </div>
      </section>

      {/* 2. Company Overview */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
            A New Standard for headless digital ecosystems
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            By segregating the CMS database from the delivery server, we ensure maximum speed, absolute system security, and decoupled operational pipelines.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item) => (
            <div key={item.label} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.label}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Services Preview */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-6">
            <div className="space-y-4">
              <span className="text-blue-500 text-xs font-bold uppercase tracking-widest">Our Capabilities</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">Enterprise Scalability Blueprints</h2>
            </div>
            <Link href="/services" className="text-blue-500 hover:text-blue-400 font-bold text-sm flex items-center space-x-1">
              <span>View All Solutions</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
            {services.map((service: any) => (
              <div key={service.slug} className="bg-slate-800/50 border border-slate-800 p-10 rounded-4xl flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{service.shortDescription}</p>
                </div>
                <Link href={`/services/${service.slug}`} className="text-xs font-bold text-blue-500 hover:text-blue-400 flex items-center space-x-1 mt-4">
                  <span>Review service specs</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Latest Blogs */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Insights from our Engineering Desk</h2>
            <p className="text-slate-500 text-sm max-w-2xl">Discover strategic methodologies on databases, deployment orchestration, and React performance.</p>
          </div>
          <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-bold text-sm flex items-center space-x-1">
            <span>Access Editorial Desk</span>
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {blogs.map((post: any) => (
            <div key={post.slug} className="bg-white rounded-4xl overflow-hidden border border-slate-100 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all flex flex-col">
              {post.featuredImage && (
                <img src={post.featuredImage} alt={post.title} className="aspect-video w-full object-cover" />
              )}
              <div className="p-8 space-y-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 line-clamp-2">{post.title}</h3>
                  <p className="text-slate-500 text-xs line-clamp-3 mt-2 leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="pt-6 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400 mt-6">
                  <span>By {post.author?.name || 'Administrator'}</span>
                  <Link href={`/blog/${post.slug}`} className="text-blue-600 font-bold hover:text-blue-700">Read Article →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Open Positions */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Build the future with Apex</h2>
            <p className="text-slate-500 text-sm leading-relaxed">Collaborate with cloud architects and content specialists globally to design high-throughput headless systems.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
            {careers.map((career: any) => (
              <div key={career.slug} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-soft flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-[10px] font-extrabold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md uppercase tracking-wider">{career.department}</span>
                    <span className="text-slate-400 text-xs">{career.location}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{career.title}</h3>
                </div>
                <Link href={`/careers/${career.slug}`} className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-3 rounded-xl transition-all self-start sm:self-auto text-center">
                  Review Role
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Governed by Industry Leaders</h2>
          <p className="text-slate-500 text-sm leading-relaxed">Hear from technology executives running critical global ecosystems on headless CMS pipelines.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div className="bg-white p-10 rounded-4xl border border-slate-100 shadow-soft relative">
            <div className="flex space-x-1 text-amber-500 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-8">
              "We migrated our entire corporate marketing mesh to Apex. By decoupling our authors from the core hosting layers, we reduced cold-start speeds by 72% and completely sealed SQL injection risks."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold">M</div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Marcus Sterling</h4>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">VP of Product, CloudTech</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-10 rounded-4xl border border-slate-100 shadow-soft relative">
            <div className="flex space-x-1 text-amber-500 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-8">
              "Apex Solutions provided the ultimate cloud blueprint. The decoupled setup of the administration desk combined with Next.js is beautiful and highly scalable."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold">A</div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Alicia Henderson</h4>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">CTO, CoreGrid Solutions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Call To Action */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="bg-blue-600 rounded-4xl p-12 sm:p-16 text-center text-white relative overflow-hidden shadow-xl shadow-blue-100">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_40%)]" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Ready to decouple your company assets?
            </h2>
            <p className="text-blue-100 text-sm leading-relaxed">
              Unlock headless scaling advantages today. Review detailed consulting specifications or request a custom architectural mock.
            </p>
            <div className="pt-4">
              <Link href="/contact" className="bg-white hover:bg-slate-50 text-blue-600 text-sm font-bold px-8 py-4.5 rounded-xl transition-all shadow-md inline-flex items-center space-x-2">
                <span>Engage Consulting Team</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
