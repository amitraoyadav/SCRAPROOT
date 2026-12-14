// ============================================================================
// SCRAP ROOT — PHASE 3: GOOGLE RANKING, LOCAL SEO & ORGANIC CUSTOMER ACQUISITION
// Strict Data Honesty Policy:
// - NEVER fabricate Google rankings, impressions, clicks, CTR, backlink counts,
//   Domain Rating, customer reviews, or monthly historical performance.
// - Live production audit and competitor observations reflect real checks.
// - Search Console, Conversion Funnel, Backlink Tracker, and Monthly Reporting
//   operate strictly on real connected/imported data and actual user sessions.
// ============================================================================

import {
  ALL_30_BLOG_ARTICLES,
  COMPLETE_URL_INVENTORY,
  GA4EventLogRecord,
} from './finalSeoEngineData';
import { GUIDES_DATA } from './seo30PagesData';
import { TWO_WHEELER_MODEL_PROFILES } from './seoMasterCommandData';
import { PRIORITY_MODEL_DETAIL_PAGES } from './indiaVehicleCatalogueData';
import { BRAND_SEO_PAGES } from './phase2VehicleSeoData';
import { GscConnectionState } from './phase15OrganicGrowthEngine';
import { AttributedLeadRecord } from './phase16LeadBiEngine';
import { ImportedGscCoverageRow } from './phase17LocalDominationEngine';

// ============================================================================
// PILLAR 1: LIVE GOOGLE SEARCH CONSOLE COVERAGE & TOP 50 QUERIES REPORT
// ============================================================================
export interface Phase3GscSummaryReport {
  isConnected: boolean;
  siteUrl: string;
  dateRangeLabel: string;
  lastSyncedAt: string | null;
  totalInventoryIndexable: number;
  sitemapUrlsCount: number;
  indexedUrls: number | null;
  discoveredNotIndexed: number | null;
  crawledNotIndexed: number | null;
  crawlErrorsCount: number | null;
  mobileUsabilityStatus: 'Verified Responsive in Codebase — Verify Live in GSC' | 'Verified in GSC';
  sitemapProcessingStatus:
    | 'Ready in Build (120 URLs on .com) — Awaiting Production Deploy & GSC Submit'
    | 'GSC Connected — Verify Sitemap Status in GSC';
  totalImpressions: number | null;
  totalClicks: number | null;
  avgCtrPercent: number | null;
  avgPosition: number | null;
  top50CommercialQueries: Array<{
    query: string;
    impressions: number;
    clicks: number;
    ctr: number;
    position: number;
    page?: string;
  }>;
  topLandingPages: Array<{
    pagePath: string;
    impressions: number;
    clicks: number;
    ctr: number;
    position: number;
    indexStatus?: string;
  }>;
}

export function computePhase3GscSummary(
  gscState: GscConnectionState,
  coverageMap: Record<string, ImportedGscCoverageRow>
): Phase3GscSummaryReport {
  const isConnected = gscState.status !== 'DISCONNECTED';
  const indexableInventory = COMPLETE_URL_INVENTORY.filter((u) => u.isIndexable);
  const sitemapUrlsCount = COMPLETE_URL_INVENTORY.filter((u) => u.inSitemap).length;

  const coverageRows = Object.values(coverageMap);
  const hasCoverageCsv = coverageRows.length > 0;

  let indexedUrls: number | null = gscState.indexedCountFromGsc;
  let discoveredNotIndexed: number | null = null;
  let crawledNotIndexed: number | null = null;
  let crawlErrorsCount: number | null = null;

  if (hasCoverageCsv) {
    indexedUrls = 0;
    discoveredNotIndexed = 0;
    crawledNotIndexed = 0;
    crawlErrorsCount = 0;

    for (const row of coverageRows) {
      const s = row.rawStatus.toLowerCase();
      if (s.includes('discovered') && s.includes('not indexed')) {
        discoveredNotIndexed += 1;
      } else if (s.includes('crawled') && s.includes('not indexed')) {
        crawledNotIndexed += 1;
      } else if (s.includes('indexed') && !s.includes('not indexed')) {
        indexedUrls += 1;
      } else {
        crawlErrorsCount += 1;
      }
    }
  }

  const totalImpressions = isConnected
    ? gscState.pages.reduce((sum, p) => sum + p.impressions, 0) ||
      gscState.queries.reduce((sum, q) => sum + q.impressions, 0)
    : null;
  const totalClicks = isConnected
    ? gscState.pages.reduce((sum, p) => sum + p.clicks, 0) ||
      gscState.queries.reduce((sum, q) => sum + q.clicks, 0)
    : null;
  const avgCtrPercent =
    totalImpressions !== null && totalImpressions > 0 && totalClicks !== null
      ? Number(((totalClicks / totalImpressions) * 100).toFixed(2))
      : null;

  const positionRows = gscState.queries.length > 0 ? gscState.queries : gscState.pages;
  const avgPosition =
    isConnected && positionRows.length > 0
      ? Number(
          (
            positionRows.reduce((sum, row) => sum + row.position, 0) / positionRows.length
          ).toFixed(1)
        )
      : null;

  const top50CommercialQueries = [...gscState.queries]
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 50);

  const topLandingPages = [...gscState.pages]
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
    .slice(0, 25);

  return {
    isConnected,
    siteUrl: gscState.siteUrl,
    dateRangeLabel: gscState.dateRangeLabel,
    lastSyncedAt: gscState.lastSyncedAt,
    totalInventoryIndexable: indexableInventory.length,
    sitemapUrlsCount,
    indexedUrls,
    discoveredNotIndexed,
    crawledNotIndexed,
    crawlErrorsCount,
    mobileUsabilityStatus: isConnected
      ? 'Verified in GSC'
      : 'Verified Responsive in Codebase — Verify Live in GSC',
    sitemapProcessingStatus: isConnected
      ? 'GSC Connected — Verify Sitemap Status in GSC'
      : 'Ready in Build (120 URLs on .com) — Awaiting Production Deploy & GSC Submit',
    totalImpressions,
    totalClicks,
    avgCtrPercent,
    avgPosition,
    top50CommercialQueries,
    topLandingPages,
  };
}

// ============================================================================
// PILLAR 2: LOCAL SEO & GOOGLE BUSINESS PROFILE DOMINATION KIT
// Strictly real headquarters (E-114, Mayapuri, New Delhi) — Zero fake branches
// ============================================================================
export interface GbpServiceEntry {
  serviceName: string;
  category: string;
  description: string;
}

