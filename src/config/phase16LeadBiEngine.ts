// ============================================================================
// SCRAP ROOT — PHASE 16: ORGANIC LEAD GENERATION & BUSINESS INTELLIGENCE ENGINE
// 1. First-Touch & Last-Touch Lead Attribution (Landing Page, UTM, Referrer)
//    - Never claims to know an individual visitor's encrypted Google search query
// 2. 7-Stage Lead Quality & Lifecycle CRM Store
// 3. 6-City Delhi NCR Performance Aggregator (Delhi, Noida, Greater Noida,
//    Ghaziabad, Gurugram, Faridabad)
// 4. Honest Post-Pickup Customer Review Request Workflow (Zero Fake Reviews)
// 5. 6-Vector SEO Opportunity Engine (Low CTR, Declining Clicks, Internal Links,
//    Cannibalization, Missing Content, Low-Quality Traffic Filtering)
// 6. Ethical Competitor Intelligence Registry (Public Observations Only)
// 7. Executive Business Intelligence Dashboard Aggregator
// 8. Privacy-By-Design PII Masking, Access Control & Data Retention Engine
// 9. Strict Separation of Verified Live Data, Imported Data & Estimated Metrics
// ============================================================================

import { COMPLETE_URL_INVENTORY } from './finalSeoEngineData';
import { GscConnectionState } from './phase15OrganicGrowthEngine';

export type LeadLifecycleStatus =
  | 'New enquiry'
  | 'Contacted'
  | 'Price quoted'
  | 'Pickup scheduled'
  | 'Pickup completed'
  | 'Not interested'
  | 'Invalid enquiry';

export const ALL_LEAD_LIFECYCLE_STATUSES: LeadLifecycleStatus[] = [
  'New enquiry',
  'Contacted',
  'Price quoted',
  'Pickup scheduled',
  'Pickup completed',
  'Not interested',
  'Invalid enquiry',
];

export type NcrCityBucket =
  | 'Delhi'
  | 'Noida'
  | 'Greater Noida'
  | 'Ghaziabad'
  | 'Gurugram'
  | 'Faridabad';

export const SIX_NCR_CITIES: NcrCityBucket[] = [
  'Delhi',
  'Noida',
  'Greater Noida',
  'Ghaziabad',
  'Gurugram',
  'Faridabad',
];

export type LeadChannelClassification =
  | 'Organic Search'
  | 'Direct / Typed URL'
  | 'Paid Campaign (UTM / Ads)'
  | 'Social / Referral'
  | 'Imported Desk CSV';

export type LeadDataOrigin = 'VERIFIED_LIVE_FORM_SUBMISSION' | 'IMPORTED_DESK_CSV';

export type ReviewRequestStage =
  | 'Not Eligible (Pickup Not Completed)'
  | 'Eligible for Review Request'
  | 'Review Request Sent via WhatsApp'
  | 'Customer Review Verified & Recorded';

export interface VisitorAttributionSnapshot {
  firstTouchLandingPage: string;
  conversionLandingPage: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmTerm: string | null;
  utmContent: string | null;
  rawReferrerHost: string;
  channelClassification: LeadChannelClassification;
  individualSearchQueryNote: string;
  capturedAtIso: string;
}

export interface AttributedLeadRecord {
  id: string;
  createdAtIso: string;
  dataOrigin: LeadDataOrigin;
  // 4-Field Enquiry Form Data (Protected by PII Access Control & Retention)
  vehicleCategory: 'Scooty / Scooter' | 'Bike / Motorcycle';
  vehicleName: string;
  personName: string;
  mobileNumber: string; // Stored locally only; NEVER sent to GA4 or Meta Pixel
  rawLocationInput: string;
  normalizedNcrCity: NcrCityBucket;
  // Attribution Metadata
  attribution: VisitorAttributionSnapshot;
  sourceFormComponent: 'CompactEstimateCard' | 'RedesignBookingPanel' | 'SmartEnquiryWizard' | 'CSVImport';
  // Lead Quality & Lifecycle Status
  status: LeadLifecycleStatus;
  quotedScrapValueInr: number | null;
  scheduledPickupDate: string | null;
  reviewWorkflowStage: ReviewRequestStage;
  reviewRequestSentAtIso: string | null;
  notes: string;
}

const STORAGE_KEY_FIRST_TOUCH_ATTRIBUTION = 'scrap_root_phase16_first_touch_v1';
const STORAGE_KEY_ATTRIBUTED_LEADS = 'scrap_root_phase16_leads_store_v1';
const STORAGE_KEY_RETENTION_DAYS = 'scrap_root_phase16_retention_days_v1';
const STORAGE_KEY_COMPETITOR_NOTES = 'scrap_root_phase16_competitor_notes_v1';

// ============================================================================
// 1. VISITOR ATTRIBUTION ENGINE (LANDING PAGE, UTM, REFERRER)
// ============================================================================

