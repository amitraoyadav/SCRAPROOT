// ============================================================================
// SCRAP ROOT — PHASE 2: BRAND-WISE SEO, LOCAL NCR INTELLIGENCE, NON-CANNIBALIZING
// KEYWORD MAP, REAL COMPETITOR BENCHMARK & GOOGLE RANKING TRACKER ENGINE
// Strict Evidence Policy:
// - ZERO fabricated search volumes, CPC, difficulty scores, or competitor ranks.
// - Live production audit reflects actual HTTP/HTML checks on https://scraproot.com/.
// - Competitor benchmark reflects actual live HTTP/HTML/sitemap crawls of the 4 domains.
// - Google Ranking Tracker populates metrics strictly from connected/imported GSC data
//   and real local attributed enquiries.
// ============================================================================

import { CatalogueManufacturer, CatalogueVehicleType } from './indiaVehicleCatalogueData';
import { GscConnectionState } from './phase15OrganicGrowthEngine';
import { AttributedLeadRecord } from './phase16LeadBiEngine';

export interface BrandSeoPageProfile {
  path: string;
  slug: string;
  brand: CatalogueManufacturer;
  displayName: string;
  vehicleScope: 'Bikes & Motorcycles' | 'Bikes & Scooties' | 'Cruiser & Retro Motorcycles';
  seoTitle: string;
  metaDescription: string;
  h1: string;
  introSummary: string;
  brandScrappingHighlights: string[];
  chassisAndEngineTip: string;
  priorityModelPaths: string[];
  legacyModelGuideSlugs: string[];
  localNcrFocus: Array<{ label: string; href: string }>;
  faqs: Array<{ q: string; a: string }>;
}

