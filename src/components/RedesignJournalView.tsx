import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Clock,
  User,
  Calendar,
  MessageSquare,
  FileCode2,
  CheckCircle2,
} from 'lucide-react';
import {
  GUIDES_DATA,
  REUSABLE_BLOG_TEMPLATE_EXAMPLE,
  ReusableBlogArticleSchema,
} from '../config/seo30PagesData';
import { THIRTY_ARTICLE_CONTENT_PLAN } from '../config/seoMasterCommandData';
import {
  ALL_30_BLOG_ARTICLES,
  findBlogArticleBySlug,
  trackGA4Event,
} from '../config/finalSeoEngineData';
import { PageId, PAGE_SEO_REGISTRY } from '../config/redesignData';
import { BusinessConfig, buildWhatsAppLink } from '../config/businessConfig';
import { ResilientImage } from './ResilientImage';

const BLOG_CATEGORIES = [
  'All Articles',
  'Bike Scrapping',
  'Scooty & Scooter Guides',
  'Scrap Valuation',
  'Handover & Legal Safety',
  'Recycling Process',
] as const;

interface RedesignJournalViewProps {
  activeArticleSlug: string | null;
  config: BusinessConfig;
  onSelectArticle: (slug: string | null) => void;
  onOpenGuide: (guideSlug: string) => void;
  onNavigatePage: (page: PageId) => void;
  onBookPickupClick: () => void;
  onOpenModel?: (modelSlug: string) => void;
}

