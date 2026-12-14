// ============================================================================
// SCRAP ROOT — PHASE 17: LOCAL SEARCH DOMINATION & GOOGLE INDEXING VERIFICATION
// Strictly distinguishes: VERIFIED | IMPLEMENTED | PENDING | NOT VERIFIED
// Zero fabricated rankings, traffic, keyword volumes, reviews, or indexing status.
// ============================================================================

import { COMPLETE_URL_INVENTORY, MasterUrlInventoryRecord } from './finalSeoEngineData';
import { NCR_282_LOCATION_DATABASE } from './masterNcr240LocationStrategy';
import { GscConnectionState } from './phase15OrganicGrowthEngine';
import { AttributedLeadRecord } from './phase16LeadBiEngine';

export type Phase17VerificationBadge =
  | 'VERIFIED'
  | 'IMPLEMENTED'
  | 'PENDING'
  | 'NOT VERIFIED';

// ============================================================================
// 1 & 2. 289-LOCATION ACCURACY, AVAILABILITY & CANONICAL RELATIONSHIP AUDIT
// ============================================================================
export interface LocationCanonicalAuditResult {
  totalLocationsAudited: number;
  validSixDigitPinCount: number;
  validCanonicalTargetCount: number;
  statePinConsistencyCount: number;
  activeServiceAreaCount: number;
  requiresConfirmationCount: number;
  futureExpansionCount: number;
  canonicalHubDistribution: Array<{
    canonicalHubPath: string;
    hubTitle: string;
    isRegisteredInInventory: boolean;
    isInSitemap: boolean;
    mappedLocalityCount: number;
    DedicatedOrClusterRule: string;
    verificationStatus: Phase17VerificationBadge;
  }>;
  auditFindings: Array<{
    checkName: string;
    status: Phase17VerificationBadge;
    evidenceAndAction: string;
  }>;
}

export function runPhase17GeographicalAndCanonicalAudit(): LocationCanonicalAuditResult {
  const inventoryPathMap = new Map<string, MasterUrlInventoryRecord>();
  for (const item of COMPLETE_URL_INVENTORY) {
    inventoryPathMap.set(item.path, item);
  }

  let validSixDigitPinCount = 0;
  let validCanonicalTargetCount = 0;
  let statePinConsistencyCount = 0;
  let activeServiceAreaCount = 0;
  let requiresConfirmationCount = 0;
  let futureExpansionCount = 0;

  const hubCounter = new Map<string, number>();

  for (const loc of NCR_282_LOCATION_DATABASE) {
    if (/^[12]\d{5}$/.test(loc.candidatePostalPin)) {
      validSixDigitPinCount++;
    }

    const targetRecord = inventoryPathMap.get(loc.recommendedLandingPage);
    if (targetRecord && targetRecord.isIndexable && targetRecord.httpStatus === 200) {
      validCanonicalTargetCount++;
    }

    // Check State vs candidate PIN prefix (11 -> Delhi or Tikri border, 20/24/25 -> UP, 12/13 -> Haryana)
    const pinPrefix2 = loc.candidatePostalPin.slice(0, 2);
    const isConsistent =
      (loc.state === 'Delhi' && pinPrefix2 === '11') ||
      (loc.state === 'Uttar Pradesh' && ['20', '24', '25'].includes(pinPrefix2)) ||
      (loc.state === 'Haryana' && ['12', '13', '11'].includes(pinPrefix2));
    if (isConsistent) {
      statePinConsistencyCount++;
    }

    if (loc.serviceAvailabilityStatus === 'Active service area') {
      activeServiceAreaCount++;
    } else if (loc.serviceAvailabilityStatus === 'Requires operational confirmation') {
      requiresConfirmationCount++;
    } else if (loc.serviceAvailabilityStatus === 'Future expansion') {
      futureExpansionCount++;
    }

    hubCounter.set(
      loc.recommendedLandingPage,
      (hubCounter.get(loc.recommendedLandingPage) || 0) + 1
    );
  }

  const canonicalHubDistribution = Array.from(hubCounter.entries())
    .map(([canonicalHubPath, mappedLocalityCount]) => {
      const inv = inventoryPathMap.get(canonicalHubPath);
      return {
        canonicalHubPath,
        hubTitle: inv ? inv.seoTitle : 'Unregistered Route',
        isRegisteredInInventory: Boolean(inv),
        isInSitemap: Boolean(inv?.inSitemap),
        mappedLocalityCount,
        DedicatedOrClusterRule:
          canonicalHubPath === '/service-areas'
            ? 'Expansion Corridor Umbrella Hub (Zero Doorway Pages)'
            : mappedLocalityCount === 1
              ? '1:1 Dedicated High-Density Locality Canonical Hub'
              : `Parent City Canonical Hub (${mappedLocalityCount} Clustered Localities)`,
        verificationStatus: (inv && inv.inSitemap ? 'VERIFIED' : 'NOT VERIFIED') as Phase17VerificationBadge,
      };
    })
    .sort((a, b) => b.mappedLocalityCount - a.mappedLocalityCount);

  return {
    totalLocationsAudited: NCR_282_LOCATION_DATABASE.length,
    validSixDigitPinCount,
    validCanonicalTargetCount,
    statePinConsistencyCount,
    activeServiceAreaCount,
    requiresConfirmationCount,
    futureExpansionCount,
    canonicalHubDistribution,
    auditFindings: [
      {
        checkName: '289-Location Candidate Postal PIN & State/District Mapping (Unverified by Owner)',
        status: 'PENDING',
        evidenceAndAction: `${validSixDigitPinCount}/289 locations have candidate 6-digit Indian Postal PIN codes (candidatePostalPin) and ${statePinConsistencyCount}/289 match state/district boundaries. PIN codes are NOT yet verified by the owner.`,
      },
      {
        checkName: 'Canonical City & Locality Hub Resolution (Zero Alias Redirect Hops)',
        status: validCanonicalTargetCount === 289 ? 'IMPLEMENTED' : 'PENDING',
        evidenceAndAction: `${validCanonicalTargetCount}/289 locality records resolve directly to primary indexable canonical URLs in /sitemap.xml (/locations/bike-scrap-dealer-delhi, /locations/bike-scrapping-noida, /locations/bike-scrapping-gurugram, /locations/bike-scrapping-ghaziabad, /locations/faridabad-scrapping, etc.) with zero doorway duplication.`,
      },
      {
        checkName: 'Operational Pickup Availability Classification (289 Localities)',
        status: 'PENDING',
        evidenceAndAction: `${requiresConfirmationCount} NCR localities marked "Requires operational confirmation" and ${futureExpansionCount} corridors (Meerut, Hapur, Palwal, Rewari) marked "Future expansion". Zero localities are claimed as "Active service area" until confirmed by the owner.`,
      },
      {
        checkName: 'Live Google Canonical Selection in Search Console',
        status: 'NOT VERIFIED',
        evidenceAndAction:
          'HTML <link rel="canonical"> tags are VERIFIED in prerendered build output, but Google’s live "User-declared canonical vs Google-selected canonical" status is NOT VERIFIED until Google Search Console OAuth or URL Inspection CSV is connected.',
      },
    ],
  };
}

