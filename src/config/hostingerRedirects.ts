// ============================================================================
// SCRAP ROOT — UNIFIED CANONICAL REDIRECT REGISTRY & HOSTINGER .htaccess ENGINE
// Single source of truth for all Hostinger Apache / LiteSpeed 301 redirects,
// HTTPS & domain canonicalization, prerendered folder routing, genuine 404s,
// security headers, and noindex X-Robots-Tag rules.
// ============================================================================

export interface RedirectRuleSpec {
  source: string;
  destination: string;
  isHostRedirect: boolean;
  reason: string;
}

export const HOST_CANONICAL_REDIRECTS: RedirectRuleSpec[] = [
  {
    source: 'https://www.scraproot.com/:path*',
    destination: 'https://scraproot.com/:path*',
    isHostRedirect: true,
    reason: 'Canonicalize www subdomain to apex https://scraproot.com',
  },
  {
    source: 'https://scraproot.in/:path*',
    destination: 'https://scraproot.com/:path*',
    isHostRedirect: true,
    reason: 'Redirect legacy .in apex domain to canonical https://scraproot.com',
  },
  {
    source: 'https://www.scraproot.in/:path*',
    destination: 'https://scraproot.com/:path*',
    isHostRedirect: true,
    reason: 'Redirect legacy www.scraproot.in host to canonical https://scraproot.com',
  },
];

/**
 * Unified legacy & alias 301 path redirects.
 * Every source is exact-matched (^slug/?$) so valid child routes such as
 * /bike-scrapping/bajaj-pulsar-150 and /scooty-scrapping/honda-activa are never affected.
 */