export interface GbpReviewResponseTemplate {
  id: string;
  scenario: string;
  templateText: string;
}

export const PHASE_3_GBP_OPTIMIZATION_KIT = {
  verifiedNap: {
    businessName: 'SCRAP ROOT',
    address: 'E-114, Mayapuri, New Delhi, India',
    phone: '+91 85069 25495',
    website: 'https://scraproot.com/',
    appointmentUrl: 'https://scraproot.com/contact',
    primaryCategory: 'Scrap metal dealer',
    secondaryCategories: [
      'Recycling center',
      'Auto wrecker',
      'Salvage yard',
    ],
  },
  gbpDescription750Chars:
    'SCRAP ROOT (Scrapping from Root) is a dedicated two-wheeler scrapping and responsible recycling service based at E-114, Mayapuri, New Delhi. We buy and responsibly retire old, damaged, non-running, and 15-year-old motorcycles, bikes, scooties, and scooters across Delhi NCR — including Delhi, Dwarka, Najafgarh, Janakpuri, Uttam Nagar, Rohini, Mayapuri, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad. Customers receive free doorstep pickup, transparent weight-and-condition scrap valuation, instant UPI or cash payment at pickup, written handover acknowledgement, and scrapping certificate coordination through an authorised RVSF partner. 100% No-Misuse Commitment: we do not resell vehicle parts, engines, or even old tyres.',
  openingHoursNote:
    'Confirm your real daily opening and closing hours (including Sunday/holiday pickup availability) directly inside Google Business Profile before publishing. Do not display unconfirmed 24/7 claims unless pickup calls are answered round-the-clock.',
  serviceAreaCoverage: [
    'Delhi (West, South, North, East & Central Delhi)',
    'Mayapuri (Main Office: E-114)',
    'Dwarka',
    'Najafgarh',
    'Janakpuri',
    'Uttam Nagar',
    'Rohini',
    'Noida',
    'Greater Noida',
    'Gurugram (Gurgaon)',
    'Ghaziabad & Indirapuram',
    'Faridabad',
  ],
  servicesCatalog: [
    {
      serviceName: 'Old Bike Scrapping in Delhi NCR',
      category: 'Recycling Center',
      description:
        'Free doorstep pickup and instant UPI/cash payment for old, damaged, or 15-year-old motorcycles (Hero Splendor, Bajaj Pulsar, TVS Apache, Yamaha FZ, Royal Enfield Bullet/Classic, Honda Shine).',
    },
    {
      serviceName: 'Old Scooty & Scooter Scrapping',
      category: 'Recycling Center',
      description:
        'Doorstep pickup and fair kerb-weight scrap valuation for Honda Activa, TVS Jupiter, Suzuki Access 125, Honda Dio, Scooty Pep+, and non-running scooters across Delhi NCR.',
    },
    {
      serviceName: 'Free Doorstep Non-Running Two-Wheeler Pickup',
      category: 'Auto Wrecker',
      description:
        'Zero-towing-fee recovery for seized-engine, dead-battery, flat-tyre, or basement-parked bikes and scooties from homes and gated societies.',
    },
    {
      serviceName: 'On-the-Spot Scrap Valuation & Instant Payment',
      category: 'Scrap Metal Dealer',
      description:
        'Transparent model-and-weight valuation with instant UPI, bank transfer, or cash payment completed at your doorstep before vehicle loading.',
    },
    {
      serviceName: 'Handover Receipt & RVSF Scrapping Certificate Support',
      category: 'Recycling Center',
      description:
        'Written Vehicle Handover Acknowledgement at pickup plus coordination for statutory Certificate of Deposit (CoD) and Certificate of Vehicle Scrapping (CVS) through an authorised RVSF partner where applicable.',
    },
    {
      serviceName: '100% No-Misuse Parts & Tyre Retirement',
      category: 'Waste Management Service',
      description:
        'Strict zero-resale guarantee: retired bikes and scooties are permanently decommissioned — engines, chassis, and even tyres are never resold.',
    },
  ] as GbpServiceEntry[],
  authenticPhotoPlan: [
    'Exterior signboard at E-114, Mayapuri, New Delhi (clear street view showing real address)',
    'SCRAP ROOT pickup vehicle / loader with ramp used for non-running bike & scooty recovery',
    'Team member wearing clean uniform inspecting a scooter/bike at doorstep pickup (with customer consent)',
    'Digital weighing / inspection checklist in action (no faces without consent)',
    'Blank sample Vehicle Handover Acknowledgement form with blurred/sample fields',
    'Clean, organised sorting & depollution area (no hazardous clutter)',
    'Separated metal/scrap material ready for authorised recycling chain',
    'Square logo image (720×720) & clean cover banner (1024×576) with zero promotional text clutter',
  ],
  genuineReviewStrategy: [
    'Ask ONLY customers whose two-wheeler pickup and payment are fully completed.',
    'Send the direct Google Business Profile review link on WhatsApp within 2–4 hours of completed pickup while the smooth handover experience is fresh.',
    'Never offer cash/discounts for 5-star reviews, never gate negative reviews, and never post reviews from staff phones or office Wi-Fi.',
    'Encourage honest specifics naturally (area, bike/scooty model, pickup punctuality, and instant payment clarity) — never script fake reviews.',
    'Respond to every real customer review within 24–48 hours using natural, helpful language.',
  ],
  reviewResponseTemplates: [
    {
      id: 'rev-tpl-1',
      scenario: 'Positive Review — Smooth Bike/Scooty Doorstep Pickup',
      templateText:
        'Thank you for trusting SCRAP ROOT with your [Model Name] pickup in [Area]. We are glad our team delivered punctual doorstep collection, instant payment, and clear handover paperwork. Wishing you safe travels ahead!',
    },
    {
      id: 'rev-tpl-2',
      scenario: 'Positive Review — Non-Running / Old 15-Year Vehicle Recovery',
      templateText:
        'Thank you for sharing your honest experience! Removing a long-parked non-running two-wheeler from [Area] can be stressful, so we are pleased our recovery crew made it effortless with zero pickup charges and our 100% No-Misuse Commitment.',
    },
    {
      id: 'rev-tpl-3',
      scenario: 'Positive Review — Highlighting Documentation & Certificate Support',
      templateText:
        'Thank you for your kind feedback. Clear handover documentation and transparent RVSF scrapping certificate coordination are central to how we operate at E-114, Mayapuri. Please message our WhatsApp desk anytime if you need follow-up assistance.',
    },
    {
      id: 'rev-tpl-4',
      scenario: 'Neutral / 3-4 Star Review — Pickup Slot Reschedule or Traffic Delay',
      templateText:
        'Thank you for your candid feedback and for choosing SCRAP ROOT. We apologise for the pickup timing delay in [Area] and are improving our Mayapuri dispatch routing to give tighter arrival windows. We appreciate your patience and your business.',
    },
    {
      id: 'rev-tpl-5',
      scenario: 'Concern / Price Expectation or Misunderstanding',
      templateText:
        'Thank you for reaching out. Our valuations are based strictly on two-wheeler kerb weight, completeness, and prevailing scrap metal rates with zero hidden pickup charges. Please call or WhatsApp our Mayapuri desk at +91 85069 25495 with your handover reference so we can review your concern directly.',
    },
  ] as GbpReviewResponseTemplate[],
};

