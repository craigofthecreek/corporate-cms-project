import React from 'react';
import Link from 'next/link';
import { fetchFromAPI, FALLBACK_SERVICES } from '../../lib/api.ts';
import { LayoutGrid, ArrowRight } from 'lucide-react';

export default async function ServicesPage() {
  const servicesRes = await fetchFromAPI('/services');
  const services = servicesRes?.services || FALLBACK_SERVICES;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 text-left">
      <div className="space-y-4 max-w-3xl mb-16">
        <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Solutions Portfolio</span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
          Professional Services & Cloud Strategy
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          High-performance architectures, migration consulting, and customized headless solutions built on safe, production-ready frameworks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {services.map((service: any) => (
          <div key={service.slug} className="bg-white p-10 rounded-4xl border border-slate-100 shadow-soft flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                <LayoutGrid size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{service.shortDescription}</p>
            </div>
            <div className="pt-8 mt-8 border-t border-slate-50">
              <Link href={`/services/${service.slug}`} className="text-blue-600 hover:text-blue-700 font-bold text-xs flex items-center space-x-1">
                <span>View full specification</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