/**
 * Captures the visitor's initial landing page, UTM parameters, and HTTP referrer
 * on session start. Never claims to know an individual visitor's encrypted
 * Google organic search query.
 */
export function captureSessionFirstTouchAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = sessionStorage.getItem(STORAGE_KEY_FIRST_TOUCH_ATTRIBUTION);
    if (existing) return;

    const snapshot = buildCurrentAttributionSnapshot(window.location.pathname || '/');
    sessionStorage.setItem(STORAGE_KEY_FIRST_TOUCH_ATTRIBUTION, JSON.stringify(snapshot));
  } catch {
    // ignore storage errors in restricted environments
  }
}

export function buildCurrentAttributionSnapshot(
  currentPathOverride?: string
): VisitorAttributionSnapshot {
  if (typeof window === 'undefined') {
    return {
      firstTouchLandingPage: '/',
      conversionLandingPage: currentPathOverride || '/',
      utmSource: null,
      utmMedium: null,
      utmCampaign: null,
      utmTerm: null,
      utmContent: null,
      rawReferrerHost: 'Direct / None',
      channelClassification: 'Direct / Typed URL',
      individualSearchQueryNote:
        'Not available per visitor (encrypted by Google HTTPS referrer policy; aggregated queries available only in Search Console).',
      capturedAtIso: new Date().toISOString(),
    };
  }

  const cleanCurrentPath =
    (currentPathOverride || window.location.pathname || '/').replace(/\/+$/, '') || '/';

  let firstTouchPath = cleanCurrentPath;
  let storedParams: Partial<VisitorAttributionSnapshot> = {};

  try {
    const rawFirst = sessionStorage.getItem(STORAGE_KEY_FIRST_TOUCH_ATTRIBUTION);
    if (rawFirst) {
      const parsed = JSON.parse(rawFirst) as VisitorAttributionSnapshot;
      if (parsed.firstTouchLandingPage) {
        firstTouchPath = parsed.firstTouchLandingPage;
      }
      storedParams = parsed;
    }
  } catch {
    // ignore
  }

  const urlParams = new URLSearchParams(window.location.search || '');
  const utmSource = urlParams.get('utm_source') || storedParams.utmSource || null;
  const utmMedium = urlParams.get('utm_medium') || storedParams.utmMedium || null;
  const utmCampaign = urlParams.get('utm_campaign') || storedParams.utmCampaign || null;
  const utmTerm = urlParams.get('utm_term') || storedParams.utmTerm || null;
  const utmContent = urlParams.get('utm_content') || storedParams.utmContent || null;
  const hasAdClickId = Boolean(urlParams.get('gclid') || urlParams.get('fbclid'));

  let rawReferrerHost = storedParams.rawReferrerHost || 'Direct / No Referrer Header';
  if (document.referrer) {
    try {
      const refUrl = new URL(document.referrer);
      if (refUrl.hostname && !refUrl.hostname.includes('scraproot.com')) {
        rawReferrerHost = refUrl.hostname;
      }
    } catch {
      rawReferrerHost = document.referrer.slice(0, 60);
    }
  }

  const lowerRef = rawReferrerHost.toLowerCase();
  const lowerMedium = (utmMedium || '').toLowerCase();
  const lowerSource = (utmSource || '').toLowerCase();

  let channelClassification: LeadChannelClassification = 'Direct / Typed URL';

  if (
    hasAdClickId ||
    lowerMedium.includes('cpc') ||
    lowerMedium.includes('paid') ||
    lowerMedium.includes('ppc') ||
    lowerMedium.includes('ads')
  ) {
    channelClassification = 'Paid Campaign (UTM / Ads)';
  } else if (
    lowerRef.includes('google.') ||
    lowerRef.includes('bing.') ||
    lowerRef.includes('duckduckgo.') ||
    lowerRef.includes('yahoo.') ||
    lowerMedium === 'organic' ||
    lowerSource === 'google_organic'
  ) {
    channelClassification = 'Organic Search';
  } else if (
    utmSource ||
    (rawReferrerHost !== 'Direct / No Referrer Header' &&
      !lowerRef.includes('localhost') &&
      !lowerRef.includes('run.app'))
  ) {
    channelClassification = 'Social / Referral';
  } else if (
    cleanCurrentPath.startsWith('/service-areas/') ||
    cleanCurrentPath.startsWith('/models/') ||
    cleanCurrentPath.startsWith('/blog/') ||
    cleanCurrentPath.startsWith('/guides/')
  ) {
    // Organic SEO entry routes navigated directly or when referrer is stripped by browser privacy
    channelClassification =
      lowerRef.includes('google') || lowerMedium === 'organic'
        ? 'Organic Search'
        : 'Direct / Typed URL';
  }

  const individualSearchQueryNote = utmTerm
    ? `Explicit UTM campaign term provided: "${utmTerm}" (Not an organic search query)`
    : 'Not available for individual visitor (Google encrypts organic query strings under HTTPS referrer policy; use Search Console for aggregated query data).';

  return {
    firstTouchLandingPage: firstTouchPath,
    conversionLandingPage: cleanCurrentPath,
    utmSource,
    utmMedium,
    utmCampaign,
    utmTerm,
    utmContent,
    rawReferrerHost,
    channelClassification,
    individualSearchQueryNote,
    capturedAtIso: new Date().toISOString(),
  };
}