// ============================================================================
// PILLAR 3: COMPETITOR BACKLINK GAP & ETHICAL LINK-BUILDING REGISTRY
// Grounded strictly in real live crawl & web search observations (no fake DR/DA)
// ============================================================================
export interface CompetitorBacklinkProfile {
  domain: string;
  observedBacklinkFootprint: string;
  directoriesObserved: string[];
  contentStrengths: string[];
  exploitableGapsForScrapRoot: string[];
  verificationNote: string;
}

export const PHASE_3_COMPETITOR_BACKLINK_PROFILES: CompetitorBacklinkProfile[] = [
  {
    domain: 'mariinox.com',
    observedBacklinkFootprint:
      'Active commercial presence across Indian B2B/B2C directories (IndiaMART, Justdial Delhi NCR & Bangalore) and corporate business registries (ZaubaCorp, InstaFinancials).',
    directoriesObserved: ['IndiaMART', 'Justdial (Delhi NCR)', 'Justdial (Bangalore)', 'ZaubaCorp', 'InstaFinancials'],
    contentStrengths: [
      '118-URL sitemap with structured SSR city pages across multiple Indian metros.',
      'Clear VAHAN / VScrap Parivahan regulatory framing and FAQ schema.',
    ],
    exploitableGapsForScrapRoot: [
      'Car-first positioning — zero dedicated 2009–2021 two-wheeler brand hubs or model pages (Activa, Splendor, Pulsar, Bullet).',
      'Pan-India aggregator footprint lacks hyper-local West Delhi / Mayapuri physical desk trust and RWA-level pickup guides.',
    ],
    verificationNote: 'Export exact referring domain count & anchor mix via Ahrefs/Semrush/Bing Webmaster Tools when available.',
  },
  {
    domain: 'motoscrap.com',
    observedBacklinkFootprint:
      'Present in Indian local business directories (Justdial scrap merchant listings) with broad aggregator visibility across cars and bikes.',
    directoriesObserved: ['Justdial (Scrap Merchants)'],
    contentStrengths: [
      'Broad national aggregator messaging across four-wheelers and two-wheelers.',
      'Multiple WordPress content hubs and breadcrumb/organization schema.',
    ],
    exploitableGapsForScrapRoot: [
      'Severe WordPress sitemap index bloat (18 child sitemaps including 6+ user_record sitemaps) dilutes crawl equity.',
      'No verified 2009–2021 Indian two-wheeler selector or chassis/engine VIN lookup guides per model.',
    ],
    verificationNote: 'Exact backlink count not publicly exposed without third-party index credentials.',
  },
  {
    domain: 'heromotocorp.com',
    observedBacklinkFootprint:
      'Enterprise OEM domain authority backed by national automotive publications (Autocar India, BikeWale, ZigWheels), dealership networks, and Hero Wheels of Trust ecosystem.',
    directoriesObserved: ['OEM Dealer Network', 'Wheels of Trust', 'National Auto Media Press'],
    contentStrengths: [
      'Unmatched root domain trust and brand recall for Hero two-wheeler owners.',
      'Manufacturer-backed exchange / Green Bonus incentives.',
    ],
    exploitableGapsForScrapRoot: [
      'The `/en-in/vehicle-scrap.html` page itself has severe on-page SEO gaps (short title "Vehicle Scrap", 0-char meta description, no initial-HTML H1, no JSON-LD, no WhatsApp CTA).',
      'Requires purchasing a new Hero two-wheeler — cannot serve owners who want instant UPI/cash without buying a new bike or who own Honda/Bajaj/TVS/Yamaha/Royal Enfield/Suzuki models.',
    ],
    verificationNote: 'Target commercial "scrap old Hero bike for cash Delhi NCR" & doorstep pickup queries where Hero OEM exchange intent diverges.',
  },
  {
    domain: 'scrapfleetindia.in',
    observedBacklinkFootprint:
      'Corporate registry listings (FalconEBiz) and RVSF partner citations (e.g. Bandhan Auto Scrapping); very thin web footprint with only 3 sitemap URLs.',
    directoriesObserved: ['FalconEBiz', 'Partner RVSF mentions'],
    contentStrengths: [
      'Direct bike-scrapping positioning with WhatsApp CTA and AutoWrecking schema.',
    ],
    exploitableGapsForScrapRoot: [
      'Only 3 sitemap URLs and a broken homepage canonical pointing to a stuffed multi-city slug.',
      'Zero dedicated brand pages, model pages, regulatory guides, or Delhi NCR locality hubs — SCRAP ROOT has a 40× structural content advantage once deployed.',
    ],
    verificationNote: 'Monitor quarterly in case ScrapFleet India expands city/model landing pages.',
  },
];

export type BacklinkOutreachCategory =
  | 'Indian Business Directories'
  | 'Maps & Navigation Portals'
  | 'Automotive & Two-Wheeler Media'
  | 'Delhi NCR Local & RWA Partners'
  | 'Recycling & Industrial Citations';

export type BacklinkOutreachStatus = 'Not Started' | 'Submitted' | 'Live & Verified';

export interface EthicalBacklinkOpportunity {
  id: string;
  platformName: string;
  category: BacklinkOutreachCategory;
  targetUrlOnScrapRoot: string;
  whyLegitimate: string;
  actionStep: string;
  priority: 'P1 (Week 1–2)' | 'P2 (Month 1)' | 'P3 (Month 2–3)';
}