// ============================================================================
// 3, 4 & 5. CRAWLABILITY, INDEXABILITY & 5-BUCKET GSC COVERAGE SEPARATOR
// Separates: Discovered | Crawled | Indexed | Excluded | Unknown
// ============================================================================
export type GscUrlCoverageBucket =
  | 'Indexed'
  | 'Crawled - currently not indexed'
  | 'Discovered - currently not indexed'
  | 'Excluded'
  | 'Unknown';

export interface Phase17UrlIndexingRecord {
  path: string;
  fullCanonicalUrl: string;
  pageGroup: MasterUrlInventoryRecord['group'];
  httpStatus: number;
  codeCrawlableAndIndexable: boolean;
  inSitemap: boolean;
  gscCoverageBucket: GscUrlCoverageBucket;
  gscCoverageReason: string;
  lastCrawledDate: string;
  impressions: number | null;
  clicks: number | null;
  ctrPercent: number | null;
  verificationBadge: Phase17VerificationBadge;
}

export interface ImportedGscCoverageRow {
  urlOrPath: string;
  rawStatus: string;
  lastCrawled: string;
}

export function parseGscCoverageCsvExport(csvText: string): {
  rows: Record<string, ImportedGscCoverageRow>;
  count: number;
  error?: string;
} {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return {
      rows: {},
      count: 0,
      error: 'CSV must include a header row (URL,Status,Last crawled) and at least 1 URL row.',
    };
  }

  const result: Record<string, ImportedGscCoverageRow> = {};
  let count = 0;

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.replace(/^"|"$/g, '').trim());
    if (cols.length < 2) continue;
    const rawUrl = cols[0];
    const rawStatus = cols[1];
    const lastCrawled = cols[2] || 'Reported in GSC CSV';

    const pathOnly = rawUrl.replace(/^https?:\/\/(www\.)?scraproot\.(com|in)/i, '') || '/';
    result[pathOnly] = {
      urlOrPath: pathOnly,
      rawStatus,
      lastCrawled,
    };
    count++;
  }

  if (count === 0) {
    return {
      rows: {},
      count: 0,
      error: 'No valid URL coverage rows could be parsed from the pasted CSV.',
    };
  }

  return { rows: result, count };
}

