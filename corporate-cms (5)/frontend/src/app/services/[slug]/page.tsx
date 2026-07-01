import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchFromAPI, FALLBACK_SERVICES } from '../../../lib/api.ts';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const serviceRes = await fetchFromAPI(`/services/${slug}`);
  let service = serviceRes?.service;

  // Fallback match if server is offline during build
  if (!service) {
    service = FALLBACK_SERVICES.find((s) => s.slug === slug);
  }

  if (!service) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 py-20 text-left">
      <Link href="/services" className="inline-flex items-center space-x-2 text-xs font-bold text-slate-500 hover:text-slate-900 mb-10 transition-colors">
        <ArrowLeft size={16} />
        <span>Back to Services</span>
      </Link>

      <div className="space-y-8">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">{service.title}</h1>
        <p className="text-lg text-slate-500 font-medium leading-relaxed italic">{service.shortDescription}</p>
        
        {service.featuredImage && (
          <img src={service.featuredImage} alt={service.title} className="w-full rounded-4xl object-cover aspect-video shadow-soft border border-slate-100" />
        )}

        <div className="prose max-w-none pt-6 text-slate-600 text-sm leading-relaxed space-y-4">
          <p className="whiteSpace-pre-line">{service.fullDescription}</p>
        </div>

        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 mt-12">
          <h3 className="text-base font-bold text-slate-900 mb-4">Included in Service Package</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2 text-slate-600 text-xs font-medium">
              <CheckCircle2 size={16} className="text-blue-600" />
              <span>Full compliance audit</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-600 text-xs font-medium">
              <CheckCircle2 size={16} className="text-blue-600" />
              <span>Dedicated consulting architect</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-600 text-xs font-medium">
              <CheckCircle2 size={16} className="text-blue-600" />
              <span>24/7 SLA escalation support</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-600 text-xs font-medium">
              <CheckCircle2 size={16} className="text-blue-600" />
              <span>Comprehensive code handover</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
