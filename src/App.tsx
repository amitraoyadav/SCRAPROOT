/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  PhoneCall,
  MessageSquare,
  MapPin,
  Clock,
  Mail,
  ExternalLink,
  Settings,
  Truck,
  Scale,
  Recycle,
  FileCheck2,
  Menu,
  X,
  PlusCircle,
  Trash2,
} from 'lucide-react';
import {
  BusinessConfig,
  DEFAULT_BUSINESS_CONFIG,
  VerifiedCustomerReview,
  SERVICE_AREA_CARDS,
  buildWhatsAppLink,
  buildTelLink,
} from './config/businessConfig';
import {
  PageId,
  PAGE_SEO_REGISTRY,
} from './config/redesignData';
import {
  GUIDES_DATA,
  URL_REDIRECT_MAP,
} from './config/seo30PagesData';
import { TWO_WHEELER_MODEL_PROFILES } from './config/seoMasterCommandData';
import {
  ALL_30_BLOG_ARTICLES,
  findBlogArticleBySlug,
  findModelProfileBySlug,
  BRANDED_OG_IMAGES,
  trackGA4Event,
} from './config/finalSeoEngineData';
import { captureSessionFirstTouchAttribution } from './config/phase16LeadBiEngine';
import { ScrapRootLogo } from './components/ScrapRootLogo';
import { ResilientImage } from './components/ResilientImage';
import { CompactEstimateCard } from './components/CompactEstimateCard';
import { SmartEnquiryWizard } from './components/SmartEnquiryWizard';
import { FaqSection } from './components/FaqSection';
import { GuidesHubView } from './components/GuidesHubView';
import { RedesignJournalView } from './components/RedesignJournalView';
import { RedesignSubpages } from './components/RedesignSubpages';
import { SeoAuditReportView } from './components/SeoAuditReportView';
import { OwnerConfigModal } from './components/OwnerConfigModal';

const STORAGE_KEY_CONFIG = 'scrap_root_business_config_v5';
const STORAGE_KEY_REVIEWS = 'scrap_root_verified_reviews_v5';

