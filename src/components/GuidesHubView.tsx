import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileCheck2,
  MapPin,
  MessageSquare,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  BLOG_ARTICLES_DATA,
  GUIDE_PILL_CATEGORIES,
  GUIDES_DATA,
  GuideBlueprint,
  GuideCategory,
} from '../config/seo30PagesData';
import { PAGE_SEO_REGISTRY, PageId } from '../config/redesignData';
import { BusinessConfig, buildWhatsAppLink } from '../config/businessConfig';
import { ResilientImage } from './ResilientImage';

interface GuidesHubViewProps {
  activeGuideSlug: string | null;
  config: BusinessConfig;
  onSelectGuide: (slug: string | null) => void;
  onOpenBlogArticle: (slug: string) => void;
  onNavigatePage: (page: PageId) => void;
  onBookPickupClick: () => void;
}

export const GuidesHubView: React.FC<GuidesHubViewProps> = ({
  activeGuideSlug,
  config,
  onSelectGuide,
  onOpenBlogArticle,
  onNavigatePage,
  onBookPickupClick,
}) => {
  const [activeCategory, setActiveCategory] = useState<GuideCategory>('All Guides');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeGuide: GuideBlueprint | undefined = activeGuideSlug
    ? GUIDES_DATA.find((g) => g.slug === activeGuideSlug)
    : undefined;

  const filteredGuides = GUIDES_DATA.filter((g) => {
    const matchesCat = activeCategory === 'All Guides' || g.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const whatsappUrl = buildWhatsAppLink(
    config.whatsappNumber,
    'Hello SCRAP ROOT, I read your Two-Wheeler Scrapping Guide and want to check documentation & book doorstep pickup in Delhi NCR.'
  );

  // ==========================================================================
  // INDIVIDUAL GUIDE PAGE VIEW (/guides/:slug)
  // ==========================================================================
  if (activeGuide) {
    const relatedGuides = GUIDES_DATA.filter((g) =>
      activeGuide.relatedGuideSlugs.includes(g.slug)
    );
    const relatedBlogs = BLOG_ARTICLES_DATA.filter((b) =>
      activeGuide.relatedBlogSlugs.includes(b.slug)
    );

    const breadcrumbJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://scraproot.in/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Two-Wheeler Scrapping Guides',
          item: 'https://scraproot.in/guides',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: activeGuide.shortTitle,
          item: `https://scraproot.in${activeGuide.canonicalPath}`,
        },
      ],
    };

    const articleJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: activeGuide.h1,
      description: activeGuide.seoDescription,
      author: {
        '@type': 'Organization',
        name: 'SCRAP ROOT Compliance & Documentation Desk',
      },
      publisher: {
        '@type': 'Organization',
        name: 'SCRAP ROOT',
      },
      datePublished: '2026-12-07',
      mainEntityOfPage: `https://scraproot.in${activeGuide.canonicalPath}`,
    };

    const faqJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: activeGuide.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    };

    return (
      <div className="bg-gradient-to-b from-white via-[#F5FBF7] to-[#EDF7F0] min-h-screen pb-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Breadcrumb Navigation Bar */}
        <div className="bg-white border-b border-[#CBE5D4] py-3.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-[#4F6659] overflow-x-auto"
            >
              <button
                type="button"
                onClick={() => onNavigatePage('home')}
                className="font-heading font-bold text-[#0D6838] hover:underline cursor-pointer shrink-0"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onSelectGuide(null)}
                className="font-heading font-bold text-[#0D6838] hover:underline cursor-pointer shrink-0"
              >
                Guides
              </button>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#072318] truncate">
                {activeGuide.shortTitle}
              </span>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectGuide(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-heading font-bold text-[#072318] bg-[#F4FAF6] border border-[#CBE5D4] rounded-lg cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#0D6838]" />
                <span>All 7 Guides</span>
              </button>
              <button
                type="button"
                onClick={onBookPickupClick}
                className="px-3.5 py-1.5 text-xs font-heading font-bold text-white bg-[#0D6838] hover:bg-[#094D29] rounded-lg cursor-pointer"
              >
                Book Pickup →
              </button>
            </div>
          </div>
        </div>

        {/* Guide Hero Header */}
        <header className="bg-gradient-to-b from-[#072318] to-[#0B3829] text-white py-10 sm:py-14 border-b border-[#176B52]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#C7F36B] text-[#072318] font-heading text-xs font-extrabold">
                {activeGuide.category}
              </span>
              <span className="font-mono-num text-xs text-white/75">
                Canonical URL: {activeGuide.canonicalPath}
              </span>
            </div>

            <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {activeGuide.h1}
            </h1>

            <p className="text-sm sm:text-lg text-white/85 leading-relaxed max-w-3xl">
              {activeGuide.summary}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#C7F36B]" />
                {activeGuide.readingTime}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="w-3.5 h-3.5 text-[#C7F36B]" />
                Reviewed by SCRAP ROOT Compliance Desk ({activeGuide.lastUpdated})
              </span>
            </div>
          </div>
        </header>

        {/* Quick Jump Pill Bar Across All 7 Guides */}
        <div className="bg-white border-b border-[#CBE5D4] py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto">
            {GUIDES_DATA.map((g) => (
              <button
                key={g.slug}
                type="button"
                onClick={() => {
                  onSelectGuide(g.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3.5 py-1.5 text-xs font-heading font-bold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  g.slug === activeGuide.slug
                    ? 'bg-[#0D6838] text-white shadow-2xs'
                    : 'bg-[#F4FAF6] text-[#072318] border border-[#CBE5D4] hover:border-[#0D6838]'
                }`}
              >
                {g.shortTitle}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
          {/* RVSF vs SCRAP ROOT Regulatory Distinction Banner */}
          <div className="rounded-2xl bg-[#072318] text-white border border-[#0D6838] p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4 shadow-md">
            <div className="w-10 h-10 rounded-xl bg-[#C7F36B]/15 border border-[#C7F36B]/40 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#C7F36B]" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#C7F36B]">
                TRANSPARENT REGULATORY &amp; RVSF DISCLOSURE
              </p>
              <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
                {activeGuide.rvsfDistinctionNotice}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar: TOC, Official Portals & Book Pickup CTA */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
              {/* Featured Visual */}
              <div className="rounded-2xl overflow-hidden border border-[#CBE5D4] bg-white shadow-2xs">
                <div className="aspect-[16/10] w-full bg-[#EAF7EE]">
                  <ResilientImage
                    src={activeGuide.heroImage}
                    alt={activeGuide.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 text-[11px] text-[#4F6659] bg-[#F4FAF6] border-t border-[#CBE5D4]">
                  {activeGuide.imageAlt}
                </div>
              </div>

              {/* Official Government Portal Links */}
              <div className="bg-white border border-[#CBE5D4] rounded-2xl p-5 space-y-3">
                <p className="font-mono-num text-xs font-bold uppercase text-[#0D6838]">
                  OFFICIAL GOVERNMENT SOURCES
                </p>
                <div className="space-y-3">
                  {activeGuide.officialPortals.map((portal) => (
                    <a
                      key={portal.url}
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-heading text-xs font-bold text-[#072318]">
                          {portal.label}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
                      </div>
                      <p className="text-[11px] font-semibold text-[#0D6838] mt-0.5">
                        {portal.authority}
                      </p>
                      <p className="text-[11px] text-[#4F6659] mt-1 leading-snug">
                        {portal.purpose}
                      </p>
                    </a>
                  ))}
                </div>
              </div>

              {/* Book Pickup & WhatsApp CTAs */}
              <div className="bg-gradient-to-br from-[#072318] to-[#0B3829] text-white rounded-2xl p-5 space-y-3.5 border border-[#176B52]">
                <span className="font-mono-num text-[11px] font-bold uppercase text-[#C7F36B]">
                  TWO-WHEELER SPECIALISTS · DELHI NCR
                </span>
                <h2 className="font-heading text-lg font-extrabold text-white">
                  Need Help Scrapping Your Old Bike or Scooty?
                </h2>
                <p className="text-xs text-white/80 leading-relaxed">
                  Free doorstep pickup across Delhi, Noida, Gurugram, Ghaziabad &amp; Faridabad with
                  payment at pickup and our 100% No-Misuse Commitment.
                </p>
                <button
                  type="button"
                  onClick={onBookPickupClick}
                  className="w-full py-3 px-4 rounded-xl bg-[#C7F36B] hover:bg-[#b8e855] text-[#072318] font-heading text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Free Doorstep Pickup</span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#C7F36B]" />
                  <span>Ask Documentation Desk on WhatsApp</span>
                </a>
              </div>
            </aside>

            {/* Right Main Content Column */}
            <div className="lg:col-span-8 space-y-8">
              {/* Helpful Hindi / Hinglish Customer Explanation Box (Phase 7) */}
              <div className="bg-[#EFF9F2] border-2 border-[#0D6838]/30 rounded-2xl p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#0D6838] text-white font-mono-num text-[10px] font-bold uppercase">
                    CUSTOMER EXPLAINER
                  </span>
                  <h2 className="font-heading text-base sm:text-lg font-extrabold text-[#072318]">
                    {activeGuide.hinglishSummaryTitle}
                  </h2>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#18211D] leading-relaxed">
                  {activeGuide.hinglishSummaryPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Main H2 & H3 Guide Sections */}
              <div className="bg-white border border-[#CBE5D4] rounded-2xl p-6 sm:p-8 space-y-8 shadow-2xs">
                {activeGuide.sections.map((sec) => (
                  <section key={sec.id} id={sec.id} className="space-y-4 scroll-mt-20">
                    <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318]">
                      {sec.h2}
                    </h2>
                    {sec.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-base text-[#2E4A3B] leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}

                    {sec.subSections && (
                      <div className="space-y-3 pt-1">
                        {sec.subSections.map((sub) => (
                          <div
                            key={sub.h3}
                            className="p-4 rounded-xl bg-[#F4FAF6] border border-[#CBE5D4] space-y-1.5"
                          >
                            <h3 className="font-heading text-sm sm:text-base font-bold text-[#072318]">
                              {sub.h3}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#4F6659] leading-relaxed">
                              {sub.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.bullets && (
                      <ul className="space-y-2.5 pt-1 text-xs sm:text-sm text-[#18211D]">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* Relevant FAQs Section */}
              <div className="bg-white border border-[#CBE5D4] rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xs">
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318]">
                  Frequently Asked Questions — {activeGuide.shortTitle}
                </h2>
                <div className="space-y-3">
                  {activeGuide.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={faq.q}
                        className="border border-[#CBE5D4] rounded-xl bg-[#F4FAF6]/70 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <h3 className="font-heading font-bold text-sm sm:text-base text-[#072318]">
                            {faq.q}
                          </h3>
                          <ChevronDown
                            className={`w-4 h-4 text-[#0D6838] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 pt-2 text-xs sm:text-sm text-[#2E4A3B] border-t border-[#CBE5D4]/60 leading-relaxed">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Internal Links to Service Pages & Local Delhi NCR Pages */}
              <div className="bg-white border border-[#CBE5D4] rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xs">
                <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#072318]">
                  Explore Related Two-Wheeler Services &amp; Delhi NCR Locations
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="font-mono-num text-[11px] font-bold uppercase text-[#0D6838]">
                      Two-Wheeler Service Pages
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeGuide.relatedServiceIds.map((sid) => {
                        const pageMeta = PAGE_SEO_REGISTRY[sid as PageId];
                        if (!pageMeta) return null;
                        return (
                          <button
                            key={sid}
                            type="button"
                            onClick={() => onNavigatePage(sid as PageId)}
                            className="px-3 py-2 text-xs font-heading font-bold text-[#072318] bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] rounded-xl cursor-pointer"
                          >
                            {pageMeta.label} →
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono-num text-[11px] font-bold uppercase text-[#0D6838]">
                      Delhi NCR Local Pickup Pages
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeGuide.relatedLocationIds.map((lid) => {
                        const pageMeta = PAGE_SEO_REGISTRY[lid as PageId];
                        if (!pageMeta) return null;
                        return (
                          <button
                            key={lid}
                            type="button"
                            onClick={() => onNavigatePage(lid as PageId)}
                            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-heading font-bold text-[#072318] bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] rounded-xl cursor-pointer"
                          >
                            <MapPin className="w-3 h-3 text-[#0D6838]" />
                            <span>{pageMeta.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Guides & Related Blog Articles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-[#CBE5D4] rounded-2xl p-5 space-y-3">
                  <h2 className="font-heading text-base font-extrabold text-[#072318]">
                    Related Regulatory Guides
                  </h2>
                  <div className="space-y-2.5">
                    {relatedGuides.map((rg) => (
                      <button
                        key={rg.slug}
                        type="button"
                        onClick={() => {
                          onSelectGuide(rg.slug);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full p-3 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] text-left flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div>
                          <span className="text-[10px] font-mono-num font-bold text-[#0D6838] uppercase">
                            {rg.category}
                          </span>
                          <p className="font-heading text-xs sm:text-sm font-bold text-[#072318]">
                            {rg.title}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0D6838] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-[#CBE5D4] rounded-2xl p-5 space-y-3">
                  <h2 className="font-heading text-base font-extrabold text-[#072318]">
                    Related Blog Articles
                  </h2>
                  <div className="space-y-2.5">
                    {relatedBlogs.map((rb) => (
                      <button
                        key={rb.slug}
                        type="button"
                        onClick={() => onOpenBlogArticle(rb.slug)}
                        className="w-full p-3 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] text-left flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div>
                          <span className="text-[10px] font-mono-num font-bold text-[#0D6838] uppercase">
                            {rb.category}
                          </span>
                          <p className="font-heading text-xs sm:text-sm font-bold text-[#072318]">
                            {rb.title}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0D6838] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // GUIDES HUB PAGE (/guides) WITH CLICKABLE PILL-SHAPED CATEGORY TABS
  // ==========================================================================
  return (
    <div className="bg-gradient-to-b from-white via-[#F4FBF6] to-[#E6F5EB] min-h-screen pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#CBE5D4] py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#4F6659]">
            <button
              type="button"
              onClick={() => onNavigatePage('home')}
              className="font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#072318]">Two-Wheeler Scrapping Guides</span>
          </nav>

          <button
            type="button"
            onClick={onBookPickupClick}
            className="px-3.5 py-1.5 text-xs font-heading font-bold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-lg cursor-pointer"
          >
            Get Free Estimate →
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-10 sm:py-14 border-b border-[#CBE5D4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#0D6838]">
              SCRAP ROOT REGULATORY &amp; CUSTOMER KNOWLEDGE CENTRE
            </span>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#072318] tracking-tight">
              Two-Wheeler Scrapping Guides
            </h1>
            <p className="text-sm sm:text-lg text-[#2E4A3B] leading-relaxed">
              Clear, factual guides for bike, scooty, scooter, and motorcycle owners across Delhi
              NCR—covering Certificate of Deposit (CoD), Certificate of Vehicle Scrapping (CVS), RC
              cancellation, road tax rules, financed vehicles, and document checklists.
            </p>
          </div>

          {/* Clickable Pill-Shaped Category Tabs + Search Bar */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Guide Categories"
            >
              {GUIDE_PILL_CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2.5 rounded-full font-heading text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0D6838] text-white shadow-sm'
                        : 'bg-white text-[#072318] border border-[#CBE5D4] hover:border-[#0D6838] hover:bg-[#F4FAF6]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#4F6659] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 7 two-wheeler guides..."
                aria-label="Search two-wheeler guides"
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-[#CBE5D4] rounded-full focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7 Guides Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => (
            <article
              key={guide.slug}
              className="bg-white border border-[#CBE5D4] rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md transition-shadow"
            >
              <div>
                <div className="aspect-[16/10] w-full bg-[#EAF7EE] relative overflow-hidden">
                  <ResilientImage
                    src={guide.heroImage}
                    alt={guide.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#072318]/90 text-[#C7F36B] font-heading text-[11px] font-bold">
                    {guide.category}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-[#4F6659]">
                    <span className="font-mono-num font-bold text-[#0D6838]">
                      GUIDE #{guide.pageNumber - 16}
                    </span>
                    <span>{guide.readingTime}</span>
                  </div>

                  <h2 className="font-heading text-lg font-extrabold text-[#072318] leading-snug">
                    {guide.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#4F6659] leading-relaxed">
                    {guide.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#E2EFE6] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onSelectGuide(guide.slug);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-extrabold text-[#0D6838] hover:underline cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onBookPickupClick}
                  className="px-3 py-1.5 text-xs font-heading font-bold text-[#072318] bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] rounded-lg cursor-pointer"
                >
                  Book Pickup
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* RVSF & No-Misuse Corporate Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#072318] via-[#0B3829] to-[#0D4A34] text-white p-6 sm:p-8 border border-[#176B52] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#C7F36B]">
              100% NO-MISUSE COMMITMENT · TRANSPARENT DOCUMENTATION
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-white">
              Have Questions About CoD, CVS, or RC Cancellation for Your Bike or Scooty?
            </h2>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              Our documentation desk at E-114, Mayapuri explains the exact paperwork and RVSF
              certificate eligibility for your two-wheeler before you schedule doorstep pickup.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookPickupClick}
              className="px-5 py-3 rounded-xl bg-[#C7F36B] hover:bg-[#b8e855] text-[#072318] font-heading text-xs font-extrabold cursor-pointer"
            >
              Get Instant Estimate →
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-heading text-xs font-bold border border-white/20"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#C7F36B]" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