export const LEGACY_PATH_REDIRECTS: RedirectRuleSpec[] = [
  // Short service & commercial aliases
  {
    source: '/bike-scrapping',
    destination: '/services/bike-scrapping',
    isHostRedirect: false,
    reason: 'Short service slug -> canonical bike scrapping service page',
  },
  {
    source: '/scooty-scrapping',
    destination: '/services/scooty-scrapping',
    isHostRedirect: false,
    reason: 'Short service slug -> canonical scooty scrapping service page',
  },
  {
    source: '/sell-scrap-bike',
    destination: '/services/bike-scrapping',
    isHostRedirect: false,
    reason: 'Legacy landing slug -> canonical bike scrapping service page',
  },
  {
    source: '/sell-scrap-scooty',
    destination: '/services/scooty-scrapping',
    isHostRedirect: false,
    reason: 'Legacy landing slug -> canonical scooty scrapping service page',
  },
  // Retired non-two-wheeler service slugs
  {
    source: '/services/car-scrapping',
    destination: '/services/bike-scrapping',
    isHostRedirect: false,
    reason: 'Retired 4-wheeler slug -> canonical two-wheeler bike scrapping service',
  },
  {
    source: '/services/commercial-scrapping',
    destination: '/services/two-wheeler-scrapping',
    isHostRedirect: false,
    reason: 'Retired commercial slug -> canonical two-wheeler scrapping hub',
  },
  {
    source: '/services/commercial-vehicle-scrapping',
    destination: '/services/two-wheeler-scrapping',
    isHostRedirect: false,
    reason: 'Retired commercial vehicle slug -> canonical two-wheeler scrapping hub',
  },
  {
    source: '/services/truck-scrapping',
    destination: '/services/two-wheeler-scrapping',
    isHostRedirect: false,
    reason: 'Retired truck slug -> canonical two-wheeler scrapping hub',
  },
  {
    source: '/services/three-wheeler-scrapping',
    destination: '/services/scooty-scrapping',
    isHostRedirect: false,
    reason: 'Retired three-wheeler slug -> canonical scooty scrapping service',
  },
  // Legacy /locations/* aliases
  {
    source: '/locations/delhi-scrapping',
    destination: '/locations/bike-scrap-dealer-delhi',
    isHostRedirect: false,
    reason: 'Legacy Delhi slug -> canonical Delhi bike scrap dealer page',
  },
  {
    source: '/locations/noida-scrapping',
    destination: '/locations/bike-scrapping-noida',
    isHostRedirect: false,
    reason: 'Legacy Noida slug -> canonical Noida bike scrapping page',
  },
  {
    source: '/locations/gurugram-scrapping',
    destination: '/locations/bike-scrapping-gurugram',
    isHostRedirect: false,
    reason: 'Legacy Gurugram slug -> canonical Gurugram bike scrapping page',
  },
  {
    source: '/locations/ghaziabad-scrapping',
    destination: '/locations/bike-scrapping-ghaziabad',
    isHostRedirect: false,
    reason: 'Legacy Ghaziabad slug -> canonical Ghaziabad bike scrapping page',
  },
  {
    source: '/locations/mayapuri-scrapping',
    destination: '/locations/bike-scrapping-mayapuri',
    isHostRedirect: false,
    reason: 'Legacy Mayapuri slug -> canonical Mayapuri bike scrapping page',
  },
  {
    source: '/locations/dwarka-scrapping',
    destination: '/locations/bike-scrap-dealer-dwarka',
    isHostRedirect: false,
    reason: 'Legacy Dwarka slug -> canonical Dwarka bike scrap dealer page',
  },
  {
    source: '/locations/najafgarh-scrapping',
    destination: '/locations/bike-scrap-dealer-najafgarh',
    isHostRedirect: false,
    reason: 'Legacy Najafgarh slug -> canonical Najafgarh bike scrap dealer page',
  },
  // Root-level short city & topic aliases
  {
    source: '/delhi',
    destination: '/locations/bike-scrap-dealer-delhi',
    isHostRedirect: false,
    reason: 'Short city slug -> canonical Delhi bike scrap dealer page',
  },
  {
    source: '/noida',
    destination: '/locations/bike-scrapping-noida',
    isHostRedirect: false,
    reason: 'Short city slug -> canonical Noida bike scrapping page',
  },
  {
    source: '/ghaziabad',
    destination: '/locations/bike-scrapping-ghaziabad',
    isHostRedirect: false,
    reason: 'Short city slug -> canonical Ghaziabad bike scrapping page',
  },
  {
    source: '/gurugram',
    destination: '/locations/bike-scrapping-gurugram',
    isHostRedirect: false,
    reason: 'Short city slug -> canonical Gurugram bike scrapping page',
  },
  {
    source: '/gurgaon',
    destination: '/locations/bike-scrapping-gurugram',
    isHostRedirect: false,
    reason: 'Alternate spelling slug -> canonical Gurugram bike scrapping page',
  },
  {
    source: '/faridabad',
    destination: '/locations/faridabad-scrapping',
    isHostRedirect: false,
    reason: 'Short city slug -> canonical Faridabad scrapping page',
  },
  {
    source: '/scrap-bike-delhi',
    destination: '/locations/bike-scrap-dealer-delhi',
    isHostRedirect: false,
    reason: 'Legacy Delhi bike slug -> canonical Delhi bike scrap dealer page',
  },
  {
    source: '/scrap-scooty-delhi',
    destination: '/locations/scooty-scrap-dealer-delhi',
    isHostRedirect: false,
    reason: 'Legacy Delhi scooty slug -> canonical Delhi scooty scrap dealer page',
  },
  // Legacy /journal & /journal/* -> /blog & /guides
  {
    source: '/journal',
    destination: '/blog',
    isHostRedirect: false,
    reason: 'Legacy journal hub -> canonical /blog hub',
  },
  {
    source: '/journal/how-to-scrap-an-old-bike-in-delhi',
    destination: '/blog/how-to-scrap-an-old-bike-in-delhi',
    isHostRedirect: false,
    reason: 'Legacy journal article -> canonical /blog article',
  },
  {
    source: '/journal/what-determines-old-bike-scrap-value',
    destination: '/blog/what-determines-old-bike-scrap-value',
    isHostRedirect: false,
    reason: 'Legacy journal article -> canonical /blog article',
  },
  {
    source: '/journal/how-scooty-scrapping-works',
    destination: '/blog/how-scooty-scrapping-works',
    isHostRedirect: false,
    reason: 'Legacy journal article -> canonical /blog article',
  },
  {
    source: '/journal/scrap-or-sell-your-old-motorcycle',
    destination: '/blog/scrap-or-sell-your-old-motorcycle',
    isHostRedirect: false,
    reason: 'Legacy journal article -> canonical /blog article',
  },
  {
    source: '/journal/how-to-protect-yourself-during-vehicle-handover',
    destination: '/blog/how-to-protect-yourself-during-vehicle-handover',
    isHostRedirect: false,
    reason: 'Legacy journal article -> canonical /blog article',
  },
  {
    source: '/journal/what-happens-after-a-vehicle-is-scrapped',
    destination: '/blog/what-happens-after-a-two-wheeler-is-scrapped',
    isHostRedirect: false,
    reason: 'Legacy journal article -> canonical two-wheeler scrapping article',
  },
  {
    source: '/journal/documents-required-for-bike-scrapping',
    destination: '/guides/two-wheeler-scrapping-document-checklist',
    isHostRedirect: false,
    reason: 'Legacy journal documents post -> canonical document checklist guide',
  },
  {
    source: '/journal/vehicle-scrapping-rules-and-documents-in-india',
    destination: '/guides/15-year-and-20-year-vehicle-rules-explained',
    isHostRedirect: false,
    reason: 'Legacy journal rules post -> canonical 15/20-year vehicle rules guide',
  },
  // Short guide, legal, FAQ & certificate aliases
  {
    source: '/price-guide',
    destination: '/guides/bike-scrap-price-guide',
    isHostRedirect: false,
    reason: 'Short guide slug -> canonical bike scrap price guide',
  },
  {
    source: '/scrap-price-guide',
    destination: '/guides/bike-scrap-price-guide',
    isHostRedirect: false,
    reason: 'Alternate price guide slug -> canonical bike scrap price guide',
  },
  {
    source: '/documents',
    destination: '/guides/two-wheeler-scrapping-document-checklist',
    isHostRedirect: false,
    reason: 'Short documents slug -> canonical document checklist guide',
  },
  {
    source: '/documents-required',
    destination: '/guides/two-wheeler-scrapping-document-checklist',
    isHostRedirect: false,
    reason: 'Alternate documents slug -> canonical document checklist guide',
  },
  {
    source: '/scrapping-certificate',
    destination: '/certificate-video-proof',
    isHostRedirect: false,
    reason: 'Alternate certificate slug -> canonical certificate & video proof page',
  },
  {
    source: '/areas-we-serve',
    destination: '/service-areas',
    isHostRedirect: false,
    reason: 'Alternate areas slug -> canonical service areas page',
  },
  {
    source: '/faq',
    destination: '/faqs',
    isHostRedirect: false,
    reason: 'Singular FAQ slug -> canonical /faqs page',
  },
  {
    source: '/terms',
    destination: '/terms-and-conditions',
    isHostRedirect: false,
    reason: 'Short legal slug -> canonical terms and conditions page',
  },
  {
    source: '/responsible-recycling',
    destination: '/no-misuse-commitment',
    isHostRedirect: false,
    reason: 'Legacy commitment slug -> canonical no-misuse commitment page',
  },
  // Model slug normalization
  {
    source: '/bike-scrapping/yamaha-fz-s',
    destination: '/bike-scrapping/yamaha-fzs',
    isHostRedirect: false,
    reason: 'Hyphenated model slug -> canonical Yamaha FZ-S page',
  },
];