export default function App() {
  const [config, setConfig] = useState<BusinessConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CONFIG);
      if (saved) {
        const parsed = JSON.parse(saved);
        const isLegacyPhone = (val: unknown) =>
          typeof val !== 'string' ||
          !val.trim() ||
          val.includes('919999999999') ||
          val.includes('99999') ||
          val.includes('REPLACE');

        return {
          ...DEFAULT_BUSINESS_CONFIG,
          ...parsed,
          phoneDisplay: isLegacyPhone(parsed.phoneDisplay)
            ? DEFAULT_BUSINESS_CONFIG.phoneDisplay
            : parsed.phoneDisplay,
          phoneDial: isLegacyPhone(parsed.phoneDial)
            ? DEFAULT_BUSINESS_CONFIG.phoneDial
            : parsed.phoneDial,
          whatsappDisplay: isLegacyPhone(parsed.whatsappDisplay)
            ? DEFAULT_BUSINESS_CONFIG.whatsappDisplay
            : parsed.whatsappDisplay,
          whatsappNumber: isLegacyPhone(parsed.whatsappNumber)
            ? DEFAULT_BUSINESS_CONFIG.whatsappNumber
            : parsed.whatsappNumber,
          mediaAssets: {
            ...DEFAULT_BUSINESS_CONFIG.mediaAssets,
            ...(parsed.mediaAssets || {}),
          },
        };
      }
    } catch {
      // fallback
    }
    return DEFAULT_BUSINESS_CONFIG;
  });

  const [reviews, setReviews] = useState<VerifiedCustomerReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_REVIEWS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return [];
  });

  const [activePage, setActivePage] = useState<PageId>('home');
  const [activeGuideSlug, setActiveGuideSlug] = useState<string | null>(null);
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(null);
  const [activeModelSlug, setActiveModelSlug] = useState<string | null>(null);
  const [notFoundPath, setNotFoundPath] = useState<string>('');
  const [bookingPresetCategory, setBookingPresetCategory] = useState<string | undefined>(undefined);
  const [bookingPresetCity, setBookingPresetCity] = useState<string | undefined>(undefined);
  const [estimateFocusInputId, setEstimateFocusInputId] = useState<string | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOwnerModalOpen, setIsOwnerModalOpen] = useState(false);
  const [showDetailedWizardModal, setShowDetailedWizardModal] = useState(false);

  // Verified Review Form State
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revName, setRevName] = useState('');
  const [revVehicle, setRevVehicle] = useState('');
  const [revLocality, setRevLocality] = useState('');
  const [revFeedback, setRevFeedback] = useState('');

  // Resolve any URL pathname into our 100-route SEO architecture + handle legacy redirects & 404s
  const applyUrlPathname = (rawPathname: string, replaceHistory = false) => {
    const cleanPath =
      rawPathname.length > 1 && rawPathname.endsWith('/')
        ? rawPathname.slice(0, -1)
        : rawPathname || '/';

    // 1. Check Legacy / Deleted Car or Old Slug Redirect Map
    if (URL_REDIRECT_MAP[cleanPath]) {
      const targetPath = URL_REDIRECT_MAP[cleanPath];
      try {
        window.history.replaceState({}, '', targetPath);
      } catch {
        // ignore in restricted iframe contexts
      }
      applyUrlPathname(targetPath, true);
      return;
    }

    // 2. Check Individual Guide Slugs (/guides/:slug)
    if (cleanPath.startsWith('/guides/')) {
      const gSlug = cleanPath.replace('/guides/', '');
      const foundGuide = GUIDES_DATA.find((g) => g.slug === gSlug);
      if (foundGuide) {
        setActivePage('guides');
        setActiveGuideSlug(foundGuide.slug);
        setActiveArticleSlug(null);
        setActiveModelSlug(null);
        setNotFoundPath('');
        return;
      }
    }

    // 3. Check Individual Blog Slugs (/blog/:slug) across all 30 editorial articles
    if (cleanPath.startsWith('/blog/')) {
      const bSlug = cleanPath.replace('/blog/', '');
      const foundBlog = findBlogArticleBySlug(bSlug);
      if (foundBlog) {
        setActivePage('journal');
        setActiveArticleSlug(foundBlog.slug);
        setActiveGuideSlug(null);
        setActiveModelSlug(null);
        setNotFoundPath('');
        return;
      }
    }

    // 4. Check Individual Two-Wheeler Model Slugs (/models/:slug) across all 23 model guides
    if (cleanPath.startsWith('/models/')) {
      const mSlug = cleanPath.replace('/models/', '');
      const foundModel = findModelProfileBySlug(mSlug);
      if (foundModel) {
        setActivePage('model-guides');
        setActiveModelSlug(foundModel.slug);
        setActiveGuideSlug(null);
        setActiveArticleSlug(null);
        setNotFoundPath('');
        return;
      }
    }

    // 5. Check PAGE_SEO_REGISTRY canonical paths and clean specification route aliases
    const CLEAN_SPEC_ROUTE_ALIASES: Record<string, PageId> = {
      '/sell-scrap-bike': 'bike-scrapping',
      '/bike-scrapping': 'bike-scrapping',
      '/sell-scrap-scooty': 'scooty-scrapping',
      '/scooty-scrapping': 'scooty-scrapping',
      '/motorcycle-scrapping': 'motorcycle-scrapping',
      '/scooter-recycling': 'scooter-recycling',
      '/old-vehicle-pickup': 'old-vehicle-pickup',
      '/delhi': 'delhi-scrapping',
      '/service-areas/delhi': 'delhi-scrapping',
      '/service-areas/scooty-scrap-dealer-delhi': 'scooty-scrap-dealer-delhi',
      '/service-areas/mayapuri': 'mayapuri-scrapping',
      '/service-areas/dwarka': 'dwarka-scrapping',
      '/service-areas/najafgarh': 'najafgarh-scrapping',
      '/service-areas/uttam-nagar': 'uttam-nagar-scrapping',
      '/service-areas/indirapuram': 'indirapuram-scrapping',
      '/noida': 'noida-scrapping',
      '/service-areas/noida': 'noida-scrapping',
      '/service-areas/scooty-scrapping-noida': 'scooty-scrapping-noida',
      '/service-areas/greater-noida': 'greater-noida-scrapping',
      '/ghaziabad': 'ghaziabad-scrapping',
      '/service-areas/ghaziabad': 'ghaziabad-scrapping',
      '/service-areas/scooty-scrapping-ghaziabad': 'scooty-scrapping-ghaziabad',
      '/gurugram': 'gurugram-scrapping',
      '/service-areas/gurugram': 'gurugram-scrapping',
      '/service-areas/scooty-scrapping-gurugram': 'scooty-scrapping-gurugram',
      '/faridabad': 'faridabad-scrapping',
      '/service-areas/faridabad': 'faridabad-scrapping',
      '/price-guide': 'bike-scrap-price-guide',
      '/documents': 'certificate-video-proof',
      '/terms': 'terms-and-conditions',
      '/responsible-recycling': 'no-misuse-commitment',
    };

    const aliasPageId = CLEAN_SPEC_ROUTE_ALIASES[cleanPath];
    const matchedEntry = aliasPageId
      ? PAGE_SEO_REGISTRY[aliasPageId]
      : (Object.values(PAGE_SEO_REGISTRY) as Array<
          (typeof PAGE_SEO_REGISTRY)[PageId]
        >).find((entry) => entry.canonicalPath === cleanPath);

    if (matchedEntry) {
      setActivePage(matchedEntry.id);
      setActiveGuideSlug(null);
      setActiveArticleSlug(null);
      setActiveModelSlug(null);
      setNotFoundPath('');
      if (!replaceHistory && window.location.pathname !== cleanPath) {
        try {
          window.history.pushState({}, '', cleanPath);
        } catch {
          // ignore
        }
      }
      return;
    }

    // 6. Unknown path -> Proper 404 Page
    setActivePage('not-found-404');
    setActiveGuideSlug(null);
    setActiveArticleSlug(null);
    setActiveModelSlug(null);
    setNotFoundPath(cleanPath);
  };

  useEffect(() => {
    captureSessionFirstTouchAttribution();
    applyUrlPathname(window.location.pathname, true);
    const onPopState = () => {
      applyUrlPathname(window.location.pathname, true);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(config));
    } catch {
      // ignore
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_REVIEWS, JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 16);
      setShowBackToTop(y > 420);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Phase 2 & Phase 8: Dynamic Per-Page Title, Description, Robots, Canonical, OG & Twitter Tags + GA4 page_view
  useEffect(() => {
    const pageMeta = PAGE_SEO_REGISTRY[activePage] || PAGE_SEO_REGISTRY.home;
    let title = pageMeta.title;
    let desc = pageMeta.description;
    let canonicalPath = pageMeta.canonicalPath;
    let ogType: 'website' | 'article' = 'website';
    let ogImage = BRANDED_OG_IMAGES.default;

    if (activeGuideSlug) {
      const guide = GUIDES_DATA.find((g) => g.slug === activeGuideSlug);
      if (guide) {
        title = guide.seoTitle;
        desc = guide.seoDescription;
        canonicalPath = guide.canonicalPath;
        ogType = 'article';
        ogImage = BRANDED_OG_IMAGES.guides;
      }
    } else if (activeArticleSlug) {
      const art = findBlogArticleBySlug(activeArticleSlug);
      if (art) {
        title = art.seoTitle;
        desc = art.seoDescription;
        canonicalPath = art.canonicalPath;
        ogType = 'article';
        ogImage = BRANDED_OG_IMAGES.blog;
      }
    } else if (activeModelSlug) {
      const model = findModelProfileBySlug(activeModelSlug);
      if (model) {
        title = model.seoTitle;
        desc = model.metaDescription;
        canonicalPath = `/models/${model.slug}`;
        ogType = 'article';
        ogImage = BRANDED_OG_IMAGES.models;
      }
    } else if (activePage === 'scooty-scrapping' || activePage === 'scooter-recycling') {
      ogImage = BRANDED_OG_IMAGES.scootyScrapping;
    } else if (activePage === 'bike-scrapping' || activePage === 'motorcycle-scrapping') {
      ogImage = BRANDED_OG_IMAGES.bikeScrapping;
    }

    const isNoIndex = activePage === 'seo-audit-report' || activePage === 'not-found-404';
    const robotsValue = isNoIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    const canonical = `https://scraproot.in${canonicalPath}`;
    document.title = title;

    const setMetaTag = (selector: string, attr: string, val: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };

    setMetaTag('meta[name="description"]', 'content', desc);
    setMetaTag('meta[name="robots"]', 'content', robotsValue);
    setMetaTag('link[rel="canonical"]', 'href', canonical);
    setMetaTag('meta[property="og:title"]', 'content', title);
    setMetaTag('meta[property="og:description"]', 'content', desc);
    setMetaTag('meta[property="og:url"]', 'content', canonical);
    setMetaTag('meta[property="og:type"]', 'content', ogType);
    setMetaTag('meta[property="og:image"]', 'content', ogImage);
    setMetaTag('meta[name="twitter:title"]', 'content', title);
    setMetaTag('meta[name="twitter:description"]', 'content', desc);
    setMetaTag('meta[name="twitter:image"]', 'content', ogImage);

    trackGA4Event('page_view', {
      page_path: canonicalPath,
      page_title: title,
      indexable: !isNoIndex,
    });
  }, [activePage, activeGuideSlug, activeArticleSlug, activeModelSlug]);

  const pushBrowserUrl = (path: string) => {
    try {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
      }
    } catch {
      // ignore in restricted iframe contexts
    }
  };

  const handleNavigatePage = (
    page: PageId,
    presetCategory?: string,
    presetCity?: string
  ) => {
    setMobileMenuOpen(false);
    setActiveArticleSlug(null);
    setActiveGuideSlug(null);
    setActiveModelSlug(null);
    setNotFoundPath('');
    if (presetCategory) setBookingPresetCategory(presetCategory);
    if (presetCity) setBookingPresetCity(presetCity);
    setActivePage(page);
    const targetPath = PAGE_SEO_REGISTRY[page]?.canonicalPath || '/';
    pushBrowserUrl(targetPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGuide = (slug: string | null) => {
    setMobileMenuOpen(false);
    setActiveArticleSlug(null);
    setActiveModelSlug(null);
    setNotFoundPath('');
    setActivePage('guides');
    setActiveGuideSlug(slug);
    pushBrowserUrl(slug ? `/guides/${slug}` : '/guides');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticle = (slug: string | null) => {
    setMobileMenuOpen(false);
    setActiveGuideSlug(null);
    setActiveModelSlug(null);
    setNotFoundPath('');
    setActivePage('journal');
    setActiveArticleSlug(slug);
    pushBrowserUrl(slug ? `/blog/${slug}` : '/blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenModel = (slug: string | null) => {
    setMobileMenuOpen(false);
    setActiveGuideSlug(null);
    setActiveArticleSlug(null);
    setNotFoundPath('');
    setActivePage('model-guides');
    setActiveModelSlug(slug);
    pushBrowserUrl(slug ? `/models/${slug}` : '/models');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateCanonicalPath = (path: string) => {
    setMobileMenuOpen(false);
    pushBrowserUrl(path);
    applyUrlPathname(path, true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToEstimateForm = (
    presetCat?: string,
    presetCty?: string,
    focusInput?: string
  ) => {
    setMobileMenuOpen(false);
    if (presetCat) setBookingPresetCategory(presetCat);
    if (presetCty) setBookingPresetCity(presetCty);
    if (focusInput) {
      setEstimateFocusInputId(null);
      setTimeout(() => setEstimateFocusInputId(focusInput), 120);
    }

    if (activePage !== 'home' || activeArticleSlug || activeGuideSlug) {
      setActiveArticleSlug(null);
      setActiveGuideSlug(null);
      setActivePage('home');
      pushBrowserUrl('/');
      setTimeout(() => {
        const el = document.getElementById('hero-estimate-card');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      const el = document.getElementById('hero-estimate-card');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleUpdateMedia = (updates: Partial<BusinessConfig['mediaAssets']>) => {
    setConfig((prev) => ({
      ...prev,
      mediaAssets: {
        ...prev.mediaAssets,
        ...updates,
      },
    }));
  };

  const handleAddVerifiedReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revVehicle.trim() || !revLocality.trim() || !revFeedback.trim()) {
      return;
    }
    const newEntry: VerifiedCustomerReview = {
      id: `rev_${Date.now()}`,
      customerName: revName.trim(),
      vehicleType: revVehicle.trim(),
      locality: revLocality.trim(),
      feedback: revFeedback.trim(),
      verifiedDate: new Date().toLocaleDateString('en-IN', {
        month: 'short',
        year: 'numeric',
      }),
    };
    setReviews((prev) => [newEntry, ...prev]);
    setRevName('');
    setRevVehicle('');
    setRevLocality('');
    setRevFeedback('');
    setShowReviewForm(false);
  };

  const generalWhatsAppLink = buildWhatsAppLink(
    config.whatsappNumber,
    'Hello SCRAP ROOT, I want to request a two-wheeler (bike / scooty) scrapping estimate and check free doorstep pickup in Delhi NCR.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#18211D] pb-14 md:pb-0">
      {/* ==================================================
          COMPACT CORPORATE NAVIGATION
          Logo on left, Book Pickup button & hamburger menu on right
         ================================================== */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
          isScrolled
            ? 'h-14 bg-[#072318]/95 backdrop-blur-md border-[#176B52]/40 text-white shadow-md'
            : 'h-15 bg-[#072318] border-white/10 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Left: SCRAP ROOT | SCRAPPING FROM ROOT */}
          <button
            type="button"
            onClick={() => handleNavigatePage('home')}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] rounded cursor-pointer shrink-0"
            aria-label="SCRAP ROOT Home"
          >
            <ScrapRootLogo variant="light" />
          </button>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-5 text-xs font-heading font-semibold tracking-wide"
            aria-label="Primary Navigation"
          >
            {(
              [
                { id: 'home' as PageId, label: 'Home' },
                { id: 'services' as PageId, label: 'Two-Wheelers' },
                { id: 'how-it-works' as PageId, label: 'How It Works' },
                { id: 'no-misuse-commitment' as PageId, label: 'No-Misuse' },
                { id: 'service-areas' as PageId, label: 'Delhi NCR Areas' },
                { id: 'guides' as PageId, label: 'Guides' },
                { id: 'journal' as PageId, label: 'Blog' },
                { id: 'contact' as PageId, label: 'Contact' },
              ] as const
            ).map((navItem) => {
              const isCurrent =
                activePage === navItem.id ||
                (navItem.id === 'services' &&
                  PAGE_SEO_REGISTRY[activePage]?.parentPage === 'services') ||
                (navItem.id === 'service-areas' &&
                  PAGE_SEO_REGISTRY[activePage]?.parentPage === 'service-areas');

              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => handleNavigatePage(navItem.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isCurrent
                      ? 'text-[#C7F36B] border-[#C7F36B]'
                      : 'text-white/85 border-transparent hover:text-white'
                  }`}
                >
                  {navItem.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Book Pickup Button & Hamburger Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToEstimateForm(undefined, undefined, 'compact-reg-no')}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs font-heading font-extrabold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-full shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 stroke-[2.4]" />
              <span>Book Pickup</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 text-white hover:bg-white/10 rounded-xl cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Clean 30-Page Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="bg-[#072318] border-b border-[#176B52] px-4 py-5 max-h-[84vh] overflow-y-auto shadow-2xl">
            <div className="max-w-7xl mx-auto space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2">
                {(
                  [
                    { id: 'home' as PageId, label: 'Home' },
                    { id: 'about' as PageId, label: 'About SCRAP ROOT' },
                    { id: 'services' as PageId, label: 'Two-Wheeler Services' },
                    { id: 'how-it-works' as PageId, label: 'How It Works' },
                    { id: 'no-misuse-commitment' as PageId, label: '100% No-Misuse' },
                    { id: 'guides' as PageId, label: '7 Regulatory Guides' },
                    { id: 'journal' as PageId, label: 'Blog & Resources (7)' },
                    { id: 'service-areas' as PageId, label: 'Delhi NCR Areas' },
                    { id: 'faqs' as PageId, label: 'FAQs' },
                    { id: 'contact' as PageId, label: 'Contact & Office' },
                    { id: 'seo-audit-report' as PageId, label: '30-Page SEO Report' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigatePage(item.id)}
                    className={`w-full px-3.5 py-2.5 text-left text-xs font-heading font-bold rounded-xl transition-colors cursor-pointer ${
                      activePage === item.id
                        ? 'bg-[#C7F36B] text-[#072318]'
                        : 'bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="border-t border-white/15 pt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="font-mono-num text-[11px] font-bold text-[#C7F36B] uppercase mb-2">
                    Two-Wheeler Service Pages
                  </p>
                  <div className="grid grid-cols-1 gap-1">
                    {(
                      [
                        'bike-scrapping',
                        'scooty-scrapping',
                        'motorcycle-scrapping',
                        'two-wheeler-scrapping',
                      ] as PageId[]
                    ).map((sid) => (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => handleNavigatePage(sid)}
                        className="text-left py-1 px-2 text-xs font-semibold text-white/85 hover:text-[#C7F36B] rounded-lg hover:bg-white/5 cursor-pointer truncate"
                      >
                        → {PAGE_SEO_REGISTRY[sid].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-num text-[11px] font-bold text-[#C7F36B] uppercase mb-2">
                    8 Local SEO Delhi NCR Pages
                  </p>
                  <div className="grid grid-cols-2 gap-1">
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
                      ] as PageId[]
                    ).map((lid) => (
                      <button
                        key={lid}
                        type="button"
                        onClick={() => handleNavigatePage(lid)}
                        className="text-left py-1 px-2 text-xs font-semibold text-white/85 hover:text-[#C7F36B] rounded-lg hover:bg-white/5 cursor-pointer truncate"
                      >
                        → {PAGE_SEO_REGISTRY[lid].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-num text-[11px] font-bold text-[#C7F36B] uppercase mb-2">
                    7 Two-Wheeler Regulatory Guides
                  </p>
                  <div className="grid grid-cols-1 gap-1">
                    {GUIDES_DATA.map((g) => (
                      <button
                        key={g.slug}
                        type="button"
                        onClick={() => handleOpenGuide(g.slug)}
                        className="text-left py-1 px-2 text-xs font-semibold text-white/85 hover:text-[#C7F36B] rounded-lg hover:bg-white/5 cursor-pointer truncate"
                      >
                        → {g.shortTitle}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ==================================================
          MAIN 30-PAGE CONTENT ROUTER
         ================================================== */}
      {activePage === 'not-found-404' ? (
        <main className="flex-1">
          <SeoAuditReportView
            is404
            attemptedPath={notFoundPath}
            onNavigateCanonicalPath={handleNavigateCanonicalPath}
            onNavigatePage={handleNavigatePage}
            onOpenOwnerConfig={() => setIsOwnerModalOpen(true)}
          />
        </main>
      ) : activePage === 'seo-audit-report' ? (
        <main className="flex-1">
          <SeoAuditReportView
            onNavigateCanonicalPath={handleNavigateCanonicalPath}
            onNavigatePage={handleNavigatePage}
            onOpenOwnerConfig={() => setIsOwnerModalOpen(true)}
          />
        </main>
      ) : activeGuideSlug || activePage === 'guides' ? (
        <main className="flex-1">
          <GuidesHubView
            activeGuideSlug={activeGuideSlug}
            config={config}
            onSelectGuide={handleOpenGuide}
            onOpenBlogArticle={(slug) => handleOpenArticle(slug)}
            onNavigatePage={handleNavigatePage}
            onBookPickupClick={() =>
              scrollToEstimateForm(undefined, undefined, 'compact-reg-no')
            }
          />
        </main>
      ) : activeArticleSlug || activePage === 'journal' ? (
        <main className="flex-1">
          <RedesignJournalView
            activeArticleSlug={activeArticleSlug}
            config={config}
            onSelectArticle={handleOpenArticle}
            onOpenGuide={(gSlug) => handleOpenGuide(gSlug)}
            onNavigatePage={handleNavigatePage}
            onBookPickupClick={() =>
              scrollToEstimateForm(undefined, undefined, 'compact-reg-no')
            }
            onOpenModel={handleOpenModel}
          />
        </main>
      ) : activePage !== 'home' ? (
        <main className="flex-1">
          <RedesignSubpages
            pageId={activePage}
            config={config}
            onNavigatePage={handleNavigatePage}
            onOpenArticle={(slug) => handleOpenArticle(slug)}
            onOpenGuide={(gSlug) => handleOpenGuide(gSlug)}
            onUpdateMedia={handleUpdateMedia}
            bookingPresetCategory={bookingPresetCategory}
            bookingPresetCity={bookingPresetCity}
            activeModelSlug={activeModelSlug}
            onOpenModel={handleOpenModel}
          />
        </main>
      ) : (
        <main className="flex-1">
          {/* ==================================================
              CORPORATE WHITE-TO-MINT HERO SECTION
             ================================================== */}
          <section
            id="hero-section"
            className="relative bg-gradient-to-b from-white via-[#F4FBF6] to-[#E3F5E9] text-[#0B3829] pt-5 pb-8 sm:pt-8 sm:pb-10 border-b border-[#CBE5D4] overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Column: Compact Corporate Typography, Two Hero CTAs & Scooter + Motorcycle Card */}
                <div className="lg:col-span-7 space-y-4">
                  {/* Location Kicker & Tagline */}
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-num font-bold tracking-wider uppercase text-[#0D6838]">
                    <span className="w-5 h-0.5 bg-[#0D6838] rounded-full shrink-0" />
                    <span>DELHI NCR · E-114 MAYAPURI</span>
                    <span aria-hidden="true" className="text-[#0D6838]/40">
                      |
                    </span>
                    <span className="text-[#176B52]">
                      The Smarter Way to Retire Your Vehicle.
                    </span>
                  </div>

                  {/* Compact Green Corporate Typography */}
                  <div className="space-y-1.5">
                    <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#072318] tracking-tight leading-tight">
                      Scrap your old Two-Wheeler.
                      <span className="block text-[#0D6838] mt-0.5">
                        With complete peace of mind.
                      </span>
                    </h1>

                    <p className="text-xs sm:text-sm text-[#2E4A3B] font-medium leading-relaxed max-w-xl">
                      Free doorstep pickup. Fair price. Responsible bike &amp; scooty scrapping.
                    </p>
                  </div>

                  {/* Two Prominent Hero Buttons: Get Instant Estimate & Check Pickup Availability */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        scrollToEstimateForm(undefined, undefined, 'compact-reg-no')
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs font-bold shadow-xs transition-colors cursor-pointer"
                    >
                      <span>Get Instant Estimate</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        scrollToEstimateForm(undefined, undefined, 'compact-pincode')
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#EFF9F2] text-[#0B3829] border border-[#0D6838]/35 font-heading text-xs font-bold shadow-2xs transition-colors cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#0D6838]" />
                      <span>Check Pickup Availability</span>
                    </button>
                  </div>

                  {/* Compact Corporate Trust Strip (4 Pillars) */}
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                    aria-label="Corporate Trust Highlights"
                  >
                    {[
                      'Free Doorstep Pickup',
                      'Payment at Pickup',
                      'Transparent Valuation',
                      '100% No-Misuse',
                    ].map((trustPoint) => (
                      <div
                        key={trustPoint}
                        className="bg-white/95 border border-[#CBE5D4] rounded-xl px-2.5 py-2 flex items-center gap-1.5 shadow-2xs"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#E6F7EB] text-[#0D6838] flex items-center justify-center text-[10px] font-extrabold shrink-0">
                          ✓
                        </span>
                        <span className="font-heading text-[11px] font-bold text-[#072318] leading-tight">
                          {trustPoint}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Promotional Visual Card Featuring ONLY a Scooter and Motorcycle */}
                  <div className="rounded-2xl overflow-hidden bg-white border border-[#CBE5D4] shadow-md">
                    <div className="relative aspect-[16/8] w-full bg-[#EAF7EE] overflow-hidden">
                      <ResilientImage
                        src={config.mediaAssets.scooterMotorcyclePromoImage}
                        alt="SCRAP ROOT Responsible Scooter and Motorcycle Recycling"
                        className="w-full h-full object-cover object-center"
                        eager
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#072318]/90 via-[#072318]/20 to-transparent flex flex-col justify-between p-3.5 sm:p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-num text-[10px] font-bold tracking-wider uppercase text-white bg-[#072318]/80 backdrop-blur-xs px-2.5 py-0.5 rounded border border-white/15">
                            SCOOTER &amp; MOTORCYCLE RECYCLING
                          </span>
                        </div>

                        <div className="space-y-0.5">
                          <p className="font-mono-num text-[10px] font-bold tracking-wider uppercase text-[#C7F36B]">
                            100% NO-MISUSE COMMITMENT
                          </p>
                          <p className="font-heading text-xs sm:text-sm font-extrabold text-white leading-snug">
                            We do not resell vehicle parts — not even tyres.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Prominent Compact Enquiry Form Near the Top */}
                <div className="lg:col-span-5 space-y-2.5">
                  <div id="hero-estimate-card" className="scroll-mt-20">
                    <CompactEstimateCard
                      config={config}
                      presetCategory={bookingPresetCategory}
                      presetCity={bookingPresetCity}
                      focusInputId={estimateFocusInputId}
                      onOpenDetailedWizard={() => setShowDetailedWizardModal(true)}
                    />
                  </div>

                  {/* Strong Brand Commitment Bar Directly Below the Form */}
                  <div className="rounded-xl bg-[#072318] text-white border border-[#0D6838] px-3.5 py-2.5 flex items-center gap-2.5 shadow-sm">
                    <div className="w-7 h-7 rounded-lg bg-[#C7F36B]/15 border border-[#C7F36B]/40 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 text-[#C7F36B]" />
                    </div>
                    <div className="h-6 w-px bg-white/20 shrink-0" aria-hidden="true" />
                    <div className="text-left">
                      <p className="font-heading text-[11px] font-extrabold tracking-wide uppercase text-[#C7F36B]">
                        100% NO-MISUSE COMMITMENT
                      </p>
                      <p className="text-[11px] text-white/95 font-medium leading-tight">
                        We do not resell vehicle parts — not even tyres.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================
              SECTION 1: WHY CHOOSE SCRAP ROOT (Compact Cards)
             ================================================== */}
          <section
            id="why-choose-section"
            className="py-9 sm:py-12 bg-white border-b border-[#E2EFE6]"
            aria-labelledby="why-choose-heading"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                <div>
                  <span className="font-mono-num text-[10px] font-bold tracking-widest uppercase text-[#0D6838]">
                    SCRAPPING FROM ROOT
                  </span>
                  <h2
                    id="why-choose-heading"
                    className="font-heading text-lg sm:text-2xl font-extrabold text-[#072318] tracking-tight mt-0.5"
                  >
                    Why Choose SCRAP ROOT
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigatePage('about')}
                  className="text-xs font-heading font-bold text-[#0D6838] hover:underline self-start sm:self-auto cursor-pointer"
                >
                  About Us →
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  {
                    icon: Truck,
                    title: 'Free Pickup',
                    desc: 'Free home pickup across Delhi NCR—even for non-running two-wheelers.',
                  },
                  {
                    icon: Scale,
                    title: 'Fair Valuation',
                    desc: 'Honest offer based on model & kerb weight with zero hidden charges.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Pay at Pickup',
                    desc: 'Instant UPI or bank transfer at your doorstep after final agreement.',
                  },
                  {
                    icon: FileCheck2,
                    title: 'Handover & Proof',
                    desc: 'Written handover record & dismantling video proof on request.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="bg-gradient-to-b from-white to-[#F5FBF7] rounded-xl p-3.5 sm:p-4 border border-[#CBE5D4] flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-8 h-8 rounded-lg bg-[#E6F7EB] text-[#0D6838] flex items-center justify-center mb-2.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="font-heading text-xs sm:text-sm font-bold text-[#072318] mb-1">
                          {item.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-[#4F6659] leading-snug">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ==================================================
              SECTION 2: HOW IT WORKS — 4 SIMPLE STEPS
             ================================================== */}
          <section
            id="how-it-works-section"
            className="py-9 sm:py-12 bg-gradient-to-b from-[#F5FBF7] to-[#E8F6EC] border-b border-[#CBE5D4]"
            aria-labelledby="how-it-works-heading"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="text-center max-w-lg mx-auto mb-6">
                <span className="font-mono-num text-[10px] font-bold tracking-widest uppercase text-[#0D6838]">
                  4-STEP PROCESS
                </span>
                <h2
                  id="how-it-works-heading"
                  className="font-heading text-lg sm:text-2xl font-extrabold text-[#072318] tracking-tight mt-0.5"
                >
                  How It Works
                </h2>
                <p className="text-xs text-[#4F6659] mt-0.5">
                  Simple, transparent two-wheeler scrapping from your doorstep.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  {
                    num: '1',
                    title: 'Enquire',
                    desc: 'Share vehicle, mobile, name & city',
                    icon: PhoneCall,
                  },
                  {
                    num: '2',
                    title: 'Get Offer',
                    desc: 'Receive a fair scrap valuation',
                    icon: Scale,
                  },
                  {
                    num: '3',
                    title: 'Pickup & Pay',
                    desc: 'Doorstep pickup & instant payment',
                    icon: Truck,
                  },
                  {
                    num: '4',
                    title: 'Processing',
                    desc: 'Responsible dismantling & recycling',
                    icon: Recycle,
                  },
                ].map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.num}
                      className="rounded-xl bg-white border border-[#CBE5D4] p-3.5 text-center flex flex-col items-center shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-full bg-[#E6F7EB] border border-[#0D6838]/20 flex items-center justify-center text-[#0D6838] mb-2">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="inline-flex items-center gap-1 mb-1">
                        <span className="w-4 h-4 rounded-full bg-[#0D6838] text-white font-mono-num text-[10px] font-bold flex items-center justify-center shrink-0">
                          {step.num}
                        </span>
                        <h3 className="font-heading text-xs sm:text-sm font-extrabold text-[#072318]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-[11px] text-[#4F6659] leading-tight">{step.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => handleNavigatePage('how-it-works')}
                  className="inline-flex items-center gap-1 text-xs font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
                >
                  <span>Full process &amp; document checklist</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </section>

          {/* ==================================================
              SECTION 3: OUR NO-MISUSE COMMITMENT
             ================================================== */}
          <section
            id="no-misuse-section"
            className="py-9 sm:py-12 bg-white border-b border-[#E2EFE6]"
            aria-labelledby="no-misuse-heading"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="rounded-2xl bg-gradient-to-br from-[#072318] via-[#0B3829] to-[#0D4A34] text-white p-5 sm:p-7 border border-[#176B52] shadow-lg">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#C7F36B]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C7F36B]" />
                      <span>100% NO-MISUSE COMMITMENT</span>
                    </div>

                    <h2
                      id="no-misuse-heading"
                      className="font-heading text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug"
                    >
                      We do not resell vehicle parts —{' '}
                      <span className="text-[#C7F36B]">not even tyres.</span>
                    </h2>

                    <p className="text-xs text-white/85 leading-relaxed">
                      Retired bikes and scooties never return to the road. No engines, frames, or
                      used tyres are sold in the second-hand market.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        'Zero resale of engines or parts',
                        'Even old tyres are never resold',
                        'Permanent retirement from roads',
                        'Video proof available on request',
                      ].map((point) => (
                        <div
                          key={point}
                          className="flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-[11px] text-white/95"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-1 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleNavigatePage('no-misuse-commitment')}
                        className="px-3.5 py-2 text-xs font-heading font-bold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors cursor-pointer"
                      >
                        No-Misuse Policy →
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigatePage('certificate-video-proof')}
                        className="px-3.5 py-2 text-xs font-heading font-bold text-white bg-white/10 hover:bg-white/15 rounded-xl transition-colors cursor-pointer"
                      >
                        Docs &amp; Video Proof
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-xl overflow-hidden border border-white/15 bg-[#072318]">
                      <div className="aspect-[16/9] w-full overflow-hidden">
                        <ResilientImage
                          src={config.mediaAssets.noMisuseImage}
                          alt="SCRAP ROOT responsible two-wheeler recycling facility"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3 flex items-center justify-between gap-2">
                        <div>
                          <p className="font-mono-num text-[10px] font-bold text-[#C7F36B] uppercase">
                            SCRAPPING FROM ROOT
                          </p>
                          <p className="text-[11px] text-white/85">
                            Secure handover → Material recycling
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => scrollToEstimateForm()}
                          className="px-3 py-1.5 text-[11px] font-heading font-bold text-[#072318] bg-[#C7F36B] rounded-lg shrink-0 cursor-pointer"
                        >
                          Get Estimate
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================
              SECTION 4: TWO-WHEELER CATEGORIES (Scooty, Bike & Motorcycle)
             ================================================== */}
          <section
            id="vehicle-categories-section"
            className="py-9 sm:py-12 bg-gradient-to-b from-white via-[#F5FBF7] to-[#EAF7EE] border-b border-[#CBE5D4]"
            aria-labelledby="vehicle-categories-heading"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                <div>
                  <span className="font-mono-num text-[10px] font-bold tracking-widest uppercase text-[#0D6838]">
                    TWO-WHEELER SPECIALISTS
                  </span>
                  <h2
                    id="vehicle-categories-heading"
                    className="font-heading text-lg sm:text-2xl font-extrabold text-[#072318] tracking-tight mt-0.5"
                  >
                    Two-Wheelers We Scrap
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigatePage('services')}
                  className="text-xs font-heading font-bold text-[#0D6838] hover:underline self-start sm:self-auto cursor-pointer"
                >
                  All Two-Wheeler Guides →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    kicker: 'SCOOTERS & SCOOTIES',
                    title: 'Scooty Scrapping',
                    models: 'Activa, Dio, Jupiter, Scooty Pep+, Access & all scooters.',
                    image: config.mediaAssets.scooterMotorcyclePromoImage,
                    pageId: 'scooty-scrapping' as PageId,
                    preset: 'Scooty',
                  },
                  {
                    kicker: 'COMMUTER BIKES',
                    title: 'Old Bike Scrapping',
                    models: 'Splendor, Passion, Shine, Platina, Discover & commuter bikes.',
                    image: config.mediaAssets.twoWheelerImage,
                    pageId: 'bike-scrapping' as PageId,
                    preset: 'Bike',
                  },
                  {
                    kicker: 'HEAVY MOTORCYCLES',
                    title: 'Motorcycle Scrapping',
                    models: 'Royal Enfield Bullet/Classic, Pulsar, Apache, FZ & cruisers.',
                    image: config.mediaAssets.heroImage,
                    pageId: 'motorcycle-scrapping' as PageId,
                    preset: 'Bike',
                  },
                ].map((cat) => (
                  <div
                    key={cat.title}
                    className="rounded-xl bg-white border border-[#CBE5D4] overflow-hidden flex flex-col justify-between shadow-2xs"
                  >
                    <div>
                      <div className="aspect-[16/9] w-full bg-[#EAF7EE] overflow-hidden">
                        <ResilientImage
                          src={cat.image}
                          alt={cat.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3.5">
                        <span className="font-mono-num text-[10px] font-bold uppercase tracking-wider text-[#0D6838]">
                          {cat.kicker}
                        </span>
                        <h3 className="font-heading text-sm sm:text-base font-extrabold text-[#072318] mt-0.5">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-[#4F6659] mt-1 leading-snug">{cat.models}</p>
                      </div>
                    </div>

                    <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[#E2EFE6] grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleNavigatePage(cat.pageId)}
                        className="py-2 px-2.5 text-[11px] font-heading font-bold text-[#072318] bg-[#F4FAF6] hover:bg-[#E2EFE6] border border-[#CBE5D4] rounded-lg transition-colors cursor-pointer"
                      >
                        Guide
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          scrollToEstimateForm(cat.preset, undefined, 'compact-reg-no')
                        }
                        className="py-2 px-2.5 text-[11px] font-heading font-bold text-white bg-[#0D6838] hover:bg-[#094D29] rounded-lg transition-colors cursor-pointer"
                      >
                        Get Estimate
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ==================================================
              SECTION 5: SERVICE AREAS — DELHI NCR
             ================================================== */}
          <section
            id="service-areas-section"
            className="py-9 sm:py-12 bg-white border-b border-[#E2EFE6]"
            aria-labelledby="service-areas-heading"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="font-mono-num text-[10px] font-bold tracking-widest uppercase text-[#0D6838]">
                    MAIN HUB: E-114, MAYAPURI
                  </span>
                  <h2
                    id="service-areas-heading"
                    className="font-heading text-lg sm:text-2xl font-extrabold text-[#072318] tracking-tight mt-0.5"
                  >
                    Service Areas — Delhi NCR
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigatePage('service-areas')}
                  className="text-xs font-heading font-bold text-[#0D6838] hover:underline self-start sm:self-auto cursor-pointer"
                >
                  All NCR Areas →
                </button>
              </div>

              {/* Compact Grid of Delhi NCR Hubs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {SERVICE_AREA_CARDS.map((card) => (
                  <div
                    key={card.area}
                    className="bg-gradient-to-b from-white to-[#F4FAF6] border border-[#CBE5D4] rounded-xl p-3 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <h3 className="font-heading text-xs sm:text-sm font-extrabold text-[#072318]">
                          {card.area}
                        </h3>
                        <MapPin className="w-3 h-3 text-[#0D6838] shrink-0" />
                      </div>
                      <p className="text-[11px] text-[#4F6659] mt-0.5 line-clamp-1 leading-tight">
                        {card.region}
                      </p>
                    </div>

                    <div className="mt-2 pt-1.5 border-t border-[#E2EFE6] flex items-center justify-between gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          scrollToEstimateForm(
                            undefined,
                            card.area === 'Mayapuri' ||
                              card.area === 'Dwarka' ||
                              card.area === 'Najafgarh' ||
                              card.area === 'Uttam Nagar'
                              ? 'Delhi'
                              : card.area,
                            'compact-pincode'
                          )
                        }
                        className="text-[11px] font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
                      >
                        Pickup
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigatePage(card.pageId as PageId)}
                        className="text-[11px] font-semibold text-[#4F6659] hover:text-[#072318] cursor-pointer"
                      >
                        View →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ==================================================
              SECTION 6: CUSTOMER REVIEWS (REAL REVIEWS ONLY)
             ================================================== */}
          <section
            id="customer-reviews-section"
            className="py-9 sm:py-12 bg-gradient-to-b from-[#F5FBF7] to-white border-b border-[#E2EFE6]"
            aria-labelledby="customer-reviews-heading"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="font-mono-num text-[10px] font-bold tracking-widest uppercase text-[#0D6838]">
                    AUTHENTIC FEEDBACK
                  </span>
                  <h2
                    id="customer-reviews-heading"
                    className="font-heading text-lg sm:text-2xl font-extrabold text-[#072318] tracking-tight mt-0.5"
                  >
                    Customer Reviews
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setShowReviewForm((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-heading font-bold text-white bg-[#0D6838] hover:bg-[#094D29] rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-[#C7F36B]" />
                  <span>{showReviewForm ? 'Close' : 'Add Review'}</span>
                </button>
              </div>

              {showReviewForm && (
                <form
                  onSubmit={handleAddVerifiedReview}
                  className="bg-white border border-[#CBE5D4] rounded-xl p-3.5 space-y-2.5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      required
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      placeholder="Customer Name *"
                      className="px-2.5 py-2 text-xs bg-[#F4FAF6] border border-[#CBE5D4] rounded-lg"
                    />
                    <input
                      type="text"
                      required
                      value={revVehicle}
                      onChange={(e) => setRevVehicle(e.target.value)}
                      placeholder="Two-Wheeler (e.g. Activa) *"
                      className="px-2.5 py-2 text-xs bg-[#F4FAF6] border border-[#CBE5D4] rounded-lg"
                    />
                    <input
                      type="text"
                      required
                      value={revLocality}
                      onChange={(e) => setRevLocality(e.target.value)}
                      placeholder="City / Area *"
                      className="px-2.5 py-2 text-xs bg-[#F4FAF6] border border-[#CBE5D4] rounded-lg"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={revFeedback}
                    onChange={(e) => setRevFeedback(e.target.value)}
                    placeholder="Verified customer review..."
                    className="w-full px-2.5 py-2 text-xs bg-[#F4FAF6] border border-[#CBE5D4] rounded-lg"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-3.5 py-1.5 text-xs font-heading font-bold text-white bg-[#0D6838] rounded-lg cursor-pointer"
                    >
                      Save Review
                    </button>
                  </div>
                </form>
              )}

              {reviews.length === 0 ? (
                <div className="bg-white border border-[#CBE5D4] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5 max-w-xl">
                    <span className="font-mono-num text-[10px] font-bold uppercase tracking-wider text-[#0D6838]">
                      REAL REVIEWS ONLY
                    </span>
                    <h3 className="font-heading text-xs sm:text-sm font-bold text-[#072318]">
                      Verified Google Reviews &amp; Customer Feedback
                    </h3>
                    <p className="text-[11px] text-[#4F6659] leading-snug">
                      No fabricated reviews. Connect your Google Business Profile link or add
                      verified pickup feedback.
                    </p>
                  </div>
                  <div className="shrink-0">
                    {config.googleReviewsUrl ? (
                      <a
                        href={config.googleReviewsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-heading font-bold text-white bg-[#0D6838] rounded-xl"
                      >
                        <span>Google Reviews</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsOwnerModalOpen(true)}
                        className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-heading font-bold text-[#072318] bg-[#F4FAF6] border border-[#CBE5D4] rounded-xl cursor-pointer"
                      >
                        <Settings className="w-3 h-3 text-[#0D6838]" />
                        <span>Connect Google Reviews</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {reviews.map((r) => (
                    <article
                      key={r.id}
                      className="bg-white border border-[#CBE5D4] rounded-xl p-3.5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10px] text-[#4F6659] mb-1.5">
                          <span className="font-mono-num font-bold text-[#0D6838]">
                            VERIFIED PICKUP
                          </span>
                          <span>{r.verifiedDate}</span>
                        </div>
                        <p className="text-xs text-[#18211D] leading-snug mb-2.5">
                          &ldquo;{r.feedback}&rdquo;
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#E2EFE6] flex items-center justify-between">
                        <div>
                          <p className="font-heading font-bold text-xs text-[#072318]">
                            {r.customerName}
                          </p>
                          <p className="text-[11px] text-[#4F6659]">
                            {r.vehicleType} · {r.locality}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setReviews((prev) => prev.filter((item) => item.id !== r.id))
                          }
                          className="p-1 text-[#4F6659] hover:text-red-600 cursor-pointer"
                          aria-label="Delete review"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ==================================================
              SECTION 6.5: TWO-WHEELER GUIDES & BLOG PREVIEW
             ================================================== */}
          <section
            id="guides-and-blog-preview"
            className="py-9 sm:py-12 bg-gradient-to-b from-white via-[#F5FBF7] to-[#EAF7EE] border-b border-[#CBE5D4]"
            aria-labelledby="guides-preview-heading"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span className="font-mono-num text-[10px] font-bold tracking-widest uppercase text-[#0D6838]">
                    CoD · CVS · RC CANCELLATION · ROAD TAX
                  </span>
                  <h2
                    id="guides-preview-heading"
                    className="font-heading text-lg sm:text-2xl font-extrabold text-[#072318] tracking-tight mt-0.5"
                  >
                    Guides &amp; Blog Resources
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="/guides"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('guides');
                    }}
                    className="px-3 py-1.5 text-[11px] font-heading font-bold text-white bg-[#0D6838] hover:bg-[#094D29] rounded-full cursor-pointer"
                  >
                    7 Guides →
                  </a>
                  <a
                    href="/models"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('model-guides');
                    }}
                    className="px-3 py-1.5 text-[11px] font-heading font-bold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-full cursor-pointer"
                  >
                    23 Model Guides →
                  </a>
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('journal');
                    }}
                    className="px-3 py-1.5 text-[11px] font-heading font-bold text-[#072318] bg-white border border-[#CBE5D4] hover:border-[#0D6838] rounded-full cursor-pointer"
                  >
                    30 Articles →
                  </a>
                </div>
              </div>

              {/* Phase 4 Homepage Crawlable Internal Links: Services, Price Guides & Popular Two-Wheeler Models */}
              <div className="flex flex-wrap gap-1.5">
                <a
                  href="/bike-scrapping"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage('bike-scrapping');
                  }}
                  className="px-3 py-1.5 rounded-full bg-[#072318] text-[#C7F36B] font-heading text-[11px] font-bold transition-colors shadow-2xs"
                >
                  Old Bike Scrapping Delhi NCR →
                </a>
                <a
                  href="/scooty-scrapping"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage('scooty-scrapping');
                  }}
                  className="px-3 py-1.5 rounded-full bg-[#072318] text-[#C7F36B] font-heading text-[11px] font-bold transition-colors shadow-2xs"
                >
                  Scooty &amp; Scooter Scrapping →
                </a>
                <a
                  href="/guides/bike-scrap-price-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage('bike-scrap-price-guide');
                  }}
                  className="px-3 py-1.5 rounded-full bg-white hover:bg-[#0D6838] text-[#072318] hover:text-white border border-[#CBE5D4] font-heading text-[11px] font-bold transition-colors shadow-2xs"
                >
                  Bike Scrap Price Guide →
                </a>
                <a
                  href="/guides/scooty-scrap-price-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage('scooty-scrap-price-guide');
                  }}
                  className="px-3 py-1.5 rounded-full bg-white hover:bg-[#0D6838] text-[#072318] hover:text-white border border-[#CBE5D4] font-heading text-[11px] font-bold transition-colors shadow-2xs"
                >
                  Scooty Scrap Price Guide →
                </a>
                {GUIDES_DATA.map((g) => (
                  <a
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleOpenGuide(g.slug);
                    }}
                    className="px-3 py-1.5 rounded-full bg-white hover:bg-[#0D6838] text-[#072318] hover:text-white border border-[#CBE5D4] hover:border-[#0D6838] font-heading text-[11px] font-bold transition-colors shadow-2xs cursor-pointer"
                  >
                    {g.shortTitle} →
                  </a>
                ))}
              </div>

              {/* Popular Two-Wheeler Model Valuation Guides Links */}
              <div className="bg-white border border-[#CBE5D4] rounded-xl p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-[10px] font-bold uppercase text-[#0D6838]">
                    POPULAR TWO-WHEELER MODEL SCRAP GUIDES (23 MODELS)
                  </span>
                  <a
                    href="/models"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('model-guides');
                    }}
                    className="text-[11px] font-heading font-bold text-[#0D6838] hover:underline"
                  >
                    All 23 Models →
                  </a>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TWO_WHEELER_MODEL_PROFILES.slice(0, 10).map((m) => (
                    <a
                      key={m.slug}
                      href={`/models/${m.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenModel(m.slug);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#F4FAF6] hover:bg-[#E6F7EB] border border-[#CBE5D4] text-[11px] font-heading font-bold text-[#072318]"
                    >
                      {m.modelName} Scrap Value
                    </a>
                  ))}
                </div>
              </div>

              {/* Featured 3 Blog Articles */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {ALL_30_BLOG_ARTICLES.slice(0, 3).map((b) => (
                  <article
                    key={b.slug}
                    className="bg-white border border-[#CBE5D4] rounded-xl p-4 flex flex-col justify-between shadow-2xs"
                  >
                    <div>
                      <span className="font-mono-num text-[10px] font-bold uppercase text-[#0D6838]">
                        {b.category} · {b.readingTime}
                      </span>
                      <h3 className="font-heading text-xs sm:text-sm font-extrabold text-[#072318] mt-1 mb-1.5">
                        <a
                          href={`/blog/${b.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleOpenArticle(b.slug);
                          }}
                          className="hover:text-[#0D6838] hover:underline"
                        >
                          {b.title}
                        </a>
                      </h3>
                      <p className="text-[11px] text-[#4F6659] leading-snug line-clamp-2">
                        {b.excerpt}
                      </p>
                    </div>
                    <a
                      href={`/blog/${b.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenArticle(b.slug);
                      }}
                      className="mt-3 inline-flex items-center gap-1 text-[11px] font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ==================================================
              SECTION 7: FAQS
             ================================================== */}
          <FaqSection config={config} compact />

          {/* ==================================================
              SECTION 8 (PART A): COMPACT CONTACT & MAYAPURI OFFICE CARD
             ================================================== */}
          <section
            id="contact-section"
            className="py-9 sm:py-11 bg-white border-t border-[#E2EFE6]"
            aria-labelledby="contact-heading"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="bg-gradient-to-br from-[#F4FBF6] to-[#E6F5EB] border border-[#CBE5D4] rounded-2xl p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-7 space-y-2.5">
                  <span className="font-mono-num text-[10px] font-bold uppercase tracking-widest text-[#0D6838]">
                    PICKUP DESK · DELHI NCR
                  </span>
                  <h2
                    id="contact-heading"
                    className="font-heading text-base sm:text-xl font-extrabold text-[#072318]"
                  >
                    Contact SCRAP ROOT — E-114, Mayapuri
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#18211D]">
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#0D6838] shrink-0 mt-0.5" />
                      <span>
                        <strong>Office:</strong> {config.officeAddress}
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#0D6838] shrink-0 mt-0.5" />
                      <span>
                        <strong>Hours:</strong> {config.workingHours}
                      </span>
                    </div>
                  </div>

                  <div className="pt-1.5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        scrollToEstimateForm(undefined, undefined, 'compact-reg-no')
                      }
                      className="px-3.5 py-2 text-xs font-heading font-bold text-white bg-[#0D6838] hover:bg-[#094D29] rounded-xl cursor-pointer"
                    >
                      Get Estimate ↑
                    </button>
                    <a
                      href={generalWhatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-heading font-bold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={buildTelLink(config.phoneDial)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-heading font-bold text-[#072318] bg-white border border-[#CBE5D4] rounded-xl"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-[#0D6838]" />
                      <span>Call Desk</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#CBE5D4] h-36 bg-neutral-100">
                  <iframe
                    src={config.googleMapsEmbedUrl}
                    title="SCRAP ROOT Office E-114 Mayapuri New Delhi"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================================================
          SECTION 8 (PART B): CORPORATE FOOTER (WITH ALL 30 PAGES)
         ================================================== */}
      <footer className="bg-[#072318] text-white border-t border-white/10 pt-8 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 pb-6 border-b border-white/15">
            {/* Column 1: Brand Identity */}
            <div className="lg:col-span-3 space-y-2.5">
              <ScrapRootLogo variant="light" />
              <p className="font-heading text-xs font-bold text-[#C7F36B]">
                The Smarter Way to Retire Your Vehicle.
              </p>
              <p className="text-[11px] text-white/75 leading-snug">
                Bike, scooty &amp; motorcycle scrapping across Delhi NCR from E-114, Mayapuri, New
                Delhi. 100% No-Misuse Commitment — we do not resell parts or tyres.
              </p>
              <div className="pt-1 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsOwnerModalOpen(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-heading font-bold text-[#C7F36B] bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg transition-colors cursor-pointer"
                >
                  <Settings className="w-3 h-3" />
                  <span>Owner Config</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigatePage('seo-audit-report')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-heading font-bold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-lg transition-colors cursor-pointer"
                >
                  <FileCheck2 className="w-3 h-3" />
                  <span>SEO Report</span>
                </button>
              </div>
            </div>

            {/* Column 2: Services & 7 Regulatory Guides */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#C7F36B]">
                Services &amp; 7 Guides
              </h3>
              <ul className="space-y-1.5 text-xs text-white/80">
                {(
                  [
                    'bike-scrapping',
                    'scooty-scrapping',
                    'motorcycle-scrapping',
                    'guides',
                  ] as PageId[]
                ).map((pid) => (
                  <li key={pid}>
                    <button
                      type="button"
                      onClick={() => handleNavigatePage(pid)}
                      className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                    >
                      {PAGE_SEO_REGISTRY[pid].label}
                    </button>
                  </li>
                ))}
                {GUIDES_DATA.slice(0, 4).map((g) => (
                  <li key={g.slug}>
                    <button
                      type="button"
                      onClick={() => handleOpenGuide(g.slug)}
                      className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer"
                    >
                      → {g.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: 8 Local SEO Delhi NCR Pages */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#C7F36B]">
                Delhi NCR Local Pages
              </h3>
              <ul className="space-y-1.5 text-xs text-white/80">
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
                  ] as PageId[]
                ).map((lid) => (
                  <li key={lid}>
                    <button
                      type="button"
                      onClick={() => handleNavigatePage(lid)}
                      className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer"
                    >
                      {PAGE_SEO_REGISTRY[lid].label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Details */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#C7F36B]">
                Contact &amp; Address
              </h3>
              <ul className="space-y-2 text-xs text-white/85">
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C7F36B] shrink-0 mt-0.5" />
                  <span>{config.officeAddress}</span>
                </li>
                <li className="flex items-center gap-2">
                  <PhoneCall className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
                  <a href={buildTelLink(config.phoneDial)} className="hover:text-[#C7F36B]">
                    {config.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
                  <a
                    href={generalWhatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C7F36B]"
                  >
                    {config.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
                  <a href={`mailto:${config.emailAddress}`} className="hover:text-[#C7F36B]">
                    {config.emailDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
                  <span>{config.workingHours}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Legal Bar */}
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/65">
            <p>© SCRAP ROOT (Scrapping from Root). E-114, Mayapuri, New Delhi.</p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleNavigatePage('how-it-works')}
                className="hover:text-white cursor-pointer"
              >
                How It Works
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleNavigatePage('no-misuse-commitment')}
                className="hover:text-white cursor-pointer"
              >
                No-Misuse
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleNavigatePage('guides')}
                className="hover:text-white cursor-pointer"
              >
                Guides
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleNavigatePage('journal')}
                className="hover:text-white cursor-pointer"
              >
                Blog
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleNavigatePage('seo-audit-report')}
                className="hover:text-white cursor-pointer text-[#C7F36B] font-semibold"
              >
                30-Page SEO Audit
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleNavigatePage('privacy-policy')}
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleNavigatePage('terms-and-conditions')}
                className="hover:text-white cursor-pointer"
              >
                Terms
              </button>
              <span aria-hidden="true">·</span>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Sitemap.xml
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ==================================================
          DETAILED TWO-WHEELER ENQUIRY WIZARD MODAL
         ================================================== */}
      {showDetailedWizardModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Detailed Two-Wheeler Estimate Form"
        >
          <div className="relative w-full max-w-2xl my-auto">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setShowDetailedWizardModal(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#072318] text-white border border-white/20 text-xs font-heading font-bold cursor-pointer"
              >
                <X className="w-4 h-4 text-[#C7F36B]" />
                <span>Close</span>
              </button>
            </div>
            <SmartEnquiryWizard
              config={config}
              presetVehicleType={bookingPresetCategory}
              presetCity={bookingPresetCity}
              onNavigatePrivacy={() => {
                setShowDetailedWizardModal(false);
                handleNavigatePage('privacy-policy');
              }}
            />
          </div>
        </div>
      )}

      {/* ==================================================
          FLOATING WHATSAPP ACTION (DESKTOP) & BACK-TO-TOP CONTROL
         ================================================== */}
      <div className="fixed bottom-16 md:bottom-6 right-3.5 z-40 flex flex-col items-end gap-2">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-xl bg-[#072318] text-[#C7F36B] border border-[#C7F36B]/40 shadow-lg flex items-center justify-center hover:bg-[#176B52] transition-colors cursor-pointer"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <a
          href={generalWhatsAppLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0D6838] hover:bg-[#094D29] text-white border border-[#C7F36B]/40 shadow-xl text-xs font-heading font-bold transition-colors"
          aria-label="Chat with SCRAP ROOT on WhatsApp"
        >
          <MessageSquare className="w-4 h-4 text-[#C7F36B]" />
          <span>WhatsApp Us</span>
        </a>
      </div>

      {/* ==================================================
          MOBILE STICKY BOTTOM ACTION BAR (Call | WhatsApp | Book Pickup)
         ================================================== */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#072318] border-t border-white/15 grid grid-cols-3 divide-x divide-white/15 shadow-2xl"
        role="navigation"
        aria-label="Mobile Quick Action Bar"
      >
        <a
          href={buildTelLink(config.phoneDial)}
          className="flex items-center justify-center gap-1.5 text-xs font-heading font-bold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
        >
          <PhoneCall className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
          <span>Call</span>
        </a>

        <a
          href={generalWhatsAppLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-heading font-bold text-white bg-[#0D6838] hover:bg-[#094D29] transition-colors whitespace-nowrap"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => scrollToEstimateForm(undefined, undefined, 'compact-reg-no')}
          className="flex items-center justify-center gap-1 text-xs font-heading font-extrabold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] transition-colors whitespace-nowrap cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          <span>Book Pickup</span>
        </button>
      </div>

      {/* OWNER CONFIGURATION & DEPLOYMENT GUIDE MODAL */}
      <OwnerConfigModal
        isOpen={isOwnerModalOpen}
        onClose={() => setIsOwnerModalOpen(false)}
        config={config}
        onSaveConfig={setConfig}
        onResetConfig={() => setConfig(DEFAULT_BUSINESS_CONFIG)}
      />
    </div>
  );
}
