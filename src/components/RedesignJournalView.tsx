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
  BLOG_ARTICLES_DATA,
  GUIDES_DATA,
  REUSABLE_BLOG_TEMPLATE_EXAMPLE,
  ReusableBlogArticleSchema,
} from '../config/seo30PagesData';
import { PageId } from '../config/redesignData';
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
}

export const RedesignJournalView: React.FC<RedesignJournalViewProps> = ({
  activeArticleSlug,
  config,
  onSelectArticle,
  onOpenGuide,
  onNavigatePage,
  onBookPickupClick,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Articles');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showReusableTemplate, setShowReusableTemplate] = useState<boolean>(false);

  const activeArticle: ReusableBlogArticleSchema | undefined = activeArticleSlug
    ? BLOG_ARTICLES_DATA.find((a) => a.slug === activeArticleSlug)
    : undefined;

  const filteredArticles = BLOG_ARTICLES_DATA.filter((art) => {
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
    const relatedArticles = BLOG_ARTICLES_DATA.filter((a) =>
      activeArticle.relatedBlogSlugs.includes(a.slug)
    );
    const relatedGuides = GUIDES_DATA.filter((g) =>
      activeArticle.relatedGuideSlugs.includes(g.slug)
    );

    const articleJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: activeArticle.h1,
      description: activeArticle.seoDescription,
      author: {
        '@type': 'Organization',
        name: activeArticle.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'SCRAP ROOT',
      },
      datePublished: '2026-12-07',
      mainEntityOfPage: `https://scraproot.in${activeArticle.canonicalPath}`,
    };

    const faqJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: activeArticle.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    };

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
    };

    return (
      <div className="bg-gradient-to-b from-white via-[#F5FBF7] to-[#E9F6EE] min-h-screen pb-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />

        {/* Breadcrumb Bar */}
        <div className="bg-white border-b border-[#CBE5D4] py-3.5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#4F6659]">
              <button
                type="button"
                onClick={() => onNavigatePage('home')}
                className="font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                className="font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
              >
                Blog &amp; Resources
              </button>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#072318] truncate max-w-xs">
                {activeArticle.title}
              </span>
            </nav>

            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All 7 Blog Articles</span>
            </button>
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
                  RELATED REGULATORY GUIDES
                </p>
                <div className="space-y-2">
                  {relatedGuides.map((g) => (
                    <button
                      key={g.slug}
                      type="button"
                      onClick={() => onOpenGuide(g.slug)}
                      className="w-full p-3 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] text-left flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span className="font-heading text-xs font-bold text-[#072318]">
                        {g.shortTitle}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D6838] shrink-0" />
                    </button>
                  ))}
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
                <button
                  type="button"
                  onClick={onBookPickupClick}
                  className="w-full py-3 px-4 text-xs font-heading font-extrabold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors cursor-pointer"
                >
                  Book Free Doorstep Pickup →
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 text-xs font-heading font-bold text-white bg-[#0D6838] hover:bg-[#094D29] rounded-xl flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#C7F36B]" />
                  <span>Chat on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigatePage(activeArticle.relatedServicePage as PageId)}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 rounded-xl transition-colors cursor-pointer"
                >
                  View Related Service Page →
                </button>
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
                      {rel.title}
                    </h3>
                    <p className="text-xs text-[#4F6659] leading-relaxed mb-4">{rel.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArticle(rel.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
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
            <button
              type="button"
              onClick={() => onNavigatePage('home')}
              className="font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#072318]">Blog &amp; Resources</span>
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
            <button
              type="button"
              onClick={() => onNavigatePage('guides')}
              className="px-3 py-1.5 text-xs font-heading font-bold text-white bg-[#0D6838] rounded-lg cursor-pointer"
            >
              Explore 7 Guides →
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#0D6838]">
              SCRAP ROOT EDITORIAL · TWO-WHEELER KNOWLEDGE HUB
            </span>
            <h1
              id="scrap-root-blog-heading"
              className="font-heading text-3xl sm:text-5xl font-extrabold text-[#072318] tracking-tight mt-1"
            >
              Blog &amp; Resources
            </h1>
            <p className="mt-3 text-sm sm:text-lg text-[#2E4A3B] leading-relaxed">
              Original, practical articles on bike scrapping in Delhi, two-wheeler scrap valuation,
              scooty retirement, handover safeguards, and pending challan checks.
            </p>
          </div>

          <div className="w-full lg:w-72 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-[#4F6659] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 7 blog articles..."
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
              Every future article added to <code>BLOG_ARTICLES_DATA</code> automatically inherits
              breadcrumb JSON-LD, <code>BlogPosting</code> &amp; <code>FAQPage</code> schema,
              H1/H2/H3 structure, Hindi/Hinglish summary block, related guide links, and Book
              Pickup + WhatsApp CTAs:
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

        {/* 7 Approved Blog Articles Grid */}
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
                    {art.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4F6659] leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#E2EFE6] flex items-center justify-between">
                <span className="text-[11px] text-[#4F6659]">{art.date}</span>
                <button
                  type="button"
                  onClick={() => {
                    onSelectArticle(art.slug);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 text-xs font-heading font-extrabold text-[#0D6838] hover:underline cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
