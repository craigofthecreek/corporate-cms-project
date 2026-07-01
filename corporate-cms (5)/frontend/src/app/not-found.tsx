import React from 'react';
import Link from 'next/link';
import { HelpCircle, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 bg-gradient-to-b from-white to-slate-50 text-center">
      <div className="max-w-md space-y-6">
        <div className="mx-auto w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
          <HelpCircle size={24} />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
          Route Not Found
        </h1>
        <p className="text-slate-500 text-xs leading-relaxed">
          The requested system coordinates are missing or the corresponding content record has been unpublished from the CMS database.
        </p>
        <div className="pt-4">
          <Link href="/" className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-750 text-white text-xs font-bold px-6 py-3.5 rounded-xl transition-all shadow-md">
            <ArrowLeft size={14} />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