export const ALL_CANONICAL_REDIRECTS: RedirectRuleSpec[] = [
  ...HOST_CANONICAL_REDIRECTS,
  ...LEGACY_PATH_REDIRECTS,
];

export const LEGACY_REDIRECT_LOOKUP: Record<string, string> = Object.fromEntries(
  LEGACY_PATH_REDIRECTS.map((r) => [r.source, r.destination])
);

function escapeRegexLiteral(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Validates redirect rules against canonical route inventory and generates
 * a production-ready Apache / LiteSpeed .htaccess file for Hostinger hPanel.
 * Throws during build if any redirect conflicts with a canonical page or loops.
 */
export function generateHostingerHtaccess(
  validCanonicalPaths: Iterable<string>,
  canonicalOrigin = 'https://scraproot.com'
): string {
  const canonicalSet = new Set(validCanonicalPaths);
  const seenSources = new Set<string>();

  for (const rule of LEGACY_PATH_REDIRECTS) {
    if (seenSources.has(rule.source)) {
      throw new Error(`Duplicate redirect source in LEGACY_PATH_REDIRECTS: ${rule.source}`);
    }
    seenSources.add(rule.source);

    if (canonicalSet.has(rule.source)) {
      throw new Error(
        `Redirect conflict: "${rule.source}" is also a valid canonical route in COMPLETE_URL_INVENTORY.`
      );
    }
    if (!canonicalSet.has(rule.destination)) {
      throw new Error(
        `Invalid redirect destination: "${rule.destination}" for source "${rule.source}" does not exist in COMPLETE_URL_INVENTORY.`
      );
    }
    if (rule.source === rule.destination) {
      throw new Error(`Redirect loop detected: "${rule.source}" redirects to itself.`);
    }
  }

  // Ensure zero redirect chains (no destination is also a source)
  for (const rule of LEGACY_PATH_REDIRECTS) {
    if (seenSources.has(rule.destination)) {
      throw new Error(
        `Redirect chain detected: "${rule.source}" -> "${rule.destination}", which is also a redirect source.`
      );
    }
  }

  const origin = canonicalOrigin.replace(/\/+$/, '');
  const legacyRedirectLines = LEGACY_PATH_REDIRECTS.map((rule) => {
    const trimmedSource = rule.source.replace(/^\/+/, '');
    const regexSource = escapeRegexLiteral(trimmedSource);
    return `  RewriteRule ^${regexSource}/?$ ${origin}${rule.destination} [R=301,L]`;
  });

  const lines: string[] = [
    '# ============================================================================',
    '# SCRAP ROOT — HOSTINGER APACHE / LITESPEED PRODUCTION .htaccess',
    '# Auto-generated during `npm run build` from src/config/hostingerRedirects.ts',
    '# ============================================================================',
    '',
    'Options -Indexes -MultiViews',
    'DirectoryIndex index.html',
    'DirectorySlash Off',
    'ErrorDocument 404 /404.html',
    '',
    '<IfModule mod_rewrite.c>',
    '  RewriteEngine On',
    '  RewriteBase /',
    '',
    '  # 1. Force HTTPS (Hostinger hCDN / LiteSpeed proxy-safe — prevents redirect loops)',
    '  RewriteCond %{HTTPS} !=on',
    '  RewriteCond %{HTTP:X-Forwarded-Proto} !https [NC]',
    `  RewriteRule ^(.*)$ ${origin}/$1 [R=301,L]`,
    '',
    '  # 2. Canonical Host 301 Redirects (www.scraproot.com, scraproot.in, www.scraproot.in -> https://scraproot.com)',
    '  RewriteCond %{HTTP_HOST} ^(www\\.scraproot\\.com|scraproot\\.in|www\\.scraproot\\.in)$ [NC]',
    `  RewriteRule ^(.*)$ ${origin}/$1 [R=301,L]`,
    '',
    `  # 3. Legacy & Alias 301 Path Redirects (${LEGACY_PATH_REDIRECTS.length} exact-anchored rules; query strings preserved)`,
    ...legacyRedirectLines,
    '',
    '  # 4. Return genuine HTTP 404 for explicit /404 requests',
    '  RewriteRule ^404/?$ - [R=404,L]',
    '',
    '  # 5. Canonicalize trailing slash -> non-trailing-slash for prerendered route folders',
    '  RewriteCond %{REQUEST_FILENAME} -d',
    '  RewriteCond %{REQUEST_FILENAME}/index.html -f',
    `  RewriteRule ^(.+)/$ ${origin}/$1 [R=301,L]`,
    '',
    '  # 6. Serve prerendered route folder index.html cleanly at canonical non-trailing-slash URL (HTTP 200)',
    '  RewriteCond %{REQUEST_FILENAME} !-f',
    '  RewriteCond %{REQUEST_FILENAME} -d',
    '  RewriteCond %{REQUEST_FILENAME}/index.html -f',
    '  RewriteRule ^(.+?)$ $1/index.html [L]',
    '',
    '  # 7. Prevent HTTP 403 directory listing errors on non-route parent folders (e.g., /locations, /brands, /assets)',
    '  #    Return genuine HTTP 404 via ErrorDocument 404 /404.html instead of 403 or homepage 200',
    '  RewriteCond %{REQUEST_URI} !^/$',
    '  RewriteCond %{REQUEST_FILENAME} -d',
    '  RewriteCond %{REQUEST_FILENAME}/index.html !-f',
    '  RewriteRule ^ - [R=404,L]',
    '',
    '  # 8. Unknown URLs intentionally fall through with NO catch-all rewrite to /index.html,',
    '  #    ensuring Apache/LiteSpeed returns genuine HTTP 404 with /404.html.',
    '</IfModule>',
    '',
    '# Security Headers, X-Robots-Tag Noindex & Caching (Native Apache/LiteSpeed — no vercel.json or _headers needed)',
    '<IfModule mod_headers.c>',
    '  Header always set Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"',
    '  Header always set X-Content-Type-Options "nosniff"',
    '  Header always set X-Frame-Options "SAMEORIGIN"',
    '  Header always set Referrer-Policy "strict-origin-when-cross-origin"',
    '  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"',
    '',
    '  SetEnvIf Request_URI "^/(seo-audit-report|404)(/|\\.|\\?|$)" SCRAPROOT_NOINDEX=1',
    '  Header always set X-Robots-Tag "noindex, nofollow" env=SCRAPROOT_NOINDEX',
    '',
    '  <FilesMatch "\\.(js|css|jpg|jpeg|png|webp|svg|woff2|ico)$">',
    '    Header set Cache-Control "public, max-age=31536000, immutable"',
    '  </FilesMatch>',
    '',
    '  <FilesMatch "^(sitemap\\.xml|robots\\.txt)$">',
    '    Header set Cache-Control "public, max-age=3600"',
    '  </FilesMatch>',
    '',
    '  <FilesMatch "\\.html$">',
    '    Header set Cache-Control "public, max-age=0, must-revalidate"',
    '  </FilesMatch>',
    '</IfModule>',
    '',
    '<IfModule mod_deflate.c>',
    '  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json application/xml image/svg+xml',
    '</IfModule>',
    '',
  ];

  return lines.join('\n');
}