export const BRAND_SEO_PAGES: BrandSeoPageProfile[] = [
  {
    path: '/brands/hero-bike-scrapping',
    slug: 'hero-bike-scrapping',
    brand: 'Hero',
    displayName: 'Hero & Hero Honda',
    vehicleScope: 'Bikes & Scooties',
    seoTitle: 'Hero & Hero Honda Bike Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap old Hero & Hero Honda bikes and scooters (2009–2021) in Delhi NCR. Splendor, Passion, HF Deluxe, Glamour, Pleasure & Maestro free doorstep pickup.',
    h1: 'Scrap Your Old Hero & Hero Honda Bike or Scooty in Delhi NCR',
    introSummary:
      'SCRAP ROOT provides doorstep pickup, fair weight-and-completeness scrap valuation, instant UPI/cash payment, and RVSF scrapping certificate coordination for every 2009–2021 Hero MotoCorp and legacy Hero Honda two-wheeler across Delhi NCR.',
    brandScrappingHighlights: [
      'Full coverage for pre-2011 Hero Honda models (CD Dawn, CD Deluxe, Splendor+, Passion Pro, CBZ Xtreme, Karizma R) crossing the 15-year Delhi NCR petrol threshold.',
      'We scrap both Hero motorcycles (Splendor, HF Deluxe, Glamour, Super Splendor, Xtreme) and Hero scooters (Pleasure, Maestro, Maestro Edge, Destini 125).',
      'Direct UPI or cash payout at your doorstep without forcing a new dealership vehicle purchase.',
      '100% No-Misuse Commitment — engines, frames, tanks, and even used tyres are never resold.',
    ],
    chassisAndEngineTip:
      'Hero and Hero Honda 17-character VINs (usually starting with MBL) are stamped on the right side of the steering head tube; engine numbers sit on the left lower crankcase near the gear pedal.',
    priorityModelPaths: ['/bike-scrapping/hero-splendor-plus'],
    legacyModelGuideSlugs: [
      'hero-splendor-scrapping',
      'hero-passion-scrapping',
      'hero-hf-deluxe-scrapping',
      'hero-glamour-scrapping',
      'hero-maestro-scrapping',
    ],
    localNcrFocus: [
      { label: 'Hero bike scrap dealer Delhi', href: '/locations/bike-scrap-dealer-delhi' },
      { label: 'Hero Splendor scrap Gurgaon', href: '/locations/bike-scrapping-gurugram' },
      { label: 'Hero bike scrap Dwarka', href: '/locations/bike-scrap-dealer-dwarka' },
      { label: 'Hero bike scrap Najafgarh', href: '/locations/bike-scrap-dealer-najafgarh' },
      { label: 'Hero bike scrap Noida', href: '/locations/bike-scrapping-noida' },
    ],
    faqs: [
      {
        q: 'Do you scrap old Hero Honda bikes whose brand name changed to Hero MotoCorp?',
        a: 'Yes. Both pre-2011 Hero Honda motorcycles/scooters and 2011–2021 Hero MotoCorp models are accepted with full documentation verification.',
      },
      {
        q: 'Do I have to buy a new Hero bike to scrap my old Hero with SCRAP ROOT?',
        a: 'No. Unlike dealership exchange offers, SCRAP ROOT pays you direct UPI or cash at your doorstep with zero obligation to purchase a replacement vehicle.',
      },
      {
        q: 'Can you pick up a rusted or non-running Hero Splendor or Pleasure from home?',
        a: 'Yes. Free doorstep pickup covers non-running, flat-tyre, and long-parked Hero bikes and scooters across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
      },
    ],
  },
  {
    path: '/brands/honda-bike-scooty-scrapping',
    slug: 'honda-bike-scooty-scrapping',
    brand: 'Honda',
    displayName: 'Honda Two-Wheelers',
    vehicleScope: 'Bikes & Scooties',
    seoTitle: 'Honda Bike & Activa Scooty Scrap Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap old Honda Activa, Dio, Aviator, Shine, Unicorn & Dream bikes (2009–2021) in Delhi NCR. Free doorstep pickup, instant UPI/cash & RVSF docs.',
    h1: 'Scrap Your Old Honda Bike or Scooty in Delhi NCR – Free Pickup',
    introSummary:
      'Retire old Honda scooters (Activa 110, Activa 3G/4G/5G/6G, Activa 125, Dio, Aviator, Grazia) and Honda motorcycles (CB Shine, Unicorn, Dream Yuga, Livo, Hornet) across Delhi NCR with transparent valuation and on-the-spot payment.',
    brandScrappingHighlights: [
      'Accurate distinction between metal-body Honda Activa generations and fibre-body Honda Dio/Grazia scooters during kerb-weight scrap assessment.',
      'Free recovery for dead-battery, seized-CVT, or jammed-drum Honda scooters parked in apartments and residential sectors.',
      'Covers 2009–2021 Honda motorcycles including CB Shine, Shine SP, CB Unicorn 150/160, CB Trigger, CBR 150R/250R, and Dream series.',
      'Written handover receipt at pickup plus scrapping certificate coordination through our configured RVSF channel.',
    ],
    chassisAndEngineTip:
      'On Honda Activa/Dio scooters, check the frame VIN (ME4 prefix) inside the under-seat frame tab or rear cowl panel. On Honda motorcycles, inspect the right steering neck tube.',
    priorityModelPaths: [
      '/scooty-scrapping/honda-activa',
      '/scooty-scrapping/honda-dio',
      '/bike-scrapping/honda-shine',
    ],
    legacyModelGuideSlugs: [
      'honda-activa-scrapping',
      'honda-dio-scrapping',
      'honda-shine-scrapping',
      'honda-unicorn-scrapping',
    ],
    localNcrFocus: [
      { label: 'Honda Activa scrap Delhi', href: '/locations/scooty-scrap-dealer-delhi' },
      { label: 'Honda Dio scrap Dwarka', href: '/locations/bike-scrap-dealer-dwarka' },
      { label: 'Honda scooty scrap Noida', href: '/locations/scooty-scrapping-noida' },
      { label: 'Honda scooty scrap Gurgaon', href: '/locations/scooty-scrapping-gurugram' },
      { label: 'Honda bike scrap Uttam Nagar', href: '/locations/bike-scrapping-uttam-nagar' },
    ],
    faqs: [
      {
        q: 'Does a metal-body Honda Activa fetch more scrap value than a fibre-body scooter?',
        a: 'Typically yes, because steel side panels and heavier frames contribute higher recoverable metal weight compared with predominantly fibre-bodied scooters.',
      },
      {
        q: 'Can I scrap my 15-year-old 2009–2011 Honda Activa or CB Shine in Delhi without driving it?',
        a: 'Yes. You should never risk riding an expired RC vehicle on Delhi NCR roads; our pickup crew collects it directly from your doorstep at zero towing charge.',
      },
      {
        q: 'What documents are needed to scrap a Honda two-wheeler?',
        a: 'Original RC (or verifiable Parivahan digital RC), owner photo ID (Aadhaar/PAN), and bank NOC if an earlier loan hypothecation is still active.',
      },
    ],
  },
  {
    path: '/brands/bajaj-bike-scrapping',
    slug: 'bajaj-bike-scrapping',
    brand: 'Bajaj',
    displayName: 'Bajaj Auto Motorcycles & Scooters',
    vehicleScope: 'Bikes & Motorcycles',
    seoTitle: 'Bajaj Bike & Pulsar Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap old Bajaj Pulsar 150/180/220F, Platina, CT100, Discover, Avenger & Dominar (2009–2021) in Delhi NCR. Free pickup & instant UPI/cash.',
    h1: 'Scrap Your Old Bajaj Bike in Delhi NCR – Pulsar, Platina & More',
    introSummary:
      'Get fair metal-weight scrap pricing and free doorstep pickup across Delhi NCR for all 2009–2021 Bajaj motorcycles—from Bajaj Pulsar 150, 180, NS200, and 220F to Platina, CT 100, Discover, Avenger, and V15.',
    brandScrappingHighlights: [
      'Dedicated heavy-bike scrap valuation for Pulsar 150, Pulsar 180/180F, Pulsar 220F, NS200, RS200, Avenger 150/160/220, and Dominar 400.',
      'Covers discontinued Bajaj models widely parked in NCR homes: Discover 100/125/135/150, Pulsar 135 LS, XCD 125/135, Boxer 150, and Bajaj V15/V12.',
      'Free recovery for accidental, jammed-disc, or seized-engine motorcycles across Delhi, Noida, Gurugram, Ghaziabad, and Faridabad.',
      '100% No-Misuse Commitment — zero resale of DTS-i engines, frames, alloy rims, or tyres.',
    ],
    chassisAndEngineTip:
      'Bajaj chassis VINs (starting with MD2) are stamped on the right side of the steering head tube; engine numbers are stamped on the left crankcase near the gear shifter.',
    priorityModelPaths: [
      '/bike-scrapping/bajaj-pulsar-150',
      '/bike-scrapping/bajaj-pulsar-180',
      '/bike-scrapping/bajaj-platina-100',
    ],
    legacyModelGuideSlugs: [
      'bajaj-pulsar-scrapping',
      'bajaj-platina-scrapping',
      'bajaj-discover-scrapping',
      'bajaj-avenger-scrapping',
    ],
    localNcrFocus: [
      { label: 'Bajaj Pulsar scrap dealer Delhi', href: '/locations/bike-scrap-dealer-delhi' },
      { label: 'Bajaj bike scrap Mayapuri', href: '/locations/bike-scrapping-mayapuri' },
      { label: 'Bajaj bike scrap Ghaziabad', href: '/locations/bike-scrapping-ghaziabad' },
      { label: 'Bajaj bike scrap Faridabad', href: '/locations/faridabad-scrapping' },
      { label: 'Bajaj bike scrap Greater Noida', href: '/locations/greater-noida-scrapping' },
    ],
    faqs: [
      {
        q: 'Do you scrap discontinued Bajaj Discover, Pulsar 135 LS, and Bajaj V15 bikes?',
        a: 'Yes. All discontinued 2009–2021 Bajaj commuter and performance models are eligible for doorstep pickup and instant UPI/cash payment.',
      },
      {
        q: 'How is a Bajaj Pulsar 150 or 180 valued compared with a Platina 100?',
        a: 'Pulsar 150, 180, and 220F motorcycles have significantly higher kerb weight (steel cradle frames, larger fuel tanks, heavy forks, and larger engine blocks), which directly increases recoverable metal value.',
      },
      {
        q: 'Can you pick up an accidental Bajaj motorcycle with bent forks?',
        a: 'Yes. We pick up accidental and non-rolling motorcycles across Delhi NCR with zero extra loading charges.',
      },
    ],
  },
  {
    path: '/brands/tvs-bike-scooty-scrapping',
    slug: 'tvs-bike-scooty-scrapping',
    brand: 'TVS',
    displayName: 'TVS Motor Bikes, Scooties & Mopeds',
    vehicleScope: 'Bikes & Scooties',
    seoTitle: 'TVS Bike, Apache & Jupiter Scrap Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap old TVS Apache RTR, Jupiter, Scooty Pep+, Ntorq, Wego, Star City, Victor & XL100 (2009–2021) in Delhi NCR. Free pickup & instant payment.',
    h1: 'Scrap Your Old TVS Bike, Scooty or Moped in Delhi NCR',
    introSummary:
      'SCRAP ROOT buys and responsibly recycles every 2009–2021 TVS two-wheeler in Delhi NCR—spanning TVS Apache RTR 160/180/200, Jupiter, Scooty Pep+, Streak, Zest, Wego, Ntorq 125, Sport, Star City+, Victor, and XL Super/XL100 mopeds.',
    brandScrappingHighlights: [
      'Complete coverage across TVS performance motorcycles (Apache RTR 160, 160 4V, 180, 200 4V, RR 310), commuters (Sport, Star City+, Radeon, Phoenix, Victor), scooters, and mopeds.',
      'Honest kerb-weight assessment for metal-body TVS Jupiter/Wego scooters versus compact Scooty Pep+/Streak/Zest scooters.',
      'Free home pickup from Delhi, Najafgarh, Dwarka, Uttam Nagar, Noida, Gurugram, Ghaziabad, and Faridabad.',
      'Instant UPI or cash payment on the spot plus written handover receipt and RVSF certificate support.',
    ],
    chassisAndEngineTip:
      'TVS VINs (MD6 prefix) are stamped on the steering head tube on motorcycles/mopeds and under the seat luggage frame or footboard inspection slot on TVS Jupiter and Scooty models.',
    priorityModelPaths: [
      '/bike-scrapping/tvs-apache-rtr-160',
      '/scooty-scrapping/tvs-jupiter',
    ],
    legacyModelGuideSlugs: [
      'tvs-apache-scrapping',
      'tvs-jupiter-scrapping',
      'tvs-scooty-pep-scrapping',
      'tvs-ntorq-scrapping',
    ],
    localNcrFocus: [
      { label: 'TVS Apache scrap Noida', href: '/locations/bike-scrapping-noida' },
      { label: 'TVS Jupiter scrap Najafgarh', href: '/locations/bike-scrap-dealer-najafgarh' },
      { label: 'TVS scooty scrap Delhi', href: '/locations/scooty-scrap-dealer-delhi' },
      { label: 'TVS scooty scrap Ghaziabad', href: '/locations/scooty-scrapping-ghaziabad' },
      { label: 'TVS bike scrap Faridabad', href: '/locations/faridabad-scrapping' },
    ],
    faqs: [
      {
        q: 'Do you scrap old TVS Scooty Pep+, Scooty Streak, and TVS Wego scooters?',
        a: 'Yes. All discontinued and active 2009–2021 TVS scooters and mopeds (including XL Super and XL100) are eligible for free doorstep pickup.',
      },
      {
        q: 'Are TVS Apache RTR 160/180 bikes with seized engines accepted?',
        a: 'Yes. Non-running, accidental, or long-parked TVS Apache bikes are accepted as long as ownership documents are verifiable.',
      },
    ],
  },
  {
    path: '/brands/yamaha-bike-scrapping',
    slug: 'yamaha-bike-scrapping',
    brand: 'Yamaha',
    displayName: 'Yamaha Motorcycles & Scooters',
    vehicleScope: 'Bikes & Scooties',
    seoTitle: 'Yamaha Bike, FZ & Fascino Scrap Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap old Yamaha FZ16, FZ-S, R15, Fazer, Sz-R, Saluto, Ray & Fascino (2009–2021) in Delhi NCR. Free doorstep pickup & instant UPI/cash payment.',
    h1: 'Scrap Your Old Yamaha Bike or Scooter in Delhi NCR – Free Pickup',
    introSummary:
      'Scrap end-of-life, accidental, or non-running Yamaha two-wheelers across Delhi NCR—covering Yamaha FZ16, FZ-FI, FZ-S, Fazer, YZF-R15 (V1/V2/V3), MT-15, SZ-R/SZ-RR, Crux, Saluto, Ray, Alpha, and Fascino (2009–2021).',
    brandScrappingHighlights: [
      'Covers both 2009–2014 carburetted FZ16/FZ-S/Fazer/R15 V1-V2 bikes and 2014–2021 fuel-injected Yamaha models.',
      'Also buys and recycles Yamaha scooters (Ray, Ray Z, Ray ZR, Alpha, Fascino 113/125) in running or dead condition.',
      'Transparent kerb-weight valuation accounting for diamond steel frames, wide alloy rims, and cast-aluminium engine assemblies.',
      'Zero resale of Yamaha engine blocks, fairings, alloys, or tyres under our 100% No-Misuse Commitment.',
    ],
    chassisAndEngineTip:
      'Yamaha India VINs (starting with ME1) are stamped on the right side of the steering head tube on motorcycles and inside the rear frame inspection flap on Yamaha scooters.',
    priorityModelPaths: [
      '/bike-scrapping/yamaha-fz',
      '/bike-scrapping/yamaha-fzs',
    ],
    legacyModelGuideSlugs: ['yamaha-fz-scrapping', 'yamaha-r15-scrapping'],
    localNcrFocus: [
      { label: 'Yamaha FZ scrap Ghaziabad', href: '/locations/bike-scrapping-ghaziabad' },
      { label: 'Yamaha bike scrap Delhi', href: '/locations/bike-scrap-dealer-delhi' },
      { label: 'Yamaha bike scrap Noida', href: '/locations/bike-scrapping-noida' },
      { label: 'Yamaha bike scrap Gurugram', href: '/locations/bike-scrapping-gurugram' },
    ],
    faqs: [
      {
        q: 'Can I scrap an old Yamaha R15 V1/V2 or Fazer with broken fairing panels?',
        a: 'Yes. Cracked or missing plastic fairings do not disqualify your bike; valuation is primarily driven by the metal chassis, engine block, forks, and alloy wheels.',
      },
      {
        q: 'Do you accept Yamaha Ray, Alpha, and Fascino scooters as well?',
        a: 'Yes. Every 2009–2021 Yamaha scooter and motorcycle is eligible for free doorstep pickup across Delhi NCR.',
      },
    ],
  },
  {
    path: '/brands/suzuki-bike-scooty-scrapping',
    slug: 'suzuki-bike-scooty-scrapping',
    brand: 'Suzuki',
    displayName: 'Suzuki Scooters & Motorcycles',
    vehicleScope: 'Bikes & Scooties',
    seoTitle: 'Suzuki Access 125 & Gixxer Scrap Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap old Suzuki Access 125, Burgman Street, Let’s, Swish, Gixxer, GS150R & Slingshot (2009–2021) in Delhi NCR. Free pickup & instant payment.',
    h1: 'Scrap Your Old Suzuki Scooty or Bike in Delhi NCR – Free Pickup',
    introSummary:
      'SCRAP ROOT provides transparent scrap valuation, free doorstep pickup, and on-the-spot UPI/cash payment for all 2009–2021 Suzuki two-wheelers in Delhi NCR—including Access 125, Swish 125, Let’s, Burgman Street, Gixxer/SF, GS150R, Hayate, and Slingshot.',
    brandScrappingHighlights: [
      'Complete year-accurate support for old-gen Suzuki Access 125 (2009–2015) and new-gen SEP/BS6 Access 125 (2016–2021).',
      'Covers discontinued Suzuki bikes common across Delhi NCR: GS150R, Zeus, Slingshot Plus, Hayate/Hayate EP, and Intruder 150.',
      'Free home recovery from basement or street parking even when tyres are deflated or handle locks are jammed.',
      'Strict 100% No-Misuse dismantling with written handover receipt and RVSF certificate coordination.',
    ],
    chassisAndEngineTip:
      'Suzuki India VINs (starting with MB8) are stamped inside the under-seat luggage box or rear frame bracket on scooters, and on the right steering neck pipe on Gixxer/GS150R/Hayate bikes.',
    priorityModelPaths: ['/scooty-scrapping/suzuki-access-125'],
    legacyModelGuideSlugs: ['suzuki-access-scrapping'],
    localNcrFocus: [
      { label: 'Suzuki Access scrap Delhi', href: '/locations/scooty-scrap-dealer-delhi' },
      { label: 'Suzuki scooty scrap Dwarka', href: '/locations/bike-scrap-dealer-dwarka' },
      { label: 'Suzuki scooty scrap Noida', href: '/locations/scooty-scrapping-noida' },
      { label: 'Suzuki scooty scrap Gurgaon', href: '/locations/scooty-scrapping-gurugram' },
    ],
    faqs: [
      {
        q: 'Do you scrap discontinued Suzuki Swish 125, Suzuki Let’s, and GS150R bikes?',
        a: 'Yes. All discontinued and active 2009–2021 Suzuki scooters and motorcycles are accepted with free doorstep pickup in Delhi NCR.',
      },
      {
        q: 'How quickly is payment made for a Suzuki Access 125 pickup?',
        a: 'Payment is made on the spot via UPI, bank transfer, or cash at your doorstep before the scooter is loaded.',
      },
    ],
  },
  {
    path: '/brands/royal-enfield-bike-scrapping',
    slug: 'royal-enfield-bike-scrapping',
    brand: 'Royal Enfield',
    displayName: 'Royal Enfield Motorcycles',
    vehicleScope: 'Cruiser & Retro Motorcycles',
    seoTitle: 'Royal Enfield Bullet & Classic Scrap Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap old Royal Enfield Bullet 350, Classic 350/500, Electra, Thunderbird & Himalayan (2009–2021) in Delhi NCR. Heavy metal value & free pickup.',
    h1: 'Scrap Your Old Royal Enfield Bike in Delhi NCR – Heavy Metal Value',
    introSummary:
      'Royal Enfield motorcycles carry heavy steel frames, steel mudguards, large tanks, and heavy 350cc–650cc powertrains. SCRAP ROOT provides fair heavy-bike scrap valuation, free recovery pickup, instant UPI/cash payment, and RVSF documentation across Delhi NCR.',
    brandScrappingHighlights: [
      'Highest two-wheeler kerb-weight metal recovery class (~180–196 kg) across Bullet 350, Bullet Electra, Classic 350/500, Thunderbird 350/500, and Himalayan.',
      'Covers discontinued 500cc models (Classic 500, Bullet 500, Thunderbird 500/500X) as well as 2009–2010 Cast-Iron/AVL and 2010–2021 UCE models.',
      'Dedicated heavy-bike ramp recovery crew for locked, rusted, or non-running Bullets parked in homes or basements.',
      'Strict No-Misuse guarantee — Royal Enfield chassis numbers, engine cases, silencers, and tanks are never resold into grey markets.',
    ],
    chassisAndEngineTip:
      'Royal Enfield VINs (starting with ME3) are stamped on the right side of the steering head tube; engine numbers are stamped on the left crankcase housing.',
    priorityModelPaths: [
      '/bike-scrapping/royal-enfield-bullet-350',
      '/bike-scrapping/royal-enfield-classic-350',
    ],
    legacyModelGuideSlugs: [
      'royal-enfield-bullet-scrapping',
      'royal-enfield-classic-scrapping',
    ],
    localNcrFocus: [
      { label: 'Royal Enfield Bullet scrap Faridabad', href: '/locations/faridabad-scrapping' },
      { label: 'Royal Enfield scrap dealer Delhi', href: '/locations/bike-scrap-dealer-delhi' },
      { label: 'Royal Enfield scrap Mayapuri', href: '/locations/bike-scrapping-mayapuri' },
      { label: 'Royal Enfield scrap Gurgaon', href: '/locations/bike-scrapping-gurugram' },
      { label: 'Royal Enfield scrap Noida', href: '/locations/bike-scrapping-noida' },
    ],
    faqs: [
      {
        q: 'Why do Royal Enfield motorcycles receive higher scrap valuations than regular commuter bikes?',
        a: 'Royal Enfield models use heavy-gauge steel frames, steel mudguards, large metal fuel tanks, heavy forks, and massive 350cc/500cc engine casings (~185–195 kg kerb weight), giving substantially higher recoverable metal value.',
      },
      {
        q: 'Do you scrap old 2009–2011 Royal Enfield Bullet Standard and Classic 350 bikes past the 15-year limit?',
        a: 'Yes. We provide doorstep pickup across Delhi NCR so owners can legally retire 15-year-old petrol Royal Enfield bikes without roadside seizure risk.',
      },
      {
        q: 'Can SCRAP ROOT guarantee my Royal Enfield chassis and engine will not be misused?',
        a: 'Yes. Every pickup is backed by our written handover receipt, optional dismantling/chassis proof, and strict 100% No-Misuse Commitment.',
      },
    ],
  },
];