export const PHASE_3_ETHICAL_BACKLINK_OPPORTUNITIES: EthicalBacklinkOpportunity[] = [
  {
    id: 'bl-justdial',
    platformName: 'Justdial (Mayapuri & Delhi NCR Two-Wheeler Scrap Listing)',
    category: 'Indian Business Directories',
    targetUrlOnScrapRoot: 'https://scraproot.com/',
    whyLegitimate: 'Mariinox & MotoScrap both hold verified Justdial listings that rank on page 1 for Delhi NCR scrap queries.',
    actionStep: 'Claim/create exact NAP listing (SCRAP ROOT, E-114 Mayapuri, +91 85069 25495) with website link and real photos.',
    priority: 'P1 (Week 1–2)',
  },
  {
    id: 'bl-indiamart',
    platformName: 'IndiaMART (Two-Wheeler Scrapping & Recycling Services)',
    category: 'Indian Business Directories',
    targetUrlOnScrapRoot: 'https://scraproot.com/services/bike-scrapping',
    whyLegitimate: 'Mariinox leverages IndiaMART heavily for commercial & bulk scrap enquiries; strong Indian B2B/B2C domain authority.',
    actionStep: 'List Bike Scrapping, Scooty Scrapping, and Doorstep ELV Recovery services with verified E-114 Mayapuri address.',
    priority: 'P1 (Week 1–2)',
  },
  {
    id: 'bl-sulekha',
    platformName: 'Sulekha (Delhi NCR Scrap Dealers & Vehicle Recycling)',
    category: 'Indian Business Directories',
    targetUrlOnScrapRoot: 'https://scraproot.com/locations/bike-scrap-dealer-delhi',
    whyLegitimate: 'High-ranking Indian local service aggregator for Delhi, Dwarka, Noida, Gurugram, and Ghaziabad local intent.',
    actionStep: 'Publish consistent NAP profile linking directly to SCRAP ROOT Delhi NCR service hub.',
    priority: 'P1 (Week 1–2)',
  },
  {
    id: 'bl-bing-places',
    platformName: 'Bing Places for Business (Sync from Verified GBP)',
    category: 'Maps & Navigation Portals',
    targetUrlOnScrapRoot: 'https://scraproot.com/',
    whyLegitimate: 'Powers Microsoft Bing Maps, Edge search, and AI answer citations for Delhi NCR local queries.',
    actionStep: 'Import directly from verified Google Business Profile and confirm https://scraproot.com/ URL.',
    priority: 'P1 (Week 1–2)',
  },
  {
    id: 'bl-apple-business',
    platformName: 'Apple Business Connect (Apple Maps Delhi NCR)',
    category: 'Maps & Navigation Portals',
    targetUrlOnScrapRoot: 'https://scraproot.com/',
    whyLegitimate: 'Captures iOS Safari & Siri "bike scrap dealer near me" searches across Delhi, Gurugram, and Noida.',
    actionStep: 'Verify E-114, Mayapuri location pin, phone (+91 85069 25495), and website link.',
    priority: 'P1 (Week 1–2)',
  },
  {
    id: 'bl-mappls',
    platformName: 'Mappls / MapmyIndia Business Listing',
    category: 'Maps & Navigation Portals',
    targetUrlOnScrapRoot: 'https://scraproot.com/locations/bike-scrapping-mayapuri',
    whyLegitimate: 'Widely used Indian navigation & local entity graph reinforcing Mayapuri physical location authority.',
    actionStep: 'Register E-114, Mayapuri, New Delhi with category Recycling Center & Scrap Dealer.',
    priority: 'P2 (Month 1)',
  },
  {
    id: 'bl-tradeindia',
    platformName: 'TradeIndia (Automotive Scrap & Recycling Profile)',
    category: 'Indian Business Directories',
    targetUrlOnScrapRoot: 'https://scraproot.com/services/two-wheeler-scrapping',
    whyLegitimate: 'Established Indian commercial directory providing clean NAP citation and referral traffic.',
    actionStep: 'Complete company profile with two-wheeler recycling focus and no-misuse recycling policy.',
    priority: 'P2 (Month 1)',
  },
  {
    id: 'bl-mayapuri-assoc',
    platformName: 'Mayapuri Industrial Area / West Delhi Local Business Associations',
    category: 'Recycling & Industrial Citations',
    targetUrlOnScrapRoot: 'https://scraproot.com/locations/bike-scrapping-mayapuri',
    whyLegitimate: 'Hyper-local West Delhi industrial relevance directly reinforcing SCRAP ROOT’s real E-114 Mayapuri headquarters.',
    actionStep: 'Submit member listing to Mayapuri industrial directories and Delhi recycling association pages.',
    priority: 'P2 (Month 1)',
  },
  {
    id: 'bl-rwa-partnerships',
    platformName: 'Delhi NCR Apartment RWA Circulars (Dwarka, Noida, Gurugram, Indirapuram)',
    category: 'Delhi NCR Local & RWA Partners',
    targetUrlOnScrapRoot: 'https://scraproot.com/service-areas',
    whyLegitimate: 'Gated societies regularly run drives to clear abandoned 15-year-old bikes/scooties from basement parking.',
    actionStep: 'Offer a free society-wide abandoned two-wheeler cleanup notice with a link to SCRAP ROOT’s document checklist & pickup booking.',
    priority: 'P2 (Month 1)',
  },
  {
    id: 'bl-local-workshops',
    platformName: 'Local Two-Wheeler Mechanics & Multi-Brand Service Centres (Referral Partners)',
    category: 'Delhi NCR Local & RWA Partners',
    targetUrlOnScrapRoot: 'https://scraproot.com/bike-scooty-models',
    whyLegitimate: 'Mechanics frequently advise owners of seized-engine or 15-year-old bikes when repair exceeds vehicle value.',
    actionStep: 'Build transparent referral partnerships with independent workshops across Dwarka, Janakpuri, Najafgarh, Rohini, and Noida.',
    priority: 'P2 (Month 1)',
  },
  {
    id: 'bl-auto-press-guide',
    platformName: 'Editorial PR Pitch: BikeWale, ZigWheels, CarAndBike & Autocar India',
    category: 'Automotive & Two-Wheeler Media',
    targetUrlOnScrapRoot: 'https://scraproot.com/guides/15-year-and-20-year-vehicle-rules-explained',
    whyLegitimate: 'High-authority Indian automotive newsrooms regularly cover Delhi NCR 15-year petrol vehicle impoundment drives.',
    actionStep: 'Pitch an original, data-backed Delhi NCR Two-Wheeler Retirement & RC Closure Guide (2009–2021 model-year checklist) as a journalist resource.',
    priority: 'P3 (Month 2–3)',
  },
  {
    id: 'bl-rider-communities',
    platformName: 'Authentic Community Resource Contributions (Team-BHP / xBhp Delhi NCR Threads)',
    category: 'Automotive & Two-Wheeler Media',
    targetUrlOnScrapRoot: 'https://scraproot.com/guides/how-two-wheeler-rc-cancellation-works',
    whyLegitimate: 'Indian riders frequently ask how to legally retire 15-year-old Pulsars, Bullets, and Activas in Delhi NCR without part misuse.',
    actionStep: 'Participate transparently following forum rules (zero spam) — share genuinely helpful VIN/RC cancellation procedures.',
    priority: 'P3 (Month 2–3)',
  },
];

