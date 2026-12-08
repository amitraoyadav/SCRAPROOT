import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  FileCheck2,
  Truck,
  Scale,
  MapPin,
  PhoneCall,
  MessageSquare,
  Mail,
  Clock,
  ChevronDown,
  BookOpen,
  ExternalLink,
  Recycle,
} from 'lucide-react';
import {
  PageId,
  PAGE_SEO_REGISTRY,
  SERVICE_BLUEPRINTS,
  LOCATION_BLUEPRINTS,
  REDESIGN_ARTICLES,
} from '../config/redesignData';
import { GUIDES_DATA } from '../config/seo30PagesData';
import {
  BusinessConfig,
  SERVICE_AREA_CARDS,
  buildWhatsAppLink,
  buildTelLink,
} from '../config/businessConfig';
import { ResilientImage } from './ResilientImage';
import { CompactEstimateCard } from './CompactEstimateCard';
import { SmartEnquiryWizard } from './SmartEnquiryWizard';
import { RedesignBookingPanel } from './RedesignBookingPanel';
import { RedesignTransparencyShowcase } from './RedesignTransparencyShowcase';
import { InteractiveProcessSection } from './InteractiveProcessSection';
import { CustomerTrustSection } from './CustomerTrustSection';
import { FaqSection } from './FaqSection';

interface RedesignSubpagesProps {
  pageId: PageId;
  config: BusinessConfig;
  onNavigatePage: (page: PageId, presetCategory?: string, presetCity?: string) => void;
  onOpenArticle: (slug: string) => void;
  onOpenGuide: (slug: string) => void;
  onUpdateMedia: (updates: Partial<BusinessConfig['mediaAssets']>) => void;
  bookingPresetCategory?: string;
  bookingPresetCity?: string;
}

