import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {SEO_30_PAGES_MANIFEST} from './src/config/seo30PagesData';

function injectRouteSeoIntoHtml(html: string, routePath: string): string {
  const cleanPath =
    routePath.length > 1 && routePath.endsWith('/')
      ? routePath.slice(0, -1)
      : routePath || '/';
  const matched = SEO_30_PAGES_MANIFEST.find((p) => p.canonicalPath === cleanPath);
  if (!matched) {
    return html;
  }
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${matched.seoTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${matched.metaDescription}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${matched.fullCanonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${matched.seoTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${matched.metaDescription}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${matched.fullCanonicalUrl}" />`
    );
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'scrap-root-30-page-seo-injector',
        transformIndexHtml(html, ctx) {
          const reqPath = (ctx.originalUrl || '/').split('?')[0];
          return injectRouteSeoIntoHtml(html, reqPath);
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const baseIndexPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(baseIndexPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(baseIndexPath, 'utf-8');
          for (const page of SEO_30_PAGES_MANIFEST) {
            if (page.canonicalPath === '/') continue;
            const relDir = page.canonicalPath.replace(/^\//, '');
            const targetDir = path.resolve(distDir, relDir);
            fs.mkdirSync(targetDir, {recursive: true});
            const pageHtml = injectRouteSeoIntoHtml(baseHtml, page.canonicalPath);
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
