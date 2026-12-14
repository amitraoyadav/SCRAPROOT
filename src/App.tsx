/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense, lazy } from 'react';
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
import {
  TWO_WHEELER_MODEL_PROFILES,
  initializeConsentGatedTrackers,
} from './config/seoMasterCommandData';
import {
  ALL_30_BLOG_ARTICLES,
  PRODUCTION_DOMAIN,
  findBlogArticleBySlug,
  findModelProfileBySlug,
  BRANDED_OG_IMAGES,
  normalizeMetaDescription,
  trackGA4Event,
} from './config/finalSeoEngineData';
import { buildRouteJsonLdGraph } from './config/seoSchemaAndPrerender';
import { captureSessionFirstTouchAttribution } from './config/phase16LeadBiEngine';
import { initPhase31CwvObservers } from './config/phase31RefinementEngine';
import {
  MODEL_LOCATION_CONTEXTUAL_LINKS,
  PRIORITY_MODEL_DETAIL_PAGES,
  VehicleEnquirySelection,
  findPriorityModelDetailByPath,
  getVehicleCatalogueStats,
} from './config/indiaVehicleCatalogueData';
import {
  BRAND_SEO_PAGES,
  findBrandSeoPageByPath,
} from './config/phase2VehicleSeoData';
import { ScrapRootLogo } from './components/ScrapRootLogo';
import { ResilientImage } from './components/ResilientImage';
import { CompactEstimateCard } from './components/CompactEstimateCard';
import { FaqSection } from './components/FaqSection';
import { AnalyticsConsentBanner } from './components/AnalyticsConsentBanner';