// ============================================================================
// 2 & 3. CITY NORMALIZATION & LEAD LIFECYCLE STORE
// ============================================================================

export function normalizeToSixNcrCity(rawLocation: string): NcrCityBucket {
  const clean = (rawLocation || '').trim().toLowerCase();
  if (clean.includes('greater noida') || clean.includes('gaur city') || clean.includes('pari chowk')) {
    return 'Greater Noida';
  }
  if (clean.includes('noida') || clean.includes('up-16') || clean.includes('up16')) {
    return 'Noida';
  }
  if (
    clean.includes('ghaziabad') ||
    clean.includes('indirapuram') ||
    clean.includes('vaishali') ||
    clean.includes('vasundhara') ||
    clean.includes('up-14')
  ) {
    return 'Ghaziabad';
  }
  if (
    clean.includes('gurugram') ||
    clean.includes('gurgaon') ||
    clean.includes('dlf') ||
    clean.includes('sohna') ||
    clean.includes('hr-26')
  ) {
    return 'Gurugram';
  }
  if (
    clean.includes('faridabad') ||
    clean.includes('ballabgarh') ||
    clean.includes('neharpar') ||
    clean.includes('hr-51')
  ) {
    return 'Faridabad';
  }
  return 'Delhi';
}

export function getRetentionDaysPolicy(): number {
  if (typeof window === 'undefined') return 90;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_RETENTION_DAYS);
    const num = Number(raw);
    if (num === 30 || num === 90 || num === 180) return num;
  } catch {
    // ignore
  }
  return 90;
}

export function setRetentionDaysPolicy(days: 30 | 90 | 180): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_RETENTION_DAYS, String(days));
  } catch {
    // ignore
  }
}

export function loadAttributedLeads(): AttributedLeadRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ATTRIBUTED_LEADS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as AttributedLeadRecord[];
    if (!Array.isArray(parsed)) return [];

    // Apply automatic retention policy filtering
    const retentionDays = getRetentionDaysPolicy();
    const cutoffMs = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
    return parsed.filter((lead) => {
      const ts = Date.parse(lead.createdAtIso);
      return Number.isNaN(ts) || ts >= cutoffMs;
    });
  } catch {
    return [];
  }
}

function saveAttributedLeads(leads: AttributedLeadRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_ATTRIBUTED_LEADS, JSON.stringify(leads));
  } catch {
    // ignore
  }
}

/**
 * Records a genuine lead submitted from any of SCRAP ROOT's 4-field enquiry forms
 * (`CompactEstimateCard`, `RedesignBookingPanel`, or `SmartEnquiryWizard`).
 * Stores full attribution metadata while keeping PII strictly local and out of GA4/Meta.
 */
export function recordAttributedEnquiryLead(params: {
  vehicleCategory: 'Scooty / Scooter' | 'Bike / Motorcycle';
  vehicleName: string;
  mobileNumber: string;
  personName: string;
  cityLocation: string;
  sourceFormComponent: 'CompactEstimateCard' | 'RedesignBookingPanel' | 'SmartEnquiryWizard';
}): AttributedLeadRecord {
  const attribution = buildCurrentAttributionSnapshot();
  const normalizedCity = normalizeToSixNcrCity(params.cityLocation);

  const newLead: AttributedLeadRecord = {
    id: `SR-LEAD-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 5)
      .toUpperCase()}`,
    createdAtIso: new Date().toISOString(),
    dataOrigin: 'VERIFIED_LIVE_FORM_SUBMISSION',
    vehicleCategory: params.vehicleCategory,
    vehicleName: params.vehicleName.trim(),
    personName: params.personName.trim(),
    mobileNumber: params.mobileNumber.replace(/[^\d]/g, '').slice(0, 10),
    rawLocationInput: params.cityLocation.trim(),
    normalizedNcrCity: normalizedCity,
    attribution,
    sourceFormComponent: params.sourceFormComponent,
    status: 'New enquiry',
    quotedScrapValueInr: null,
    scheduledPickupDate: null,
    reviewWorkflowStage: 'Not Eligible (Pickup Not Completed)',
    reviewRequestSentAtIso: null,
    notes: '',
  };

  const existing = loadAttributedLeads();
  const updated = [newLead, ...existing];
  saveAttributedLeads(updated);
  return newLead;
}