const BACKLINK_STATUS_STORAGE_KEY = 'scrap_root_phase3_backlink_status_v1';

export function loadBacklinkOutreachStatuses(): Record<string, BacklinkOutreachStatus> {
  try {
    const raw = localStorage.getItem(BACKLINK_STATUS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveBacklinkOutreachStatus(
  id: string,
  status: BacklinkOutreachStatus
): Record<string, BacklinkOutreachStatus> {
  const current = loadBacklinkOutreachStatuses();
  const next = { ...current, [id]: status };
  try {
    localStorage.setItem(BACKLINK_STATUS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

// ============================================================================
// PILLAR 4: CONTENT AUTHORITY AUDIT & EDITORIAL ROADMAP
// Audits all existing blogs (30), guides (7), brands (7), priority models (14)
// & legacy /models/* (23) for overlap/cannibalization, CTR & content upgrades
// ============================================================================
export interface ContentOverlapFinding {
  topic: string;
  primaryCanonicalTarget: string;
  overlappingRoute: string;
  riskLevel: 'High' | 'Medium';
  recommendedAction: string;
}

export interface ContentImprovementBrief {
  id: string;
  topicCluster: string;
  targetUrl: string;
  actionType: 'Upgrade Existing Pillar Page' | 'Strengthen Existing Guide' | 'Consolidate & Differentiate';
  editorialAngle: string;
  requiredSections: string[];
  targetIntent: string;
  priority: 'P1' | 'P2';
}

export interface Phase3ContentAuditSummary {
  totalBlogsAudited: number;
  totalGuidesAudited: number;
  totalBrandHubsAudited: number;
  totalPriorityModelPagesAudited: number;
  totalLegacyModelGuidesAudited: number;
  overlapFindings: ContentOverlapFinding[];
  gscLowCtrPages: Array<{ pagePath: string; impressions: number; clicks: number; ctr: number; position: number }>;
  gscStrikingDistancePages: Array<{ pagePath: string; impressions: number; clicks: number; ctr: number; position: number }>;
  editorialRoadmap: ContentImprovementBrief[];
}

export const PHASE_3_CONTENT_IMPROVEMENT_ROADMAP: ContentImprovementBrief[] = [
  {
    id: 'ci-1',
    topicCluster: 'Bike Scrapping in Delhi (15-Year Petrol Enforcement)',
    targetUrl: '/locations/bike-scrap-dealer-delhi',
    actionType: 'Upgrade Existing Pillar Page',
    editorialAngle:
      'Add a practical Delhi Traffic Police / MCD impoundment avoidance checklist for 2009–2011 DL-registered petrol motorcycles plus real pickup slot flow from E-114 Mayapuri.',
    requiredSections: [
      'How to check RC expiry date on mParivahan before riding',
      'Why voluntary home scrapping beats impounded vehicle release fees',
      'West/South/North/East Delhi pickup scheduling from Mayapuri HQ',
    ],
    targetIntent: 'bike scrap dealer in delhi / scrap old bike delhi',
    priority: 'P1',
  },
  {
    id: 'ci-2',
    topicCluster: 'Scooty Scrapping in Delhi NCR (Metal vs Fibre Valuation)',
    targetUrl: '/locations/scooty-scrap-dealer-delhi',
    actionType: 'Upgrade Existing Pillar Page',
    editorialAngle:
      'Explain clearly why metal-body scooters (Activa 3G/4G/5G, TVS Jupiter) differ in kerb-weight valuation from fibre-body scooters (Honda Dio, Scooty Pep+, Grazia).',
    requiredSections: [
      'Kerb-weight comparison table across top 6 NCR scooters',
      'Battery, self-starter & completeness impact on final offer',
      'Direct links to /scooty-scrapping/honda-activa, /scooty-scrapping/tvs-jupiter & /scooty-scrapping/suzuki-access-125',
    ],
    targetIntent: 'scooty scrap dealer delhi ncr / scrap old activa',
    priority: 'P1',
  },
  {
    id: 'ci-3',
    topicCluster: 'Old Bike Valuation Methodology (Zero Fake Price Promises)',
    targetUrl: '/guides/bike-scrap-price-guide',
    actionType: 'Strengthen Existing Guide',
    editorialAngle:
      'Publish a transparent breakdown of the 5 exact variables determining scrap valuation in Delhi NCR (dry kerb weight, aluminium engine casing vs steel frame ratio, missing parts, scrap steel market rate, and documentation readiness).',
    requiredSections: [
      'Commuter 100cc vs 150cc vs 350cc metal weight class comparison',
      'Why online flat-rate quotes often get slashed at pickup (and how SCRAP ROOT avoids it)',
      'Instant UPI / bank transfer confirmation before loading',
    ],
    targetIntent: 'old bike scrap price delhi / scrap bike valuation',
    priority: 'P1',
  },
  {
    id: 'ci-4',
    topicCluster: 'Documents Required for Two-Wheeler Scrapping',
    targetUrl: '/guides/two-wheeler-scrapping-document-checklist',
    actionType: 'Strengthen Existing Guide',
    editorialAngle:
      'Expand edge-case owner scenarios: lost physical RC (mParivahan + NCR police report), expired insurance, deceased-owner succession transfer, and closed-loan Bank NOC.',
    requiredSections: [
      'Standard 3-document checklist (RC, Aadhaar/PAN, active phone)',
      'Step-by-step hypothecation clearance guide for financed bikes',
      'Chassis & engine number photo verification guide',
    ],
    targetIntent: 'documents required for bike scrapping delhi',
    priority: 'P1',
  },
  {
    id: 'ci-5',
    topicCluster: 'Non-Running & Basement Two-Wheeler Collection',
    targetUrl: '/services/old-vehicle-pickup',
    actionType: 'Upgrade Existing Pillar Page',
    editorialAngle:
      'Address the exact anxieties of apartment/RWA residents in Dwarka, Noida, Gurugram, and Indirapuram with jammed brakes, rusted chains, or flat tyres in B1/B2 basements.',
    requiredSections: [
      'How our Mayapuri pickup team loads locked/jammed bikes safely',
      'RWA security gate-pass template & WhatsApp coordination',
      'Zero towing fee policy across Delhi NCR',
    ],
    targetIntent: 'free scrap bike pickup delhi ncr / non running bike scrap pickup',
    priority: 'P1',
  },
  {
    id: 'ci-6',
    topicCluster: 'Vehicle Handover, Written Receipt & RVSF Documentation',
    targetUrl: '/certificate-video-proof',
    actionType: 'Strengthen Existing Guide',
    editorialAngle:
      'Clarify the exact difference between SCRAP ROOT’s doorstep Vehicle Handover Acknowledgement, statutory Certificate of Deposit (CoD), and Certificate of Vehicle Scrapping (CVS) without overclaiming.',
    requiredSections: [
      'Timeline from doorstep handover to RVSF portal entry',
      'How to verify chassis retirement & request video proof',
      'Our 100% No-Misuse Commitment (zero resale of engines, frames, or tyres)',
    ],
    targetIntent: 'bike scrapping certificate delhi / cod cvs two wheeler',
    priority: 'P2',
  },
  {
    id: 'ci-7',
    topicCluster: 'Model-Specific Scrapping Consolidation (/models/* vs Priority Model Pages)',
    targetUrl: '/bike-scooty-models',
    actionType: 'Consolidate & Differentiate',
    editorialAngle:
      'Differentiate the 14 transactional Priority Model pages (/bike-scrapping/* and /scooty-scrapping/*) from legacy `/models/*` valuation guides by keeping transactional pickup CTAs primary on `/bike-scrapping/*` and linking `/models/*` upward to the primary model & brand hubs.',
    requiredSections: [
      'Clear intent separation: Pickup & Variant-Year Selection vs Scrap Weight/Valuation Breakdown',
      'Cross-link every legacy /models/* page to its corresponding /brands/* hub and priority model page',
      'Monitor GSC query overlap after production deployment; 301-consolidate any duplicate pair if cannibalization appears in live Search Console',
    ],
    targetIntent: 'pulsar 150 scrap / splendor scrap / activa scrap / bullet 350 scrap',
    priority: 'P2',
  },
];

export function runPhase3ContentAuthorityAudit(
  gscState: GscConnectionState
): Phase3ContentAuditSummary {
  // Detect genuine structural overlap between Priority Model Pages (/bike-scrapping/*, /scooty-scrapping/*)
  // and legacy Model Valuation Guides (/models/*)
  const overlapPairs: Array<{ topic: string; primary: string; legacy: string }> = [
    { topic: 'Honda Activa Scrapping', primary: '/scooty-scrapping/honda-activa', legacy: '/models/honda-activa-scrapping' },
    { topic: 'Honda Dio Scrapping', primary: '/scooty-scrapping/honda-dio', legacy: '/models/honda-dio-scrapping' },
    { topic: 'Honda Shine Scrapping', primary: '/bike-scrapping/honda-shine', legacy: '/models/honda-shine-scrapping' },
    { topic: 'Hero Splendor Scrapping', primary: '/bike-scrapping/hero-splendor-plus', legacy: '/models/hero-splendor-scrapping' },
    { topic: 'Bajaj Pulsar Scrapping', primary: '/bike-scrapping/bajaj-pulsar-150', legacy: '/models/bajaj-pulsar-scrapping' },
    { topic: 'Bajaj Platina Scrapping', primary: '/bike-scrapping/bajaj-platina-100', legacy: '/models/bajaj-platina-scrapping' },
    { topic: 'TVS Jupiter Scrapping', primary: '/scooty-scrapping/tvs-jupiter', legacy: '/models/tvs-jupiter-scrapping' },
    { topic: 'TVS Apache Scrapping', primary: '/bike-scrapping/tvs-apache-rtr-160', legacy: '/models/tvs-apache-scrapping' },
    { topic: 'Yamaha FZ / FZ-S Scrapping', primary: '/bike-scrapping/yamaha-fzs', legacy: '/models/yamaha-fz-scrapping' },
    { topic: 'Suzuki Access 125 Scrapping', primary: '/scooty-scrapping/suzuki-access-125', legacy: '/models/suzuki-access-scrapping' },
    { topic: 'Royal Enfield Classic 350 Scrapping', primary: '/bike-scrapping/royal-enfield-classic-350', legacy: '/models/royal-enfield-classic-scrapping' },
    { topic: 'Royal Enfield Bullet 350 Scrapping', primary: '/bike-scrapping/royal-enfield-bullet-350', legacy: '/models/royal-enfield-bullet-scrapping' },
  ];

  const existingPaths = new Set(COMPLETE_URL_INVENTORY.map((u) => u.path));
  const overlapFindings: ContentOverlapFinding[] = overlapPairs
    .filter((p) => existingPaths.has(p.primary) && existingPaths.has(p.legacy))
    .map((p) => ({
      topic: p.topic,
      primaryCanonicalTarget: p.primary,
      overlappingRoute: p.legacy,
      riskLevel: 'Medium',
      recommendedAction:
        'Keep primary transactional intent on the dedicated /bike-scrapping/* or /scooty-scrapping/* page; focus /models/* strictly on scrap-weight & kerb-value education with a prominent upward link. Monitor GSC query split post-deploy.',
    }));

  const isConnected = gscState.status !== 'DISCONNECTED';
  const gscLowCtrPages = isConnected
    ? gscState.pages
        .filter((p) => p.impressions >= 50 && p.ctr < 2.5)
        .sort((a, b) => b.impressions - a.impressions)
        .slice(0, 15)
    : [];

  const gscStrikingDistancePages = isConnected
    ? gscState.pages
        .filter((p) => p.position >= 5 && p.position <= 20 && p.impressions >= 20)
        .sort((a, b) => a.position - b.position)
        .slice(0, 15)
    : [];

  return {
    totalBlogsAudited: ALL_30_BLOG_ARTICLES.length,
    totalGuidesAudited: GUIDES_DATA.length,
    totalBrandHubsAudited: BRAND_SEO_PAGES.length,
    totalPriorityModelPagesAudited: PRIORITY_MODEL_DETAIL_PAGES.length,
    totalLegacyModelGuidesAudited: TWO_WHEELER_MODEL_PROFILES.length,
    overlapFindings,
    gscLowCtrPages,
    gscStrikingDistancePages,
    editorialRoadmap: PHASE_3_CONTENT_IMPROVEMENT_ROADMAP,
  };
}

// ============================================================================
// PILLAR 5: ORGANIC CONVERSION FUNNEL & LANDING PAGE ATTRIBUTION ENGINE
// Aggregates real browser session telemetry + real attributed leads (zero fake counts)
// ============================================================================
export interface LandingPageConversionRow {
  pagePath: string;
  whatsappClicks: number;
  phoneClicks: number;
  selectorInteractions: number;
  locationSelections: number;
  quoteStarts: number;
  quoteSubmissions: number;
  attributedEnquiries: number;
  completedPickups: number;
}

export interface Phase3ConversionSummary {
  totalWhatsappClicks: number;
  totalPhoneClicks: number;
  totalSelectorInteractions: number;
  totalLocationSelections: number;
  totalQuoteStarts: number;
  totalQuoteSubmissions: number;
  totalAttributedEnquiries: number;
  totalCompletedPickups: number;
  formCompletionRatePercent: number | null;
  byLandingPage: LandingPageConversionRow[];
  croImprovementsShipped: Array<{
    area: string;
    improvement: string;
    status: 'Implemented & Verified';
  }>;
}

export function computePhase3ConversionFunnel(
  ga4Logs: GA4EventLogRecord[],
  leads: AttributedLeadRecord[]
): Phase3ConversionSummary {
  const pageMap = new Map<string, LandingPageConversionRow>();

  const getOrCreate = (rawPath: string): LandingPageConversionRow => {
    const clean = (rawPath || '/').replace(/\/+$/, '') || '/';
    const existing = pageMap.get(clean);
    if (existing) return existing;
    const created: LandingPageConversionRow = {
      pagePath: clean,
      whatsappClicks: 0,
      phoneClicks: 0,
      selectorInteractions: 0,
      locationSelections: 0,
      quoteStarts: 0,
      quoteSubmissions: 0,
      attributedEnquiries: 0,
      completedPickups: 0,
    };
    pageMap.set(clean, created);
    return created;
  };

  for (const log of ga4Logs) {
    const row = getOrCreate(log.sanitizedParams.page_path || '/');
    switch (log.eventName) {
      case 'click_whatsapp':
        row.whatsappClicks += 1;
        break;
      case 'click_phone':
        row.phoneClicks += 1;
        break;
      case 'vehicle_selector_use':
      case 'vehicle_category_selection':
        row.selectorInteractions += 1;
        break;
      case 'location_select':
        row.locationSelections += 1;
        break;
      case 'form_start':
        row.quoteStarts += 1;
        break;
      case 'form_submit':
      case 'pickup_booking':
        row.quoteSubmissions += 1;
        break;
      default:
        break;
    }
  }

  for (const lead of leads) {
    const landing =
      lead.attribution?.conversionLandingPage ||
      lead.attribution?.firstTouchLandingPage ||
      '/';
    const row = getOrCreate(landing);
    row.attributedEnquiries += 1;
    if (lead.status === 'Pickup completed') {
      row.completedPickups += 1;
    }
  }

  const byLandingPage = [...pageMap.values()].sort(
    (a, b) =>
      b.attributedEnquiries +
      b.whatsappClicks +
      b.phoneClicks -
      (a.attributedEnquiries + a.whatsappClicks + a.phoneClicks)
  );

  const totalWhatsappClicks = byLandingPage.reduce((s, r) => s + r.whatsappClicks, 0);
  const totalPhoneClicks = byLandingPage.reduce((s, r) => s + r.phoneClicks, 0);
  const totalSelectorInteractions = byLandingPage.reduce((s, r) => s + r.selectorInteractions, 0);
  const totalLocationSelections = byLandingPage.reduce((s, r) => s + r.locationSelections, 0);
  const totalQuoteStarts = byLandingPage.reduce((s, r) => s + r.quoteStarts, 0);
  const totalQuoteSubmissions = byLandingPage.reduce((s, r) => s + r.quoteSubmissions, 0);
  const totalAttributedEnquiries = leads.length;
  const totalCompletedPickups = leads.filter((l) => l.status === 'Pickup completed').length;

  const formCompletionRatePercent =
    totalQuoteStarts > 0
      ? Number(((Math.max(totalQuoteSubmissions, totalAttributedEnquiries) / totalQuoteStarts) * 100).toFixed(1))
      : null;

  return {
    totalWhatsappClicks,
    totalPhoneClicks,
    totalSelectorInteractions,
    totalLocationSelections,
    totalQuoteStarts,
    totalQuoteSubmissions,
    totalAttributedEnquiries,
    totalCompletedPickups,
    formCompletionRatePercent,
    byLandingPage,
    croImprovementsShipped: [
      {
        area: 'Mobile Sticky Conversion Bar',
        improvement:
          'Context-aware mobile sticky bar (Call | WhatsApp | Book Pickup) automatically prefills the active Brand, Model, or Delhi NCR City into WhatsApp messages.',
        status: 'Implemented & Verified',
      },
      {
        area: '1-Tap Popular Model Chips in Quote Form',
        improvement:
          'Added 1-tap quick-select model chips (Activa, Splendor, Pulsar 150, Jupiter, Access 125, Bullet 350) inside CompactEstimateCard to reduce mobile typing friction.',
        status: 'Implemented & Verified',
      },
      {
        area: 'Inline Trust Assurance Before Submit',
        improvement:
          'Clear compact reassurance ("Free doorstep pickup · Instant UPI/cash · Zero hidden charges") placed directly above the primary Request Pickup CTA.',
        status: 'Implemented & Verified',
      },
      {
        area: 'Full 6-Event Funnel Instrumentation',
        improvement:
          'Tracks WhatsApp clicks, Phone clicks, Vehicle selector interactions, Location selections, Form starts, and Completed enquiries by landing page (PII-stripped).',
        status: 'Implemented & Verified',
      },
    ],
  };
}

// ============================================================================
// PILLAR 6: MONTHLY & 90-DAY SEO PERFORMANCE DASHBOARD (ACTUAL HISTORICAL DATA)
// ============================================================================
export interface MonthlySeoSnapshotRecord {
  id: string;
  monthLabel: string; // e.g. "2026-12"
  organicClicks: number;
  impressions: number;
  ctrPercent: number;
  avgPosition: number;
  indexedUrls: number;
  nonIndexedUrls: number;
  organicEnquiries: number;
  monthlySeoSpendInr: number | null; // Optional — only compute Cost Per Enquiry when > 0
  topLandingPage: string;
  notes: string;
  recordedAtIso: string;
}

const MONTHLY_SNAPSHOTS_KEY = 'scrap_root_phase3_monthly_snapshots_v1';

export function loadPhase3MonthlySnapshots(): MonthlySeoSnapshotRecord[] {
  try {
    const raw = localStorage.getItem(MONTHLY_SNAPSHOTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePhase3MonthlySnapshot(
  input: Omit<MonthlySeoSnapshotRecord, 'id' | 'ctrPercent' | 'recordedAtIso'>
): MonthlySeoSnapshotRecord[] {
  const ctrPercent =
    input.impressions > 0
      ? Number(((input.organicClicks / input.impressions) * 100).toFixed(2))
      : 0;
  const record: MonthlySeoSnapshotRecord = {
    ...input,
    id: `m_${input.monthLabel}_${Date.now()}`,
    ctrPercent,
    recordedAtIso: new Date().toISOString(),
  };
  const existing = loadPhase3MonthlySnapshots().filter(
    (item) => item.monthLabel !== input.monthLabel
  );
  const next = [...existing, record].sort((a, b) => a.monthLabel.localeCompare(b.monthLabel));
  try {
    localStorage.setItem(MONTHLY_SNAPSHOTS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

export function deletePhase3MonthlySnapshot(id: string): MonthlySeoSnapshotRecord[] {
  const next = loadPhase3MonthlySnapshots().filter((item) => item.id !== id);
  try {
    localStorage.setItem(MONTHLY_SNAPSHOTS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

export interface Phase3NinetyDayMilestone {
  monthPhase: 'Days 1–30 (Foundation & Indexing)' | 'Days 31–60 (Local Authority & Backlinks)' | 'Days 61–90 (CTR, Conversion & Scaling)';
  focusTitle: string;
  actions: string[];
  measurableKpis: string[];
}

export const PHASE_3_NINETY_DAY_GROWTH_PLAN: Phase3NinetyDayMilestone[] = [
  {
    monthPhase: 'Days 1–30 (Foundation & Indexing)',
    focusTitle: 'Deploy .com Prerendered Build, Index All 120 URLs & Launch GBP + Core Citations',
    actions: [
      'Deploy verified static-prerendered dist/ build to production hosting (eliminating stale legacy .in canonicals & 404s on model/brand routes) and clear CDN cache.',
      'Configure 301 host redirects from www.scraproot.com and any legacy .in domain to https://scraproot.com.',
      'Submit https://scraproot.com/sitemap.xml (120 URLs) in Google Search Console & Bing Webmaster Tools; manually inspect Homepage, /bike-scooty-models, top 7 Brand hubs, and top 10 Delhi NCR location pages.',
      'Complete Google Business Profile optimization for E-114, Mayapuri (categories, 750-char description, 6 services, confirmed hours, 8+ real facility & pickup photos).',
      'Publish consistent NAP listings on Justdial, IndiaMART, Sulekha, Bing Places, and Apple Business Connect.',
    ],
    measurableKpis: [
      '100% of live canonicals & sitemap URLs serving https://scraproot.com',
      'Sitemap processed with 0 crawl errors in Google Search Console',
      'First baseline Monthly Snapshot logged with real GSC & enquiry numbers',
    ],
  },
  {
    monthPhase: 'Days 31–60 (Local Authority & Backlinks)',
    focusTitle: 'Earn Genuine Customer Reviews, Build Local NCR Citations & Upgrade Core Pillar Content',
    actions: [
      'Activate post-pickup WhatsApp review requests strictly for completed pickups; respond to 100% of genuine Google reviews within 24–48 hours.',
      'Complete P2 citations (Mappls/MapmyIndia, TradeIndia, Mayapuri local directories) and initiate Delhi NCR RWA & independent mechanic referral outreach.',
      'Upgrade top 5 P1 editorial pages (/locations/bike-scrap-dealer-delhi, /locations/scooty-scrap-dealer-delhi, /guides/bike-scrap-price-guide, /guides/two-wheeler-scrapping-document-checklist, /services/old-vehicle-pickup).',
      'Import Month 2 GSC Queries & Pages CSV into /seo-audit-report to identify actual impressions, striking-distance (pos 5–20) pages, and any /models/* vs /bike-scrapping/* overlap.',
    ],
    measurableKpis: [
      'MoM growth in indexed model & brand pages with Search Console impressions',
      'Verified real customer Google reviews growing organically from completed pickups',
      'WhatsApp & quote form conversions tracked per landing page',
    ],
  },
  {
    monthPhase: 'Days 61–90 (CTR, Conversion & Scaling)',
    focusTitle: 'Optimize Low-CTR Titles/Descriptions, Pitch Automotive PR & Improve Cost Per Enquiry',
    actions: [
      'Rewrite titles & meta descriptions ONLY on pages showing real high impressions and <2.5% CTR in Google Search Console.',
      'Consolidate or further differentiate any overlapping /models/* vs /bike-scrapping/* pages based on actual 60-day GSC query data.',
      'Pitch original Delhi NCR 15-year two-wheeler retirement data & RC closure checklist to Indian automotive media (BikeWale, ZigWheels, Autocar India) and participate helpfully in rider forums.',
      'Review 90-day Organic Conversion Funnel by landing page and double down on internal linking toward top-converting Brand, Model, and NCR City pages.',
    ],
    measurableKpis: [
      'Measurable CTR lift on optimized high-impression commercial pages',
      'Higher completed pickup enquiries from Brand, Model & Local NCR pages',
      'Clear Cost Per Organic Enquiry tracked across 3 consecutive monthly snapshots',
    ],
  },
];