export function findBrandSeoPageByPath(pathname: string): BrandSeoPageProfile | undefined {
  const clean =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return BRAND_SEO_PAGES.find((b) => b.path === clean);
}

export function findBrandSeoPageByBrand(
  brand: CatalogueManufacturer
): BrandSeoPageProfile | undefined {
  return BRAND_SEO_PAGES.find((b) => b.brand === brand);
}

// ============================================================================
// UNIQUE LOCAL NCR INTELLIGENCE FOR THE 10 PRIORITY AREAS (NO DOORWAY PAGES)
// ============================================================================
export interface LocalNcrUniqueBrief {
  pageIds: string[];
  areaLabel: string;
  rtoJurisdictionNote: string;
  dispatchCorridor: string;
  commonVehicleMix: string;
  parkingAndRecoveryTip: string;
}

export const LOCAL_NCR_UNIQUE_BRIEFS: LocalNcrUniqueBrief[] = [
  {
    pageIds: ['mayapuri-scrapping'],
    areaLabel: 'Mayapuri (HQ Dispatch Zone)',
    rtoJurisdictionNote: 'West Delhi RTO corridor (DL-4S Janakpuri / Raja Garden zone).',
    dispatchCorridor: 'Direct dispatch from SCRAP ROOT headquarters at E-114, Mayapuri, New Delhi.',
    commonVehicleMix: 'High mix of long-parked commuter bikes, commercial delivery two-wheelers, and 15+ year Hero Honda/Honda scooters.',
    parkingAndRecoveryTip: 'Fastest same-day slot confirmation around Mayapuri Phase I & II, Hari Nagar, Rajouri Garden, and Kirti Nagar.',
  },
  {
    pageIds: ['dwarka-scrapping'],
    areaLabel: 'Dwarka',
    rtoJurisdictionNote: 'South-West Delhi RTO jurisdiction (DL-9S Dwarka Sector 10).',
    dispatchCorridor: 'Direct Ring Road / Pankha Road dispatch from E-114 Mayapuri covering Sectors 1 through 23.',
    commonVehicleMix: 'Society-parked Honda Activa, Honda Dio, TVS Jupiter, Suzuki Access 125, and older office commuter motorcycles.',
    parkingAndRecoveryTip: 'Our team coordinates society gate entry passes and basement ramp loading for jammed-brake or dead-battery scooters.',
  },
  {
    pageIds: ['najafgarh-scrapping'],
    areaLabel: 'Najafgarh',
    rtoJurisdictionNote: 'South-West Delhi RTO zone (DL-9S Dwarka / Kapashera belt).',
    dispatchCorridor: 'Najafgarh Road / Kakrola / Nangli Dairy route from Mayapuri HQ.',
    commonVehicleMix: 'Hero Splendor, HF Deluxe, Bajaj Platina, TVS Jupiter, and older Royal Enfield Bullet motorcycles.',
    parkingAndRecoveryTip: 'Easy street-level loading across Najafgarh Main Market, Dharampura, Gopal Nagar, Roshanpura, and Chhawla.',
  },
  {
    pageIds: ['uttam-nagar-scrapping'],
    areaLabel: 'Uttam Nagar',
    rtoJurisdictionNote: 'West Delhi RTO zone (DL-4S Janakpuri).',
    dispatchCorridor: 'Short West Delhi corridor via Jail Road / Pankha Road from Mayapuri HQ.',
    commonVehicleMix: 'Dense residential two-wheeler mix: Activa, Splendor+, Passion Pro, Bajaj Discover, and Scooty Pep+.',
    parkingAndRecoveryTip: 'Compact recovery vans navigate narrow residential lanes in Mohan Garden, Nawada, Om Vihar, and Vikas Nagar.',
  },
  {
    pageIds: ['delhi-scrapping', 'scooty-scrap-dealer-delhi'],
    areaLabel: 'Delhi (All Zones)',
    rtoJurisdictionNote: 'Covers all Delhi RTO series (DL-1S to DL-13S) where petrol two-wheelers crossing 15 years face impoundment risk.',
    dispatchCorridor: 'Centralized routing from E-114 Mayapuri across West, South, North, East, and Central Delhi (including Janakpuri & Rohini).',
    commonVehicleMix: 'Full spectrum of 2009–2021 petrol scooters and commuter/sports/cruiser motorcycles.',
    parkingAndRecoveryTip: 'Avoid riding expired-RC petrol two-wheelers on Delhi roads—book free home pickup to prevent traffic challans or seizure.',
  },
  {
    pageIds: ['noida-scrapping', 'scooty-scrapping-noida'],
    areaLabel: 'Noida',
    rtoJurisdictionNote: 'Gautam Buddh Nagar RTO (UP-16) — falls under NCR 15-year petrol age compliance.',
    dispatchCorridor: 'Scheduled Noida pickup runs via DND / NH-24 covering Sectors 15 to 137 and Noida Extension.',
    commonVehicleMix: 'IT-corridor commuter bikes (TVS Apache, Bajaj Pulsar 150/180, Yamaha FZ, Honda Shine) and family scooters.',
    parkingAndRecoveryTip: 'High-rise tower basement pickup supported with prior gate-pass coordination via WhatsApp.',
  },
  {
    pageIds: ['greater-noida-scrapping'],
    areaLabel: 'Greater Noida',
    rtoJurisdictionNote: 'Gautam Buddh Nagar RTO (UP-16).',
    dispatchCorridor: 'Dedicated Noida-Greater Noida Expressway & Pari Chowk pickup slots (Alpha, Beta, Gamma, Knowledge Park, Gaur City).',
    commonVehicleMix: 'University and township commuter motorcycles (Pulsar, Apache, FZ, Splendor) and family scooties.',
    parkingAndRecoveryTip: 'Confirm exact sector and RC copy on WhatsApp in advance for consolidated same-day or next-day pickup slots.',
  },
  {
    pageIds: ['gurugram-scrapping', 'scooty-scrapping-gurugram'],
    areaLabel: 'Gurugram (Gurgaon)',
    rtoJurisdictionNote: 'Gurugram RTO (HR-26) — NCR 15-year petrol scrapping rules apply.',
    dispatchCorridor: 'NH-48 / Dwarka Expressway pickup dispatch from Mayapuri HQ covering DLF Phases 1–5, Sushant Lok, Sohna Road, Palam Vihar & New Gurgaon.',
    commonVehicleMix: 'Hero Splendor, Honda Activa, Suzuki Access 125, Royal Enfield Classic/Bullet, and Pulsar/Yamaha bikes.',
    parkingAndRecoveryTip: 'Gate-pass and tower basement loading handled smoothly across gated condominiums and Old Gurgaon lanes.',
  },
  {
    pageIds: ['ghaziabad-scrapping', 'scooty-scrapping-ghaziabad', 'indirapuram-scrapping'],
    areaLabel: 'Ghaziabad & Indirapuram',
    rtoJurisdictionNote: 'Ghaziabad RTO (UP-14) — NCR petrol two-wheeler retirement rules apply.',
    dispatchCorridor: 'NH-24 / Meerut Expressway route covering Indirapuram, Vaishali, Vasundhara, Kaushambi, Raj Nagar Extension & Crossing Republik.',
    commonVehicleMix: 'Yamaha FZ/FZ-S, Bajaj Pulsar, Honda Shine, Hero Passion, TVS Jupiter, and Honda Activa scooters.',
    parkingAndRecoveryTip: 'Society basement and stilt parking pickup available without towing fees across all major Ghaziabad townships.',
  },
  {
    pageIds: ['faridabad-scrapping'],
    areaLabel: 'Faridabad',
    rtoJurisdictionNote: 'Faridabad RTO (HR-51) & Ballabgarh (HR-29).',
    dispatchCorridor: 'Mathura Road / Faridabad Bypass route covering NIT Faridabad, Sectors 7–21, Neharpar (Greater Faridabad), and Ballabgarh.',
    commonVehicleMix: 'Royal Enfield Bullet/Classic, Hero Splendor/HF Deluxe, Bajaj Pulsar/Platina, and Honda Activa.',
    parkingAndRecoveryTip: 'Pre-booked pickup slots ensure prompt loading for heavy motorcycles and non-running two-wheelers.',
  },
];

