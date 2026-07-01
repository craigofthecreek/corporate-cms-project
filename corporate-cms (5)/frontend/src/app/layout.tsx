import React from 'react';
import type { Metadata } from 'next';
import StorefrontNavbar from '../components/Navbar.tsx';
import StorefrontFooter from '../components/Footer.tsx';
import './globals.css';

export const metadata: Metadata = {
  title: 'Apex Headless Solutions | Enterprise Cloud & CMS Architectures',
  description: 'Enterprise consulting, global database strategies, and custom headless CMS deployments powered by Next.js and Prisma.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased font-sans">
        <StorefrontNavbar />
        <main className="min-h-screen">
          {children}
        </main>
        <StorefrontFooter />
      </body>
    </html>
  );
}