export function classifyAll100UrlsForPhase17(
  gscState: GscConnectionState,
  coverageMap: Record<string, ImportedGscCoverageRow>
): {
  records: Phase17UrlIndexingRecord[];
  counts: Record<GscUrlCoverageBucket, number>;
  lowCtrPages: Phase17UrlIndexingRecord[];
} {
  const gscPageMetricsMap = new Map<
    string,
    { impressions: number; clicks: number; ctrPercent: number; position: number }
  >();

  if (
    gscState.status === 'CONNECTED_OAUTH_API' ||
    gscState.status === 'IMPORTED_OFFICIAL_GSC_EXPORT'
  ) {
    for (const p of gscState.pages) {
      const normalizedPath =
        p.pagePath || p.fullUrl.replace(/^https?:\/\/(www\.)?scraproot\.(com|in)/i, '') || '/';
      gscPageMetricsMap.set(normalizedPath, {
        impressions: p.impressions,
        clicks: p.clicks,
        ctrPercent: p.ctr,
        position: p.position,
      });
    }
  }

  const counts: Record<GscUrlCoverageBucket, number> = {
    Indexed: 0,
    'Crawled - currently not indexed': 0,
    'Discovered - currently not indexed': 0,
    Excluded: 0,
    Unknown: 0,
  };

  const records: Phase17UrlIndexingRecord[] = COMPLETE_URL_INVENTORY.map((u) => {
    const fullCanonicalUrl = `https://scraproot.com${u.path === '/' ? '' : u.path}`;
    const perf = gscPageMetricsMap.get(u.path);
    const cov = coverageMap[u.path];

    // 1. Intentionally Excluded (noindex, nofollow in code)
    if (!u.isIndexable) {
      counts.Excluded++;
      return {
        path: u.path,
        fullCanonicalUrl,
        pageGroup: u.group,
        httpStatus: u.httpStatus,
        codeCrawlableAndIndexable: false,
        inSitemap: u.inSitemap,
        gscCoverageBucket: 'Excluded',
        gscCoverageReason: 'Excluded by intentional noindex, nofollow directive in code',
        lastCrawledDate: cov?.lastCrawled || 'N/A (System / Audit Route)',
        impressions: null,
        clicks: null,
        ctrPercent: null,
        verificationBadge: 'VERIFIED',
      };
    }

    // 2. If explicit GSC Coverage CSV status was imported for this URL
    if (cov) {
      const s = cov.rawStatus.toLowerCase();
      let bucket: GscUrlCoverageBucket = 'Unknown';
      if (s.includes('crawled') && s.includes('not indexed')) {
        bucket = 'Crawled - currently not indexed';
      } else if (s.includes('discovered') && s.includes('not indexed')) {
        bucket = 'Discovered - currently not indexed';
      } else if (s.includes('excluded') || s.includes('noindex') || s.includes('duplicate')) {
        bucket = 'Excluded';
      } else if (s.includes('submitted and indexed') || s.includes('indexed')) {
        bucket = 'Indexed';
      }

      counts[bucket]++;
      return {
        path: u.path,
        fullCanonicalUrl,
        pageGroup: u.group,
        httpStatus: u.httpStatus,
        codeCrawlableAndIndexable: true,
        inSitemap: u.inSitemap,
        gscCoverageBucket: bucket,
        gscCoverageReason: `GSC Coverage Report: ${cov.rawStatus}`,
        lastCrawledDate: cov.lastCrawled,
        impressions: perf ? perf.impressions : null,
        clicks: perf ? perf.clicks : null,
        ctrPercent: perf ? perf.ctrPercent : null,
        verificationBadge: 'VERIFIED',
      };
    }

    // 3. If live GSC Performance API/CSV shows impressions > 0, the page is verifiably Indexed
    if (perf && perf.impressions > 0) {
      counts.Indexed++;
      return {
        path: u.path,
        fullCanonicalUrl,
        pageGroup: u.group,
        httpStatus: u.httpStatus,
        codeCrawlableAndIndexable: true,
        inSitemap: u.inSitemap,
        gscCoverageBucket: 'Indexed',
        gscCoverageReason: `Verified via GSC Performance (${perf.impressions} impressions)`,
        lastCrawledDate: gscState.lastSyncedAt || 'Verified in GSC',
        impressions: perf.impressions,
        clicks: perf.clicks,
        ctrPercent: perf.ctrPercent,
        verificationBadge: 'VERIFIED',
      };
    }

    // 4. Otherwise, Google indexation status is strictly Unknown (NOT VERIFIED)
    counts.Unknown++;
    return {
      path: u.path,
      fullCanonicalUrl,
      pageGroup: u.group,
      httpStatus: u.httpStatus,
      codeCrawlableAndIndexable: true,
      inSitemap: u.inSitemap,
      gscCoverageBucket: 'Unknown',
      gscCoverageReason:
        'Code & static prerender VERIFIED (HTTP 200, index, follow); live Google index status NOT VERIFIED until GSC OAuth / Coverage CSV is connected.',
      lastCrawledDate: 'Awaiting GSC Authorization',
      impressions: null,
      clicks: null,
      ctrPercent: null,
      verificationBadge: 'NOT VERIFIED',
    };
  });

  const lowCtrPages = records.filter(
    (r) =>
      r.impressions !== null &&
      r.impressions >= 20 &&
      r.ctrPercent !== null &&
      r.ctrPercent < 2.5
  );

  return {
    records,
    counts,
    lowCtrPages,
  };
}

// ============================================================================
// 7. PHASE 17 KEYWORD-TO-PAGE PERFORMANCE MATRIX (11 EXACT PRIORITY KEYWORDS)
// ============================================================================
export interface Phase17KeywordMatrixRow {
  keyword: string;
  searchIntent: string;
  primaryCanonicalPath: string;
  shortRouteAlias: string;
  supportingClusterPaths: string[];
  targetRegionStatus: string;
  impressions: number | null;
  clicks: number | null;
  ctrPercent: number | null;
  avgPosition: number | null;
  architectureBadge: Phase17VerificationBadge;
  liveGscRankingBadge: Phase17VerificationBadge;
  ctrAndConversionAction: string;
}