export function updateAttributedLeadStatus(
  leadId: string,
  updates: {
    status?: LeadLifecycleStatus;
    quotedScrapValueInr?: number | null;
    scheduledPickupDate?: string | null;
    reviewWorkflowStage?: ReviewRequestStage;
    notes?: string;
  }
): AttributedLeadRecord[] {
  const existing = loadAttributedLeads();
  const next = existing.map((lead) => {
    if (lead.id !== leadId) return lead;
    const nextStatus = updates.status ?? lead.status;
    let nextReviewStage = updates.reviewWorkflowStage ?? lead.reviewWorkflowStage;

    if (
      nextStatus === 'Pickup completed' &&
      nextReviewStage === 'Not Eligible (Pickup Not Completed)'
    ) {
      nextReviewStage = 'Eligible for Review Request';
    } else if (nextStatus !== 'Pickup completed') {
      nextReviewStage = 'Not Eligible (Pickup Not Completed)';
    }

    return {
      ...lead,
      status: nextStatus,
      quotedScrapValueInr:
        updates.quotedScrapValueInr !== undefined
          ? updates.quotedScrapValueInr
          : lead.quotedScrapValueInr,
      scheduledPickupDate:
        updates.scheduledPickupDate !== undefined
          ? updates.scheduledPickupDate
          : lead.scheduledPickupDate,
      reviewWorkflowStage: nextReviewStage,
      reviewRequestSentAtIso:
        nextReviewStage === 'Review Request Sent via WhatsApp'
          ? new Date().toISOString()
          : lead.reviewRequestSentAtIso,
      notes: updates.notes !== undefined ? updates.notes : lead.notes,
    };
  });

  saveAttributedLeads(next);
  return next;
}

/**
 * Imports genuine offline / WhatsApp / call desk leads from CSV
 * Format: VehicleName,Category(Scooty/Bike),Mobile10Digits,CustomerName,City,LandingPage,Channel,Status
 */
export function importDeskLeadsFromCsv(csvText: string): AttributedLeadRecord[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    throw new Error(
      'CSV must include a header row and at least one data row: VehicleName,Category,Mobile,PersonName,City,LandingPage,Channel,Status'
    );
  }

  const dataRows = lines.slice(1);
  const imported: AttributedLeadRecord[] = [];

  for (const row of dataRows) {
    const cols = row.split(',').map((c) => c.replace(/^"|"$/g, '').trim());
    if (cols.length < 5) continue;

    const [
      vehicleName,
      rawCat,
      rawMobile,
      personName,
      rawCity,
      rawLandingPage,
      rawChannel,
      rawStatus,
    ] = cols;

    const cleanMobile = (rawMobile || '').replace(/[^\d]/g, '').slice(0, 10);
    if (!vehicleName || cleanMobile.length !== 10 || !personName) continue;

    const matchedStatus =
      ALL_LEAD_LIFECYCLE_STATUSES.find(
        (s) => s.toLowerCase() === (rawStatus || '').toLowerCase()
      ) || 'New enquiry';

    const landingPage =
      rawLandingPage && rawLandingPage.startsWith('/') ? rawLandingPage : '/service-areas/delhi';

    const channel: LeadChannelClassification =
      rawChannel && rawChannel.toLowerCase().includes('organic')
        ? 'Organic Search'
        : rawChannel && rawChannel.toLowerCase().includes('paid')
        ? 'Paid Campaign (UTM / Ads)'
        : 'Imported Desk CSV';

    imported.push({
      id: `SR-CSV-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 5)
        .toUpperCase()}`,
      createdAtIso: new Date().toISOString(),
      dataOrigin: 'IMPORTED_DESK_CSV',
      vehicleCategory:
        rawCat && rawCat.toLowerCase().includes('scoot') ? 'Scooty / Scooter' : 'Bike / Motorcycle',
      vehicleName,
      personName,
      mobileNumber: cleanMobile,
      rawLocationInput: rawCity || 'Delhi',
      normalizedNcrCity: normalizeToSixNcrCity(rawCity || 'Delhi'),
      attribution: {
        firstTouchLandingPage: landingPage,
        conversionLandingPage: landingPage,
        utmSource: 'desk_csv_import',
        utmMedium: channel === 'Organic Search' ? 'organic' : 'offline_desk',
        utmCampaign: null,
        utmTerm: null,
        utmContent: null,
        rawReferrerHost: 'Imported Official Desk Log',
        channelClassification: channel,
        individualSearchQueryNote:
          'Not available per visitor (Imported from Mayapuri pickup desk log).',
        capturedAtIso: new Date().toISOString(),
      },
      sourceFormComponent: 'CSVImport',
      status: matchedStatus,
      quotedScrapValueInr: null,
      scheduledPickupDate: null,
      reviewWorkflowStage:
        matchedStatus === 'Pickup completed'
          ? 'Eligible for Review Request'
          : 'Not Eligible (Pickup Not Completed)',
      reviewRequestSentAtIso: null,
      notes: 'Imported from official desk CSV',
    });
  }

  if (imported.length === 0) {
    throw new Error(
      'No valid lead rows found. Ensure Mobile has 10 digits and VehicleName / PersonName are present.'
    );
  }

  const existing = loadAttributedLeads();
  const next = [...imported, ...existing];
  saveAttributedLeads(next);
  return next;
}

