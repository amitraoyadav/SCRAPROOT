import React, { useMemo, useState } from 'react';
import {
  Search,
  MapPin,
  Link2,
  FileText,
  TrendingUp,
  Calendar,
  Gauge,
  Route,
  Copy,
  Check,
  AlertTriangle,
  ExternalLink,
  Trash2,
  Plus,
  CheckCircle2,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { GA4EventLogRecord } from '../config/finalSeoEngineData';
import { GscConnectionState } from '../config/phase15OrganicGrowthEngine';
import { AttributedLeadRecord } from '../config/phase16LeadBiEngine';
import { ImportedGscCoverageRow } from '../config/phase17LocalDominationEngine';
import {
  computePhase3GscSummary,
  PHASE_3_GBP_OPTIMIZATION_KIT,
  PHASE_3_COMPETITOR_BACKLINK_PROFILES,
  BacklinkOutreachCategory,
  runPhase3ContentAuthorityAudit,
  computePhase3ConversionFunnel,
  MonthlySeoSnapshotRecord,
  loadPhase3MonthlySnapshots,
  savePhase3MonthlySnapshot,
  deletePhase3MonthlySnapshot,
  PHASE_3_NINETY_DAY_GROWTH_PLAN,
} from '../config/phase3GrowthEngineData';
import {
  PHASE_31_GBP_REFINEMENT,
  PHASE_31_FAQ_SCHEMA_POLICY,
  runPhase31ModelCannibalizationAudit,
  BacklinkQualityRecord,
  SubmissionStatus,
  VerificationStatus,
  NapConsistencyStatus,
  DuplicateListingStatus,
  loadPhase31BacklinkQualityRecords,
  updatePhase31BacklinkQualityRecord,
  runPhase31Ga4PrivacyAudit,
  CWV_MONITORED_SURFACES,
  CwvSurfaceId,
  CwvLabBenchmarkRecord,
  evaluateCwvRating,
  loadPhase31CwvRumMap,
  loadPhase31CwvLabBenchmarks,
  savePhase31CwvLabBenchmark,
  deletePhase31CwvLabBenchmark,
  buildDefinitiveRouteInventory,
  DefinitiveRouteRecord,
} from '../config/phase31RefinementEngine';

interface Phase3GrowthCommandCenterProps {
  gscState: GscConnectionState;
  gscCoverageMap: Record<string, ImportedGscCoverageRow>;
  ga4Logs: GA4EventLogRecord[];
  leads: AttributedLeadRecord[];
  onNavigateCanonicalPath: (path: string) => void;
}

type Phase3TabId =
  | 'gsc'
  | 'local-gbp'
  | 'backlinks'
  | 'content'
  | 'conversion'
  | 'cwv'
  | 'routes'
  | 'monthly-90d';

const PHASE3_TABS: Array<{ id: Phase3TabId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'gsc', label: 'Search Console', icon: Search },
  { id: 'local-gbp', label: 'Local SEO & GBP', icon: MapPin },
  { id: 'backlinks', label: 'Backlink Quality', icon: Link2 },
  { id: 'content', label: 'Content & Models', icon: FileText },
  { id: 'conversion', label: 'GA4 Privacy & CRO', icon: TrendingUp },
  { id: 'cwv', label: 'Core Web Vitals', icon: Gauge },
  { id: 'routes', label: 'Route Inventory', icon: Route },
  { id: 'monthly-90d', label: '90-Day & Monthly', icon: Calendar },
];

const BACKLINK_CATEGORIES: Array<'All' | BacklinkOutreachCategory> = [
  'All',
  'Indian Business Directories',
  'Maps & Navigation Portals',
  'Delhi NCR Local & RWA Partners',
  'Recycling & Industrial Citations',
  'Automotive & Two-Wheeler Media',
];

const SUBMISSION_STATUS_OPTIONS: SubmissionStatus[] = [
  'Not Started',
  'Submitted',
  'Needs Update',
  'Rejected / Retry',
];

const VERIFICATION_STATUS_OPTIONS: VerificationStatus[] = [
  'Unverified',
  'Pending Verification',
  'Verified Live',
];

const NAP_CONSISTENCY_OPTIONS: NapConsistencyStatus[] = [
  'Not Checked',
  'Exact Match',
  'Mismatch — Fix Required',
];

const DUPLICATE_LISTING_OPTIONS: DuplicateListingStatus[] = [
  'Not Checked',
  'No Duplicate Found',
  'Duplicate Found — Merge/Suppress',
];