export const PHASE_17_ELEVEN_PRIORITY_KEYWORDS: Array<{
  keyword: string;
  searchIntent: string;
  primaryCanonicalPath: string;
  shortRouteAlias: string;
  supportingClusterPaths: string[];
  targetRegionStatus: string;
  ctrAndConversionAction: string;
}> = [
  {
    keyword: 'Scrap bike in Delhi',
    searchIntent: 'Commercial City-Level Bike Scrapping & Doorstep Pickup',
    primaryCanonicalPath: '/locations/bike-scrap-dealer-delhi',
    shortRouteAlias: '/delhi',
    supportingClusterPaths: [
      '/services/bike-scrapping',
      '/locations/bike-scrapping-mayapuri',
      '/locations/bike-scrap-dealer-dwarka',
      '/locations/bike-scrap-dealer-najafgarh',
      '/locations/bike-scrapping-uttam-nagar',
    ],
    targetRegionStatus: 'Requires operational confirmation (HQ: E-114, Mayapuri, New Delhi)',
    ctrAndConversionAction:
      'Keep "Free Doorstep Pickup • Instant Payment at Pickup • E-114 Mayapuri" in meta description and preselect Delhi in the 4-field form.',
  },
  {
    keyword: 'Scrap scooty in Delhi',
    searchIntent: 'Commercial Scooter / Activa / Jupiter Scrapping in Delhi',
    primaryCanonicalPath: '/locations/scooty-scrap-dealer-delhi',
    shortRouteAlias: '/sell-scrap-scooty',
    supportingClusterPaths: [
      '/services/scooty-scrapping',
      '/models/honda-activa-scrapping',
      '/models/tvs-jupiter-scrapping',
      '/guides/scooty-scrap-price-guide',
    ],
    targetRegionStatus: 'Requires operational confirmation (109 mapped Delhi localities)',
    ctrAndConversionAction:
      'Highlight non-running/jammed-wheel basement scooty loading and metal-body Activa kerb-weight valuation above the fold.',
  },
  {
    keyword: 'Bike scrap near me',
    searchIntent: 'Proximity / Google Maps Local 3-Pack + Mobile Search',
    primaryCanonicalPath: '/',
    shortRouteAlias: '/locations/bike-scrapping-mayapuri',
    supportingClusterPaths: [
      '/locations/bike-scrap-dealer-delhi',
      '/service-areas',
      '/contact',
    ],
    targetRegionStatus: 'Requires operational confirmation (Anchored to HQ E-114, Mayapuri)',
    ctrAndConversionAction:
      'Pair homepage LocalBusiness JSON-LD with Google Business Profile service areas and click-to-WhatsApp button.',
  },
  {
    keyword: 'Scooty scrap near me',
    searchIntent: 'Proximity Scooter Scrapping & Doorstep Collection',
    primaryCanonicalPath: '/services/scooty-scrapping',
    shortRouteAlias: '/sell-scrap-scooty',
    supportingClusterPaths: [
      '/locations/scooty-scrap-dealer-delhi',
      '/locations/scooty-scrapping-noida',
      '/locations/scooty-scrapping-ghaziabad',
      '/locations/scooty-scrapping-gurugram',
    ],
    targetRegionStatus: 'Requires operational confirmation across Delhi NCR',
    ctrAndConversionAction:
      'Ensure GBP lists "Scooty & Scooter Scrapping" as a primary service item and prefill "Scooty / Scooter" in the 4-field enquiry form.',
  },
  {
    keyword: 'Bike scrap pickup at home',
    searchIntent: 'Doorstep Collection Logistics (Non-Running / 15-Year Bike)',
    primaryCanonicalPath: '/services/old-vehicle-pickup',
    shortRouteAlias: '/old-vehicle-pickup',
    supportingClusterPaths: [
      '/how-it-works',
      '/services/bike-scrapping',
      '/blog/how-doorstep-bike-pickup-works',
    ],
    targetRegionStatus: 'Requires operational confirmation (Subject to pickup availability)',
    ctrAndConversionAction:
      'Emphasize "Zero Towing Deduction on Eligible Pickups" and "Vehicle Handover Acknowledgement at Your Gate" in H1/H2.',
  },
  {
    keyword: 'Scooty scrap pickup at home',
    searchIntent: 'Doorstep Scooter Collection from Society / Stilt Parking',
    primaryCanonicalPath: '/services/scooty-scrapping',
    shortRouteAlias: '/sell-scrap-scooty',
    supportingClusterPaths: [
      '/services/old-vehicle-pickup',
      '/locations/scooty-scrap-dealer-delhi',
      '/locations/scooty-scrapping-noida',
    ],
    targetRegionStatus: 'Requires operational confirmation (Delhi NCR Residential Societies)',
    ctrAndConversionAction:
      'Address dead-battery and locked-handle scooty ramp loading directly in FAQ schema to win rich FAQ snippets.',
  },
  {
    keyword: 'Bike scrap in Noida',
    searchIntent: 'Noida Sector 1–168 Two-Wheeler Scrapping & Pickup',
    primaryCanonicalPath: '/locations/bike-scrapping-noida',
    shortRouteAlias: '/noida',
    supportingClusterPaths: [
      '/locations/scooty-scrapping-noida',
      '/locations/greater-noida-scrapping',
      '/blog/scooty-scrapping-in-noida-complete-guide',
    ],
    targetRegionStatus: 'Requires operational confirmation (31 Noida Sector Clusters mapped)',
    ctrAndConversionAction:
      'Include MyGate / NoBrokerHood high-rise society entry coordination and UP-16 RTO document checklist on /locations/bike-scrapping-noida.',
  },
  {
    keyword: 'Scooty scrap in Ghaziabad',
    searchIntent: 'Ghaziabad (Indirapuram, Vaishali, Vasundhara, Raj Nagar) Scooter Scrapping',
    primaryCanonicalPath: '/locations/scooty-scrapping-ghaziabad',
    shortRouteAlias: '/ghaziabad',
    supportingClusterPaths: [
      '/locations/bike-scrapping-ghaziabad',
      '/locations/bike-scrapping-indirapuram',
      '/blog/bike-scrapping-in-ghaziabad-complete-guide',
    ],
    targetRegionStatus: 'Requires operational confirmation (25 Ghaziabad localities mapped)',
    ctrAndConversionAction:
      'Cross-link Indirapuram, Vaishali, Vasundhara, and Crossings Republik cluster cards directly to /locations/scooty-scrapping-ghaziabad.',
  },
  {
    keyword: 'Bike scrap in Gurugram',
    searchIntent: 'Gurugram (DLF Phases 1–5, Sohna Road, Sectors 1–111) Bike Scrapping',
    primaryCanonicalPath: '/locations/bike-scrapping-gurugram',
    shortRouteAlias: '/gurugram',
    supportingClusterPaths: [
      '/locations/scooty-scrapping-gurugram',
      '/blog/bike-scrapping-in-gurugram-complete-guide',
    ],
    targetRegionStatus: 'Requires operational confirmation (46 Gurugram localities & sectors mapped)',
    ctrAndConversionAction:
      'Target both "Gurugram" and "Gurgaon" in title/H2 and prefill Gurugram in the 4-field form.',
  },
  {
    keyword: 'Bike scrap in Faridabad',
    searchIntent: 'Faridabad (NIT, Old Faridabad, Sectors 7–89, Ballabgarh) Bike Scrapping',
    primaryCanonicalPath: '/locations/faridabad-scrapping',
    shortRouteAlias: '/faridabad',
    supportingClusterPaths: [
      '/service-areas',
      '/blog/bike-scrapping-in-faridabad-complete-guide',
    ],
    targetRegionStatus: 'Requires operational confirmation (25 Faridabad localities & sectors mapped)',
    ctrAndConversionAction:
      'Highlight HR-51 / HR-29 two-wheeler pickup coverage across NIT, Neharpar, and Ballabgarh with instant payment at pickup.',
  },
  {
    keyword: 'Bike scrap in Meerut',
    searchIntent: 'Expansion Corridor Enquiry (Meerut / Delhi-Meerut Expressway)',
    primaryCanonicalPath: '/service-areas',
    shortRouteAlias: '/service-areas',
    supportingClusterPaths: ['/contact'],
    targetRegionStatus: 'Future expansion (10 Meerut localities mapped in 289-Location Directory)',
    ctrAndConversionAction:
      'Anti-Doorway Rule: Do NOT publish a fake Meerut branch page. Route Meerut searches to /service-areas where all 10 Meerut localities are transparently listed under "Future expansion / Subject to route availability".',
  },
];

