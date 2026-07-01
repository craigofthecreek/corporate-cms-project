import React from 'react';
import { CheckCircle } from 'lucide-react';

export default function AboutPage() {
  const corporateValues = [
    { title: 'Modular Separation', desc: 'Sustaining clear borders between storage, editorial managers, and static delivery.' },
    { title: 'Zero Trust Authorization', desc: 'Protecting editing platforms with high-grade cryptographic JWT keys.' },
    { title: 'Edge Stream Delivery', desc: 'Pre-compiling static templates to bypass server bottlenecks globally.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 space-y-20 text-left">
      {/* Title */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Our Story</span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
          Decoupled, high-integrity content pipelines
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          Apex Solutions was established by veteran software architects with a clear intent: liberate content publishers from legacy, single-server systems.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80" 
          alt="Engineering meeting" 
          className="rounded-4xl shadow-soft"
        />
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">
            A relentless focus on sub-second rendering speeds and robust security.
          </h2>
          <p className="text-slate-500 text-xs leading-relaxed">
            By routing all administration edits through a dedicated Express server that synchronizes with safe PostgreSQL repositories, we guarantee zero server-side leaks and maximum uptime.
          </p>
          <div className="space-y-4 pt-4">
            {corporateValues.map((val) => (
              <div key={val.title} className="flex items-start space-x-3">
                <CheckCircle className="text-blue-600 h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{val.title}</h4>
                  <p className="text-slate-500 text-xs mt-0.5">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
