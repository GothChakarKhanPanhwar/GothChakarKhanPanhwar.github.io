import React, { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  BookOpen,
  Building2,
  Check,
  Download,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  MapPin,
  Navigation,
  Users,
} from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  CreatorMonogram,
  FacebookIcon,
  MadrasaArchVisual,
  WhatsAppIcon,
} from './components/Icons';
import { VillageGallery } from './components/VillageGallery';
import { VillageMap } from './components/VillageMap';
import {
  DEVELOPMENT_NEEDS,
  HISTORY_PLACEHOLDERS,
  HOSPITAL_NEEDS,
  MAP_LOCATIONS,
  NAV_SECTIONS,
  VILLAGE_INFO,
  VILLAGE_VALUES,
} from './data/villageData';

export default function App() {
  const [lang, setLang] = useState<'en' | 'sd'>('en');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [quotaExceeded, setQuotaExceeded] = useState<boolean>(false);

  // Sync HTML dir and lang attributes for genuine English LTR / Sindhi RTL switching
  useEffect(() => {
    document.documentElement.dir = lang === 'sd' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang === 'sd' ? 'sd' : 'en';
  }, [lang]);

  // Listen for Google Maps Platform Demo Key quota/auth events
  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Scroll-spy for active navigation highlighting
  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const hospitalLocation = MAP_LOCATIONS.find((l) => l.id === 'hospital')!;
  const schoolLocation = MAP_LOCATIONS.find((l) => l.id === 'school')!;
  const mosqueLocation = MAP_LOCATIONS.find((l) => l.id === 'mosque')!;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#12231B]">
      {/* Demo Key Quota Banner (renders only if quota limit is hit) */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Sticky Navigation Header */}
      <Header
        activeSection={activeSection}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'sd' : 'en'))}
      />

      {/* Quiet notice when Sindhi RTL layout direction is enabled */}
      {lang === 'sd' && (
        <div className="bg-[#F6EED9] border-b border-[#E0C37F] text-[#4C380C] px-4 py-2 text-xs text-center">
          <span className="font-sindhi font-semibold text-sm mx-1">{VILLAGE_INFO.sindhiName}</span>
          <span aria-hidden="true">·</span>{' '}
          RTL layout enabled. English content is kept untranslated until manually supplied or approved in Sindhi.
        </div>
      )}

      <main className="flex-1">
        {/* 1. HOME / HERO SECTION */}
        <section id="home" className="relative bg-[#092117] text-white overflow-hidden">
          <div className="relative min-h-[560px] lg:min-h-[640px] flex items-end">
            <img
              src="./assets/gallery/village-001.jpg"
              alt="Golden hour view across Goth Chakar Khan Panhwar, District Badin, Sindh"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#092117]/95 via-[#092117]/60 to-[#092117]/30"
            />
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pb-20">
              <div className="max-w-3xl">
                <p className="font-sindhi text-2xl sm:text-3xl text-[#E0C37F] mb-3 tracking-normal">
                  {VILLAGE_INFO.sindhiName}
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.08]">
                  Welcome to Goth Chakar Khan Panhwar
                </h1>
                <p className="mt-4 text-lg sm:text-xl text-white/90 font-normal leading-relaxed max-w-2xl">
                  Discover Our Village, Culture, Community and Heritage.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#gallery"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C19436] hover:bg-[#D3A645] text-[#092117] font-semibold text-sm transition-colors min-h-[46px] whitespace-nowrap"
                  >
                    <span>Explore Gallery</span>
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#maps"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/12 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-medium text-sm transition-colors min-h-[46px] whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[#E0C37F]" aria-hidden="true" />
                    <span>View Village Map</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Fact Ribbon below hero */}
          <div className="bg-[#0F3B2A] border-t border-[#C19436]/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-y-3 gap-x-6 text-sm">
              <div>
                <p className="text-[11px] text-[#E0C37F]/90">Location</p>
                <p className="font-medium text-white mt-0.5">{VILLAGE_INFO.location}</p>
              </div>
              <div>
                <p className="text-[11px] text-[#E0C37F]/90">Community</p>
                <p className="font-medium text-white mt-0.5">{VILLAGE_INFO.community}</p>
              </div>
              <div>
                <p className="text-[11px] text-[#E0C37F]/90">Approximate Households</p>
                <p className="font-medium text-white mt-0.5 tabular-nums">
                  {VILLAGE_INFO.households} · {VILLAGE_INFO.nativeLanguage}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#E0C37F]/90">Coordinates</p>
                <a
                  href={VILLAGE_INFO.coordinates.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs sm:text-sm text-white hover:text-[#E0C37F] transition-colors mt-0.5 inline-block tabular-nums"
                >
                  {VILLAGE_INFO.coordinates.label}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. INTRODUCTION (Explicitly before About Our Village) */}
        <section id="introduction" className="py-20 lg:py-24 bg-[#FAFBF9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wider text-[#7F5D17] mb-3">
                  01. Introduction · <span className="font-sindhi text-sm">{VILLAGE_INFO.sindhiName}</span>
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F3B2A] leading-tight">
                  A Welcoming Village in District Badin
                </h2>
                <div className="mt-6 space-y-5 text-[15.5px] sm:text-base text-[#2D4238] leading-[1.78] max-w-[68ch]">
                  <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#0F4C36] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85]">
                    Welcome to Goth Chakar Khan Panhwar, a traditional and welcoming village located
                    in District Badin, Sindh, Pakistan.
                  </p>
                  <p>
                    This digital platform has been created to introduce our village to the world,
                    showcase our community, preserve our cultural identity, highlight important
                    facilities, and share our village&apos;s development needs.
                  </p>
                  <p>
                    Our village is home to approximately 500–600 households belonging to the Panhwar
                    community. The residents speak Sindhi as their native language and share strong
                    cultural traditions, family relationships, and community values.
                  </p>
                  <p>
                    We invite visitors from around the world to explore our village, discover its
                    identity, learn about its people, and become part of its digital journey.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <div className="rounded-2xl overflow-hidden border border-[#DCE5DE] bg-[#E7F0EB] flex-1 min-h-[300px]">
                  <img
                    src="./assets/gallery/culture-001.jpg"
                    alt="Traditional Sindhi courtyard with Ajrak and handwoven rilli quilt symbolizing hospitality"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 text-xs font-serif italic text-[#5A6F63]">
                  Traditional Sindhi courtyard hospitality — warmth, respect, and community connection.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT OUR VILLAGE */}
        <section id="about" className="py-20 lg:py-24 bg-[#F3F7F4] border-y border-[#DCE5DE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-wider text-[#7F5D17] mb-2">
                02. About Our Village
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F3B2A] leading-tight">
                Identity, Values &amp; Village Life
              </h2>
              <p className="mt-4 text-base text-[#3D5247] leading-relaxed">
                Goth Chakar Khan Panhwar is located in District Badin, Sindh, Pakistan, and consists
                of approximately 500–600 households belonging to the Panhwar community. Sindhi is
                spoken as the native language of the village.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
              {VILLAGE_VALUES.map((val, idx) => (
                <div
                  key={val.title}
                  className="rounded-xl bg-white border border-[#DCE5DE] p-5 flex flex-col"
                >
                  <span className="text-xs font-semibold text-[#9F7520] tabular-nums mb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#0F3B2A] leading-snug">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3D5247] leading-relaxed">{val.detail}</p>
                </div>
              ))}

              {/* Key Facilities Overview Card */}
              <div className="rounded-xl bg-[#0F4C36] text-white p-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#E0C37F] mb-2 inline-block">
                    Village Facilities
                  </span>
                  <h3 className="font-serif text-xl font-semibold leading-snug">
                    Four Core Community Landmarks
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-white/85">
                    <li>· Mosque (Masjid)</li>
                    <li>· Government Lower Secondary School</li>
                    <li>· Completed Hospital Building</li>
                    <li>· Madrasa (Islamic Learning)</li>
                  </ul>
                </div>
                <a
                  href="#healthcare"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E0C37F] hover:text-white transition-colors"
                >
                  <span>Explore facilities</span>
                  <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. COMMUNITY */}
        <section id="community" className="py-20 lg:py-24 bg-[#FAFBF9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col">
                <div className="rounded-2xl overflow-hidden border border-[#DCE5DE] bg-[#E7F0EB] flex-1 min-h-[290px]">
                  <img
                    src="./assets/gallery/landscape-001.jpg"
                    alt="Sunrise over green agricultural fields and peaceful canal paths around Goth Chakar Khan Panhwar"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 text-xs font-serif italic text-[#5A6F63]">
                  Agricultural fields and morning pathways around our village in District Badin.
                </p>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wider text-[#7F5D17] mb-3">
                  03. Community
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3B2A] leading-tight">
                  The Panhwar Community of Goth Chakar Khan Panhwar
                </h2>
                <p className="mt-5 text-[15.5px] text-[#2D4238] leading-[1.75]">
                  Our village brings together approximately 500–600 households united by shared
                  Panhwar heritage, the Sindhi language, and enduring family ties. Across daily
                  work, prayers, celebrations, and difficult moments, neighbors support one another
                  with quiet strength and dignity.
                </p>
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#DCE5DE]">
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-[#0F4C36] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#0F3B2A]">500–600 Households</h3>
                      <p className="text-xs text-[#3D5247] mt-1 leading-relaxed">
                        Rooted families maintaining strong relationships across generations.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <BookOpen className="w-5 h-5 text-[#0F4C36] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#0F3B2A]">Native Language: Sindhi</h3>
                      <p className="text-xs text-[#3D5247] mt-1 leading-relaxed">
                        Preserving Sindhi speech, hospitality, and cultural respect.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. HISTORY & HERITAGE (Editable placeholders — zero invented facts!) */}
        <section id="history" className="py-20 lg:py-24 bg-[#092117] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-wider text-[#E0C37F] mb-2">
                04. History &amp; Heritage
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
                Documenting Our Verified Village History
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                To honor accuracy and respect our elders, no founding dates, genealogies, or
                historical events have been invented here. These sections serve as editable
                placeholders ready for confirmed village records.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HISTORY_PLACEHOLDERS.map((item) => (
                <div
                  key={item.index}
                  className="rounded-xl border border-white/15 bg-white/[0.04] p-6"
                >
                  <div className="flex items-center gap-2 text-xs text-[#E0C37F] mb-2">
                    <span className="tabular-nums font-semibold">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.status}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/75 leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. EDUCATION — SCHOOL */}
        <section id="education" className="py-20 lg:py-24 bg-[#FAFBF9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#7F5D17] mb-3">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>05. Education · Village School</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3B2A] leading-tight">
                  Government Boys Lower Secondary School Chakar Khan Panhwer
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#3D5247] leading-relaxed">
                  Education is deeply valued across Goth Chakar Khan Panhwar. Our village is served
                  by its official government lower secondary school located near PO Kadhan.
                </p>

                <dl className="mt-6 divide-y divide-[#DCE5DE] border-y border-[#DCE5DE] text-sm">
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-[#5A6F63]">Official Name</dt>
                    <dd className="sm:col-span-2 font-medium text-[#0F3B2A]">
                      Government Boys Lower Secondary School Chakar Khan Panhwer
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-[#5A6F63]">SEMIS Code</dt>
                    <dd className="sm:col-span-2 font-mono font-semibold text-[#0F4C36] tabular-nums">
                      401010804
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-[#5A6F63]">Location</dt>
                    <dd className="sm:col-span-2 text-[#283B32]">
                      Chakar Khan Panhwar, near PO Kadhan, UC Chakar Khan Panhwar, District Badin
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-[#5A6F63]">Coordinates</dt>
                    <dd className="sm:col-span-2 font-mono text-xs sm:text-sm text-[#283B32] tabular-nums">
                      {schoolLocation.coordinatesText}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={schoolLocation.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F4C36] hover:bg-[#0B3928] text-white text-sm font-medium transition-colors min-h-[42px]"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Google Maps</span>
                  </a>
                  <a
                    href={schoolLocation.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#CBD7CE] bg-white hover:bg-[#F3F7F4] text-[#0F4C36] text-sm font-medium transition-colors min-h-[42px]"
                  >
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="rounded-2xl overflow-hidden border border-[#DCE5DE] bg-[#E7F0EB] flex-1 min-h-[280px]">
                  <img
                    src="./assets/gallery/school-001.jpg"
                    alt="Government Boys Lower Secondary School Chakar Khan Panhwer in District Badin"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. HEALTHCARE — HOSPITAL BUILDING */}
        <section id="healthcare" className="py-20 lg:py-24 bg-[#F3F7F4] border-y border-[#DCE5DE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col">
                <div className="rounded-2xl overflow-hidden border border-[#DCE5DE] bg-[#E7F0EB] flex-1 min-h-[280px]">
                  <img
                    src="./assets/gallery/hospital-001.jpg"
                    alt="Completed hospital building in Goth Chakar Khan Panhwar awaiting medical staff and equipment"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#991B1B] mb-3">
                  <HeartPulse className="w-4 h-4" aria-hidden="true" />
                  <span>06. Healthcare · Village Hospital</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3B2A] leading-tight">
                  Completed Hospital Building — Awaiting Operations
                </h2>

                <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-950">
                  <strong className="font-semibold">Current Status:</strong>{' '}
                  COMPLETED BUILDING — NOT YET OPERATIONAL.
                </div>

                <p className="mt-4 text-sm sm:text-base text-[#3D5247] leading-relaxed">
                  Goth Chakar Khan Panhwar has a large, fully constructed and completed hospital
                  building. However, healthcare services have not yet commenced. Making this
                  facility operational is one of our village&apos;s most urgent community priorities.
                </p>

                <div className="mt-5">
                  <h3 className="text-xs font-semibold text-[#0F3B2A] uppercase tracking-wider mb-3">
                    Essential Needs to Begin Services
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#283B32]">
                    {HOSPITAL_NEEDS.map((need) => (
                      <li key={need} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#0F4C36] shrink-0" aria-hidden="true" />
                        <span>{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 text-xs font-mono text-[#5A6F63] tabular-nums">
                  Hospital Coordinates: {hospitalLocation.coordinatesText}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={hospitalLocation.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F4C36] hover:bg-[#0B3928] text-white text-sm font-medium transition-colors min-h-[42px]"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Google Maps</span>
                  </a>
                  <a
                    href={hospitalLocation.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#CBD7CE] bg-white hover:bg-[#FAFBF9] text-[#0F4C36] text-sm font-medium transition-colors min-h-[42px]"
                  >
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. MOSQUE & MADRASA */}
        <section id="mosque-madrasa" className="py-20 lg:py-24 bg-[#FAFBF9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-wider text-[#7F5D17] mb-2">
                07. Faith &amp; Religious Education
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F3B2A] leading-tight">
                Mosque &amp; Madrasa
              </h2>
              <p className="mt-3 text-base text-[#3D5247] leading-relaxed">
                Centers of daily prayer, reflection, and Islamic learning within Goth Chakar Khan
                Panhwar.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Dedicated Mosque Card */}
              <article className="rounded-2xl bg-white border border-[#DCE5DE] overflow-hidden flex flex-col">
                <div className="aspect-[16/10] w-full bg-[#E7F0EB] overflow-hidden">
                  <img
                    src="./assets/gallery/mosque-001.jpg"
                    alt="Goth Chakar Khan Panhwar Masjid courtyard and minaret"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-[#7F5D17] font-semibold mb-2">
                    <Building2 className="w-4 h-4" aria-hidden="true" />
                    <span>Mosque</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3B2A]">
                    Goth Chakar Khan Panhwar Masjid
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#3D5247] leading-relaxed flex-1">
                    Our village masjid serves as the spiritual heart of the community, welcoming
                    residents for daily prayers, congregational worship, and shared religious
                    gatherings.
                  </p>
                  <p className="mt-4 text-xs font-mono text-[#5A6F63] tabular-nums">
                    Coordinates: {mosqueLocation.coordinatesText}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={mosqueLocation.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F4C36] hover:bg-[#0B3928] text-white text-xs sm:text-sm font-medium transition-colors min-h-[40px]"
                    >
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open in Google Maps</span>
                    </a>
                    <a
                      href={mosqueLocation.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#CBD7CE] hover:bg-[#F3F7F4] text-[#0F4C36] text-xs sm:text-sm font-medium transition-colors min-h-[40px]"
                    >
                      <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>
              </article>

              {/* Dedicated Madrasa Card (Zero invented names or stats!) */}
              <article className="rounded-2xl bg-white border border-[#DCE5DE] overflow-hidden flex flex-col">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <MadrasaArchVisual />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-[#7F5D17] font-semibold mb-2">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Islamic Learning</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3B2A]">
                    Village Madrasa &amp; Religious Education
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#3D5247] leading-relaxed flex-1">
                    Alongside formal schooling, religious education holds an honored place in our
                    village. Our Madrasa supports Islamic learning, Quranic teaching, and moral
                    guidance rooted in faith, respect, and service to others.
                  </p>
                  <p className="mt-4 text-xs text-[#5A6F63]">
                    Additional verified details, timings, and photographs can be added once confirmed
                    by the village community.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 9. INTERACTIVE VILLAGE PHOTO GALLERY */}
        <VillageGallery />

        {/* 10. GOOGLE MAPS INTEGRATION */}
        <VillageMap />

        {/* 11. COMMUNITY DEVELOPMENT NEEDS */}
        <section id="development" className="py-20 lg:py-24 bg-[#F3F7F4] border-y border-[#DCE5DE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-wider text-[#7F5D17] mb-2">
                08. Community Development Needs
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F3B2A] leading-tight">
                Our Village, Our Future
              </h2>
              <p className="mt-4 text-base text-[#3D5247] leading-relaxed">
                With warmth, dignity, and hope for progress, we share the core infrastructure and
                public-service priorities that will strengthen daily life across Goth Chakar Khan
                Panhwar.
              </p>
            </div>

            <div className="divide-y divide-[#DCE5DE] border-y border-[#DCE5DE] bg-white rounded-2xl px-6 sm:px-8">
              {DEVELOPMENT_NEEDS.map((need) => (
                <div
                  key={need.index}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                >
                  <span className="md:col-span-1 text-xs font-semibold text-[#9F7520] tabular-nums">
                    {need.index}
                  </span>
                  <h3 className="md:col-span-4 font-serif text-xl sm:text-2xl font-semibold text-[#0F3B2A] leading-snug">
                    {need.title}
                  </h3>
                  <p className="md:col-span-7 text-sm sm:text-[15px] text-[#3D5247] leading-relaxed">
                    {need.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12. WEBSITE CREATOR & FAMILY HERITAGE */}
        <section id="creator" className="py-20 lg:py-24 bg-[#FAFBF9]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-white border border-[#DCE5DE] p-7 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="md:col-span-4">
                  <CreatorMonogram />
                </div>
                <div className="md:col-span-8">
                  <p className="text-xs font-semibold tracking-wider text-[#7F5D17] mb-2">
                    09. Website Creator &amp; Founder
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3B2A] leading-tight">
                    {VILLAGE_INFO.creator}
                  </h2>

                  <div className="mt-4 pt-4 border-t border-[#EDF2EE] space-y-1.5 text-sm text-[#283B32]">
                    <p>
                      <span className="font-semibold text-[#0F4C36]">Family Heritage:</span>{' '}
                      Grandson of (Late) Patail Muhammad Juman
                    </p>
                    <p className="md:pl-0">
                      Maternal Grandson of (Late) Patail Muhammad Uris Panhwer
                    </p>
                  </div>

                  <blockquote className="mt-6 pt-5 border-t border-[#DCE5DE] font-serif italic text-lg sm:text-xl text-[#283B32] leading-relaxed">
                    &ldquo;This website is created by Shahnawaz Panhwer, grandson of (Late) Patail
                    Muhammad Juman and maternal grandson of (Late) Patail Muhammad Uris Panhwer,
                    with the aim of introducing Goth Chakar Khan Panhwer to the world, preserving
                    its identity and heritage, and creating a digital platform for the
                    community.&rdquo;
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 13. CONTACT US — WHATSAPP & FACEBOOK INTEGRATION */}
        <section id="contact" className="py-20 lg:py-24 bg-[#F3F7F4] border-t border-[#DCE5DE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-wider text-[#7F5D17] mb-2">
                10. Contact Us
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F3B2A] leading-tight">
                Connect With Goth Chakar Khan Panhwar
              </h2>
              <p className="mt-3 text-base text-[#3D5247] leading-relaxed">
                Reach out directly using our official WhatsApp number or visit us on Facebook.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Official WhatsApp Contact Card */}
              <div className="rounded-2xl bg-white border border-[#DCE5DE] p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#25D366]/15 text-[#128C7E] flex items-center justify-center mb-5">
                    <WhatsAppIcon className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0F3B2A]">
                    WhatsApp Contact
                  </h3>
                  <p className="mt-2 text-sm text-[#3D5247] leading-relaxed">
                    Start a direct WhatsApp conversation for village information, community
                    questions, or sharing verified updates and photographs.
                  </p>
                  <p className="mt-4 text-lg font-semibold font-mono text-[#0F3B2A] tabular-nums">
                    {VILLAGE_INFO.contact.whatsappDisplay}
                  </p>
                </div>
                <a
                  href={VILLAGE_INFO.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact Us on WhatsApp at 03003603306"
                  className="mt-6 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EB858] text-[#052915] font-semibold text-sm sm:text-base transition-colors min-h-[48px]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Contact Us on WhatsApp</span>
                </a>
              </div>

              {/* Official Facebook Card */}
              <div className="rounded-2xl bg-white border border-[#DCE5DE] p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#1877F2]/12 text-[#1877F2] flex items-center justify-center mb-5">
                    <FacebookIcon className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0F3B2A]">
                    Facebook Page
                  </h3>
                  <p className="mt-2 text-sm text-[#3D5247] leading-relaxed">
                    Visit our official Facebook profile to stay connected with community news and
                    share Goth Chakar Khan Panhwar with family and friends worldwide.
                  </p>
                  <p className="mt-4 text-xs text-[#5A6F63] break-all">
                    {VILLAGE_INFO.contact.facebookUrl}
                  </p>
                </div>
                <a
                  href={VILLAGE_INFO.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Us on Facebook"
                  className="mt-6 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#1877F2] hover:bg-[#1464CC] text-white font-semibold text-sm sm:text-base transition-colors min-h-[48px]"
                >
                  <FacebookIcon className="w-5 h-5 shrink-0" />
                  <span>Visit Us on Facebook</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* GitHub Pages Source Package Download */}
            <div className="mt-8 rounded-2xl bg-white border border-[#DCE5DE] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F3B2A]">
                  GitHub Pages Project Archive
                </h3>
                <p className="mt-1 text-sm text-[#3D5247] leading-relaxed max-w-2xl">
                  Download the complete source archive ready for uploading to{' '}
                  <span className="font-mono text-xs">gothchakarkhanpanhwar.github.io</span>,
                  including SEO files, the Android photo-upload tutorial, and optional Supabase setup
                  instructions.
                </p>
              </div>
              <a
                href="./goth-chakar-khan-panhwar-website.zip"
                download="goth-chakar-khan-panhwar-website.zip"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F4C36] hover:bg-[#0B3928] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Source ZIP</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