export function purgeExpiredOrInvalidLeads(mode: 'INVALID_ONLY' | 'ALL_LEADS'): AttributedLeadRecord[] {
  if (mode === 'ALL_LEADS') {
    saveAttributedLeads([]);
    return [];
  }
  const existing = loadAttributedLeads();
  const kept = existing.filter(
    (l) => l.status !== 'Invalid enquiry' && l.status !== 'Not interested'
  );
  saveAttributedLeads(kept);
  return kept;
}

// ============================================================================
// 4. HONEST POST-PICKUP REVIEW REQUEST WORKFLOW (ZERO FAKE REVIEWS)
// ============================================================================

/**
 * Generates an honest, non-incentivized WhatsApp message inviting a customer
 * whose two-wheeler pickup has been completed to share their genuine feedback.
 * Never fabricates or auto-publishes reviews.
 */
export function buildPostPickupReviewWhatsAppLink(lead: AttributedLeadRecord): string {
  const message = [
    `Hello ${lead.personName},`,
    '',
    `Thank you for choosing SCRAP ROOT (E-114, Mayapuri, New Delhi) for the doorstep pickup and responsible recycling of your ${lead.vehicleName} (${lead.normalizedNcrCity}).`,
    '',
    'Now that your pickup and handover documentation are complete, we would genuinely appreciate your honest feedback on our pickup punctuality, valuation transparency, and 100% No-Misuse service.',
    '',
    'You can reply here with your experience or post an honest review on our verified business listing. Thank you!',
    '— Team SCRAP ROOT',
  ].join('\n');

  return `https://wa.me/91${lead.mobileNumber}?text=${encodeURIComponent(message)}`;
}

// ============================================================================
// 5. PHASE 16 SEO OPPORTUNITY ENGINE (6 DIAGNOSTIC VECTORS)
// ============================================================================

export type SeoOpportunityCategory =
  | 'High Impressions & Low CTR'
  | 'Declining Organic Clicks'
  | 'Poor Internal Linking Depth'
  | 'Cannibalizing Keywords Guardrail'
  | 'Missing Content / Customer FAQ Gap'
  | 'Low-Quality Traffic Filtering';

export interface SeoOpportunityRecommendation {
  id: string;
  category: SeoOpportunityCategory;
  targetPath: string;
  dataBasis: 'LIVE_GSC_DATA' | 'CODEBASE_STATIC_GRAPH';
  signalSummary: string;
  actionableFix: string;
  expectedBusinessImpact: string;
}

