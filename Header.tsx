import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { NAV_SECTIONS, VILLAGE_INFO } from '../data/villageData';
import { VillageLogo } from './Icons';

interface HeaderProps {
  activeSection: string;
  lang: 'en' | 'sd';
  onToggleLang: () => void;
}

const PRIMARY_DESKTOP_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'introduction', label: 'Introduction' },
  { id: 'healthcare', label: 'Facilities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'maps', label: 'Maps' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ activeSection, lang, onToggleLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setMoreOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DCE5DE] shadow-[0_1px_12px_rgba(15,76,54,0.06)]'
          : 'bg-[#FAFBF9]/95 backdrop-blur-sm border-b border-[#E7ECE8]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Crest + Single-line Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C36] rounded-lg"
          aria-label="Goth Chakar Khan Panhwar Home"
        >
          <VillageLogo className="w-8 h-8 shrink-0" />
          <span
            className={`font-semibold text-[#0F3B2A] tracking-tight whitespace-nowrap ${
              lang === 'sd' ? 'font-sindhi text-lg' : 'font-serif text-xl'
            }`}
          >
            {lang === 'sd' ? VILLAGE_INFO.sindhiName : 'Chakar Khan Panhwar'}
          </span>
        </a>

        {/* Zone 2: Clean Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#3D5247]"
        >
          {PRIMARY_DESKTOP_LINKS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'healthcare' &&
                (activeSection === 'education' || activeSection === 'mosque-madrasa'));
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C36] rounded ${
                  isActive ? 'text-[#0F4C36] font-semibold' : 'hover:text-[#0F4C36]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#C19436] rounded-full"
                  />
                )}
              </a>
            );
          })}

          {/* Dropdown containing all 13 sections */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className="flex items-center gap-1 py-1 text-[13.5px] font-medium text-[#3D5247] hover:text-[#0F4C36] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C36] rounded"
            >
              <span>All Sections</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {moreOpen && (
              <div
                className={`absolute top-full mt-2 w-56 bg-white rounded-xl border border-[#DCE5DE] shadow-lg py-2 z-50 ${
                  lang === 'sd' ? 'left-0' : 'right-0'
                }`}
              >
                {NAV_SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(sec.id);
                      }}
                      className={`block px-4 py-2 text-[13px] transition-colors ${
                        isActive
                          ? 'bg-[#F3F7F4] text-[#0F4C36] font-semibold'
                          : 'text-[#3D5247] hover:bg-[#F3F7F4] hover:text-[#0F4C36]'
                      }`}
                    >
                      {sec.label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Language Switcher & Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'en'
                ? 'Switch layout to Sindhi right-to-left mode'
                : 'Switch layout to English left-to-right mode'
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#CBD7CE] bg-white text-[#0F4C36] hover:bg-[#F3F7F4] transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C36]"
          >
            <Globe className="w-3.5 h-3.5 text-[#9F7520]" aria-hidden="true" />
            <span>{lang === 'en' ? 'سنڌي (RTL)' : 'English (LTR)'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE5DE] bg-white text-[#0F3B2A] hover:bg-[#F3F7F4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C36]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#DCE5DE] bg-white max-h-[75vh] overflow-y-auto px-4 py-3 shadow-lg"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(sec.id);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors min-h-[44px] flex items-center ${
                    isActive
                      ? 'bg-[#0F4C36] text-white'
                      : 'text-[#283B32] hover:bg-[#F3F7F4] hover:text-[#0F4C36]'
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
