import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { VILLAGE_INFO } from '../data/villageData';
import { FacebookIcon, VillageLogo, WhatsAppIcon } from './Icons';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#092117] text-white border-t border-[#C19436]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Village Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <VillageLogo className="w-10 h-10 shrink-0" />
              <div>
                <h2 className="font-serif text-2xl font-semibold text-white leading-tight">
                  {VILLAGE_INFO.name}
                </h2>
                <p className="font-sindhi text-lg text-[#E0C37F] leading-snug">
                  {VILLAGE_INFO.sindhiName}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/75 max-w-md leading-relaxed">
              A traditional and welcoming village in {VILLAGE_INFO.location}, home to approximately{' '}
              {VILLAGE_INFO.households} households belonging to the {VILLAGE_INFO.community}. This
              official community portal shares our identity, facilities, gallery, and development
              needs with the world.
            </p>
            <a
              href={VILLAGE_INFO.coordinates.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-[#E0C37F] hover:text-white transition-colors tabular-nums"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{VILLAGE_INFO.coordinates.label}</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#E0C37F] mb-4">
              Explore Village
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#introduction" className="hover:text-white transition-colors">
                  Introduction
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Our Village
                </a>
              </li>
              <li>
                <a href="#healthcare" className="hover:text-white transition-colors">
                  Village Hospital
                </a>
              </li>
              <li>
                <a href="#education" className="hover:text-white transition-colors">
                  Village School
                </a>
              </li>
              <li>
                <a href="#mosque-madrasa" className="hover:text-white transition-colors">
                  Mosque &amp; Madrasa
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Village Gallery
                </a>
              </li>
              <li>
                <a href="#maps" className="hover:text-white transition-colors">
                  Google Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Official Social & Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#E0C37F] mb-4">
              Connect With Us
            </h3>
            <p className="text-sm text-white/75 mb-4">
              Reach out through our official WhatsApp number or follow our Facebook page.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={VILLAGE_INFO.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Goth Chakar Khan Panhwar on WhatsApp at 03003603306"
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366] text-white border border-[#25D366]/40 transition-colors text-sm font-medium min-h-[44px]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>WhatsApp ({VILLAGE_INFO.contact.whatsappDisplay})</span>
              </a>
              <a
                href={VILLAGE_INFO.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Goth Chakar Khan Panhwar on Facebook"
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#1877F2]/20 hover:bg-[#1877F2] text-white border border-[#1877F2]/40 transition-colors text-sm font-medium min-h-[44px]"
              >
                <FacebookIcon className="w-5 h-5 shrink-0" />
                <span>Visit Us on Facebook</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>
            &copy; {year} {VILLAGE_INFO.name}. All rights reserved.
          </p>
          <p className="text-[#E0C37F]/95 font-medium">
            Website Created &amp; Managed by {VILLAGE_INFO.creator}.
          </p>
        </div>
      </div>
    </footer>
  );
};
