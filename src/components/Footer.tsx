import React from 'react';
import { Mail } from 'lucide-react';
import { CONTACT_EMAIL, SERVICES } from '../data/siteData';
import type { AppRoute, WebsiteCategory } from '../types';
import { Logo } from './Logo';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectService: (category: WebsiteCategory) => void;
  onNavigateRoute: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onSelectService,
  onNavigateRoute,
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-[#050609] pt-16 pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
              Custom-built, lightning-fast, and mobile-first websites designed to help businesses grow online.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.category)}
                    className="text-left text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation & Legal */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2">
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'Services', id: 'services' },
                  { label: 'Portfolio', id: 'portfolio' },
                  { label: 'Pricing', id: 'pricing' },
                  { label: 'About', id: 'about' },
                  { label: 'Contact', id: 'contact' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection(link.id);
                      }}
                      className="text-sm text-zinc-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Legal
              </h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <a
                    href="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('/privacy-policy');
                    }}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms-of-service"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('/terms-of-service');
                    }}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/8 pt-8 text-xs text-zinc-500">
          <p>© {currentYear} AnshulXDev. All rights reserved.</p>
          <p>
            Direct Enquiries:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-zinc-300 hover:text-white">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
