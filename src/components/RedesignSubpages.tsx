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
  AlertTriangle,
  SlidersHorizontal,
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
  TWO_WHEELER_MODEL_PROFILES,
  trackScrapRootConversion,
} from '../config/seoMasterCommandData';
import {
  findModelProfileBySlug,
  trackGA4Event,
} from '../config/finalSeoEngineData';
import {
  BusinessConfig,
  VerifiedCustomerReview,
  SERVICE_AREA_CARDS,
  buildWhatsAppLink,
  buildTelLink,
} from '../config/businessConfig';
import {
  CustomerReviewSubmissionResult,
  submitCustomerReviewToGoogleSheets,
} from '../config/googleSheetsEnquiryService';
import { NCR_282_LOCATION_DATABASE } from '../config/masterNcr240LocationStrategy';
import { PRIORITY_MODEL_DETAIL_PAGES } from '../config/indiaVehicleCatalogueData';
import {
  BRAND_SEO_PAGES,
  findLocalNcrBriefByPageId,
} from '../config/phase2VehicleSeoData';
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
  onNavigatePath?: (path: string) => void;
  onOpenArticle: (slug: string) => void;
  onOpenGuide: (slug: string) => void;
  onUpdateMedia: (updates: Partial<BusinessConfig['mediaAssets']>) => void;
  bookingPresetCategory?: string;
  bookingPresetCity?: string;
  activeModelSlug?: string | null;
  onOpenModel?: (slug: string | null) => void;
  reviews?: VerifiedCustomerReview[];
  onOpenConsentPreferences?: () => void;
}