export function findLocalNcrBriefByPageId(pageId: string): LocalNcrUniqueBrief | undefined {
  return LOCAL_NCR_UNIQUE_BRIEFS.find((b) => b.pageIds.includes(pageId));
}

const LOCATION_CANONICAL_PATH_TO_PAGE_ID: Record<string, string> = {
  '/locations/bike-scrap-dealer-delhi': 'delhi-scrapping',
  '/locations/scooty-scrap-dealer-delhi': 'scooty-scrap-dealer-delhi',
  '/locations/bike-scrapping-mayapuri': 'mayapuri-scrapping',
  '/locations/bike-scrap-dealer-dwarka': 'dwarka-scrapping',
  '/locations/bike-scrap-dealer-najafgarh': 'najafgarh-scrapping',
  '/locations/bike-scrapping-uttam-nagar': 'uttam-nagar-scrapping',
  '/locations/bike-scrapping-noida': 'noida-scrapping',
  '/locations/scooty-scrapping-noida': 'scooty-scrapping-noida',
  '/locations/greater-noida-scrapping': 'greater-noida-scrapping',
  '/locations/bike-scrapping-gurugram': 'gurugram-scrapping',
  '/locations/scooty-scrapping-gurugram': 'scooty-scrapping-gurugram',
  '/locations/bike-scrapping-ghaziabad': 'ghaziabad-scrapping',
  '/locations/scooty-scrapping-ghaziabad': 'scooty-scrapping-ghaziabad',
  '/locations/bike-scrapping-indirapuram': 'indirapuram-scrapping',
  '/locations/faridabad-scrapping': 'faridabad-scrapping',
};

