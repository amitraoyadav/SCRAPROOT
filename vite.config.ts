import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import {
  COMPLETE_URL_INVENTORY,
  PRODUCTION_DOMAIN,
  generateSitemapXmlFromInventory,
} from './src/config/finalSeoEngineData.ts';
import { generateHostingerHtaccess } from './src/config/hostingerRedirects.ts';
import {
  buildRouteJsonLdGraph,
  renderStaticPrerenderHtml,
} from './src/config/seoSchemaAndPrerender.ts';

function isValidEnvToken(val: string | undefined): val is string {
  if (!val) return false;
  const trimmed = val.trim();
  return (
    trimmed.length > 4 &&
    !trimmed.startsWith('[') &&
    !trimmed.includes('REPLACE') &&
    !trimmed.includes('PLACEHOLDER')
  );
}

function escapeAttr(val: string): string {
  return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function injectRouteSeoIntoHtml(
  html: string,
  routePath: string,
  env: Record<string, string>
): string {
  const cleanPath =
    routePath.length > 1 && routePath.endsWith('/')
      ? routePath.slice(0, -1)
      : routePath || '/';

  const matched =
    COMPLETE_URL_INVENTORY.find((p) => p.path === cleanPath) ||
    COMPLETE_URL_INVENTORY.find((p) => p.path === '/');

  if (!matched) {
    return html;
  }

  const gscToken = env.VITE_GSC_VERIFICATION_CODE;

  const gscMetaTag = isValidEnvToken(gscToken)
    ? `<meta name="google-site-verification" content="${escapeAttr(gscToken.trim())}" />`
    : '';

  // Analytics & marketing tags (GA4 / Meta Pixel) are NEVER injected unconditionally in static HTML.
  // They are loaded dynamically on the client strictly after explicit visitor opt-in consent.
  const gaScriptTag = '';

  const jsonLdScript = `<script id="scrap-root-jsonld" type="application/ld+json">${JSON.stringify(
    buildRouteJsonLdGraph(matched.path)
  )}</script>`;

  const prerenderBodyHtml = renderStaticPrerenderHtml(matched.path);

  return html
    .replace('<!--__GSC_META__-->', gscMetaTag)
    .replace('<!--__GA4_SCRIPT__-->', gaScriptTag)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${matched.seoTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeAttr(matched.metaDescription)}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
      `<meta name="robots" content="${escapeAttr(matched.robotsMeta)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapeAttr(matched.canonicalUrl)}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[^"]*"\s*\/>/,
      `<link rel="alternate" hreflang="en-IN" href="${escapeAttr(matched.canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="${escapeAttr(matched.ogType)}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeAttr(matched.seoTitle)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeAttr(matched.metaDescription)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${escapeAttr(matched.canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${escapeAttr(matched.ogImage)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeAttr(matched.seoTitle)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeAttr(matched.metaDescription)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${escapeAttr(matched.ogImage)}" />`
    )
    .replace(
      /<script id="scrap-root-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
      jsonLdScript
    )
    .replace('<!--__PRERENDER_CONTENT__-->', prerenderBodyHtml);
}

export default defineConfig(({ mode }) => {
  const rootDir = import.meta.dirname;
  const env = loadEnv(mode, rootDir, '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'scrap-root-static-seo-prerenderer',
        transformIndexHtml(html, ctx) {
          const reqPath = (ctx.originalUrl || '/').split('?')[0];
          return injectRouteSeoIntoHtml(html, reqPath, env);
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const sitemapXml = generateSitemapXmlFromInventory();
          const publicSitemapPath = path.resolve(rootDir, 'public/sitemap.xml');
          fs.writeFileSync(publicSitemapPath, sitemapXml, 'utf-8');

          const distDir = path.resolve(rootDir, 'dist');
          const baseIndexPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(baseIndexPath)) {
            return;
          }
          fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

          // Generate Hostinger Apache/LiteSpeed production .htaccess inside dist/
          const canonicalPaths = COMPLETE_URL_INVENTORY.map((r) => r.path);
          const htaccessContent = generateHostingerHtaccess(canonicalPaths, PRODUCTION_DOMAIN);
          fs.writeFileSync(path.resolve(distDir, '.htaccess'), htaccessContent, 'utf-8');

          // Base HTML already has transformIndexHtml applied for '/', so reset <div id="root">...</div> cleanly
          const rawBuiltHtml = fs.readFileSync(baseIndexPath, 'utf-8');
          const baseShellHtml = rawBuiltHtml.replace(
            /<div id="root">[\s\S]*?<\/body>/,
            '<div id="root"><!--__PRERENDER_CONTENT__--></div>\n  </body>'
          );

          // Write fully prerendered HTML for homepage '/'
          fs.writeFileSync(baseIndexPath, injectRouteSeoIntoHtml(baseShellHtml, '/', env), 'utf-8');

          // Write prerendered HTML for all canonical routes in COMPLETE_URL_INVENTORY
          for (const record of COMPLETE_URL_INVENTORY) {
            if (record.path === '/') continue;
            const pageHtml = injectRouteSeoIntoHtml(baseShellHtml, record.path, env);

            if (record.path === '/404') {
              // Emit standard Apache ErrorDocument 404 /404.html (do not emit /404/index.html)
              fs.writeFileSync(path.resolve(distDir, '404.html'), pageHtml, 'utf-8');
              continue;
            }

            const relDir = record.path.replace(/^\//, '');
            const targetDir = path.resolve(distDir, relDir);
            fs.mkdirSync(targetDir, { recursive: true });
            fs.writeFileSync(path.resolve(targetDir, 'index.html'), pageHtml, 'utf-8');
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
