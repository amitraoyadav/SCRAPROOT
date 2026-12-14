import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageSquare,
  PhoneCall,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  BusinessConfig,
  buildWhatsAppLink,
  buildTelLink,
} from '../config/businessConfig';
import {
  INDIA_VEHICLE_CATALOGUE,
  PRIORITY_MODEL_DETAIL_PAGES,
  VehicleEnquirySelection,
} from '../config/indiaVehicleCatalogueData';
import {
  BRAND_SEO_PAGES,
  BrandSeoPageProfile,
} from '../config/phase2VehicleSeoData';
import { trackGA4Event } from '../config/finalSeoEngineData';

interface BrandSeoPageViewProps {
  profile: BrandSeoPageProfile;
  config: BusinessConfig;
  onNavigatePath: (path: string) => void;
  onSelectForEnquiry: (selection: VehicleEnquirySelection) => void;
}

export const BrandSeoPageView: React.FC<BrandSeoPageViewProps> = ({
  profile,
  config,
  onNavigatePath,
  onSelectForEnquiry,
}) => {
  const [modelSearch, setModelSearch] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<'All' | 'Bike' | 'Scooty'>('All');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const brandCatalogueModels = useMemo(
    () => INDIA_VEHICLE_CATALOGUE.filter((m) => m.brand === profile.brand),
    [profile.brand]
  );

  const brandPriorityPages = useMemo(
    () => PRIORITY_MODEL_DETAIL_PAGES.filter((pm) => pm.brand === profile.brand),
    [profile.brand]
  );

  const filteredModels = useMemo(() => {
    const q = modelSearch.trim().toLowerCase();
    return brandCatalogueModels.filter((m) => {
      if (typeFilter !== 'All' && m.vehicleType !== typeFilter) return false;
      if (!q) return true;
      return (
        m.modelName.toLowerCase().includes(q) ||
        m.aliases.some((a) => a.toLowerCase().includes(q)) ||
        m.variants.some((v) => v.name.toLowerCase().includes(q)) ||
        m.years.some((y) => String(y) === q)
      );
    });
  }, [brandCatalogueModels, modelSearch, typeFilter]);

  const hasBikes = brandCatalogueModels.some((m) => m.vehicleType === 'Bike');
  const hasScooties = brandCatalogueModels.some((m) => m.vehicleType === 'Scooty');

  const brandWhatsAppHref = buildWhatsAppLink(
    config.whatsappNumber,
    `Hello SCRAP ROOT, I want to scrap my old ${profile.displayName} two-wheeler in Delhi NCR and check free doorstep pickup availability.`
  );

  const otherBrandPages = BRAND_SEO_PAGES.filter((b) => b.path !== profile.path);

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
              className="hover:text-[#0D6838] font-medium"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/bike-scooty-models"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/bike-scooty-models');
              }}
              className="hover:text-[#0D6838] font-medium"
            >
              Bike &amp; Scooty Models
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#072318] font-semibold">{profile.displayName}</span>
          </nav>

          <a
            href="/bike-scooty-models"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/bike-scooty-models');
            }}
            className="inline-flex items-center gap-1.5 font-heading font-bold text-[#0D6838] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All 17 Brands</span>
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#F4FBF6] to-white border-b border-[#CBE5D4] py-9 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#0D6838]">
              <span>Brand Scrapping Hub</span>
              <span aria-hidden="true">·</span>
              <span>{profile.vehicleScope}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{brandCatalogueModels.length} Models (2009–2021)</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#072318] tracking-tight leading-tight text-balance">
              {profile.h1}
            </h1>

            <p className="text-sm sm:text-base text-[#2E4A3B] leading-relaxed max-w-3xl">
              {profile.introSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  onSelectForEnquiry({
                    vehicleType: hasBikes ? 'Bike' : 'Scooty',
                    manufacturer: profile.brand,
                    model: '',
                    variant: '',
                    manufacturingYear: '2015',
                    city: 'Delhi',
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
              >
                <span>Book Free {profile.brand} Pickup</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={brandWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackGA4Event('click_whatsapp', {
                    source_component: `brand_hero_${profile.slug}`,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#072318] hover:bg-[#103828] text-[#C7F36B] font-heading text-xs sm:text-sm font-extrabold transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp for Instant Offer</span>
              </a>

              <a
                href={buildTelLink(config.phoneDial)}
                onClick={() =>
                  trackGA4Event('click_phone', { source_component: `brand_hero_${profile.slug}` })
                }
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-[#F4FBF6] text-[#072318] border border-[#CBE5D4] font-heading text-xs sm:text-sm font-bold transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#0D6838]" />
                <span className="tabular-nums">{config.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-[#CBE5D4] rounded-2xl p-5 space-y-3">
            <h2 className="font-heading text-sm font-extrabold text-[#072318]">
              {profile.brand} VIN &amp; Chassis Verification Tip
            </h2>
            <p className="text-xs text-[#2E4A3B] leading-relaxed">
              {profile.chassisAndEngineTip}
            </p>
            <div className="pt-2 border-t border-[#E2EFE6] space-y-1.5 text-xs text-[#4F6659]">
              <p className="flex items-center gap-1.5 font-semibold text-[#072318]">
                <ShieldCheck className="w-4 h-4 text-[#0D6838] shrink-0" />
                <span>100% No-Misuse Commitment</span>
              </p>
              <p>
                Free doorstep pickup across Delhi NCR, on-the-spot UPI/cash payment, and scrapping
                certificate coordination through{' '}
                {config.rvsfPartnerName || 'an authorised RVSF partner'}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* Priority Dedicated Model Pages for this Brand */}
        {brandPriorityPages.length > 0 && (
          <section aria-labelledby="brand-priority-models-heading" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2
                  id="brand-priority-models-heading"
                  className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318]"
                >
                  Dedicated {profile.displayName} Model Scrapping Pages
                </h2>
                <p className="text-xs sm:text-sm text-[#4F6659] mt-0.5">
                  Open a dedicated model page for chassis guides, valuation factors, and model-specific FAQs.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {brandPriorityPages.map((pm) => (
                <article
                  key={pm.path}
                  className="bg-[#F4FBF6] border border-[#CBE5D4] rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="text-xs text-[#0D6838] font-medium tabular-nums">
                      {pm.vehicleType} · {pm.manufacturingYearsLabel}
                    </div>
                    <h3 className="font-heading text-base font-extrabold text-[#072318]">
                      <a
                        href={pm.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigatePath(pm.path);
                        }}
                        className="hover:text-[#0D6838] hover:underline"
                      >
                        {pm.modelName} Scrapping in Delhi NCR
                      </a>
                    </h3>
                    <p className="text-xs text-[#2E4A3B] leading-relaxed">
                      {pm.bodyAndMaterialSummary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#CBE5D4]">
                    <a
                      href={pm.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePath(pm.path);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-heading font-bold text-[#0D6838] hover:underline"
                    >
                      <span>View Model Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectForEnquiry({
                          vehicleType: pm.vehicleType,
                          manufacturer: pm.brand,
                          model: pm.modelName,
                          variant: pm.knownVariants[0] || '',
                          manufacturingYear: String(pm.validYears[0] || '2015'),
                          city: 'Delhi',
                        })
                      }
                      className="px-3 py-1.5 rounded-lg bg-[#072318] hover:bg-[#0D6838] text-[#C7F36B] font-heading text-xs font-bold cursor-pointer"
                    >
                      Get Quote
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Complete 2009–2021 Model Directory for this Brand */}
        <section aria-labelledby="brand-all-models-heading" className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2
                id="brand-all-models-heading"
                className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318]"
              >
                All {profile.displayName} Models Accepted (2009–2021)
              </h2>
              <p className="text-xs sm:text-sm text-[#4F6659] mt-0.5 tabular-nums">
                Showing {filteredModels.length} of {brandCatalogueModels.length} verified Indian
                models with launch-to-discontinuation years.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {hasBikes && hasScooties && (
                <div className="flex items-center gap-1 p-1 bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl">
                  {(['All', 'Bike', 'Scooty'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setTypeFilter(tab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-colors cursor-pointer ${
                        typeFilter === tab
                          ? 'bg-[#072318] text-[#C7F36B]'
                          : 'text-[#2E4A3B] hover:text-[#072318]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              )}

              <div className="relative">
                <Search className="w-4 h-4 text-[#0D6838] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={modelSearch}
                  onChange={(e) => setModelSearch(e.target.value)}
                  placeholder={`Filter ${profile.brand} model or year...`}
                  className="pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] w-56 sm:w-64"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#CBE5D4] rounded-2xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#F4FBF6] border-b border-[#CBE5D4] text-[#072318] font-heading">
                  <th className="py-3 px-4 font-bold">Model &amp; Variants</th>
                  <th className="py-3 px-4 font-bold">Type</th>
                  <th className="py-3 px-4 font-bold">Years (2009–2021)</th>
                  <th className="py-3 px-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2EFE6]">
                {filteredModels.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F9FDFA]">
                    <td className="py-3 px-4">
                      <div className="font-heading font-bold text-[#072318]">
                        {item.priorityDetailPath ? (
                          <a
                            href={item.priorityDetailPath}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigatePath(item.priorityDetailPath!);
                            }}
                            className="text-[#0D6838] hover:underline"
                          >
                            {item.brand} {item.modelName}
                          </a>
                        ) : (
                          <span>
                            {item.brand} {item.modelName}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#4F6659] mt-0.5">
                        {item.variants.map((v) => v.name).join(' · ')}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#2E4A3B]">
                      {item.subCategory}
                      {item.discontinued ? ' · Discontinued' : ''}
                    </td>
                    <td className="py-3 px-4 font-mono-num tabular-nums text-xs font-semibold text-[#072318] whitespace-nowrap">
                      {item.startYear}–{item.endYear}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectForEnquiry({
                            vehicleType: item.vehicleType,
                            manufacturer: item.brand,
                            model: item.modelName,
                            variant: item.variants[0]?.name || '',
                            manufacturingYear: String(item.startYear),
                            city: 'Delhi',
                          })
                        }
                        className="px-3 py-1.5 rounded-lg bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs font-bold cursor-pointer"
                      >
                        Scrap Quote
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Brand Highlights & Local Delhi NCR Links */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#CBE5D4] rounded-2xl p-6 space-y-4">
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#072318]">
              How SCRAP ROOT Handles {profile.displayName} Scrapping in Delhi NCR
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#2E4A3B]">
              {profile.brandScrappingHighlights.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#F4FBF6] border border-[#CBE5D4] rounded-2xl p-6 space-y-4">
            <h2 className="font-heading text-lg font-extrabold text-[#072318]">
              Delhi NCR Pickup Zones for {profile.brand}
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {profile.localNcrFocus.map((lk) => (
                <li key={lk.href}>
                  <a
                    href={lk.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(lk.href);
                    }}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-white hover:bg-[#E6F7EB] border border-[#CBE5D4] font-heading font-bold text-[#072318]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#0D6838]" />
                      <span>{lk.label}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0D6838]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Brand-Specific FAQs */}
        <section aria-labelledby="brand-faq-heading" className="space-y-4">
          <h2
            id="brand-faq-heading"
            className="font-heading text-xl font-extrabold text-[#072318]"
          >
            {profile.displayName} Scrapping FAQs
          </h2>
          <div className="divide-y divide-[#CBE5D4] border border-[#CBE5D4] rounded-2xl overflow-hidden">
            {profile.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-heading text-sm font-bold text-[#072318] hover:bg-[#F4FBF6] cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0D6838] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#2E4A3B] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Other Major Brand Hubs */}
        <section className="pt-4 border-t border-[#E2EFE6] space-y-3">
          <h2 className="font-heading text-base font-extrabold text-[#072318]">
            Explore Other Two-Wheeler Brand Scrapping Hubs
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {otherBrandPages.map((ob) => (
              <a
                key={ob.path}
                href={ob.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(ob.path);
                }}
                className="p-3 rounded-xl bg-[#F4FBF6] hover:bg-[#E4F5EA] border border-[#CBE5D4] font-heading text-xs font-bold text-[#072318] transition-colors"
              >
                {ob.brand} Scrap →
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
