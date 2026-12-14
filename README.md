# SCRAP ROOT — Two-Wheeler Scrapping & Responsible Recycling (Delhi NCR)

**Tagline:** *The Best Way to Retire Your Vehicle.*  
**Physical Headquarters:** E-114, Mayapuri, New Delhi, India  
**Service Focus:** Bikes, Motorcycles, Scooties, and Scooters Only (Zero Four-Wheeler / Commercial Content)

---

## 1. Assumptions & Placeholders to Fill Before Launch

1. **Contact & Profile Environment Variables (`.env`):** Configure phone, WhatsApp, email, business hours, and Google Business Profile URL via `.env` (see `.env.example`).
2. **Confirmed Service Areas (`VITE_CONFIRMED_SERVICE_AREAS`):** By default, service areas are presented with the explicit operational note *"Delhi NCR, subject to pickup availability"* from the single verified address at **E-114, Mayapuri, New Delhi, India**, with zero fake branch offices.
3. **Search Console & GA4 Verification (`.env`):** Set `VITE_GSC_VERIFICATION_CODE` and `VITE_GA_ID` in your hosting environment variables when ready; when unset, both tags are omitted completely from built HTML.
4. **Default Social Sharing Image (`/og-image.jpg`):** Update or replace `/src/assets/images/scooter_motorcycle_recycling_1796712366196.jpg` (or place your branded `1200x630` photo at `/public/og-image.jpg`) with real on-site Mayapuri facility and pickup vehicle photographs.
5. **Pickup Request Endpoint & Verified Reviews Array:** Connect `VITE_LEAD_ENDPOINT_URL` to your production CRM/webhook when ready, and populate verified customer reviews only after real completed pickups (the app never invents or auto-publishes fake reviews or `aggregateRating` schema).

---

## 2. Project File Tree

```text
/
├── .env.example                           # Environment variable placeholders
├── README.md                              # Setup, build, deploy & post-launch SEO guide
├── index.html                             # Entry HTML (lang="en", hreflang="en-IN", JSON-LD @graph)
├── metadata.json                          # App metadata
├── package.json                           # Scripts & dependencies
├── tsconfig.json                          # TypeScript configuration
├── vercel.json                            # Production hosting config (security headers + 301 redirects)
├── vite.config.ts                         # Multi-route static HTML SEO prerender plugin
├── public/
│   ├── _headers                           # Netlify / Cloudflare Pages security headers
│   ├── robots.txt                         # Crawler directives & Sitemap reference
│   └── sitemap.xml                        # Canonical XML sitemap with <lastmod> dates
└── src/
    ├── App.tsx                            # Router & dynamic per-route head/schema controller
    ├── main.tsx                           # React root mount
    ├── index.css                          # Tailwind CSS + typography & focus rules
    ├── components/
    │   ├── CompactEstimateCard.tsx        # 4-field Pickup Request Form + honeypot & 30s rate limit
    │   ├── CustomerTrustSection.tsx       # Verified promises & process transparency
    │   ├── FaqSection.tsx                 # Accessible FAQ accordion
    │   ├── GuidesHubView.tsx              # Regulatory & document guides view
    │   ├── InteractiveProcessSection.tsx  # Step-by-step pickup & recycling walkthrough
    │   ├── OwnerConfigModal.tsx           # No-code owner configuration modal
    │   ├── RedesignBookingPanel.tsx       # Full-width 4-field booking panel
    │   ├── RedesignJournalView.tsx        # Editorial blog & resources system
    │   ├── RedesignSubpages.tsx           # Service, city hub, model & legal subpages
    │   ├── RedesignTransparencyShowcase.tsx
    │   ├── ResilientImage.tsx             # Explicit width/height & lazy-loaded image component
    │   ├── ScrapRootLogo.tsx              # Brand mark
    │   ├── SeoAuditReportView.tsx         # Internal noindex SEO, GSC & Business Intelligence console
    │   └── SmartEnquiryWizard.tsx         # 4-field modal enquiry wizard
    └── config/
        ├── businessConfig.ts              # Business NAP, verified promises, & reviews array
        ├── redesignData.ts                # Core, service, city hub & supporting page registry
        ├── seo30PagesData.ts              # Guides, blog articles & legacy 301 redirect map
        ├── seoMasterCommandData.ts        # Two-wheeler model guides & conversion helpers
        ├── finalSeoEngineData.ts          # 100-route audit inventory & PII-safe GA4 tracker
        ├── phase15OrganicGrowthEngine.ts  # Search Console REST client, CSV parser & CWV monitor
        └── phase16LeadBiEngine.ts         # Lead attribution, 7-stage CRM & post-pickup review workflow
```