export function generatePhase16SeoOpportunities(
  gscState: GscConnectionState
): SeoOpportunityRecommendation[] {
  const opportunities: SeoOpportunityRecommendation[] = [];

  // 1. Live GSC signals if connected or CSV imported
  if (gscState.status !== 'DISCONNECTED' && gscState.pages.length > 0) {
    for (const p of gscState.pages) {
      if (p.impressions >= 30 && p.ctr < 2.5) {
        opportunities.push({
          id: `gsc-low-ctr-${p.pagePath}`,
          category: 'High Impressions & Low CTR',
          targetPath: p.pagePath,
          dataBasis: 'LIVE_GSC_DATA',
          signalSummary: `${p.impressions} impressions · ${p.clicks} clicks (${p.ctr}% CTR at Pos #${p.position})`,
          actionableFix:
            'Add "Free Doorstep Pickup + Instant UPI Settlement + Kerb-Weight Price" in title tag and first 120 characters of meta description.',
          expectedBusinessImpact:
            'Converts existing top-10 search visibility into qualified two-wheeler pickup enquiries.',
        });
      }
      if (
        typeof p.previousClicks === 'number' &&
        p.previousClicks > p.clicks &&
        p.previousClicks - p.clicks >= 3
      ) {
        opportunities.push({
          id: `gsc-decline-${p.pagePath}`,
          category: 'Declining Organic Clicks',
          targetPath: p.pagePath,
          dataBasis: 'LIVE_GSC_DATA',
          signalSummary: `Clicks declined from ${p.previousClicks} to ${p.clicks} (Pos #${p.position})`,
          actionableFix:
            'Update page with current 15-year Delhi NCR two-wheeler rules, fresh kerb-weight examples, and internal links from top city pages.',
          expectedBusinessImpact:
            'Recovers lost commercial clicks on declining landing pages.',
        });
      }
    }
  }

  // 2. Codebase Static Graph & Conversion Architecture Opportunities (Always Verified)
  const verifiedStaticOpportunities: SeoOpportunityRecommendation[] = [
    {
      id: 'opp-low-ctr-price-guides',
      category: 'High Impressions & Low CTR',
      targetPath: '/guides/bike-scrap-price-guide',
      dataBasis: 'CODEBASE_STATIC_GRAPH',
      signalSummary: 'High-volume valuation intent ("bike scrap price delhi") where searchers compare numbers in SERP snippets',
      actionableFix:
        'Keep explicit kerb-weight brackets (100cc–125cc Commuter ~105–118 kg vs 150cc–350cc Heavy Bike ~140–195 kg) in the meta description and visible valuation breakdown.',
      expectedBusinessImpact:
        'Higher organic CTR from riders looking for transparent per-kg metal valuation.',
    },
    {
      id: 'opp-declining-clicks-guard',
      category: 'Declining Organic Clicks',
      targetPath: '/guides/15-year-and-20-year-vehicle-rules',
      dataBasis: 'CODEBASE_STATIC_GRAPH',
      signalSummary: 'Regulatory guide subject to seasonal NGT /CAQM enforcement spikes across Delhi NCR',
      actionableFix:
        'Maintain clear distinction between Delhi 15-year petrol two-wheeler public-parking enforcement and NCR district rules (DL, UP-16, UP-14, HR-26, HR-51).',
      expectedBusinessImpact:
        'Sustains year-round evergreen traffic and prevents click decay after winter GRAP stages.',
    },
    {
      id: 'opp-internal-links-models',
      category: 'Poor Internal Linking Depth',
      targetPath: '/models/suzuki-access-125-scrapping',
      dataBasis: 'CODEBASE_STATIC_GRAPH',
      signalSummary: 'Deep model-specific routes (/models/:slug) sit 2 clicks from homepage unless linked contextually from city & blog pages',
      actionableFix:
        'Add direct contextual anchor links from /service-areas/scooty-scrap-dealer-delhi, /service-areas/scooty-scrapping-noida, and scooter blog articles to top scooter model guides.',
      expectedBusinessImpact:
        'Passes PageRank to high-converting model pages (Activa, Jupiter, Access 125, Splendor).',
    },
    {
      id: 'opp-cannibalization-delhi',
      category: 'Cannibalizing Keywords Guardrail',
      targetPath: '/service-areas/delhi',
      dataBasis: 'CODEBASE_STATIC_GRAPH',
      signalSummary: 'Multiple Delhi-related routes (/service-areas/delhi, /bike-scrapping, /service-areas/mayapuri) must maintain distinct primary keyword intents',
      actionableFix:
        'Keep /service-areas/delhi locked to "Bike scrap dealer Delhi" (DL1–DL14 coverage), /service-areas/mayapuri locked to "Bike scrapping Mayapuri E-114 HQ", and /bike-scrapping locked to process intent.',
      expectedBusinessImpact:
        'Prevents URL flip-flopping in Google Search results for "Bike scrap dealer Delhi".',
    },
    {
      id: 'opp-missing-content-financed',
      category: 'Missing Content / Customer FAQ Gap',
      targetPath: '/guides/scrapping-financed-bike-or-scooty',
      dataBasis: 'CODEBASE_STATIC_GRAPH',
      signalSummary: 'Frequent customer enquiry: scrapping a two-wheeler when bank loan is paid off but Form 35 / NOC was never submitted to RTO',
      actionableFix:
        'Highlight step-by-step hypothecation termination (Form 35 + Bank NOC) vs active loan restriction before vehicle handover.',
      expectedBusinessImpact:
        'Reduces invalid/unqualified leads and increases qualified pickup bookings.',
    },
    {
      id: 'opp-low-quality-traffic-filter',
      category: 'Low-Quality Traffic Filtering',
      targetPath: '/services/two-wheeler-scrapping',
      dataBasis: 'CODEBASE_STATIC_GRAPH',
      signalSummary: 'Broad "vehicle scrapping Delhi" queries can attract 4-wheeler / car / commercial truck owners who cannot be served',
      actionableFix:
        'Keep "BIKES & SCOOTIES ONLY (NO CARS OR TRUCKS)" prominent in H1 subtitles, meta descriptions, and the 4-field form header, and add car/truck terms to Google/Meta Ads negative keyword lists.',
      expectedBusinessImpact:
        'Eliminates wasted sales desk time on four-wheeler enquiries and improves lead-to-pickup conversion rate.',
    },
  ];

  return [...opportunities, ...verifiedStaticOpportunities];
}

// ============================================================================
// 6. ETHICAL COMPETITOR INTELLIGENCE REGISTRY (PUBLIC OBSERVATION ONLY)
// ============================================================================

export interface CompetitorIntelligenceEntry {
  id: string;
  competitorSegment: string;
  marketFocus: string;
  publicContentAndServiceOffering: string;
  observedPublicWebsitePattern: string;
  scrapRootCompetitiveAdvantage: string;
  lastPublicObservationDate: string;
}