export const RedesignJournalView: React.FC<RedesignJournalViewProps> = ({
  activeArticleSlug,
  config,
  onSelectArticle,
  onOpenGuide,
  onNavigatePage,
  onBookPickupClick,
  onOpenModel,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Articles');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showReusableTemplate, setShowReusableTemplate] = useState<boolean>(false);

  const activeArticle: ReusableBlogArticleSchema | undefined = findBlogArticleBySlug(
    activeArticleSlug
  );

  const filteredArticles = ALL_30_BLOG_ARTICLES.filter((art) => {
    const matchesCategory =
      selectedCategory === 'All Articles' || art.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const whatsappUrl = buildWhatsAppLink(
    config.whatsappNumber,
    'Hello SCRAP ROOT, I read your Blog article on two-wheeler scrapping and want to get a bike/scooty estimate & book doorstep pickup.'
  );

  // ==========================================================================
  // INDIVIDUAL BLOG ARTICLE VIEW (/blog/:slug)
  // ==========================================================================
  if (activeArticle) {
    const relatedArticles = ALL_30_BLOG_ARTICLES.filter((a) =>
      activeArticle.relatedBlogSlugs.includes(a.slug)
    );
    const relatedGuides = GUIDES_DATA.filter((g) =>
      activeArticle.relatedGuideSlugs.includes(g.slug)
    );

    const articleGraphJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': `https://scraproot.in${activeArticle.canonicalPath}#article`,
          headline: activeArticle.h1,
          description: activeArticle.seoDescription,
          image: `https://scraproot.in${activeArticle.heroImage}`,
          author: {
            '@type': 'Organization',
            '@id': 'https://scraproot.in/#organization',
            name: activeArticle.author,
          },
          publisher: {
            '@id': 'https://scraproot.in/#organization',
          },
          datePublished: '2026-12-08',
          dateModified: '2026-12-08',
          mainEntityOfPage: `https://scraproot.in${activeArticle.canonicalPath}`,
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `https://scraproot.in${activeArticle.canonicalPath}#breadcrumb`,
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
              name: 'Blog & Resources',
              item: 'https://scraproot.in/blog',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: activeArticle.title,
              item: `https://scraproot.in${activeArticle.canonicalPath}`,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `https://scraproot.in${activeArticle.canonicalPath}#faq`,
          mainEntity: activeArticle.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
            },
          })),
        },
      ],
    };

    return (
      <div className="bg-gradient-to-b from-white via-[#F5FBF7] to-[#E9F6EE] min-h-screen pb-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleGraphJsonLd) }}
        />

        {/* Breadcrumb Bar */}
        <div className="bg-white border-b border-[#CBE5D4] py-3.5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#4F6659]">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('home');
                }}
                className="font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectArticle(null);
                }}
                className="font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
              >
                Blog &amp; Resources
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#072318] truncate max-w-xs">
                {activeArticle.title}
              </span>
            </nav>

            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onSelectArticle(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All 30 Blog Articles</span>
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
          {/* Editorial Header */}
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#0D6838] text-white font-heading text-xs font-bold">
                {activeArticle.category}
              </span>
              <span className="font-mono-num text-xs text-[#4F6659]">
                Canonical URL: {activeArticle.canonicalPath}
              </span>
            </div>

            <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#072318] tracking-tight leading-tight">
              {activeArticle.h1}
            </h1>

            <p className="text-sm sm:text-lg text-[#2E4A3B] leading-relaxed max-w-4xl">
              {activeArticle.excerpt}
            </p>

            {/* Author & Editorial Metadata */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-[#4F6659]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#072318]">
                <User className="w-3.5 h-3.5 text-[#0D6838]" />
                {activeArticle.author} ({activeArticle.authorRole})
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#0D6838]" />
                Published: {activeArticle.date}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#0D6838]" />
                {activeArticle.readingTime}
              </span>
            </div>
          </header>

          {/* Featured Hero Image */}
          <div className="rounded-2xl overflow-hidden border border-[#CBE5D4] aspect-[16/9] bg-[#EAF7EE] shadow-sm">
            <ResilientImage
              src={activeArticle.heroImage}
              alt={activeArticle.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Two-Column Article Layout: Table of Contents + Related Guides + Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
              {/* Table of Contents */}
              <div className="bg-white border border-[#CBE5D4] rounded-2xl p-5 space-y-3 shadow-2xs">
                <p className="font-mono-num text-xs font-bold uppercase text-[#0D6838]">
                  TABLE OF CONTENTS
                </p>
                <nav className="space-y-2 text-xs sm:text-sm" aria-label="Table of Contents">
                  {activeArticle.toc.map((t) => (
                    <a
                      key={t.id}
                      href={`#${t.id}`}
                      className="block text-[#072318] hover:text-[#0D6838] font-medium leading-snug"
                    >
                      {t.title}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Related Guides Box */}
              <div className="bg-white border border-[#CBE5D4] rounded-2xl p-5 space-y-3 shadow-2xs">
                <p className="font-mono-num text-xs font-bold uppercase text-[#0D6838]">
                  RELATED REGULATORY &amp; MODEL GUIDES
                </p>
                <div className="space-y-2">
                  {relatedGuides.map((g) => (
                    <a
                      key={g.slug}
                      href={`/guides/${g.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenGuide(g.slug);
                      }}
                      className="w-full p-3 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] text-left flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span className="font-heading text-xs font-bold text-[#072318]">
                        {g.shortTitle}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
                    </a>
                  ))}
                  <a
                    href="/models/honda-activa-scrapping"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenModel) onOpenModel('honda-activa-scrapping');
                      else onNavigatePage('model-guides');
                    }}
                    className="w-full p-3 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="font-heading text-xs font-bold text-[#072318]">
                      Honda Activa Scrapping Valuation Guide
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
                  </a>
                  <a
                    href="/models/hero-splendor-scrapping"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenModel) onOpenModel('hero-splendor-scrapping');
                      else onNavigatePage('model-guides');
                    }}
                    className="w-full p-3 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="font-heading text-xs font-bold text-[#072318]">
                      Hero Splendor Scrapping Valuation Guide
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
                  </a>
                </div>
              </div>

              {/* Book Pickup & WhatsApp CTAs */}
              <div className="bg-gradient-to-br from-[#072318] to-[#0B3829] text-white rounded-2xl p-6 space-y-4 border border-[#176B52]">
                <span className="font-mono-num text-xs font-bold text-[#C7F36B] uppercase">
                  100% NO-MISUSE COMMITMENT
                </span>
                <h2 className="font-heading text-lg font-extrabold">
                  Retire Your Bike or Scooty with Free Doorstep Pickup
                </h2>
                <p className="text-xs text-white/80 leading-relaxed">
                  We do not resell vehicle parts — not even tyres. Payment completed at your
                  doorstep at pickup.
                </p>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onBookPickupClick();
                  }}
                  className="w-full py-3 px-4 text-xs font-heading font-extrabold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors text-center block cursor-pointer"
                >
                  Book Free Doorstep Pickup →
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackGA4Event('click_whatsapp', {
                      source_page: activeArticle.canonicalPath,
                    })
                  }
                  className="w-full py-2.5 px-4 text-xs font-heading font-bold text-white bg-[#0D6838] hover:bg-[#094D29] rounded-xl flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#C7F36B]" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={
                    PAGE_SEO_REGISTRY[activeArticle.relatedServicePage as PageId]?.canonicalPath ||
                    '/bike-scrapping'
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage(activeArticle.relatedServicePage as PageId);
                  }}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 rounded-xl transition-colors text-center block cursor-pointer"
                >
                  View Related Service Page →
                </a>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-8">
              {/* Helpful Hindi / Hinglish Customer Takeaway */}
              <div className="bg-[#EFF9F2] border border-[#0D6838]/30 rounded-2xl p-5 space-y-1.5">
                <span className="font-mono-num text-[10px] font-bold uppercase text-[#0D6838]">
                  QUICK HINDI / HINGLISH SUMMARY
                </span>
                <p className="text-xs sm:text-sm font-medium text-[#072318] leading-relaxed">
                  {activeArticle.hinglishTakeaway}
                </p>
              </div>

              {/* Article Body Content (H2 & H3 Hierarchy) */}
              <div className="bg-white border border-[#CBE5D4] rounded-2xl p-6 sm:p-8 space-y-8 shadow-2xs">
                {activeArticle.sections.map((sec) => (
                  <section key={sec.id} id={sec.id} className="space-y-3.5 scroll-mt-20">
                    <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318]">
                      {sec.heading}
                    </h2>
                    {sec.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-base text-[#2E4A3B] leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}
                    {sec.subHeadings && (
                      <div className="space-y-3 pt-1">
                        {sec.subHeadings.map((sh) => (
                          <div
                            key={sh.h3}
                            className="p-4 rounded-xl bg-[#F4FAF6] border border-[#CBE5D4] space-y-1"
                          >
                            <h3 className="font-heading text-sm sm:text-base font-bold text-[#072318]">
                              {sh.h3}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#4F6659] leading-relaxed">
                              {sh.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                    {sec.bullets && (
                      <ul className="space-y-2 pt-1 text-xs sm:text-sm text-[#18211D]">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                {/* Article FAQ Accordion */}
                <div className="pt-6 border-t border-[#CBE5D4] space-y-4">
                  <h2 className="font-heading text-xl font-extrabold text-[#072318]">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-3">
                    {activeArticle.faqs.map((f, i) => {
                      const isOpen = openFaq === i;
                      return (
                        <div
                          key={f.q}
                          className="border border-[#CBE5D4] rounded-xl bg-[#F4FAF6]/70 overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? null : i)}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <h3 className="font-heading font-bold text-sm sm:text-base text-[#072318]">
                              {f.q}
                            </h3>
                            <ChevronDown
                              className={`w-4 h-4 text-[#0D6838] transition-transform ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-4 pt-2 text-xs sm:text-sm text-[#2E4A3B] border-t border-[#CBE5D4]/60">
                              {f.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Blog Articles */}
          <div className="pt-6 border-t border-[#CBE5D4]">
            <h2 className="font-heading text-2xl font-extrabold text-[#072318] mb-6">
              Related Articles from SCRAP ROOT Blog
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.slug}
                  className="bg-white border border-[#CBE5D4] rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#0D6838] mb-2">
                      {rel.category} · {rel.readingTime}
                    </p>
                    <h3 className="font-heading font-bold text-base text-[#072318] mb-2">
                      <a
                        href={`/blog/${rel.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(rel.slug);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="hover:text-[#0D6838] hover:underline"
                      >
                        {rel.title}
                      </a>
                    </h3>
                    <p className="text-xs text-[#4F6659] leading-relaxed mb-4">{rel.excerpt}</p>
                  </div>
                  <a
                    href={`/blog/${rel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectArticle(rel.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // BLOG & RESOURCES HUB (/blog)
  // ==========================================================================
  return (
    <section
      id="scrap-root-blog"
      className="pb-16 bg-gradient-to-b from-white via-[#F4FBF6] to-[#E6F5EB] min-h-screen"
      aria-labelledby="scrap-root-blog-heading"
    >
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#CBE5D4] py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#4F6659]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home');
              }}
              className="font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#072318]">Blog &amp; Resources (30 Articles)</span>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowReusableTemplate((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-heading font-bold text-[#072318] bg-[#F4FAF6] border border-[#CBE5D4] rounded-lg cursor-pointer"
            >
              <FileCode2 className="w-3.5 h-3.5 text-[#0D6838]" />
              <span>{showReusableTemplate ? 'Hide Blog Template' : 'Reusable Blog Template'}</span>
            </button>
            <a
              href="/guides"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('guides');
              }}
              className="px-3 py-1.5 text-xs font-heading font-bold text-white bg-[#0D6838] rounded-lg cursor-pointer"
            >
              Explore 7 Guides →
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#0D6838]">
              SCRAP ROOT EDITORIAL · 30 TWO-WHEELER ARTICLES LIVE
            </span>
            <h1
              id="scrap-root-blog-heading"
              className="font-heading text-3xl sm:text-5xl font-extrabold text-[#072318] tracking-tight mt-1"
            >
              Blog &amp; Resources
            </h1>
            <p className="mt-3 text-sm sm:text-lg text-[#2E4A3B] leading-relaxed">
              30 original, practical articles on bike scrapping in Delhi NCR, two-wheeler scrap
              valuation, scooty retirement, handover safeguards, and pending challan checks.
            </p>
          </div>

          <div className="w-full lg:w-72 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-[#4F6659] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 30 blog articles..."
                aria-label="Search SCRAP ROOT Blog"
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-[#CBE5D4] rounded-full focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
              />
            </div>
          </div>
        </div>

        {/* Reusable Blog Template Preview Panel (Phase 3 Requirement) */}
        {showReusableTemplate && (
          <div className="mb-8 bg-white border-2 border-[#0D6838] rounded-2xl p-6 space-y-4 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono-num text-[11px] font-bold uppercase text-[#0D6838]">
                  PHASE 3 · STANDARDISED EDITORIAL ARCHITECTURE
                </span>
                <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#072318]">
                  Reusable Blog Article Template for Future Two-Wheeler Posts
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#E6F7EB] text-[#0D6838] font-mono-num text-xs font-bold">
                Strictly Two-Wheeler Only
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#4F6659] leading-relaxed">
              Every article in <code>ALL_30_BLOG_ARTICLES</code> automatically inherits connected
              <code>@graph</code> JSON-LD (<code>BlogPosting</code>, <code>BreadcrumbList</code>,{' '}
              <code>FAQPage</code>), H1/H2/H3 structure, Hindi/Hinglish summary block, related guide
              links, and Book Pickup + WhatsApp CTAs:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#F4FAF6] border border-[#CBE5D4]">
                <p className="font-heading font-bold text-[#072318]">1. Required SEO Metadata</p>
                <p className="text-[#4F6659] mt-1">
                  Title: {REUSABLE_BLOG_TEMPLATE_EXAMPLE.seoTitle}
                  <br />
                  Path: {REUSABLE_BLOG_TEMPLATE_EXAMPLE.canonicalPath}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F4FAF6] border border-[#CBE5D4]">
                <p className="font-heading font-bold text-[#072318]">
                  2. Editorial &amp; Hinglish Block
                </p>
                <p className="text-[#4F6659] mt-1">
                  Author: {REUSABLE_BLOG_TEMPLATE_EXAMPLE.author}
                  <br />
                  Hinglish: {REUSABLE_BLOG_TEMPLATE_EXAMPLE.hinglishTakeaway}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F4FAF6] border border-[#CBE5D4]">
                <p className="font-heading font-bold text-[#072318]">
                  3. Built-In Conversion &amp; Internal Links
                </p>
                <p className="text-[#4F6659] mt-1">
                  Includes TOC, H2/H3 sections, FAQ accordion, Related Guides, Book Pickup CTA &amp;
                  WhatsApp CTA.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8">
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-heading font-bold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0D6838] text-white shadow-2xs'
                  : 'bg-white text-[#072318] border border-[#CBE5D4] hover:border-[#0D6838]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* All 30 Blog Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((art) => (
            <article
              key={art.slug}
              className="bg-white border border-[#CBE5D4] rounded-2xl overflow-hidden flex flex-col justify-between group shadow-2xs hover:shadow-md transition-shadow"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAF7EE]">
                  <ResilientImage
                    src={art.heroImage}
                    alt={art.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-[#0D6838] mb-2">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readingTime}</span>
                  </div>
                  <h2 className="font-heading font-extrabold text-base sm:text-lg text-[#072318] leading-snug mb-2">
                    <a
                      href={`/blog/${art.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(art.slug);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-[#0D6838] hover:underline"
                    >
                      {art.title}
                    </a>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4F6659] leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#E2EFE6] flex items-center justify-between">
                <span className="text-[11px] text-[#4F6659]">{art.date}</span>
                <a
                  href={`/blog/${art.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectArticle(art.slug);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 text-xs font-heading font-extrabold text-[#0D6838] hover:underline cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* SECTION 10: 30-ARTICLE EDITORIAL CONTENT SYSTEM & OUTLINES */}
        <div className="mt-12 bg-white border border-[#CBE5D4] rounded-2xl p-5 sm:p-7 space-y-5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono-num text-[10px] font-bold uppercase text-[#0D6838]">
                SECTION 10 · 30-ARTICLE EDITORIAL CONTENT SYSTEM &amp; FACTUAL OUTLINES
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318] mt-0.5">
                Complete 30-Article Two-Wheeler SEO Content Calendar &amp; Outlines
              </h2>
              <p className="text-xs text-[#4F6659] mt-1">
                All 30 editorial topics covering Delhi NCR bike &amp; scooty scrapping, model guides,
                valuation factors, and legal handover protection—fact-checked with zero fabricated
                claims.
              </p>
            </div>
            <a
              href="/models"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('model-guides');
              }}
              className="px-3.5 py-2 rounded-xl bg-[#072318] text-[#C7F36B] font-heading text-xs font-bold cursor-pointer"
            >
              Open 23 Model Valuation Guides →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {THIRTY_ARTICLE_CONTENT_PLAN.map((plan) => (
              <div
                key={plan.articleNumber}
                className="p-4 rounded-xl bg-[#F4FAF6] border border-[#CBE5D4] flex flex-col justify-between space-y-2.5"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[10px] font-bold text-[#0D6838]">
                      ARTICLE #{String(plan.articleNumber).padStart(2, '0')} · {plan.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#E6F7EB] text-[#0D6838] font-mono-num text-[9px] font-bold">
                      LIVE
                    </span>
                  </div>
                  <h3 className="font-heading text-xs sm:text-sm font-bold text-[#072318]">
                    {plan.title}
                  </h3>
                  <p className="font-mono-num text-[10px] text-[#4F6659]">
                    Target Keyword: <strong className="text-[#072318]">{plan.targetKeyword}</strong>
                  </p>
                  <ul className="space-y-0.5 text-[11px] text-[#2E4A3B] pt-1">
                    {plan.h2Outline.map((h2) => (
                      <li key={h2} className="truncate">
                        {h2}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-[#CBE5D4]/70 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-[#4F6659] truncate">
                    {plan.factualComplianceNote}
                  </span>
                  <a
                    href={`/blog/${plan.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectArticle(plan.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="shrink-0 text-[11px] font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
                  >
                    Read Article →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