export function findLocalNcrBriefByPath(path: string): LocalNcrUniqueBrief | undefined {
  const clean = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
  const pageId = LOCATION_CANONICAL_PATH_TO_PAGE_ID[clean];
  return pageId ? findLocalNcrBriefByPageId(pageId) : undefined;
}

// ============================================================================
// PART 1: REAL LIVE PRODUCTION VERIFICATION SNAPSHOT (https://scraproot.com/)
// Observed via direct live HTTP/HTML crawl before Phase 2 deployment.
// ============================================================================
export interface LiveProductionAuditCheck {
  checkName: string;
  liveProductionObserved: string;
  localBuildStatus: string;
  severity: 'Critical' | 'Warning' | 'Verified';
  requiredAction: string;
}

export const PHASE_1_LIVE_PRODUCTION_AUDIT = {
  auditedDomain: 'https://scraproot.com/',
  auditedAt: '2026-12-14',
  liveHttp200Count: 98,
  liveHttp404CountOnNewRoutes: 13,
  liveCanonicalMatchCount: 0,
  livePrerenderedH1Count: 0,
  liveSitemapUrlCount: 100,
  checks: [
    {
      checkName: 'Canonical Domain Consistency',
      liveProductionObserved:
        '0 / 98 live routes match https://scraproot.com — live HTML still emits legacy .in canonicals (stale deployment).',
      localBuildStatus: 'Fixed in dist/ — 100% of routes emit self-referencing https://scraproot.com canonicals.',
      severity: 'Critical',
      requiredAction: 'Deploy latest build from main branch to production immediately.',
    },
    {
      checkName: 'robots.txt Sitemap Pointer',
      liveProductionObserved:
        'HTTP 200, but Sitemap line still points to the legacy .in sitemap URL.',
      localBuildStatus: 'Fixed in public/robots.txt — points to https://scraproot.com/sitemap.xml.',
      severity: 'Critical',
      requiredAction: 'Redeploy so live robots.txt serves https://scraproot.com/sitemap.xml.',
    },
    {
      checkName: 'XML Sitemap Domain & Coverage',
      liveProductionObserved:
        'HTTP 200 with 100 URLs, but <loc> entries still use the legacy .in domain and omit new brand/model routes.',
      localBuildStatus:
        'Auto-regenerated from COMPLETE_URL_INVENTORY with https://scraproot.com/ URLs including catalogue, 7 brand pages & 14 model pages.',
      severity: 'Critical',
      requiredAction: 'Redeploy and resubmit https://scraproot.com/sitemap.xml in Google Search Console.',
    },
    {
      checkName: 'Google-Renderable Prerendered HTML (<h1>)',
      liveProductionObserved:
        '0 / 98 live routes contain an initial-HTML <h1> (older client-only shell build is live).',
      localBuildStatus:
        'Fixed via Vite build prerenderer — every indexable route outputs semantic HTML with exactly 1 unique <h1>.',
      severity: 'Critical',
      requiredAction: 'Deploy dist/ prerendered static HTML files to Vercel.',
    },
    {
      checkName: 'Legacy 301 Redirects',
      liveProductionObserved:
        '/bike-scrapping, /scooty-scrapping, and /gurgaon return 404 live; /sell-scrap-bike, /delhi, /noida 301 to trailing slashes instead of canonical paths.',
      localBuildStatus:
        'Fixed in vercel.json — 25 explicit 301 rules route legacy URLs cleanly to canonical /services/*, /locations/*, and /bike-scrapping/yamaha-fzs.',
      severity: 'Warning',
      requiredAction: 'Verify vercel.json redirects right after Vercel deployment.',
    },
    {
      checkName: 'Structured Data (JSON-LD)',
      liveProductionObserved: '98 / 98 live 200 routes include valid JSON-LD script blocks.',
      localBuildStatus:
        'Enhanced with Brand/Model Service, ItemList, BreadcrumbList, and FAQPage JSON-LD across all routes.',
      severity: 'Verified',
      requiredAction: 'Spot-check new brand & model URLs in Google Rich Results Test after deploy.',
    },
    {
      checkName: '404 Page Indexing Hygiene',
      liveProductionObserved: 'Returns HTTP 404, but lacks meta robots noindex in initial HTML.',
      localBuildStatus: 'Fixed — dist/404.html includes noindex, nofollow and vercel.json sets X-Robots-Tag.',
      severity: 'Warning',
      requiredAction: 'Verify X-Robots-Tag: noindex, nofollow header on 404 after deploy.',
    },
  ] as LiveProductionAuditCheck[],
};