export const Phase3GrowthCommandCenter: React.FC<Phase3GrowthCommandCenterProps> = ({
  gscState,
  gscCoverageMap,
  ga4Logs,
  leads,
  onNavigateCanonicalPath,
}) => {
  const [activeTab, setActiveTab] = useState<Phase3TabId>('gsc');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Pillar 4 (Phase 3.1): Enhanced 12-Opportunity Backlink Quality Tracker
  const [backlinkRecords, setBacklinkRecords] = useState<BacklinkQualityRecord[]>(() =>
    loadPhase31BacklinkQualityRecords()
  );
  const [backlinkCategoryFilter, setBacklinkCategoryFilter] = useState<'All' | BacklinkOutreachCategory>('All');

  // Pillar 3 (Phase 3.1): Model Cannibalization Filter
  const [modelAuditFilter, setModelAuditFilter] = useState<'All' | 'Priority Transactional (14)' | 'Legacy Valuation Guide (23)'>('All');

  // Pillar 6 (Phase 3.1): Core Web Vitals RUM + Lighthouse Lab State
  const [cwvRumMap, setCwvRumMap] = useState(() => loadPhase31CwvRumMap());
  const [cwvLabList, setCwvLabList] = useState<CwvLabBenchmarkRecord[]>(() =>
    loadPhase31CwvLabBenchmarks()
  );
  const [labSurfaceId, setLabSurfaceId] = useState<CwvSurfaceId>('homepage');
  const [labToolSource, setLabToolSource] = useState<CwvLabBenchmarkRecord['toolSource']>(
    'PageSpeed Insights Mobile (Lab)'
  );
  const [labTestedUrl, setLabTestedUrl] = useState<string>('https://scraproot.com/');
  const [labLcpSec, setLabLcpSec] = useState<string>('');
  const [labInpMs, setLabInpMs] = useState<string>('');
  const [labCls, setLabCls] = useState<string>('');
  const [labTestedDate, setLabTestedDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [labFormError, setLabFormError] = useState<string | null>(null);

  // Pillar 7 (Phase 3.1): Definitive Route Inventory Filter
  const [routeClassFilter, setRouteClassFilter] = useState<'All' | DefinitiveRouteRecord['routeClass']>('All');
  const [routeSearch, setRouteSearch] = useState<string>('');

  // Pillar 6 (Phase 3): Monthly Historical Snapshot persistent state
  const [monthlySnapshots, setMonthlySnapshots] = useState<MonthlySeoSnapshotRecord[]>(() =>
    loadPhase3MonthlySnapshots()
  );
  const [monthLabel, setMonthLabel] = useState<string>(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });
  const [organicClicksInput, setOrganicClicksInput] = useState<string>('');
  const [impressionsInput, setImpressionsInput] = useState<string>('');
  const [avgPositionInput, setAvgPositionInput] = useState<string>('');
  const [indexedUrlsInput, setIndexedUrlsInput] = useState<string>('');
  const [nonIndexedUrlsInput, setNonIndexedUrlsInput] = useState<string>('');
  const [organicEnquiriesInput, setOrganicEnquiriesInput] = useState<string>('');
  const [monthlySpendInput, setMonthlySpendInput] = useState<string>('');
  const [topLandingPageInput, setTopLandingPageInput] = useState<string>('/');
  const [snapshotNotesInput, setSnapshotNotesInput] = useState<string>('');
  const [snapshotFormError, setSnapshotFormError] = useState<string | null>(null);

  const gscSummary = useMemo(
    () => computePhase3GscSummary(gscState, gscCoverageMap),
    [gscState, gscCoverageMap]
  );

  const contentAudit = useMemo(
    () => runPhase3ContentAuthorityAudit(gscState),
    [gscState]
  );

  const modelCannibalizationAudit = useMemo(() => runPhase31ModelCannibalizationAudit(), []);

  const conversionSummary = useMemo(
    () => computePhase3ConversionFunnel(ga4Logs, leads),
    [ga4Logs, leads]
  );

  const ga4PrivacyAudit = useMemo(
    () => runPhase31Ga4PrivacyAudit(ga4Logs, leads),
    [ga4Logs, leads]
  );

  const definitiveRoutes = useMemo(() => buildDefinitiveRouteInventory(), []);

  const filteredBacklinks = useMemo(
    () =>
      backlinkRecords.filter(
        (item) => backlinkCategoryFilter === 'All' || item.category === backlinkCategoryFilter
      ),
    [backlinkRecords, backlinkCategoryFilter]
  );

  const backlinkVerifiedCount = useMemo(
    () => backlinkRecords.filter((item) => item.verificationStatus === 'Verified Live').length,
    [backlinkRecords]
  );

  const filteredModelAuditRows = useMemo(
    () =>
      modelCannibalizationAudit.rows.filter(
        (r) => modelAuditFilter === 'All' || r.pageGroup === modelAuditFilter
      ),
    [modelCannibalizationAudit.rows, modelAuditFilter]
  );

  const filteredDefinitiveRoutes = useMemo(() => {
    const q = routeSearch.trim().toLowerCase();
    return definitiveRoutes.routes.filter((r) => {
      const classOk = routeClassFilter === 'All' || r.routeClass === routeClassFilter;
      const queryOk =
        !q ||
        r.pathOrRule.toLowerCase().includes(q) ||
        r.pageType.toLowerCase().includes(q) ||
        r.canonicalUrl.toLowerCase().includes(q);
      return classOk && queryOk;
    });
  }, [definitiveRoutes.routes, routeClassFilter, routeSearch]);

  const handleCopyText = (id: string, text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const handleBacklinkPatch = (
    id: string,
    patch: Parameters<typeof updatePhase31BacklinkQualityRecord>[1]
  ) => {
    setBacklinkRecords(updatePhase31BacklinkQualityRecord(id, patch));
  };

  const handleSaveLabBenchmark = (e: React.FormEvent) => {
    e.preventDefault();
    const lcpVal = Number(labLcpSec);
    const clsVal = Number(labCls);
    const inpVal = labInpMs.trim() === '' ? null : Number(labInpMs);

    if (
      !Number.isFinite(lcpVal) ||
      lcpVal <= 0 ||
      !Number.isFinite(clsVal) ||
      clsVal < 0 ||
      (inpVal !== null && (!Number.isFinite(inpVal) || inpVal < 0))
    ) {
      setLabFormError('Enter valid numeric Lighthouse/PSI metrics (LCP > 0, CLS >= 0, optional INP >= 0).');
      return;
    }
    setLabFormError(null);
    const updated = savePhase31CwvLabBenchmark({
      surfaceId: labSurfaceId,
      toolSource: labToolSource,
      testedUrl: labTestedUrl.trim() || 'https://scraproot.com/',
      lcpSeconds: lcpVal,
      inpMs: inpVal,
      cls: clsVal,
      testedDate: labTestedDate || new Date().toISOString().slice(0, 10),
    });
    setCwvLabList(updated);
    setLabLcpSec('');
    setLabInpMs('');
    setLabCls('');
  };

  const handleSaveMonthlySnapshot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}-\d{2}$/.test(monthLabel.trim())) {
      setSnapshotFormError('Enter month in YYYY-MM format (for example, 2026-12).');
      return;
    }

    const organicClicks = Number(organicClicksInput);
    const impressions = Number(impressionsInput);
    const avgPosition = Number(avgPositionInput);
    const indexedUrls = Number(indexedUrlsInput);
    const nonIndexedUrls = Number(nonIndexedUrlsInput);
    const organicEnquiries = Number(organicEnquiriesInput);
    const spendTrimmed = monthlySpendInput.trim();
    const monthlySeoSpendInr = spendTrimmed === '' ? null : Number(spendTrimmed);

    if (
      !Number.isFinite(organicClicks) ||
      organicClicks < 0 ||
      !Number.isFinite(impressions) ||
      impressions < 0 ||
      !Number.isFinite(avgPosition) ||
      avgPosition < 0 ||
      !Number.isFinite(indexedUrls) ||
      indexedUrls < 0 ||
      !Number.isFinite(nonIndexedUrls) ||
      nonIndexedUrls < 0 ||
      !Number.isFinite(organicEnquiries) ||
      organicEnquiries < 0 ||
      (monthlySeoSpendInr !== null && (!Number.isFinite(monthlySeoSpendInr) || monthlySeoSpendInr < 0))
    ) {
      setSnapshotFormError('All numeric fields must be valid non-negative numbers from your actual reports.');
      return;
    }

    setSnapshotFormError(null);
    const updated = savePhase3MonthlySnapshot({
      monthLabel: monthLabel.trim(),
      organicClicks,
      impressions,
      avgPosition,
      indexedUrls,
      nonIndexedUrls,
      organicEnquiries,
      monthlySeoSpendInr,
      topLandingPage: topLandingPageInput.trim() || '/',
      notes: snapshotNotesInput.trim(),
    });
    setMonthlySnapshots(updated);
    setOrganicClicksInput('');
    setImpressionsInput('');
    setAvgPositionInput('');
    setIndexedUrlsInput('');
    setNonIndexedUrlsInput('');
    setOrganicEnquiriesInput('');
    setMonthlySpendInput('');
    setSnapshotNotesInput('');
  };

  const formatNullableNum = (val: number | null, suffix = ''): string => {
    if (val === null) return '—';
    return `${val.toLocaleString('en-IN')}${suffix}`;
  };

  const ratingColor = (rating: ReturnType<typeof evaluateCwvRating>) => {
    if (rating === 'Good') return 'text-[#0D6838] bg-[#E5F6EC] border-[#CBE5D4]';
    if (rating === 'Needs Improvement') return 'text-amber-900 bg-amber-50 border-amber-200';
    if (rating === 'Poor') return 'text-red-800 bg-red-50 border-red-200';
    return 'text-slate-600 bg-slate-100 border-slate-200';
  };

  return (
    <section
      aria-label="Phase 3 & 3.1 SEO Quality, Local Acquisition, CWV and Route Reconciliation Command Center"
      className="bg-white rounded-2xl border border-[#CBE5D4] overflow-hidden"
    >
      {/* Header Bar */}
      <div className="bg-[#072318] text-white px-5 sm:px-7 py-5 border-b border-[#164A34]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <p className="font-mono-num text-[11px] font-bold tracking-widest uppercase text-[#C7F36B]">
              PHASE 3 &amp; 3.1 · SEO QUALITY, LOCAL ACQUISITION, CWV &amp; ROUTE GOVERNANCE
            </p>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              SCRAP ROOT Organic Growth &amp; Technical Quality Workspace
            </h2>
            <p className="text-xs text-white/75 leading-relaxed">
              Verified against live Search Console/CSV data, real browser Core Web Vitals, strict
              GA4 PII guardrails, Indian GBP taxonomy, differentiated model pages, and reconciled
              routing. Zero fabricated rankings, traffic counts, DR scores, or reviews.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left">
            <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2">
              <div className="text-[10px] uppercase tracking-wider text-white/60">Indexable</div>
              <div className="font-mono-num tabular-nums text-base font-bold text-[#C7F36B]">
                {definitiveRoutes.counts.indexableRoutes}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2">
              <div className="text-[10px] uppercase tracking-wider text-white/60">Redirects</div>
              <div className="font-mono-num tabular-nums text-base font-bold text-white">
                {definitiveRoutes.counts.pathRedirectRoutes + definitiveRoutes.counts.hostRedirectRules}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2">
              <div className="text-[10px] uppercase tracking-wider text-white/60">GA4 PII Leaks</div>
              <div className="font-mono-num tabular-nums text-base font-bold text-[#C7F36B]">
                {ga4PrivacyAudit.totalPiiLeaksDetected}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2">
              <div className="text-[10px] uppercase tracking-wider text-white/60">CRM Leads</div>
              <div className="font-mono-num tabular-nums text-base font-bold text-white">
                {conversionSummary.totalAttributedEnquiries}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Phase 3 and 3.1 Growth Modules"
          className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4"
        >
          {PHASE3_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-heading font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#C7F36B] text-[#072318]'
                    : 'bg-white/5 text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Body */}
      <div className="p-5 sm:p-7 space-y-6 bg-white text-[#072318]">
        {/* =================================================================
            TAB 1: LIVE GOOGLE SEARCH CONSOLE
           ================================================================= */}
        {activeTab === 'gsc' && (
          <div className="space-y-6">
            {!gscSummary.isConnected && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950">
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed space-y-1">
                  <p className="font-heading font-bold text-sm">
                    Search Console Not Connected Yet — Showing Zero Fabricated Metrics
                  </p>
                  <p>
                    Connect your verified <code className="font-mono-num bg-amber-100 px-1 rounded">sc-domain:scraproot.com</code>{' '}
                    property via OAuth or paste official Search Console CSV exports below to view
                    real impressions, clicks, CTR, average position, and Top 50 commercial queries.
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Indexed URLs', value: formatNullableNum(gscSummary.indexedUrls), sub: `of ${gscSummary.totalInventoryIndexable} indexable` },
                { label: 'Discovered Not Indexed', value: formatNullableNum(gscSummary.discoveredNotIndexed), sub: 'From GSC coverage CSV' },
                { label: 'Crawled Not Indexed', value: formatNullableNum(gscSummary.crawledNotIndexed), sub: 'From GSC coverage CSV' },
                { label: 'Excluded / Crawl Errors', value: formatNullableNum(gscSummary.crawlErrorsCount), sub: 'Check live GSC report' },
                { label: 'Total Impressions', value: formatNullableNum(gscSummary.totalImpressions), sub: gscSummary.dateRangeLabel },
                { label: 'Total Clicks', value: formatNullableNum(gscSummary.totalClicks), sub: gscSummary.dateRangeLabel },
                { label: 'Average CTR', value: formatNullableNum(gscSummary.avgCtrPercent, '%'), sub: 'Clicks / Impressions' },
                { label: 'Average Position', value: formatNullableNum(gscSummary.avgPosition), sub: 'Lower is stronger' },
              ].map((kpi) => (
                <div key={kpi.label} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70">
                  <div className="text-[11px] font-semibold text-slate-600">{kpi.label}</div>
                  <div className="font-mono-num tabular-nums text-xl font-extrabold text-[#072318] mt-1">
                    {kpi.value}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{kpi.sub}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-[#CBE5D4] bg-[#F4FAF6] space-y-1">
                <div className="text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#0D6838]">
                  Sitemap Processing Status
                </div>
                <p className="text-sm font-heading font-bold text-[#072318]">
                  {gscSummary.sitemapProcessingStatus}
                </p>
                <p className="text-xs text-slate-600">
                  Canonical sitemap: <code className="font-mono-num">https://scraproot.com/sitemap.xml</code>{' '}
                  ({gscSummary.sitemapUrlsCount} indexable routes, HTTP 200 verified).
                </p>
              </div>
              <div className="p-4 rounded-xl border border-[#CBE5D4] bg-[#F4FAF6] space-y-1">
                <div className="text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#0D6838]">
                  Mobile Usability &amp; Static HTML Readiness
                </div>
                <p className="text-sm font-heading font-bold text-[#072318]">
                  {gscSummary.mobileUsabilityStatus}
                </p>
                <p className="text-xs text-slate-600">
                  Static prerender delivers H1, metadata, self-referencing <code className="font-mono-num">.com</code>{' '}
                  canonicals, and clean Organization/LocalBusiness/Service/BreadcrumbList JSON-LD.
                </p>
              </div>
            </div>

            {/* Top 50 Queries & Top Landing Pages */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="font-heading text-sm font-extrabold text-[#072318]">
                  Top 50 Commercial Queries ({gscSummary.top50CommercialQueries.length})
                </h3>
                {gscSummary.top50CommercialQueries.length === 0 ? (
                  <div className="p-4 rounded-xl border border-dashed border-slate-300 text-xs text-slate-600">
                    No real Search Console query rows imported yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-80">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <th className="py-2 px-3 font-semibold">Query</th>
                          <th className="py-2 px-3 font-semibold text-right">Impr</th>
                          <th className="py-2 px-3 font-semibold text-right">Clicks</th>
                          <th className="py-2 px-3 font-semibold text-right">Pos</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {gscSummary.top50CommercialQueries.map((row, idx) => (
                          <tr key={`${row.query}-${idx}`}>
                            <td className="py-1.5 px-3 font-medium">{row.query}</td>
                            <td className="py-1.5 px-3 font-mono-num tabular-nums text-right">{row.impressions}</td>
                            <td className="py-1.5 px-3 font-mono-num tabular-nums text-right font-semibold text-[#0D6838]">{row.clicks}</td>
                            <td className="py-1.5 px-3 font-mono-num tabular-nums text-right">{row.position.toFixed(1)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="font-heading text-sm font-extrabold text-[#072318]">
                  Top Organic Landing Pages ({gscSummary.topLandingPages.length})
                </h3>
                {gscSummary.topLandingPages.length === 0 ? (
                  <div className="p-4 rounded-xl border border-dashed border-slate-300 text-xs text-slate-600">
                    No real Search Console landing page rows imported yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-80">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <th className="py-2 px-3 font-semibold">Page</th>
                          <th className="py-2 px-3 font-semibold text-right">Impr</th>
                          <th className="py-2 px-3 font-semibold text-right">Clicks</th>
                          <th className="py-2 px-3 font-semibold text-right">CTR</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {gscSummary.topLandingPages.map((row) => (
                          <tr key={row.pagePath}>
                            <td className="py-1.5 px-3">
                              <button
                                type="button"
                                onClick={() => onNavigateCanonicalPath(row.pagePath)}
                                className="font-mono-num text-[#0D6838] hover:underline cursor-pointer text-left"
                              >
                                {row.pagePath}
                              </button>
                            </td>
                            <td className="py-1.5 px-3 font-mono-num tabular-nums text-right">{row.impressions}</td>
                            <td className="py-1.5 px-3 font-mono-num tabular-nums text-right font-semibold text-[#0D6838]">{row.clicks}</td>
                            <td className="py-1.5 px-3 font-mono-num tabular-nums text-right">{row.ctr.toFixed(2)}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 2: LOCAL SEO & GOOGLE BUSINESS PROFILE (PHASE 3.1 REFINED)
           ================================================================= */}
        {activeTab === 'local-gbp' && (
          <div className="space-y-6">
            {/* Verified NAP + Indian GBP Category Refinement */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl border border-[#CBE5D4] bg-[#F4FAF6] space-y-3">
                <div className="text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#0D6838]">
                  Single Genuine Business Location (Verified NAP)
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
                  <div>
                    <dt className="text-slate-500">Business Name</dt>
                    <dd className="font-bold text-[#072318]">{PHASE_31_GBP_REFINEMENT.verifiedBusinessIdentity.businessName}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Phone / WhatsApp</dt>
                    <dd className="font-mono-num font-bold text-[#072318]">{PHASE_31_GBP_REFINEMENT.verifiedBusinessIdentity.phone}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-slate-500">Address</dt>
                    <dd className="font-bold text-[#072318]">{PHASE_31_GBP_REFINEMENT.verifiedBusinessIdentity.address}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-slate-500">Website</dt>
                    <dd className="font-mono-num text-[#0D6838]">{PHASE_31_GBP_REFINEMENT.verifiedBusinessIdentity.website}</dd>
                  </div>
                </dl>
                <p className="text-[11px] text-slate-600 leading-relaxed border-t border-[#CBE5D4] pt-2">
                  {PHASE_31_GBP_REFINEMENT.verifiedBusinessIdentity.singleLocationPolicy}
                </p>
              </div>

              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                <div className="text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#0D6838]">
                  Verified Indian GBP Category Taxonomy (Phase 3.1 Refined)
                </div>
                <div className="text-xs space-y-2">
                  <div>
                    <span className="text-slate-500">Primary Category: </span>
                    <span className="font-bold text-[#072318]">
                      {PHASE_31_GBP_REFINEMENT.categoryConfiguration.primaryCategory}
                    </span>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      {PHASE_31_GBP_REFINEMENT.categoryConfiguration.primaryRationale}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-slate-500 font-semibold">Relevant Secondary Categories (3):</div>
                    {PHASE_31_GBP_REFINEMENT.categoryConfiguration.secondaryCategories.map((sc) => (
                      <div key={sc.category} className="text-[11px] text-slate-700">
                        <strong className="text-[#072318]">{sc.category}:</strong> {sc.relevance}
                      </div>
                    ))}
                  </div>
                  <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-900 text-[11px]">
                    <strong>Removed Category:</strong>{' '}
                    {PHASE_31_GBP_REFINEMENT.categoryConfiguration.removedCategories[0].category} —{' '}
                    {PHASE_31_GBP_REFINEMENT.categoryConfiguration.removedCategories[0].reasonRemoved}
                  </div>
                </div>
              </div>
            </div>

            {/* Address-Display Eligibility (Storefront vs Service-Area Office) */}
            <div className="p-5 rounded-xl border border-amber-200 bg-amber-50/70 space-y-3">
              <div className="flex items-center gap-2 text-xs font-heading font-extrabold text-amber-950">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>GBP Address-Display Eligibility Check — E-114, Mayapuri, New Delhi</span>
              </div>
              <p className="text-xs text-amber-950/90">
                {PHASE_31_GBP_REFINEMENT.addressDisplayEligibility.ownerConfirmationRequired}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-lg bg-white border border-amber-200 space-y-1.5">
                  <div className="font-heading font-bold text-[#0D6838]">
                    Option A: Staffed Customer-Facing Facility (Hybrid Storefront + SAB)
                  </div>
                  {PHASE_31_GBP_REFINEMENT.addressDisplayEligibility.hybridStorefrontRules.map((r) => (
                    <p key={r} className="text-slate-700 leading-relaxed">{r}</p>
                  ))}
                </div>
                <div className="p-3.5 rounded-lg bg-white border border-amber-200 space-y-1.5">
                  <div className="font-heading font-bold text-[#072318]">
                    Option B: Dispatch / Admin Office Only (Service-Area Business)
                  </div>
                  {PHASE_31_GBP_REFINEMENT.addressDisplayEligibility.serviceAreaOnlyRules.map((r) => (
                    <p key={r} className="text-slate-700 leading-relaxed">{r}</p>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-amber-900">
                <strong>Opening Hours &amp; Authorization Guardrail:</strong> {PHASE_3_GBP_OPTIMIZATION_KIT.openingHoursNote}
              </p>
            </div>

            {/* 750-Char GBP Description */}
            <div className="p-5 rounded-xl border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-sm font-extrabold text-[#072318]">
                  GBP Business Description ({PHASE_3_GBP_OPTIMIZATION_KIT.gbpDescription750Chars.length} / 750 chars)
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText('gbp-desc', PHASE_3_GBP_OPTIMIZATION_KIT.gbpDescription750Chars)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D6838] text-white text-xs font-heading font-bold cursor-pointer hover:bg-[#0A522C]"
                >
                  {copiedId === 'gbp-desc' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'gbp-desc' ? 'Copied' : 'Copy Description'}</span>
                </button>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                {PHASE_3_GBP_OPTIMIZATION_KIT.gbpDescription750Chars}
              </p>
            </div>

            {/* 12 Service Areas Validation Table */}
            <div className="space-y-2.5">
              <h3 className="font-heading text-sm font-extrabold text-[#072318]">
                12 Delhi NCR Service Areas (Retain Only Confirmed Active Dispatch Zones)
              </h3>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2 px-3 font-semibold">Service Area</th>
                      <th className="py-2 px-3 font-semibold">Google 2-Hr Radius Check</th>
                      <th className="py-2 px-3 font-semibold">Operational Confirmation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {PHASE_31_GBP_REFINEMENT.serviceAreasValidation.map((sa) => (
                      <tr key={sa.area}>
                        <td className="py-2 px-3 font-semibold text-[#072318]">{sa.area}</td>
                        <td className="py-2 px-3 text-slate-600">{sa.driveRadiusCheck}</td>
                        <td className="py-2 px-3 font-mono-num text-[11px] text-[#0D6838]">{sa.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Review Templates */}
            <div className="space-y-2.5">
              <h3 className="font-heading text-sm font-extrabold text-[#072318]">
                Genuine Post-Pickup Review Response Templates ({PHASE_3_GBP_OPTIMIZATION_KIT.reviewResponseTemplates.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PHASE_3_GBP_OPTIMIZATION_KIT.reviewResponseTemplates.map((tpl) => (
                  <div key={tpl.id} className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-heading text-xs font-extrabold text-[#072318]">{tpl.scenario}</h4>
                      <button
                        type="button"
                        onClick={() => handleCopyText(tpl.id, tpl.templateText)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 text-[11px] font-semibold text-[#0D6838] hover:bg-[#F4FAF6] cursor-pointer shrink-0"
                      >
                        {copiedId === tpl.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === tpl.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{tpl.templateText}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 3: ENHANCED 12-OPPORTUNITY BACKLINK QUALITY TRACKER (8 FIELDS)
           ================================================================= */}
        {activeTab === 'backlinks' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PHASE_3_COMPETITOR_BACKLINK_PROFILES.map((comp) => (
                <div key={comp.domain} className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                    <span className="font-mono-num text-sm font-extrabold text-[#072318]">{comp.domain}</span>
                    <span className="text-[11px] text-slate-500">{comp.directoriesObserved.join(', ')}</span>
                  </div>
                  <p className="text-xs text-slate-700">{comp.observedBacklinkFootprint}</p>
                  <p className="text-[11px] text-slate-500 italic">{comp.verificationNote}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-heading text-base font-extrabold text-[#072318]">
                    12-Opportunity Ethical Backlink &amp; Citation Quality Tracker ({backlinkVerifiedCount} / {backlinkRecords.length} Verified Live)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Tracks Domain Relevance, Business Legitimacy, Listing URL, Submission Status,
                    Verification Status, NAP Consistency, Duplicate Listing Detection, and Follow-Up
                    Date. Zero fabricated DR/DA or spam links.
                  </p>
                </div>
                <select
                  aria-label="Filter backlink category"
                  value={backlinkCategoryFilter}
                  onChange={(e) => setBacklinkCategoryFilter(e.target.value as 'All' | BacklinkOutreachCategory)}
                  className="text-xs border border-slate-300 rounded-lg px-3 py-1.5 bg-white text-[#072318] font-medium"
                >
                  {BACKLINK_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-3">
                {filteredBacklinks.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-0.5 max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-heading text-sm font-extrabold text-[#072318]">
                            {item.platformName}
                          </h4>
                          <span className="font-mono-num text-[10px] font-bold text-[#0D6838]">
                            {item.priority}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">
                          <strong>Domain Relevance:</strong> {item.domainRelevance} ·{' '}
                          <strong>Target:</strong>{' '}
                          <code className="font-mono-num text-[11px]">
                            {item.targetUrlOnScrapRoot.replace('https://scraproot.com', '') || '/'}
                          </code>
                        </p>
                        <p className="text-[11px] text-slate-600">
                          <strong>Business Legitimacy:</strong> {item.businessLegitimacy}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 text-xs">
                      <label className="block lg:col-span-2">
                        <span className="text-[11px] font-semibold text-slate-600">Listing URL</span>
                        <input
                          type="url"
                          value={item.listingUrl}
                          onChange={(e) => handleBacklinkPatch(item.id, { listingUrl: e.target.value })}
                          placeholder="https://..."
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num text-xs"
                        />
                      </label>

                      <label className="block">
                        <span className="text-[11px] font-semibold text-slate-600">Submission</span>
                        <select
                          value={item.submissionStatus}
                          onChange={(e) =>
                            handleBacklinkPatch(item.id, {
                              submissionStatus: e.target.value as SubmissionStatus,
                            })
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                        >
                          {SUBMISSION_STATUS_OPTIONS.map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-[11px] font-semibold text-slate-600">Verification</span>
                        <select
                          value={item.verificationStatus}
                          onChange={(e) =>
                            handleBacklinkPatch(item.id, {
                              verificationStatus: e.target.value as VerificationStatus,
                            })
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                        >
                          {VERIFICATION_STATUS_OPTIONS.map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-[11px] font-semibold text-slate-600">NAP Match</span>
                        <select
                          value={item.napConsistency}
                          onChange={(e) =>
                            handleBacklinkPatch(item.id, {
                              napConsistency: e.target.value as NapConsistencyStatus,
                            })
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                        >
                          {NAP_CONSISTENCY_OPTIONS.map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-[11px] font-semibold text-slate-600">Follow-Up Date</span>
                        <input
                          type="date"
                          value={item.followUpDate}
                          onChange={(e) => handleBacklinkPatch(item.id, { followUpDate: e.target.value })}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono-num text-xs"
                        />
                      </label>

                      <label className="block sm:col-span-2 lg:col-span-6">
                        <span className="text-[11px] font-semibold text-slate-600">Duplicate Listing Detection</span>
                        <select
                          value={item.duplicateListingStatus}
                          onChange={(e) =>
                            handleBacklinkPatch(item.id, {
                              duplicateListingStatus: e.target.value as DuplicateListingStatus,
                            })
                          }
                          className="mt-1 w-full sm:w-80 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        >
                          {DUPLICATE_LISTING_OPTIONS.map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 4: CONTENT AUTHORITY, FAQ SCHEMA POLICY & 37-MODEL CANNIBALIZATION AUDIT
           ================================================================= */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            {/* FAQ Structured Data Policy Card */}
            <div className="p-5 rounded-xl border border-[#CBE5D4] bg-[#F4FAF6] space-y-2">
              <div className="flex items-center gap-2 font-heading text-sm font-extrabold text-[#072318]">
                <ShieldCheck className="w-4 h-4 text-[#0D6838]" />
                <span>FAQ Structured Data Refinement (Aligned with Current Google Search Policy)</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {PHASE_31_FAQ_SCHEMA_POLICY.googlePolicyNote}
              </p>
              <div className="text-xs text-slate-700 space-y-1 pt-1">
                <div>
                  <strong>Visible FAQs:</strong> {PHASE_31_FAQ_SCHEMA_POLICY.visibleFaqStatus}
                </div>
                <div>
                  <strong>Active Schemas Retained:</strong>{' '}
                  {PHASE_31_FAQ_SCHEMA_POLICY.retainedSchemas.join(' · ')}
                </div>
                <div>
                  <strong>Removed Deprecated Markup:</strong> {PHASE_31_FAQ_SCHEMA_POLICY.removedMarkup}
                </div>
              </div>
            </div>

            {/* 14 Priority + 23 Legacy Model Cannibalization Audit */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-heading text-base font-extrabold text-[#072318]">
                    Complete 37-Route Model Cannibalization Audit ({modelCannibalizationAudit.priorityCount} Priority + {modelCannibalizationAudit.legacyCount} Legacy /models/*)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Duplicate titles: <strong className="font-mono-num">{modelCannibalizationAudit.duplicateTitleCount}</strong> ·
                    Duplicate H1s: <strong className="font-mono-num">{modelCannibalizationAudit.duplicateH1Count}</strong> ·
                    Differentiated overlapping pairs: <strong className="font-mono-num">{modelCannibalizationAudit.differentiatedPairsCount}</strong> ·
                    Standalone legacy models: <strong className="font-mono-num">{modelCannibalizationAudit.standaloneLegacyCount}</strong>
                  </p>
                </div>
                <select
                  aria-label="Filter model audit group"
                  value={modelAuditFilter}
                  onChange={(e) => setModelAuditFilter(e.target.value as typeof modelAuditFilter)}
                  className="text-xs border border-slate-300 rounded-lg px-3 py-1.5 bg-white text-[#072318] font-medium"
                >
                  <option value="All">All 37 Model Pages</option>
                  <option value="Priority Transactional (14)">14 Priority Transactional Pages</option>
                  <option value="Legacy Valuation Guide (23)">23 Legacy /models/* Valuation Guides</option>
                </select>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-[420px]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-3 font-semibold">Route &amp; Paired Link</th>
                      <th className="py-2.5 px-3 font-semibold">Search Intent</th>
                      <th className="py-2.5 px-3 font-semibold">Unique Title (Chars)</th>
                      <th className="py-2.5 px-3 font-semibold">Checks</th>
                      <th className="py-2.5 px-3 font-semibold">Decision</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredModelAuditRows.map((row) => (
                      <tr key={row.path} className="hover:bg-slate-50/70 align-top">
                        <td className="py-2 px-3 space-y-0.5">
                          <button
                            type="button"
                            onClick={() => onNavigateCanonicalPath(row.path)}
                            className="font-mono-num text-[#0D6838] font-semibold hover:underline cursor-pointer text-left"
                          >
                            {row.path}
                          </button>
                          {row.pairedRoute && (
                            <div className="text-[11px] text-slate-500">
                              Paired: <code className="font-mono-num">{row.pairedRoute}</code>
                            </div>
                          )}
                        </td>
                        <td className="py-2 px-3 text-slate-700">{row.searchIntent}</td>
                        <td className="py-2 px-3 max-w-xs">
                          <div className="font-medium text-[#072318]">{row.seoTitle}</div>
                          <div className="font-mono-num text-[11px] text-slate-500">
                            {row.titleLength} chars · H1 unique: {row.uniqueH1 ? 'Yes' : 'No'}
                          </div>
                        </td>
                        <td className="py-2 px-3 font-mono-num text-[11px] text-[#0D6838] whitespace-nowrap">
                          {row.uniqueTitle && row.uniqueH1 && row.isIndexable ? 'PASS (.com / 200)' : 'REVIEW'}
                        </td>
                        <td className="py-2 px-3 text-slate-600 max-w-xs">{row.consolidationDecision}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 7 Prioritized Editorial Upgrades */}
            <div className="space-y-3">
              <h3 className="font-heading text-sm font-extrabold text-[#072318]">
                7 Prioritized Editorial Upgrade Briefs (Upgrade Existing Pages — Zero Duplicate Clones)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {contentAudit.editorialRoadmap.map((brief) => (
                  <div key={brief.id} className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-num text-[11px] font-bold text-[#0D6838]">
                        {brief.priority} · {brief.actionType}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigateCanonicalPath(brief.targetUrl)}
                        className="inline-flex items-center gap-1 font-mono-num text-[11px] text-[#0D6838] hover:underline cursor-pointer"
                      >
                        <span>{brief.targetUrl}</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                    <h4 className="font-heading text-xs font-extrabold text-[#072318]">{brief.topicCluster}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{brief.editorialAngle}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 5: GA4 PRIVACY AUDIT & ORGANIC CONVERSION FUNNEL
           ================================================================= */}
        {activeTab === 'conversion' && (
          <div className="space-y-6">
            {/* GA4 Privacy Audit Banner */}
            <div className="p-5 rounded-xl border border-[#CBE5D4] bg-[#F4FAF6] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-heading text-sm font-extrabold text-[#072318]">
                  <ShieldCheck className="w-4 h-4 text-[#0D6838]" />
                  <span>GA4 Privacy &amp; 6-Event PII-Leak Verification Audit</span>
                </div>
                <span className="font-mono-num text-xs font-bold text-[#0D6838]">
                  {ga4PrivacyAudit.totalPiiLeaksDetected} PII Leaks Across {ga4PrivacyAudit.totalLoggedEventsAudited} Audited Events
                </span>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-700">
                {ga4PrivacyAudit.piiGuardrailsActive.map((g) => (
                  <li key={g} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0D6838] shrink-0 mt-0.5" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
              <div className="overflow-x-auto border border-[#CBE5D4] rounded-xl bg-white">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2 px-3 font-semibold">Funnel Event</th>
                      <th className="py-2 px-3 font-semibold">Role</th>
                      <th className="py-2 px-3 font-semibold">Allowlisted Non-PII Parameters</th>
                      <th className="py-2 px-3 font-semibold text-right">Session Events</th>
                      <th className="py-2 px-3 font-semibold text-right">Privacy Audit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ga4PrivacyAudit.eventsAudit.map((ev) => (
                      <tr key={ev.eventName}>
                        <td className="py-2 px-3 font-mono-num font-bold text-[#072318]">{ev.eventName}</td>
                        <td className="py-2 px-3 text-slate-700">{ev.funnelRole}</td>
                        <td className="py-2 px-3 font-mono-num text-[11px] text-slate-600">{ev.allowedParamsSummary}</td>
                        <td className="py-2 px-3 font-mono-num tabular-nums text-right">{ev.observedCount}</td>
                        <td className="py-2 px-3 font-mono-num text-[11px] text-right font-bold text-[#0D6838]">
                          {ev.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 6-Event Funnel Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: 'WhatsApp Clicks', value: conversionSummary.totalWhatsappClicks },
                { label: 'Phone Clicks', value: conversionSummary.totalPhoneClicks },
                { label: 'Selector Uses', value: conversionSummary.totalSelectorInteractions },
                { label: 'Location Selects', value: conversionSummary.totalLocationSelections },
                {
                  label: 'Form Completion',
                  value:
                    conversionSummary.formCompletionRatePercent !== null
                      ? `${conversionSummary.formCompletionRatePercent}%`
                      : '—',
                },
                {
                  label: 'CRM Leads / Done',
                  value: `${conversionSummary.totalAttributedEnquiries} / ${conversionSummary.totalCompletedPickups}`,
                },
              ].map((card) => (
                <div key={card.label} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70">
                  <div className="text-[11px] font-semibold text-slate-600">{card.label}</div>
                  <div className="font-mono-num tabular-nums text-xl font-extrabold text-[#072318] mt-1">
                    {card.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Landing-Page Conversion Attribution Table */}
            <div className="space-y-2">
              <h3 className="font-heading text-sm font-extrabold text-[#072318]">
                Aggregated Landing-Page Conversion Attribution (Privacy-Safe)
              </h3>
              {conversionSummary.byLandingPage.length === 0 ? (
                <div className="p-4 rounded-xl border border-dashed border-slate-300 text-xs text-slate-600">
                  No browser conversion events recorded yet in this session.
                </div>
              ) : (
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <th className="py-2 px-3 font-semibold">Landing Page</th>
                        <th className="py-2 px-3 font-semibold text-right">WhatsApp</th>
                        <th className="py-2 px-3 font-semibold text-right">Phone</th>
                        <th className="py-2 px-3 font-semibold text-right">Selector</th>
                        <th className="py-2 px-3 font-semibold text-right">Area</th>
                        <th className="py-2 px-3 font-semibold text-right">Submits</th>
                        <th className="py-2 px-3 font-semibold text-right">CRM Leads / Done</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {conversionSummary.byLandingPage.map((row) => (
                        <tr key={row.pagePath}>
                          <td className="py-2 px-3 font-mono-num text-[#0D6838]">{row.pagePath}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{row.whatsappClicks}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{row.phoneClicks}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{row.selectorInteractions}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{row.locationSelections}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{row.quoteSubmissions}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right font-bold text-[#0D6838]">
                            {row.attributedEnquiries} / {row.completedPickups}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 6: CORE WEB VITALS MONITOR (REAL-USER RUM VS LIGHTHOUSE LAB)
           ================================================================= */}
        {activeTab === 'cwv' && (
          <div className="space-y-6">
            {/* Targets Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { metric: 'LCP Target', goal: '≤ 2.5s (2,500ms)', note: 'Largest Contentful Paint (Hero / Model Header)' },
                { metric: 'INP Target', goal: '≤ 200ms', note: 'Interaction to Next Paint (Selector & Quote Form)' },
                { metric: 'CLS Target', goal: '≤ 0.10', note: 'Cumulative Layout Shift (Zero Visual Jumps)' },
              ].map((t) => (
                <div key={t.metric} className="p-4 rounded-xl border border-[#CBE5D4] bg-[#F4FAF6]">
                  <div className="text-[11px] font-mono-num font-bold uppercase text-[#0D6838]">{t.metric}</div>
                  <div className="font-mono-num tabular-nums text-xl font-extrabold text-[#072318] mt-1">{t.goal}</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">{t.note}</div>
                </div>
              ))}
            </div>

            {/* Section A: Real-User Data (Browser Session RUM) */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-heading text-base font-extrabold text-[#072318]">
                    1. Real-User Field Telemetry (Browser Session PerformanceObserver RUM)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Measured strictly from real browser visits across the 5 target surfaces. Distinct
                    from Lighthouse Lab tests and Google Search Console 28-day CrUX origin p75 reports.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCwvRumMap(loadPhase31CwvRumMap())}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-[#072318] hover:bg-slate-50 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh Session RUM</span>
                </button>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2.5 px-3 font-semibold">Monitored Surface</th>
                      <th className="py-2.5 px-3 font-semibold text-right">LCP (≤ 2.5s)</th>
                      <th className="py-2.5 px-3 font-semibold text-right">INP (≤ 200ms)</th>
                      <th className="py-2.5 px-3 font-semibold text-right">CLS (≤ 0.10)</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Samples</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Open Surface</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {CWV_MONITORED_SURFACES.map((surface) => {
                      const rec = cwvRumMap[surface.id];
                      const lcpRating = evaluateCwvRating('lcp', rec.lcpMs);
                      const inpRating = evaluateCwvRating('inp', rec.inpMs);
                      const clsRating = evaluateCwvRating('cls', rec.cls);
                      return (
                        <tr key={surface.id}>
                          <td className="py-2.5 px-3">
                            <div className="font-heading font-bold text-[#072318]">{surface.label}</div>
                            <div className="font-mono-num text-[11px] text-slate-500">
                              {rec.lastPath || surface.samplePath}
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <span className={`inline-block font-mono-num tabular-nums px-2 py-0.5 rounded border text-[11px] font-bold ${ratingColor(lcpRating)}`}>
                              {rec.lcpMs !== null ? `${(rec.lcpMs / 1000).toFixed(2)}s` : 'Awaiting visit'}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <span className={`inline-block font-mono-num tabular-nums px-2 py-0.5 rounded border text-[11px] font-bold ${ratingColor(inpRating)}`}>
                              {rec.inpMs !== null ? `${rec.inpMs}ms` : 'Awaiting input'}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <span className={`inline-block font-mono-num tabular-nums px-2 py-0.5 rounded border text-[11px] font-bold ${ratingColor(clsRating)}`}>
                              {rec.cls !== null ? rec.cls.toFixed(3) : 'Awaiting visit'}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-mono-num tabular-nums text-right text-slate-600">
                            {rec.sampleCount}
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => onNavigateCanonicalPath(surface.samplePath.split('#')[0] || '/')}
                              className="font-mono-num text-[11px] font-semibold text-[#0D6838] hover:underline cursor-pointer"
                            >
                              Test Route →
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section B: Lighthouse / PageSpeed Insights Lab Results (Strictly Separated) */}
            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-4">
              <div>
                <h3 className="font-heading text-base font-extrabold text-[#072318]">
                  2. Lighthouse / PageSpeed Insights Lab Benchmarks (Synthetic — Separate from Real-User Data)
                </h3>
                <p className="text-xs text-slate-600">
                  Log real PageSpeed Insights or Chrome DevTools Lighthouse Mobile lab runs here after
                  deploying to production. Lab results use throttled synthetic simulation and are
                  never mixed with real-user RUM/CrUX metrics above.
                </p>
              </div>

              <form onSubmit={handleSaveLabBenchmark} className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <label className="block">
                  <span className="font-semibold text-slate-700">Surface</span>
                  <select
                    value={labSurfaceId}
                    onChange={(e) => setLabSurfaceId(e.target.value as CwvSurfaceId)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5"
                  >
                    {CWV_MONITORED_SURFACES.map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="font-semibold text-slate-700">Tool Source</span>
                  <select
                    value={labToolSource}
                    onChange={(e) => setLabToolSource(e.target.value as CwvLabBenchmarkRecord['toolSource'])}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5"
                  >
                    <option value="PageSpeed Insights Mobile (Lab)">PageSpeed Insights Mobile (Lab)</option>
                    <option value="Chrome DevTools Lighthouse Mobile (Lab)">Chrome DevTools Lighthouse Mobile (Lab)</option>
                  </select>
                </label>
                <label className="block col-span-2">
                  <span className="font-semibold text-slate-700">Tested Live URL</span>
                  <input
                    type="url"
                    value={labTestedUrl}
                    onChange={(e) => setLabTestedUrl(e.target.value)}
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num"
                  />
                </label>
                <label className="block">
                  <span className="font-semibold text-slate-700">Lab LCP (sec)</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0.1"
                    value={labLcpSec}
                    onChange={(e) => setLabLcpSec(e.target.value)}
                    placeholder="1.85"
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num"
                  />
                </label>
                <label className="block">
                  <span className="font-semibold text-slate-700">TBT / INP (ms, opt)</span>
                  <input
                    type="number"
                    min="0"
                    value={labInpMs}
                    onChange={(e) => setLabInpMs(e.target.value)}
                    placeholder="110"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num"
                  />
                </label>
                <label className="block">
                  <span className="font-semibold text-slate-700">Lab CLS</span>
                  <input
                    type="number"
                    step="0.001"
                    min="0"
                    value={labCls}
                    onChange={(e) => setLabCls(e.target.value)}
                    placeholder="0.02"
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num"
                  />
                </label>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0D6838] text-white font-heading font-bold hover:bg-[#0A522C] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Log Lab Run</span>
                  </button>
                </div>
                {labFormError && <p className="col-span-full text-red-700 font-semibold">{labFormError}</p>}
              </form>

              {cwvLabList.length > 0 && (
                <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <th className="py-2 px-3 font-semibold">Date &amp; Source</th>
                        <th className="py-2 px-3 font-semibold">URL</th>
                        <th className="py-2 px-3 font-semibold text-right">Lab LCP</th>
                        <th className="py-2 px-3 font-semibold text-right">Lab INP/TBT</th>
                        <th className="py-2 px-3 font-semibold text-right">Lab CLS</th>
                        <th className="py-2 px-3 font-semibold text-right">Del</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {cwvLabList.map((entry) => (
                        <tr key={entry.id}>
                          <td className="py-2 px-3">
                            <div className="font-mono-num font-bold">{entry.testedDate}</div>
                            <div className="text-[11px] text-slate-500">{entry.toolSource}</div>
                          </td>
                          <td className="py-2 px-3 font-mono-num text-[11px]">{entry.testedUrl}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{entry.lcpSeconds.toFixed(2)}s</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">
                            {entry.inpMs !== null ? `${entry.inpMs}ms` : '—'}
                          </td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{entry.cls.toFixed(3)}</td>
                          <td className="py-2 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => setCwvLabList(deletePhase31CwvLabBenchmark(entry.id))}
                              className="p-1 text-slate-400 hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 7: DEFINITIVE ROUTE INVENTORY RECONCILIATION (98/111/120/122)
           ================================================================= */}
        {activeTab === 'routes' && (
          <div className="space-y-6">
            {/* Reconciliation History Explaining 98 -> 111 -> 120 -> 122 -> 150 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {definitiveRoutes.reconciliationHistory.map((item) => (
                <div key={item.milestone} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1">
                  <div className="font-mono-num tabular-nums text-2xl font-extrabold text-[#0D6838]">
                    {item.count}
                  </div>
                  <div className="font-heading text-xs font-extrabold text-[#072318]">{item.milestone}</div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{item.breakdown}</p>
                </div>
              ))}
            </div>

            {/* Sitemap & Canonical Integrity Strip */}
            <div className="p-4 rounded-xl border border-[#CBE5D4] bg-[#F4FAF6] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <div className="font-heading font-extrabold text-[#072318]">
                  Definitive Route Reconciliation: {definitiveRoutes.counts.indexableRoutes} Indexable ·{' '}
                  {definitiveRoutes.counts.sitemapRoutes} in Sitemap · {definitiveRoutes.counts.noindexRoutes} Noindex ·{' '}
                  {definitiveRoutes.counts.pathRedirectRoutes} Path Redirects · {definitiveRoutes.counts.hostRedirectRules} Host Redirects
                </div>
                <p className="text-slate-600">
                  Every sitemap URL verified HTTP 200, indexable, and self-referencing canonical on{' '}
                  <code className="font-mono-num">https://scraproot.com</code>.
                </p>
              </div>
              <span className="font-mono-num font-bold text-[#0D6838]">
                Sitemap Consistency Failures: {definitiveRoutes.counts.sitemapConsistencyFailures}
              </span>
            </div>

            {/* Filterable Definitive Route Inventory Table */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'Indexable', 'Noindex', '301 Path Redirect', '301 Host Redirect'] as const).map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setRouteClassFilter(cls)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold cursor-pointer border ${
                        routeClassFilter === cls
                          ? 'bg-[#072318] text-[#C7F36B] border-[#072318]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
                <input
                  type="search"
                  value={routeSearch}
                  onChange={(e) => setRouteSearch(e.target.value)}
                  placeholder="Search route, type, or canonical..."
                  className="text-xs border border-slate-300 rounded-lg px-3 py-1.5 w-full sm:w-64"
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-[440px]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-2.5 px-3 font-semibold">Route / Rule ({filteredDefinitiveRoutes.length})</th>
                      <th className="py-2.5 px-3 font-semibold">Class</th>
                      <th className="py-2.5 px-3 font-semibold">Page Type</th>
                      <th className="py-2.5 px-3 font-semibold text-right">HTTP</th>
                      <th className="py-2.5 px-3 font-semibold text-center">Sitemap</th>
                      <th className="py-2.5 px-3 font-semibold">Canonical / Destination</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredDefinitiveRoutes.map((r) => (
                      <tr key={`${r.routeClass}-${r.pathOrRule}`} className="hover:bg-slate-50/70">
                        <td className="py-2 px-3 font-mono-num">
                          {r.routeClass === 'Indexable' ? (
                            <button
                              type="button"
                              onClick={() => onNavigateCanonicalPath(r.pathOrRule)}
                              className="text-[#0D6838] hover:underline cursor-pointer text-left"
                            >
                              {r.pathOrRule}
                            </button>
                          ) : (
                            <span className="text-slate-700">{r.pathOrRule}</span>
                          )}
                        </td>
                        <td className="py-2 px-3 font-semibold whitespace-nowrap">{r.routeClass}</td>
                        <td className="py-2 px-3 text-slate-600">{r.pageType}</td>
                        <td className="py-2 px-3 font-mono-num tabular-nums text-right font-bold">
                          {r.httpStatus}
                        </td>
                        <td className="py-2 px-3 text-center font-mono-num text-[11px]">
                          {r.inSitemap ? 'Yes' : 'No'}
                        </td>
                        <td className="py-2 px-3 font-mono-num text-[11px] text-slate-600">
                          {r.canonicalUrl}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 8: 90-DAY GROWTH PLAN & MONTHLY SEO REPORTING
           ================================================================= */}
        {activeTab === 'monthly-90d' && (
          <div className="space-y-6">
            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-4">
              <div>
                <h3 className="font-heading text-base font-extrabold text-[#072318]">
                  Log Verified Monthly SEO Snapshot (Actual GSC &amp; Enquiry Numbers Only)
                </h3>
                <p className="text-xs text-slate-600">
                  Cost per organic enquiry is computed only when monthly SEO spend and enquiries are both &gt; 0.
                </p>
              </div>

              <form onSubmit={handleSaveMonthlySnapshot} className="space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700">Month (YYYY-MM)</span>
                    <input
                      type="text"
                      value={monthLabel}
                      onChange={(e) => setMonthLabel(e.target.value)}
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num text-xs"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700">Organic Clicks</span>
                    <input
                      type="number"
                      min="0"
                      value={organicClicksInput}
                      onChange={(e) => setOrganicClicksInput(e.target.value)}
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num text-xs"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700">Impressions</span>
                    <input
                      type="number"
                      min="0"
                      value={impressionsInput}
                      onChange={(e) => setImpressionsInput(e.target.value)}
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num text-xs"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700">Avg Position</span>
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={avgPositionInput}
                      onChange={(e) => setAvgPositionInput(e.target.value)}
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num text-xs"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700">Indexed URLs</span>
                    <input
                      type="number"
                      min="0"
                      value={indexedUrlsInput}
                      onChange={(e) => setIndexedUrlsInput(e.target.value)}
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num text-xs"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700">Non-Indexed URLs</span>
                    <input
                      type="number"
                      min="0"
                      value={nonIndexedUrlsInput}
                      onChange={(e) => setNonIndexedUrlsInput(e.target.value)}
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num text-xs"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700">Organic Enquiries</span>
                    <input
                      type="number"
                      min="0"
                      value={organicEnquiriesInput}
                      onChange={(e) => setOrganicEnquiriesInput(e.target.value)}
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num text-xs"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700">SEO Spend INR (Opt)</span>
                    <input
                      type="number"
                      min="0"
                      value={monthlySpendInput}
                      onChange={(e) => setMonthlySpendInput(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num text-xs"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700">Top Landing Page</span>
                    <input
                      type="text"
                      value={topLandingPageInput}
                      onChange={(e) => setTopLandingPageInput(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-num text-xs"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-semibold text-slate-700">Monthly Notes</span>
                    <input
                      type="text"
                      value={snapshotNotesInput}
                      onChange={(e) => setSnapshotNotesInput(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0D6838] text-white font-heading text-xs font-bold hover:bg-[#0A522C] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Save Monthly Snapshot</span>
                  </button>
                </div>
                {snapshotFormError && <p className="text-xs font-semibold text-red-700">{snapshotFormError}</p>}
              </form>
            </div>

            {monthlySnapshots.length > 0 && (
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2 px-3 font-semibold">Month</th>
                      <th className="py-2 px-3 font-semibold text-right">Clicks</th>
                      <th className="py-2 px-3 font-semibold text-right">Impr</th>
                      <th className="py-2 px-3 font-semibold text-right">CTR</th>
                      <th className="py-2 px-3 font-semibold text-right">Avg Pos</th>
                      <th className="py-2 px-3 font-semibold text-right">Idx / Non</th>
                      <th className="py-2 px-3 font-semibold text-right">Enq</th>
                      <th className="py-2 px-3 font-semibold text-right">Cost / Enq</th>
                      <th className="py-2 px-3 font-semibold text-right">Del</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {monthlySnapshots.map((snap) => {
                      const cpe =
                        snap.monthlySeoSpendInr !== null &&
                        snap.monthlySeoSpendInr > 0 &&
                        snap.organicEnquiries > 0
                          ? Math.round(snap.monthlySeoSpendInr / snap.organicEnquiries)
                          : null;
                      return (
                        <tr key={snap.id}>
                          <td className="py-2 px-3 font-mono-num font-bold">{snap.monthLabel}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{snap.organicClicks}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{snap.impressions}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{snap.ctrPercent.toFixed(2)}%</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{snap.avgPosition.toFixed(1)}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{snap.indexedUrls} / {snap.nonIndexedUrls}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right font-bold text-[#0D6838]">{snap.organicEnquiries}</td>
                          <td className="py-2 px-3 font-mono-num tabular-nums text-right">{cpe !== null ? `₹${cpe}` : '—'}</td>
                          <td className="py-2 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => setMonthlySnapshots(deletePhase3MonthlySnapshot(snap.id))}
                              className="p-1 text-slate-400 hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {PHASE_3_NINETY_DAY_GROWTH_PLAN.map((phase) => (
                <div key={phase.monthPhase} className="p-5 rounded-xl border border-[#CBE5D4] bg-white space-y-2.5">
                  <div className="font-mono-num text-[11px] font-bold uppercase text-[#0D6838]">{phase.monthPhase}</div>
                  <h4 className="font-heading text-sm font-extrabold text-[#072318]">{phase.focusTitle}</h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 list-disc list-inside">
                    {phase.actions.map((act) => (
                      <li key={act} className="leading-relaxed">{act}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
