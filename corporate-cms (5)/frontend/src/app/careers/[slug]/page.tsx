import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchFromAPI, FALLBACK_CAREERS } from '../../../lib/api.ts';
import { ArrowLeft, MapPin, DollarSign, Calendar } from 'lucide-react';

interface CareerPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CareerDetailPage({ params }: CareerPageProps) {
  const { slug } = await params;
  const careerRes = await fetchFromAPI(`/careers/${slug}`);
  let career = careerRes?.career;

  // Match fallback if offline
  if (!career) {
    career = FALLBACK_CAREERS.find((c) => c.slug === slug);
  }

  if (!career) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-8 py-20 text-left">
      <Link href="/careers" className="inline-flex items-center space-x-2 text-xs font-bold text-slate-500 hover:text-slate-900 mb-10 transition-colors">
        <ArrowLeft size={16} />
        <span>Back to Careers</span>
      </Link>

      <div className="space-y-10">
        {/* Header Block */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-extrabold text-[10px] bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md uppercase tracking-wider">{career.department}</span>
            <span className="text-slate-400 text-xs flex items-center gap-1">
              <MapPin size={12} />
              <span>{career.location}</span>
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
            {career.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-500 font-medium">
            <span className="bg-slate-100 px-3 py-1.5 rounded-lg font-bold">{career.employmentType}</span>
            {career.salary && (
              <span className="flex items-center gap-1">
                <DollarSign size={14} className="text-blue-600" />
                <span>{career.salary}</span>
              </span>
            )}
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Content Body */}
        <div className="prose max-w-none text-slate-600 text-sm leading-relaxed space-y-8">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">About the Position</h3>
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">{career.description}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Qualifications & Requirements</h3>
            <div className="whitespace-pre-line text-sm leading-relaxed text-slate-600 font-medium space-y-2">
              {career.requirements}
            </div>
          </div>
        </div>

        {/* Application Card */}
        <div className="bg-blue-50/50 rounded-4xl p-10 border border-blue-100/50 text-center space-y-4">
          <h3 className="text-base font-bold text-slate-950">Interested in this position?</h3>
          <p className="text-slate-600 text-xs">
            Send your curriculum vitae, portfolio items, or Github profiles directly to our recruitment team.
          </p>
          <div className="pt-2">
            <a href="mailto:careers@apexsolutions.com" className="bg-blue-600 hover:bg-blue-750 text-white text-xs font-bold px-6 py-3.5 rounded-xl transition-all shadow-md inline-block">
              Apply via Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