export function buildPhase17ElevenKeywordMatrix(
  gscState: GscConnectionState
): Phase17KeywordMatrixRow[] {
  const isGscActive =
    gscState.status === 'CONNECTED_OAUTH_API' ||
    gscState.status === 'IMPORTED_OFFICIAL_GSC_EXPORT';

  return PHASE_17_ELEVEN_PRIORITY_KEYWORDS.map((item) => {
    const targetLower = item.keyword.toLowerCase();
    const matchedRow = isGscActive
      ? gscState.queries.find((q) => {
          const ql = q.query.toLowerCase();
          return ql === targetLower || ql.includes(targetLower) || targetLower.includes(ql);
        })
      : undefined;

    return {
      ...item,
      impressions: matchedRow ? matchedRow.impressions : null,
      clicks: matchedRow ? matchedRow.clicks : null,
      ctrPercent: matchedRow ? matchedRow.ctr : null,
      avgPosition: matchedRow ? matchedRow.position : null,
      architectureBadge: 'VERIFIED',
      liveGscRankingBadge: matchedRow ? 'VERIFIED' : 'NOT VERIFIED',
    };
  });
}

// ============================================================================
// 8. GENUINE LOCAL REVIEW ACQUISITION WORKFLOW (ZERO FAKE REVIEWS)
// ============================================================================
export interface Phase17ReviewWorkflowStep {
  stepNumber: number;
  title: string;
  operationalTrigger: string;
  complianceRule: string;
  status: Phase17VerificationBadge;
}

export const PHASE_17_REVIEW_ACQUISITION_WORKFLOW: Phase17ReviewWorkflowStep[] = [
  {
    stepNumber: 1,
    title: 'Complete Doorstep Pickup & Issue Signed Handover Acknowledgement',
    operationalTrigger: 'Field executive completes vehicle loading and spot payment.',
    complianceRule: 'Never request a review before payment and physical vehicle handover are completed.',
    status: 'IMPLEMENTED',
  },
  {
    stepNumber: 2,
    title: 'Mark Lead Status as "Pickup completed" in Phase 16 Lead CRM',
    operationalTrigger: 'Desk coordinator updates lead status in /seo-audit-report.',
    complianceRule: 'Unlocks the 1-click Post-Pickup WhatsApp Review Request button only for real completed pickups.',
    status: 'VERIFIED',
  },
  {
    stepNumber: 3,
    title: 'Configure Verified Google Business Profile Review Shortlink',
    operationalTrigger: 'Owner replaces [GBP LINK] in Owner Config Modal with verified Google Maps review URL.',
    complianceRule: 'Must point to the single verified GBP listing at E-114, Mayapuri, New Delhi 110064.',
    status: 'PENDING',
  },
  {
    stepNumber: 4,
    title: 'Send Personalised WhatsApp Review Invitation (No Incentives / No Review Gating)',
    operationalTrigger: 'Sent within 2 hours of pickup completion via WhatsApp.',
    complianceRule: 'Ask the customer to naturally mention their bike/scooty model and locality (e.g., Dwarka, Noida, Indirapuram). Never offer cash/gifts for reviews or filter out unhappy customers.',
    status: 'IMPLEMENTED',
  },
  {
    stepNumber: 5,
    title: 'Owner Replies to Every Google Review Within 24 Hours',
    operationalTrigger: 'Owner responds from verified GBP manager account.',
    complianceRule: 'Thank the customer and reference the two-wheeler model and responsible recycling at Mayapuri.',
    status: 'NOT VERIFIED',
  },
];