// ============================================================================
// PART 7: NON-CANNIBALIZING KEYWORD-TO-URL MAP (7 INTENT BUCKETS)
// Zero fabricated search volumes, CPC, difficulty, or competitor ranks.
// ============================================================================
export type Phase2KeywordCategory =
  | 'High-Intent Purchase'
  | 'Vehicle-Model'
  | 'Location'
  | 'Pickup'
  | 'Payment'
  | 'Certificate'
  | 'Informational';

export interface Phase2KeywordMapEntry {
  keyword: string;
  category: Phase2KeywordCategory;
  targetUrl: string;
  locationFocus: string;
  primaryIntent: string;
  cannibalizationGuard: string;
}

export const PHASE_2_KEYWORD_URL_MAP: Phase2KeywordMapEntry[] = [
  // 1. High-Intent Purchase
  {
    keyword: 'old bike and scooty scrap dealer delhi ncr',
    category: 'High-Intent Purchase',
    targetUrl: '/',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Primary commercial homepage intent covering both bikes & scooties',
    cannibalizationGuard: 'Only / targets combined bike + scooty NCR head term',
  },
  {
    keyword: 'sell old bike for scrap delhi ncr',
    category: 'High-Intent Purchase',
    targetUrl: '/services/bike-scrapping',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Dedicated motorcycle scrapping commercial service page',
    cannibalizationGuard: 'Bike-only service intent separated from / and /locations/*',
  },
  {
    keyword: 'sell old scooty for scrap delhi ncr',
    category: 'High-Intent Purchase',
    targetUrl: '/services/scooty-scrapping',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Dedicated scooty/scooter scrapping commercial service page',
    cannibalizationGuard: 'Scooty-only service intent separated from bike pages',
  },
  {
    keyword: 'bike and scooty scrap model finder india',
    category: 'High-Intent Purchase',
    targetUrl: '/bike-scooty-models',
    locationFocus: 'Delhi NCR / India',
    primaryIntent: 'Interactive 2009–2021 brand/model/year quote selector',
    cannibalizationGuard: 'Only hub page targeting multi-brand model lookup',
  },

  // 2. Vehicle-Model & Brand Keywords
  {
    keyword: 'hero bike scrap dealer delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/brands/hero-bike-scrapping',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Brand hub for Hero & Hero Honda motorcycles and scooters',
    cannibalizationGuard: 'Brand-level hub; individual Splendor queries route to model page',
  },
  {
    keyword: 'honda bike and scooty scrap delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/brands/honda-bike-scooty-scrapping',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Brand hub for Honda Activa, Dio, Shine & Unicorn',
    cannibalizationGuard: 'Brand-level hub; Activa/Dio/Shine route to dedicated model pages',
  },
  {
    keyword: 'bajaj bike scrap dealer delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/brands/bajaj-bike-scrapping',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Brand hub for Bajaj Pulsar, Platina, Discover & Avenger',
    cannibalizationGuard: 'Brand hub linking cleanly to Pulsar 150, 180 & Platina pages',
  },
  {
    keyword: 'tvs bike and scooty scrap delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/brands/tvs-bike-scooty-scrapping',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Brand hub for TVS Apache, Jupiter, Scooty Pep+ & XL100',
    cannibalizationGuard: 'Brand hub linking to Apache RTR 160 & Jupiter pages',
  },
  {
    keyword: 'yamaha bike scrap dealer delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/brands/yamaha-bike-scrapping',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Brand hub for Yamaha FZ, FZ-S, R15, Fazer & Fascino',
    cannibalizationGuard: 'Brand hub linking to Yamaha FZ & FZ-S pages',
  },
  {
    keyword: 'suzuki scooty and bike scrap delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/brands/suzuki-bike-scooty-scrapping',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Brand hub for Suzuki Access 125, Burgman & Gixxer',
    cannibalizationGuard: 'Brand hub linking to Suzuki Access 125 page',
  },
  {
    keyword: 'royal enfield bullet classic scrap delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/brands/royal-enfield-bike-scrapping',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Brand hub for heavy Royal Enfield 350/500cc motorcycles',
    cannibalizationGuard: 'Brand hub linking to Bullet 350 & Classic 350 pages',
  },
  {
    keyword: 'bajaj pulsar 150 scrap dealer delhi',
    category: 'Vehicle-Model',
    targetUrl: '/bike-scrapping/bajaj-pulsar-150',
    locationFocus: 'Delhi',
    primaryIntent: 'Model-specific scrap pickup for Pulsar 150 (2009–2021)',
    cannibalizationGuard: 'Dedicated Pulsar 150 page; year selection stays on-page',
  },
  {
    keyword: 'bajaj pulsar 180 scrap price delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/bike-scrapping/bajaj-pulsar-180',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Model-specific scrap pickup for Pulsar 180 / 180F',
    cannibalizationGuard: 'Dedicated Pulsar 180 page separate from Pulsar 150',
  },
  {
    keyword: 'hero splendor plus scrap dealer delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/bike-scrapping/hero-splendor-plus',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Model-specific scrap pickup for Hero/Hero Honda Splendor Plus',
    cannibalizationGuard: 'Primary Splendor Plus pickup page; /models/ is valuation reference',
  },
  {
    keyword: 'tvs apache rtr 160 scrap noida delhi',
    category: 'Vehicle-Model',
    targetUrl: '/bike-scrapping/tvs-apache-rtr-160',
    locationFocus: 'Noida / Delhi',
    primaryIntent: 'Model-specific scrap pickup for TVS Apache RTR 160 / 4V',
    cannibalizationGuard: 'Single canonical Apache RTR 160 pickup page',
  },
  {
    keyword: 'yamaha fz fz16 scrap dealer delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/bike-scrapping/yamaha-fz',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Model-specific scrap pickup for Yamaha FZ16 & FZ-FI',
    cannibalizationGuard: 'Separate from FZ-S page to target FZ16/FZ-FI cleanly',
  },
  {
    keyword: 'yamaha fzs scrap dealer ghaziabad delhi',
    category: 'Vehicle-Model',
    targetUrl: '/bike-scrapping/yamaha-fzs',
    locationFocus: 'Ghaziabad / Delhi',
    primaryIntent: 'Model-specific scrap pickup for Yamaha FZ-S / FZ-S FI',
    cannibalizationGuard: 'Canonical /bike-scrapping/yamaha-fzs with 301 from yamaha-fz-s',
  },
  {
    keyword: 'royal enfield bullet 350 scrap faridabad delhi',
    category: 'Vehicle-Model',
    targetUrl: '/bike-scrapping/royal-enfield-bullet-350',
    locationFocus: 'Faridabad / Delhi',
    primaryIntent: 'Model-specific heavy scrap pickup for Bullet 350 / Electra',
    cannibalizationGuard: 'Separate from Classic 350 page',
  },
  {
    keyword: 'honda activa scrap dealer delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/scooty-scrapping/honda-activa',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Model-specific scrap pickup for Activa 110/3G/4G/5G/6G/125',
    cannibalizationGuard: 'Single canonical Activa pickup page (all years on-page)',
  },
  {
    keyword: 'tvs jupiter scrap dealer najafgarh delhi',
    category: 'Vehicle-Model',
    targetUrl: '/scooty-scrapping/tvs-jupiter',
    locationFocus: 'Najafgarh / Delhi',
    primaryIntent: 'Model-specific scrap pickup for TVS Jupiter (2013–2021)',
    cannibalizationGuard: 'Dedicated Jupiter page with year range clamped to 2013–2021',
  },
  {
    keyword: 'suzuki access 125 scrap dealer delhi ncr',
    category: 'Vehicle-Model',
    targetUrl: '/scooty-scrapping/suzuki-access-125',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Model-specific scrap pickup for Suzuki Access 125',
    cannibalizationGuard: 'Single canonical Access 125 pickup page',
  },

  // 3. Location Keywords (10 Priority NCR Hubs)
  {
    keyword: 'bike scrap dealer in delhi',
    category: 'Location',
    targetUrl: '/locations/bike-scrap-dealer-delhi',
    locationFocus: 'Delhi',
    primaryIntent: 'City-level Delhi bike scrapping local hub',
    cannibalizationGuard: 'City hub; sub-localities route to Mayapuri/Dwarka/Najafgarh/Uttam Nagar',
  },
  {
    keyword: 'scooty scrap dealer in delhi',
    category: 'Location',
    targetUrl: '/locations/scooty-scrap-dealer-delhi',
    locationFocus: 'Delhi',
    primaryIntent: 'City-level Delhi scooty scrapping local hub',
    cannibalizationGuard: 'Distinct scooty-in-Delhi local intent',
  },
  {
    keyword: 'bike scrap dealer mayapuri delhi',
    category: 'Location',
    targetUrl: '/locations/bike-scrapping-mayapuri',
    locationFocus: 'Mayapuri',
    primaryIntent: 'Headquarters locality hub at E-114 Mayapuri',
    cannibalizationGuard: 'Local Mayapuri HQ intent only',
  },
  {
    keyword: 'bike and scooty scrap dwarka delhi',
    category: 'Location',
    targetUrl: '/locations/bike-scrap-dealer-dwarka',
    locationFocus: 'Dwarka',
    primaryIntent: 'South-West Delhi Dwarka Sectors 1–23 pickup hub',
    cannibalizationGuard: 'Unique DL-9S Dwarka society pickup content',
  },
  {
    keyword: 'old bike scrap najafgarh',
    category: 'Location',
    targetUrl: '/locations/bike-scrap-dealer-najafgarh',
    locationFocus: 'Najafgarh',
    primaryIntent: 'Najafgarh local two-wheeler pickup hub',
    cannibalizationGuard: 'Unique Najafgarh local intent',
  },
  {
    keyword: 'bike scrap dealer uttam nagar',
    category: 'Location',
    targetUrl: '/locations/bike-scrapping-uttam-nagar',
    locationFocus: 'Uttam Nagar',
    primaryIntent: 'West Delhi Uttam Nagar & Janakpuri corridor hub',
    cannibalizationGuard: 'Unique DL-4S lane-access pickup content',
  },
  {
    keyword: 'bike scrapping in noida',
    category: 'Location',
    targetUrl: '/locations/bike-scrapping-noida',
    locationFocus: 'Noida',
    primaryIntent: 'Noida UP-16 bike scrapping hub',
    cannibalizationGuard: 'Distinct from Greater Noida & Ghaziabad hubs',
  },
  {
    keyword: 'bike scrap dealer greater noida',
    category: 'Location',
    targetUrl: '/locations/greater-noida-scrapping',
    locationFocus: 'Greater Noida',
    primaryIntent: 'Greater Noida & Noida Extension pickup hub',
    cannibalizationGuard: 'Separate township & Pari Chowk corridor intent',
  },
  {
    keyword: 'bike scrapping in gurugram gurgaon',
    category: 'Location',
    targetUrl: '/locations/bike-scrapping-gurugram',
    locationFocus: 'Gurugram',
    primaryIntent: 'Gurugram HR-26 bike scrapping hub',
    cannibalizationGuard: '/gurgaon 301 redirects here to prevent duplicate URLs',
  },
  {
    keyword: 'bike scrapping in ghaziabad',
    category: 'Location',
    targetUrl: '/locations/bike-scrapping-ghaziabad',
    locationFocus: 'Ghaziabad',
    primaryIntent: 'Ghaziabad UP-14 bike scrapping hub',
    cannibalizationGuard: 'City hub with clean sibling link to Indirapuram',
  },
  {
    keyword: 'bike scrapping in faridabad',
    category: 'Location',
    targetUrl: '/locations/faridabad-scrapping',
    locationFocus: 'Faridabad',
    primaryIntent: 'Faridabad HR-51 two-wheeler scrapping hub',
    cannibalizationGuard: 'Dedicated Faridabad & NIT/Ballabgarh coverage',
  },

  // 4. Pickup Keywords
  {
    keyword: 'free doorstep scrap bike pickup delhi ncr',
    category: 'Pickup',
    targetUrl: '/services/old-vehicle-pickup',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Non-running, rusted & accidental doorstep recovery service',
    cannibalizationGuard: 'Dedicated pickup logistics page separate from general service page',
  },

  // 5. Payment Keywords
  {
    keyword: 'old bike scrap price per kg delhi instant payment',
    category: 'Payment',
    targetUrl: '/guides/bike-scrap-price-guide',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Bike scrap valuation factors & instant UPI/cash settlement',
    cannibalizationGuard: 'Bike pricing hub; scooty pricing sits on /guides/scooty-scrap-price-guide',
  },
  {
    keyword: 'old scooty scrap price delhi instant cash upi',
    category: 'Payment',
    targetUrl: '/guides/scooty-scrap-price-guide',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Scooty metal vs fibre body valuation & doorstep UPI payment',
    cannibalizationGuard: 'Scooty pricing hub separate from bike pricing guide',
  },

  // 6. Certificate Keywords
  {
    keyword: 'two wheeler scrapping certificate rvsf delhi',
    category: 'Certificate',
    targetUrl: '/certificate-video-proof',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Handover receipt, video proof & RVSF CoD/CVS coordination',
    cannibalizationGuard: 'Primary certificate & proof service page (/scrapping-certificate 301s here)',
  },
  {
    keyword: 'documents required for bike scrapping in delhi',
    category: 'Certificate',
    targetUrl: '/guides/two-wheeler-scrapping-document-checklist',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'RC, ID, NOC, and lost-RC documentation checklist',
    cannibalizationGuard: 'Checklist guide separate from certificate service page',
  },

  // 7. Informational Keywords
  {
    keyword: '15 year old petrol bike scrap rules delhi ncr',
    category: 'Informational',
    targetUrl: '/guides/15-year-and-20-year-vehicle-rules-explained',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'NGT / Delhi Transport 15-year petrol vehicle compliance guide',
    cannibalizationGuard: 'Regulatory informational guide funneling to pickup CTA',
  },
  {
    keyword: 'how to cancel bike rc after scrapping parivahan',
    category: 'Informational',
    targetUrl: '/guides/how-two-wheeler-rc-cancellation-works',
    locationFocus: 'Delhi NCR',
    primaryIntent: 'Step-by-step RTO & Parivahan RC deregistration education',
    cannibalizationGuard: 'Informational RC guide separate from commercial certificate page',
  },
];

