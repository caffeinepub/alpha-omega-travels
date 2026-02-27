import { useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { Menu, X, Plane, Phone, Mail } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Domestic Tours', path: '/domestic' },
  { label: 'International Tours', path: '/international' },
  { label: 'Tour Packages', path: '/categories' },
  { label: 'Contact Us', path: '/contact' },
];

// WhatsApp icon inline for top bar
function WhatsAppIcon({ size = 13 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.003 2.667C8.637 2.667 2.667 8.637 2.667 16c0 2.363.627 4.674 1.817 6.693L2.667 29.333l6.82-1.787A13.27 13.27 0 0 0 16.003 29.333C23.37 29.333 29.333 23.363 29.333 16S23.37 2.667 16.003 2.667zm0 2.4c5.96 0 10.93 4.97 10.93 10.933s-4.97 10.933-10.93 10.933a10.9 10.9 0 0 1-5.567-1.527l-.397-.24-4.047 1.06 1.08-3.94-.267-.413A10.9 10.9 0 0 1 5.07 16c0-5.963 4.97-10.933 10.933-10.933zm-3.12 5.2c-.24 0-.627.09-.957.44-.33.35-1.26 1.23-1.26 3s1.29 3.48 1.47 3.72c.18.24 2.52 3.84 6.12 5.24.857.37 1.523.59 2.043.757.857.273 1.637.233 2.253.14.687-.1 2.117-.867 2.417-1.703.3-.837.3-1.553.21-1.703-.09-.15-.33-.24-.69-.42-.36-.18-2.117-1.043-2.447-1.163-.33-.12-.57-.18-.81.18-.24.36-.927 1.163-1.137 1.403-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.897-1.787-1.07-.953-1.793-2.13-2.003-2.49-.21-.36-.023-.553.157-.733.163-.163.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.81-1.953-1.11-2.673-.293-.703-.59-.607-.81-.617-.21-.01-.45-.013-.69-.013z" />
    </svg>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top bar */}
      <div className="bg-teal-dark text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-end gap-6 text-sm font-body">
          <a
            href="tel:+917757903972"
            className="flex items-center gap-1.5 hover:text-gold transition-colors"
          >
            <Phone size={13} />
            +91 77579 03972
          </a>
          <a
            href="https://wa.me/917757903972"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-gold transition-colors"
            style={{ color: '#4ade80' }}
          >
            <WhatsAppIcon size={13} />
            WhatsApp Us
          </a>
          <a
            href="mailto:travelsalphaomega@gmail.com"
            className="flex items-center gap-1.5 hover:text-gold transition-colors"
          >
            <Mail size={13} />
            travelsalphaomega@gmail.com
          </a>
        </div>
      </div>

      {/* Main nav */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center shadow-gold">
                <Plane size={20} className="text-white rotate-45" />
              </div>
              <div>
                <div className="font-heading font-bold text-lg leading-tight text-teal-dark">
                  Alpha Omega
                </div>
                <div className="font-body text-xs text-gold font-semibold tracking-widest uppercase">
                  Travels
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = currentPath === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2 rounded-md font-body text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gold text-white shadow-sm'
                        : 'text-foreground hover:text-gold hover:bg-gold/10'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md text-foreground hover:text-gold hover:bg-gold/10 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gold/20 shadow-lg">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => {
                const isActive = currentPath === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-md font-body text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gold text-white'
                        : 'text-foreground hover:text-gold hover:bg-gold/10'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-gold/20 space-y-2">
                <a
                  href="tel:+917757903972"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-teal font-body"
                >
                  <Phone size={14} /> +91 77579 03972
                </a>
                <a
                  href="https://wa.me/917757903972"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-body"
                  style={{ color: '#16a34a' }}
                >
                  <WhatsAppIcon size={14} /> WhatsApp: +91 77579 03972
                </a>
                <a
                  href="mailto:travelsalphaomega@gmail.com"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-teal font-body"
                >
                  <Mail size={14} /> travelsalphaomega@gmail.com
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Page content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-teal-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
                  <Plane size={20} className="text-white rotate-45" />
                </div>
                <div>
                  <div className="font-heading font-bold text-lg leading-tight text-white">
                    Alpha Omega Travels
                  </div>
                  <div className="font-body text-xs text-gold font-semibold tracking-widest uppercase">
                    Pradhikaran Nigdi, Pune
                  </div>
                </div>
              </div>
              <p className="font-body text-sm text-white/70 leading-relaxed">
                Your trusted travel partner for unforgettable domestic and international journeys. 
                Creating memories that last a lifetime.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-semibold text-gold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="font-body text-sm text-white/70 hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-semibold text-gold mb-4 text-lg">Contact Us</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="tel:+917757903972"
                    className="flex items-start gap-2 font-body text-sm text-white/70 hover:text-gold transition-colors"
                  >
                    <Phone size={15} className="mt-0.5 shrink-0" />
                    +91 77579 03972
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/917757903972"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 font-body text-sm hover:text-gold transition-colors"
                    style={{ color: '#4ade80' }}
                  >
                    <WhatsAppIcon size={15} />
                    WhatsApp: +91 77579 03972
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:travelsalphaomega@gmail.com"
                    className="flex items-start gap-2 font-body text-sm text-white/70 hover:text-gold transition-colors"
                  >
                    <Mail size={15} className="mt-0.5 shrink-0" />
                    travelsalphaomega@gmail.com
                  </a>
                </li>
                <li className="font-body text-sm text-white/70">
                  📍 Pradhikaran Nigdi, Pune, Maharashtra
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-body text-xs text-white/50">
              © {new Date().getFullYear()} Alpha Omega Travels. All rights reserved.
            </p>
            <p className="font-body text-xs text-white/50">
              Built with{' '}
              <span className="text-gold">♥</span>{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'alpha-omega-travels')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}