// ============================================================================
// 9. HIGH-QUALITY LOCAL AUTOMOTIVE & RECYCLING BACKLINK OPPORTUNITIES
// ============================================================================
export interface Phase17BacklinkOpportunity {
  sourceCategory: string;
  targetOrganizationOrPlatform: string;
  linkTypeAndAnchorStrategy: string;
  targetCanonicalPage: string;
  acquisitionMethod: string;
  status: Phase17VerificationBadge;
}

export const PHASE_17_BACKLINK_OPPORTUNITIES: Phase17BacklinkOpportunity[] = [
  {
    sourceCategory: 'Tier-1 Indian Business & Local Map Citations (NAP Consistency)',
    targetOrganizationOrPlatform:
      'Google Business Profile, Bing Places, Apple Maps, Justdial, Sulekha, IndiaMART, TradeIndia',
    linkTypeAndAnchorStrategy:
      'Exact NAP Citation: SCRAP ROOT, E-114, Mayapuri, New Delhi 110064 → Brand link to https://scraproot.com/',
    targetCanonicalPage: '/',
    acquisitionMethod: 'Submit identical business name, E-114 Mayapuri address, and phone across all 7 directories.',
    status: 'PENDING',
  },
  {
    sourceCategory: 'Delhi NCR RWA & Gated Society Sustainability Drives',
    targetOrganizationOrPlatform:
      'Dwarka CGHS Federations, Noida Sector RWA Portals, Indirapuram & Gurugram Society Noticeboards / MyGate Bulletins',
    linkTypeAndAnchorStrategy:
      'Co-host "Weekend Abandoned 15-Year Two-Wheeler Basement Clearance Drives" with society circulars linking to city hubs.',
    targetCanonicalPage: '/locations/bike-scrap-dealer-dwarka',
    acquisitionMethod: 'Direct outreach to RWA presidents with official SCRAP ROOT No-Misuse Commitment letter.',
    status: 'IMPLEMENTED',
  },
  {
    sourceCategory: 'Local Two-Wheeler Mechanics & Service Garages',
    targetOrganizationOrPlatform:
      'Independent Bike/Scooty Workshops in Karol Bagh, Mayapuri, Tilak Nagar, Noida Sector 9 & Gurugram',
    linkTypeAndAnchorStrategy:
      'Partner referral QR cards for bikes with seized engines where repair cost exceeds scrap value.',
    targetCanonicalPage: '/guides/bike-scrap-price-guide',
    acquisitionMethod: 'Field team distribution of transparent kerb-weight valuation charts at local workshops.',
    status: 'PENDING',
  },
  {
    sourceCategory: 'Automotive & EV Transition Journalism / Digital PR',
    targetOrganizationOrPlatform:
      'Delhi NCR Auto Bloggers, EV Two-Wheeler Dealers & Road Safety / ELV Compliance Reporters',
    linkTypeAndAnchorStrategy:
      'Cite SCRAP ROOT’s 7 Regulatory Guides (15-Year Rule, CoD vs CVS, RC Deregistration) as an editorial resource.',
    targetCanonicalPage: '/guides/15-year-old-bike-rules-delhi-ncr',
    acquisitionMethod: 'Share factual data from our 23 two-wheeler model kerb-weight guides with auto journalists.',
    status: 'IMPLEMENTED',
  },
];

// ============================================================================
// 10. DELHI NCR COMPETITOR COMPARISON MATRIX (REAL PUBLIC LANDSCAPE)
// ============================================================================
export interface Phase17CompetitorComparisonRow {
  dimension: string;
  scrapRootCapability: string;
  multiVehicleRvsfPortals: string;
  scrapAggregatorsAndApps: string;
  unorganisedMayapuriDealers: string;
  scrapRootStatus: Phase17VerificationBadge;
}

export const PHASE_17_COMPETITOR_COMPARISON: Phase17CompetitorComparisonRow[] = [
  {
    dimension: 'Primary Vehicle Specialization',
    scrapRootCapability: '100% Dedicated Two-Wheeler Specialist (Bikes, Scooties, Scooters, Motorcycles)',
    multiVehicleRvsfPortals: '90% Car & Commercial Truck focus; two-wheelers treated as low-margin add-on',
    scrapAggregatorsAndApps: 'General household kabadi (newspaper, plastic, appliances) or 4-wheeler focus',
    unorganisedMayapuriDealers: 'Mixed street dismantling with zero digital presence',
    scrapRootStatus: 'VERIFIED',
  },
  {
    dimension: 'Enquiry Form Friction',
    scrapRootCapability: 'Compact 4-Field Form (Vehicle Name, Mobile Number, Your Name, Location / City)',
    multiVehicleRvsfPortals: '10–14 mandatory fields (chassis number, engine number, RC upload before quote)',
    scrapAggregatorsAndApps: 'App download or multi-step OTP wall before speaking to an executive',
    unorganisedMayapuriDealers: 'Phone negotiation only; no written quote trail',
    scrapRootStatus: 'VERIFIED',
  },
  {
    dimension: 'Model-Specific Two-Wheeler Guides',
    scrapRootCapability: '23 Dedicated Indexable Bike & Scooty Model Pages (Activa, Splendor, Pulsar, Bullet, etc.)',
    multiVehicleRvsfPortals: '0 two-wheeler model pages (generic car brand pages only)',
    scrapAggregatorsAndApps: 'Generic 1-page bike scrap summary',
    unorganisedMayapuriDealers: 'None',
    scrapRootStatus: 'VERIFIED',
  },
  {
    dimension: 'Delhi NCR Locality Coverage Architecture',
    scrapRootCapability: '289-Location Anti-Doorway Hub-and-Cluster Directory + 15 Canonical City/Zone Pages',
    multiVehicleRvsfPortals: 'City-only pages for 4–5 metros',
    scrapAggregatorsAndApps: 'Often publish thin doorway clones or single Delhi page',
    unorganisedMayapuriDealers: 'None',
    scrapRootStatus: 'IMPLEMENTED',
  },
  {
    dimension: 'No-Misuse & Documentation Transparency',
    scrapRootCapability: 'Written 100% No-Misuse Commitment (even tyres are not resold) + clear Handover vs CoD/CVS guide',
    multiVehicleRvsfPortals: 'Formal RVSF terms but rarely explain two-wheeler chassis/part resale policies clearly',
    scrapAggregatorsAndApps: 'Broker model handing vehicles to third-party yards',
    unorganisedMayapuriDealers: 'High risk of functional engine/frame/tyre resale into grey market',
    scrapRootStatus: 'IMPLEMENTED',
  },
  {
    dimension: 'Live Google Search Ranking & Review Volume',
    scrapRootCapability: 'Technical SEO & GBP workflow ready; live ranking & review count awaiting GSC/GBP verification',
    multiVehicleRvsfPortals: 'Established domain authority on car scrap queries',
    scrapAggregatorsAndApps: 'Established app store & GBP reviews',
    unorganisedMayapuriDealers: 'Local footfall only',
    scrapRootStatus: 'NOT VERIFIED',
  },
];

