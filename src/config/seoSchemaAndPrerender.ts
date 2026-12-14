// ============================================================================
// SCRAP ROOT — ROUTE-SPECIFIC SCHEMA.ORG JSON-LD & STATIC HTML PRERENDERER
// Ensures every public route outputs:
// 1) Valid, visible-content-aligned JSON-LD @graph (zero fake ratings/prices)
// 2) Full semantic HTML (header nav <a href>, breadcrumbs, H1, H2/H3 body copy,
//    FAQ answers, verified NAP, and internal links) before React hydrates
// ============================================================================

import { FAQ_ITEMS } from './businessConfig';
import {
  ALL_30_BLOG_ARTICLES,
  COMPLETE_URL_INVENTORY,
  MasterUrlInventoryRecord,
  PRODUCTION_DOMAIN,
  findBlogArticleBySlug,
  findModelProfileBySlug,
} from './finalSeoEngineData';
import { GUIDES_DATA } from './seo30PagesData';
import { SERVICE_BLUEPRINTS } from './redesignData';
import { TWO_WHEELER_MODEL_PROFILES } from './seoMasterCommandData';
import {
  ALL_CATALOGUE_MANUFACTURERS,
  INDIA_VEHICLE_CATALOGUE,
  PRIORITY_MODEL_DETAIL_PAGES,
  findPriorityModelDetailByPath,
} from './indiaVehicleCatalogueData';
import {
  BRAND_SEO_PAGES,
  findBrandSeoPageByPath,
  findLocalNcrBriefByPath,
} from './phase2VehicleSeoData';

export const VERIFIED_BUSINESS_NAP = {
  name: 'SCRAP ROOT',
  alternateName: 'Scrapping from Root',
  tagline: 'The Best Way to Retire Your Vehicle',
  streetAddress: 'E-114, Mayapuri',
  addressLocality: 'New Delhi',
  addressRegion: 'Delhi',
  addressCountry: 'IN',
  fullAddress: 'E-114, Mayapuri, New Delhi, India',
  telephoneSchema: '+91-85069-25495',
  telephoneDisplay: '+91 85069 25495',
  whatsappDigits: '918506925495',
  serviceAreas: [
    { type: 'City', name: 'Delhi' },
    { type: 'Place', name: 'Dwarka' },
    { type: 'Place', name: 'Najafgarh' },
    { type: 'Place', name: 'Janakpuri' },
    { type: 'Place', name: 'Uttam Nagar' },
    { type: 'Place', name: 'Rohini' },
    { type: 'Place', name: 'Mayapuri' },
    { type: 'City', name: 'Noida' },
    { type: 'City', name: 'Greater Noida' },
    { type: 'City', name: 'Gurgaon' },
    { type: 'City', name: 'Gurugram' },
    { type: 'City', name: 'Ghaziabad' },
    { type: 'City', name: 'Faridabad' },
  ],
};

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getBreadcrumbTrail(record: MasterUrlInventoryRecord): Array<{ name: string; path: string }> {
  const trail: Array<{ name: string; path: string }> = [{ name: 'Home', path: '/' }];
  if (record.path === '/') return trail;

  if (record.path.startsWith('/services/')) {
    trail.push({ name: 'Two-Wheeler Scrapping Services', path: '/services' });
  } else if (record.path.startsWith('/locations/')) {
    trail.push({ name: 'Delhi NCR Service Areas', path: '/service-areas' });
  } else if (record.path.startsWith('/models/')) {
    trail.push({ name: 'Two-Wheeler Model Scrap Guides', path: '/models' });
  } else if (
    record.path.startsWith('/brands/') ||
    record.path.startsWith('/bike-scrapping/') ||
    record.path.startsWith('/scooty-scrapping/')
  ) {
    trail.push({ name: 'All India Bike & Scooty Models (2009–2021)', path: '/bike-scooty-models' });
  } else if (record.path.startsWith('/guides/')) {
    trail.push({ name: 'Two-Wheeler Scrapping Guides', path: '/guides' });
  } else if (record.path.startsWith('/blog/')) {
    trail.push({ name: 'Blog & Owner Resources', path: '/blog' });
  }

  trail.push({
    name: record.h1.length > 70 ? record.seoTitle.replace(/\s*[|–-]\s*SCRAP ROOT$/i, '') : record.h1,
    path: record.path,
  });
  return trail;
}

/**
 * Generates valid, accurate Schema.org JSON-LD @graph for any route in COMPLETE_URL_INVENTORY.
 * Strictly avoids fabricated reviews, aggregate ratings, prices, or unsubstantiated RVSF claims.
 */
