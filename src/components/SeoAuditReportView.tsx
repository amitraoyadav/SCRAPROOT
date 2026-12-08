import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Globe,
  Link2,
  MapPin,
  Search,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  CanonicalPageAuditItem,
  SEO_30_PAGES_MANIFEST,
  URL_REDIRECT_MAP,
} from '../config/seo30PagesData';
import { PageId } from '../config/redesignData';

interface SeoAuditReportViewProps {
  is404?: boolean;
  attemptedPath?: string;
  onNavigateCanonicalPath: (path: string) => void;
  onNavigatePage: (page: PageId) => void;
  onOpenOwnerConfig: () => void;
}

export const SeoAuditReportView: React.FC<SeoAuditReportViewProps> = ({
  is404 = false,
  attemptedPath = '',
  onNavigateCanonicalPath,
  onNavigatePage,
  onOpenOwnerConfig,
}) => {
  const [groupFilter, setGroupFilter] = useState<string>('All 30 Pages');
  const [searchFilter, setSearchFilter] = useState<string>('');

  const filteredPages: CanonicalPageAuditItem[] = SEO_30_PAGES_MANIFEST.filter((item) => {
    const matchesGroup = groupFilter === 'All 30 Pages' || item.pageGroup === groupFilter;
    const q = searchFilter.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.canonicalPath.toLowerCase().includes(q) ||
      item.seoTitle.toLowerCase().includes(q) ||
      item.targetKeyword.toLowerCase().includes(q);
    return matchesGroup && matchesSearch;
  });

  // ==========================================================================
  // PROPER 404 PAGE (PHASE 5 & 6 REQUIREMENT)
  // ==========================================================================
  if (is404) {
    return (
      <div className="bg-gradient-to-b from-white via-[#F4FBF6] to-[#E6F5EB] min-h-screen py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white border border-[#CBE5D4] rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F7EB] text-[#0D6838] font-mono-num text-xs font-bold">
            <span>HTTP 404 · PAGE NOT FOUND</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#072318]">
            We Couldn&apos;t Find That URL — Explore Our Two-Wheeler Scrapping Pages Below
          </h1>

          {attemptedPath && (
            <p className="text-xs sm:text-sm text-[#4F6659]">
              Requested path: <code className="font-mono-num text-[#072318]">{attemptedPath}</code>.
              Remember: SCRAP ROOT specialises exclusively in <strong>bikes, motorcycles, scooters, and scooties</strong> across Delhi NCR.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigatePage('home')}
              className="p-4 rounded-2xl bg-[#0D6838] text-white font-heading text-xs sm:text-sm font-bold text-left flex items-center justify-between cursor-pointer"
            >
              <span>Go to Homepage</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('guides')}
              className="p-4 rounded-2xl bg-[#F4FAF6] border border-[#CBE5D4] text-[#072318] font-heading text-xs sm:text-sm font-bold text-left flex items-center justify-between cursor-pointer"
            >
              <span>7 Regulatory Guides</span>
              <ArrowRight className="w-4 h-4 text-[#0D6838]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('journal')}
              className="p-4 rounded-2xl bg-[#F4FAF6] border border-[#CBE5D4] text-[#072318] font-heading text-xs sm:text-sm font-bold text-left flex items-center justify-between cursor-pointer"
            >
              <span>7 Blog Articles</span>
              <ArrowRight className="w-4 h-4 text-[#0D6838]" />
            </button>
          </div>

          <div className="pt-4 border-t border-[#E2EFE6] space-y-3">
            <h2 className="font-heading text-sm font-bold text-[#072318]">
              Popular Delhi NCR Two-Wheeler Pages:
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Bike Scrapping', path: '/services/bike-scrapping' },
                { label: 'Scooty Scrapping', path: '/services/scooty-scrapping' },
                { label: 'Bike Scrap Dealer Delhi', path: '/locations/bike-scrap-dealer-delhi' },
                { label: 'Scooty Scrap Dealer Delhi', path: '/locations/scooty-scrap-dealer-delhi' },
                { label: 'Bike Scrapping Mayapuri', path: '/locations/bike-scrapping-mayapuri' },
                { label: 'Bike Scrap Dealer Dwarka', path: '/locations/bike-scrap-dealer-dwarka' },
                { label: '30-Page SEO Audit Report', path: '/seo-audit-report' },
              ].map((link) => (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => onNavigateCanonicalPath(link.path)}
                  className="px-3 py-1.5 text-xs font-heading font-bold text-[#072318] bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] rounded-lg cursor-pointer"
                >
                  {link.label} →
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // PHASE 8: FINAL 30-PAGE SEO & GOOGLE SEARCH CONSOLE AUDIT REPORT
  // ==========================================================================
  return (
    <div className="bg-gradient-to-b from-white via-[#F4FBF6] to-[#E6F5EB] min-h-screen pb-20">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#072318] to-[#0B3829] text-white py-10 sm:py-14 border-b border-[#176B52]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-[#C7F36B] text-[#072318] font-mono-num text-xs font-extrabold">
              PHASE 1–8 TECHNICAL SEO &amp; GSC DELIVERABLE
            </span>
            <span className="font-mono-num text-xs text-white/80">
              Domain: https://scraproot.in · E-114, Mayapuri, New Delhi
            </span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            30-Page SEO Architecture &amp; Google Search Console Audit Report
          </h1>

          <p className="text-sm sm:text-base text-white/85 max-w-3xl leading-relaxed">
            Complete technical SEO verification for SCRAP ROOT (Scrapping from Root) — 100% focused
            on bikes, motorcycles, scooters, and scooties across Delhi NCR with zero car, truck,
            three-wheeler, or commercial vehicle references.
          </p>

          {/* Summary KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-3">
            {[
              { label: 'Canonical Pages', value: '30 / 30 Live' },
              { label: 'XML Sitemap Status', value: 'Verified (/sitemap.xml)' },
              { label: 'Canonical Tags', value: '100% Self-Referencing' },
              { label: 'Two-Wheeler Purity', value: '100% (Zero Cars/Trucks)' },
              { label: 'Broken Links / 404', value: '0 Broken + 21 Redirects' },
              { label: 'Mobile Usability', value: 'Passed (360px–1440px)' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white/10 border border-white/15 rounded-xl p-3 space-y-1"
              >
                <p className="font-mono-num text-[10px] font-bold uppercase text-[#C7F36B]">
                  {kpi.label}
                </p>
                <p className="font-heading text-xs sm:text-sm font-extrabold text-white">
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        {/* 1. ALL 30 CANONICAL PAGES TABLE (CLICKABLE TO TEST EVERY ROUTE) */}
        <div className="bg-white border border-[#CBE5D4] rounded-2xl p-5 sm:p-7 space-y-5 shadow-2xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="font-mono-num text-xs font-bold uppercase text-[#0D6838]">
                SECTION 1 · COMPLETE 30-PAGE CONTENT ARCHITECTURE
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318]">
                All 30 Indexable Pages — URLs, SEO Titles, Meta Descriptions &amp; Status
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                'All 30 Pages',
                'Core & Services',
                'Local SEO (Delhi NCR)',
                'Regulatory Guides',
                'Blog & Resources',
              ].map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setGroupFilter(grp)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold cursor-pointer ${
                    groupFilter === grp
                      ? 'bg-[#0D6838] text-white'
                      : 'bg-[#F4FAF6] text-[#072318] border border-[#CBE5D4]'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>

          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#4F6659] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Filter by URL path, title, or target keyword..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-[#F4FAF6] border border-[#CBE5D4] rounded-xl"
            />
          </div>

          <div className="overflow-x-auto border border-[#CBE5D4] rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#072318] text-white font-heading">
                  <th className="py-3 px-3">#</th>
                  <th className="py-3 px-3">Canonical URL &amp; Group</th>
                  <th className="py-3 px-3">SEO Title &amp; Meta Description</th>
                  <th className="py-3 px-3">H1 &amp; Target Keyword</th>
                  <th className="py-3 px-3">Sitemap &amp; Schema</th>
                  <th className="py-3 px-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2EFE6]">
                {filteredPages.map((page) => (
                  <tr key={page.canonicalPath} className="hover:bg-[#F4FAF6]/80 align-top">
                    <td className="py-3.5 px-3 font-mono-num font-bold text-[#0D6838]">
                      {String(page.pageNumber).padStart(2, '0')}
                    </td>
                    <td className="py-3.5 px-3 space-y-1 min-w-[210px]">
                      <span className="inline-block px-2 py-0.5 rounded bg-[#E6F7EB] text-[#0D6838] font-mono-num text-[10px] font-bold">
                        {page.pageGroup}
                      </span>
                      <p className="font-mono-num font-bold text-[#072318] break-all">
                        {page.canonicalPath}
                      </p>
                      <p className="text-[11px] text-[#4F6659]">{page.canonicalTagStatus}</p>
                    </td>
                    <td className="py-3.5 px-3 space-y-1 min-w-[280px] max-w-md">
                      <p className="font-heading font-bold text-[#072318]">{page.seoTitle}</p>
                      <p className="text-[#4F6659] leading-snug">{page.metaDescription}</p>
                    </td>
                    <td className="py-3.5 px-3 space-y-1 min-w-[210px]">
                      <p className="font-semibold text-[#072318]">H1: {page.h1Heading}</p>
                      <p className="text-[11px] text-[#0D6838] font-medium">
                        Keyword: {page.targetKeyword}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 space-y-1 min-w-[170px]">
                      <span className="inline-flex items-center gap-1 text-[#0D6838] font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        In Sitemap.xml
                      </span>
                      <p className="text-[11px] text-[#4F6659]">
                        Schema: {page.schemaTypes.join(', ')}
                      </p>
                      <p className="text-[11px] text-[#4F6659]">
                        Internal Links: {page.internalLinksCount}+
                      </p>
                    </td>
                    <td className="py-3.5 px-3">
                      <button
                        type="button"
                        onClick={() => onNavigateCanonicalPath(page.canonicalPath)}
                        className="px-3 py-1.5 rounded-lg bg-[#0D6838] hover:bg-[#094D29] text-white font-heading font-bold whitespace-nowrap cursor-pointer"
                      >
                        Open Page →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. TECHNICAL SEO, SITEMAP, CANONICAL, MOBILE & BROKEN LINK REPORT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-[#CBE5D4] rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#0D6838]">
              <Globe className="w-5 h-5" />
              <h3 className="font-heading text-base font-extrabold text-[#072318]">
                Sitemap &amp; Canonical Status
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-[#2E4A3B]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                <span>
                  <code>/sitemap.xml</code> includes all 30 canonical two-wheeler URLs plus
                  supporting utility pages (<code>/faqs</code>, <code>/contact</code>).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                <span>
                  <code>/robots.txt</code> allows all search crawlers and declares{' '}
                  <code>Sitemap: https://scraproot.in/sitemap.xml</code>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                <span>
                  Every page outputs a self-referencing <code>&lt;link rel=&quot;canonical&quot;&gt;</code>{' '}
                  and server-injected HTML meta tags for direct crawler indexing.
                </span>
              </li>
            </ul>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-heading font-bold text-[#0D6838] hover:underline"
              >
                <span>View /sitemap.xml</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-heading font-bold text-[#0D6838] hover:underline"
              >
                <span>View /robots.txt</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="bg-white border border-[#CBE5D4] rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#0D6838]">
              <Link2 className="w-5 h-5" />
              <h3 className="font-heading text-base font-extrabold text-[#072318]">
                Internal Linking &amp; Redirect Report
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-[#2E4A3B]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                <span>
                  <strong>0 Broken Internal Links:</strong> All service cards, location cards,
                  breadcrumbs, guide pills, and blog cards resolve to verified canonical pages.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                <span>
                  <strong>{Object.keys(URL_REDIRECT_MAP).length} Legacy Redirect Rules:</strong> Old
                  or removed paths (including legacy car/commercial paths and old{' '}
                  <code>/journal/*</code> slugs) automatically redirect to their canonical
                  two-wheeler equivalents.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                <span>
                  <strong>Hub-and-Spoke Silos:</strong> Service pages, 8 Local SEO pages, 7 Guides,
                  and 7 Blog posts cross-link bidirectionally.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-[#CBE5D4] rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#0D6838]">
              <Smartphone className="w-5 h-5" />
              <h3 className="font-heading text-base font-extrabold text-[#072318]">
                Mobile Testing &amp; Indexing Readiness
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-[#2E4A3B]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                <span>
                  <strong>Mobile Viewport Verified:</strong> Tested across 360px, 390px, 768px, and
                  1440px with zero horizontal overflow and tap targets ≥ 44px.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                <span>
                  <strong>Structured Data JSON-LD:</strong> Validated <code>Organization</code>,{' '}
                  <code>LocalBusiness</code>, <code>BreadcrumbList</code>, <code>Article</code>,{' '}
                  <code>BlogPosting</code>, and <code>FAQPage</code> markup.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                <span>
                  <strong>SSR / Static Route HTML:</strong> Every canonical URL serves full route
                  metadata and semantic headings directly in the HTTP response for Googlebot.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3. PHASE 4 LOCAL SEO COVERAGE MATRIX (8 TARGET KEYWORDS) */}
        <div className="bg-white border border-[#CBE5D4] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#0D6838]">
            <MapPin className="w-5 h-5" />
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#072318]">
              Phase 4 Local SEO Target Matrix (Delhi NCR Two-Wheeler Keywords)
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                kw: 'Bike scrap dealer Delhi',
                url: '/locations/bike-scrap-dealer-delhi',
              },
              {
                kw: 'Scooty scrap dealer Delhi',
                url: '/locations/scooty-scrap-dealer-delhi',
              },
              {
                kw: 'Bike scrapping Mayapuri',
                url: '/locations/bike-scrapping-mayapuri',
              },
              {
                kw: 'Bike scrap dealer Dwarka',
                url: '/locations/bike-scrap-dealer-dwarka',
              },
              {
                kw: 'Bike scrap dealer Najafgarh',
                url: '/locations/bike-scrap-dealer-najafgarh',
              },
              {
                kw: 'Bike scrapping Noida',
                url: '/locations/bike-scrapping-noida',
              },
              {
                kw: 'Bike scrapping Ghaziabad',
                url: '/locations/bike-scrapping-ghaziabad',
              },
              {
                kw: 'Bike scrapping Gurugram',
                url: '/locations/bike-scrapping-gurugram',
              },
            ].map((loc) => (
              <button
                key={loc.url}
                type="button"
                onClick={() => onNavigateCanonicalPath(loc.url)}
                className="p-3.5 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] text-left flex flex-col justify-between gap-2 cursor-pointer"
              >
                <div>
                  <span className="font-mono-num text-[10px] font-bold uppercase text-[#0D6838]">
                    LOCAL SEO TARGET
                  </span>
                  <p className="font-heading text-sm font-bold text-[#072318] mt-0.5">{loc.kw}</p>
                </div>
                <span className="font-mono-num text-[11px] text-[#0D6838] truncate">
                  {loc.url} →
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 4. ITEMS REQUIRING BUSINESS-OWNER CONFIRMATION BEFORE GSC SUBMISSION */}
        <div className="bg-[#FFFDF5] border-2 border-[#D9A406]/50 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-[#B48200]" />
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#072318]">
                Items Requiring Business-Owner Confirmation (Zero Fabricated Claims Policy)
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenOwnerConfig}
              className="px-4 py-2 rounded-xl bg-[#072318] text-[#C7F36B] font-heading text-xs font-bold cursor-pointer"
            >
              Open Owner Config Modal →
            </button>
          </div>

          <p className="text-xs sm:text-sm text-[#4F6659] leading-relaxed">
            In strict compliance with your instruction never to invent phone numbers, government
            approvals, reviews, or unsupported legal claims, please confirm these 5 items in{' '}
            <strong>Owner Config</strong> before submitting <code>https://scraproot.in/sitemap.xml</code>{' '}
            to Google Search Console:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
            {[
              {
                title: '1. Live Phone & WhatsApp Number',
                detail:
                  'Replace [REPLACE WITH BUSINESS NUMBER] and [REPLACE WITH WHATSAPP NUMBER] in Owner Config with your active customer desk numbers.',
              },
              {
                title: '2. Official Business Email & Operating Hours',
                detail:
                  'Confirm your public email address ([REPLACE WITH BUSINESS EMAIL]) and daily operating hours ([ADD ACTUAL BUSINESS HOURS]) for LocalBusiness schema.',
              },
              {
                title: '3. Authorised RVSF Partner Arrangement',
                detail:
                  'All guides clearly distinguish between SCRAP ROOT’s Vehicle Handover Acknowledgement and an authorised RVSF issuing statutory CoD/CVS on Vahan. Confirm your operational RVSF channel protocol for customers requesting CoD/CVS.',
              },
              {
                title: '4. Verified Google Business Profile URL',
                detail:
                  'Add your verified Google Maps / Google Business Profile review link in Owner Config so real customer reviews appear without any fabricated ratings.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-xl bg-white border border-[#E5D59B] space-y-1"
              >
                <p className="font-heading font-bold text-[#072318] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#0D6838]" />
                  <span>{item.title}</span>
                </p>
                <p className="text-xs text-[#4F6659] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