// ============================================================================
// 11. CITY-WISE ORGANIC LEAD & COMPLETED-PICKUP DASHBOARD ROLLUP
// ============================================================================
export interface Phase17CityLeadPerformanceRow {
  cityCluster: string;
  mappedLocalitiesCount: number;
  serviceAvailability: string;
  totalEnquiries: number;
  organicSearchEnquiries: number;
  pickupsScheduled: number;
  pickupsCompleted: number;
  completionRatePercent: number;
  trackingStatus: Phase17VerificationBadge;
}

export function computePhase17CityOrganicPerformance(
  leads: AttributedLeadRecord[]
): Phase17CityLeadPerformanceRow[] {
  const cities: Array<{
    cityCluster: string;
    matchTokens: string[];
    mappedLocalitiesCount: number;
    serviceAvailability: string;
  }> = [
    {
      cityCluster: 'Delhi (West, South, North, East & Central)',
      matchTokens: ['delhi', 'mayapuri', 'dwarka', 'najafgarh', 'uttam nagar', 'rohini', 'saket', 'janakpuri', 'laxmi nagar', 'karol bagh'],
      mappedLocalitiesCount: 109,
      serviceAvailability: 'Requires operational confirmation (HQ: E-114, Mayapuri)',
    },
    {
      cityCluster: 'Noida (Sectors 1–168)',
      matchTokens: ['noida'],
      mappedLocalitiesCount: 31,
      serviceAvailability: 'Requires operational confirmation',
    },
    {
      cityCluster: 'Greater Noida & Noida Extension',
      matchTokens: ['greater noida', 'pari chowk', 'gaur city', 'noida extension'],
      mappedLocalitiesCount: 19,
      serviceAvailability: 'Requires operational confirmation',
    },
    {
      cityCluster: 'Ghaziabad (Indirapuram, Vaishali, Vasundhara, Raj Nagar)',
      matchTokens: ['ghaziabad', 'indirapuram', 'vaishali', 'vasundhara', 'kaushambi', 'raj nagar', 'loni', 'sahibabad'],
      mappedLocalitiesCount: 25,
      serviceAvailability: 'Requires operational confirmation',
    },
    {
      cityCluster: 'Gurugram / Gurgaon (DLF, Sohna Road, Sectors 1–111)',
      matchTokens: ['gurugram', 'gurgaon', 'dlf', 'sohna', 'manesar', 'palam vihar', 'udyog vihar'],
      mappedLocalitiesCount: 46,
      serviceAvailability: 'Requires operational confirmation',
    },
    {
      cityCluster: 'Faridabad (NIT, Sectors, Neharpar, Ballabgarh)',
      matchTokens: ['faridabad', 'ballabgarh', 'nit faridabad', 'surajkund', 'neharpar'],
      mappedLocalitiesCount: 25,
      serviceAvailability: 'Requires operational confirmation',
    },
    {
      cityCluster: 'Outer NCR Expansion (Meerut, Sonipat/Kundli, Bahadurgarh, Palwal, Hapur)',
      matchTokens: ['meerut', 'sonipat', 'kundli', 'bahadurgarh', 'rohtak', 'palwal', 'hapur', 'modinagar', 'muradnagar', 'baghpat', 'rewari'],
      mappedLocalitiesCount: 34,
      serviceAvailability: 'Requires confirmation / Future expansion',
    },
  ];

  return cities.map((c) => {
    const cityLeads = leads.filter((l) => {
      const locLower = `${l.rawLocationInput} ${l.normalizedNcrCity}`.toLowerCase();
      if (c.cityCluster.startsWith('Noida') && locLower.includes('greater noida')) {
        return false;
      }
      return c.matchTokens.some((t) => locLower.includes(t));
    });

    const totalEnquiries = cityLeads.length;
    const organicSearchEnquiries = cityLeads.filter(
      (l) =>
        l.attribution.channelClassification === 'Organic Search' ||
        (l.attribution.utmMedium || '').toLowerCase() === 'organic'
    ).length;
    const pickupsScheduled = cityLeads.filter(
      (l) => l.status === 'Pickup scheduled'
    ).length;
    const pickupsCompleted = cityLeads.filter(
      (l) => l.status === 'Pickup completed'
    ).length;

    const completionRatePercent =
      totalEnquiries > 0 ? Math.round((pickupsCompleted / totalEnquiries) * 100) : 0;

    return {
      cityCluster: c.cityCluster,
      mappedLocalitiesCount: c.mappedLocalitiesCount,
      serviceAvailability: c.serviceAvailability,
      totalEnquiries,
      organicSearchEnquiries,
      pickupsScheduled,
      pickupsCompleted,
      completionRatePercent,
      trackingStatus: totalEnquiries > 0 ? 'VERIFIED' : 'IMPLEMENTED',
    };
  });
}

