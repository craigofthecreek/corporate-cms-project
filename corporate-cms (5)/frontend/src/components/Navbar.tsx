'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, LayoutGrid } from 'lucide-react';

export default function StorefrontNavbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
    { label: 'Admin', href: '/admin/' },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-md shadow-blue-200 group-hover:scale-105 transition-transform">
              <LayoutGrid size={20} />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900 font-sans">
              Apex<span className="text-blue-600">Solutions</span>
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              const isExternal = link.href.startsWith('/admin');
              if (isExternal) {
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {link.label}
                  </a>
                );
              }
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors ${
                    active ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href="/admin/login"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-3 rounded-xl transition-all shadow-md hover:shadow-lg shadow-slate-100"
            >
              Access Console
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-slate-500 hover:text-slate-900 focus:outline-none"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-6 space-y-4 animate-fade-in-up">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            const isExternal = link.href.startsWith('/admin');
            if (isExternal) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-base font-semibold text-slate-500 hover:text-slate-900"
                >
                  {link.label}
                </a>
              );
            }
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block text-base font-semibold ${
                  active ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-4">
            <a
              href="/admin/login"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-3.5 rounded-xl transition-all"
            >
              Access Console
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