// ============================================================================
// PART 8: REAL OBSERVED COMPETITOR BENCHMARK (LIVE HTTP/HTML/SITEMAP CRAWL)
// Zero invented domain authority, backlink counts, or ranking numbers.
// ============================================================================
export interface CompetitorAuditProfile {
  name: string;
  url: string;
  observedHttpStatus: number;
  observedSitemapUrls: string;
  observedSchemaTypes: string[];
  observedTechnicalNotes: string;
  keywordAndContentCoverage: string;
  localNcrPresence: string;
  backlinkAndAuthorityNote: string;
  scrapRootOpportunity: string;
}

export const PHASE_2_COMPETITOR_BENCHMARK: CompetitorAuditProfile[] = [
  {
    name: 'Mariinox',
    url: 'https://mariinox.com/',
    observedHttpStatus: 200,
    observedSitemapUrls: '118 URLs in sitemap.xml',
    observedSchemaTypes: ['Organization', 'WebSite', 'Service', 'FAQPage'],
    observedTechnicalNotes:
      'SSR/prerendered HTML with clean H1, canonical, WhatsApp CTA, and 102 internal links on homepage.',
    keywordAndContentCoverage:
      'Strong multi-city car & pan-India bike-city pages (Agra, Aligarh, Bangalore, Delhi NCR), plus RVSF/CoD/Vahan regulatory guides. Zero brand-wise or model-specific two-wheeler pages.',
    localNcrPresence:
      'Covers Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad, Faridabad primarily with car-first city landing pages.',
    backlinkAndAuthorityNote:
      'Requires third-party backlink tool (Ahrefs/Semrush/GSC) for verified referring-domain counts; do not estimate.',
    scrapRootOpportunity:
      'Outrank on pure two-wheeler specialist intent: 7 Brand hubs + 14 dedicated bike/scooty model pages + West/South-West Delhi locality hubs (Mayapuri, Dwarka, Najafgarh, Uttam Nagar).',
  },
  {
    name: 'MotoScrap',
    url: 'https://motoscrap.com/',
    observedHttpStatus: 200,
    observedSitemapUrls: '18 child sitemaps (incl. post, page & 6+ user_record sitemaps)',
    observedSchemaTypes: ['WebPage', 'ImageObject', 'BreadcrumbList', 'WebSite', 'Organization'],
    observedTechnicalNotes:
      'WordPress site with WhatsApp CTA and 83 homepage links, but exposes multiple user_record sitemaps that risk crawl-budget dilution/index bloat.',
    keywordAndContentCoverage:
      'Pan-India aggregator for cars & bikes mentioning popular models broadly, but lacks a year-accurate 2009–2021 Indian two-wheeler selector or structured brand-to-model SEO architecture.',
    localNcrPresence:
      'Broad national aggregator rather than a dedicated Mayapuri/Delhi NCR physical headquarters.',
    backlinkAndAuthorityNote:
      'External referring-domain count not publicly verifiable via HTTP crawl; audit in Ahrefs/Bing Webmaster Tools.',
    scrapRootOpportunity:
      'Win with cleaner technical index hygiene (zero user-record bloat), physical E-114 Mayapuri local trust, and specific model-year accuracy.',
  },
  {
    name: 'Hero MotoCorp Vehicle Scrap',
    url: 'https://www.heromotocorp.com/en-in/vehicle-scrap.html',
    observedHttpStatus: 200,
    observedSitemapUrls: 'Single corporate landing page (/sitemap.xml returned 404)',
    observedSchemaTypes: ['None detected on page'],
    observedTechnicalNotes:
      'Strong OEM domain trust, but weak landing-page SEO: generic title ("Vehicle Scrap"), 0-character meta description, no initial-HTML H1, relative canonical, no JSON-LD, no WhatsApp CTA.',
    keywordAndContentCoverage:
      'Focused on Hero dealership exchange + Green Bonus incentives tied to purchasing a new Hero vehicle.',
    localNcrPresence:
      'National OEM page with zero Delhi NCR locality pages or doorstep non-running recovery details.',
    backlinkAndAuthorityNote:
      'Massive OEM brand authority on root domain, though this specific URL lacks local & model-level on-page optimization.',
    scrapRootOpportunity:
      'Capture owners who want direct cash/UPI payout + free doorstep pickup for non-running bikes without visiting a dealer or buying a new Hero vehicle.',
  },
  {
    name: 'ScrapFleet India',
    url: 'https://scrapfleetindia.in/',
    observedHttpStatus: 200,
    observedSitemapUrls: '3 URLs in sitemap.xml',
    observedSchemaTypes: ['AutoWrecking', 'WebSite', 'FAQPage'],
    observedTechnicalNotes:
      'Bike-focused Delhi NCR/Mumbai site with WhatsApp CTA, but homepage canonical points to a multi-city slug (/sell-scrap-bike-delhi-ncr-mumbai-hyderabad-kolkata-jaipur) instead of / and has only 16 internal links.',
    keywordAndContentCoverage:
      'Thin 3-page footprint cramming 5 cities onto one URL; zero brand hubs, zero model detail pages, zero educational regulatory guides.',
    localNcrPresence:
      'Mentions Delhi NCR broadly alongside Mumbai/Hyderabad/Kolkata/Jaipur with no sub-locality pages.',
    backlinkAndAuthorityNote:
      'Small site footprint; verify referring domains externally before prioritizing link-gap outreach.',
    scrapRootOpportunity:
      'Dominate across topical depth (120+ indexable pages vs 3), proper self-referencing canonicals, dedicated NCR locality hubs, and full 17-brand model coverage.',
  },
];