---

## 3. Setup, Build & Deployment Steps

### Local Development
```bash
npm install
cp .env.example .env
npm run dev
```
The development server starts on `http://localhost:3000`.

### Production Build & Static Prerendering
```bash
npm run build
```
During `npm run build`, the custom `scrap-root-100-route-seo-prerenderer` plugin in `vite.config.ts` generates static `dist/<route>/index.html` files for every route (including `/`, `/sell-scrap-bike`, `/sell-scrap-scooty`, `/delhi`, `/noida`, `/ghaziabad`, `/gurugram`, `/faridabad`, `/service-areas`, `/price-guide`, `/documents`, `/models`, `/blog`, `/about`, `/contact`, `/privacy-policy`, `/terms`, `/responsible-recycling`, and `/404`) with route-specific `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<link rel="alternate" hreflang="en-IN">`, and Open Graph tags baked into initial HTML.

### Deployment
- **Vercel / Netlify / Cloudflare Pages:** Connect the repository and set the build command to `npm run build` and output directory to `dist`. Security headers and 301 redirects are preconfigured in `vercel.json` and `public/_headers`.
- **cPanel / Apache:** Upload the contents of `dist/` to `public_html/` and include the `.htaccess` rules provided inside `/seo-audit-report`.

---

## 4. Post-Launch SEO Checklist

1. **Google Search Console Verification & Sitemap Submission**
   - Verify domain ownership of `scraproot.com` via DNS TXT record (or set `VITE_GSC_VERIFICATION_CODE` in `.env`).
   - Submit `https://scraproot.com/sitemap.xml` in Search Console → **Sitemaps**.
   - Use the **URL Inspection** tool on `/`, `/bike-scooty-models`, `/locations/bike-scrap-dealer-delhi`, `/locations/scooty-scrap-dealer-delhi`, `/locations/bike-scrapping-noida`, `/locations/bike-scrapping-ghaziabad`, `/locations/bike-scrapping-gurugram`, and `/locations/faridabad-scrapping` to request priority indexing.
2. **Google Business Profile (Exact NAP Alignment)**
   - Ensure your Google Business Profile matches the exact website NAP:
     - **Name:** `SCRAP ROOT`
     - **Address:** `E-114, Mayapuri, New Delhi, Delhi`
     - **Phone:** `+91 85069 25495`
     - **Primary Category:** `Recycling Center`
   - Do not create duplicate branch listings for cities where you only provide doorstep pickup.
3. **Bing Webmaster Tools**
   - Import your verified property from Google Search Console into Bing Webmaster Tools and submit `https://scraproot.com/sitemap.xml`.
4. **Google Maps Listing Photos**
   - Upload authentic, geo-tagged photos of the **E-114, Mayapuri** facility, pickup vehicles, weighing scale, and handover documentation process.
5. **Honest Review Request Process for Real Customers**
   - After a pickup is marked **`Pickup completed`** in the Phase 16 CRM (`/seo-audit-report`), use the **Request Honest Review (WhatsApp)** button to invite the customer to leave genuine feedback on Google Business Profile. Never fabricate or auto-publish reviews.
6. **Monthly Indexing, CTR & Broken Link Checks**
   - Export `Queries.csv` and `Pages.csv` from Google Search Console monthly and import them into `/seo-audit-report` to identify high-impression/low-CTR pages, monitor the 10 priority Delhi NCR keywords, and confirm zero broken links or coverage errors.
