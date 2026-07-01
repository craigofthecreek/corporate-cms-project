import Link from 'next/link';
import { LayoutGrid } from 'lucide-react';

export default function StorefrontFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-white">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                <LayoutGrid size={18} />
              </div>
              <span className="text-lg font-black tracking-tight font-sans">
                Apex<span className="text-blue-500">Solutions</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs">
              Designing scalable microservices, edge computed content meshes, and next-generation corporate platforms.
            </p>
          </div>

          {/* Solutions Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Enterprise</h4>
            <ul className="space-y-3.5 text-xs font-medium">
              <li><Link href="/services" className="hover:text-white transition-colors">Strategic Consulting</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Cloud Migrations</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Headless Integrations</Link></li>
            </ul>
          </div>

          {/* Corporate Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Company</h4>
            <ul className="space-y-3.5 text-xs font-medium">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Engineering Blog</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Active Careers</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Inquiries</h4>
            <ul className="space-y-3.5 text-xs font-medium">
              <li className="text-white">support@apexsolutions.com</li>
              <li>1 (800) 555-APEX</li>
              <li>San Francisco, CA</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs">
          <p>© {currentYear} Apex Headless Solutions Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0 font-medium">
            <Link href="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/" className="hover:text-white transition-colors">Service Level Agreement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
