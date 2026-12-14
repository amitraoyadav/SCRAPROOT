import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  Search,
  TrendingUp,
} from 'lucide-react';
import { GscConnectionState } from '../config/phase15OrganicGrowthEngine';
import { AttributedLeadRecord } from '../config/phase16LeadBiEngine';
import {
  BRAND_SEO_PAGES,
  PHASE_1_LIVE_PRODUCTION_AUDIT,
  PHASE_2_COMPETITOR_BENCHMARK,
  PHASE_2_KEYWORD_URL_MAP,
  Phase2KeywordCategory,
  buildPhase2RankingTrackerRows,
} from '../config/phase2VehicleSeoData';
import { PRIORITY_MODEL_DETAIL_PAGES } from '../config/indiaVehicleCatalogueData';

interface Phase2SeoGrowthPanelProps {
  gscState: GscConnectionState;
  leads: AttributedLeadRecord[];
  onNavigateCanonicalPath: (path: string) => void;
}

const KEYWORD_CATEGORIES: Array<'All' | Phase2KeywordCategory> = [
  'All',
  'High-Intent Purchase',
  'Vehicle-Model',
  'Location',
  'Pickup',
  'Payment',
  'Certificate',
  'Informational',
];

export const Phase2SeoGrowthPanel: React.FC<Phase2SeoGrowthPanelProps> = ({
  gscState,
  leads,
  onNavigateCanonicalPath,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Phase2KeywordCategory>('All');
  const [trackerSearch, setTrackerSearch] = useState<string>('');
  const [activeSubTab, setActiveSubTab] = useState<
    'tracker' | 'live-audit' | 'competitors' | 'keyword-map'
  >('tracker');

  const isGscConnected = gscState.status !== 'DISCONNECTED';

  const trackerRows = useMemo(
    () => buildPhase2RankingTrackerRows(gscState, leads),
    [gscState, leads]
  );

  const filteredTrackerRows = useMemo(() => {
    const q = trackerSearch.trim().toLowerCase();
    return trackerRows.filter((row) => {
      if (selectedCategory !== 'All' && row.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        row.keyword.toLowerCase().includes(q) ||
        row.targetUrl.toLowerCase().includes(q) ||
        row.location.toLowerCase().includes(q)
      );
    });
  }, [trackerRows, selectedCategory, trackerSearch]);

  const filteredKeywordMap = useMemo(() => {
    const q = trackerSearch.trim().toLowerCase();
    return PHASE_2_KEYWORD_URL_MAP.filter((row) => {
      if (selectedCategory !== 'All' && row.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        row.keyword.toLowerCase().includes(q) ||
        row.targetUrl.toLowerCase().includes(q) ||
        row.primaryIntent.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, trackerSearch]);

  const totalEnquiriesMatched = trackerRows.reduce((sum, r) => sum + r.organicEnquiries, 0);
  const gscMatchedCount = trackerRows.filter((r) => r.dataStatus === 'GSC Connected').length;

  return (
    <section
      id="phase-2-vehicle-seo-panel"
      aria-labelledby="phase-2-heading"
      className="bg-white border border-[#CBE5D4] rounded-2xl overflow-hidden"
    >
      {/* Top Panel Header */}
      <div className="bg-[#072318] text-white px-5 py-5 sm:px-7 border-b border-[#176B52]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-[#C7F36B]">
              Phase 2 · Vehicle, Brand &amp; Local NCR Growth Engine
            </div>
            <h2
              id="phase-2-heading"
              className="font-heading text-xl sm:text-2xl font-extrabold text-white tracking-tight"
            >
              Google Ranking Tracker, Live Production Audit &amp; Competitor Gap Report
            </h2>
            <p className="text-xs text-white/80 max-w-3xl">
              Tracks real Search Console impressions, clicks, CTR, average position, indexing
              status, and organic enquiries across {BRAND_SEO_PAGES.length} Brand hubs,{' '}
              {PRIORITY_MODEL_DETAIL_PAGES.length} Priority Model pages, and 10 NCR hubs. Zero
              fabricated volumes or rankings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/10 rounded-xl self-start lg:self-auto">
            {(
              [
                { id: 'tracker', label: 'Ranking Tracker' },
                { id: 'live-audit', label: 'Live Prod Audit' },
                { id: 'competitors', label: 'Competitor Gaps' },
                { id: 'keyword-map', label: 'Keyword-to-URL Map' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeSubTab === tab.id
                    ? 'bg-[#C7F36B] text-[#072318]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2EFE6] border-b border-[#E2EFE6] bg-[#F9FDFA]">
        <div className="p-4">
          <div className="text-xs text-[#4F6659]">Tracked Keywords (7 Intents)</div>
          <div className="font-heading text-xl font-extrabold text-[#072318] tabular-nums mt-0.5">
            {PHASE_2_KEYWORD_URL_MAP.length}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-[#4F6659]">Brand + Priority Model Pages</div>
          <div className="font-heading text-xl font-extrabold text-[#072318] tabular-nums mt-0.5">
            {BRAND_SEO_PAGES.length} Brands · {PRIORITY_MODEL_DETAIL_PAGES.length} Models
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-[#4F6659]">GSC Data Status</div>
          <div className="font-heading text-base font-extrabold text-[#072318] tabular-nums mt-1">
            {isGscConnected ? `Connected (${gscMatchedCount} matched)` : 'Awaiting GSC Auth / CSV'}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-[#4F6659]">Attributed Local Enquiries</div>
          <div className="font-heading text-xl font-extrabold text-[#0D6838] tabular-nums mt-0.5">
            {totalEnquiriesMatched}
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* TAB 1: GOOGLE RANKING TRACKER */}
        {activeSubTab === 'tracker' && (
          <div className="space-y-4">
            {!isGscConnected && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-amber-950 space-y-0.5">
                  <p className="font-heading font-bold">
                    Google Search Console Not Connected Yet — Showing Real Attributed Leads Only
                  </p>
                  <p>
                    Connect your Google Search Console OAuth token or import an official GSC CSV in
                    the Search Console section above to populate live Impressions, Clicks, CTR, and
                    Average Position without synthetic estimates.
                  </p>
                </div>
              </div>
            )}

            {/* Filter Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl">
                {KEYWORD_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-heading font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#072318] text-[#C7F36B]'
                        : 'text-[#2E4A3B] hover:text-[#072318]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#0D6838] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={trackerSearch}
                  onChange={(e) => setTrackerSearch(e.target.value)}
                  placeholder="Filter keyword, URL, or city..."
                  className="pl-9 pr-3 py-2 text-xs bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] w-full md:w-64"
                />
              </div>
            </div>

            <div className="overflow-x-auto border border-[#CBE5D4] rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F4FBF6] border-b border-[#CBE5D4] text-[#072318] font-heading">
                    <th className="py-2.5 px-3 font-bold">Keyword &amp; Intent</th>
                    <th className="py-2.5 px-3 font-bold">Target URL</th>
                    <th className="py-2.5 px-3 font-bold">Location</th>
                    <th className="py-2.5 px-3 font-bold text-right">Impr.</th>
                    <th className="py-2.5 px-3 font-bold text-right">Clicks</th>
                    <th className="py-2.5 px-3 font-bold text-right">CTR</th>
                    <th className="py-2.5 px-3 font-bold text-right">Avg Pos.</th>
                    <th className="py-2.5 px-3 font-bold">Indexing Status</th>
                    <th className="py-2.5 px-3 font-bold text-right">Enquiries</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2EFE6]">
                  {filteredTrackerRows.map((row) => (
                    <tr key={`${row.keyword}-${row.targetUrl}`} className="hover:bg-[#F9FDFA]">
                      <td className="py-2.5 px-3">
                        <div className="font-heading font-bold text-[#072318]">{row.keyword}</div>
                        <div className="text-[11px] text-[#4F6659]">{row.category}</div>
                      </td>
                      <td className="py-2.5 px-3 font-mono-num text-[11px]">
                        <a
                          href={row.targetUrl}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateCanonicalPath(row.targetUrl);
                          }}
                          className="text-[#0D6838] hover:underline"
                        >
                          {row.targetUrl}
                        </a>
                      </td>
                      <td className="py-2.5 px-3 text-[#2E4A3B] whitespace-nowrap">
                        {row.location}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums text-[#072318]">
                        {row.impressions !== null ? row.impressions.toLocaleString('en-IN') : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums text-[#072318]">
                        {row.clicks !== null ? row.clicks.toLocaleString('en-IN') : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums text-[#072318]">
                        {row.ctrPercent !== null ? `${row.ctrPercent}%` : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums font-bold text-[#072318]">
                        {row.avgPosition !== null ? row.avgPosition : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-[11px] whitespace-nowrap">
                        <span
                          className={
                            row.indexingStatus === 'Indexed (GSC Data)'
                              ? 'text-[#0D6838] font-semibold'
                              : row.indexingStatus === 'Awaiting Production Deploy'
                              ? 'text-amber-700 font-semibold'
                              : 'text-[#4F6659]'
                          }
                        >
                          {row.indexingStatus}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums font-bold text-[#0D6838]">
                        {row.organicEnquiries}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: LIVE PRODUCTION VERIFICATION */}
        {activeSubTab === 'live-audit' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-1">
              <div className="flex items-center gap-2 text-xs font-heading font-bold text-red-900">
                <AlertTriangle className="w-4 h-4 text-red-700 shrink-0" />
                <span>
                  Live Production Check ({PHASE_1_LIVE_PRODUCTION_AUDIT.auditedDomain} · Audited{' '}
                  {PHASE_1_LIVE_PRODUCTION_AUDIT.auditedAt}) — Redeploy Required
                </span>
              </div>
              <p className="text-xs text-red-900/90 leading-relaxed">
                Live crawl confirmed the deployed production server is still running an older
                pre-migration build emitting legacy <strong>.in</strong> canonicals/sitemap
                and client-only HTML without initial <code>&lt;h1&gt;</code> tags. All fixes are
                ready in this build and will go live upon publishing <code>dist/</code> to production.
              </p>
            </div>

            <div className="overflow-x-auto border border-[#CBE5D4] rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F4FBF6] border-b border-[#CBE5D4] text-[#072318] font-heading">
                    <th className="py-2.5 px-3 font-bold">Audit Area</th>
                    <th className="py-2.5 px-3 font-bold">Live Production Observed</th>
                    <th className="py-2.5 px-3 font-bold">Current Codebase / Build</th>
                    <th className="py-2.5 px-3 font-bold">Required Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2EFE6]">
                  {PHASE_1_LIVE_PRODUCTION_AUDIT.checks.map((chk) => (
                    <tr key={chk.checkName} className="align-top">
                      <td className="py-3 px-3 font-heading font-bold text-[#072318] whitespace-nowrap">
                        <div>{chk.checkName}</div>
                        <div
                          className={`text-[11px] font-semibold mt-0.5 ${
                            chk.severity === 'Critical'
                              ? 'text-red-700'
                              : chk.severity === 'Warning'
                              ? 'text-amber-700'
                              : 'text-[#0D6838]'
                          }`}
                        >
                          {chk.severity}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-[#2E4A3B] leading-relaxed">
                        {chk.liveProductionObserved}
                      </td>
                      <td className="py-3 px-3 text-[#0D6838] font-medium leading-relaxed">
                        {chk.localBuildStatus}
                      </td>
                      <td className="py-3 px-3 text-[#072318] font-medium leading-relaxed">
                        {chk.requiredAction}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: OBSERVED COMPETITOR GAP REPORT */}
        {activeSubTab === 'competitors' && (
          <div className="space-y-4">
            <p className="text-xs text-[#4F6659]">
              Direct live HTTP, HTML, sitemap, and schema inspection of the 4 named competitors.
              Third-party metrics (backlink totals, search volumes, estimated traffic) are never
              invented and are marked where external SEO tools are required.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {PHASE_2_COMPETITOR_BENCHMARK.map((comp) => (
                <article
                  key={comp.url}
                  className="border border-[#CBE5D4] rounded-xl p-4 space-y-3 bg-white"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-heading text-base font-extrabold text-[#072318]">
                        {comp.name}
                      </h3>
                      <div className="text-[11px] text-[#4F6659] tabular-nums">
                        HTTP {comp.observedHttpStatus} · {comp.observedSitemapUrls}
                      </div>
                    </div>
                    <a
                      href={comp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6838] hover:underline shrink-0"
                    >
                      <span>Visit</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <dl className="space-y-2 text-xs">
                    <div>
                      <dt className="font-heading font-bold text-[#072318]">Schema &amp; Tech</dt>
                      <dd className="text-[#2E4A3B]">
                        {comp.observedSchemaTypes.join(', ')} — {comp.observedTechnicalNotes}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-heading font-bold text-[#072318]">Keyword &amp; Content</dt>
                      <dd className="text-[#2E4A3B]">{comp.keywordAndContentCoverage}</dd>
                    </div>
                    <div>
                      <dt className="font-heading font-bold text-[#072318]">Local NCR Presence</dt>
                      <dd className="text-[#2E4A3B]">{comp.localNcrPresence}</dd>
                    </div>
                    <div>
                      <dt className="font-heading font-bold text-[#072318]">Backlinks Note</dt>
                      <dd className="text-[#4F6659]">{comp.backlinkAndAuthorityNote}</dd>
                    </div>
                    <div className="pt-2 border-t border-[#E2EFE6]">
                      <dt className="font-heading font-bold text-[#0D6838] flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>Realistic SCRAP ROOT Opportunity</span>
                      </dt>
                      <dd className="text-[#072318] font-medium mt-0.5">
                        {comp.scrapRootOpportunity}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: NON-CANNIBALIZING KEYWORD-TO-URL MAP */}
        {activeSubTab === 'keyword-map' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl">
                {KEYWORD_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-heading font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#072318] text-[#C7F36B]'
                        : 'text-[#2E4A3B] hover:text-[#072318]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="text-xs text-[#4F6659] inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D6838]" />
                <span>1 primary URL per keyword intent — zero cannibalization</span>
              </div>
            </div>

            <div className="overflow-x-auto border border-[#CBE5D4] rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F4FBF6] border-b border-[#CBE5D4] text-[#072318] font-heading">
                    <th className="py-2.5 px-3 font-bold">Intent Category</th>
                    <th className="py-2.5 px-3 font-bold">Target Keyword</th>
                    <th className="py-2.5 px-3 font-bold">Canonical URL</th>
                    <th className="py-2.5 px-3 font-bold">Primary Intent &amp; Anti-Cannibalization Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2EFE6]">
                  {filteredKeywordMap.map((row) => (
                    <tr key={`${row.category}-${row.keyword}`} className="hover:bg-[#F9FDFA]">
                      <td className="py-2.5 px-3 font-semibold text-[#0D6838] whitespace-nowrap">
                        {row.category}
                      </td>
                      <td className="py-2.5 px-3 font-heading font-bold text-[#072318]">
                        {row.keyword}
                      </td>
                      <td className="py-2.5 px-3 font-mono-num text-[11px] whitespace-nowrap">
                        <a
                          href={row.targetUrl}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateCanonicalPath(row.targetUrl);
                          }}
                          className="inline-flex items-center gap-1 text-[#0D6838] hover:underline"
                        >
                          <Globe className="w-3 h-3" />
                          <span>{row.targetUrl}</span>
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      </td>
                      <td className="py-2.5 px-3 text-[#2E4A3B]">
                        <div>{row.primaryIntent}</div>
                        <div className="text-[11px] text-[#4F6659] mt-0.5">
                          Guardrail: {row.cannibalizationGuard}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