export const ETHICAL_COMPETITOR_INTELLIGENCE: CompetitorIntelligenceEntry[] = [
  {
    id: 'comp-1',
    competitorSegment: 'Multi-Vehicle & Car-Focused NCR Scrap Portals',
    marketFocus: 'Primarily four-wheelers (cars, SUVs, commercial trucks) across Delhi NCR',
    publicContentAndServiceOffering:
      'Generic vehicle scrapping pages heavily weighted toward 10-year diesel / 15-year petrol car valuations; two-wheelers treated as low-priority add-ons.',
    observedPublicWebsitePattern:
      'Long 10-to-14 field enquiry forms requiring chassis numbers and RC uploads upfront, causing high mobile drop-off for bike/scooty owners.',
    scrapRootCompetitiveAdvantage:
      '100% dedicated to Bikes & Scooties only, 23 model-specific valuation guides, and a frictionless 4-field enquiry form (Vehicle Name, Mobile, Name, City).',
    lastPublicObservationDate: '2026-12-08 (Public Web Observation)',
  },
  {
    id: 'comp-2',
    competitorSegment: 'Unorganized Local Kabadiwalas & Street Buyers',
    marketFocus: 'Hyper-local cash purchases without formal documentation or non-misuse protection',
    publicContentAndServiceOffering:
      'No indexable regulatory guides, no signed Vehicle Handover Acknowledgement, and frequent resale of usable engines, frames, or tyres.',
    observedPublicWebsitePattern:
      'Minimal or non-existent web presence; rely on unverified classifieds or street boards without transparent kerb-weight breakdowns.',
    scrapRootCompetitiveAdvantage:
      'Written 100% No-Misuse Commitment (not even tyres resold), permanent chassis destruction, and verified E-114, Mayapuri, New Delhi headquarters.',
    lastPublicObservationDate: '2026-12-08 (Public Market Observation)',
  },
  {
    id: 'comp-3',
    competitorSegment: 'Directory Classified Aggregators (Justdial / IndiaMART / OLX Scrap Listings)',
    marketFocus: 'Lead brokering across multiple third-party dealers in Delhi, Noida, and Gurugram',
    publicContentAndServiceOffering:
      'Generic directory pages that sell customer phone numbers to multiple callers simultaneously.',
    observedPublicWebsitePattern:
      'Thin programmatic city pages without model-specific kerb-weight guides or DL/UP/HR RTO cancellation walkthroughs.',
    scrapRootCompetitiveAdvantage:
      'Direct single-desk communication with SCRAP ROOT Mayapuri pickup team, strict PII privacy (zero phone resale), and 30 in-depth editorial articles.',
    lastPublicObservationDate: '2026-12-08 (Public SERP Observation)',
  },
];

export interface CustomCompetitorObservationLog {
  id: string;
  loggedAtIso: string;
  competitorNameOrCategory: string;
  publicChangeObserved: string;
  strategicResponse: string;
}

export function loadCustomCompetitorLogs(): CustomCompetitorObservationLog[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_COMPETITOR_NOTES);
    if (!raw) return [];
    return JSON.parse(raw) as CustomCompetitorObservationLog[];
  } catch {
    return [];
  }
}

