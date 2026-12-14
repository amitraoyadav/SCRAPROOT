import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  MapPin,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import {
  BusinessConfig,
  buildWhatsAppLink,
  buildTelLink,
} from '../config/businessConfig';
import {
  PRIORITY_MODEL_DETAIL_PAGES,
  PriorityModelDetailProfile,
  VehicleEnquirySelection,
} from '../config/indiaVehicleCatalogueData';
import { trackGA4Event } from '../config/finalSeoEngineData';
import { findBrandSeoPageByBrand } from '../config/phase2VehicleSeoData';
import { ResilientImage } from './ResilientImage';

interface PriorityModelDetailViewProps {
  profile: PriorityModelDetailProfile;
  config: BusinessConfig;
  onNavigatePath: (path: string) => void;
  onSelectForEnquiry: (selection: VehicleEnquirySelection) => void;
}

const DELHI_NCR_LOCALITIES = [
  'Delhi',
  'Dwarka',
  'Najafgarh',
  'Janakpuri',
  'Uttam Nagar',
  'Rohini',
  'Mayapuri',
  'Noida',
  'Greater Noida',
  'Gurgaon',
  'Ghaziabad',
  'Faridabad',
];

export const PriorityModelDetailView: React.FC<PriorityModelDetailViewProps> = ({
  profile,
  config,
  onNavigatePath,
  onSelectForEnquiry,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<string>(profile.knownVariants[0] || '');
  const [selectedYear, setSelectedYear] = useState<string>(
    String(profile.validYears[Math.min(3, profile.validYears.length - 1)] || '2015')
  );
  const [selectedArea, setSelectedArea] = useState<string>('Delhi');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const selectionPayload: VehicleEnquirySelection = {
    vehicleType: profile.vehicleType,
    manufacturer: profile.brand,
    model: profile.modelName,
    variant: selectedVariant,
    manufacturingYear: selectedYear,
    city: selectedArea,
  };

  const whatsappHref = buildWhatsAppLink(
    config.whatsappNumber,
    [
      'Hello SCRAP ROOT,',
      '',
      `I want to scrap my ${profile.modelName} and request free doorstep pickup:`,
      `• Vehicle Type: ${profile.vehicleType}`,
      `• Manufacturer: ${profile.brand}`,
      `• Model & Variant: ${profile.modelName}${selectedVariant ? ` — ${selectedVariant}` : ''}`,
      `• Manufacturing Year: ${selectedYear}`,
      `• Area: ${selectedArea}`,
      '',
      'Please share the transparent valuation and pickup schedule.',
    ].join('\n')
  );

  const relatedProfiles = profile.relatedPriorityPaths
    .map((p) => PRIORITY_MODEL_DETAIL_PAGES.find((item) => item.path === p))
    .filter((item): item is PriorityModelDetailProfile => Boolean(item));
  const brandHub = findBrandSeoPageByBrand(profile.brand);

  return (
    <div className="bg-white min-h-screen pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#CBE5D4] py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4F6659]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/');
              }}
              className="inline-flex items-center gap-1 font-heading font-bold text-[#0D6838] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/bike-scooty-models"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/bike-scooty-models');
              }}
              className="font-semibold text-[#0D6838] hover:underline"
            >
              Bike &amp; Scooty Models
            </a>
            {brandHub && (
              <>
                <span aria-hidden="true">/</span>
                <a
                  href={brandHub.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(brandHub.path);
                  }}
                  className="font-semibold text-[#0D6838] hover:underline"
                >
                  {brandHub.brand} Scrapping
                </a>
              </>
            )}
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#072318]">{profile.modelName}</span>
          </nav>

          <span className="text-xs text-[#4F6659]">
            {profile.brand} · {profile.vehicleType} · {profile.manufacturingYearsLabel}
          </span>
        </div>
      </div>

      {/* Hero Section with Single H1 & Year-Preserving Quote Bar */}
      <section className="bg-gradient-to-b from-[#F4FBF6] to-white border-b border-[#CBE5D4] py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold text-[#0D6838]">
              {profile.brand} · {profile.vehicleType} Scrapping Guide · Delhi NCR
            </p>
            <h1
              className="font-heading text-2xl sm:text-4xl font-extrabold text-[#072318] tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {profile.h1}
            </h1>
            <p className="text-sm sm:text-base text-[#2E4A3B] leading-relaxed">
              {profile.metaDescription}
            </p>

            {/* Trust Strip */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-[#072318] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838]" /> Free Doorstep Pickup
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838]" /> On-the-Spot Payment (UPI/Cash)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838]" />{' '}
                {config.rvsfPartnerName
                  ? `Scrapping Documentation (${config.rvsfPartnerName})`
                  : 'Scrapping Certificate Support'}
              </span>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#CBE5D4] bg-[#EAF7EE] aspect-[16/9]">
              <ResilientImage
                src={profile.heroImage}
                alt={profile.heroImageAlt}
                width={1200}
                height={675}
                className="w-full h-full object-cover"
                eager
              />
            </div>
          </div>

          {/* Right Column: Interactive Model-Year Quote Box */}
          <div className="lg:col-span-5 bg-white border border-[#CBE5D4] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div>
              <h2 className="font-heading text-lg font-extrabold text-[#072318]">
                Get {profile.modelName} Scrap Quote
              </h2>
              <p className="text-xs text-[#4F6659] mt-0.5">
                Select your variant, manufacturing year &amp; area — preserved directly in your
                pickup enquiry
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="pm-variant"
                  className="block text-xs font-semibold text-[#072318] mb-1"
                >
                  Variant / Generation
                </label>
                <select
                  id="pm-variant"
                  value={selectedVariant}
                  onChange={(e) => {
                    setSelectedVariant(e.target.value);
                    trackGA4Event('vehicle_selector_use', {
                      vehicle_category: profile.vehicleType,
                      model_selected: profile.modelName,
                      source_component: `PriorityModel_${profile.slug}_Variant`,
                    });
                  }}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                >
                  {profile.knownVariants.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                  <option value="Not sure / Other variant">Not sure / Other variant</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pm-year"
                    className="block text-xs font-semibold text-[#072318] mb-1"
                  >
                    Manufacturing Year
                  </label>
                  <select
                    id="pm-year"
                    value={selectedYear}
                    onChange={(e) => {
                      setSelectedYear(e.target.value);
                      trackGA4Event('vehicle_selector_use', {
                        vehicle_category: profile.vehicleType,
                        model_selected: profile.modelName,
                        year_selected: e.target.value,
                        source_component: `PriorityModel_${profile.slug}_Year`,
                      });
                    }}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] tabular-nums"
                  >
                    {profile.validYears.map((y) => (
                      <option key={y} value={String(y)}>
                        {y}
                      </option>
                    ))}
                    <option value="Unknown Year">Unknown Year</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pm-area"
                    className="block text-xs font-semibold text-[#072318] mb-1"
                  >
                    Delhi NCR Area
                  </label>
                  <select
                    id="pm-area"
                    value={selectedArea}
                    onChange={(e) => {
                      setSelectedArea(e.target.value);
                      trackGA4Event('location_select', {
                        city_region: e.target.value,
                        source_component: `PriorityModel_${profile.slug}_Area`,
                      });
                    }}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    {DELHI_NCR_LOCALITIES.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => onSelectForEnquiry(selectionPayload)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-sm font-bold transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Free Pickup</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackGA4Event('click_whatsapp', {
                      source_component: `PriorityModel_${profile.slug}`,
                      vehicle_category: profile.vehicleType,
                    })
                  }
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#E6F7EB] hover:bg-[#CBE5D4] text-[#072318] border border-[#0D6838]/30 font-heading text-xs font-bold transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#0D6838]" />
                  <span>WhatsApp Now</span>
                </a>
                <a
                  href={buildTelLink(config.phoneDial)}
                  onClick={() =>
                    trackGA4Event('click_phone', {
                      source_component: `PriorityModel_${profile.slug}`,
                      vehicle_category: profile.vehicleType,
                    })
                  }
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4FBF6] hover:bg-[#E6F7EB] text-[#072318] border border-[#CBE5D4] font-heading text-xs font-bold transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[#0D6838]" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2EFE6] text-xs text-[#4F6659] space-y-1">
              <p className="font-semibold text-[#072318] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0D6838]" />
                <span>100% No-Misuse Commitment</span>
              </p>
              <p>
                SCRAP ROOT (E-114, Mayapuri, New Delhi) never resells parts, engines, or tyres from
                retired {profile.modelName} two-wheelers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Known Variants & Vehicle Identification */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="border border-[#CBE5D4] rounded-2xl p-6 space-y-4">
            <h2 className="font-heading text-xl font-bold text-[#072318]">
              Known Variants &amp; Manufacturing Years (2009–2021)
            </h2>
            <p className="text-xs sm:text-sm text-[#4F6659]">
              Manufacturer:{' '}
              {brandHub ? (
                <a
                  href={brandHub.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(brandHub.path);
                  }}
                  className="font-bold text-[#0D6838] hover:underline"
                >
                  {profile.brand} Scrapping Hub
                </a>
              ) : (
                <strong className="text-[#072318]">{profile.brand}</strong>
              )}{' '}
              · Coverage:{' '}
              <strong className="text-[#072318]">{profile.manufacturingYearsLabel}</strong>
            </p>
            <ul className="space-y-2 text-sm text-[#2E4A3B]">
              {profile.knownVariants.map((variant) => (
                <li key={variant} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                  <span>{variant}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#4F6659] pt-2 border-t border-[#E2EFE6]">
              {profile.manufacturingVsRegistrationNote}
            </p>
          </div>

          <div className="border border-[#CBE5D4] rounded-2xl p-6 space-y-4">
            <h2 className="font-heading text-xl font-bold text-[#072318]">
              {profile.modelName} Chassis &amp; Engine Identification Guide
            </h2>
            <div className="space-y-3 text-sm text-[#2E4A3B]">
              <div>
                <h3 className="font-heading text-sm font-bold text-[#072318]">
                  Chassis / VIN Location
                </h3>
                <p className="text-xs sm:text-sm text-[#4F6659] mt-0.5">
                  {profile.chassisIdentificationGuide}
                </p>
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-[#072318]">
                  Engine Number Location
                </h3>
                <p className="text-xs sm:text-sm text-[#4F6659] mt-0.5">
                  {profile.engineNumberGuide}
                </p>
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-[#072318]">
                  Body &amp; Material Composition
                </h3>
                <p className="text-xs sm:text-sm text-[#4F6659] mt-0.5">
                  {profile.bodyAndMaterialSummary}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How to Scrap + Valuation Factors + Documents */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="border border-[#CBE5D4] rounded-2xl p-6 space-y-3">
            <h2 className="font-heading text-lg font-bold text-[#072318]">
              How to Scrap Your {profile.modelName}
            </h2>
            <ol className="space-y-2.5 text-xs sm:text-sm text-[#2E4A3B]">
              {profile.howToScrapSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-num text-xs font-bold text-[#0D6838] mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="border border-[#CBE5D4] rounded-2xl p-6 space-y-3">
            <h2 className="font-heading text-lg font-bold text-[#072318]">
              Valuation Factors &amp; Payment
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#2E4A3B]">
              {profile.valuationFactors.map((vf) => (
                <li key={vf} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                  <span>{vf}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#4F6659] pt-2 border-t border-[#E2EFE6]">
              On-the-spot payment via UPI, cash, or instant bank transfer is completed at your
              doorstep before your vehicle leaves your premises.
            </p>
          </div>

          <div className="border border-[#CBE5D4] rounded-2xl p-6 space-y-3">
            <h2 className="font-heading text-lg font-bold text-[#072318]">
              Documents &amp; Certificate Support
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#2E4A3B]">
              {profile.documentChecklist.map((doc) => (
                <li key={doc} className="flex items-start gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#E2EFE6] flex flex-wrap gap-3 text-xs font-heading font-bold">
              <a
                href="/guides/two-wheeler-scrapping-document-checklist"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath('/guides/two-wheeler-scrapping-document-checklist');
                }}
                className="text-[#0D6838] hover:underline"
              >
                Full Document Checklist →
              </a>
              <a
                href="/certificate-video-proof"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath('/certificate-video-proof');
                }}
                className="text-[#072318] hover:text-[#0D6838] hover:underline"
              >
                Certificate Process →
              </a>
            </div>
          </div>
        </section>

        {/* Local Delhi NCR Service Links */}
        <section className="space-y-4">
          <h2 className="font-heading text-xl font-bold text-[#072318]">
            Local Delhi NCR Pickup for {profile.modelName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {profile.localNcrLinks.map((lk) => (
              <a
                key={lk.href + lk.keywordAnchor}
                href={lk.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(lk.href);
                }}
                className="p-4 rounded-xl border border-[#CBE5D4] bg-[#FAFDFB] hover:border-[#0D6838] transition-colors flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#0D6838] shrink-0" />
                  <span className="font-heading text-xs sm:text-sm font-bold text-[#072318]">
                    {lk.keywordAnchor}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
              </a>
            ))}
          </div>
        </section>

        {/* Original Model FAQs */}
        <section className="space-y-4">
          <h2 className="font-heading text-xl font-bold text-[#072318]">
            Frequently Asked Questions — {profile.modelName} Scrapping
          </h2>
          <div className="divide-y divide-[#E2EFE6] border border-[#CBE5D4] rounded-2xl bg-white overflow-hidden">
            {profile.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="p-4 sm:p-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <h3 className="font-heading text-sm sm:text-base font-bold text-[#072318]">
                      {faq.q}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0D6838] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-xs sm:text-sm text-[#4F6659] leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Models & Full Catalogue Navigation */}
        <section className="pt-4 border-t border-[#E2EFE6] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-[#072318]">
              Related Two-Wheeler Scrap Guides
            </h2>
            <a
              href="/bike-scooty-models"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/bike-scooty-models');
              }}
              className="text-xs font-heading font-bold text-[#0D6838] hover:underline"
            >
              Browse All 17 Brands &amp; 2009–2021 Models →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {relatedProfiles.map((rel) => (
              <a
                key={rel.path}
                href={rel.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(rel.path);
                }}
                className="p-4 rounded-xl border border-[#CBE5D4] hover:border-[#0D6838] bg-[#FAFDFB] transition-colors space-y-1"
              >
                <p className="text-xs text-[#4F6659]">
                  {rel.brand} · {rel.vehicleType}
                </p>
                <p className="font-heading text-sm font-bold text-[#072318]">
                  {rel.modelName} Scrapping Guide
                </p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