// ============================================================================
// PART 9: GOOGLE RANKING & ORGANIC ENQUIRY TRACKER (REAL GSC + LEAD DATA ONLY)
// ============================================================================
export interface Phase2RankingTrackerRow {
  keyword: string;
  category: Phase2KeywordCategory;
  targetUrl: string;
  location: string;
  impressions: number | null;
  clicks: number | null;
  ctrPercent: number | null;
  avgPosition: number | null;
  indexingStatus: 'Indexed (GSC Data)' | 'Deployed Pending Verification' | 'Awaiting Production Deploy';
  organicEnquiries: number;
  dataStatus: 'GSC Connected' | 'Awaiting GSC';
}

export function buildPhase2RankingTrackerRows(
  gscState: GscConnectionState,
  leads: AttributedLeadRecord[]
): Phase2RankingTrackerRow[] {
  const isConnected = gscState.status !== 'DISCONNECTED';

  return PHASE_2_KEYWORD_URL_MAP.map((entry) => {
    const normalizedPath = entry.targetUrl.toLowerCase();
    const matchedQuery = isConnected
      ? gscState.queries.find((q) => {
          const queryLower = q.query.toLowerCase();
          const kwTokens = entry.keyword
            .toLowerCase()
            .split(/\s+/)
            .filter((t) => t.length > 2 && t !== 'and' && t !== 'for' && t !== 'the');
          const hits = kwTokens.filter((t) => queryLower.includes(t)).length;
          return hits >= Math.min(3, kwTokens.length);
        })
      : undefined;

    const matchedPage = isConnected
      ? gscState.pages.find((p) => {
          const clean =
            (p.pagePath || p.fullUrl || '')
              .replace(/^https?:\/\/[^/]+/i, '')
              .replace(/\/+$/, '') || '/';
          return clean.toLowerCase() === normalizedPath;
        })
      : undefined;

    const metricSource = matchedQuery || matchedPage;

    const organicEnquiries = leads.filter((lead) => {
      const firstLanding =
        (lead.attribution?.firstTouchLandingPage || '').replace(/\/+$/, '') || '/';
      const convLanding =
        (lead.attribution?.conversionLandingPage || '').replace(/\/+$/, '') || '/';
      const cityLower = `${lead.rawLocationInput || ''} ${lead.normalizedNcrCity || ''}`.toLowerCase();
      const locLower = entry.locationFocus.toLowerCase();
      return (
        firstLanding.toLowerCase() === normalizedPath ||
        convLanding.toLowerCase() === normalizedPath ||
        (entry.category === 'Location' && locLower !== 'delhi ncr' && cityLower.includes(locLower))
      );
    }).length;

    const isNewPhase2Route =
      entry.targetUrl.startsWith('/brands/') ||
      entry.targetUrl.startsWith('/bike-scrapping/') ||
      entry.targetUrl.startsWith('/scooty-scrapping/') ||
      entry.targetUrl === '/bike-scooty-models';

    return {
      keyword: entry.keyword,
      category: entry.category,
      targetUrl: entry.targetUrl,
      location: entry.locationFocus,
      impressions: metricSource ? metricSource.impressions : null,
      clicks: metricSource ? metricSource.clicks : null,
      ctrPercent: metricSource ? Number(metricSource.ctr.toFixed(2)) : null,
      avgPosition: metricSource ? Number(metricSource.position.toFixed(1)) : null,
      indexingStatus: metricSource
        ? 'Indexed (GSC Data)'
        : isNewPhase2Route
        ? 'Awaiting Production Deploy'
        : 'Deployed Pending Verification',
      organicEnquiries,
      dataStatus: metricSource ? 'GSC Connected' : 'Awaiting GSC',
    };
  });
}