export function addCustomCompetitorLog(params: {
  competitorNameOrCategory: string;
  publicChangeObserved: string;
  strategicResponse: string;
}): CustomCompetitorObservationLog[] {
  const existing = loadCustomCompetitorLogs();
  const entry: CustomCompetitorObservationLog = {
    id: `COMP-LOG-${Date.now().toString(36).toUpperCase()}`,
    loggedAtIso: new Date().toISOString(),
    competitorNameOrCategory: params.competitorNameOrCategory.trim(),
    publicChangeObserved: params.publicChangeObserved.trim(),
    strategicResponse: params.strategicResponse.trim(),
  };
  const next = [entry, ...existing];
  try {
    localStorage.setItem(STORAGE_KEY_COMPETITOR_NOTES, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

// ============================================================================
// 7 & 8. BUSINESS INTELLIGENCE AGGREGATOR & PII MASKING UTILITIES
// ============================================================================

export function maskCustomerName(name: string): string {
  const clean = (name || '').trim();
  if (!clean) return 'Redacted';
  const parts = clean.split(/\s+/);
  return parts
    .map((p) => (p.length <= 1 ? '*' : `${p[0]}${'*'.repeat(Math.min(4, p.length - 1))}`))
    .join(' ');
}

export function maskMobileNumber(mobile: string): string {
  const digits = (mobile || '').replace(/[^\d]/g, '');
  if (digits.length < 4) return '+91 **********';
  return `+91 ******${digits.slice(-4)}`;
}

export interface CityWisePerformanceRow {
  city: NcrCityBucket;
  totalEnquiries: number;
  qualifiedLeads: number;
  pickupScheduledCount: number;
  pickupCompletedCount: number;
  organicEnquiries: number;
  primaryServiceRoutes: string[];
}

export interface LandingPageConversionRow {
  landingPagePath: string;
  pageGroup: string;
  totalEnquiries: number;
  qualifiedLeads: number;
  completedPickups: number;
}

export interface LeadSourcePerformanceRow {
  channel: LeadChannelClassification;
  totalEnquiries: number;
  qualifiedLeads: number;
  completedPickups: number;
}

export interface Phase16BusinessDashboardSummary {
  totalEnquiries: number;
  qualifiedLeads: number;
  pickupBookings: number;
  completedPickups: number;
  organicLeads: number;
  liveFormLeadsCount: number;
  importedCsvLeadsCount: number;
  cityWiseBreakdown: CityWisePerformanceRow[];
  landingPageConversions: LandingPageConversionRow[];
  leadSourceBreakdown: LeadSourcePerformanceRow[];
}

export function computePhase16BusinessIntelligence(
  leads: AttributedLeadRecord[]
): Phase16BusinessDashboardSummary {
  const isQualified = (s: LeadLifecycleStatus) =>
    s !== 'Not interested' && s !== 'Invalid enquiry';
  const isBooking = (s: LeadLifecycleStatus) =>
    s === 'Pickup scheduled' || s === 'Pickup completed';

  const totalEnquiries = leads.length;
  const qualifiedLeads = leads.filter((l) => isQualified(l.status)).length;
  const pickupBookings = leads.filter((l) => isBooking(l.status)).length;
  const completedPickups = leads.filter((l) => l.status === 'Pickup completed').length;
  const organicLeads = leads.filter(
    (l) => l.attribution.channelClassification === 'Organic Search'
  ).length;
  const liveFormLeadsCount = leads.filter(
    (l) => l.dataOrigin === 'VERIFIED_LIVE_FORM_SUBMISSION'
  ).length;
  const importedCsvLeadsCount = leads.filter(
    (l) => l.dataOrigin === 'IMPORTED_DESK_CSV'
  ).length;

  const cityRouteLookup: Record<NcrCityBucket, string[]> = {
    Delhi: ['/service-areas/delhi', '/service-areas/scooty-scrap-dealer-delhi', '/service-areas/mayapuri'],
    Noida: ['/service-areas/noida', '/service-areas/scooty-scrapping-noida'],
    'Greater Noida': ['/service-areas/greater-noida'],
    Ghaziabad: ['/service-areas/ghaziabad', '/service-areas/indirapuram'],
    Gurugram: ['/service-areas/gurugram', '/service-areas/scooty-scrapping-gurugram'],
    Faridabad: ['/service-areas/faridabad'],
  };

  const cityWiseBreakdown: CityWisePerformanceRow[] = SIX_NCR_CITIES.map((city) => {
    const cityLeads = leads.filter((l) => l.normalizedNcrCity === city);
    return {
      city,
      totalEnquiries: cityLeads.length,
      qualifiedLeads: cityLeads.filter((l) => isQualified(l.status)).length,
      pickupScheduledCount: cityLeads.filter((l) => l.status === 'Pickup scheduled').length,
      pickupCompletedCount: cityLeads.filter((l) => l.status === 'Pickup completed').length,
      organicEnquiries: cityLeads.filter(
        (l) => l.attribution.channelClassification === 'Organic Search'
      ).length,
      primaryServiceRoutes: cityRouteLookup[city],
    };
  });

  // Group by conversion landing page
  const pageMap = new Map<string, AttributedLeadRecord[]>();
  for (const lead of leads) {
    const path = lead.attribution.conversionLandingPage || '/';
    const arr = pageMap.get(path) || [];
    arr.push(lead);
    pageMap.set(path, arr);
  }

  const landingPageConversions: LandingPageConversionRow[] = Array.from(pageMap.entries())
    .map(([landingPagePath, pLeads]) => {
      const inv = COMPLETE_URL_INVENTORY.find((u) => u.path === landingPagePath);
      return {
        landingPagePath,
        pageGroup: inv?.group || 'Public Route',
        totalEnquiries: pLeads.length,
        qualifiedLeads: pLeads.filter((l) => isQualified(l.status)).length,
        completedPickups: pLeads.filter((l) => l.status === 'Pickup completed').length,
      };
    })
    .sort((a, b) => b.totalEnquiries - a.totalEnquiries);

  const channels: LeadChannelClassification[] = [
    'Organic Search',
    'Direct / Typed URL',
    'Paid Campaign (UTM / Ads)',
    'Social / Referral',
    'Imported Desk CSV',
  ];

  const leadSourceBreakdown: LeadSourcePerformanceRow[] = channels.map((channel) => {
    const cLeads = leads.filter((l) => l.attribution.channelClassification === channel);
    return {
      channel,
      totalEnquiries: cLeads.length,
      qualifiedLeads: cLeads.filter((l) => isQualified(l.status)).length,
      completedPickups: cLeads.filter((l) => l.status === 'Pickup completed').length,
    };
  });

  return {
    totalEnquiries,
    qualifiedLeads,
    pickupBookings,
    completedPickups,
    organicLeads,
    liveFormLeadsCount,
    importedCsvLeadsCount,
    cityWiseBreakdown,
    landingPageConversions,
    leadSourceBreakdown,
  };
}
