import React from 'react';
import Link from 'next/link';
import { fetchFromAPI, FALLBACK_CAREERS } from '../../lib/api.ts';
import { Briefcase, MapPin, ArrowRight } from 'lucide-react';

export default async function CareersPage() {
  const careersRes = await fetchFromAPI('/careers?publishedOnly=true');
  const careers = careersRes?.careers || FALLBACK_CAREERS;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 text-left">
      <div className="space-y-4 max-w-3xl mb-16">
        <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Active Recruitment</span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
          Build scale with us
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          Help us engineer distributed data engines, modular headless architectures, and hyper-optimized edge meshes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 max-w-4xl">
        {careers.map((career: any) => (
          <div key={career.slug} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-soft flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2 items-center text-xs">
                <span className="font-extrabold text-[10px] bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md uppercase tracking-wider">{career.department}</span>
                <span className="text-slate-400 flex items-center gap-1">
                  <MapPin size={12} />
                  <span>{career.location}</span>
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-400">{career.employmentType}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{career.title}</h3>
            </div>
            <Link href={`/careers/${career.slug}`} className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-6 py-3.5 rounded-xl transition-all self-start sm:self-auto flex items-center space-x-1.5 shadow-md">
              <span>View Opening</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
