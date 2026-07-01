'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 text-left">
      <div className="space-y-4 max-w-3xl mb-16">
        <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Connect with Us</span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
          Request an architectural brief
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          Engage our systems engineers to discuss custom CMS configurations, PostgreSQL cloud clusters, or microservice integrations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Info Column */}
        <div className="lg:col-span-5 space-y-10">
          <div className="bg-slate-900 text-white p-10 rounded-4xl space-y-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(55,125,255,0.15),transparent_40%)]" />
            
            <h3 className="text-lg font-bold relative z-10">Headless Solutions Group</h3>
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center space-x-4 text-xs font-medium text-slate-300">
                <Mail size={16} className="text-blue-500 shrink-0" />
                <span>consulting@apexsolutions.com</span>
              </div>
              <div className="flex items-center space-x-4 text-xs font-medium text-slate-300">
                <Phone size={16} className="text-blue-500 shrink-0" />
                <span>+1 (800) 555-APEX</span>
              </div>
              <div className="flex items-center space-x-4 text-xs font-medium text-slate-300">
                <MapPin size={16} className="text-blue-500 shrink-0" />
                <span>San Francisco, California</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7 bg-white p-10 sm:p-12 rounded-4xl border border-slate-100 shadow-soft">
          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-950 p-8 rounded-3xl space-y-3">
              <CheckCircle2 className="text-emerald-600 h-8 w-8" />
              <h4 className="text-base font-bold">Request Transmitted Successfully</h4>
              <p className="text-xs text-emerald-700 leading-relaxed">
                Thank you for your interest. A principal consulting engineer will evaluate your architectural coordinates and connect via email within 24 business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  placeholder="e.g. John Doe"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  placeholder="e.g. john@company.com"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">How can we help you?</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  placeholder="Detail your system coordinates or CMS scaling requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-750 text-white py-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-md hover:shadow-lg shadow-blue-100"
              >
                <Send size={14} />
                <span>Submit Consultancy Request</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