export const RedesignSubpages: React.FC<RedesignSubpagesProps> = ({
  pageId,
  config,
  onNavigatePage,
  onOpenArticle,
  onOpenGuide,
  onUpdateMedia,
  bookingPresetCategory,
  bookingPresetCity,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [contactFormMode, setContactFormMode] = useState<'compact' | 'wizard' | 'direct'>('compact');
  const meta = PAGE_SEO_REGISTRY[pageId];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://scraproot.in/',
      },
      ...(meta.parentPage && meta.parentPage !== 'home'
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: PAGE_SEO_REGISTRY[meta.parentPage].label,
              item: `https://scraproot.in${PAGE_SEO_REGISTRY[meta.parentPage].canonicalPath}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: meta.label,
              item: `https://scraproot.in${meta.canonicalPath}`,
            },
          ]
        : [
            {
              '@type': 'ListItem',
              position: 2,
              name: meta.label,
              item: `https://scraproot.in${meta.canonicalPath}`,
            },
          ]),
    ],
  };

  const renderBreadcrumbBar = () => (
    <div className="bg-white border-b border-[#D9E2D9] py-3.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#77827A] overflow-x-auto">
          <button
            type="button"
            onClick={() => onNavigatePage('home')}
            className="inline-flex items-center gap-1 font-heading font-bold text-[#176B52] hover:underline cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          {meta.parentPage && meta.parentPage !== 'home' && (
            <>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigatePage(meta.parentPage!)}
                className="hover:text-[#18211D] cursor-pointer shrink-0"
              >
                {PAGE_SEO_REGISTRY[meta.parentPage].label}
              </button>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#18211D] truncate">{meta.label}</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigatePage('contact')}
          className="px-3.5 py-1.5 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-lg transition-colors cursor-pointer shrink-0"
        >
          Get Vehicle Estimate →
        </button>
      </div>
    </div>
  );

  // VEHICLE CATEGORY PAGES: Two-Wheeler, Bike, Scooty, Motorcycle, Car, Commercial Vehicle
  if (SERVICE_BLUEPRINTS[pageId]) {
    const bp = SERVICE_BLUEPRINTS[pageId];
    const relatedArticles = REDESIGN_ARTICLES.filter((a) =>
      bp.relatedArticleSlugs.includes(a.slug)
    );

    const categoryFaqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: bp.serviceFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    };

    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryFaqSchema) }}
        />
        {renderBreadcrumbBar()}

        {/* Compact Mobile-First Service Page Hero with Top Estimate Form */}
        <section className="bg-gradient-to-b from-[#072318] to-[#0B3829] text-white py-8 sm:py-12 border-b border-[#176B52]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-6 space-y-3.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-0.5 bg-[#C7F36B]" />
                <span className="font-mono-num text-[11px] font-bold tracking-widest uppercase text-[#C7F36B]">
                  {bp.kicker}
                </span>
              </div>
              <h1
                className="font-heading text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {bp.headline}
              </h1>
              <p className="font-heading text-sm sm:text-base font-bold text-[#C7F36B]">
                {bp.subheadline}
              </p>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                {bp.description}
              </p>

              <div className="grid grid-cols-3 divide-x divide-white/15 rounded-xl bg-[#061E14]/85 border border-white/15 py-2 px-1.5 text-center">
                <span className="font-heading text-[11px] font-bold text-white px-1">
                  ✓ Free Doorstep Pickup
                </span>
                <span className="font-heading text-[11px] font-bold text-white px-1">
                  ✓ Payment at Pickup
                </span>
                <span className="font-heading text-[11px] font-bold text-white px-1">
                  ✓ Transparent Valuation
                </span>
              </div>

              <div className="rounded-xl bg-[#0B3829]/90 border border-[#36A66A]/50 px-3.5 py-2.5 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#C7F36B] shrink-0" />
                <p className="text-xs text-white/95">
                  <strong className="text-[#C7F36B]">100% NO-MISUSE COMMITMENT:</strong> We do not
                  resell vehicle parts — not even tyres.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <CompactEstimateCard
                config={config}
                presetCategory={bp.bookingCategoryValue}
              />
            </div>
          </div>
        </section>

        {/* Sub-Navigation Switcher for All 6 Vehicle Category Pages */}
        <div className="bg-white border-b border-[#D9E2D9] py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto">
            {(
              [
                'two-wheeler-scrapping',
                'bike-scrapping',
                'scooty-scrapping',
                'motorcycle-scrapping',
              ] as PageId[]
            ).map((sid) => (
              <button
                key={sid}
                type="button"
                onClick={() => onNavigatePage(sid)}
                className={`px-4 py-2 text-xs font-heading font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sid === pageId
                    ? 'bg-[#102A24] text-[#C7F36B]'
                    : 'bg-[#F5F2E9] text-[#18211D] hover:bg-[#D9E2D9]'
                }`}
              >
                {PAGE_SEO_REGISTRY[sid].label}
              </button>
            ))}
          </div>
        </div>

        {/* Comprehensive Category Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 space-y-12 sm:space-y-14">
          {/* 1. Service Explanation & Models Covered */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="font-heading text-2xl font-bold text-[#18211D]">
                Why Choose SCRAP ROOT for {meta.label}
              </h2>
              <div className="space-y-4">
                {bp.keyBenefits.map((b) => (
                  <div
                    key={b.title}
                    className="p-5 rounded-xl bg-[#F5F2E9] border border-[#D9E2D9] space-y-1.5"
                  >
                    <h3 className="font-heading font-bold text-base text-[#18211D] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#36A66A] shrink-0" />
                      <span>{b.title}</span>
                    </h3>
                    <p className="text-sm text-[#77827A] leading-relaxed pl-6">{b.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#18211D] mb-4">
                  Models &amp; Vehicles Covered
                </h2>
                <ul className="space-y-2.5 text-sm text-[#18211D]">
                  {bp.vehiclesCovered.map((v) => (
                    <li key={v} className="flex items-start gap-2.5">
                      <span className="text-[#36A66A] font-bold">·</span>
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#102A24] text-white space-y-1.5">
                <p className="font-mono-num text-xs font-bold text-[#C7F36B]">
                  100% NO-MISUSE COMMITMENT
                </p>
                <p className="text-xs text-white/85 leading-relaxed">{bp.noMisuseStatement}</p>
              </div>
            </div>
          </div>

          {/* 2. Valuation Factors & Pickup Information */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 text-[#176B52]">
                <Scale className="w-5 h-5" />
                <h2 className="font-heading text-2xl font-bold text-[#18211D]">
                  How Valuation Is Determined
                </h2>
              </div>
              <p className="text-sm text-[#77827A] leading-relaxed">
                We never display fake instant quotes. Your {meta.label.toLowerCase()} offer is
                calculated transparently using these core factors:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bp.valuationFactors.map((vf) => (
                  <div
                    key={vf.factor}
                    className="p-4 rounded-xl bg-[#F5F2E9] border border-[#D9E2D9] space-y-1.5"
                  >
                    <h3 className="font-heading font-bold text-sm text-[#18211D]">{vf.factor}</h3>
                    <p className="text-xs text-[#77827A] leading-relaxed">{vf.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 text-[#176B52]">
                <Truck className="w-5 h-5" />
                <h2 className="font-heading text-2xl font-bold text-[#18211D]">
                  Doorstep Pickup Information
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-[#18211D]">
                {bp.pickupInfo.map((info) => (
                  <li key={info} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#36A66A] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{info}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3. Document Information & Process Explanation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-[#176B52]">
                <FileCheck2 className="w-5 h-5" />
                <h3 className="font-heading text-xl font-bold text-[#18211D]">
                  Document Information
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-[#18211D]">
                {bp.requiredDocuments.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#36A66A] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigatePage('certificate-video-proof')}
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#176B52] hover:underline cursor-pointer pt-1"
              >
                <span>See How Handover Records, CoD &amp; CVS Work</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-[#176B52]">
                <Recycle className="w-5 h-5" />
                <h3 className="font-heading text-xl font-bold text-[#18211D]">
                  6-Step Process Explanation
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#77827A] leading-relaxed">
                {bp.processSummary}
              </p>
              <button
                type="button"
                onClick={() => onNavigatePage('how-it-works')}
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#176B52] hover:underline cursor-pointer"
              >
                <span>Explore Interactive 6-Step Process Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 4. Category FAQs */}
          <div className="bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-heading text-2xl font-bold text-[#18211D]">
              Frequently Asked Questions — {meta.label}
            </h2>
            <div className="space-y-3">
              {bp.serviceFaqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="border border-[#D9E2D9] rounded-xl bg-[#F5F2E9]/50 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-heading font-bold text-sm sm:text-base text-[#18211D]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#176B52] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-2 text-sm text-[#77827A] border-t border-[#D9E2D9]/60">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5. Embedded Smart Vehicle Estimate Form */}
          <div id="category-estimate-form" className="scroll-mt-20">
            <SmartEnquiryWizard
              config={config}
              presetVehicleType={bp.bookingCategoryValue}
              onNavigatePrivacy={() => onNavigatePage('privacy-policy')}
            />
          </div>

          {/* 6. Related Journal Guides */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#18211D] mb-6">
              Related Guides from SCRAP ROOT Journal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((art) => (
                <article
                  key={art.slug}
                  className="bg-white border border-[#D9E2D9] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#176B52] mb-2">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{art.category}</span>
                    </div>
                    <h3 className="font-heading font-bold text-base text-[#18211D] mb-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#77827A] leading-relaxed mb-4">{art.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(art.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#176B52] hover:underline cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LOCATION PAGES: 8 Targeted Local SEO Pages + Greater Noida & Faridabad
  if (LOCATION_BLUEPRINTS[pageId]) {
    const loc = LOCATION_BLUEPRINTS[pageId];
    const relatedGuides = GUIDES_DATA.filter((g) => loc.relatedGuideSlugs.includes(g.slug));
    const locFaqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: loc.localFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    };

    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(locFaqSchema) }}
        />
        {renderBreadcrumbBar()}

        <section className="bg-gradient-to-b from-[#072318] to-[#0B3829] text-white py-8 sm:py-12 border-b border-[#176B52]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-6 space-y-3.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-0.5 bg-[#C7F36B]" />
                <span className="font-mono-num text-[11px] font-bold tracking-widest uppercase text-[#C7F36B]">
                  {loc.kicker}
                </span>
              </div>
              <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {loc.headline}
              </h1>
              <p className="font-heading text-sm sm:text-base font-bold text-[#C7F36B]">
                {loc.subheadline}
              </p>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                {loc.overview}
              </p>
              <ul className="space-y-1.5 text-xs text-white/90 pt-1">
                {loc.localHighlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C7F36B] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <CompactEstimateCard
                config={config}
                presetCategory={pageId === 'scooty-scrap-dealer-delhi' ? 'Scooty' : 'Bike'}
                presetCity={
                  loc.cityName.includes('Delhi') ||
                  loc.cityName.includes('Mayapuri') ||
                  loc.cityName.includes('Dwarka') ||
                  loc.cityName.includes('Najafgarh')
                    ? 'Delhi'
                    : loc.cityName
                }
              />
            </div>
          </div>
        </section>

        {/* Location Sub-Switcher Across All 10 Local SEO Pages */}
        <div className="bg-white border-b border-[#D9E2D9] py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto">
            {(
              [
                'delhi-scrapping',
                'scooty-scrap-dealer-delhi',
                'mayapuri-scrapping',
                'dwarka-scrapping',
                'najafgarh-scrapping',
                'noida-scrapping',
                'ghaziabad-scrapping',
                'gurugram-scrapping',
                'greater-noida-scrapping',
                'faridabad-scrapping',
              ] as PageId[]
            ).map((lid) => (
              <button
                key={lid}
                type="button"
                onClick={() => onNavigatePage(lid)}
                className={`px-3.5 py-2 text-xs font-heading font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lid === pageId
                    ? 'bg-[#102A24] text-[#C7F36B]'
                    : 'bg-[#F5F2E9] text-[#18211D] hover:bg-[#D9E2D9]'
                }`}
              >
                {PAGE_SEO_REGISTRY[lid].label}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 space-y-10">
          {/* Helpful Hindi / Hinglish Local Customer Tip */}
          <div className="bg-[#EFF9F2] border border-[#0D6838]/35 rounded-2xl p-5 space-y-1.5">
            <span className="font-mono-num text-[10px] font-bold uppercase text-[#0D6838]">
              LOCAL CUSTOMER GUIDE · HINDI / HINGLISH
            </span>
            <p className="text-xs sm:text-sm font-medium text-[#072318] leading-relaxed">
              {loc.hinglishTip}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#18211D]">
                Key Localities &amp; Sectors Covered in {loc.cityName}
              </h2>
              <ul className="space-y-3 text-sm text-[#18211D]">
                {loc.coveredAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#176B52] shrink-0 mt-0.5" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 p-4 rounded-xl bg-[#F5F2E9] border border-[#D9E2D9] text-xs sm:text-sm text-[#77827A]">
                <strong className="text-[#18211D]">Availability Confirmation Notice:</strong>{' '}
                {loc.schedulingNote}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#18211D] mb-3">
                  Two-Wheeler Categories Served in {loc.cityName}
                </h2>
                <div className="space-y-2.5">
                  {(
                    [
                      'bike-scrapping',
                      'scooty-scrapping',
                      'motorcycle-scrapping',
                    ] as PageId[]
                  ).map((sid) => (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => onNavigatePage(sid)}
                      className="w-full p-3.5 rounded-xl bg-[#F5F2E9] hover:bg-[#D9E2D9]/60 border border-[#D9E2D9] flex items-center justify-between text-left transition-colors cursor-pointer"
                    >
                      <span className="font-heading font-bold text-sm text-[#18211D]">
                        {PAGE_SEO_REGISTRY[sid].label}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#176B52]" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#D9E2D9]">
                <h3 className="font-heading text-base font-bold text-[#18211D] mb-2.5">
                  Essential Regulatory &amp; Document Guides
                </h3>
                <div className="space-y-2">
                  {relatedGuides.map((g) => (
                    <button
                      key={g.slug}
                      type="button"
                      onClick={() => onOpenGuide(g.slug)}
                      className="w-full p-3 rounded-xl bg-[#EFF9F2] hover:bg-[#E2F4E7] border border-[#CBE5D4] flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="font-heading text-xs font-bold text-[#072318]">
                        {g.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Local FAQs Accordion */}
          <div className="bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-heading text-2xl font-bold text-[#18211D]">
              Frequently Asked Questions — {meta.label}
            </h2>
            <div className="space-y-3">
              {loc.localFaqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="border border-[#D9E2D9] rounded-xl bg-[#F5F2E9]/50 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <h3 className="font-heading font-bold text-sm sm:text-base text-[#18211D]">
                        {faq.q}
                      </h3>
                      <ChevronDown
                        className={`w-4 h-4 text-[#176B52] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-2 text-sm text-[#77827A] border-t border-[#D9E2D9]/60">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div id="location-estimate-form" className="scroll-mt-20">
            <SmartEnquiryWizard
              config={config}
              presetCity={
                loc.cityName.includes('Delhi') ||
                loc.cityName.includes('Mayapuri') ||
                loc.cityName.includes('Dwarka') ||
                loc.cityName.includes('Najafgarh')
                  ? 'Delhi'
                  : loc.cityName
              }
              onNavigatePrivacy={() => onNavigatePage('privacy-policy')}
            />
          </div>
        </div>
      </div>
    );
  }

  // PAGE 2: About SCRAP ROOT
  if (pageId === 'about') {
    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {renderBreadcrumbBar()}

        <section className="bg-[#102A24] text-white py-14 sm:py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-0.5 bg-[#C7F36B]" />
              <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#C7F36B]">
                ABOUT SCRAP ROOT · E-114, MAYAPURI, NEW DELHI
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
              THE SMARTER WAY TO RETIRE YOUR VEHICLE.
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              SCRAP ROOT is a premium, transparent, and responsible two-wheeler scrapping company
              accepting bike, scooty, scooter, and motorcycle enquiries across Delhi NCR from our
              headquarters at E-114, Mayapuri, New Delhi.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#D9E2D9] rounded-2xl p-7 space-y-3">
              <span className="font-mono-num text-xs font-bold text-[#176B52]">01 · OUR MISSION</span>
              <h2 className="font-heading text-xl font-bold text-[#18211D]">
                Responsible Two-Wheeler Retirement
              </h2>
              <p className="text-sm text-[#77827A] leading-relaxed">
                We replace informal cash-only handovers with a structured doorstep experience—giving
                bike, scooty, and motorcycle owners fair value and documented peace of mind.
              </p>
            </div>
            <div className="bg-white border border-[#D9E2D9] rounded-2xl p-7 space-y-3">
              <span className="font-mono-num text-xs font-bold text-[#176B52]">
                02 · OUR COMMITMENT
              </span>
              <h2 className="font-heading text-xl font-bold text-[#18211D]">
                100% No-Misuse Commitment
              </h2>
              <p className="text-sm text-[#77827A] leading-relaxed">
                &ldquo;We do not resell or misuse vehicle parts. Even tyres are not sold.&rdquo; We
                never fabricate government approvals, certificates, or reviews.
              </p>
            </div>
            <div className="bg-white border border-[#D9E2D9] rounded-2xl p-7 space-y-3">
              <span className="font-mono-num text-xs font-bold text-[#176B52]">
                03 · OUR PRESENCE
              </span>
              <h2 className="font-heading text-xl font-bold text-[#18211D]">
                E-114, Mayapuri &amp; Delhi NCR
              </h2>
              <p className="text-sm text-[#77827A] leading-relaxed">
                Anchored at E-114, Mayapuri, New Delhi, our pickup teams serve confirmed zones
                across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.
              </p>
            </div>
          </div>

          <CustomerTrustSection
            config={config}
            onStartEstimate={() => onNavigatePage('contact')}
          />
        </div>
      </div>
    );
  }

  // PAGE 3: Our Services (Overview Hub)
  if (pageId === 'services') {
    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {renderBreadcrumbBar()}

        <section className="bg-[#102A24] text-white py-14 sm:py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-0.5 bg-[#C7F36B]" />
              <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#C7F36B]">
                OUR SERVICES · DELHI NCR
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
              TWO-WHEELER SCRAPPING SERVICES.
            </h1>
            <p className="text-base sm:text-lg text-white/85 max-w-2xl">
              SCRAP ROOT specialises exclusively in two-wheeler scrapping—bikes, scooties, scooters,
              and motorcycles—across Delhi NCR with free doorstep pickup, payment at pickup, and a
              100% No-Misuse Commitment.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.values(SERVICE_BLUEPRINTS).map((bp) => (
            <div
              key={bp.pageId}
              className="bg-white border border-[#D9E2D9] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full bg-[#102A24]">
                  <ResilientImage
                    src={bp.heroImage}
                    alt={bp.headline}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="font-mono-num text-[11px] font-bold text-[#176B52] uppercase">
                    {bp.kicker}
                  </span>
                  <h2 className="font-heading text-xl font-bold text-[#18211D] mt-1 mb-2">
                    {PAGE_SEO_REGISTRY[bp.pageId].label}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#77827A] leading-relaxed">
                    {bp.description}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-3 border-t border-[#D9E2D9]/60 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onNavigatePage(bp.pageId)}
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#176B52] hover:underline cursor-pointer"
                >
                  <span>Explore Category</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact', bp.bookingCategoryValue)}
                  className="px-4 py-2 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] rounded-xl cursor-pointer"
                >
                  Get Estimate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // PAGE 9: How It Works (6-Step Interactive Experience)
  if (pageId === 'how-it-works') {
    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {renderBreadcrumbBar()}
        <InteractiveProcessSection
          config={config}
          onStartQuote={() => onNavigatePage('contact')}
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <SmartEnquiryWizard
            config={config}
            onNavigatePrivacy={() => onNavigatePage('privacy-policy')}
          />
        </div>
      </div>
    );
  }

  // PAGE 10: Our No-Misuse Commitment
  if (pageId === 'no-misuse-commitment') {
    return (
      <div className="bg-[#102A24] text-white min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {renderBreadcrumbBar()}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-0.5 bg-[#C7F36B]" />
                <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#C7F36B]">
                  100% NO-MISUSE COMMITMENT.
                </span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
                YOUR VEHICLE&apos;S JOURNEY ENDS.
                <span className="block text-[#C7F36B] mt-1">ITS PARTS ARE NOT RESOLD.</span>
              </h1>
              <div className="p-4 rounded-xl bg-white/5 border border-[#C7F36B]/40">
                <p className="font-heading text-base sm:text-lg font-bold text-[#C7F36B]">
                  &ldquo;We do not resell or misuse vehicle parts. Even tyres are not sold.&rdquo;
                </p>
              </div>
              <p className="text-base text-white/85 leading-relaxed">
                When you retire an old vehicle with SCRAP ROOT, our priority is protecting you from
                the risks of unauthorised road reuse or illegal spare-part circulation.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[4/3]">
                <ResilientImage
                  src={config.mediaAssets.noMisuseImage}
                  alt="Responsible industrial vehicle dismantling and recycling"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Animated 4-Stage Visual Flow: Old vehicle → Secure handover → Responsible processing → Material recovery */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0B3829] border border-white/15 space-y-6">
            <span className="font-mono-num text-xs font-bold text-[#C7F36B] uppercase">
              END-TO-END DECOMMISSIONING CHAIN
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  stage: '01',
                  title: 'Old two-wheeler',
                  desc: 'Retired bike, scooty, or motorcycle ready for permanent retirement.',
                },
                {
                  stage: '02',
                  title: 'Secure handover',
                  desc: 'Doorstep identity check, chassis logging & written acknowledgement.',
                },
                {
                  stage: '03',
                  title: 'Responsible processing',
                  desc: 'Depollution & dismantling—no parts or tyres resold.',
                },
                {
                  stage: '04',
                  title: 'Material recovery',
                  desc: 'Separated raw metals routed through the recycling chain.',
                },
              ].map((item) => (
                <div
                  key={item.stage}
                  className="p-5 rounded-xl bg-[#102A24] border border-white/15 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-xs font-bold text-[#C7F36B]">
                      STAGE {item.stage}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C7F36B] animate-pulse-flow" />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-white">{item.title}</h2>
                  <p className="text-xs text-white/75 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5 Core Commitments */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'We do not resell vehicle parts',
                desc: 'Engines, chassis frames, gearboxes, and structural components are never sold as second-hand spare parts.',
              },
              {
                title: 'We do not sell tyres',
                desc: 'Even used tyres are excluded from resale so no component of your vehicle re-enters road circulation.',
              },
              {
                title: 'No unauthorised component reuse',
                desc: 'Strict custody logging prevents unauthorised repairs or illegal re-registration of retired vehicles.',
              },
              {
                title: 'Responsible recycling chain',
                desc: 'Vehicles are processed for material recovery through the applicable dismantling and recycling chain.',
              },
              {
                title: 'Open customer communication',
                desc: 'Customers can ask our team about the handling and processing journey at any stage.',
              },
            ].map((c) => (
              <div
                key={c.title}
                className="bg-white/5 border border-white/15 rounded-2xl p-6 space-y-2.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#C7F36B]" />
                <h3 className="font-heading text-lg font-bold text-white">{c.title}</h3>
                <p className="text-sm text-white/80 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // PAGE 11: Certificate & Video Proof
  if (pageId === 'certificate-video-proof') {
    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {renderBreadcrumbBar()}
        <RedesignTransparencyShowcase
          config={config}
          onUpdateMedia={onUpdateMedia}
          onNavigateFaq={() => onNavigatePage('faqs')}
        />
      </div>
    );
  }

  // PAGE 12: Service Areas (All 10 Delhi NCR Areas + 6 City Pages)
  if (pageId === 'service-areas') {
    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {renderBreadcrumbBar()}
        <section className="bg-[#102A24] text-white py-14 sm:py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-0.5 bg-[#C7F36B]" />
              <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#C7F36B]">
                DELHI NCR SERVICE AREA EXPERIENCE
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
              SERVICE AREAS ACROSS DELHI NCR.
            </h1>
            <p className="text-base sm:text-lg text-white/85 max-w-2xl">
              Operating from E-114, Mayapuri, New Delhi, we coordinate free doorstep pickup across
              confirmed zones in Delhi, Mayapuri, Dwarka, Najafgarh, Uttam Nagar, Noida, Greater
              Noida, Gurugram, Ghaziabad, and Faridabad.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-14">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#18211D] mb-6">
              10 Key Delhi NCR Service Hubs &amp; Localities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICE_AREA_CARDS.map((card) => (
                <div
                  key={card.area}
                  className="bg-white border border-[#D9E2D9] rounded-2xl p-6 flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono-num text-[11px] font-bold text-[#176B52] uppercase">
                        {card.region}
                      </span>
                      <span className="text-[10px] font-mono-num font-bold px-2.5 py-0.5 rounded bg-[#F5F2E9] text-[#18211D] border border-[#D9E2D9]">
                        {card.status}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#18211D] mb-1.5">
                      {card.area}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77827A] leading-relaxed">
                      {card.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D9E2D9]/60 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigatePage(card.pageId as PageId)}
                      className="text-xs font-heading font-bold text-[#176B52] hover:underline cursor-pointer"
                    >
                      Location Guide →
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigatePage('contact', undefined, card.area)}
                      className="px-3.5 py-2 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl cursor-pointer"
                    >
                      Check Pickup Availability
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PAGE 20: FAQs (Searchable Knowledge Centre)
  if (pageId === 'faqs') {
    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {renderBreadcrumbBar()}
        <FaqSection config={config} isStandalonePage />
      </div>
    );
  }

  // PAGE 21: Contact & Smart Vehicle Estimate Experience
  if (pageId === 'contact') {
    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {renderBreadcrumbBar()}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
          {/* Mode Switcher: Compact Quick Estimate vs 6-Step Smart Estimate vs Single-Page Form */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#D9E2D9] rounded-2xl p-4 sm:p-5">
            <div>
              <span className="font-mono-num text-xs font-bold text-[#0D6838] uppercase">
                ENQUIRY &amp; PICKUP BOOKING DESK
              </span>
              <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#102A24]">
                Get a Free Vehicle Estimate or Book Doorstep Pickup
              </h1>
            </div>
            <div className="inline-flex rounded-xl bg-[#F5F2E9] p-1 border border-[#D9E2D9] self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setContactFormMode('compact')}
                className={`px-3 py-2 text-xs font-heading font-bold rounded-lg transition-colors cursor-pointer ${
                  contactFormMode === 'compact'
                    ? 'bg-[#072318] text-[#C7F36B]'
                    : 'text-[#18211D] hover:text-[#0D6838]'
                }`}
              >
                Quick Estimate
              </button>
              <button
                type="button"
                onClick={() => setContactFormMode('wizard')}
                className={`px-3 py-2 text-xs font-heading font-bold rounded-lg transition-colors cursor-pointer ${
                  contactFormMode === 'wizard'
                    ? 'bg-[#072318] text-[#C7F36B]'
                    : 'text-[#18211D] hover:text-[#0D6838]'
                }`}
              >
                6-Step Wizard
              </button>
              <button
                type="button"
                onClick={() => setContactFormMode('direct')}
                className={`px-3 py-2 text-xs font-heading font-bold rounded-lg transition-colors cursor-pointer ${
                  contactFormMode === 'direct'
                    ? 'bg-[#072318] text-[#C7F36B]'
                    : 'text-[#18211D] hover:text-[#0D6838]'
                }`}
              >
                Full Form
              </button>
            </div>
          </div>

          {contactFormMode === 'compact' ? (
            <div className="max-w-xl mx-auto">
              <CompactEstimateCard
                config={config}
                presetCategory={bookingPresetCategory}
                presetCity={bookingPresetCity}
                onOpenDetailedWizard={() => setContactFormMode('wizard')}
              />
            </div>
          ) : contactFormMode === 'wizard' ? (
            <div className="max-w-3xl mx-auto">
              <SmartEnquiryWizard
                config={config}
                presetVehicleType={bookingPresetCategory}
                presetCity={bookingPresetCity}
                onNavigatePrivacy={() => onNavigatePage('privacy-policy')}
              />
            </div>
          ) : (
            <RedesignBookingPanel
              config={config}
              presetCategory={bookingPresetCategory}
              presetCity={bookingPresetCity}
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-[#D9E2D9] rounded-2xl overflow-hidden">
            <div className="lg:col-span-5 p-6 sm:p-8 space-y-4">
              <span className="font-mono-num text-xs font-bold text-[#176B52] uppercase">
                MAIN OFFICE · DELHI NCR
              </span>
              <h2 className="font-heading text-2xl font-bold text-[#18211D]">
                SCRAP ROOT — E-114, Mayapuri, New Delhi
              </h2>
              <div className="space-y-3 text-sm text-[#18211D] pt-2">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#176B52] shrink-0 mt-1" />
                  <span>{config.officeAddress}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <PhoneCall className="w-4 h-4 text-[#176B52] shrink-0" />
                  <a href={buildTelLink(config.phoneDial)} className="hover:underline">
                    {config.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#176B52] shrink-0" />
                  <span>{config.whatsappDisplay}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#176B52] shrink-0" />
                  <span>{config.emailDisplay}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#176B52] shrink-0" />
                  <span>{config.workingHours}</span>
                </p>
              </div>
              <div className="pt-3">
                <a
                  href={config.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-heading font-bold text-white bg-[#102A24] rounded-xl"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#C7F36B]" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-7 min-h-[300px] bg-neutral-200">
              <iframe
                src={config.googleMapsEmbedUrl}
                title="SCRAP ROOT Main Office E-114 Mayapuri New Delhi"
                className="w-full h-full min-h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PAGES 22 & 23: Privacy Policy & Terms and Conditions
  return (
    <div className="bg-[#F5F2E9] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {renderBreadcrumbBar()}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-10 space-y-6">
          <h1 className="font-heading text-3xl font-bold text-[#18211D]">{meta.label}</h1>
          {pageId === 'privacy-policy' ? (
            <div className="space-y-4 text-sm sm:text-base text-[#77827A] leading-relaxed">
              <p>
                <strong className="text-[#18211D]">1. Information Collected:</strong> SCRAP ROOT
                collects only the contact and vehicle details you voluntarily submit when requesting
                a vehicle estimate or scheduling doorstep pickup across Delhi NCR. We do not demand
                Aadhaar or sensitive identity document uploads at the initial estimate stage.
              </p>
              <p>
                <strong className="text-[#18211D]">2. Purpose of Collection:</strong> Your name,
                10-digit mobile number, vehicle particulars, and pickup locality are used strictly
                to communicate your valuation offer, verify ownership eligibility at pickup,
                schedule collection, and issue handover documentation.
              </p>
              <p>
                <strong className="text-[#18211D]">3. Zero Third-Party Sale of Data:</strong> We
                never sell or rent customer contact numbers to third-party telemarketers.
              </p>
              <p>
                <strong className="text-[#18211D]">4. Office Contact:</strong> SCRAP ROOT, E-114,
                Mayapuri, New Delhi, India.
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm sm:text-base text-[#77827A] leading-relaxed">
              <p>
                <strong className="text-[#18211D]">1. Ownership Verification:</strong> All vehicles
                handed over to SCRAP ROOT must belong to the registered owner or an authorised
                representative supported by valid ownership and identity documents.
              </p>
              <p>
                <strong className="text-[#18211D]">2. Valuation &amp; Payment at Pickup:</strong>{' '}
                Final scrap valuation is mutually agreed upon based on vehicle model, condition,
                completeness, documents, and location. Payment is completed at pickup after final
                agreement.
              </p>
              <p>
                <strong className="text-[#18211D]">3. 100% No-Misuse Commitment:</strong> We do not
                resell or misuse vehicle parts. Even tyres are not sold. Vehicles collected for
                scrapping are routed through the applicable processing chain for material recovery.
              </p>
              <p>
                <strong className="text-[#18211D]">4. Documentation Roles:</strong> SCRAP ROOT
                issues a written Vehicle Handover Acknowledgement at pickup. Statutory Certificate
                of Deposit (CoD) and Certificate of Vehicle Scrapping (CVS) documents, where
                applicable, are issued through the designated authorised Registered Vehicle
                Scrapping Facility (RVSF).
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
