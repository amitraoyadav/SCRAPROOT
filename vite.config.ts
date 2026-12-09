import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {
  COMPLETE_URL_INVENTORY,
  generateSitemapXmlFromInventory,
} from './src/config/finalSeoEngineData';

const CLEAN_ROUTE_PRERENDER_ALIASES: Record<
  string,
  {
    targetPath: string;
    seoTitle: string;
    metaDescription: string;
  }
> = {
  '/sell-scrap-bike': {
    targetPath: '/services/bike-scrapping',
    seoTitle: 'Sell Scrap Bike in Delhi NCR | Free Pickup | SCRAP ROOT',
    metaDescription:
      'Scrap your old, damaged, or non-running bike in Delhi NCR. Free doorstep pickup, competitive scrap valuation, instant payment at pickup & safe document handling.',
  },
  '/sell-scrap-scooty': {
    targetPath: '/services/scooty-scrapping',
    seoTitle: 'Sell Scrap Scooty in Delhi NCR | Free Pickup | SCRAP ROOT',
    metaDescription:
      'Retire your old scooty or gearless scooter in Delhi NCR. Free doorstep pickup, competitive scrap valuation, instant payment at pickup & responsible recycling.',
  },
  '/delhi': {
    targetPath: '/locations/bike-scrap-dealer-delhi',
    seoTitle: 'Scrap Bike & Scooty Pickup in Delhi | SCRAP ROOT Mayapuri',
    metaDescription:
      'Doorstep old bike and scooty scrapping pickup across Delhi from E-114, Mayapuri, New Delhi. Free pickup, instant payment at handover & safe document handling.',
  },
  '/noida': {
    targetPath: '/locations/bike-scrapping-noida',
    seoTitle: 'Scrap Bike & Scooty Pickup in Noida | SCRAP ROOT',
    metaDescription:
      'Request doorstep pickup for old bikes and scooties in Noida, subject to pickup availability. Competitive valuation, instant payment & responsible recycling.',
  },
  '/ghaziabad': {
    targetPath: '/locations/bike-scrapping-ghaziabad',
    seoTitle: 'Scrap Bike & Scooty Pickup in Ghaziabad | SCRAP ROOT',
    metaDescription:
      'Doorstep old bike and scooty scrapping pickup in Ghaziabad, subject to pickup availability. Free pickup, instant payment at handover & transparent process.',
  },
  '/gurugram': {
    targetPath: '/locations/bike-scrapping-gurugram',
    seoTitle: 'Scrap Bike & Scooty Pickup in Gurugram | SCRAP ROOT',
    metaDescription:
      'Doorstep old bike and scooty scrapping pickup in Gurugram, subject to pickup availability. Free pickup, competitive valuation & instant payment at pickup.',
  },
  '/faridabad': {
    targetPath: '/locations/faridabad-scrapping',
    seoTitle: 'Scrap Bike & Scooty Pickup in Faridabad | SCRAP ROOT',
    metaDescription:
      'Doorstep old bike and scooty scrapping pickup in Faridabad, subject to pickup availability. Free pickup, instant payment at pickup & responsible recycling.',
  },
  '/price-guide': {
    targetPath: '/guides/bike-scrap-price-guide',
    seoTitle: 'Two-Wheeler Scrap Price Guide Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Learn what affects a bike or scooty scrap valuation in Delhi NCR: model, age, condition, documents, metal weight, and current scrap rates calculated at pickup.',
  },
  '/documents': {
    targetPath: '/guides/two-wheeler-scrapping-document-checklist',
    seoTitle: 'Documents Needed for Bike & Scooty Scrapping | SCRAP ROOT',
    metaDescription:
      'Checklist of documents typically needed for two-wheeler scrapping in Delhi NCR. Verify current requirements with official sources before relying on this.',
  },
  '/terms': {
    targetPath: '/terms-and-conditions',
    seoTitle: 'Terms of Service | Two-Wheeler Scrapping | SCRAP ROOT',
    metaDescription:
      'Review SCRAP ROOT terms for two-wheeler scrapping pickup requests, ownership verification, valuation at pickup, and responsible recycling in Delhi NCR.',
  },
  '/responsible-recycling': {
    targetPath: '/no-misuse-commitment',
    seoTitle: 'Responsible Two-Wheeler Recycling Process | SCRAP ROOT',
    metaDescription:
      'How SCRAP ROOT responsibly recycles end-of-life bikes and scooties at E-114, Mayapuri, New Delhi with safe depollution and documented vehicle handling.',
  },
};

function injectRouteSeoIntoHtml(html: string, routePath: string): string {
  const cleanPath =
    routePath.length > 1 && routePath.endsWith('/')
      ? routePath.slice(0, -1)
      : routePath || '/';

  const aliasSpec = CLEAN_ROUTE_PRERENDER_ALIASES[cleanPath];
  const matched =
    COMPLETE_URL_INVENTORY.find((p) => p.path === cleanPath) ||
    (aliasSpec
      ? COMPLETE_URL_INVENTORY.find((p) => p.path === aliasSpec.targetPath)
      : undefined);

  if (!matched) {
    return html;
  }

  const finalTitle = aliasSpec ? aliasSpec.seoTitle : matched.seoTitle;
  const finalDesc = aliasSpec ? aliasSpec.metaDescription : matched.metaDescription;
  const finalCanonical = aliasSpec
    ? `https://scraproot.in${cleanPath}`
    : matched.canonicalUrl;

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${finalTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${finalDesc}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
      `<meta name="robots" content="${matched.robotsMeta}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${finalCanonical}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[^"]*"\s*\/>/,
      `<link rel="alternate" hreflang="en-IN" href="${finalCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="${matched.ogType}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${finalTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${finalDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${finalCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${matched.ogImage}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${finalTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${finalDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${matched.ogImage}" />`
    );
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'scrap-root-100-route-seo-prerenderer',
        transformIndexHtml(html, ctx) {
          const reqPath = (ctx.originalUrl || '/').split('?')[0];
          return injectRouteSeoIntoHtml(html, reqPath);
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const sitemapXml = generateSitemapXmlFromInventory();
          const publicSitemapPath = path.resolve(__dirname, 'public/sitemap.xml');
          fs.writeFileSync(publicSitemapPath, sitemapXml, 'utf-8');

          const distDir = path.resolve(__dirname, 'dist');
          const baseIndexPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(baseIndexPath)) {
            return;
          }
          fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

          const baseHtml = fs.readFileSync(baseIndexPath, 'utf-8');
          const allPrerenderPaths = new Set<string>([
            ...COMPLETE_URL_INVENTORY.map((p) => p.path),
            ...Object.keys(CLEAN_ROUTE_PRERENDER_ALIASES),
          ]);
          for (const routePath of allPrerenderPaths) {
            if (routePath === '/') continue;
            const relDir = routePath.replace(/^\//, '');
            const targetDir = path.resolve(distDir, relDir);
            fs.mkdirSync(targetDir, {recursive: true});
            const pageHtml = injectRouteSeoIntoHtml(baseHtml, routePath);
            fs.writeFileSync(path.resolve(targetDir, 'index.html'), pageHtml, 'utf-8');
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