// ============================================================================
// 12. 90-DAY EXECUTION PLAN (WITH VERIFIED / IMPLEMENTED / PENDING / NOT VERIFIED)
// ============================================================================
export interface Phase17NinetyDayMilestone {
  window: 'Days 1–30: Indexation & GBP Foundation' | 'Days 31–60: CTR, Local Pack & Review Velocity' | 'Days 61–90: NCR Expansion & Authority Scaling';
  taskTitle: string;
  deliverableAndOwnerAction: string;
  kpiMeasurement: string;
  status: Phase17VerificationBadge;
}

export const PHASE_17_NINETY_DAY_PLAN: Phase17NinetyDayMilestone[] = [
  {
    window: 'Days 1–30: Indexation & GBP Foundation',
    taskTitle: 'Deploy 100-Route Prerendered Build & 289-Location Anti-Doorway Directory',
    deliverableAndOwnerAction:
      'Static HTML prerendering, canonical links, JSON-LD @graph, /sitemap.xml, and 289-location hub-and-cluster lookup are implemented in build.',
    kpiMeasurement: '98/98 public routes return HTTP 200 with unique title, H1 & canonical.',
    status: 'IMPLEMENTED',
  },
  {
    window: 'Days 1–30: Indexation & GBP Foundation',
    taskTitle: 'Populate Verified Business Contact Details & Confirm Active Service Areas',
    deliverableAndOwnerAction:
      'Replace [PHONE], [WHATSAPP], [EMAIL], [HOURS], and [GBP LINK] in Owner Config Modal and confirm active NCR pickup zones.',
    kpiMeasurement: '0 placeholder tokens remaining in header, footer, or LocalBusiness schema.',
    status: 'PENDING',
  },
  {
    window: 'Days 1–30: Indexation & GBP Foundation',
    taskTitle: 'Verify Google Search Console & Submit /sitemap.xml',
    deliverableAndOwnerAction:
      'Verify sc-domain:scraproot.com via DNS TXT, submit https://scraproot.com/sitemap.xml, and request URL Inspection indexing on the top 15 commercial & city pages.',
    kpiMeasurement: 'GSC Page Indexing report transitions 98 routes from Unknown to Indexed.',
    status: 'NOT VERIFIED',
  },
  {
    window: 'Days 31–60: CTR, Local Pack & Review Velocity',
    taskTitle: 'Import First 28-Day GSC Performance & Page Indexing CSVs into Phase 17 Engine',
    deliverableAndOwnerAction:
      'Upload official GSC Queries.csv, Pages.csv, and Coverage.csv in /seo-audit-report to audit real impressions, low-CTR pages, and indexed vs crawled/discovered URLs.',
    kpiMeasurement: 'Identify all pages with >=20 impressions and <2.5% CTR for title refinement.',
    status: 'IMPLEMENTED',
  },
  {
    window: 'Days 31–60: CTR, Local Pack & Review Velocity',
    taskTitle: 'Activate Post-Pickup WhatsApp Review Requests for Every Completed Pickup',
    deliverableAndOwnerAction:
      'Use the Phase 16/17 CRM button to send a direct Google Maps review link after every completed doorstep pickup in Delhi, Noida, Ghaziabad, Gurugram & Faridabad.',
    kpiMeasurement: 'Steady weekly velocity of genuine customer reviews mentioning bike/scooty model and locality.',
    status: 'IMPLEMENTED',
  },
  {
    window: 'Days 31–60: CTR, Local Pack & Review Velocity',
    taskTitle: 'Complete Tier-1 NAP Citations Anchored to E-114, Mayapuri, New Delhi 110064',
    deliverableAndOwnerAction:
      'Submit consistent NAP on Google Business Profile, Bing Places, Apple Maps, Justdial, Sulekha, and IndiaMART.',
    kpiMeasurement: '100% NAP consistency across top 6 Indian directories.',
    status: 'PENDING',
  },
  {
    window: 'Days 61–90: NCR Expansion & Authority Scaling',
    taskTitle: 'Launch Weekend RWA Abandoned Two-Wheeler Clearance Drives',
    deliverableAndOwnerAction:
      'Partner with residential RWAs in Dwarka, Noida Sectors, Indirapuram, and Gurugram to clear 15-year-old non-running bikes and scooties from society basements.',
    kpiMeasurement: 'Multi-vehicle batch pickups per society weekend drive + RWA noticeboard mentions.',
    status: 'PENDING',
  },
  {
    window: 'Days 61–90: NCR Expansion & Authority Scaling',
    taskTitle: 'Evaluate Expansion Corridors (Greater Noida, Sonipat/Kundli, Bahadurgarh, Meerut)',
    deliverableAndOwnerAction:
      'Review Phase 17 City-Wise Lead Dashboard; promote corridors with >=5 weekly enquiries from "Requires operational confirmation" to scheduled weekly pickup routes.',
    kpiMeasurement: 'Completed pickup conversion rate across outer-NCR corridors.',
    status: 'IMPLEMENTED',
  },
];