export function buildRouteJsonLdGraph(routePath: string): Record<string, unknown> {
  const cleanPath =
    routePath.length > 1 && routePath.endsWith('/') ? routePath.slice(0, -1) : routePath || '/';

  const record =
    COMPLETE_URL_INVENTORY.find((r) => r.path === cleanPath) ||
    COMPLETE_URL_INVENTORY.find((r) => r.path === '/');

  if (!record) {
    return { '@context': 'https://schema.org', '@graph': [] };
  }

  const orgNode = {
    '@type': 'Organization',
    '@id': `${PRODUCTION_DOMAIN}/#organization`,
    name: VERIFIED_BUSINESS_NAP.name,
    alternateName: VERIFIED_BUSINESS_NAP.alternateName,
    slogan: VERIFIED_BUSINESS_NAP.tagline,
    url: `${PRODUCTION_DOMAIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${PRODUCTION_DOMAIN}/src/assets/images/scooter_motorcycle_recycling_1796712366196.jpg`,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      '@id': `${PRODUCTION_DOMAIN}/#contactpoint`,
      telephone: VERIFIED_BUSINESS_NAP.telephoneSchema,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi'],
    },
  };

  const localBusinessNode = {
    '@type': ['RecyclingCenter', 'LocalBusiness'],
    '@id': `${PRODUCTION_DOMAIN}/#localbusiness`,
    name: VERIFIED_BUSINESS_NAP.name,
    parentOrganization: { '@id': `${PRODUCTION_DOMAIN}/#organization` },
    description:
      'SCRAP ROOT provides two-wheeler, old bike, and scooty scrapping services across Delhi NCR with free doorstep pickup, weight-based valuation, on-the-spot payment, and handover documentation from E-114, Mayapuri, New Delhi.',
    url: `${PRODUCTION_DOMAIN}/`,
    telephone: VERIFIED_BUSINESS_NAP.telephoneSchema,
    image: `${PRODUCTION_DOMAIN}/src/assets/images/scooter_motorcycle_recycling_1796712366196.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: VERIFIED_BUSINESS_NAP.streetAddress,
      addressLocality: VERIFIED_BUSINESS_NAP.addressLocality,
      addressRegion: VERIFIED_BUSINESS_NAP.addressRegion,
      addressCountry: VERIFIED_BUSINESS_NAP.addressCountry,
    },
    areaServed: VERIFIED_BUSINESS_NAP.serviceAreas.map((a) => ({
      '@type': a.type,
      name: a.name,
    })),
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${PRODUCTION_DOMAIN}/#website`,
    url: `${PRODUCTION_DOMAIN}/`,
    name: 'SCRAP ROOT — Two-Wheeler Scrapping Delhi NCR',
    publisher: { '@id': `${PRODUCTION_DOMAIN}/#organization` },
  };

  const trail = getBreadcrumbTrail(record);
  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': `${record.canonicalUrl}#breadcrumb`,
    itemListElement: trail.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${PRODUCTION_DOMAIN}${item.path}`,
    })),
  };

  const webPageNode = {
    '@type': 'WebPage',
    '@id': `${record.canonicalUrl}#webpage`,
    url: record.canonicalUrl,
    name: record.seoTitle,
    description: record.metaDescription,
    isPartOf: { '@id': `${PRODUCTION_DOMAIN}/#website` },
    about: { '@id': `${PRODUCTION_DOMAIN}/#localbusiness` },
    breadcrumb: { '@id': `${record.canonicalUrl}#breadcrumb` },
    inLanguage: 'en-IN',
  };

  const graph: Array<Record<string, unknown>> = [
    orgNode,
    localBusinessNode,
    websiteNode,
    webPageNode,
    breadcrumbNode,
  ];

  // Add Service schema on service, location, brand, model, and priority model detail pages
  if (
    record.path === '/' ||
    record.path.startsWith('/services') ||
    record.path.startsWith('/locations/') ||
    record.path.startsWith('/brands/') ||
    record.path.startsWith('/models/') ||
    record.path.startsWith('/bike-scrapping/') ||
    record.path.startsWith('/scooty-scrapping/')
  ) {
    graph.push({
      '@type': 'Service',
      '@id': `${record.canonicalUrl}#service`,
      name: record.h1,
      serviceType: 'Two-Wheeler Scrapping and Doorstep Recycling Pickup',
      description: record.metaDescription,
      provider: { '@id': `${PRODUCTION_DOMAIN}/#localbusiness` },
      areaServed: VERIFIED_BUSINESS_NAP.serviceAreas.map((a) => ({
        '@type': a.type,
        name: a.name,
      })),
    });
  }

  // Add ItemList schema on /bike-scooty-models catalogue page
  if (record.path === '/bike-scooty-models') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${record.canonicalUrl}#itemlist`,
      name: 'All India Bike & Scooty Models Supported for Scrapping (2009–2021)',
      numberOfItems: PRIORITY_MODEL_DETAIL_PAGES.length + BRAND_SEO_PAGES.length,
      itemListElement: [
        ...BRAND_SEO_PAGES.map((bp, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: bp.displayName,
          url: `${PRODUCTION_DOMAIN}${bp.path}`,
        })),
        ...PRIORITY_MODEL_DETAIL_PAGES.map((pm, idx) => ({
          '@type': 'ListItem',
          position: BRAND_SEO_PAGES.length + idx + 1,
          name: pm.modelName,
          url: `${PRODUCTION_DOMAIN}${pm.path}`,
        })),
      ],
    });
  }

  // Add ItemList + FAQPage schema on /brands/* Brand SEO Landing Pages
  const brandPage = findBrandSeoPageByPath(record.path);
  if (brandPage) {
    const brandPriorityModels = PRIORITY_MODEL_DETAIL_PAGES.filter(
      (pm) => pm.brand === brandPage.brand
    );
    if (brandPriorityModels.length > 0) {
      graph.push({
        '@type': 'ItemList',
        '@id': `${record.canonicalUrl}#itemlist`,
        name: `${brandPage.displayName} Models Supported for Scrapping in Delhi NCR`,
        numberOfItems: brandPriorityModels.length,
        itemListElement: brandPriorityModels.map((pm, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: pm.modelName,
          url: `${PRODUCTION_DOMAIN}${pm.path}`,
        })),
      });
    }
    // Visible FAQ sections are rendered in HTML; FAQPage JSON-LD is intentionally omitted
    // since Google no longer shows FAQ rich results for commercial websites.
  }

  // Priority model pages (/bike-scrapping/:slug & /scooty-scrapping/:slug) emit
  // Organization, LocalBusiness, Service, WebPage, and BreadcrumbList schema above.

  // Add BlogPosting schema on /blog/:slug pages
  if (record.path.startsWith('/blog/')) {
    const slug = record.path.replace('/blog/', '');
    const art = findBlogArticleBySlug(slug);
    if (art) {
      graph.push({
        '@type': 'BlogPosting',
        '@id': `${record.canonicalUrl}#article`,
        headline: art.h1,
        description: art.seoDescription,
        image: `${PRODUCTION_DOMAIN}${art.heroImage}`,
        datePublished: '2026-12-08',
        dateModified: record.lastmod,
        author: {
          '@type': 'Organization',
          name: 'SCRAP ROOT Editorial Desk',
          url: `${PRODUCTION_DOMAIN}/`,
        },
        publisher: { '@id': `${PRODUCTION_DOMAIN}/#organization` },
        mainEntityOfPage: { '@id': `${record.canonicalUrl}#webpage` },
      });

      // Visible article FAQs remain in HTML; FAQPage rich-result markup is omitted.
    }
  }

  // Add Article + FAQPage schema on /guides/:slug pages
  if (record.path.startsWith('/guides/')) {
    const slug = record.path.replace('/guides/', '');
    const guide = GUIDES_DATA.find((g) => g.slug === slug);
    if (guide) {
      graph.push({
        '@type': 'Article',
        '@id': `${record.canonicalUrl}#article`,
        headline: guide.h1,
        description: guide.seoDescription,
        image: `${PRODUCTION_DOMAIN}${guide.heroImage}`,
        datePublished: '2026-12-08',
        dateModified: record.lastmod,
        author: {
          '@type': 'Organization',
          name: 'SCRAP ROOT Editorial Desk',
          url: `${PRODUCTION_DOMAIN}/`,
        },
        publisher: { '@id': `${PRODUCTION_DOMAIN}/#organization` },
        mainEntityOfPage: { '@id': `${record.canonicalUrl}#webpage` },
      });

      // Visible guide FAQs remain in HTML; FAQPage rich-result markup is omitted.
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

/**
 * Generates semantic static HTML inside <div id="root">...</div> at build time
 * so Googlebot and non-JS crawlers see full H1, H2/H3 headings, original content,
 * NAP details, breadcrumbs, and crawlable <a href> links in the initial HTML response.
 * React replaces this cleanly upon client hydration.
 */
export function renderStaticPrerenderHtml(routePath: string): string {
  const cleanPath =
    routePath.length > 1 && routePath.endsWith('/') ? routePath.slice(0, -1) : routePath || '/';

  const record = COMPLETE_URL_INVENTORY.find((r) => r.path === cleanPath);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/bike-scooty-models', label: 'Bike & Scooty Models' },
    { href: '/locations/bike-scrap-dealer-delhi', label: 'Scrap Bike Delhi' },
    { href: '/locations/scooty-scrap-dealer-delhi', label: 'Scrap Scooty Delhi' },
    { href: '/certificate-video-proof', label: 'Scrapping Certificate' },
    { href: '/guides/two-wheeler-scrapping-document-checklist', label: 'Documents Required' },
    { href: '/guides/bike-scrap-price-guide', label: 'Scrap Price Guide' },
    { href: '/service-areas', label: 'Areas We Serve' },
    { href: '/faqs', label: 'FAQ' },
    { href: '/contact', label: 'Contact' },
    { href: '/blog', label: 'Blog' },
  ];

  const locationLinks = [
    { href: '/locations/bike-scrap-dealer-delhi', label: 'Bike Scrap Dealer Delhi' },
    { href: '/locations/scooty-scrap-dealer-delhi', label: 'Scooty Scrap Dealer Delhi' },
    { href: '/locations/bike-scrapping-mayapuri', label: 'Bike Scrapping Mayapuri' },
    { href: '/locations/bike-scrap-dealer-dwarka', label: 'Bike Scrap Dealer Dwarka' },
    { href: '/locations/bike-scrap-dealer-najafgarh', label: 'Bike Scrap Dealer Najafgarh' },
    { href: '/locations/bike-scrapping-uttam-nagar', label: 'Bike & Scooty Scrap Uttam Nagar' },
    { href: '/locations/bike-scrapping-noida', label: 'Bike Scrapping Noida' },
    { href: '/locations/greater-noida-scrapping', label: 'Two-Wheeler Scrap Greater Noida' },
    { href: '/locations/bike-scrapping-gurugram', label: 'Bike Scrapping Gurugram' },
    { href: '/locations/bike-scrapping-ghaziabad', label: 'Bike Scrapping Ghaziabad' },
    { href: '/locations/faridabad-scrapping', label: 'Bike Scrapping Faridabad' },
  ];

  if (!record || cleanPath === '/404') {
    return `<div style="max-width:960px;margin:0 auto;padding:32px 16px;font-family:Inter,sans-serif;color:#18211D">
      <header><a href="/"><strong>SCRAP ROOT</strong></a> — ${escapeHtml(VERIFIED_BUSINESS_NAP.tagline)}</header>
      <main>
        <h1>404 Page Not Found — SCRAP ROOT Delhi NCR</h1>
        <p>The requested page could not be found. Browse our two-wheeler scrapping services across Delhi NCR:</p>
        <ul>${navLinks.map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`).join('')}</ul>
      </main>
    </div>`;
  }

  const trail = getBreadcrumbTrail(record);
  const breadcrumbHtml = `<nav aria-label="Breadcrumb"><ol>${trail
    .map(
      (t, i) =>
        `<li>${i === trail.length - 1 ? escapeHtml(t.name) : `<a href="${t.path}">${escapeHtml(t.name)}</a>`}</li>`
    )
    .join('')}</ol></nav>`;

  let bodySectionsHtml = '';

  if (cleanPath.startsWith('/blog/')) {
    const art = findBlogArticleBySlug(cleanPath.replace('/blog/', ''));
    if (art) {
      bodySectionsHtml = `
        <p>${escapeHtml(art.excerpt)}</p>
        ${art.sections
          .map(
            (sec) => `<section>
              <h2>${escapeHtml(sec.heading)}</h2>
              ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
              ${sec.bullets && sec.bullets.length > 0 ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
            </section>`
          )
          .join('')}
        ${art.faqs.length > 0 ? `<section><h2>Frequently Asked Questions</h2>${art.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}</section>` : ''}
      `;
    }
  } else if (cleanPath.startsWith('/guides/')) {
    const guideSlug = cleanPath.replace('/guides/', '');
    const guide = GUIDES_DATA.find((g) => g.slug === guideSlug);
    const serviceGuideBlueprint =
      guideSlug === 'bike-scrap-price-guide' || guideSlug === 'scooty-scrap-price-guide'
        ? SERVICE_BLUEPRINTS[guideSlug]
        : undefined;

    if (guide) {
      bodySectionsHtml = `
        <p>${escapeHtml(guide.summary)}</p>
        ${guide.sections
          .map(
            (sec) => `<section>
              <h2>${escapeHtml(sec.h2)}</h2>
              ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
              ${sec.bullets && sec.bullets.length > 0 ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
            </section>`
          )
          .join('')}
        ${guide.faqs.length > 0 ? `<section><h2>Frequently Asked Questions</h2>${guide.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}</section>` : ''}
      `;
    } else if (serviceGuideBlueprint) {
      bodySectionsHtml = `
        <p>${escapeHtml(serviceGuideBlueprint.description)}</p>
        <section>
          <h2>Two-Wheeler Categories &amp; Kerb Weight Reference</h2>
          <ul>${serviceGuideBlueprint.vehiclesCovered.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}</ul>
        </section>
        <section>
          <h2>Key Scrap Valuation Factors in Delhi NCR</h2>
          <ul>${serviceGuideBlueprint.valuationFactors.map((vf) => `<li><strong>${escapeHtml(vf.factor)}:</strong> ${escapeHtml(vf.explanation)}</li>`).join('')}</ul>
        </section>
        <section>
          <h2>Doorstep Pickup, Payment &amp; Documents Required</h2>
          <ul>${serviceGuideBlueprint.pickupInfo.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
          <p><strong>Documents Required:</strong> ${serviceGuideBlueprint.requiredDocuments.map((d) => escapeHtml(d)).join(' · ')}</p>
          <p><strong>No-Misuse Policy:</strong> ${escapeHtml(serviceGuideBlueprint.noMisuseStatement)}</p>
        </section>
        ${
          serviceGuideBlueprint.serviceFaqs.length > 0
            ? `<section><h2>Frequently Asked Questions</h2>${serviceGuideBlueprint.serviceFaqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}</section>`
            : ''
        }
      `;
    }
  } else if (cleanPath.startsWith('/models/')) {
    const model = findModelProfileBySlug(cleanPath.replace('/models/', ''));
    if (model) {
      const transactionalLinkHtml = model.primaryTransactionalPath
        ? `<p>Looking to schedule doorstep collection? <a href="${escapeHtml(model.primaryTransactionalPath)}">Book free doorstep pickup &amp; select your 2009–2021 variant on the dedicated ${escapeHtml(model.modelName)} scrapping page</a>.</p>`
        : '';
      bodySectionsHtml = `
        <p>${escapeHtml(model.metaDescription)}</p>
        ${transactionalLinkHtml}
        <section>
          <h2>${escapeHtml(model.modelName)} Scrap Valuation Factors in Delhi NCR</h2>
          <ul>
            <li><strong>Category:</strong> ${escapeHtml(model.category)} (${escapeHtml(model.brand)} · ${escapeHtml(model.displacementClass)})</li>
            <li><strong>Approximate Kerb Weight:</strong> ${escapeHtml(model.approxKerbWeightRange)}</li>
            <li><strong>Body &amp; Material Construction:</strong> ${escapeHtml(model.bodyConstruction)}</li>
            <li><strong>Eligibility &amp; Acceptance:</strong> ${escapeHtml(model.eligibilitySummary)}</li>
            <li><strong>Doorstep Pickup:</strong> ${escapeHtml(model.pickupProcedure)}</li>
          </ul>
        </section>
        <section>
          <h2>How SCRAP ROOT Processes Your Old ${escapeHtml(model.modelName)}</h2>
          <p>${escapeHtml(model.noMisuseNote)}</p>
        </section>
      `;
    }
  } else if (cleanPath === '/bike-scooty-models') {
    bodySectionsHtml = `
      <p>${escapeHtml(record.metaDescription)}</p>
      <section>
        <h2>17 Supported Indian Two-Wheeler Manufacturers (2009–2021)</h2>
        <p>${ALL_CATALOGUE_MANUFACTURERS.map((b) => escapeHtml(b)).join(' · ')} — covering ${INDIA_VEHICLE_CATALOGUE.length} models and variants.</p>
      </section>
      <section>
        <h2>7 Major Brand Scrapping Landing Pages</h2>
        <ul>${BRAND_SEO_PAGES.map((bp) => `<li><a href="${bp.path}">${escapeHtml(bp.displayName)} Scrapping in Delhi NCR</a></li>`).join('')}</ul>
      </section>
      <section>
        <h2>Priority Bike &amp; Scooty Scrapping Detail Pages</h2>
        <ul>${PRIORITY_MODEL_DETAIL_PAGES.map((pm) => `<li><a href="${pm.path}">${escapeHtml(pm.modelName)} Scrapping Guide (${escapeHtml(pm.manufacturingYearsLabel)})</a></li>`).join('')}</ul>
      </section>
    `;
  } else if (findBrandSeoPageByPath(cleanPath)) {
    const bp = findBrandSeoPageByPath(cleanPath)!;
    const brandModels = INDIA_VEHICLE_CATALOGUE.filter((m) => m.brand === bp.brand);
    const brandPriority = PRIORITY_MODEL_DETAIL_PAGES.filter((pm) => pm.brand === bp.brand);
    bodySectionsHtml = `
      <p>${escapeHtml(bp.introSummary)}</p>
      <section>
        <h2>Why Scrap Your ${escapeHtml(bp.displayName)} Two-Wheeler with SCRAP ROOT</h2>
        <ul>${bp.brandScrappingHighlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
        <p>${escapeHtml(bp.chassisAndEngineTip)}</p>
      </section>
      <section>
        <h2>Supported ${escapeHtml(bp.displayName)} Models (2009–2021)</h2>
        <ul>${brandPriority.map((pm) => `<li><a href="${pm.path}">${escapeHtml(pm.modelName)} Scrapping Guide (${escapeHtml(pm.manufacturingYearsLabel)})</a></li>`).join('')}${brandModels.map((m) => `<li>${escapeHtml(m.brand)} ${escapeHtml(m.modelName)} (${m.startYear}–${m.endYear})</li>`).join('')}</ul>
      </section>
      <section>
        <h2>Delhi NCR Pickup Coverage for ${escapeHtml(bp.displayName)}</h2>
        <ul>${bp.localNcrFocus.map((lk) => `<li><a href="${lk.href}">${escapeHtml(lk.label)}</a></li>`).join('')}</ul>
      </section>
      <section>
        <h2>Frequently Asked Questions</h2>
        ${bp.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
      </section>
    `;
  } else if (findPriorityModelDetailByPath(cleanPath)) {
    const pm = findPriorityModelDetailByPath(cleanPath)!;
    bodySectionsHtml = `
      <p>${escapeHtml(pm.metaDescription)}</p>
      <section>
        <h2>${escapeHtml(pm.modelName)} Known Variants &amp; Manufacturing Years</h2>
        <p>Manufacturer: ${escapeHtml(pm.brand)} · Years: ${escapeHtml(pm.manufacturingYearsLabel)}</p>
        <ul>${pm.knownVariants.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}</ul>
      </section>
      <section>
        <h2>Vehicle Identification &amp; Valuation Factors</h2>
        <p>${escapeHtml(pm.chassisIdentificationGuide)} ${escapeHtml(pm.engineNumberGuide)}</p>
        <p>${escapeHtml(pm.bodyAndMaterialSummary)}</p>
        <ul>${pm.valuationFactors.map((vf) => `<li>${escapeHtml(vf)}</li>`).join('')}</ul>
      </section>
      <section>
        <h2>How to Scrap Your ${escapeHtml(pm.modelName)} in Delhi NCR</h2>
        <ol>${pm.howToScrapSteps.map((st) => `<li>${escapeHtml(st)}</li>`).join('')}</ol>
        <ul>${pm.localNcrLinks.map((lk) => `<li><a href="${lk.href}">${escapeHtml(lk.keywordAnchor)}</a></li>`).join('')}</ul>
      </section>
      <section>
        <h2>Frequently Asked Questions</h2>
        ${pm.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
      </section>
    `;
  } else if (cleanPath === '/models') {
    bodySectionsHtml = `
      <p>${escapeHtml(record.metaDescription)}</p>
      <section>
        <h2>Two-Wheeler Models We Scrap Across Delhi NCR</h2>
        <ul>${TWO_WHEELER_MODEL_PROFILES.map((m) => `<li><a href="/models/${m.slug}">${escapeHtml(m.modelName)} Scrapping Guide</a> — ${escapeHtml(m.approxKerbWeightRange)}</li>`).join('')}</ul>
      </section>
    `;
  } else if (cleanPath === '/blog') {
    bodySectionsHtml = `
      <p>${escapeHtml(record.metaDescription)}</p>
      <section>
        <h2>Two-Wheeler Scrapping Articles &amp; Owner Guides</h2>
        <ul>${ALL_30_BLOG_ARTICLES.map((a) => `<li><a href="/blog/${a.slug}">${escapeHtml(a.title)}</a></li>`).join('')}</ul>
      </section>
    `;
  } else if (cleanPath === '/guides') {
    bodySectionsHtml = `
      <p>${escapeHtml(record.metaDescription)}</p>
      <section>
        <h2>Two-Wheeler Scrap Valuation &amp; Price Guides</h2>
        <ul>
          <li><a href="/guides/bike-scrap-price-guide">Old Bike Scrap Price Guide in Delhi NCR</a> — How kerb weight, engine aluminium, steel frame mass, and completeness determine fair motorcycle valuation.</li>
          <li><a href="/guides/scooty-scrap-price-guide">Old Scooty Scrap Price Guide in Delhi NCR</a> — Metal-body Honda Activa &amp; TVS Jupiter vs fibre-panel scooter valuation explained.</li>
        </ul>
      </section>
      <section>
        <h2>Scrapping Documentation, Certificate &amp; Policy Guides</h2>
        <ul>${GUIDES_DATA.map((g) => `<li><a href="/guides/${g.slug}">${escapeHtml(g.h1)}</a> — ${escapeHtml(g.summary)}</li>`).join('')}</ul>
      </section>
    `;
  } else if (cleanPath === '/customer-reviews') {
    bodySectionsHtml = `
      <p>${escapeHtml(record.metaDescription)}</p>
      <section>
        <h2>Zero-Fabrication Customer Review Policy</h2>
        <p>SCRAP ROOT publishes genuine Delhi NCR two-wheeler owner experiences only. We never invent customer identities, display fake star ratings, or inject unverified AggregateRating schema.</p>
        <p>Completed a bike or scooty scrapping pickup with SCRAP ROOT? Share your genuine experience on our Google Business Profile or message our Mayapuri desk on WhatsApp at <a href="https://wa.me/918506925495">+91 85069 25495</a>.</p>
      </section>
      <section>
        <h2>Delhi NCR Service Areas Covered from E-114, Mayapuri</h2>
        <ul>${locationLinks.map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`).join('')}</ul>
      </section>
    `;
  } else if (cleanPath === '/privacy-policy') {
    bodySectionsHtml = `
      <p>${escapeHtml(record.metaDescription)}</p>
      <section>
        <h2>How SCRAP ROOT Handles Enquiry Data</h2>
        <ul>
          <li><strong>Data Minimisation:</strong> Only voluntary enquiry details (name, 10-digit mobile number, bike/scooty model &amp; year, Delhi NCR area, and consent confirmation) are collected. No Aadhaar or RC image uploads are required online.</li>
          <li><strong>Google Sheets &amp; WhatsApp Processing:</strong> Submitted enquiries are recorded in SCRAP ROOT's Google Sheets enquiry log over HTTPS and then hand off to WhatsApp (+91 85069 25495) with a pre-filled summary.</li>
          <li><strong>Strict Opt-In Analytics:</strong> GA4 and Meta Pixel stay disabled by default and load only after explicit opt-in consent; personal identifiers are never sent to analytics tags.</li>
          <li><strong>Deletion &amp; Access Requests:</strong> Contact SCRAP ROOT at E-114, Mayapuri, New Delhi or +91 85069 25495.</li>
        </ul>
      </section>
    `;
  } else {
    // Homepage, Service pages, Location pages, Legal & Supporting pages
    const visibleFaqs = cleanPath === '/faqs' ? FAQ_ITEMS : FAQ_ITEMS.slice(0, 6);
    const localBrief = findLocalNcrBriefByPath(cleanPath);
    const localBriefHtml = localBrief
      ? `
      <section>
        <h2>Local Pickup Logistics &amp; RTO Context for ${escapeHtml(localBrief.areaLabel)}</h2>
        <h3>RTO Jurisdiction &amp; Series Context</h3>
        <p>${escapeHtml(localBrief.rtoJurisdictionNote)}</p>
        <h3>Mayapuri Pickup Dispatch Route</h3>
        <p>${escapeHtml(localBrief.dispatchCorridor)}</p>
        <h3>Common Two-Wheelers Retired in ${escapeHtml(localBrief.areaLabel)}</h3>
        <p>${escapeHtml(localBrief.commonVehicleMix)}</p>
        <h3>Basement, RWA &amp; Non-Running Recovery</h3>
        <p>${escapeHtml(localBrief.parkingAndRecoveryTip)}</p>
      </section>`
      : '';
    bodySectionsHtml = `
      <p>${escapeHtml(record.metaDescription)}</p>
      ${localBriefHtml}
      <section>
        <h2>Primary Two-Wheeler Scrapping Services in Delhi NCR</h2>
        <ul>
          <li><a href="/bike-scooty-models">All India Bike &amp; Scooty Models Catalogue (2009–2021)</a> — Search 17 manufacturers and over 110 Indian models with accurate manufacturing years.</li>
          <li><a href="/services/bike-scrapping">Old Bike Scrapping Service in Delhi NCR</a> — Commuter motorcycles, damaged, and non-running bikes.</li>
          <li><a href="/services/scooty-scrapping">Old Scooty &amp; Scooter Scrapping Delhi NCR</a> — Honda Activa, TVS Jupiter, Suzuki Access, Dio &amp; Scooty Pep+.</li>
          <li><a href="/services/motorcycle-scrapping">Heavy Motorcycle Scrapping</a> — Royal Enfield Bullet/Classic, Bajaj Pulsar, Yamaha FZ &amp; Apache.</li>
          <li><a href="/services/old-vehicle-pickup">Free Doorstep Pickup</a> — Recovery for running, rusted, or non-running two-wheelers across Delhi NCR.</li>
          <li><a href="/guides/bike-scrap-price-guide">Transparent Scrap Valuation &amp; On-the-Spot Payment</a> — Instant UPI or bank transfer at pickup.</li>
          <li><a href="/no-misuse-commitment">100% No-Misuse Commitment</a> — We do not resell vehicle parts, not even tyres.</li>
        </ul>
      </section>
      <section>
        <h2>Brand-Wise Two-Wheeler Scrapping Hubs</h2>
        <ul>${BRAND_SEO_PAGES.map((bp) => `<li><a href="${bp.path}">${escapeHtml(bp.displayName)} Scrap Dealer Delhi NCR</a></li>`).join('')}</ul>
      </section>
      <section>
        <h2>Popular Two-Wheeler Model Scrapping Guides</h2>
        <ul>${PRIORITY_MODEL_DETAIL_PAGES.map((pm) => `<li><a href="${pm.path}">${escapeHtml(pm.modelName)} Scrapping in Delhi NCR (${pm.validYears[0]}–${pm.validYears[pm.validYears.length - 1]})</a></li>`).join('')}</ul>
      </section>
      <section>
        <h2>Delhi NCR Service Areas Covered from E-114, Mayapuri</h2>
        <ul>${locationLinks.map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`).join('')}</ul>
      </section>
      <section>
        <h2>Frequently Asked Questions</h2>
        ${visibleFaqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}
      </section>
    `;
  }

  return `<div style="max-width:1120px;margin:0 auto;padding:24px 16px;font-family:Inter,sans-serif;color:#18211D;line-height:1.6">
    <header style="border-bottom:1px solid #CBE5D4;padding-bottom:16px;margin-bottom:24px">
      <a href="/" style="font-weight:800;font-size:20px;color:#072318;text-decoration:none">SCRAP ROOT</a>
      <p style="margin:4px 0 12px;font-size:13px;color:#0D6838">${escapeHtml(VERIFIED_BUSINESS_NAP.tagline)} — ${escapeHtml(VERIFIED_BUSINESS_NAP.fullAddress)}</p>
      <nav aria-label="Primary Navigation">
        ${navLinks.map((l) => `<a href="${l.href}" style="margin-right:12px;font-size:13px;color:#072318">${escapeHtml(l.label)}</a>`).join('')}
      </nav>
    </header>
    <main>
      ${breadcrumbHtml}
      <h1>${escapeHtml(record.h1)}</h1>
      ${bodySectionsHtml}
    </main>
    <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #CBE5D4;font-size:13px;color:#4F6659">
      <p><strong>SCRAP ROOT</strong> · ${escapeHtml(VERIFIED_BUSINESS_NAP.fullAddress)} · Phone / WhatsApp: <a href="tel:+918506925495">${escapeHtml(VERIFIED_BUSINESS_NAP.telephoneDisplay)}</a></p>
      <p>Service Areas: Delhi, Dwarka, Najafgarh, Janakpuri, Uttam Nagar, Rohini, Mayapuri, Noida, Greater Noida, Gurgaon (Gurugram), Ghaziabad, Faridabad.</p>
      <p>
        <a href="/">Home</a> ·
        <a href="/bike-scooty-models">Bike &amp; Scooty Models</a> ·
        <a href="/locations/bike-scrap-dealer-delhi">Scrap Bike Delhi</a> ·
        <a href="/locations/scooty-scrap-dealer-delhi">Scrap Scooty Delhi</a> ·
        <a href="/certificate-video-proof">Scrapping Certificate</a> ·
        <a href="/guides/two-wheeler-scrapping-document-checklist">Documents Required</a> ·
        <a href="/guides/bike-scrap-price-guide">Scrap Price Guide</a> ·
        <a href="/service-areas">Areas We Serve</a> ·
        <a href="/faqs">FAQ</a> ·
        <a href="/customer-reviews">Customer Reviews</a> ·
        <a href="/contact">Contact</a> ·
        <a href="/privacy-policy">Privacy Policy</a> ·
        <a href="/terms-and-conditions">Terms</a>
      </p>
    </footer>
  </div>`;
}