// Code-split heavy route & modal views for fast initial LCP and small homepage JS bundle
const SmartEnquiryWizard = lazy(() =>
  import('./components/SmartEnquiryWizard').then((m) => ({ default: m.SmartEnquiryWizard }))
);
const GuidesHubView = lazy(() =>
  import('./components/GuidesHubView').then((m) => ({ default: m.GuidesHubView }))
);
const RedesignJournalView = lazy(() =>
  import('./components/RedesignJournalView').then((m) => ({ default: m.RedesignJournalView }))
);
const RedesignSubpages = lazy(() =>
  import('./components/RedesignSubpages').then((m) => ({ default: m.RedesignSubpages }))
);
const SeoAuditReportView = lazy(() =>
  import('./components/SeoAuditReportView').then((m) => ({ default: m.SeoAuditReportView }))
);
const OwnerConfigModal = lazy(() =>
  import('./components/OwnerConfigModal').then((m) => ({ default: m.OwnerConfigModal }))
);
const VehicleCataloguePage = lazy(() =>
  import('./components/VehicleCataloguePage').then((m) => ({ default: m.VehicleCataloguePage }))
);
const PriorityModelDetailView = lazy(() =>
  import('./components/PriorityModelDetailView').then((m) => ({ default: m.PriorityModelDetailView }))
);
const BrandSeoPageView = lazy(() =>
  import('./components/BrandSeoPageView').then((m) => ({ default: m.BrandSeoPageView }))
);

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

        const clearPlaceholder = (val: unknown) =>
          typeof val === 'string' && !/\[[A-Z0-9_ ]+\]/.test(val) ? val : '';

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
          emailDisplay: clearPlaceholder(parsed.emailDisplay),
          workingHours: clearPlaceholder(parsed.workingHours),
          rvsfPartnerName: clearPlaceholder(parsed.rvsfPartnerName),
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
  const [activePriorityModelPath, setActivePriorityModelPath] = useState<string | null>(null);
  const [activeBrandPagePath, setActiveBrandPagePath] = useState<string | null>(null);
  const [notFoundPath, setNotFoundPath] = useState<string>('');
  const [bookingPresetCategory, setBookingPresetCategory] = useState<string | undefined>(undefined);
  const [bookingPresetCity, setBookingPresetCity] = useState<string | undefined>(undefined);
  const [enquiryPresetSelection, setEnquiryPresetSelection] =
    useState<VehicleEnquirySelection | null>(null);
  const [estimateFocusInputId, setEstimateFocusInputId] = useState<string | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOwnerModalOpen, setIsOwnerModalOpen] = useState(false);
  const [showDetailedWizardModal, setShowDetailedWizardModal] = useState(false);
  const [isConsentPrefsOpen, setIsConsentPrefsOpen] = useState(false);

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

    // 1.5. Check Interactive Vehicle Catalogue, Brand SEO Pages & Priority Model Detail Pages
    if (cleanPath === '/bike-scooty-models') {
      setActivePage('bike-scooty-models');
      setActiveGuideSlug(null);
      setActiveArticleSlug(null);
      setActiveModelSlug(null);
      setActivePriorityModelPath(null);
      setActiveBrandPagePath(null);
      setNotFoundPath('');
      return;
    }

    const foundBrandPage = findBrandSeoPageByPath(cleanPath);
    if (foundBrandPage) {
      setActivePage('brand-seo-page');
      setActiveBrandPagePath(foundBrandPage.path);
      setActivePriorityModelPath(null);
      setActiveGuideSlug(null);
      setActiveArticleSlug(null);
      setActiveModelSlug(null);
      setNotFoundPath('');
      return;
    }

    const foundPriorityModel = findPriorityModelDetailByPath(cleanPath);
    if (foundPriorityModel) {
      setActivePage('priority-model-detail');
      setActivePriorityModelPath(foundPriorityModel.path);
      setActiveBrandPagePath(null);
      setActiveGuideSlug(null);
      setActiveArticleSlug(null);
      setActiveModelSlug(null);
      setNotFoundPath('');
      return;
    }

    // 2. Check Individual Guide Slugs (/guides/:slug) + Clean Guide Aliases
    const GUIDE_ALIASES: Record<string, string> = {
      '/documents-required': 'two-wheeler-scrapping-document-checklist',
      '/scrap-price-guide': 'bike-scrap-price-guide',
    };
    if (GUIDE_ALIASES[cleanPath] || cleanPath.startsWith('/guides/')) {
      const gSlug = GUIDE_ALIASES[cleanPath] || cleanPath.replace('/guides/', '');
      const foundGuide = GUIDES_DATA.find((g) => g.slug === gSlug);
      if (foundGuide) {
        setActivePage('guides');
        setActiveGuideSlug(foundGuide.slug);
        setActiveArticleSlug(null);
        setActiveModelSlug(null);
        setActivePriorityModelPath(null);
        setActiveBrandPagePath(null);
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
        setActivePriorityModelPath(null);
        setActiveBrandPagePath(null);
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
        setActivePriorityModelPath(null);
        setActiveBrandPagePath(null);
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
      '/scrap-bike-delhi': 'delhi-scrapping',
      '/scrap-scooty-delhi': 'scooty-scrap-dealer-delhi',
      '/scrapping-certificate': 'certificate-video-proof',
      '/areas-we-serve': 'service-areas',
      '/faq': 'faqs',
      '/gurgaon': 'gurugram-scrapping',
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
      setActivePriorityModelPath(null);
      setActiveBrandPagePath(null);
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
    setActivePriorityModelPath(null);
    setActiveBrandPagePath(null);
    setNotFoundPath(cleanPath);
  };

  useEffect(() => {
    captureSessionFirstTouchAttribution();
    initPhase31CwvObservers();
    initializeConsentGatedTrackers();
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

    if (activeBrandPagePath) {
      const brandPage = findBrandSeoPageByPath(activeBrandPagePath);
      if (brandPage) {
        title = brandPage.seoTitle;
        desc = brandPage.metaDescription;
        canonicalPath = brandPage.path;
        ogType = 'website';
        ogImage = BRANDED_OG_IMAGES.models;
      }
    } else if (activePriorityModelPath) {
      const priorityModel = findPriorityModelDetailByPath(activePriorityModelPath);
      if (priorityModel) {
        title = priorityModel.seoTitle;
        desc = priorityModel.metaDescription;
        canonicalPath = priorityModel.path;
        ogType = 'article';
        ogImage =
          priorityModel.vehicleType === 'Scooty'
            ? BRANDED_OG_IMAGES.scootyScrapping
            : BRANDED_OG_IMAGES.bikeScrapping;
      }
    } else if (activeGuideSlug) {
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
    } else if (activePage === 'bike-scooty-models') {
      ogImage = BRANDED_OG_IMAGES.models;
    } else if (activePage === 'scooty-scrapping' || activePage === 'scooter-recycling') {
      ogImage = BRANDED_OG_IMAGES.scootyScrapping;
    } else if (activePage === 'bike-scrapping' || activePage === 'motorcycle-scrapping') {
      ogImage = BRANDED_OG_IMAGES.bikeScrapping;
    }

    const isNoIndex = activePage === 'seo-audit-report' || activePage === 'not-found-404';
    const robotsValue = isNoIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    const cleanDesc =
      canonicalPath === '/' ? desc.trim() : normalizeMetaDescription(desc, 158);
    const canonical = `${PRODUCTION_DOMAIN}${canonicalPath}`;
    document.title = title;

    const setMetaTag = (selector: string, attr: string, val: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };

    setMetaTag('meta[name="description"]', 'content', cleanDesc);
    setMetaTag('meta[name="robots"]', 'content', robotsValue);
    setMetaTag('link[rel="canonical"]', 'href', canonical);
    setMetaTag('link[rel="alternate"][hreflang="en-IN"]', 'href', canonical);
    setMetaTag('meta[property="og:title"]', 'content', title);
    setMetaTag('meta[property="og:description"]', 'content', cleanDesc);
    setMetaTag('meta[property="og:url"]', 'content', canonical);
    setMetaTag('meta[property="og:type"]', 'content', ogType);
    setMetaTag('meta[property="og:image"]', 'content', ogImage);
    setMetaTag('meta[name="twitter:title"]', 'content', title);
    setMetaTag('meta[name="twitter:description"]', 'content', cleanDesc);
    setMetaTag('meta[name="twitter:image"]', 'content', ogImage);

    // Sync route-specific connected Schema.org JSON-LD @graph
    const jsonLdEl =
      document.getElementById('scrap-root-jsonld') ||
      document.querySelector('script[type="application/ld+json"]');
    if (jsonLdEl) {
      jsonLdEl.textContent = JSON.stringify(buildRouteJsonLdGraph(canonicalPath));
    }

    trackGA4Event('page_view', {
      page_path: canonicalPath,
      page_title: title,
      indexable: !isNoIndex,
    });
  }, [
    activePage,
    activeGuideSlug,
    activeArticleSlug,
    activeModelSlug,
    activePriorityModelPath,
    activeBrandPagePath,
  ]);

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
    setActivePriorityModelPath(null);
    setActiveBrandPagePath(null);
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
    setActivePriorityModelPath(null);
    setActiveBrandPagePath(null);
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
    setActivePriorityModelPath(null);
    setActiveBrandPagePath(null);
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
    setActivePriorityModelPath(null);
    setActiveBrandPagePath(null);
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

  const handleOpenEnquiryWithSelection = (selection: VehicleEnquirySelection) => {
    setEnquiryPresetSelection(selection);
    setBookingPresetCategory(selection.vehicleType);
    if (selection.city) setBookingPresetCity(selection.city);
    setShowDetailedWizardModal(true);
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

    if (
      activePage !== 'home' ||
      activeArticleSlug ||
      activeGuideSlug ||
      activePriorityModelPath ||
      activeBrandPagePath
    ) {
      setActiveArticleSlug(null);
      setActiveGuideSlug(null);
      setActivePriorityModelPath(null);
      setActiveBrandPagePath(null);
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
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavigatePage('home');
            }}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] rounded cursor-pointer shrink-0"
            aria-label="SCRAP ROOT Home"
          >
            <ScrapRootLogo variant="light" />
          </a>

          {/* Desktop Navigation Links (Crawlable <a href> anchors for all 9 core pages) */}
          <nav
            className="hidden lg:flex items-center gap-3.5 xl:gap-4 text-[11px] xl:text-xs font-heading font-semibold tracking-wide"
            aria-label="Primary Navigation"
          >
            {(
              [
                { key: 'home', label: 'Home', href: '/', onClick: () => handleNavigatePage('home'), active: activePage === 'home' },
                { key: 'catalogue', label: 'Bike & Scooty Models', href: '/bike-scooty-models', onClick: () => handleNavigatePage('bike-scooty-models'), active: activePage === 'bike-scooty-models' || activePage === 'priority-model-detail' || activePage === 'brand-seo-page' },
                { key: 'bike-delhi', label: 'Scrap Bike Delhi', href: '/locations/bike-scrap-dealer-delhi', onClick: () => handleNavigatePage('delhi-scrapping'), active: activePage === 'delhi-scrapping' || activePage === 'bike-scrapping' },
                { key: 'scooty-delhi', label: 'Scrap Scooty Delhi', href: '/locations/scooty-scrap-dealer-delhi', onClick: () => handleNavigatePage('scooty-scrap-dealer-delhi'), active: activePage === 'scooty-scrap-dealer-delhi' || activePage === 'scooty-scrapping' },
                { key: 'certificate', label: 'Certificate', href: '/certificate-video-proof', onClick: () => handleNavigatePage('certificate-video-proof'), active: activePage === 'certificate-video-proof' },
                { key: 'price-guide', label: 'Price Guide', href: '/guides/bike-scrap-price-guide', onClick: () => handleOpenGuide('bike-scrap-price-guide'), active: activeGuideSlug === 'bike-scrap-price-guide' },
                { key: 'areas', label: 'Areas', href: '/service-areas', onClick: () => handleNavigatePage('service-areas'), active: activePage === 'service-areas' },
                { key: 'faq', label: 'FAQ', href: '/faqs', onClick: () => handleNavigatePage('faqs'), active: activePage === 'faqs' },
                { key: 'contact', label: 'Contact', href: '/contact', onClick: () => handleNavigatePage('contact'), active: activePage === 'contact' },
              ] as const
            ).map((navItem) => (
              <a
                key={navItem.key}
                href={navItem.href}
                onClick={(e) => {
                  e.preventDefault();
                  navItem.onClick();
                }}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  navItem.active
                    ? 'text-[#C7F36B] border-[#C7F36B]'
                    : 'text-white/85 border-transparent hover:text-white'
                }`}
              >
                {navItem.label}
              </a>
            ))}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                {(
                  [
                    { key: 'home', label: 'Home', href: '/', onClick: () => handleNavigatePage('home'), active: activePage === 'home' },
                    { key: 'catalogue', label: '2009–2021 Models Catalogue', href: '/bike-scooty-models', onClick: () => handleNavigatePage('bike-scooty-models'), active: activePage === 'bike-scooty-models' },
                    { key: 'bike-delhi', label: 'Scrap Bike Delhi', href: '/locations/bike-scrap-dealer-delhi', onClick: () => handleNavigatePage('delhi-scrapping'), active: activePage === 'delhi-scrapping' },
                    { key: 'scooty-delhi', label: 'Scrap Scooty Delhi', href: '/locations/scooty-scrap-dealer-delhi', onClick: () => handleNavigatePage('scooty-scrap-dealer-delhi'), active: activePage === 'scooty-scrap-dealer-delhi' },
                    { key: 'certificate', label: 'Scrapping Certificate', href: '/certificate-video-proof', onClick: () => handleNavigatePage('certificate-video-proof'), active: activePage === 'certificate-video-proof' },
                    { key: 'documents', label: 'Documents Required', href: '/guides/two-wheeler-scrapping-document-checklist', onClick: () => handleOpenGuide('two-wheeler-scrapping-document-checklist'), active: activeGuideSlug === 'two-wheeler-scrapping-document-checklist' },
                    { key: 'price-guide', label: 'Scrap Price Guide', href: '/guides/bike-scrap-price-guide', onClick: () => handleOpenGuide('bike-scrap-price-guide'), active: activeGuideSlug === 'bike-scrap-price-guide' },
                    { key: 'areas', label: 'Areas We Serve', href: '/service-areas', onClick: () => handleNavigatePage('service-areas'), active: activePage === 'service-areas' },
                    { key: 'faq', label: 'FAQ', href: '/faqs', onClick: () => handleNavigatePage('faqs'), active: activePage === 'faqs' },
                    { key: 'contact', label: 'Contact', href: '/contact', onClick: () => handleNavigatePage('contact'), active: activePage === 'contact' },
                  ] as const
                ).map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      item.onClick();
                    }}
                    className={`w-full px-3.5 py-2.5 text-left text-xs font-heading font-bold rounded-xl transition-colors cursor-pointer block ${
                      item.active
                        ? 'bg-[#C7F36B] text-[#072318]'
                        : 'bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </a>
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
          MAIN 100-ROUTE CONTENT ROUTER (Code-Split via Suspense)
         ================================================== */}
      {activePage === 'not-found-404' ? (
        <main className="flex-1">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#4F6659]">Loading directory...</div>}>
            <SeoAuditReportView
              is404
              attemptedPath={notFoundPath}
              onNavigateCanonicalPath={handleNavigateCanonicalPath}
              onNavigatePage={handleNavigatePage}
              onOpenOwnerConfig={() => setIsOwnerModalOpen(true)}
            />
          </Suspense>
        </main>
      ) : activePage === 'seo-audit-report' ? (
        <main className="flex-1">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#4F6659]">Loading SEO Audit Report...</div>}>
            <SeoAuditReportView
              onNavigateCanonicalPath={handleNavigateCanonicalPath}
              onNavigatePage={handleNavigatePage}
              onOpenOwnerConfig={() => setIsOwnerModalOpen(true)}
            />
          </Suspense>
        </main>
      ) : activeGuideSlug || activePage === 'guides' ? (
        <main className="flex-1">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#4F6659]">Loading guide...</div>}>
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
          </Suspense>
        </main>
      ) : activeArticleSlug || activePage === 'journal' ? (
        <main className="flex-1">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#4F6659]">Loading article...</div>}>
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
          </Suspense>
        </main>
      ) : activePage === 'bike-scooty-models' ? (
        <main className="flex-1">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#4F6659]">Loading Indian Bike &amp; Scooty Catalogue...</div>}>
            <VehicleCataloguePage
              config={config}
              onNavigatePath={handleNavigateCanonicalPath}
              onSelectForEnquiry={handleOpenEnquiryWithSelection}
            />
          </Suspense>
        </main>
      ) : activePage === 'brand-seo-page' && activeBrandPagePath ? (
        <main className="flex-1">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#4F6659]">Loading brand scrapping page...</div>}>
            {(() => {
              const brandProfile = findBrandSeoPageByPath(activeBrandPagePath);
              return brandProfile ? (
                <BrandSeoPageView
                  profile={brandProfile}
                  config={config}
                  onNavigatePath={handleNavigateCanonicalPath}
                  onSelectForEnquiry={handleOpenEnquiryWithSelection}
                />
              ) : null;
            })()}
          </Suspense>
        </main>
      ) : activePage === 'priority-model-detail' && activePriorityModelPath ? (
        <main className="flex-1">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#4F6659]">Loading model scrapping guide...</div>}>
            {(() => {
              const priorityProfile = findPriorityModelDetailByPath(activePriorityModelPath);
              return priorityProfile ? (
                <PriorityModelDetailView
                  profile={priorityProfile}
                  config={config}
                  onNavigatePath={handleNavigateCanonicalPath}
                  onSelectForEnquiry={handleOpenEnquiryWithSelection}
                />
              ) : null;
            })()}
          </Suspense>
        </main>
      ) : activePage !== 'home' ? (
        <main className="flex-1">
          <Suspense fallback={<div className="py-20 text-center text-sm text-[#4F6659]">Loading page...</div>}>
            <RedesignSubpages
              pageId={activePage}
              config={config}
              onNavigatePage={handleNavigatePage}
              onNavigatePath={handleNavigateCanonicalPath}
              onOpenArticle={(slug) => handleOpenArticle(slug)}
              onOpenGuide={(gSlug) => handleOpenGuide(gSlug)}
              onUpdateMedia={handleUpdateMedia}
              bookingPresetCategory={bookingPresetCategory}
              bookingPresetCity={bookingPresetCity}
              activeModelSlug={activeModelSlug}
              onOpenModel={handleOpenModel}
            />
          </Suspense>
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
                      The Best Way to Retire Your Vehicle
                    </span>
                  </div>

                  {/* Part 1: Prominent Homepage Visible H1 & Subheading */}
                  <div className="space-y-2.5">
                    <h1 className="font-heading text-2xl sm:text-3xl lg:text-[2.15rem] xl:text-[2.35rem] font-extrabold text-[#072318] tracking-tight leading-[1.16] text-balance">
                      Scrap Your Old Bike or Scooty in Delhi NCR – Free Doorstep Pickup &amp;
                      On-the-Spot Payment
                    </h1>

                    <p className="text-sm sm:text-[15px] text-[#2E4A3B] font-medium leading-relaxed max-w-2xl">
                      Retire old, non-running, or end-of-life motorcycles and scooters with fair
                      scrap valuation, instant UPI/cash payment at pickup, and scrapping
                      certificate support through{' '}
                      <strong className="text-[#072318]">
                        {config.rvsfPartnerName || 'an authorised RVSF partner'}
                      </strong>
                      .
                    </p>
                  </div>

                  {/* Two Clear Hero CTA Buttons: Book Free Pickup & WhatsApp Now */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        scrollToEstimateForm(undefined, undefined, 'compact-reg-no')
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs sm:text-sm font-extrabold shadow-xs transition-colors cursor-pointer"
                    >
                      <span>Book Free Pickup</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href={generalWhatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackGA4Event('click_whatsapp', { source_component: 'hero_primary_cta' })
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#072318] hover:bg-[#103828] text-[#C7F36B] font-heading text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp Now</span>
                    </a>
                  </div>

                  {/* Supporting Trust Points + Catalogue Link */}
                  <div className="space-y-2.5 pt-0.5">
                    <ul
                      className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-heading font-bold text-[#072318]"
                      aria-label="Key Service Assurances"
                    >
                      {[
                        'Free Doorstep Pickup',
                        'On-the-Spot Payment',
                        'Scrapping Documentation',
                      ].map((trustPoint) => (
                        <li key={trustPoint} className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0" />
                          <span>{trustPoint}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                      <a
                        href="/bike-scooty-models"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigatePage('bike-scooty-models');
                        }}
                        className="inline-flex items-center gap-1 font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
                      >
                        <span>
                          Search All {getVehicleCatalogueStats().modelCount} Indian Bike &amp;
                          Scooty Models (2009–2021)
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Promotional Visual Card Featuring ONLY a Scooter and Motorcycle */}
                  <div className="rounded-2xl overflow-hidden bg-white border border-[#CBE5D4] shadow-md">
                    <div className="relative aspect-[16/8] w-full bg-[#EAF7EE] overflow-hidden">
                      <ResilientImage
                        src={config.mediaAssets.scooterMotorcyclePromoImage}
                        alt="SCRAP ROOT Responsible Scooter and Motorcycle Recycling in Delhi NCR"
                        width={1200}
                        height={600}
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
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage('about');
                  }}
                  className="text-xs font-heading font-bold text-[#0D6838] hover:underline self-start sm:self-auto cursor-pointer"
                >
                  About Us →
                </a>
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
                    title: 'UPI / Cash at Pickup',
                    desc: 'On-the-spot UPI, cash, or bank transfer at your doorstep before loading.',
                  },
                  {
                    icon: FileCheck2,
                    title: 'Certificate Support',
                    desc: `Written handover receipt plus statutory scrapping certificate support through ${config.rvsfPartnerName || 'an authorised RVSF partner'}.`,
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
                <a
                  href="/how-it-works"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage('how-it-works');
                  }}
                  className="inline-flex items-center gap-1 text-xs font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
                >
                  <span>Full process &amp; document checklist</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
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
                      <a
                        href="/no-misuse-commitment"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigatePage('no-misuse-commitment');
                        }}
                        className="px-3.5 py-2 text-xs font-heading font-bold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors cursor-pointer"
                      >
                        No-Misuse Policy →
                      </a>
                      <a
                        href="/certificate-video-proof"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigatePage('certificate-video-proof');
                        }}
                        className="px-3.5 py-2 text-xs font-heading font-bold text-white bg-white/10 hover:bg-white/15 rounded-xl transition-colors cursor-pointer"
                      >
                        Docs &amp; Video Proof
                      </a>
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
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage('services');
                  }}
                  className="text-xs font-heading font-bold text-[#0D6838] hover:underline self-start sm:self-auto cursor-pointer"
                >
                  All Two-Wheeler Guides →
                </a>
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
                          alt={`${cat.title} in Delhi NCR — SCRAP ROOT`}
                          width={640}
                          height={360}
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
                      <a
                        href={PAGE_SEO_REGISTRY[cat.pageId].canonicalPath}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigatePage(cat.pageId);
                        }}
                        className="py-2 px-2.5 text-center text-[11px] font-heading font-bold text-[#072318] bg-[#F4FAF6] hover:bg-[#E2EFE6] border border-[#CBE5D4] rounded-lg transition-colors cursor-pointer"
                      >
                        Guide
                      </a>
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
                <a
                  href="/service-areas"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage('service-areas');
                  }}
                  className="text-xs font-heading font-bold text-[#0D6838] hover:underline self-start sm:self-auto cursor-pointer"
                >
                  All NCR Areas →
                </a>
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
                      <a
                        href={PAGE_SEO_REGISTRY[card.pageId as PageId].canonicalPath}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigatePage(card.pageId as PageId);
                        }}
                        className="text-[11px] font-semibold text-[#4F6659] hover:text-[#072318] cursor-pointer"
                      >
                        View →
                      </a>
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
                      <a
                        href={generalWhatsAppLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-heading font-bold text-[#072318] bg-[#F4FAF6] border border-[#CBE5D4] hover:border-[#0D6838] rounded-xl"
                      >
                        <MessageSquare className="w-3 h-3 text-[#0D6838]" />
                        <span>Share Pickup Feedback</span>
                      </a>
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

              {/* Phase 4 Homepage Crawlable Internal Links: Canonical Services, Price Guides & Popular Two-Wheeler Models */}
              <div className="flex flex-wrap gap-1.5">
                <a
                  href="/services/bike-scrapping"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage('bike-scrapping');
                  }}
                  className="px-3 py-1.5 rounded-full bg-[#072318] text-[#C7F36B] font-heading text-[11px] font-bold transition-colors shadow-2xs"
                >
                  Old Bike Scrapping Delhi NCR →
                </a>
                <a
                  href="/services/scooty-scrapping"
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

              {/* Part 4, 5 & 6: All-India 2009–2021 Model Catalogue & Priority Model Scrapping Pages */}
              <div className="bg-white border border-[#CBE5D4] rounded-xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-mono-num text-[10px] font-bold uppercase text-[#0D6838]">
                      ALL-INDIA 2009–2021 TWO-WHEELER MODEL CATALOGUE ({getVehicleCatalogueStats().manufacturerCount} BRANDS · {getVehicleCatalogueStats().modelCount} MODELS)
                    </span>
                    <h3 className="font-heading text-sm sm:text-base font-extrabold text-[#072318] mt-0.5">
                      Scrap Specific Indian Bike &amp; Scooty Models in Delhi NCR
                    </h3>
                  </div>
                  <a
                    href="/bike-scooty-models"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('bike-scooty-models');
                    }}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white text-xs font-heading font-bold self-start sm:self-auto"
                  >
                    <span>Open Full Model Finder</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* 7 Major Brand Scrapping Hubs */}
                <div className="space-y-2 pb-3 border-b border-[#E2EFE6]">
                  <span className="font-mono-num text-[10px] font-bold uppercase text-[#4F6659] block">
                    BRAND-WISE TWO-WHEELER SCRAPPING HUBS (7 MAJOR INDIAN BRANDS)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                    {BRAND_SEO_PAGES.map((bp) => (
                      <a
                        key={bp.path}
                        href={bp.path}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigateCanonicalPath(bp.path);
                        }}
                        className="p-2.5 rounded-xl bg-white hover:bg-[#E6F7EB] border border-[#CBE5D4] hover:border-[#0D6838] transition-colors flex flex-col justify-between"
                      >
                        <span className="font-heading text-xs font-extrabold text-[#072318]">
                          {bp.brand}
                        </span>
                        <span className="text-[10px] text-[#0D6838] font-semibold mt-0.5">
                          {bp.vehicleScope} →
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* 14 Priority Model Detail Pages */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {PRIORITY_MODEL_DETAIL_PAGES.map((pm) => (
                    <a
                      key={pm.path}
                      href={pm.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigateCanonicalPath(pm.path);
                      }}
                      className="p-2.5 rounded-xl bg-[#F4FBF6] hover:bg-[#E4F5EA] border border-[#CBE5D4] transition-colors flex flex-col justify-between"
                    >
                      <span className="font-heading text-xs font-extrabold text-[#072318]">
                        {pm.modelName} Scrap
                      </span>
                      <span className="text-[10px] text-[#4F6659] tabular-nums mt-0.5">
                        {pm.validYears[0]}–{pm.validYears[pm.validYears.length - 1]} · Free Pickup →
                      </span>
                    </a>
                  ))}
                </div>

                {/* Contextual Model + Location Links */}
                <div className="pt-3 border-t border-[#E2EFE6] space-y-1.5">
                  <span className="font-mono-num text-[10px] font-bold uppercase text-[#4F6659] block">
                    POPULAR MODEL + DELHI NCR LOCATION SEARCHES
                  </span>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                    {MODEL_LOCATION_CONTEXTUAL_LINKS.map((item) => (
                      <a
                        key={item.keyword}
                        href={item.modelPath}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigateCanonicalPath(item.modelPath);
                        }}
                        className="font-semibold text-[#0D6838] hover:underline"
                      >
                        {item.keyword}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Existing 23 Model Valuation Guides */}
                <div className="pt-3 border-t border-[#E2EFE6] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[10px] font-bold uppercase text-[#4F6659]">
                      ADDITIONAL MODEL SCRAP VALUE GUIDES (23 MODELS)
                    </span>
                    <a
                      href="/models"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigatePage('model-guides');
                      }}
                      className="text-[11px] font-heading font-bold text-[#0D6838] hover:underline"
                    >
                      All 23 Guides →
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
                    {config.workingHours ? (
                      <div className="flex items-start gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#0D6838] shrink-0 mt-0.5" />
                        <span>
                          <strong>Hours:</strong> {config.workingHours}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-start gap-1.5">
                        <PhoneCall className="w-3.5 h-3.5 text-[#0D6838] shrink-0 mt-0.5" />
                        <span>
                          <strong>Pickup Desk:</strong> {config.phoneDisplay}
                        </span>
                      </div>
                    )}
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
                      onClick={() => trackGA4Event('click_whatsapp', { source_component: 'home_contact_card' })}
                      className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-heading font-bold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={buildTelLink(config.phoneDial)}
                      onClick={() => trackGA4Event('click_phone', { source_component: 'home_contact_card' })}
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
                {config.tagline}
              </p>
              <p className="text-[11px] text-white/75 leading-snug">
                Bike, scooty &amp; motorcycle scrapping across Delhi NCR from E-114, Mayapuri, New
                Delhi. 100% No-Misuse Commitment — we do not resell parts or tyres.
              </p>
            </div>

            {/* Column 2: All 9 Core Pages (Crawlable <a href> links) */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#C7F36B]">
                Core Pages &amp; Guides
              </h3>
              <ul className="space-y-1.5 text-xs text-white/80">
                <li>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('home');
                    }}
                    className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/bike-scooty-models"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('bike-scooty-models');
                    }}
                    className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                  >
                    Bike &amp; Scooty Models (2009–2021)
                  </a>
                </li>
                <li>
                  <a
                    href="/locations/bike-scrap-dealer-delhi"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('delhi-scrapping');
                    }}
                    className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                  >
                    Scrap Bike Delhi
                  </a>
                </li>
                <li>
                  <a
                    href="/locations/scooty-scrap-dealer-delhi"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('scooty-scrap-dealer-delhi');
                    }}
                    className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                  >
                    Scrap Scooty Delhi
                  </a>
                </li>
                <li>
                  <a
                    href="/certificate-video-proof"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('certificate-video-proof');
                    }}
                    className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                  >
                    {config.rvsfPartnerName
                      ? `Scrapping Certificate (${config.rvsfPartnerName})`
                      : 'Scrapping Certificate Support'}
                  </a>
                </li>
                <li>
                  <a
                    href="/guides/two-wheeler-scrapping-document-checklist"
                    onClick={(e) => {
                      e.preventDefault();
                      handleOpenGuide('two-wheeler-scrapping-document-checklist');
                    }}
                    className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                  >
                    Documents Required
                  </a>
                </li>
                <li>
                  <a
                    href="/guides/bike-scrap-price-guide"
                    onClick={(e) => {
                      e.preventDefault();
                      handleOpenGuide('bike-scrap-price-guide');
                    }}
                    className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                  >
                    Scrap Price Guide
                  </a>
                </li>
                <li>
                  <a
                    href="/service-areas"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('service-areas');
                    }}
                    className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                  >
                    Areas We Serve
                  </a>
                </li>
                <li>
                  <a
                    href="/faqs"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('faqs');
                    }}
                    className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigatePage('contact');
                    }}
                    className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer font-semibold"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Service Areas Across Delhi NCR (Crawlable <a href> links) */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#C7F36B]">
                Service Areas We Serve
              </h3>
              <p className="text-[11px] text-white/70 leading-snug">
                Delhi, Dwarka, Najafgarh, Janakpuri, Uttam Nagar, Rohini, Mayapuri, Noida, Greater
                Noida, Gurgaon (Gurugram), Ghaziabad &amp; Faridabad.
              </p>
              <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-white/80">
                {(
                  [
                    'delhi-scrapping',
                    'dwarka-scrapping',
                    'najafgarh-scrapping',
                    'uttam-nagar-scrapping',
                    'mayapuri-scrapping',
                    'noida-scrapping',
                    'greater-noida-scrapping',
                    'gurugram-scrapping',
                    'ghaziabad-scrapping',
                    'faridabad-scrapping',
                  ] as PageId[]
                ).map((lid) => (
                  <li key={lid}>
                    <a
                      href={PAGE_SEO_REGISTRY[lid].canonicalPath}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigatePage(lid);
                      }}
                      className="hover:text-[#C7F36B] transition-colors text-left cursor-pointer"
                    >
                      {PAGE_SEO_REGISTRY[lid].label.replace('Bike Scrap ', '').replace('Scrapping ', '')}
                    </a>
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
                  <a
                    href={buildTelLink(config.phoneDial)}
                    onClick={() => trackGA4Event('click_phone', { source_component: 'footer_nap' })}
                    className="hover:text-[#C7F36B]"
                  >
                    {config.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
                  <a
                    href={generalWhatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGA4Event('click_whatsapp', { source_component: 'footer_nap' })}
                    className="hover:text-[#C7F36B]"
                  >
                    {config.whatsappDisplay}
                  </a>
                </li>
                {config.emailDisplay && (
                  <li className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
                    <a href={`mailto:${config.emailAddress}`} className="hover:text-[#C7F36B]">
                      {config.emailDisplay}
                    </a>
                  </li>
                )}
                {config.workingHours && (
                  <li className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
                    <span>{config.workingHours}</span>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Legal Bar */}
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/65">
            <p>© SCRAP ROOT (Scrapping from Root). E-114, Mayapuri, New Delhi.</p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/how-it-works"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigatePage('how-it-works');
                }}
                className="hover:text-white cursor-pointer"
              >
                How It Works
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/no-misuse-commitment"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigatePage('no-misuse-commitment');
                }}
                className="hover:text-white cursor-pointer"
              >
                No-Misuse
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/guides"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigatePage('guides');
                }}
                className="hover:text-white cursor-pointer"
              >
                Guides
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigatePage('journal');
                }}
                className="hover:text-white cursor-pointer"
              >
                Blog
              </a>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleNavigatePage('seo-audit-report')}
                className="hover:text-white cursor-pointer text-[#C7F36B] font-semibold"
              >
                SEO Audit Report
              </button>
              <span aria-hidden="true">·</span>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigatePage('privacy-policy');
                }}
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigatePage('terms-and-conditions');
                }}
                className="hover:text-white cursor-pointer"
              >
                Terms
              </a>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setIsConsentPrefsOpen(true)}
                className="hover:text-white cursor-pointer"
              >
                Cookie Preferences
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
            <Suspense fallback={<div className="p-6 bg-white rounded-2xl text-center text-sm">Loading form...</div>}>
              <SmartEnquiryWizard
                config={config}
                presetVehicleType={bookingPresetCategory}
                presetCity={bookingPresetCity}
                presetSelection={enquiryPresetSelection}
                onNavigatePrivacy={() => {
                  setShowDetailedWizardModal(false);
                  handleNavigatePage('privacy-policy');
                }}
              />
            </Suspense>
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
          onClick={() => trackGA4Event('click_whatsapp', { source_component: 'floating_whatsapp' })}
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
          onClick={() => trackGA4Event('click_phone', { source_component: 'mobile_sticky_bar' })}
          className="flex items-center justify-center gap-1.5 text-xs font-heading font-bold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
        >
          <PhoneCall className="w-3.5 h-3.5 text-[#C7F36B] shrink-0" />
          <span>Call</span>
        </a>

        <a
          href={(() => {
            if (activePriorityModelPath) {
              const pm = findPriorityModelDetailByPath(activePriorityModelPath);
              if (pm) {
                return buildWhatsAppLink(
                  config.whatsappNumber,
                  `Hello SCRAP ROOT, I want a scrap quote and free doorstep pickup for my ${pm.modelName} in Delhi NCR.`
                );
              }
            }
            if (activeBrandPagePath) {
              const bp = findBrandSeoPageByPath(activeBrandPagePath);
              if (bp) {
                return buildWhatsAppLink(
                  config.whatsappNumber,
                  `Hello SCRAP ROOT, I want a scrap valuation and free pickup for my ${bp.brand} two-wheeler in Delhi NCR.`
                );
              }
            }
            const pageLabel = PAGE_SEO_REGISTRY[activePage]?.label;
            if (activePage !== 'home' && pageLabel) {
              return buildWhatsAppLink(
                config.whatsappNumber,
                `Hello SCRAP ROOT, I am enquiring from ${pageLabel} and want a two-wheeler scrap valuation and free pickup in Delhi NCR.`
              );
            }
            return generalWhatsAppLink;
          })()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackGA4Event('click_whatsapp', {
              source_component: 'mobile_sticky_bar',
              active_page: activePage,
            })
          }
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

      {/* VISITOR-FACING OPT-IN COOKIE & ANALYTICS CONSENT BANNER + PREFERENCES MODAL */}
      <AnalyticsConsentBanner
        isPreferencesOpen={isConsentPrefsOpen}
        onClosePreferences={() => setIsConsentPrefsOpen(false)}
        onOpenPrivacyPolicy={() => handleNavigatePage('privacy-policy')}
      />

      {/* OWNER CONFIGURATION & DEPLOYMENT GUIDE MODAL */}
      {isOwnerModalOpen && (
        <Suspense fallback={null}>
          <OwnerConfigModal
            isOpen={isOwnerModalOpen}
            onClose={() => setIsOwnerModalOpen(false)}
            config={config}
            onSaveConfig={setConfig}
            onResetConfig={() => setConfig(DEFAULT_BUSINESS_CONFIG)}
          />
        </Suspense>
      )}
    </div>
  );
}