export const RedesignSubpages: React.FC<RedesignSubpagesProps> = ({
  pageId,
  config,
  onNavigatePage,
  onNavigatePath,
  onOpenArticle,
  onOpenGuide,
  onUpdateMedia,
  bookingPresetCategory,
  bookingPresetCity,
  activeModelSlug,
  onOpenModel,
  reviews = [],
  onOpenConsentPreferences,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [contactFormMode, setContactFormMode] = useState<'compact' | 'wizard' | 'direct'>('compact');
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string>('All');
  const [selectedModelSlug, setSelectedModelSlug] = useState<string | null>(null);
  const [fbName, setFbName] = useState('');
  const [fbVehicle, setFbVehicle] = useState('');
  const [fbLocality, setFbLocality] = useState('');
  const [fbMessage, setFbMessage] = useState('');
  const [fbPermission, setFbPermission] = useState(false);
  const [fbHoneypot, setFbHoneypot] = useState('');
  const [fbSubmitting, setFbSubmitting] = useState(false);
  const [fbError, setFbError] = useState('');
  const [fbResult, setFbResult] = useState<CustomerReviewSubmissionResult | null>(null);
  const [ncrRegionFilter, setNcrRegionFilter] = useState<string>('All');
  const [ncrStatusFilter, setNcrStatusFilter] = useState<string>('All');
  const [ncrSearchQuery, setNcrSearchQuery] = useState<string>('');
  const meta = PAGE_SEO_REGISTRY[pageId];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://scraproot.com/',
      },
      ...(meta.parentPage && meta.parentPage !== 'home'
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: PAGE_SEO_REGISTRY[meta.parentPage].label,
              item: `https://scraproot.com${PAGE_SEO_REGISTRY[meta.parentPage].canonicalPath}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: meta.label,
              item: `https://scraproot.com${meta.canonicalPath}`,
            },
          ]
        : [
            {
              '@type': 'ListItem',
              position: 2,
              name: meta.label,
              item: `https://scraproot.com${meta.canonicalPath}`,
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

    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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

        {/* Sub-Navigation Switcher for All Service & Price Guide Pages */}
        <div className="bg-white border-b border-[#D9E2D9] py-2.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1.5 overflow-x-auto">
            {(
              [
                'two-wheeler-scrapping',
                'bike-scrapping',
                'scooty-scrapping',
                'motorcycle-scrapping',
                'scooter-recycling',
                'old-vehicle-pickup',
                'bike-scrap-price-guide',
                'scooty-scrap-price-guide',
                'model-guides',
              ] as PageId[]
            ).map((sid) => (
              <button
                key={sid}
                type="button"
                onClick={() => onNavigatePage(sid)}
                className={`px-3 py-1.5 text-[11px] font-heading font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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
                presetCategory={
                  pageId === 'scooty-scrap-dealer-delhi' ||
                  pageId === 'scooty-scrapping-noida' ||
                  pageId === 'scooty-scrapping-ghaziabad' ||
                  pageId === 'scooty-scrapping-gurugram'
                    ? 'Scooty'
                    : 'Bike'
                }
                presetCity={
                  loc.cityName.includes('Delhi') ||
                  loc.cityName.includes('Mayapuri') ||
                  loc.cityName.includes('Dwarka') ||
                  loc.cityName.includes('Najafgarh') ||
                  loc.cityName.includes('Uttam Nagar')
                    ? 'Delhi'
                    : loc.cityName.includes('Noida') && !loc.cityName.includes('Greater')
                    ? 'Noida'
                    : loc.cityName.includes('Ghaziabad') || loc.cityName.includes('Indirapuram')
                    ? 'Ghaziabad'
                    : loc.cityName.includes('Gurugram')
                    ? 'Gurugram'
                    : loc.cityName
                }
              />
            </div>
          </div>
        </section>

        {/* Location Sub-Switcher Across All 15 City & Local SEO Pages */}
        <div className="bg-white border-b border-[#D9E2D9] py-2.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1.5 overflow-x-auto">
            {(
              [
                'delhi-scrapping',
                'scooty-scrap-dealer-delhi',
                'mayapuri-scrapping',
                'dwarka-scrapping',
                'najafgarh-scrapping',
                'uttam-nagar-scrapping',
                'noida-scrapping',
                'scooty-scrapping-noida',
                'greater-noida-scrapping',
                'ghaziabad-scrapping',
                'scooty-scrapping-ghaziabad',
                'indirapuram-scrapping',
                'gurugram-scrapping',
                'scooty-scrapping-gurugram',
                'faridabad-scrapping',
              ] as PageId[]
            ).map((lid) => (
              <button
                key={lid}
                type="button"
                onClick={() => onNavigatePage(lid)}
                className={`px-3 py-1.5 text-[11px] font-heading font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                    <a
                      key={g.slug}
                      href={`/guides/${g.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenGuide(g.slug);
                      }}
                      className="w-full p-3 rounded-xl bg-[#EFF9F2] hover:bg-[#E2F4E7] border border-[#CBE5D4] flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="font-heading text-xs font-bold text-[#072318]">
                        {g.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Phase 2: Unique Local RTO, Dispatch Corridor & Parking Brief (Non-Doorway Local Relevance) */}
          {(() => {
            const localBrief = findLocalNcrBriefByPageId(pageId);
            if (!localBrief) return null;
            return (
              <div className="bg-white border border-[#CBE5D4] rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#E2EFE6]">
                  <div>
                    <span className="font-mono-num text-[10px] font-bold uppercase tracking-wider text-[#0D6838]">
                      LOCAL DISPATCH &amp; RTO CONTEXT · {localBrief.areaLabel}
                    </span>
                    <h2 className="font-heading text-xl font-bold text-[#072318] mt-0.5">
                      Pickup Logistics &amp; RTO Overview for {localBrief.areaLabel}
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-[#4F6659]">
                    Dispatched from E-114, Mayapuri, New Delhi
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-xl bg-[#FAFDFB] border border-[#E2EFE6] space-y-1">
                    <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0D6838]">
                      RTO Jurisdiction &amp; Series Context
                    </h3>
                    <p className="text-[#2E4A3B] leading-relaxed">
                      {localBrief.rtoJurisdictionNote}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAFDFB] border border-[#E2EFE6] space-y-1">
                    <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0D6838]">
                      Mayapuri Pickup Dispatch Route
                    </h3>
                    <p className="text-[#2E4A3B] leading-relaxed">
                      {localBrief.dispatchCorridor}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAFDFB] border border-[#E2EFE6] space-y-1">
                    <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0D6838]">
                      Common Two-Wheelers Retired Here
                    </h3>
                    <p className="text-[#2E4A3B] leading-relaxed">
                      {localBrief.commonVehicleMix}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAFDFB] border border-[#E2EFE6] space-y-1">
                    <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#0D6838]">
                      Basement, RWA &amp; Non-Running Recovery
                    </h3>
                    <p className="text-[#2E4A3B] leading-relaxed">
                      {localBrief.parkingAndRecoveryTip}
                    </p>
                  </div>
                </div>

                {/* Crawlable Brand Hubs & Priority Model Links for Local + Brand/Model SEO */}
                <div className="pt-4 border-t border-[#E2EFE6] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-sm font-bold text-[#072318]">
                      Brand &amp; Popular Model Scrapping Pages Serving {localBrief.areaLabel}
                    </h3>
                    <a
                      href="/bike-scooty-models"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigatePath) onNavigatePath('/bike-scooty-models');
                        else onNavigatePage('bike-scooty-models');
                      }}
                      className="text-xs font-heading font-bold text-[#0D6838] hover:underline"
                    >
                      Search All 2009–2021 Models →
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs">
                    {BRAND_SEO_PAGES.map((bp) => (
                      <a
                        key={bp.path}
                        href={bp.path}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onNavigatePath) onNavigatePath(bp.path);
                          else onNavigatePage('bike-scooty-models');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#FAFDFB] hover:bg-[#E6F7EB] border border-[#CBE5D4] font-heading font-bold text-[#072318] transition-colors"
                      >
                        {bp.brand} Scrap →
                      </a>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
                    {PRIORITY_MODEL_DETAIL_PAGES.slice(0, 6).map((pm) => (
                      <a
                        key={pm.path}
                        href={pm.path}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onNavigatePath) onNavigatePath(pm.path);
                          else onNavigatePage('bike-scooty-models');
                        }}
                        className="p-2.5 rounded-xl bg-[#F4FBF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] font-heading font-bold text-[#072318] flex items-center justify-between"
                      >
                        <span>
                          {pm.modelName} Scrap in {localBrief.areaLabel}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Phase 4 Crawlable Internal Links: Model Guides, Price Guides, Related City Pages & Blog Articles */}
          <div className="bg-white border border-[#D9E2D9] rounded-2xl p-5 sm:p-6 space-y-3">
            <h2 className="font-heading text-base sm:text-lg font-bold text-[#102A24]">
              Explore {loc.cityName} Two-Wheeler Model Valuation, Price Guides &amp; Resources
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              <a
                href="/guides/bike-scrap-price-guide"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('bike-scrap-price-guide');
                }}
                className="p-2.5 rounded-xl bg-[#F5F2E9] hover:bg-[#E6F7EB] border border-[#D9E2D9] font-heading font-bold text-[#072318] flex items-center justify-between"
              >
                <span>Old Bike Scrap Price Guide in {loc.cityName}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
              </a>
              <a
                href="/guides/scooty-scrap-price-guide"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('scooty-scrap-price-guide');
                }}
                className="p-2.5 rounded-xl bg-[#F5F2E9] hover:bg-[#E6F7EB] border border-[#D9E2D9] font-heading font-bold text-[#072318] flex items-center justify-between"
              >
                <span>Scooty Scrap Price &amp; Valuation Factors</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
              </a>
              <a
                href="/models/honda-activa-scrapping"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenModel) onOpenModel('honda-activa-scrapping');
                  else onNavigatePage('model-guides');
                }}
                className="p-2.5 rounded-xl bg-[#F5F2E9] hover:bg-[#E6F7EB] border border-[#D9E2D9] font-heading font-bold text-[#072318] flex items-center justify-between"
              >
                <span>Honda Activa Scrapping Guide</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
              </a>
              <a
                href="/models/hero-splendor-scrapping"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenModel) onOpenModel('hero-splendor-scrapping');
                  else onNavigatePage('model-guides');
                }}
                className="p-2.5 rounded-xl bg-[#F5F2E9] hover:bg-[#E6F7EB] border border-[#D9E2D9] font-heading font-bold text-[#072318] flex items-center justify-between"
              >
                <span>Hero Splendor Scrap Valuation Guide</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
              </a>
              <a
                href="/models/bajaj-pulsar-scrapping"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenModel) onOpenModel('bajaj-pulsar-scrapping');
                  else onNavigatePage('model-guides');
                }}
                className="p-2.5 rounded-xl bg-[#F5F2E9] hover:bg-[#E6F7EB] border border-[#D9E2D9] font-heading font-bold text-[#072318] flex items-center justify-between"
              >
                <span>Bajaj Pulsar Scrapping &amp; Pickup</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
              </a>
              <a
                href="/models/tvs-jupiter-scrapping"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenModel) onOpenModel('tvs-jupiter-scrapping');
                  else onNavigatePage('model-guides');
                }}
                className="p-2.5 rounded-xl bg-[#F5F2E9] hover:bg-[#E6F7EB] border border-[#D9E2D9] font-heading font-bold text-[#072318] flex items-center justify-between"
              >
                <span>TVS Jupiter Scooter Scrapping Guide</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
              </a>
              <a
                href="/blog/how-bike-scrapping-works-in-delhi"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle('how-bike-scrapping-works-in-delhi');
                }}
                className="p-2.5 rounded-xl bg-[#F5F2E9] hover:bg-[#E6F7EB] border border-[#D9E2D9] font-heading font-bold text-[#072318] flex items-center justify-between"
              >
                <span>How Two-Wheeler Scrapping Works in Delhi NCR</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
              </a>
              <a
                href="/blog/bike-scrap-value-calculation-factors"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle('bike-scrap-value-calculation-factors');
                }}
                className="p-2.5 rounded-xl bg-[#F5F2E9] hover:bg-[#E6F7EB] border border-[#D9E2D9] font-heading font-bold text-[#072318] flex items-center justify-between"
              >
                <span>Bike &amp; Scooty Scrap Value Calculation Factors</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
              </a>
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
          isStandalonePage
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
              confirmed zones in Delhi, Dwarka, Najafgarh, Janakpuri, Uttam Nagar, Rohini, Mayapuri,
              Noida, Greater Noida, Gurgaon (Gurugram), Ghaziabad, and Faridabad.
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

          {/* 289-Location Delhi NCR Hub-and-Cluster Coverage Directory */}
          <div className="mt-12 bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#D9E2D9] pb-5">
              <div className="space-y-1.5 max-w-2xl">
                <span className="inline-block font-mono-num text-[11px] font-bold uppercase tracking-wider text-[#176B52] bg-[#F5F2E9] px-2.5 py-1 rounded">
                  Anti-Doorway Hub-and-Cluster Directory • {NCR_282_LOCATION_DATABASE.length} Candidate Localities
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#18211D]">
                  Delhi NCR &amp; Surrounding Regions Locality Lookup
                </h2>
                <p className="text-xs sm:text-sm text-[#77827A] leading-relaxed">
                  Instead of publishing hundreds of thin doorway pages, SCRAP ROOT maps {NCR_282_LOCATION_DATABASE.length} candidate neighbourhoods, sectors, and industrial zones across Delhi, Noida, Greater Noida, Ghaziabad, Gurugram, Faridabad, and outer NCR towns to their parent city hub (subject to pickup availability confirmation).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={ncrSearchQuery}
                  onChange={(e) => setNcrSearchQuery(e.target.value)}
                  placeholder="Search colony, sector, or PIN code..."
                  className="px-3.5 py-2 rounded-xl border border-[#D9E2D9] bg-[#F5F2E9]/50 text-xs sm:text-sm text-[#18211D] focus:outline-none focus:border-[#176B52] w-full sm:w-64"
                />
                <select
                  value={ncrStatusFilter}
                  onChange={(e) => setNcrStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-[#D9E2D9] bg-white text-xs font-heading font-bold text-[#18211D]"
                >
                  <option value="All">All Availability Statuses</option>
                  <option value="Active service area">Active service area</option>
                  <option value="Requires operational confirmation">Requires operational confirmation</option>
                  <option value="Future expansion">Future expansion</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                'All',
                'West Delhi',
                'South Delhi',
                'North & Northwest Delhi',
                'East & Northeast Delhi',
                'Central & New Delhi',
                'Noida (Gautam Buddha Nagar)',
                'Greater Noida & Noida Extension',
                'Ghaziabad (UP-14)',
                'Gurugram / Gurgaon (HR-26/98)',
                'Faridabad (HR-51/29)',
                'Meerut Corridor',
                'Sonipat & Kundli Corridor',
                'Bahadurgarh & Rohtak Corridor',
                'Outer NCR Expansion Ring',
              ].map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setNcrRegionFilter(region)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-colors cursor-pointer ${
                    ncrRegionFilter === region
                      ? 'bg-[#102A24] text-[#C7F36B]'
                      : 'bg-[#F5F2E9] text-[#18211D] hover:bg-[#E7E2D4]'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[540px] overflow-y-auto pr-1">
              {NCR_282_LOCATION_DATABASE.filter((loc) => {
                if (ncrRegionFilter !== 'All' && loc.parentRegion !== ncrRegionFilter) return false;
                if (ncrStatusFilter !== 'All' && loc.serviceAvailabilityStatus !== ncrStatusFilter) return false;
                if (ncrSearchQuery.trim()) {
                  const q = ncrSearchQuery.toLowerCase();
                  return (
                    loc.localityName.toLowerCase().includes(q) ||
                    loc.city.toLowerCase().includes(q) ||
                    loc.parentRegion.toLowerCase().includes(q) ||
                    loc.candidatePostalPin.toLowerCase().includes(q) ||
                    loc.primaryTargetKeyword.toLowerCase().includes(q)
                  );
                }
                return true;
              }).map((loc) => (
                <div
                  key={loc.locationId}
                  className="p-4 rounded-xl border border-[#D9E2D9] bg-[#F5F2E9]/40 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-num text-[10px] font-bold uppercase text-[#176B52]">
                        {loc.parentRegion} • {loc.state}
                      </span>
                      <span
                        className={`text-[10px] font-mono-num font-bold px-2 py-0.5 rounded ${
                          loc.serviceAvailabilityStatus === 'Active service area'
                            ? 'bg-[#E5F6EC] text-[#0D6838]'
                            : loc.serviceAvailabilityStatus === 'Requires operational confirmation'
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-slate-200 text-slate-800'
                        }`}
                      >
                        {loc.serviceAvailabilityStatus}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-heading text-sm font-bold text-[#18211D]">
                        {loc.localityName}
                      </h3>
                      {loc.candidatePostalPin !== 'Not verified in public index' && (
                        <span className="font-mono-num text-[11px] text-[#77827A]">
                          Candidate PIN: {loc.candidatePostalPin}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#77827A] leading-snug">
                      {loc.parentChildRelationship}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#D9E2D9]/60 flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[10px] text-[#77827A] truncate">
                      Hub: {loc.recommendedLandingPage}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigatePage('contact', undefined, `${loc.localityName}, ${loc.city}`)}
                      className="px-2.5 py-1 rounded-lg bg-[#102A24] text-[#C7F36B] font-heading text-[11px] font-bold shrink-0 cursor-pointer"
                    >
                      Request Pickup →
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
                {config.emailDisplay && (
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#176B52] shrink-0" />
                    <a href={`mailto:${config.emailAddress}`} className="hover:underline">
                      {config.emailDisplay}
                    </a>
                  </p>
                )}
                {config.workingHours && (
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#176B52] shrink-0" />
                    <span>{config.workingHours}</span>
                  </p>
                )}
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

  // PAGE: 23 MODEL-SPECIFIC TWO-WHEELER SEO GUIDES (/models and /models/:slug)
  if (pageId === 'model-guides') {
    const dedicatedModel = findModelProfileBySlug(activeModelSlug);

    // DEDICATED INDIVIDUAL MODEL SEO PAGE (/models/:slug)
    if (dedicatedModel) {
      const relatedModels = TWO_WHEELER_MODEL_PROFILES.filter(
        (m) => m.slug !== dedicatedModel.slug && (m.brand === dedicatedModel.brand || m.category === dedicatedModel.category)
      ).slice(0, 6);

      const mainServicePageId: PageId =
        dedicatedModel.category === 'Scooty' ? 'scooty-scrapping' : 'bike-scrapping';
      const priceGuidePageId: PageId =
        dedicatedModel.category === 'Scooty'
          ? 'scooty-scrap-price-guide'
          : 'bike-scrap-price-guide';

      const modelFaqs = [
        {
          q: `How is the scrap value of an old ${dedicatedModel.modelName} calculated in Delhi NCR?`,
          a: `Your ${dedicatedModel.modelName} (${dedicatedModel.approxKerbWeightRange} approximate kerb weight, ${dedicatedModel.bodyConstruction}) scrap valuation is determined transparently based on chassis and engine completeness, condition (${dedicatedModel.conditionAcceptance}), document availability, and pickup locality across Delhi NCR.`,
        },
        {
          q: `Can SCRAP ROOT pick up a non-running or accidental ${dedicatedModel.modelName}?`,
          a: `Yes. ${dedicatedModel.conditionAcceptance}. Our pickup team loads non-running ${dedicatedModel.modelName} vehicles directly from your doorstep across confirmed Delhi NCR localities.`,
        },
        {
          q: `What documents are required to scrap a ${dedicatedModel.modelName}?`,
          a: `Required documents include: ${dedicatedModel.documentRequirements.join(', ')}. You receive a written Vehicle Handover Acknowledgement and doorstep payment at pickup.`,
        },
      ];

      const modelGraphSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            '@id': `https://scraproot.com/models/${dedicatedModel.slug}#service`,
            name: `${dedicatedModel.modelName} Scrapping & Doorstep Pickup in Delhi NCR`,
            serviceType: `${dedicatedModel.category} Scrapping and Recycling`,
            provider: {
              '@id': 'https://scraproot.com/#organization',
            },
            areaServed: ['Delhi', 'Dwarka', 'Najafgarh', 'Janakpuri', 'Uttam Nagar', 'Rohini', 'Noida', 'Greater Noida', 'Ghaziabad', 'Gurgaon', 'Gurugram', 'Faridabad'],
            description: dedicatedModel.eligibilitySummary,
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `https://scraproot.com/models/${dedicatedModel.slug}#breadcrumb`,
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://scraproot.com/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: '23 Two-Wheeler Model Valuation Guides',
                item: 'https://scraproot.com/models',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: `${dedicatedModel.modelName} Scrapping Guide`,
                item: `https://scraproot.com/models/${dedicatedModel.slug}`,
              },
            ],
          },
        ],
      };

      return (
        <div className="bg-[#F5F2E9] min-h-screen pb-20">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(modelGraphSchema) }}
          />
          <div className="bg-white border-b border-[#D9E2D9] py-3.5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#77827A] overflow-x-auto">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('home');
                  }}
                  className="inline-flex items-center gap-1 font-heading font-bold text-[#176B52] hover:underline shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Home</span>
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href="/models"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenModel) onOpenModel(null);
                    else onNavigatePage('model-guides');
                  }}
                  className="font-heading font-bold text-[#176B52] hover:underline shrink-0"
                >
                  23 Model Guides
                </a>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-[#18211D] truncate">
                  {dedicatedModel.modelName} Scrapping
                </span>
              </nav>
              <a
                href="/models"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenModel) onOpenModel(null);
                }}
                className="px-3.5 py-1.5 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-lg transition-colors shrink-0"
              >
                ← View All 23 Model Guides
              </a>
            </div>
          </div>

          <section className="bg-gradient-to-b from-[#072318] to-[#0B3829] text-white py-8 sm:py-10 border-b border-[#176B52]/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 space-y-3">
                <span className="font-mono-num text-[10px] font-bold tracking-widest uppercase text-[#C7F36B]">
                  {dedicatedModel.brand} {dedicatedModel.category} SCRAPPING GUIDE · DELHI NCR
                </span>
                <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {dedicatedModel.primaryTransactionalPath
                    ? `${dedicatedModel.modelName} — Kerb Weight, Metal Recovery & Scrap Valuation Guide`
                    : `${dedicatedModel.modelName} Scrapping in Delhi NCR — Scrap Value, Pickup & Documents`}
                </h1>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {dedicatedModel.eligibilitySummary} Approximate kerb weight:{' '}
                  <strong className="text-[#C7F36B]">{dedicatedModel.approxKerbWeightRange}</strong> (
                  {dedicatedModel.bodyConstruction}).
                </p>
                {dedicatedModel.primaryTransactionalPath && (
                  <div className="rounded-xl bg-white/10 border border-[#C7F36B]/40 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-white/95">
                      Ready to book free doorstep pickup &amp; select your 2009–2021 variant?
                    </span>
                    <a
                      href={dedicatedModel.primaryTransactionalPath}
                      onClick={(e) => {
                        e.preventDefault();
                        window.history.pushState({}, '', dedicatedModel.primaryTransactionalPath);
                        window.dispatchEvent(new PopStateEvent('popstate'));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 font-heading text-xs font-bold text-[#072318] bg-[#C7F36B] px-3 py-1.5 rounded-lg hover:bg-[#d8fa8f] transition-colors"
                    >
                      <span>Open Dedicated Pickup Page →</span>
                    </a>
                  </div>
                )}
                <div className="rounded-xl bg-[#0B3829]/90 border border-[#36A66A]/50 px-3.5 py-2.5 flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#C7F36B] shrink-0" />
                  <p className="text-xs text-white/95">
                    <strong className="text-[#C7F36B]">100% NO-MISUSE COMMITMENT:</strong>{' '}
                    {dedicatedModel.noMisuseNote}
                  </p>
                </div>
              </div>
              <div className="lg:col-span-6">
                <CompactEstimateCard
                  config={config}
                  presetCategory={dedicatedModel.category}
                />
              </div>
            </div>
          </section>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-[#D9E2D9] rounded-2xl p-6 space-y-5">
                <h2 className="font-heading text-xl font-bold text-[#102A24]">
                  {dedicatedModel.modelName} Scrap Valuation &amp; Metal Recovery Factors
                </h2>
                <p className="text-xs sm:text-sm text-[#526058] leading-relaxed">
                  SCRAP ROOT calculates your {dedicatedModel.modelName} scrap offer based on actual
                  recoverable metal weight ({dedicatedModel.approxKerbWeightRange}), structural
                  completeness, and verified ownership records:
                </p>
                <div className="space-y-3">
                  {dedicatedModel.valuationFactors.map((vf) => (
                    <div
                      key={vf}
                      className="p-3.5 rounded-xl bg-[#F5F2E9] border border-[#D9E2D9] flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-heading text-xs sm:text-sm font-bold text-[#18211D]">
                          {vf}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 space-y-2">
                  <h2 className="font-heading text-lg font-bold text-[#102A24]">
                    Accepted Condition &amp; Doorstep Pickup Procedure
                  </h2>
                  <p className="text-xs sm:text-sm text-[#526058] leading-relaxed">
                    <strong className="text-[#18211D]">Condition Accepted:</strong>{' '}
                    {dedicatedModel.conditionAcceptance}.
                  </p>
                  <p className="text-xs sm:text-sm text-[#526058] leading-relaxed">
                    <strong className="text-[#18211D]">Doorstep Pickup Procedure:</strong>{' '}
                    {dedicatedModel.pickupProcedure}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border border-[#D9E2D9] rounded-2xl p-6 space-y-5">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#102A24] mb-3">
                    Required Documents for {dedicatedModel.modelName}
                  </h2>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#18211D]">
                    {dedicatedModel.documentRequirements.map((docItem) => (
                      <li key={docItem} className="flex items-start gap-2">
                        <FileCheck2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                        <span>{docItem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Phase 4 Crawlable Internal Links from Model Page */}
                <div className="pt-4 border-t border-[#D9E2D9] space-y-2.5">
                  <h3 className="font-heading text-sm font-bold text-[#102A24]">
                    Main Services, Price Guides &amp; Documentation Links
                  </h3>
                  <div className="space-y-2 text-xs">
                    <a
                      href={PAGE_SEO_REGISTRY[mainServicePageId].canonicalPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePage(mainServicePageId);
                      }}
                      className="w-full p-2.5 rounded-xl bg-[#EFF9F2] hover:bg-[#E2F4E7] border border-[#CBE5D4] font-heading font-bold text-[#072318] flex items-center justify-between"
                    >
                      <span>{PAGE_SEO_REGISTRY[mainServicePageId].label} Service Page</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D6838]" />
                    </a>
                    <a
                      href={PAGE_SEO_REGISTRY[priceGuidePageId].canonicalPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePage(priceGuidePageId);
                      }}
                      className="w-full p-2.5 rounded-xl bg-[#EFF9F2] hover:bg-[#E2F4E7] border border-[#CBE5D4] font-heading font-bold text-[#072318] flex items-center justify-between"
                    >
                      <span>{PAGE_SEO_REGISTRY[priceGuidePageId].label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D6838]" />
                    </a>
                    <a
                      href="/guides/two-wheeler-scrapping-documents"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenGuide('two-wheeler-scrapping-documents');
                      }}
                      className="w-full p-2.5 rounded-xl bg-[#EFF9F2] hover:bg-[#E2F4E7] border border-[#CBE5D4] font-heading font-bold text-[#072318] flex items-center justify-between"
                    >
                      <span>Two-Wheeler Scrapping Document Checklist Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D6838]" />
                    </a>
                    <a
                      href="/guides/how-two-wheeler-rc-cancellation-works"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenGuide('how-two-wheeler-rc-cancellation-works');
                      }}
                      className="w-full p-2.5 rounded-xl bg-[#EFF9F2] hover:bg-[#E2F4E7] border border-[#CBE5D4] font-heading font-bold text-[#072318] flex items-center justify-between"
                    >
                      <span>How Two-Wheeler RC Cancellation Works</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D6838]" />
                    </a>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D9E2D9] space-y-2">
                  <h3 className="font-heading text-xs font-bold uppercase text-[#526058]">
                    Delhi NCR Pickup Locations for {dedicatedModel.modelName}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    {(
                      [
                        'delhi-scrapping',
                        'mayapuri-scrapping',
                        'dwarka-scrapping',
                        'noida-scrapping',
                        'ghaziabad-scrapping',
                        'gurugram-scrapping',
                      ] as PageId[]
                    ).map((cid) => (
                      <a
                        key={cid}
                        href={PAGE_SEO_REGISTRY[cid].canonicalPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigatePage(cid);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#F5F2E9] hover:bg-[#D9E2D9] text-[#102A24] font-heading font-bold border border-[#D9E2D9]"
                      >
                        {PAGE_SEO_REGISTRY[cid].label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Model FAQs */}
            <div className="bg-white border border-[#D9E2D9] rounded-2xl p-6 space-y-4">
              <h2 className="font-heading text-xl font-bold text-[#102A24]">
                Frequently Asked Questions — {dedicatedModel.modelName} Scrapping
              </h2>
              <div className="space-y-3">
                {modelFaqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="p-4 rounded-xl bg-[#F5F2E9]/70 border border-[#D9E2D9] space-y-1.5"
                  >
                    <h3 className="font-heading text-sm font-bold text-[#18211D]">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-[#526058] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Two-Wheeler Model Guides */}
            <div className="bg-white border border-[#D9E2D9] rounded-2xl p-6 space-y-4">
              <h2 className="font-heading text-xl font-bold text-[#102A24]">
                Related {dedicatedModel.brand} &amp; {dedicatedModel.category} Scrapping Model Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {relatedModels.map((rm) => (
                  <a
                    key={rm.slug}
                    href={`/models/${rm.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenModel) onOpenModel(rm.slug);
                    }}
                    className="p-3.5 rounded-xl bg-[#F5F2E9] hover:bg-[#EFF9F2] border border-[#D9E2D9] flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-mono-num text-[10px] font-bold text-[#0D6838]">
                        {rm.brand} · {rm.approxKerbWeightRange}
                      </p>
                      <h3 className="font-heading text-xs sm:text-sm font-bold text-[#102A24]">
                        {rm.modelName} Scrapping Guide
                      </h3>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0D6838] shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    const brands = ['All', 'Honda', 'TVS', 'Hero', 'Bajaj', 'Suzuki', 'Yamaha', 'Royal Enfield'];
    const filteredModels =
      selectedBrandFilter === 'All'
        ? TWO_WHEELER_MODEL_PROFILES
        : TWO_WHEELER_MODEL_PROFILES.filter((m) => m.brand === selectedBrandFilter);
    const activeModel =
      TWO_WHEELER_MODEL_PROFILES.find((m) => m.slug === selectedModelSlug) || filteredModels[0];

    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {renderBreadcrumbBar()}

        <section className="bg-gradient-to-b from-[#072318] to-[#0B3829] text-white py-8 sm:py-10 border-b border-[#176B52]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-3">
              <span className="font-mono-num text-[10px] font-bold tracking-widest uppercase text-[#C7F36B]">
                SECTION 4 · 23 POPULAR TWO-WHEELER MODEL VALUATION GUIDES
              </span>
              <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                MODEL-SPECIFIC BIKE &amp; SCOOTY SCRAPPING GUIDES — DELHI NCR
              </h1>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                Explore model-by-model eligibility, kerb-weight scrap valuation factors, condition
                rules, required documents, and doorstep pickup procedure for Honda, TVS, Hero,
                Bajaj, Suzuki, Yamaha, and Royal Enfield two-wheelers.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {brands.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => {
                      setSelectedBrandFilter(b);
                      setSelectedModelSlug(null);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-heading font-bold transition-colors cursor-pointer ${
                      selectedBrandFilter === b
                        ? 'bg-[#C7F36B] text-[#072318]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <CompactEstimateCard
                config={config}
                presetCategory={activeModel ? activeModel.category : 'Bike'}
              />
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredModels.map((model) => (
              <article
                key={model.slug}
                className="bg-white border border-[#D9E2D9] rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-3 hover:border-[#0D6838] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#EFF9F2] text-[#0D6838] font-mono-num text-[10px] font-bold">
                      {model.brand} · {model.category}
                    </span>
                    <span className="font-mono-num text-[10px] font-bold text-[#526058]">
                      Kerb Weight: {model.approxKerbWeightRange}
                    </span>
                  </div>
                  <h2 className="font-heading text-sm sm:text-base font-bold text-[#102A24]">
                    <a
                      href={`/models/${model.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onOpenModel) onOpenModel(model.slug);
                      }}
                      className="hover:text-[#0D6838] hover:underline"
                    >
                      {model.modelName} Scrapping Guide
                    </a>
                  </h2>
                  <p className="text-[11px] text-[#526058] leading-relaxed">
                    <strong className="text-[#18211D]">Eligibility:</strong> {model.eligibilitySummary}
                  </p>
                  <div className="p-2.5 rounded-xl bg-[#F5F2E9] border border-[#D9E2D9] space-y-1">
                    <p className="font-heading text-[11px] font-bold text-[#102A24]">
                      Scrap Valuation Factors ({model.bodyConstruction}):
                    </p>
                    <ul className="space-y-0.5 text-[11px] text-[#526058]">
                      {model.valuationFactors.map((vf) => (
                        <li key={vf} className="flex items-start gap-1.5">
                          <span className="text-[#0D6838] font-bold">•</span>
                          <span>{vf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-[11px] text-[#526058]">
                    <strong className="text-[#18211D]">Condition Accepted:</strong>{' '}
                    {model.conditionAcceptance}
                  </p>
                  <p className="text-[11px] text-[#526058]">
                    <strong className="text-[#18211D]">Documents:</strong>{' '}
                    {model.documentRequirements.join(' · ')}
                  </p>
                  <p className="text-[11px] text-[#0D6838] font-semibold">
                    ✓ {model.noMisuseNote}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#D9E2D9] grid grid-cols-2 gap-2">
                  <a
                    href={`/models/${model.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenModel) onOpenModel(model.slug);
                    }}
                    className="py-2 px-2.5 rounded-lg bg-[#EFF9F2] hover:bg-[#E2F4E7] border border-[#CBE5D4] text-[#072318] font-heading text-[11px] font-bold text-center transition-colors"
                  >
                    Full {model.brand} Guide →
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      trackScrapRootConversion('ViewContent', {
                        vehicleCategory: model.modelName,
                        city: 'Delhi NCR',
                        sourceComponent: 'ModelGuidesCatalog',
                      });
                      trackGA4Event('vehicle_category_selection', {
                        vehicle_category: model.category,
                        model_slug: model.slug,
                      });
                      onNavigatePage('contact', model.category);
                    }}
                    className="py-2 px-2.5 rounded-lg bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    Get Scrap Quote
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // PAGE 14: VERIFIED CUSTOMER REVIEWS & FEEDBACK (/customer-reviews)
  if (pageId === 'customer-reviews') {
    const verifiedGoogleReviewsUrl =
      config.googleReviewsUrl && config.googleReviewsUrl.trim().startsWith('https://')
        ? config.googleReviewsUrl.trim()
        : '';

    const whatsappFeedbackText = [
      'Hello SCRAP ROOT,',
      '',
      'I would like to share genuine feedback about my two-wheeler scrapping pickup:',
      fbName.trim() ? `• Name: ${fbName.trim()}` : '• Name: ',
      fbVehicle.trim() ? `• Bike / Scooty: ${fbVehicle.trim()}` : '• Bike / Scooty: ',
      fbLocality.trim() ? `• Locality: ${fbLocality.trim()}` : '• Locality: ',
      fbMessage.trim() ? `• Feedback: ${fbMessage.trim()}` : '• Feedback: ',
    ].join('\n');

    const whatsappFeedbackHref = buildWhatsAppLink(config.whatsappNumber, whatsappFeedbackText);

    const handleCustomerFeedbackSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setFbError('');
      setFbSubmitting(true);

      const res = await submitCustomerReviewToGoogleSheets(
        {
          customerName: fbName,
          vehicleModel: fbVehicle,
          locality: fbLocality,
          feedback: fbMessage,
          publishPermission: fbPermission,
          honeypotValue: fbHoneypot,
        },
        config
      );

      setFbSubmitting(false);

      if (res.status === 'saved') {
        setFbResult(res);
        setFbName('');
        setFbVehicle('');
        setFbLocality('');
        setFbMessage('');
        setFbPermission(false);
        return;
      }

      if (res.status === 'not_configured') {
        setFbResult(res);
        return;
      }

      setFbError(res.errorMessage || 'Please check your feedback details and try again.');
    };

    return (
      <div className="bg-[#F5F2E9] min-h-screen pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {renderBreadcrumbBar()}

        <section className="bg-[#102A24] text-white py-10 sm:py-12 border-b border-[#176B52]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <span className="font-mono-num text-[10px] font-bold tracking-widest uppercase text-[#C7F36B]">
              GENUINE CUSTOMER FEEDBACK · ZERO FABRICATION POLICY
            </span>
            <h1 className="font-heading text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Verified Customer Reviews — SCRAP ROOT Delhi NCR
            </h1>
            <p className="text-xs sm:text-sm text-white/85 max-w-3xl leading-relaxed">
              SCRAP ROOT publishes genuine customer experiences only. We never fabricate star
              ratings, invent customer identities, or display unverified review counts. If you have
              retired your bike or scooty with our team, you can leave a public Google review or
              share feedback directly below.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {verifiedGoogleReviewsUrl ? (
                <a
                  href={verifiedGoogleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C7F36B] hover:bg-[#b8e855] text-[#072318] font-heading text-xs sm:text-sm font-extrabold transition-colors"
                >
                  <span>Write a Google Review</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <a
                  href={whatsappFeedbackHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C7F36B] hover:bg-[#b8e855] text-[#072318] font-heading text-xs sm:text-sm font-extrabold transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Share Pickup Feedback on WhatsApp</span>
                </a>
              )}

              <a
                href={buildTelLink(config.phoneDial)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-heading text-xs sm:text-sm font-bold transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#C7F36B]" />
                <span>Call {config.phoneDisplay}</span>
              </a>
            </div>

            {!verifiedGoogleReviewsUrl && (
              <p className="text-[11px] text-[#C7F36B]/90 max-w-2xl">
                Note: Our direct Google Business Profile review link will be activated here once
                connected by SCRAP ROOT. In the meantime, you can submit verified pickup feedback
                below or via WhatsApp ({config.whatsappDisplay}).
              </p>
            )}
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
          {/* Genuine Verified Testimonials Display */}
          <section className="space-y-4" aria-labelledby="genuine-testimonials-heading">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="font-mono-num text-[10px] font-bold uppercase tracking-widest text-[#0D6838]">
                  PUBLISHED TESTIMONIALS
                </span>
                <h2
                  id="genuine-testimonials-heading"
                  className="font-heading text-xl sm:text-2xl font-bold text-[#102A24] mt-0.5"
                >
                  Genuine Delhi NCR Two-Wheeler Owner Experiences
                </h2>
              </div>
              {verifiedGoogleReviewsUrl && (
                <a
                  href={verifiedGoogleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#0D6838] hover:underline"
                >
                  <span>Read &amp; Write Reviews on Google</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {reviews.length === 0 ? (
              <div className="bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-2 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-num font-bold uppercase text-[#0D6838]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Zero Fabricated Reviews Published</span>
                  </span>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[#102A24]">
                    Only Verified Post-Pickup Testimonials Appear Here
                  </h3>
                  <p className="text-xs sm:text-sm text-[#526058] leading-relaxed">
                    Rather than displaying placeholder quotes or invented 5-star badges, SCRAP ROOT
                    publishes customer feedback only after verifying a genuine bike or scooty
                    handover in Delhi NCR. Scrapped a vehicle with us recently? Share your honest
                    experience below or on Google.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                  {verifiedGoogleReviewsUrl && (
                    <a
                      href={verifiedGoogleReviewsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs font-bold transition-colors"
                    >
                      <span>Write a Google Review</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href="#submit-customer-feedback"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] text-[#072318] border border-[#CBE5D4] font-heading text-xs font-bold transition-colors"
                  >
                    <span>Share Feedback Below ↓</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reviews.map((item) => (
                  <article
                    key={item.id}
                    className="bg-white border border-[#D9E2D9] rounded-2xl p-5 flex flex-col justify-between shadow-2xs"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-[#526058] mb-2">
                        <span className="font-mono-num font-bold text-[#0D6838]">
                          VERIFIED PICKUP
                        </span>
                        <span>{item.verifiedDate}</span>
                      </div>
                      <p className="text-sm text-[#18211D] leading-relaxed mb-4">
                        &ldquo;{item.feedback}&rdquo;
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#E2EFE6]">
                      <p className="font-heading font-bold text-sm text-[#102A24]">
                        {item.customerName}
                      </p>
                      <p className="text-xs text-[#526058]">
                        {item.vehicleType} · {item.locality}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <div
            id="submit-customer-feedback"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Customer Feedback Submission Form */}
            <div className="lg:col-span-7 bg-white border border-[#D9E2D9] rounded-2xl p-5 sm:p-6 space-y-4">
              <div>
                <span className="font-mono-num text-[10px] font-bold uppercase text-[#0D6838]">
                  CUSTOMER FEEDBACK FORM
                </span>
                <h2 className="font-heading text-lg sm:text-xl font-bold text-[#102A24] mt-0.5">
                  Share Your Scrapping Experience with SCRAP ROOT
                </h2>
                <p className="text-xs text-[#526058] mt-1 leading-relaxed">
                  Completed a bike or scooty pickup with us? Submit your honest feedback below. All
                  submissions are reviewed against completed handover records before appearing on
                  the website.
                </p>
              </div>

              {fbResult ? (
                <div className="space-y-3">
                  {fbResult.status === 'saved' ? (
                    <div className="p-4 rounded-xl bg-[#EAF7EE] border border-[#36A66A]/40 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#0D6838] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-heading text-sm font-bold text-[#072318]">
                          Thank You — Feedback Received ({fbResult.reviewId})
                        </h3>
                        <p className="text-xs text-[#18211D]/85 mt-1 leading-relaxed">
                          Your genuine feedback has been recorded for owner verification before
                          publication. You are also welcome to post your experience directly on
                          Google.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-amber-50 border border-amber-300 flex items-start gap-3"
                    >
                      <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-heading text-sm font-bold text-amber-950">
                          Online Feedback Sheet Pending Setup
                        </h3>
                        <p className="text-xs text-amber-900 mt-1 leading-relaxed">
                          {fbResult.errorMessage}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5">
                    {verifiedGoogleReviewsUrl && (
                      <a
                        href={verifiedGoogleReviewsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs font-bold transition-colors"
                      >
                        <span>Write a Google Review</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={whatsappFeedbackHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C7F36B] hover:bg-[#b8e855] text-[#072318] font-heading text-xs font-bold transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Send Feedback via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setFbResult(null)}
                      className="px-3.5 py-2.5 rounded-xl bg-[#F5F2E9] hover:bg-[#D9E2D9] text-[#102A24] font-heading text-xs font-bold cursor-pointer"
                    >
                      Submit Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCustomerFeedbackSubmit} noValidate className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="review-fb-name"
                        className="block font-heading text-xs font-bold text-[#18211D] mb-1"
                      >
                        Your Name / Initials *
                      </label>
                      <input
                        id="review-fb-name"
                        type="text"
                        value={fbName}
                        onChange={(e) => {
                          setFbName(e.target.value);
                          setFbError('');
                        }}
                        placeholder="e.g. Amit K."
                        className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-[#D9E2D9] bg-[#F5F2E9]/50 focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="review-fb-vehicle"
                        className="block font-heading text-xs font-bold text-[#18211D] mb-1"
                      >
                        Scrapped Bike / Scooty *
                      </label>
                      <input
                        id="review-fb-vehicle"
                        type="text"
                        value={fbVehicle}
                        onChange={(e) => {
                          setFbVehicle(e.target.value);
                          setFbError('');
                        }}
                        placeholder="e.g. Honda Activa 2011"
                        className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-[#D9E2D9] bg-[#F5F2E9]/50 focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="review-fb-locality"
                        className="block font-heading text-xs font-bold text-[#18211D] mb-1"
                      >
                        Delhi NCR Locality *
                      </label>
                      <input
                        id="review-fb-locality"
                        type="text"
                        value={fbLocality}
                        onChange={(e) => {
                          setFbLocality(e.target.value);
                          setFbError('');
                        }}
                        placeholder="e.g. Dwarka, Noida"
                        className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-[#D9E2D9] bg-[#F5F2E9]/50 focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="review-fb-message"
                      className="block font-heading text-xs font-bold text-[#18211D] mb-1"
                    >
                      Your Honest Experience (Pickup, Payment &amp; Documentation) *
                    </label>
                    <textarea
                      id="review-fb-message"
                      rows={3}
                      value={fbMessage}
                      onChange={(e) => {
                        setFbMessage(e.target.value);
                        setFbError('');
                      }}
                      placeholder="Share how the valuation, doorstep pickup, payment at handover, and documentation went..."
                      className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-[#D9E2D9] bg-[#F5F2E9]/50 focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      id="review-fb-permission"
                      type="checkbox"
                      checked={fbPermission}
                      onChange={(e) => {
                        setFbPermission(e.target.checked);
                        setFbError('');
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-[#0D6838] text-[#0D6838] focus:ring-[#0D6838] shrink-0 cursor-pointer"
                    />
                    <span className="text-xs text-[#37483F] leading-snug">
                      I confirm this feedback is based on my genuine experience with SCRAP ROOT and
                      grant permission to display it after verification.
                    </span>
                  </label>

                  {/* Hidden Honeypot Anti-Spam Field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="review-hp-website">Website (Leave blank)</label>
                    <input
                      id="review-hp-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={fbHoneypot}
                      onChange={(e) => setFbHoneypot(e.target.value)}
                    />
                  </div>

                  {fbError && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700"
                    >
                      {fbError}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={fbSubmitting}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <span>{fbSubmitting ? 'Submitting Feedback...' : 'Submit Genuine Feedback'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={whatsappFeedbackHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F2E9] hover:bg-[#D9E2D9] text-[#102A24] border border-[#D9E2D9] font-heading text-xs font-bold transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#0D6838]" />
                      <span>Or Share on WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* Moderation & Schema Policy Card */}
            <div className="lg:col-span-5 bg-white border border-[#D9E2D9] rounded-2xl p-5 sm:p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#102A24]">
                Ethical Review Policy &amp; Google Schema Standards
              </h2>
              <ul className="space-y-3 text-xs text-[#526058]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#18211D]">Zero Fabricated Testimonials:</strong> We
                    never invent customer names, fake star ratings, or inflated pickup/review
                    counts.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#18211D]">No Review Gating or Incentives:</strong>{' '}
                    Customers are invited to leave honest feedback regardless of whether it is
                    praise or constructive criticism.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#18211D]">No Self-Serving AggregateRating Spam:</strong>{' '}
                    In line with Google Search Central guidelines, SCRAP ROOT does not inject
                    unverified AggregateRating structured data into LocalBusiness pages.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#18211D]">Handover Verification:</strong> Website
                    feedback submissions are reviewed against completed handover records before
                    publication.
                  </span>
                </li>
              </ul>

              {verifiedGoogleReviewsUrl && (
                <div className="pt-2 border-t border-[#E2EFE6]">
                  <a
                    href={verifiedGoogleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#102A24] hover:bg-[#0D6838] text-[#C7F36B] font-heading text-xs font-bold transition-colors"
                  >
                    <span>Leave a Verified Google Review</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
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
          <div>
            <span className="font-mono-num text-[11px] font-bold uppercase tracking-widest text-[#0D6838]">
              SCRAP ROOT · DELHI NCR
            </span>
            <h1 className="font-heading text-3xl font-bold text-[#18211D] mt-1">{meta.label}</h1>
          </div>
          {pageId === 'privacy-policy' ? (
            <div className="space-y-5 text-sm sm:text-base text-[#4A5A52] leading-relaxed">
              <p>
                <strong className="text-[#18211D]">
                  1. Information Collected &amp; Data Minimisation:
                </strong>{' '}
                SCRAP ROOT collects only the details you voluntarily enter when requesting a
                two-wheeler scrap valuation, booking doorstep pickup, or submitting optional
                post-pickup feedback: your name, 10-digit mobile number, bike/scooty model and year
                (plus optional condition/RC status), pickup area in Delhi NCR, and your consent
                confirmation. You do <strong>not</strong> need to upload Aadhaar, PAN, or RC images
                on this website.
              </p>
              <p>
                <strong className="text-[#18211D]">
                  2. Enquiry Processing via Google Sheets &amp; WhatsApp:
                </strong>{' '}
                When you submit an enquiry form with your consent, your enquiry details (along with
                the enquiry reference ID, source page, and consent timestamp) are transmitted over
                HTTPS to SCRAP ROOT&apos;s Google Sheets enquiry log via Google Apps Script so our
                pickup desk can follow up reliably. After saving, the form opens WhatsApp to our
                verified business desk (<strong>+91 85069 25495</strong>) with your enquiry summary
                pre-filled so you can chat directly with us.
              </p>
              <p>
                <strong className="text-[#18211D]">
                  3. Purpose Limitation &amp; Zero Sale of Contact Data:
                </strong>{' '}
                Your details are used exclusively to calculate a transparent scrap valuation,
                confirm pickup slot availability, verify ownership documentation at handover, and
                coordinate applicable scrapping paperwork. We never sell, rent, or trade customer
                phone numbers to third-party telemarketers or data brokers.
              </p>
              <p>
                <strong className="text-[#18211D]">
                  4. Optional Analytics &amp; Cookie Consent (Strict Opt-In):
                </strong>{' '}
                Submitting a pickup enquiry is completely separate from optional analytics or
                advertising cookies. Google Analytics 4 and Meta Pixel scripts remain disabled by
                default and load only if you explicitly grant opt-in consent. Even when analytics
                consent is granted, personal identifiers (such as your name, mobile number, and
                message text) are stripped and never transmitted to analytics or advertising
                platforms.
              </p>
              <p>
                <strong className="text-[#18211D]">
                  5. Spam &amp; Duplicate Submission Protection:
                </strong>{' '}
                To prevent automated spam and accidental double submissions, our forms use a hidden
                honeypot field and store a short-lived cooldown timestamp and hashed submission key
                in your browser&apos;s local session storage.
              </p>
              <p>
                <strong className="text-[#18211D]">
                  6. Data Retention, Correction &amp; Deletion Requests:
                </strong>{' '}
                Enquiry records are retained only as long as required to complete your valuation,
                pickup coordination, and statutory handover record-keeping. You may request access,
                correction, or deletion of your enquiry record at any time by calling or messaging
                our desk on WhatsApp at <strong>+91 85069 25495</strong> or emailing{' '}
                <strong>{config.emailAddress || 'contact@scraproot.com'}</strong>.
              </p>
              <p>
                <strong className="text-[#18211D]">7. Business Contact:</strong> SCRAP ROOT, E-114,
                Mayapuri, New Delhi, India · Phone / WhatsApp:{' '}
                <a
                  href={buildTelLink(config.phoneDial)}
                  className="text-[#0D6838] font-semibold hover:underline"
                >
                  {config.phoneDisplay}
                </a>
                .
              </p>

              {onOpenConsentPreferences && (
                <div className="pt-3 border-t border-[#E2EFE6] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenConsentPreferences}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#072318] hover:bg-[#0D6838] text-[#C7F36B] font-heading text-xs font-bold transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Manage Cookie &amp; Analytics Preferences</span>
                  </button>
                  <a
                    href={buildWhatsAppLink(
                      config.whatsappNumber,
                      'Hello SCRAP ROOT, I have a privacy or data deletion question regarding my enquiry.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] text-[#072318] border border-[#CBE5D4] font-heading text-xs font-bold transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#0D6838]" />
                    <span>Contact Privacy Desk on WhatsApp</span>
                  </a>
                </div>
              )}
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
