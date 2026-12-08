import React, { useState, useMemo } from 'react';
import {
  ChevronDown,
  MessageSquare,
  Search,
  X,
  HelpCircle,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  FaqItem,
  BusinessConfig,
  buildWhatsAppLink,
} from '../config/businessConfig';

interface FaqSectionProps {
  config: BusinessConfig;
  isStandalonePage?: boolean;
  compact?: boolean;
}

const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Valuation & Payment',
  'Pickup & Areas',
  'RC & Documents',
  'No-Misuse & Recycling',
  'Certificates',
];

export const FaqSection: React.FC<FaqSectionProps> = ({
  config,
  isStandalonePage = false,
  compact = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id || null);
  const [showAllInCompact, setShowAllInCompact] = useState<boolean>(false);

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const displayedFaqs = useMemo(() => {
    if (compact && !showAllInCompact && !searchQuery.trim() && selectedCategory === 'All') {
      return filteredFaqs.slice(0, 6);
    }
    return filteredFaqs;
  }, [compact, showAllInCompact, searchQuery, selectedCategory, filteredFaqs]);

  // FAQPage JSON-LD schema strictly for visible FAQs
  const visibleFaqSchema = useMemo(() => {
    if (displayedFaqs.length === 0) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: displayedFaqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    };
  }, [displayedFaqs]);

  return (
    <section
      id="smart-faq-section"
      className={`${
        isStandalonePage
          ? 'py-10 sm:py-14'
          : compact
          ? 'py-10 sm:py-14'
          : 'py-14 sm:py-20'
      } bg-[#F5F2E9] border-b border-[#D9E2D9]`}
      aria-labelledby="smart-faq-heading"
    >
      {visibleFaqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(visibleFaqSchema) }}
        />
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-3xl mb-6">
          <span className="font-mono-num text-[11px] font-bold tracking-widest uppercase text-[#0D6838]">
            FREQUENTLY ASKED QUESTIONS
          </span>
          {isStandalonePage ? (
            <h1
              id="smart-faq-heading"
              className="font-heading text-2xl sm:text-4xl font-extrabold text-[#102A24] tracking-tight mt-0.5"
            >
              Frequently Asked Questions
            </h1>
          ) : (
            <h2
              id="smart-faq-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-[#102A24] tracking-tight mt-0.5"
            >
              FAQs
            </h2>
          )}
          <p className="mt-1.5 text-xs sm:text-sm text-[#77827A] leading-relaxed">
            Clear answers about vehicle valuation, free doorstep pickup, RC &amp; documents, and our
            100% No-Misuse Commitment.
          </p>
        </div>

        {/* Search Input + Category Filter Tabs */}
        <div className="bg-white border border-[#D9E2D9] rounded-2xl p-3 sm:p-4 mb-5 space-y-3">
          <div className="relative">
            <label htmlFor="faq-search-input" className="sr-only">
              Search Frequently Asked Questions
            </label>
            <Search className="w-4 h-4 text-[#77827A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="faq-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. RC lost, loan, tyres, payment)..."
              className="w-full pl-10 pr-9 py-2.5 text-base sm:text-xs bg-[#F5F2E9]/70 border border-[#D9E2D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#36A66A]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#77827A] hover:text-[#18211D] cursor-pointer"
                aria-label="Clear search query"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {FAQ_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-heading font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#072318] text-[#C7F36B]'
                      : 'bg-[#F5F2E9] text-[#18211D] hover:bg-[#D9E2D9]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Expandable Accordion List */}
        {displayedFaqs.length === 0 ? (
          <div className="bg-white border border-[#D9E2D9] rounded-2xl p-6 text-center space-y-2.5">
            <HelpCircle className="w-7 h-7 text-[#0D6838] mx-auto" />
            <p className="font-heading font-bold text-sm text-[#18211D]">
              No matching questions found for &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 text-xs font-heading font-bold text-[#072318] bg-[#C7F36B] rounded-xl cursor-pointer"
            >
              Reset FAQ Filters
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {displayedFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#D9E2D9] rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-4 sm:px-5 py-3.5 text-left flex items-start sm:items-center justify-between gap-3 hover:bg-[#F5F2E9]/40 transition-colors cursor-pointer"
                  >
                    <div className="space-y-0.5">
                      <span className="inline-block font-mono-num text-[10px] font-bold uppercase tracking-wider text-[#0D6838] bg-[#F5F2E9] px-2 py-0.5 rounded">
                        {item.category}
                      </span>
                      <p className="font-heading font-bold text-xs sm:text-sm text-[#102A24] leading-snug">
                        {item.question}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0D6838] shrink-0 mt-1 sm:mt-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 pt-2 text-xs sm:text-sm text-[#77827A] leading-relaxed border-t border-[#D9E2D9]/60 animate-step-enter">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {compact &&
          !showAllInCompact &&
          !searchQuery.trim() &&
          selectedCategory === 'All' &&
          filteredFaqs.length > 6 && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setShowAllInCompact(true)}
                className="px-4 py-2 text-xs font-heading font-bold text-[#102A24] bg-white hover:bg-[#D9E2D9]/50 border border-[#D9E2D9] rounded-xl cursor-pointer"
              >
                Show All {filteredFaqs.length} FAQs ↓
              </button>
            </div>
          )}

        {/* Direct Question CTA Bar */}
        <div className="mt-6 p-4 sm:p-5 bg-[#072318] text-white rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-heading font-bold text-sm sm:text-base text-white">
              Have a question about your specific vehicle or RC?
            </h3>
            <p className="text-xs text-white/80 mt-0.5">
              Our Mayapuri desk will verify your exact requirement before you schedule pickup.
            </p>
          </div>
          <a
            href={buildWhatsAppLink(
              config.whatsappNumber,
              'Hello SCRAP ROOT, I have a question regarding vehicle scrapping requirements and pickup availability.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-heading font-bold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
