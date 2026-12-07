import { Link } from 'react-router-dom';
import { Droplets, Phone, Mail, MapPin } from 'lucide-react';
import { useSettingsStore } from '@/store';

export default function Footer() {
  const { settings } = useSettingsStore();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white" role="contentinfo">
      <div className="container-custom py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4" aria-label="J.D.Grace Agency home">
              <div className="w-10 h-10 rounded-lg bg-aqua/20 flex items-center justify-center">
                <Droplets className="w-6 h-6 text-aqua" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-white">J.D.Grace</span>
                <span className="block text-[10px] font-medium tracking-widest uppercase text-steel-300">
                  Agency
                </span>
              </div>
            </Link>
            <p className="text-steel-300 text-sm leading-relaxed max-w-xs">
              Premium pipes & fittings for industrial, commercial, and residential
              applications. Quality-tested, ISO-certified products delivered across the region.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-steel-300 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/products', label: 'Products' },
                { to: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-steel-200 hover:text-aqua transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-steel-300 mb-4">
              Products
            </h3>
            <ul className="space-y-3">
              {['PVC Pipes', 'CPVC Pipes', 'HDPE Pipes', 'GI Pipes', 'Fittings', 'Valves'].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat)}`}
                    className="text-steel-200 hover:text-aqua transition-colors text-sm"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-steel-300 mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${(settings.phoneNumber || '').replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 text-steel-200 hover:text-aqua transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  {settings.phoneNumber}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.gmail}`}
                  className="flex items-center gap-2 text-steel-200 hover:text-aqua transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  {settings.gmail}
                </a>
              </li>
              <li className="flex items-start gap-2 text-steel-200 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Industrial Area, Phase II<br />Your City, State — 000000</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-navy-300/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-steel-400 text-xs text-center sm:text-left">
            © {year} {settings.businessName || 'J.D.Grace Agency'}. All rights reserved.
          </p>
          <p className="text-steel-400 text-xs">
            ISO 9001:2015 Certified • BIS Licensed Manufacturer
          </p>
        </div>
      </div>
    </footer>
  );
}

