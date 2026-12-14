export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'two-wheeler-scrapping'
  | 'bike-scrapping'
  | 'scooty-scrapping'
  | 'motorcycle-scrapping'
  | 'scooter-recycling'
  | 'old-vehicle-pickup'
  | 'bike-scrap-price-guide'
  | 'scooty-scrap-price-guide'
  | 'model-guides'
  | 'bike-scooty-models'
  | 'priority-model-detail'
  | 'brand-seo-page'
  | 'customer-reviews'
  | 'how-it-works'
  | 'no-misuse-commitment'
  | 'certificate-video-proof'
  | 'service-areas'
  | 'delhi-scrapping'
  | 'scooty-scrap-dealer-delhi'
  | 'mayapuri-scrapping'
  | 'dwarka-scrapping'
  | 'najafgarh-scrapping'
  | 'uttam-nagar-scrapping'
  | 'indirapuram-scrapping'
  | 'noida-scrapping'
  | 'scooty-scrapping-noida'
  | 'greater-noida-scrapping'
  | 'gurugram-scrapping'
  | 'scooty-scrapping-gurugram'
  | 'ghaziabad-scrapping'
  | 'scooty-scrapping-ghaziabad'
  | 'faridabad-scrapping'
  | 'guides'
  | 'journal'
  | 'faqs'
  | 'contact'
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'seo-audit-report'
  | 'not-found-404';

export interface PageSeoMeta {
  id: PageId;
  label: string;
  title: string;
  description: string;
  canonicalPath: string;
  parentPage?: PageId;
}

export const PAGE_SEO_REGISTRY: Record<PageId, PageSeoMeta> = {
  home: {
    id: 'home',
    label: 'Home',
    title: 'Old Bike & Scooty Scrap Dealer in Delhi NCR | Free Pickup – SCRAP ROOT',
    description:
      'Sell your old bike or scooty for scrap in Delhi NCR. Free pickup, on-the-spot payment and scrapping certificate support. Call or WhatsApp for a quote.',
    canonicalPath: '/',
  },
  about: {
    id: 'about',
    label: 'About SCRAP ROOT',
    title: 'About SCRAP ROOT | Two-Wheeler Scrapping Delhi NCR',
    description:
      'Learn about SCRAP ROOT (Scrapping from Root) at E-114, Mayapuri, New Delhi. Discover our 100% No-Misuse Commitment and transparent bike and scooty recycling process.',
    canonicalPath: '/about',
    parentPage: 'home',
  },
  services: {
    id: 'services',
    label: 'Two-Wheeler Services',
    title: 'Two-Wheeler Scrapping Services Delhi NCR | SCRAP ROOT',
    description:
      'Explore SCRAP ROOT two-wheeler retirement services across Delhi NCR: old bike scrapping, scooty and scooter scrapping, and motorcycle scrapping.',
    canonicalPath: '/services',
    parentPage: 'home',
  },
  'two-wheeler-scrapping': {
    id: 'two-wheeler-scrapping',
    label: 'Two-Wheeler Scrapping',
    title: 'Two-Wheeler Scrapping in Delhi NCR | SCRAP ROOT',
    description:
      'Specialised two-wheeler scrapping across Delhi NCR. Free doorstep pickup, payment at pickup, documented handover, and zero part or tyre resale.',
    canonicalPath: '/services/two-wheeler-scrapping',
    parentPage: 'services',
  },
  'bike-scrapping': {
    id: 'bike-scrapping',
    label: 'Bike Scrapping',
    title: 'Old Bike Scrapping in Delhi NCR | Free Pickup | SCRAP ROOT',
    description:
      'Retire your old, non-running, or 15-year-old commuter bike across Delhi, Noida, Gurugram, Ghaziabad & Faridabad with free doorstep pickup, payment at pickup & 100% No-Misuse.',
    canonicalPath: '/services/bike-scrapping',
    parentPage: 'services',
  },
  'scooty-scrapping': {
    id: 'scooty-scrapping',
    label: 'Scooty & Scooter Scrapping',
    title: 'Scooty Scrapping in Delhi NCR | Free Pickup | SCRAP ROOT',
    description:
      'Scrap your old Honda Activa, Dio, TVS Jupiter, Scooty Pep+, or Suzuki Access in Delhi NCR with free doorstep pickup, payment at handover & our 100% No-Misuse Commitment.',
    canonicalPath: '/services/scooty-scrapping',
    parentPage: 'services',
  },
  'motorcycle-scrapping': {
    id: 'motorcycle-scrapping',
    label: 'Motorcycle Scrapping',
    title: 'Motorcycle Scrapping in Delhi NCR | SCRAP ROOT',
    description:
      'Dedicated motorcycle scrapping across Delhi NCR for Royal Enfield Bullet, Bajaj Pulsar, TVS Apache, Yamaha FZ & cruiser motorcycles with kerb-weight valuation & 100% No-Misuse.',
    canonicalPath: '/services/motorcycle-scrapping',
    parentPage: 'services',
  },
  'how-it-works': {
    id: 'how-it-works',
    label: 'How It Works',
    title: 'How Two-Wheeler Scrapping Works | 6 Steps | SCRAP ROOT',
    description:
      'Understand the 6-step SCRAP ROOT bike and scooty scrapping process: book enquiry, transparent valuation, free doorstep pickup, payment at handover, recycling & documentation.',
    canonicalPath: '/how-it-works',
    parentPage: 'home',
  },
  'no-misuse-commitment': {
    id: 'no-misuse-commitment',
    label: '100% No-Misuse Commitment',
    title: '100% No-Misuse Commitment | Safe Scrapping | SCRAP ROOT',
    description:
      'Why your old bike or scooty will never be misused with SCRAP ROOT: we do not resell vehicle parts, not even tyres are sold, and every handover is documented.',
    canonicalPath: '/no-misuse-commitment',
    parentPage: 'home',
  },
  'certificate-video-proof': {
    id: 'certificate-video-proof',
    label: 'Documents & Proof',
    title: 'Two-Wheeler Scrapping Documents & Proof | SCRAP ROOT',
    description:
      'Understand the difference between a Vehicle Handover Acknowledgement, Certificate of Deposit (CoD), and Certificate of Vehicle Scrapping (CVS) for bikes and scooties.',
    canonicalPath: '/certificate-video-proof',
    parentPage: 'home',
  },
  'service-areas': {
    id: 'service-areas',
    label: 'Service Areas',
    title: 'Delhi NCR Two-Wheeler Scrapping Locations | SCRAP ROOT',
    description:
      'Explore SCRAP ROOT doorstep bike and scooty pickup coverage across Delhi, Mayapuri, Dwarka, Najafgarh, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
    canonicalPath: '/service-areas',
    parentPage: 'home',
  },
  'delhi-scrapping': {
    id: 'delhi-scrapping',
    label: 'Bike Scrap Dealer Delhi',
    title: 'Bike Scrap Dealer in Delhi | Free Pickup | SCRAP ROOT',
    description:
      'Looking for a trusted bike scrap dealer in Delhi? SCRAP ROOT (E-114, Mayapuri) provides free doorstep old bike & motorcycle scrapping pickup across all Delhi zones with payment at pickup.',
    canonicalPath: '/locations/bike-scrap-dealer-delhi',
    parentPage: 'service-areas',
  },
  'scooty-scrap-dealer-delhi': {
    id: 'scooty-scrap-dealer-delhi',
    label: 'Scooty Scrap Dealer Delhi',
    title: 'Scooty Scrap Dealer in Delhi | Free Pickup | SCRAP ROOT',
    description:
      'Specialist scooty scrap dealer in Delhi at E-114, Mayapuri. Free doorstep pickup for old Honda Activa, TVS Jupiter, Scooty Pep+ & gearless scooters with instant payment & 100% No-Misuse.',
    canonicalPath: '/locations/scooty-scrap-dealer-delhi',
    parentPage: 'service-areas',
  },
  'mayapuri-scrapping': {
    id: 'mayapuri-scrapping',
    label: 'Bike Scrapping Mayapuri',
    title: 'Bike & Scooty Scrapping in Mayapuri (E-114) | SCRAP ROOT',
    description:
      'Organised bike, scooty, and motorcycle scrapping at E-114, Mayapuri, New Delhi. Skip unverified street negotiation with transparent valuation, doorstep pickup & 100% No-Misuse.',
    canonicalPath: '/locations/bike-scrapping-mayapuri',
    parentPage: 'service-areas',
  },
  'dwarka-scrapping': {
    id: 'dwarka-scrapping',
    label: 'Bike Scrap Dealer Dwarka',
    title: 'Bike & Scooty Scrap Dealer in Dwarka, Delhi | SCRAP ROOT',
    description:
      'Trusted bike and scooty scrap dealer serving Dwarka Sectors 1 to 29, CGHS apartments, Palam & Dabri. Free society doorstep pickup, payment at handover & 100% No-Misuse Commitment.',
    canonicalPath: '/locations/bike-scrap-dealer-dwarka',
    parentPage: 'service-areas',
  },
  'najafgarh-scrapping': {
    id: 'najafgarh-scrapping',
    label: 'Bike Scrap Dealer Najafgarh',
    title: 'Bike & Scooty Scrap Dealer in Najafgarh | SCRAP ROOT',
    description:
      'Professional bike, scooty, and motorcycle scrap dealer serving Najafgarh, Dichaon Kalan, Chhawla, and South-West Delhi with free doorstep collection and payment at pickup.',
    canonicalPath: '/locations/bike-scrap-dealer-najafgarh',
    parentPage: 'service-areas',
  },
  'noida-scrapping': {
    id: 'noida-scrapping',
    label: 'Bike Scrapping Noida',
    title: 'Bike & Scooty Scrapping in Noida | Free Pickup | SCRAP ROOT',
    description:
      'Schedule free doorstep pickup for old bike, scooty, and motorcycle scrapping across Noida Sectors 1–168 and Greater Noida West with payment at pickup & 100% No-Misuse.',
    canonicalPath: '/locations/bike-scrapping-noida',
    parentPage: 'service-areas',
  },
  'greater-noida-scrapping': {
    id: 'greater-noida-scrapping',
    label: 'Greater Noida Scrapping',
    title: 'Bike & Scooty Scrapping in Greater Noida | SCRAP ROOT',
    description:
      'Scheduled doorstep pickup for old two-wheelers across Greater Noida West, Pari Chowk, Knowledge Park, and residential sectors.',
    canonicalPath: '/locations/greater-noida-scrapping',
    parentPage: 'service-areas',
  },
  'gurugram-scrapping': {
    id: 'gurugram-scrapping',
    label: 'Bike Scrapping Gurugram',
    title: 'Bike & Scooty Scrapping in Gurugram | SCRAP ROOT',
    description:
      'Professional bike, scooty, and motorcycle scrapping in Gurugram across DLF Phases 1–5, Sohna Road, Palam Vihar & New Gurugram sectors with doorstep pickup & 100% No-Misuse.',
    canonicalPath: '/locations/bike-scrapping-gurugram',
    parentPage: 'service-areas',
  },
  'ghaziabad-scrapping': {
    id: 'ghaziabad-scrapping',
    label: 'Bike Scrapping Ghaziabad',
    title: 'Bike & Scooty Scrapping in Ghaziabad | SCRAP ROOT',
    description:
      'Doorstep old bike, scooty, and motorcycle scrapping in Ghaziabad across Indirapuram, Vaishali, Vasundhara, Kaushambi & Raj Nagar with instant payment & 100% No-Misuse.',
    canonicalPath: '/locations/bike-scrapping-ghaziabad',
    parentPage: 'service-areas',
  },
  'faridabad-scrapping': {
    id: 'faridabad-scrapping',
    label: 'Faridabad Scrapping',
    title: 'Bike & Scooty Scrapping in Faridabad | SCRAP ROOT',
    description:
      'Responsible two-wheeler scrapping across NIT Faridabad, Sectors 14–21, Neharpar, and Ballabhgarh with transparent valuation.',
    canonicalPath: '/locations/faridabad-scrapping',
    parentPage: 'service-areas',
  },
  guides: {
    id: 'guides',
    label: 'Guides',
    title: 'Two-Wheeler Scrapping Guides | CoD, CVS & RC | SCRAP ROOT',
    description:
      'Explore SCRAP ROOT regulatory and customer guides on Certificate of Deposit (CoD), Certificate of Vehicle Scrapping (CVS), RC cancellation, road tax concessions, and document checklists.',
    canonicalPath: '/guides',
    parentPage: 'home',
  },
  journal: {
    id: 'journal',
    label: 'Blog & Resources',
    title: 'Bike & Scooty Scrapping Blog & Guides | SCRAP ROOT',
    description:
      'Read expert articles from SCRAP ROOT on how to scrap an old bike in Delhi, old bike scrap value factors, scooty scrapping, handover protection, and pending challan checks.',
    canonicalPath: '/blog',
    parentPage: 'home',
  },
  faqs: {
    id: 'faqs',
    label: 'FAQs',
    title: 'Two-Wheeler Scrapping FAQs | Delhi NCR | SCRAP ROOT',
    description:
      'Searchable answers to common questions about bike and scooty valuation, doorstep pickup, RC availability, loan/hypothecation, certificates, and our 100% No-Misuse Commitment.',
    canonicalPath: '/faqs',
    parentPage: 'home',
  },
  contact: {
    id: 'contact',
    label: 'Contact & Book Pickup',
    title: 'Book Bike or Scooty Scrapping Pickup | SCRAP ROOT',
    description:
      'Get a free two-wheeler estimate or book your doorstep bike and scooty pickup across Delhi NCR with SCRAP ROOT at E-114, Mayapuri, New Delhi.',
    canonicalPath: '/contact',
    parentPage: 'home',
  },
  'privacy-policy': {
    id: 'privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy & Data Protection | SCRAP ROOT',
    description:
      'Learn how SCRAP ROOT protects your personal contact and two-wheeler enquiry information with strict data privacy standards.',
    canonicalPath: '/privacy-policy',
    parentPage: 'home',
  },
  'terms-and-conditions': {
    id: 'terms-and-conditions',
    label: 'Terms and Conditions',
    title: 'Terms and Conditions | SCRAP ROOT',
    description:
      'Review SCRAP ROOT terms for two-wheeler scrapping enquiries, ownership verification, mutual valuation agreement, and handover records.',
    canonicalPath: '/terms-and-conditions',
    parentPage: 'home',
  },
  'seo-audit-report': {
    id: 'seo-audit-report',
    label: '30-Page SEO Audit Report',
    title: 'SEO Architecture & GSC Readiness Report | SCRAP ROOT',
    description:
      'Complete technical SEO audit, 30-page canonical URL index, internal linking map, schema verification, and Google Search Console indexing readiness report for SCRAP ROOT.',
    canonicalPath: '/seo-audit-report',
    parentPage: 'home',
  },
  'scooter-recycling': {
    id: 'scooter-recycling',
    label: 'Scooter Recycling',
    title: 'Scooter Recycling in Delhi NCR | Safe Disposal | SCRAP ROOT',
    description:
      'Responsible gearless and geared scooter recycling across Delhi NCR. Safe oil and battery depollution, permanent chassis dismantling, free doorstep pickup & 100% No-Misuse.',
    canonicalPath: '/services/scooter-recycling',
    parentPage: 'services',
  },
  'old-vehicle-pickup': {
    id: 'old-vehicle-pickup',
    label: 'Old Vehicle Pickup',
    title: 'Free Doorstep Old Bike & Scooty Pickup | SCRAP ROOT',
    description:
      'Book free doorstep pickup for non-running, 15-year-old, or damaged bikes and scooties across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad & Faridabad.',
    canonicalPath: '/services/old-vehicle-pickup',
    parentPage: 'services',
  },
  'bike-scrap-price-guide': {
    id: 'bike-scrap-price-guide',
    label: 'Bike Scrap Price Guide',
    title: 'Old Bike Scrap Price Guide Delhi NCR | SCRAP ROOT',
    description:
      'Understand how old bike and motorcycle scrap price is calculated in Delhi NCR based on kerb weight, steel/aluminium composition, and completeness—with zero hidden pickup deductions.',
    canonicalPath: '/guides/bike-scrap-price-guide',
    parentPage: 'guides',
  },
  'scooty-scrap-price-guide': {
    id: 'scooty-scrap-price-guide',
    label: 'Scooty Scrap Price Guide',
    title: 'Scooty Scrap Price Guide Delhi NCR | SCRAP ROOT',
    description:
      'Learn how old scooty and gearless scooter scrap value is determined in Delhi NCR for Honda Activa, Dio, TVS Jupiter, Scooty Pep+ & Access 125.',
    canonicalPath: '/guides/scooty-scrap-price-guide',
    parentPage: 'guides',
  },
  'model-guides': {
    id: 'model-guides',
    label: '23 Model Valuation Guides',
    title: 'Two-Wheeler Model Scrapping Guides | SCRAP ROOT',
    description:
      'Model-by-model two-wheeler scrapping eligibility, kerb-weight valuation factors, and document checklists for Honda, TVS, Hero, Bajaj, Suzuki, Yamaha & Royal Enfield in Delhi NCR.',
    canonicalPath: '/models',
    parentPage: 'services',
  },
  'bike-scooty-models': {
    id: 'bike-scooty-models',
    label: 'Bike & Scooty Models (2009–2021)',
    title: 'All India Bike & Scooty Scrap Catalogue (2009–2021) | SCRAP ROOT',
    description:
      'Search 17 Indian two-wheeler brands and 115+ bike & scooty models (2009–2021) for free doorstep scrap pickup and on-the-spot payment in Delhi NCR.',
    canonicalPath: '/bike-scooty-models',
    parentPage: 'home',
  },
  'priority-model-detail': {
    id: 'priority-model-detail',
    label: 'Model Scrapping Guide',
    title: 'Two-Wheeler Model Scrap Guide Delhi NCR | SCRAP ROOT',
    description:
      'Dedicated two-wheeler model scrapping guide with variant year coverage, chassis identification, free pickup & on-the-spot payment in Delhi NCR.',
    canonicalPath: '/bike-scooty-models',
    parentPage: 'bike-scooty-models',
  },
  'brand-seo-page': {
    id: 'brand-seo-page',
    label: 'Brand Scrapping Hub',
    title: 'Two-Wheeler Brand Scrap Dealer Delhi NCR | SCRAP ROOT',
    description:
      'Brand-wise bike and scooty scrapping in Delhi NCR for Hero, Honda, Bajaj, TVS, Yamaha, Suzuki & Royal Enfield with free doorstep pickup.',
    canonicalPath: '/bike-scooty-models',
    parentPage: 'bike-scooty-models',
  },
  'customer-reviews': {
    id: 'customer-reviews',
    label: 'Customer Reviews',
    title: 'Customer Reviews & Handover Feedback | SCRAP ROOT',
    description:
      'Read verified customer experiences and submit genuine post-pickup feedback for SCRAP ROOT bike and scooty scrapping across Delhi NCR. Zero fabricated testimonials.',
    canonicalPath: '/customer-reviews',
    parentPage: 'home',
  },
  'uttam-nagar-scrapping': {
    id: 'uttam-nagar-scrapping',
    label: 'Bike Scrapping Uttam Nagar',
    title: 'Bike & Scooty Scrap Dealer in Uttam Nagar | SCRAP ROOT',
    description:
      'Free doorstep old bike and scooty scrapping pickup across Uttam Nagar East/West, Bindapur, Mohan Garden, Nawada & Vikaspuri with instant payment & 100% No-Misuse.',
    canonicalPath: '/locations/bike-scrapping-uttam-nagar',
    parentPage: 'service-areas',
  },
  'indirapuram-scrapping': {
    id: 'indirapuram-scrapping',
    label: 'Bike Scrapping Indirapuram',
    title: 'Bike & Scooty Scrapping in Indirapuram | SCRAP ROOT',
    description:
      'Doorstep bike and scooty scrapping across Indirapuram (Ahinsa Khand, Vaibhav Khand, Nyay Khand, Niti Khand & Shakti Khand) with society gate coordination & 100% No-Misuse.',
    canonicalPath: '/locations/bike-scrapping-indirapuram',
    parentPage: 'service-areas',
  },
  'scooty-scrapping-noida': {
    id: 'scooty-scrapping-noida',
    label: 'Scooty Scrapping Noida',
    title: 'Scooty & Scooter Scrapping in Noida | SCRAP ROOT',
    description:
      'Scrap your old Honda Activa, TVS Jupiter, Dio, or Access 125 across Noida Sectors 1–168 with free high-rise society pickup, spot payment & 100% No-Misuse.',
    canonicalPath: '/locations/scooty-scrapping-noida',
    parentPage: 'service-areas',
  },
  'scooty-scrapping-ghaziabad': {
    id: 'scooty-scrapping-ghaziabad',
    label: 'Scooty Scrapping Ghaziabad',
    title: 'Scooty & Scooter Scrapping in Ghaziabad | SCRAP ROOT',
    description:
      'Retire your old Honda Activa, TVS Jupiter, or Scooty Pep+ across Ghaziabad (Indirapuram, Vaishali, Vasundhara, Raj Nagar) with free doorstep pickup & 100% No-Misuse.',
    canonicalPath: '/locations/scooty-scrapping-ghaziabad',
    parentPage: 'service-areas',
  },
  'scooty-scrapping-gurugram': {
    id: 'scooty-scrapping-gurugram',
    label: 'Scooty Scrapping Gurugram',
    title: 'Scooty & Scooter Scrapping in Gurugram | SCRAP ROOT',
    description:
      'Scrap your old Honda Activa, Dio, TVS Jupiter, or Access 125 in Gurugram (DLF, Sushant Lok, Sohna Road, Palam Vihar) with free society basement pickup & 100% No-Misuse.',
    canonicalPath: '/locations/scooty-scrapping-gurugram',
    parentPage: 'service-areas',
  },
  'not-found-404': {
    id: 'not-found-404',
    label: 'Page Not Found (404)',
    title: '404 Page Not Found | Two-Wheeler Guides | SCRAP ROOT',
    description:
      'The requested page could not be found. Explore SCRAP ROOT bike, scooty, and motorcycle scrapping services, regulatory guides, and Delhi NCR locations.',
    canonicalPath: '/404',
    parentPage: 'home',
  },
};

export interface DetailedServiceBlueprint {
  pageId: PageId;
  kicker: string;
  headline: string;
  subheadline: string;
  description: string;
  heroImage: string;
  bookingCategoryValue: string;
  vehiclesCovered: string[];
  pickupInfo: string[];
  valuationFactors: { factor: string; explanation: string }[];
  keyBenefits: { title: string; detail: string }[];
  requiredDocuments: string[];
  processSummary: string;
  noMisuseStatement: string;
  serviceFaqs: { q: string; a: string }[];
  relatedArticleSlugs: string[];
}

export const SERVICE_BLUEPRINTS: Record<string, DetailedServiceBlueprint> = {
  'two-wheeler-scrapping': {
    pageId: 'two-wheeler-scrapping',
    kicker: 'PRIMARY FOCUS · COMPLETE TWO-WHEELER RETIREMENT',
    headline: 'TWO-WHEELER SCRAPPING ENGINEERED FOR COMPLETE PEACE OF MIND.',
    subheadline: 'Bikes, Scooters, Scooties & Motorcycles Across Delhi NCR.',
    description:
      'Two-wheeler scrapping is the core specialisation of SCRAP ROOT. We replace unorganised local scrap dealing with scheduled doorstep collection, transparent weight-and-condition valuation, payment at handover, and a strict 100% No-Misuse Commitment.',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    bookingCategoryValue: 'Bike',
    vehiclesCovered: [
      'Commuter Bikes (100cc – 150cc)',
      'Gearless Scooters & Scooties (All Makes)',
      'Cruiser & Performance Motorcycles (150cc – 500cc)',
      'Non-Running, Long-Parked & Stationary Two-Wheelers',
      'Accidental or End-of-Life Two-Wheelers (15+ Years)',
      'Corporate Delivery & Institutional Two-Wheeler Fleets',
    ],
    pickupInfo: [
      'Free doorstep pickup across confirmed service areas in Delhi, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
      'Equipped to collect non-running two-wheelers from apartment stilt/basement parking or narrow residential lanes.',
      'Scheduled time slots confirmed in advance after you approve the valuation offer.',
    ],
    valuationFactors: [
      {
        factor: 'Make, Model & Kerb Weight',
        explanation: 'Metal-body scooters and heavier motorcycles contain higher recoverable metal mass than lightweight fibre-panel models.',
      },
      {
        factor: 'Component Completeness',
        explanation: 'Presence of core assemblies—engine block, wheels, frame, and exhaust—directly influences material recovery value.',
      },
      {
        factor: 'Document & Registration Status',
        explanation: 'Clear ownership records and RC status ensure smooth processing and compliance.',
      },
      {
        factor: 'Pickup Locality & Access',
        explanation: 'Confirmed coverage within Delhi NCR ensures zero pickup deductions from your agreed offer.',
      },
    ],
    keyBenefits: [
      {
        title: 'Doorstep Loading for Non-Running Two-Wheelers',
        detail:
          'Even if your two-wheeler has flat tyres, a dead battery, or a jammed lock, our pickup crew handles loading directly from your parking spot.',
      },
      {
        title: 'Zero Spare-Part or Tyre Resale',
        detail:
          'We do not resell or misuse vehicle parts. Even tyres are not sold. Your retired two-wheeler is permanently decommissioned.',
      },
      {
        title: 'Immediate Settlement & Handover Record',
        detail:
          'Payment is completed at pickup after mutual agreement, accompanied by formal written handover documentation.',
      },
    ],
    requiredDocuments: [
      'Original Registration Certificate (RC) or verifiable registration record',
      'Government-issued photo ID of the registered owner',
      'Signed vehicle handover and scrapping undertaking',
      'Bank NOC if hypothecation was endorsed on the RC',
    ],
    processSummary:
      '01 Book Your Enquiry → 02 Vehicle Valuation → 03 Confirm Pickup → 04 Vehicle Handover & Agreed Payment → 05 Responsible Processing → 06 Applicable Documentation.',
    noMisuseStatement:
      'We do not resell or misuse vehicle parts. Even tyres are not sold. Every two-wheeler is processed strictly through the recycling chain.',
    serviceFaqs: [
      {
        q: 'Why is organised two-wheeler scrapping safer than selling to an informal buyer?',
        a: 'Informal buyers frequently repair old two-wheelers or reuse their engines and chassis without transferring ownership, leaving the registered owner exposed to legal and traffic liabilities. SCRAP ROOT guarantees permanent dismantling.',
      },
      {
        q: 'Do you charge extra if my bike or scooty does not start?',
        a: 'No. Free doorstep pickup applies to both running and non-running two-wheelers within our confirmed Delhi NCR coverage zones.',
      },
    ],
    relatedArticleSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'documents-required-for-bike-scrapping',
      'what-determines-old-bike-scrap-value',
    ],
  },
  'bike-scrapping': {
    pageId: 'bike-scrapping',
    kicker: 'COMMUTER & GEARED BIKE RETIREMENT',
    headline: 'PROFESSIONAL OLD BIKE SCRAPPING ACROSS DELHI NCR.',
    subheadline: 'Retire Your Old Commuter Bike with Free Pickup & Transparent Valuation.',
    description:
      'From Hero Splendor, Passion, and HF Deluxe to Honda Shine, Bajaj Platina, and TVS Star City, SCRAP ROOT provides a transparent, documented retirement journey for old and non-running commuter bikes.',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    bookingCategoryValue: 'Bike',
    vehiclesCovered: [
      'Hero Honda / Hero Splendor, Passion Plus & Passion Pro',
      'Honda CB Shine, Unicorn, Dream Yuga & Livo',
      'Bajaj Platina, CT100, Discover & Boxer',
      'TVS Star City, Sport, Radeon & Victor',
      'Yamaha Crux, Libero, Saluto & Gladiator',
      'Suzuki Hayate, Slingshot & All Commuter Bikes',
    ],
    pickupInfo: [
      'Free doorstep pickup across confirmed areas in Delhi, Mayapuri, Dwarka, Najafgarh, Uttam Nagar, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
      'Safe loading for stationary, rusted, or non-starting bikes without requiring you to push or tow the bike to a workshop.',
      'On-the-spot chassis verification and handover acknowledgement before the bike leaves your premises.',
    ],
    valuationFactors: [
      {
        factor: 'Bike Model & Generation',
        explanation: 'Standard commuter models (100cc–125cc) are assessed by model kerb weight and metal composition.',
      },
      {
        factor: 'Physical Condition & Completeness',
        explanation: 'Whether the engine, gearbox, wheels, fuel tank, and frame are intact.',
      },
      {
        factor: 'Registration & RC Availability',
        explanation: 'Original RC or verifiable Parivahan registration records streamline verification.',
      },
    ],
    keyBenefits: [
      {
        title: 'Honest Model & Weight-Based Valuation',
        detail:
          'We evaluate your bike transparently based on model kerb weight, completeness of engine and wheels, and condition—never making misleading fixed-price claims.',
      },
      {
        title: 'Society & Lane Doorstep Pickup',
        detail:
          'Scheduled recovery across residential colonies and apartment societies in Delhi, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
      },
      {
        title: '100% No-Misuse Commitment',
        detail:
          'We do not resell or misuse vehicle parts. Even tyres are not sold.',
      },
    ],
    requiredDocuments: [
      'Original Registration Certificate (RC) or verified registration particulars',
      'Valid ID proof of the registered bike owner',
      'Signed scrapping handover declaration',
    ],
    processSummary:
      'Submit your bike make, model, optional year, and RC status → Review transparent valuation → Confirm doorstep pickup → Complete handover, receive agreed payment, and collect handover documentation.',
    noMisuseStatement:
      'We do not resell or misuse vehicle parts. Even tyres are not sold. Your old bike will never be patched up and ridden on roads again.',
    serviceFaqs: [
      {
        q: 'Can I scrap a 15-year-old Hero Splendor parked in my house?',
        a: 'Yes. 15+ year end-of-life commuter bikes are among the most common vehicles we collect for responsible scrapping across Delhi NCR.',
      },
      {
        q: 'When will I receive the payment for my bike?',
        a: 'Payment is made at the time of pickup immediately after physical inspection and final agreement, before the bike is loaded onto our vehicle.',
      },
    ],
    relatedArticleSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'documents-required-for-bike-scrapping',
      'how-to-protect-yourself-during-vehicle-handover',
    ],
  },
  'scooty-scrapping': {
    pageId: 'scooty-scrapping',
    kicker: 'GEARLESS SCOOTER & SCOOTY RETIREMENT',
    headline: 'EFFORTLESS SCOOTY & SCOOTER SCRAPPING AT YOUR DOORSTEP.',
    subheadline: 'Clear Unused Parking Space with Transparent Valuation & Safe Handover.',
    description:
      'Have an old Honda Activa, Dio, TVS Jupiter, Pep+, or Suzuki Access standing unused? SCRAP ROOT arranges doorstep pickup, payment at handover, and permanent dismantling under our 100% No-Misuse Commitment.',
    heroImage: '/src/assets/images/hero_scrap_root_pickup_1796671668421.jpg',
    bookingCategoryValue: 'Scooty / Scooter',
    vehiclesCovered: [
      'Honda Activa (1st Gen Metal-Body, 3G, 4G, 5G & 125)',
      'Honda Dio, Aviator & Eterno',
      'TVS Jupiter, Scooty Pep+, Streak & Zest',
      'Suzuki Access 125, Swish & Let’s',
      'Hero Pleasure, Maestro & Duet',
      'Yamaha Ray, Fascino, Alpha & Legacy Kinetic Scooters',
    ],
    pickupInfo: [
      'Doorstep collection from residential societies, stilt parking, and independent houses across Delhi NCR.',
      'Our recovery crew handles locked steering, rusted centre stands, and deflated tyres safely.',
      'Zero hidden towing charges within confirmed service areas.',
    ],
    valuationFactors: [
      {
        factor: 'Metal Body vs Fibre Body Panels',
        explanation: 'Full metal-body scooters (such as early Honda Activa or Eterno models) have different recoverable steel weight compared to fibre-body scooties.',
      },
      {
        factor: 'Engine & CVT Transmission Completeness',
        explanation: 'Intact engine, variator assembly, and wheel rims ensure full material valuation.',
      },
      {
        factor: 'Ownership & RC Status',
        explanation: 'Clear RC and owner identity verification ensure smooth handover.',
      },
    ],
    keyBenefits: [
      {
        title: 'Locked Handle or Flat Tyres? No Problem',
        detail:
          'Long-parked scooties often have rusted stands, flat tyres, or misplaced keys. Once ownership is verified, our pickup team loads them smoothly.',
      },
      {
        title: 'Protection Against Unauthorised Local Delivery Reuse',
        detail:
          'Old scooties sold informally are often used without ownership transfer. SCRAP ROOT prevents any reuse through our 100% No-Misuse Commitment.',
      },
      {
        title: 'Payment at Pickup & Handover Record',
        detail:
          'Receive agreed payment at pickup and formal written records of vehicle handover.',
      },
    ],
    requiredDocuments: [
      'Registration Certificate (RC) of the scooty/scooter',
      'Owner identity proof matching registration records',
      'Signed vehicle handover form',
    ],
    processSummary:
      'Enter scooty model and condition → Discuss valuation → Confirm doorstep collection slot → Receive payment at pickup and handover documentation.',
    noMisuseStatement:
      'We do not resell or misuse vehicle parts. Even tyres are not sold. No scooty engines, CVT assemblies, or panels are reused.',
    serviceFaqs: [
      {
        q: 'How is the scrap value of a scooty determined?',
        a: 'Valuation depends on the scooty model (metal body vs fibre panels), completeness of engine and wheels, condition, and document status.',
      },
      {
        q: 'Can I book scooty pickup in Noida, Greater Noida, or Gurugram?',
        a: 'Yes. We provide scheduled doorstep pickup across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
      },
    ],
    relatedArticleSlugs: [
      'how-scooty-scrapping-works',
      'documents-required-for-bike-scrapping',
      'what-happens-after-a-vehicle-is-scrapped',
    ],
  },
  'motorcycle-scrapping': {
    pageId: 'motorcycle-scrapping',
    kicker: 'HEAVY CRUISER & PERFORMANCE MOTORCYCLE RETIREMENT',
    headline: 'DEDICATED MOTORCYCLE SCRAPPING WITH 100% NO-MISUSE PROTECTION.',
    subheadline: 'Royal Enfield, Bajaj Pulsar, TVS Apache, Yamaha FZ, KTM & Cruiser Motorcycles.',
    description:
      'Higher-displacement and performance motorcycles carry heavier engines, alloy frames, and high-risk parts that informal scrap dealers routinely strip for black-market resale. SCRAP ROOT ensures your motorcycle is retired with accurate kerb-weight valuation and a strict no-resale guarantee.',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    bookingCategoryValue: 'Bike',
    vehiclesCovered: [
      'Royal Enfield Bullet 350/500, Classic 350/500, Electra & Thunderbird',
      'Bajaj Pulsar (150, 180, 200NS, 220F), Avenger & Dominar',
      'TVS Apache RTR (160, 180, 200) & Fiero',
      'Yamaha FZ, Fazer, R15, RX100/RX135 & Enticer',
      'Hero Karizma, Xtreme, Hunk & CBZ',
      'Suzuki Gixxer, Intruder & Heavy Commuter Motorcycles',
    ],
    pickupInfo: [
      'Heavy-duty ramps and wheel dollies for loading heavy motorcycles (150kg–200kg+) with seized engines or locked wheels.',
      'Free doorstep pickup in confirmed service zones across Delhi, Mayapuri, Dwarka, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
      'Direct chassis and engine serial logging at pickup before loading.',
    ],
    valuationFactors: [
      {
        factor: 'Higher Kerb Weight & Engine Mass',
        explanation: 'Cruisers and 150cc–500cc motorcycles have significantly higher steel and aluminium mass than 100cc commuters, which is reflected in your valuation.',
      },
      {
        factor: 'Alloy Wheels & Structural Completeness',
        explanation: 'Presence of original alloy wheels, forks, engine block, and exhaust assembly.',
      },
      {
        factor: 'Ownership & Hypothecation Clearance',
        explanation: 'Clear RC and NOC (if previously financed) ensure smooth documentation.',
      },
    ],
    keyBenefits: [
      {
        title: 'Fair Valuation for Heavy Kerb-Weight Motorcycles',
        detail:
          'We account for the heavier frame and engine mass of Royal Enfield, Pulsar, Apache, and cruiser motorcycles rather than lumping them into generic two-wheeler rates.',
      },
      {
        title: 'Zero Engine or Chassis Reuse',
        detail:
          'Performance motorcycle engines and frames are prime targets for illegal engine swaps in informal markets. With SCRAP ROOT, no parts—not even tyres—are resold.',
      },
      {
        title: 'Payment at Pickup & Traceable Handover',
        detail:
          'Receive agreed payment at pickup along with a signed handover acknowledgement recording your engine and chassis numbers.',
      },
    ],
    requiredDocuments: [
      'Original Registration Certificate (RC) or verifiable registration record',
      'Government photo ID of the registered motorcycle owner',
      'Bank NOC if hypothecation is active on the RC',
      'Signed vehicle handover acknowledgement',
    ],
    processSummary:
      '01 Book Your Enquiry → 02 Motorcycle Kerb-Weight Valuation → 03 Confirm Doorstep Pickup → 04 Handover & Payment at Pickup → 05 Responsible Processing → 06 Documentation.',
    noMisuseStatement:
      'We do not resell or misuse vehicle parts. Even tyres are not sold. Your motorcycle engine, frame, and components are permanently retired from road use.',
    serviceFaqs: [
      {
        q: 'Do you value heavier motorcycles like Royal Enfield Bullet or Pulsar 220 higher than light scooties?',
        a: 'Because scrap valuation is tied to recoverable material mass and completeness, heavier motorcycles with intact engines and frames are evaluated according to their actual model weight.',
      },
      {
        q: 'Will my motorcycle engine or alloy wheels be sold as second-hand spares?',
        a: 'No. Under our 100% No-Misuse Commitment, we do not resell vehicle parts or tyres. Everything is routed through the recycling chain.',
      },
    ],
    relatedArticleSlugs: [
      'what-determines-old-bike-scrap-value',
      'how-to-scrap-an-old-bike-in-delhi',
      'how-to-protect-yourself-during-vehicle-handover',
    ],
  },
  'scooter-recycling': {
    pageId: 'scooter-recycling',
    kicker: 'ECO-RESPONSIBLE DEPOLLUTION & MATERIAL RECOVERY',
    headline: 'RESPONSIBLE SCOOTER RECYCLING & DEPOLLUTION IN DELHI NCR.',
    subheadline: 'Safe Fluid Drainage, Battery Recycling & 100% Zero-Resale Metal Recovery.',
    description:
      'Every retired gearless scooty and classic geared scooter collected by SCRAP ROOT undergoes environmentally responsible depollution—draining residual oils and fuel into sealed containment before permanent frame cutting and raw metal segregation.',
    heroImage: '/src/assets/images/scooter_motorcycle_recycling_1796712366196.jpg',
    bookingCategoryValue: 'Scooty',
    vehiclesCovered: [
      'Gearless Scooters (Honda Activa, Dio, TVS Jupiter, Scooty Pep+, Suzuki Access 125)',
      'Maxi-Scooters & 125cc Scooters (TVS Ntorq, Suzuki Burgman, Hero Maestro Edge)',
      'Legacy Geared Metal-Body Scooters (Bajaj Chetak, Super, Priya, LML Vespa, Kinetic Honda)',
      'Long-Parked, Rusted Floorboard & Non-Starting Scooters Across Delhi NCR',
    ],
    pickupInfo: [
      'Free doorstep pickup from apartment stilt parking and independent houses across Delhi NCR.',
      'Safe handling for scooters with seized rear brakes, locked handlebars, or deflated tyres.',
      'Direct transport to our processing chain anchored at E-114, Mayapuri, New Delhi.',
    ],
    valuationFactors: [
      {
        factor: 'Steel Body vs Polymer Body Panels',
        explanation: 'All-metal scooters (Activa, Chetak, LML) contain higher ferrous steel mass than polymer-panel scooters.',
      },
      {
        factor: 'Aluminium CVT Engine & Wheel Assemblies',
        explanation: 'Intact crankcase, variator assembly, and wheel rims drive recyclable aluminium weight.',
      },
      {
        factor: 'Battery & Exhaust Completeness',
        explanation: 'Presence of lead-acid battery and exhaust muffler contributes to complete unit valuation.',
      },
    ],
    keyBenefits: [
      {
        title: 'Safe Oil, Fuel & Battery Depollution',
        detail: 'Residual engine oil, gear oil, petrol, and lead-acid batteries are safely extracted before dismantling.',
      },
      {
        title: '100% No-Misuse Commitment',
        detail: 'We do not resell vehicle parts — not even tyres. Your old scooter is never patched up for illegal road use.',
      },
      {
        title: 'Instant Payment & Written Handover Record',
        detail: 'Receive full agreed payment at your doorstep along with a signed Vehicle Handover Acknowledgement.',
      },
    ],
    requiredDocuments: [
      'Original Registration Certificate (RC) of the scooter',
      'Registered owner government photo ID',
      'Signed doorstep handover declaration',
    ],
    processSummary:
      '01 Enquire Online → 02 Transparent Scooter Valuation → 03 Free Doorstep Pickup & Spot Payment → 04 Fluid Depollution & Permanent Chassis Cutting.',
    noMisuseStatement:
      'We do not resell or misuse vehicle parts. Even tyres are not sold. 100% of your scooter enters the raw-material recycling stream.',
    serviceFaqs: [
      {
        q: 'Do you also recycle legacy 20-year-old Bajaj Chetak or Kinetic Honda scooters?',
        a: 'Yes. We collect and responsibly recycle both modern 4-stroke gearless scooties and older legacy scooters across Delhi NCR.',
      },
      {
        q: 'What happens to the old engine oil and battery inside my scooter?',
        a: 'During facility induction, all fluids are drained into sealed drums and the battery is separated for authorised lead-acid recycling.',
      },
    ],
    relatedArticleSlugs: [
      'how-scooty-scrapping-works',
      'what-happens-after-a-vehicle-is-scrapped',
      'what-determines-old-bike-scrap-value',
    ],
  },
  'old-vehicle-pickup': {
    pageId: 'old-vehicle-pickup',
    kicker: 'ZERO TOWING FEE · DOORSTEP TWO-WHEELER COLLECTION',
    headline: 'FREE DOORSTEP OLD TWO-WHEELER PICKUP ACROSS DELHI NCR.',
    subheadline: 'Non-Running Bikes, Stationary Scooties & 15-Year-Old Two-Wheelers Loaded from Your Gate.',
    description:
      'You never need to push, jump-start, or hire a private tempo to bring a non-running bike or scooty to Mayapuri. SCRAP ROOT dispatches equipped two-wheeler pickup vans directly to your home or apartment society across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
    heroImage: '/src/assets/images/hero_scrap_root_pickup_1796671668421.jpg',
    bookingCategoryValue: 'Bike',
    vehiclesCovered: [
      'Non-Running Bikes & Scooties Parked for 1 to 10+ Years',
      '15-Year-Old End-of-Life Two-Wheelers Prohibited on Public Roads',
      'Two-Wheelers with Flat Tyres, Seized Engines, Rusted Chains, or Jammed Locks',
      'Accident-Damaged Motorcycles & Scooters Uneconomical to Repair',
    ],
    pickupInfo: [
      '100% Free doorstep collection across confirmed service zones in Delhi NCR.',
      'Crew equipped with wheel dollies and loading ramps for basement and stilt parking extraction.',
      'Pre-shared executive & vehicle details for smooth MyGate / NoBrokerHood society entry.',
    ],
    valuationFactors: [
      {
        factor: 'Zero Deduction for Non-Starting Engine',
        explanation: 'Because we recycle for raw metal rather than reselling parts, a seized engine has the same metal weight as a running engine.',
      },
      {
        factor: 'Zero Doorstep Towing Fee',
        explanation: 'Confirmed Delhi NCR pickups carry no transport deduction from your agreed valuation offer.',
      },
      {
        factor: 'Model Kerb Weight & Completeness',
        explanation: 'Valuation is based transparently on your exact bike or scooty model and component completeness.',
      },
    ],
    keyBenefits: [
      {
        title: 'No Pushing or Mechanic Visits Needed',
        detail: 'Leave your stationary bike or scooty exactly as it is—our crew loads flat-tyre and locked-wheel units safely.',
      },
      {
        title: 'Payment Settled Before Loading',
        detail: 'We complete your agreed UPI or bank payment at your doorstep before the two-wheeler moves.',
      },
      {
        title: '100% No-Misuse Handover Slip on the Spot',
        detail: 'Receive a signed Vehicle Handover Acknowledgement recording chassis and engine numbers.',
      },
    ],
    requiredDocuments: [
      'Original Registration Certificate (RC) or verifiable Vahan record',
      'Registered owner government photo ID',
      'Signed Vehicle Handover Acknowledgement at pickup',
    ],
    processSummary:
      '01 Share Vehicle Name, Mobile, Your Name & City → 02 Confirm Valuation & Pickup Slot → 03 Doorstep Verification & Spot Payment → 04 Ramp Loading & Permanent Dismantling.',
    noMisuseStatement:
      'We do not resell or misuse vehicle parts. Even tyres are not sold.',
    serviceFaqs: [
      {
        q: 'What if my scooty or bike is parked in an apartment basement with two flat tyres?',
        a: 'Our pickup team brings loading equipment to roll and load non-running two-wheelers from society basements or stilt parking without hassle.',
      },
      {
        q: 'How quickly can doorstep pickup be arranged in Delhi NCR?',
        a: 'Same-day or next-day scheduled slots are available across Delhi, Dwarka, Mayapuri, Noida, Gurugram, Ghaziabad, and Faridabad once your details are confirmed.',
      },
    ],
    relatedArticleSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'how-to-protect-yourself-during-vehicle-handover',
      'documents-required-for-bike-scrapping',
    ],
  },
  'bike-scrap-price-guide': {
    pageId: 'bike-scrap-price-guide',
    kicker: 'TRANSPARENT VALUATION GUIDE · COMMUTER & CRUISER BIKES',
    headline: 'OLD BIKE SCRAP PRICE GUIDE: HOW VALUATION IS CALCULATED IN DELHI NCR.',
    subheadline: 'Understand Kerb Weight, Metal Recovery & Completeness Factors for 100cc to 500cc Bikes.',
    description:
      'Why do legitimate recyclers never publish fake flat rates online? Because a 109 kg Hero Splendor, a 145 kg Bajaj Pulsar, and a 192 kg Royal Enfield Bullet contain vastly different amounts of recoverable steel and aluminium. Here is how SCRAP ROOT calculates a fair, honest bike scrap offer.',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    bookingCategoryValue: 'Bike',
    vehiclesCovered: [
      '100cc–110cc Commuter Bikes (~107–115 kg): Hero Splendor, HF Deluxe, Passion, Bajaj Platina, CT100, TVS Sport',
      '125cc Commuter Motorcycles (~118–126 kg): Honda CB Shine, Hero Glamour, Super Splendor, Bajaj Discover 125',
      '150cc–220cc Street & Performance Bikes (~136–156 kg): Bajaj Pulsar 150/180/220, Honda Unicorn, TVS Apache, Yamaha FZ/R15',
      '350cc–500cc Heavy Cruisers (~185–196 kg): Royal Enfield Bullet 350, Classic 350/500, Electra, Thunderbird',
    ],
    pickupInfo: [
      'Pre-dispatch valuation confirmed before our pickup van leaves for your location.',
      'Zero hidden towing or loading deductions across confirmed Delhi NCR zones.',
      'Full agreed amount paid at your doorstep via UPI or bank transfer before loading.',
    ],
    valuationFactors: [
      {
        factor: '1. Model Kerb Weight & Metal Mass',
        explanation: 'Heavier motorcycles yield higher ferrous steel (frame, tank, forks) and cast aluminium (crankcase, cylinder head, alloy wheels).',
      },
      {
        factor: '2. Engine, Gearbox & Wheel Completeness',
        explanation: 'An intact engine block and both wheels represent the core recyclable metal value of any motorcycle.',
      },
      {
        factor: '3. Alloy Wheels vs Spoke Rims & Battery Presence',
        explanation: 'Cast-aluminium alloy wheels and an intact lead-acid battery add measurable recyclable material recovery.',
      },
      {
        factor: '4. Clear Ownership & RC Status',
        explanation: 'Verified RC and owner ID ensure smooth, compliant processing.',
      },
    ],
    keyBenefits: [
      {
        title: 'No Bait-and-Switch Phone Quotes',
        detail: 'Informal agents quote inflated numbers on the phone and slash them at your gate. We agree on a realistic, transparent offer upfront.',
      },
      {
        title: 'Model-Specific Kerb-Weight Fairness',
        detail: 'Your Royal Enfield or Pulsar is valued for its true heavy-metal mass—never lumped into a generic rate.',
      },
      {
        title: '100% No-Misuse Protection Included',
        detail: 'Your valuation comes with permanent chassis destruction and zero spare-part or tyre resale.',
      },
    ],
    requiredDocuments: [
      'Original Registration Certificate (RC)',
      'Registered Owner Photo ID',
      'Bank NOC if hypothecation is active on RC',
    ],
    processSummary:
      'Enter your exact Bike Name, Mobile Number, Your Name & City in the form above → Receive model-specific valuation → Confirm free doorstep pickup & instant payment.',
    noMisuseStatement:
      'We do not resell or misuse vehicle parts. Even tyres are not sold.',
    serviceFaqs: [
      {
        q: 'Why don’t you display a single fixed rupee price for all bikes on the website?',
        a: 'Because two-wheelers range from 95 kg light commuters to 195 kg Royal Enfield cruisers, and metal recycling indices fluctuate. Sharing your exact model name gives you an accurate, honest offer in minutes.',
      },
      {
        q: 'Does a non-starting bike get a lower scrap price than a running bike?',
        a: 'No. As long as the engine block, gearbox, wheels, and frame are physically intact, whether the engine starts does not reduce its recyclable metal weight.',
      },
    ],
    relatedArticleSlugs: [
      'what-determines-old-bike-scrap-value',
      'how-to-scrap-an-old-bike-in-delhi',
      'scrap-or-sell-your-old-motorcycle',
    ],
  },
  'scooty-scrap-price-guide': {
    pageId: 'scooty-scrap-price-guide',
    kicker: 'TRANSPARENT VALUATION GUIDE · GEARLESS SCOOTIES & SCOOTERS',
    headline: 'SCOOTY SCRAP PRICE GUIDE: METAL VS FIBRE SCOOTER VALUATION EXPLAINED.',
    subheadline: 'How Old Honda Activa, Dio, TVS Jupiter, Scooty Pep+ & Access 125 Are Valued in Delhi NCR.',
    description:
      'Gearless scooters differ significantly in body construction—from all-steel Honda Activa and TVS Jupiter models to polymer-panel Honda Dio and lightweight TVS Scooty Pep+ units. Learn how SCRAP ROOT determines your scooty’s true scrap value.',
    heroImage: '/src/assets/images/scooter_motorcycle_recycling_1796712366196.jpg',
    bookingCategoryValue: 'Scooty',
    vehiclesCovered: [
      'Full Metal-Body Scooters (~107–112 kg): Honda Activa (1st Gen to 5G/125), Honda Eterno, TVS Jupiter',
      'Mixed Metal/Fibre 110cc–125cc Scooters (~103–118 kg): Suzuki Access 125, Hero Maestro, Honda Aviator, TVS Ntorq',
      'Polymer-Body Moto-Scooters (~101–105 kg): Honda Dio, Hero Pleasure, Yamaha Ray / Fascino',
      'Compact Lightweight Scooties (~93–96 kg): TVS Scooty Pep, Pep+, Streak, Zest',
    ],
    pickupInfo: [
      'Free society stilt/basement pickup across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad & Faridabad.',
      'Zero deductions for flat tyres, rusted centre stands, or dead batteries.',
      'Immediate UPI/bank payment at your doorstep before the scooty is loaded.',
    ],
    valuationFactors: [
      {
        factor: '1. All-Steel Panels vs Fibre Bodywork',
        explanation: 'Metal-bodied scooters (like Honda Activa and TVS Jupiter) yield higher ferrous sheet-metal weight than fibre-bodied scooters.',
      },
      {
        factor: '2. Aluminium CVT Engine & Variator Block',
        explanation: 'The rear-mounted cast-aluminium engine and CVT transmission casing form the highest-value metal assembly on a scooty.',
      },
      {
        factor: '3. Wheel Rims, Forks & Battery',
        explanation: 'Presence of front and rear steel/alloy wheels, suspension forks, and battery ensures full valuation.',
      },
      {
        factor: '4. Ownership & RC Verification',
        explanation: 'Original RC and owner photo ID enable documented handover.',
      },
    ],
    keyBenefits: [
      {
        title: 'Fair Recognition for Metal-Body Scooters',
        detail: 'We account for the heavier steel body panels of Honda Activa and TVS Jupiter models.',
      },
      {
        title: 'Protection Against Illegal Local Delivery Reuse',
        detail: 'Old scooties sold to informal kabaadis are frequently used for unrecorded local deliveries in your name. SCRAP ROOT permanently dismantles every scooty.',
      },
      {
        title: 'Free Doorstep Pickup & Spot Settlement',
        detail: 'No towing deductions and zero last-minute bargaining at your gate.',
      },
    ],
    requiredDocuments: [
      'Original Registration Certificate (RC) of the scooty',
      'Registered Owner Government Photo ID',
      'Signed Vehicle Handover Acknowledgement',
    ],
    processSummary:
      'Enter your Scooty Name (e.g. Honda Activa, TVS Jupiter), Mobile Number, Your Name & City → Get transparent valuation → Confirm free doorstep pickup.',
    noMisuseStatement:
      'We do not resell or misuse vehicle parts. Even tyres are not sold.',
    serviceFaqs: [
      {
        q: 'Why does a metal-body Honda Activa have a different scrap valuation than a fibre-body scooty?',
        a: 'Because SCRAP ROOT recycles strictly for raw metal recovery and never resells spare parts, full steel body panels add recoverable ferrous weight compared to plastic/fibre panels.',
      },
      {
        q: 'Will you deduct money if my scooty’s rear wheel is jammed or the key is lost?',
        a: 'No. Once ownership is verified via your RC and ID, our crew loads stationary or jammed-wheel scooties at zero extra charge.',
      },
    ],
    relatedArticleSlugs: [
      'how-scooty-scrapping-works',
      'what-determines-old-bike-scrap-value',
      'what-happens-after-a-vehicle-is-scrapped',
    ],
  },
};

export interface LocationLandingBlueprint {
  pageId: PageId;
  cityName: string;
  targetKeyword: string;
  kicker: string;
  headline: string;
  subheadline: string;
  overview: string;
  hinglishTip: string;
  localHighlights: string[];
  coveredAreas: string[];
  schedulingNote: string;
  whatsappMessage: string;
  localFaqs: { q: string; a: string }[];
  relatedGuideSlugs: string[];
}

export const LOCATION_BLUEPRINTS: Record<string, LocationLandingBlueprint> = {
  'delhi-scrapping': {
    pageId: 'delhi-scrapping',
    cityName: 'Delhi',
    targetKeyword: 'Bike scrap dealer Delhi',
    kicker: 'PRIMARY HUB · E-114, MAYAPURI, NEW DELHI',
    headline: 'TRUSTED BIKE SCRAP DEALER IN DELHI — FREE DOORSTEP PICKUP.',
    subheadline:
      'Retire Old Commuter Bikes, Scooters & Motorcycles Across All Delhi Zones with Payment at Pickup.',
    overview:
      'Searching for a reliable, organised bike scrap dealer in Delhi? Headquartered at E-114, Mayapuri, New Delhi, SCRAP ROOT provides Delhi two-wheeler owners with scheduled doorstep pickup, fair kerb-weight valuation, immediate payment at pickup, and a strict 100% No-Misuse Commitment.',
    hinglishTip:
      'Aasaan Samajh (Delhi Bike Owners): Delhi mein 15 saal purani bike ko sadak par chalana ya bahar khada rakhna legal risk hai. SCRAP ROOT ki pickup van aapke ghar se free bike pickup karti hai, spot par payment deti hai, aur koi bhi bike part ya tyre dubara nahi bechti.',
    localHighlights: [
      'Direct dispatch from our primary headquarters at E-114, Mayapuri, New Delhi',
      'Free doorstep bike collection across West, South, North, East & Central Delhi colonies',
      'Immediate payment at pickup via UPI or bank transfer before loading',
      '100% No-Misuse Commitment: we do not resell vehicle parts — not even tyres',
    ],
    coveredAreas: [
      'West Delhi: Mayapuri (E-114 Office), Janakpuri, Rajouri Garden, Punjabi Bagh, Tilak Nagar & Paschim Vihar',
      'South-West Delhi: Dwarka (Sectors 1–29), Najafgarh, Uttam Nagar, Palam, Dabri & Vasant Kunj',
      'South Delhi: Saket, Hauz Khas, Greater Kailash, Lajpat Nagar, Malviya Nagar, Kalkaji & Okhla',
      'North & Central Delhi: Rohini, Pitampura, Model Town, Shalimar Bagh, Karol Bagh & Civil Lines',
      'East Delhi: Laxmi Nagar, Preet Vihar, Mayur Vihar (Phases 1–3), Patparganj & Shahdara',
    ],
    schedulingNote:
      'Free doorstep pickup applies across all confirmed Delhi residential zones. Exact pickup slot timing is scheduled after confirming your bike details and pincode.',
    whatsappMessage:
      'Hello SCRAP ROOT, I am looking for a bike scrap dealer in Delhi and want to check doorstep pickup & valuation.',
    localFaqs: [
      {
        q: 'Why choose SCRAP ROOT over an unverified local bike scrap dealer in Delhi?',
        a: 'Unverified roadside scrap buyers frequently resell old bike engines, frames, and tyres without cancelling the RC, leaving the registered owner exposed to police and traffic liability. SCRAP ROOT operates from E-114, Mayapuri with written handover records and a 100% No-Misuse Commitment.',
      },
      {
        q: 'Do you pick up non-running 15-year-old bikes from residential lanes in Delhi?',
        a: 'Yes. Whether your old Splendor, Passion, Shine, or Pulsar has flat tyres or a seized engine, our Delhi pickup crew loads it directly from your residence at zero pickup charge.',
      },
    ],
    relatedGuideSlugs: [
      '15-year-and-20-year-vehicle-rules-explained',
      'how-two-wheeler-rc-cancellation-works',
      'two-wheeler-scrapping-document-checklist',
    ],
  },
  'scooty-scrap-dealer-delhi': {
    pageId: 'scooty-scrap-dealer-delhi',
    cityName: 'Delhi (Scooty & Scooter Desk)',
    targetKeyword: 'Scooty scrap dealer Delhi',
    kicker: 'SPECIALIST SCOOTY & GEARLESS SCOOTER DESK · DELHI',
    headline: 'SCOOTY & SCOOTER SCRAP DEALER IN DELHI — DOORSTEP PICKUP.',
    subheadline:
      'Scrap Your Old Honda Activa, Dio, TVS Jupiter, Scooty Pep+ & Access 125 Across Delhi.',
    overview:
      'Looking for a trustworthy scooty scrap dealer in Delhi to clear an old, non-running gearless scooter from your home or apartment stilt parking? SCRAP ROOT specialises in doorstep scooty retirement across Delhi—handling flat tyres, jammed centre stands, and locked handles with instant payment at pickup and zero part or tyre resale.',
    hinglishTip:
      'Aasaan Samajh (Delhi Scooty Owners): Purani Honda Activa, TVS Jupiter ya Scooty Pep+ ko local kabaadi ko dene par woh bina RC transfer ke local market delivery mein chala dete hain. SCRAP ROOT aapki scooty ko 100% dismantle karta hai—tyre tak resell nahi hota.',
    localHighlights: [
      'Dedicated handling for metal-body and fibre-body gearless scooters across Delhi',
      'Easy loading for stationary scooties with jammed rear wheels, flat tyres, or dead batteries',
      'Payment at pickup and signed Vehicle Handover Acknowledgement at your doorstep',
      '100% protection against unauthorised local delivery reuse of your old scooty',
    ],
    coveredAreas: [
      'West & South-West Delhi: Mayapuri, Janakpuri, Vikaspuri, Dwarka Sectors 1–29, Uttam Nagar & Najafgarh',
      'South Delhi Colonies: Lajpat Nagar, Greater Kailash, Defence Colony, Saket, Vasant Kunj & Green Park',
      'North & North-West Delhi: Rohini Sectors, Pitampura, Saraswati Vihar, Ashok Vihar & Model Town',
      'East & Central Delhi: Mayur Vihar, Patparganj societies, Preet Vihar, Karol Bagh & Patel Nagar',
    ],
    schedulingNote:
      'Free doorstep scooty collection across Delhi is scheduled at your convenience after confirming your scooty model and pincode.',
    whatsappMessage:
      'Hello SCRAP ROOT, I want to scrap my old scooty in Delhi and check free doorstep pickup and valuation.',
    localFaqs: [
      {
        q: 'Which scooty models do you scrap in Delhi?',
        a: 'We scrap all gearless scooters including Honda Activa (all generations), Honda Dio, Aviator, Eterno, TVS Jupiter, Scooty Pep+, Streak, Zest, Suzuki Access 125, Hero Pleasure, Maestro, Duet, and Yamaha Fascino/Ray.',
      },
      {
        q: 'How is old scooty scrap value calculated in Delhi?',
        a: 'Valuation depends on whether the scooty has a full metal body (such as early Activa models) or fibre panels, along with the completeness of the engine, CVT transmission, and wheels.',
      },
    ],
    relatedGuideSlugs: [
      'two-wheeler-scrapping-document-checklist',
      '15-year-and-20-year-vehicle-rules-explained',
      'certificate-of-deposit-cod-explained',
    ],
  },
  'mayapuri-scrapping': {
    pageId: 'mayapuri-scrapping',
    cityName: 'Mayapuri, New Delhi',
    targetKeyword: 'Bike scrapping Mayapuri',
    kicker: 'HEADQUARTERS HUB · E-114, MAYAPURI, NEW DELHI',
    headline: 'ORGANISED BIKE & SCOOTY SCRAPPING IN MAYAPURI (E-114, NEW DELHI).',
    subheadline:
      'Professional Corporate Two-Wheeler Retirement in Mayapuri — Without Unorganised Street Haggling.',
    overview:
      'Mayapuri is known across North India for vehicle dismantling, yet visiting unorganised street agents in Mayapuri often means chaotic price cuts, zero paperwork, and the risk that your bike’s engine or parts will be resold. Operating from our corporate office at E-114, Mayapuri, New Delhi, SCRAP ROOT delivers a transparent, documented, doorstep-first two-wheeler scrapping experience.',
    hinglishTip:
      'Aasaan Samajh (Mayapuri Hub): Mayapuri market mein bina jaankari ke jaane par local agents rate ghata dete hain aur parts old market mein bech dete hain. SCRAP ROOT (E-114, Mayapuri) aapko ghar baithe transparent valuation, free pickup aur 100% No-Misuse guarantee deta hai.',
    localHighlights: [
      'Verifiable physical office at E-114, Mayapuri, New Delhi (Pin: 110064)',
      'No need to bring your old bike or scooty to Mayapuri yourself—we provide free doorstep pickup',
      'Zero second-hand spare part or tyre resale under our 100% No-Misuse Commitment',
      'Written Vehicle Handover Acknowledgement and dismantling video proof on request',
    ],
    coveredAreas: [
      'Mayapuri Industrial Area Phase I & Phase II (Main Hub: E-114, Mayapuri)',
      'Naraina Vihar, Naraina Industrial Area, Inderpuri & Delhi Cantt',
      'Rajouri Garden, Tagore Garden, Subhash Nagar, Hari Nagar & Tilak Nagar',
      'Kirti Nagar, Moti Nagar, Ramesh Nagar, Bali Nagar & Mansarovar Garden',
      'Janakpuri (Blocks A, B, C, D) & Lajwanti Garden',
    ],
    schedulingNote:
      'Priority same-day or next-day pickup slots are available around Mayapuri and West Delhi localities.',
    whatsappMessage:
      'Hello SCRAP ROOT (E-114 Mayapuri), I want to enquire about bike/scooty scrapping and doorstep pickup.',
    localFaqs: [
      {
        q: 'Do I have to bring my old bike to E-114, Mayapuri, or do you pick it up from my home?',
        a: 'You do not need to bring your two-wheeler to Mayapuri. We arrange free doorstep pickup directly from your home or society across Delhi NCR, while our E-114, Mayapuri office serves as our verifiable operational headquarters.',
      },
      {
        q: 'Does SCRAP ROOT sell second-hand bike parts in the Mayapuri market?',
        a: 'Never. Unlike traditional Mayapuri spare-part traders, SCRAP ROOT operates under a strict 100% No-Misuse Commitment: we do not resell vehicle parts—not even tyres.',
      },
    ],
    relatedGuideSlugs: [
      'certificate-of-vehicle-scrapping-cvs-explained',
      'certificate-of-deposit-cod-explained',
      'two-wheeler-scrapping-document-checklist',
    ],
  },
  'dwarka-scrapping': {
    pageId: 'dwarka-scrapping',
    cityName: 'Dwarka, New Delhi',
    targetKeyword: 'Bike scrap dealer Dwarka',
    kicker: 'SOUTH-WEST DELHI · DWARKA SECTORS 1 TO 29',
    headline: 'BIKE & SCOOTY SCRAP DEALER IN DWARKA, NEW DELHI (SECTORS 1–29).',
    subheadline:
      'CGHS Apartment & Society-Friendly Two-Wheeler Pickup Across Dwarka, Palam & Dabri.',
    overview:
      'Thousands of families in Dwarka’s CGHS apartment societies and DDA pockets have an old bike or scooty standing unused in stilt parking. SCRAP ROOT is the preferred bike and scooty scrap dealer for Dwarka residents—offering society-gate compliant pickup, instant UPI/bank payment at handover, and formal documentation.',
    hinglishTip:
      'Aasaan Samajh (Dwarka Societies): Dwarka Sector 1 se 29 ki CGHS societies mein khadi purani bike ya scooty ko RWA parking se hatane ke liye SCRAP ROOT sabse convenient option hai. Humari team society gate entry rules follow karke stilt parking se non-running vehicle load karti hai.',
    localHighlights: [
      'Fast dispatch to Dwarka Sectors 1–29 from our nearby West Delhi hub at E-114, Mayapuri',
      'Experienced with CGHS apartment society gate passes and basement/stilt loading',
      'Immediate payment at pickup and written Vehicle Handover Acknowledgement',
      '100% No-Misuse Commitment: zero resale of parts or tyres',
    ],
    coveredAreas: [
      'Dwarka Sectors 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 & 12 CGHS Societies',
      'Dwarka Sectors 13, 14, 16, 17, 18, 19, 21, 22 & 23 Residential Pockets',
      'Dwarka Sector 24–29, Yashobhoomi Corridor & Bharthal',
      'Dwarka Mor, Mohan Garden, Vipin Garden & Kakrola',
      'Palam Colony, Raj Nagar I & II, Sadh Nagar, Dabri & Mahavir Enclave',
    ],
    schedulingNote:
      'Regular daily pickup routes operate across Dwarka Sectors 1 to 29 and Palam-Dabri extensions.',
    whatsappMessage:
      'Hello SCRAP ROOT, I live in Dwarka and want to get a bike/scooty scrap estimate and book society pickup.',
    localFaqs: [
      {
        q: 'Can your team collect a non-running scooty or bike from CGHS society stilt parking in Dwarka?',
        a: 'Yes. Our pickup crew regularly serves CGHS apartments across Dwarka Sectors 1 to 29 and is equipped to load bikes and scooties with flat tyres or locked wheels without disturbing society traffic.',
      },
      {
        q: 'Is there any pickup charge for Dwarka or Palam?',
        a: 'No. Doorstep pickup across all Dwarka sectors, Palam, and Dabri is 100% free.',
      },
    ],
    relatedGuideSlugs: [
      '15-year-and-20-year-vehicle-rules-explained',
      'two-wheeler-scrapping-document-checklist',
      'how-two-wheeler-rc-cancellation-works',
    ],
  },
  'najafgarh-scrapping': {
    pageId: 'najafgarh-scrapping',
    cityName: 'Najafgarh, New Delhi',
    targetKeyword: 'Bike scrap dealer Najafgarh',
    kicker: 'SOUTH-WEST DELHI · NAJAFGARH & ADJOINING COLONIES',
    headline: 'BIKE & SCOOTY SCRAP DEALER IN NAJAFGARH, SOUTH-WEST DELHI.',
    subheadline:
      'Doorstep Old Bike, Scooty & Motorcycle Scrapping Across Najafgarh, Dichaon Kalan & Chhawla.',
    overview:
      'Retiring an old commuter bike, Royal Enfield motorcycle, or gearless scooty in Najafgarh should never mean handing your vehicle to an unrecorded local broker who might resell it in outer rural belts. SCRAP ROOT provides Najafgarh homeowners with transparent doorstep pickup, payment at pickup, and permanent dismantling under our 100% No-Misuse Commitment.',
    hinglishTip:
      'Aasaan Samajh (Najafgarh Area): Najafgarh aur aas-paas ke areas mein purani bike local broker ko dene par aksar woh bina RC cancel kiye aage chala dete hain. SCRAP ROOT aapko pakka Vehicle Handover record, spot payment aur 100% dismantling guarantee deta hai.',
    localHighlights: [
      'Scheduled doorstep pickup across Najafgarh main town and surrounding residential colonies',
      'Protects DL9S / DL4S registered owners from illegal outer-belt resale of old bikes',
      'Fair kerb-weight valuation for commuter bikes, scooties, and heavy motorcycles',
      'Written handover acknowledgement and video dismantling proof on request',
    ],
    coveredAreas: [
      'Najafgarh Main Market, Thana Road, Roshanpura & Dharampura',
      'Tura Mandi, Prem Nagar, Gopal Nagar, Surakhpur Road & New Roshanpura',
      'Dichaon Kalan, Dichaon Enclave, Baba Haridas Nagar & Mitraon',
      'Chhawla, Goyla Dairy, Qutub Vihar & Tajpur Khurd',
      'Nangli Sakrawati, Arjun Park,Baprola & Ranhola Extensions',
    ],
    schedulingNote:
      'Doorstep collection across Najafgarh and South-West Delhi colonies is scheduled upon confirming your pincode (110043 / 110071) and vehicle details.',
    whatsappMessage:
      'Hello SCRAP ROOT, I am looking for a bike/scooty scrap dealer in Najafgarh and want to check pickup availability.',
    localFaqs: [
      {
        q: 'Why is documented bike scrapping important for Najafgarh residents?',
        a: 'Old bikes sold informally in outer South-West Delhi are frequently ridden in neighbouring rural zones without RC transfer. Scrapping with SCRAP ROOT guarantees permanent frame destruction and zero part or tyre resale.',
      },
      {
        q: 'Do you cover Chhawla, Goyla Dairy, and Dichaon Kalan near Najafgarh?',
        a: 'Yes, we provide scheduled doorstep pickup across Najafgarh (110043), Chhawla (110071), Goyla Dairy, Dichaon Kalan, and adjoining colonies.',
      },
    ],
    relatedGuideSlugs: [
      'how-two-wheeler-rc-cancellation-works',
      'two-wheeler-scrapping-document-checklist',
      'scrapping-a-financed-bike-or-scooty',
    ],
  },
  'noida-scrapping': {
    pageId: 'noida-scrapping',
    cityName: 'Noida',
    targetKeyword: 'Bike scrapping Noida',
    kicker: 'GAUTAM BUDDHA NAGAR (UP16) · NCR COVERAGE ZONE',
    headline: 'BIKE, SCOOTY & MOTORCYCLE SCRAPPING IN NOIDA.',
    subheadline: 'Scheduled Doorstep Pickup Across Noida Sectors 1–168 & Expressway Societies.',
    overview:
      'Retire old bikes, gearless scooters, and motorcycles across Noida with transparent valuation, payment at handover, and clear documentation support for both UP16-registered and DL-registered two-wheelers.',
    hinglishTip:
      'Aasaan Samajh (Noida UP16 & DL Owners): Noida ke sectors aur high-rise societies se purani bike ya scooty scrap karne ke liye SCRAP ROOT free doorstep pickup aur spot par UPI/bank payment deta hai.',
    localHighlights: [
      'Society-friendly pickup across high-rise residential sectors and independent kothis',
      'Supports both UP16-registered and Delhi NCR-registered bikes and scooties',
      'Transparent valuation agreed before scheduling collection',
      '100% No-Misuse Commitment: even tyres are not sold',
    ],
    coveredAreas: [
      'Noida Sectors 11, 12, 15, 18, 19, 22, 27, 34, 41, 50, 51 & 62',
      'Central Noida High-Rise Sectors (71, 74, 75, 76, 77, 78 & 119–122)',
      'Noida Expressway Sectors (93, 100, 104, 128, 137, 143 & 150)',
      'Sector 63, 64, 65 & Phase-2 Sectors',
    ],
    schedulingNote:
      'Doorstep pickup in Noida is scheduled according to confirmed route availability and sector details.',
    whatsappMessage:
      'Hello SCRAP ROOT, I want to check doorstep pickup availability and get a bike/scooty scrap estimate in Noida.',
    localFaqs: [
      {
        q: 'Can I scrap a Delhi-registered (DL) bike if I now live in a Noida apartment?',
        a: 'Yes! Many Noida residents own DL-registered or UP16-registered two-wheelers. We collect from your Noida sector doorstep regardless of which NCR RTO issued the RC.',
      },
      {
        q: 'Do you cover Central Noida (Sectors 74–78) and Noida Expressway (Sector 137)?',
        a: 'Yes, we regularly coordinate doorstep two-wheeler pickups across all Noida residential sectors.',
      },
    ],
    relatedGuideSlugs: [
      'road-tax-concession-delhi-haryana-uttar-pradesh',
      'certificate-of-deposit-cod-explained',
      'two-wheeler-scrapping-document-checklist',
    ],
  },
  'greater-noida-scrapping': {
    pageId: 'greater-noida-scrapping',
    cityName: 'Greater Noida',
    targetKeyword: 'Bike scrapping Greater Noida',
    kicker: 'GREATER NOIDA & NOIDA EXTENSION · NCR COVERAGE ZONE',
    headline: 'BIKE, SCOOTY & MOTORCYCLE SCRAPPING IN GREATER NOIDA.',
    subheadline: 'Doorstep Pickup Across Greater Noida West, Pari Chowk & Knowledge Park.',
    overview:
      'SCRAP ROOT coordinates scheduled doorstep two-wheeler pickup across Greater Noida and Greater Noida West (Noida Extension)—helping apartment residents retire old bikes and scooties transparently.',
    hinglishTip:
      'Aasaan Samajh (Greater Noida & Gaur City): Greater Noida West aur Pari Chowk societies se purani bike ya scooty hatane ke liye scheduled doorstep pickup book karein.',
    localHighlights: [
      'Scheduled pickup slots for high-rise societies in Greater Noida West (Noida Extension)',
      'Free doorstep pickup in confirmed service sectors',
      'Payment at pickup after on-site verification and final agreement',
      '100% No-Misuse Commitment: no parts or tyres resold',
    ],
    coveredAreas: [
      'Greater Noida West (Gaur City, Sector 1, 2, 3, 4, 16B, 16C & Techzone 4)',
      'Pari Chowk, Knowledge Park I, II, III & IV',
      'Alpha I & II, Beta I & II, Gamma I & II, Delta I, II & III',
      'Omega, Zeta, Eta, Omicron & Surajpur Sectors',
    ],
    schedulingNote:
      'Pickup availability in Greater Noida is confirmed based on your exact sector and route slot.',
    whatsappMessage:
      'Hello SCRAP ROOT, I want to check pickup availability and get a two-wheeler scrap estimate in Greater Noida.',
    localFaqs: [
      {
        q: 'Do you pick up old bikes and scooties from Gaur City and Greater Noida West?',
        a: 'Yes, our scheduled Noida/Greater Noida route covers Gaur City, Techzone 4, and surrounding Greater Noida sectors.',
      },
    ],
    relatedGuideSlugs: [
      'road-tax-concession-delhi-haryana-uttar-pradesh',
      'two-wheeler-scrapping-document-checklist',
    ],
  },
  'gurugram-scrapping': {
    pageId: 'gurugram-scrapping',
    cityName: 'Gurugram',
    targetKeyword: 'Bike scrapping Gurugram',
    kicker: 'HARYANA NCR (HR26) · RESIDENTIAL & CORPORATE SECTORS',
    headline: 'PROFESSIONAL BIKE & SCOOTY SCRAPPING IN GURUGRAM.',
    subheadline: 'Retire Old Bikes, Scooties & Motorcycles Across DLF, Sohna Road & New Gurugram.',
    overview:
      'SCRAP ROOT brings a modern, corporate two-wheeler retirement experience to Gurugram residents—combining gated-society doorstep pickup, immediate payment at handover, and zero part or tyre resale.',
    hinglishTip:
      'Aasaan Samajh (Gurugram HR26 & DL Owners): Gurugram ke DLF phases, Sohna Road aur New Gurugram condominiums ke basement parking se purani bike ya scooty safely pickup ki jati hai.',
    localHighlights: [
      'Smooth coordination for gated condominiums and society stilt/basement parking',
      'Accepts HR26-registered and Delhi NCR-registered bikes and scooters',
      'Payment completed at pickup after mutual agreement',
      'Formal handover documentation and 100% No-Misuse Commitment',
    ],
    coveredAreas: [
      'DLF Phase 1, Phase 2, Phase 3, Phase 4 & Phase 5',
      'Sushant Lok, Golf Course Road, Golf Course Extension & MG Road',
      'Sohna Road, South City 1 & 2, Nirvana Country & Sectors 46–57',
      'Palam Vihar, Udyog Vihar, Sectors 14, 15, 21, 22 & 23',
      'New Gurugram Sectors (Sectors 65–95 along Dwarka Expressway & NH-48)',
    ],
    schedulingNote:
      'Pickup slots in Gurugram are scheduled upon verification of your two-wheeler details and sector location.',
    whatsappMessage:
      'Hello SCRAP ROOT, I want to enquire about bike/scooty scrapping and pickup availability in Gurugram.',
    localFaqs: [
      {
        q: 'Do you scrap HR26-registered bikes and scooties in Gurugram?',
        a: 'Yes. We accept both Haryana (HR26) and Delhi NCR registered bikes, scooties, and motorcycles across Gurugram sectors.',
      },
      {
        q: 'Can your pickup vehicle enter gated societies on Golf Course Road or Dwarka Expressway?',
        a: 'Yes. We share vehicle and executive details in advance so you can easily approve entry on MyGate or NoBrokerHood.',
      },
    ],
    relatedGuideSlugs: [
      'road-tax-concession-delhi-haryana-uttar-pradesh',
      '15-year-and-20-year-vehicle-rules-explained',
      'two-wheeler-scrapping-document-checklist',
    ],
  },
  'ghaziabad-scrapping': {
    pageId: 'ghaziabad-scrapping',
    cityName: 'Ghaziabad',
    targetKeyword: 'Bike scrapping Ghaziabad',
    kicker: 'UP NCR (UP14) · TRANS-HINDON & CITY LOCALITIES',
    headline: 'BIKE, SCOOTY & MOTORCYCLE SCRAPPING IN GHAZIABAD.',
    subheadline: 'Doorstep Collection Across Indirapuram, Vaishali, Vasundhara & Raj Nagar.',
    overview:
      'Avoid informal cash handovers that leave your UP14 or DL two-wheeler registration at risk. SCRAP ROOT provides Ghaziabad bike and scooty owners with documented handover, payment at pickup, and our 100% No-Misuse Commitment.',
    hinglishTip:
      'Aasaan Samajh (Ghaziabad UP14 Owners): Indirapuram, Vaishali, Vasundhara aur Raj Nagar se purani bike ya scooty scrap karne par aapko doorstep payment aur written No-Misuse record milta hai.',
    localHighlights: [
      'Convenient doorstep collection across Trans-Hindon and central Ghaziabad sectors',
      'Clear valuation based on model, condition, documents, and location',
      'No spare parts or tyres resold for road reuse',
      'Video proof of dismantling available on request',
    ],
    coveredAreas: [
      'Indirapuram (Ahinsa Khand, Vaibhav Khand, Nyay Khand, Niti Khand & Shakti Khand)',
      'Vaishali (Sectors 1–9) & Kaushambi',
      'Vasundhara (Sectors 1–19) & Mohan Nagar',
      'Raj Nagar, Raj Nagar Extension, Kavi Nagar & Shastri Nagar',
      'Crossings Republik & Vijay Nagar',
    ],
    schedulingNote:
      'Doorstep pickup in Ghaziabad depends on confirmed coverage and route scheduling.',
    whatsappMessage:
      'Hello SCRAP ROOT, I want to check bike/scooty scrapping pickup availability in Ghaziabad.',
    localFaqs: [
      {
        q: 'Do you provide doorstep bike pickup in Indirapuram, Vaishali, and Raj Nagar Extension?',
        a: 'Yes. All major residential khands in Indirapuram, Vaishali Sectors 1–9, Vasundhara, Kaushambi, and Raj Nagar Extension are covered on our Ghaziabad pickup routes.',
      },
      {
        q: 'What documents are needed for scrapping a UP14 bike in Ghaziabad?',
        a: 'Keep the original Registration Certificate (RC) and registered owner photo ID ready at pickup. If there was a loan on the RC, keep the Bank NOC ready.',
      },
    ],
    relatedGuideSlugs: [
      'road-tax-concession-delhi-haryana-uttar-pradesh',
      'scrapping-a-financed-bike-or-scooty',
      'two-wheeler-scrapping-document-checklist',
    ],
  },
  'faridabad-scrapping': {
    pageId: 'faridabad-scrapping',
    cityName: 'Faridabad',
    targetKeyword: 'Bike scrapping Faridabad',
    kicker: 'SOUTH NCR (HR51) · RESIDENTIAL SECTORS',
    headline: 'RESPONSIBLE TWO-WHEELER SCRAPPING IN FARIDABAD.',
    subheadline: 'Serving NIT Faridabad, Sectors 14–21, Neharpar & Ballabhgarh.',
    overview:
      'Retire your old bike, scooty, scooter, or motorcycle in Faridabad with free doorstep pickup in confirmed zones, payment at handover, and complete transparency.',
    hinglishTip:
      'Aasaan Samajh (Faridabad HR51 Owners): NIT Faridabad, Sector 14-21 aur Greater Faridabad (Neharpar) mein purani bike ya scooty ke liye free doorstep pickup aur spot payment uplabdh hai.',
    localHighlights: [
      'Doorstep collection for both running and non-running bikes and scooters',
      'Instant payment at pickup after physical inspection and final agreement',
      'Written handover documentation and 100% No-Misuse Commitment',
      'Backed by our main Delhi NCR hub at E-114, Mayapuri, Delhi',
    ],
    coveredAreas: [
      'NIT Faridabad (NH-1 to NH-5) & Old Faridabad',
      'Sectors 14, 15, 16, 17, 19, 21A–21D & Surajkund Road',
      'Sectors 28, 29, 30, 31, 37 & Badarpur Border',
      'Greater Faridabad (Neharpar Sectors 75–89)',
      'Ballabhgarh & Surrounding Sectors',
    ],
    schedulingNote:
      'Pickup scheduling in Faridabad is confirmed after reviewing your locality PIN code and two-wheeler details.',
    whatsappMessage:
      'Hello SCRAP ROOT, I want to enquire about two-wheeler scrapping pickup in Faridabad.',
    localFaqs: [
      {
        q: 'Do you pick up old bikes and scooties across Greater Faridabad (Neharpar) and NIT?',
        a: 'Yes, we schedule doorstep two-wheeler pickup across NIT Faridabad, Sectors 14–37, and Neharpar society sectors.',
      },
    ],
    relatedGuideSlugs: [
      'road-tax-concession-delhi-haryana-uttar-pradesh',
      'two-wheeler-scrapping-document-checklist',
    ],
  },
  'scooty-scrapping-noida': {
    pageId: 'scooty-scrapping-noida',
    cityName: 'Noida (Scooty & Scooter Desk)',
    targetKeyword: 'Scooty scrapping in Noida',
    kicker: 'NOIDA SECTORS 1–168 · HIGH-RISE SOCIETY SCOOTY DESK',
    headline: 'DOORSTEP SCOOTY & GEARLESS SCOOTER SCRAPPING IN NOIDA.',
    subheadline:
      'Scrap Your Old Honda Activa, Dio, TVS Jupiter, Scooty Pep+ & Access 125 Across All Noida Sectors.',
    overview:
      'Have an old gearless scooty standing unused in your Noida apartment basement or sector house? SCRAP ROOT provides Noida residents with MyGate-compliant society pickup, instant payment at handover, and permanent dismantling under our 100% No-Misuse Commitment.',
    hinglishTip:
      'Aasaan Samajh (Noida Scooty Owners): Noida ke high-rise towers aur sectors mein khadi purani Activa, Jupiter ya Scooty Pep+ ko SCRAP ROOT ki team bina kisi towing charge ke pickup karti hai aur spot par payment deti hai.',
    localHighlights: [
      'Free doorstep scooty collection across Noida Sectors 1 to 168 & Expressway societies',
      'Accepts both UP16-registered and Delhi (DL) registered gearless scooters',
      'Smooth loading for flat-tyre, dead-battery, or jammed-wheel scooties from basement parking',
      '100% No-Misuse Commitment: we do not resell scooty parts or tyres',
    ],
    coveredAreas: [
      'Residential Noida Sectors 11, 12, 15, 19, 22, 27, 34, 41, 50, 51, 52 & 62',
      'Central Noida High-Rise Societies (Sectors 74, 75, 76, 77, 78, 79 & 119–122)',
      'Noida-Greater Noida Expressway Sectors (93A, 93B, 100, 104, 128, 137, 143 & 150)',
      'Noida Extension / Greater Noida West Adjoining Sectors',
    ],
    schedulingNote:
      'Free doorstep scooty pickup across Noida is scheduled after confirming your scooty model and sector.',
    whatsappMessage:
      'Hello SCRAP ROOT, I want to scrap my old scooty in Noida and check free society pickup and valuation.',
    localFaqs: [
      {
        q: 'Can you pick up a non-running Honda Activa from basement parking in Sector 75 or Sector 137 Noida?',
        a: 'Yes. Our Noida pickup vehicle enters high-rise society basements with prior gate approval and loads non-running scooties safely.',
      },
      {
        q: 'Do you scrap Delhi-registered (DL) scooties currently parked in Noida?',
        a: 'Yes, we collect both UP16 and DL-registered scooties from any Noida sector doorstep.',
      },
    ],
    relatedGuideSlugs: [
      'road-tax-concession-delhi-haryana-uttar-pradesh',
      'two-wheeler-scrapping-document-checklist',
      '15-year-and-20-year-vehicle-rules-explained',
    ],
  },
  'scooty-scrapping-ghaziabad': {
    pageId: 'scooty-scrapping-ghaziabad',
    cityName: 'Ghaziabad (Scooty & Scooter Desk)',
    targetKeyword: 'Scooty scrapping in Ghaziabad',
    kicker: 'UP14 GHAZIABAD · TRANS-HINDON & CITY SCOOTY DESK',
    headline: 'SCOOTY & GEARLESS SCOOTER SCRAPPING IN GHAZIABAD.',
    subheadline:
      'Free Doorstep Scooty Pickup Across Indirapuram, Vaishali, Vasundhara, Kaushambi & Raj Nagar.',
    overview:
      'Retiring an old Honda Activa, TVS Jupiter, Scooty Pep+, or Hero Pleasure in Ghaziabad? SCRAP ROOT ensures your old UP14 or DL scooty is collected from your doorstep, paid for on the spot, and permanently dismantled so it is never misused in local traffic.',
    hinglishTip:
      'Aasaan Samajh (Ghaziabad Scooty Owners): Indirapuram, Vaishali, Vasundhara aur Raj Nagar se purani scooty scrap karne par SCRAP ROOT free pickup, spot UPI payment aur 100% No-Misuse handover slip deta hai.',
    localHighlights: [
      'Dedicated scooty pickup routes covering Indirapuram, Vaishali, Vasundhara & Raj Nagar Extension',
      'Fair valuation for metal-body (Activa/Jupiter) and fibre-body gearless scooters',
      'Zero deductions for flat tyres or non-starting engines',
      'Written Vehicle Handover Acknowledgement and 100% No-Misuse Commitment',
    ],
    coveredAreas: [
      'Indirapuram (Ahinsa Khand, Vaibhav Khand, Nyay Khand, Niti Khand & Shakti Khand)',
      'Vaishali Sectors 1–9, Kaushambi & Ramprastha',
      'Vasundhara Sectors 1–19, Siddharth Vihar & Pratap Vihar',
      'Raj Nagar, Raj Nagar Extension, Kavi Nagar, Shastri Nagar & Crossings Republik',
    ],
    schedulingNote:
      'Doorstep scooty pickup in Ghaziabad is scheduled upon confirming your locality and scooty details.',
    whatsappMessage:
      'Hello SCRAP ROOT, I want to scrap my old scooty in Ghaziabad and check doorstep pickup availability.',
    localFaqs: [
      {
        q: 'Is doorstep scooty pickup free in Indirapuram, Vaishali, and Raj Nagar Extension?',
        a: 'Yes. Confirmed Ghaziabad residential sectors enjoy free doorstep scooty collection.',
      },
      {
        q: 'Will my old scooty parts or tyres be sold in Ghaziabad scrap markets?',
        a: 'Never. Under our 100% No-Misuse Commitment, we do not resell vehicle parts — not even tyres.',
      },
    ],
    relatedGuideSlugs: [
      'road-tax-concession-delhi-haryana-uttar-pradesh',
      'two-wheeler-scrapping-document-checklist',
      'how-two-wheeler-rc-cancellation-works',
    ],
  },
  'scooty-scrapping-gurugram': {
    pageId: 'scooty-scrapping-gurugram',
    cityName: 'Gurugram (Scooty & Scooter Desk)',
    targetKeyword: 'Scooty scrapping in Gurugram',
    kicker: 'HR26 GURUGRAM · CONDOMINIUM & SECTOR SCOOTY DESK',
    headline: 'SCOOTY & GEARLESS SCOOTER SCRAPPING IN GURUGRAM.',
    subheadline:
      'Doorstep Scooty Collection Across DLF Phases 1–5, Sushant Lok, Sohna Road & New Gurugram.',
    overview:
      'Clear your unused 15-year-old or non-running Honda Activa, Dio, TVS Jupiter, or Suzuki Access 125 from your Gurugram condominium or sector home. SCRAP ROOT provides gated-society pickup, instant payment at handover, and 100% No-Misuse documentation.',
    hinglishTip:
      'Aasaan Samajh (Gurugram Scooty Owners): Gurugram ke DLF phases, Sushant Lok, Sohna Road aur Palam Vihar se purani scooty hatane ke liye SCRAP ROOT free doorstep pickup aur spot payment deta hai.',
    localHighlights: [
      'Seamless MyGate / NoBrokerHood gate-pass coordination for Gurugram gated societies',
      'Covers both HR26-registered and Delhi NCR-registered gearless scooters',
      'On-spot UPI/bank payment before the scooty is loaded onto our recovery vehicle',
      '100% No-Misuse Commitment: zero resale of engines, panels, or tyres',
    ],
    coveredAreas: [
      'DLF Phase 1, Phase 2, Phase 3, Phase 4, Phase 5 & Golf Course Road',
      'Sushant Lok I, II, III, South City I & II, Nirvana Country & Golf Course Extension',
      'Sohna Road Corridors (Sectors 47, 48, 49, 50, 56, 57, 65–69)',
      'Old Gurugram Sectors 4, 7, 9, 10, 14, 15, 21, 22, 23 & Palam Vihar',
      'New Gurugram Sectors 70–95 & Dwarka Expressway Societies',
    ],
    schedulingNote:
      'Gurugram scooty pickup slots are confirmed after reviewing your sector and scooty details.',
    whatsappMessage:
      'Hello SCRAP ROOT, I want to scrap my old scooty in Gurugram and book society doorstep pickup.',
    localFaqs: [
      {
        q: 'Can you collect a long-parked scooty from a condominium basement in Gurugram?',
        a: 'Yes. Our crew regularly collects non-running scooties from gated condominium basements across DLF, Sohna Road, and New Gurugram.',
      },
      {
        q: 'What documents are required at pickup in Gurugram?',
        a: 'Original Registration Certificate (RC) of the scooty, registered owner photo ID, and signed doorstep handover declaration.',
      },
    ],
    relatedGuideSlugs: [
      'road-tax-concession-delhi-haryana-uttar-pradesh',
      '15-year-and-20-year-vehicle-rules-explained',
      'two-wheeler-scrapping-document-checklist',
    ],
  },
  'uttam-nagar-scrapping': {
    pageId: 'uttam-nagar-scrapping',
    cityName: 'Uttam Nagar, West Delhi',
    targetKeyword: 'Bike scrapping Uttam Nagar',
    kicker: 'WEST DELHI LOCAL HUB · UTTAM NAGAR, VIKASPURI & MOHAN GARDEN',
    headline: 'BIKE & SCOOTY SCRAPPING IN UTTAM NAGAR, WEST DELHI.',
    subheadline:
      'Fast Doorstep Two-Wheeler Pickup Across Uttam Nagar East/West, Bindapur, Mohan Garden & Nawada.',
    overview:
      'Located just 20 minutes from our E-114, Mayapuri headquarters, Uttam Nagar and its surrounding residential colonies (Bindapur, Mohan Garden, Vipin Garden, Matiala, and Vikaspuri) receive priority doorstep bike and scooty pickup—even from narrow builder-floor lanes and stilt parking.',
    hinglishTip:
      'Aasaan Samajh (Uttam Nagar & Mohan Garden): Uttam Nagar ke builder floors aur galiyon ki stilt parking mein khadi 15 saal purani bike ya scooty ko SCRAP ROOT (E-114 Mayapuri) ki team free pickup karti hai aur spot par payment deti hai.',
    localHighlights: [
      'Rapid dispatch from our nearby West Delhi headquarters at E-114, Mayapuri',
      'Experienced with narrow builder-floor lanes and ground-floor stilt parking in Uttam Nagar',
      'Instant UPI or bank payment at pickup before vehicle loading',
      '100% No-Misuse Commitment: we do not resell vehicle parts — not even tyres',
    ],
    coveredAreas: [
      'Uttam Nagar East & Uttam Nagar West Metro Corridors (Pin: 110059)',
      'Bindapur DDA Flats, Bindapur Extension, Matiala & Chanakya Place',
      'Mohan Garden, Vipin Garden, Bhagwati Garden, Sainik Nagar & Nawada',
      'Om Vihar, Hastsal, Vikas Nagar, Shiv Vihar & Ranhola Road',
      'Vikaspuri (All Blocks A to M), Janakpuri West & Pankha Road Colonies',
    ],
    schedulingNote:
      'Priority same-day or next-day pickup slots are available across Uttam Nagar (110059) and adjoining West Delhi colonies.',
    whatsappMessage:
      'Hello SCRAP ROOT, I live in Uttam Nagar and want to get a bike/scooty scrap estimate and book free pickup.',
    localFaqs: [
      {
        q: 'Can your pickup team collect a non-running bike from narrow lanes in Mohan Garden or Bindapur?',
        a: 'Yes. Our West Delhi crew knows Uttam Nagar, Bindapur, and Mohan Garden lanes well and coordinates smooth loading from builder-floor stilt parking.',
      },
      {
        q: 'Is there any pickup fee for Uttam Nagar or Nawada?',
        a: 'No. Doorstep pickup across Uttam Nagar (110059) and all West Delhi colonies is 100% free.',
      },
    ],
    relatedGuideSlugs: [
      '15-year-and-20-year-vehicle-rules-explained',
      'two-wheeler-scrapping-document-checklist',
      'how-two-wheeler-rc-cancellation-works',
    ],
  },
  'indirapuram-scrapping': {
    pageId: 'indirapuram-scrapping',
    cityName: 'Indirapuram, Ghaziabad',
    targetKeyword: 'Bike scrapping Indirapuram',
    kicker: 'TRANS-HINDON GHAZIABAD · INDIRAPURAM KHANDS & SOCIETIES',
    headline: 'DOORSTEP BIKE & SCOOTY SCRAPPING IN INDIRAPURAM, GHAZIABAD.',
    subheadline:
      'Society-Friendly Two-Wheeler Pickup Across Ahinsa Khand, Vaibhav Khand, Nyay Khand, Niti Khand & Shakti Khand.',
    overview:
      'Indirapuram’s gated apartment societies and builder-floor khands are home to thousands of ageing UP14 and DL-registered bikes and scooties. SCRAP ROOT provides Indirapuram residents with scheduled society pickup, transparent kerb-weight valuation, instant payment at handover, and a strict 100% No-Misuse Commitment.',
    hinglishTip:
      'Aasaan Samajh (Indirapuram Khands): Ahinsa Khand, Vaibhav Khand, Niti Khand aur Shakti Khand ki societies se purani bike ya scooty scrap karne ke liye SCRAP ROOT free doorstep pickup aur likhit No-Misuse handover record deta hai.',
    localHighlights: [
      'Dedicated pickup coverage across all 7 khands of Indirapuram (Pin: 201014)',
      'Accepts UP14 (Ghaziabad), UP16 (Noida), and DL (Delhi) registered bikes and scooties',
      'Smooth society gate entry and basement loading for stationary two-wheelers',
      '100% No-Misuse Commitment: zero resale of parts or tyres',
    ],
    coveredAreas: [
      'Ahinsa Khand 1 & Ahinsa Khand 2 High-Rise Societies',
      'Vaibhav Khand (Shipra Suncity, Windsor Street, Orange County & ATS Advantage)',
      'Nyay Khand 1, 2 & 3 and Abhay Khand 1, 2 & 3',
      'Niti Khand 1, 2 & 3 and Shakti Khand 1, 2, 3 & 4',
      'Gyan Khand 1, 2, 3 & 4, Kala Pathar Road & Adjoining Vaishali / Vasundhara Sectors',
    ],
    schedulingNote:
      'Daily Trans-Hindon pickup routes serve Indirapuram (201014), Vaishali, and Vasundhara.',
    whatsappMessage:
      'Hello SCRAP ROOT, I live in Indirapuram and want to check bike/scooty scrap valuation and society pickup.',
    localFaqs: [
      {
        q: 'Do you pick up old bikes and scooties from gated societies in Vaibhav Khand and Ahinsa Khand Indirapuram?',
        a: 'Yes. We share our pickup executive details in advance for society gate approval and load directly from your society parking area.',
      },
      {
        q: 'Can I scrap a Delhi-registered bike from my flat in Indirapuram?',
        a: 'Yes. Whether your two-wheeler is registered in Delhi (DL), Ghaziabad (UP14), or Noida (UP16), we pick it up directly from your Indirapuram address.',
      },
    ],
    relatedGuideSlugs: [
      'road-tax-concession-delhi-haryana-uttar-pradesh',
      'two-wheeler-scrapping-document-checklist',
      '15-year-and-20-year-vehicle-rules-explained',
    ],
  },
};

export interface RedesignJournalArticle {
  slug: string;
  title: string;
  category:
    | 'Bike Scrapping'
    | 'Vehicle Documents'
    | 'Scrap Valuation'
    | 'Vehicle Recycling'
    | 'Customer Guides'
    | 'Delhi NCR Updates';
  author: string;
  authorRole: string;
  date: string;
  readingTime: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  heroImage: string;
  toc: { id: string; title: string }[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faqs: { q: string; a: string }[];
  relatedServicePage: PageId;
  relatedArticleSlugs: string[];
}

export const REDESIGN_JOURNAL_CATEGORIES = [
  'All Articles',
  'Bike Scrapping',
  'Vehicle Documents',
  'Scrap Valuation',
  'Vehicle Recycling',
  'Customer Guides',
  'Delhi NCR Updates',
] as const;

export const REDESIGN_ARTICLES: RedesignJournalArticle[] = [
  {
    slug: 'how-to-scrap-an-old-bike-in-delhi',
    title: 'How to Scrap an Old Bike in Delhi',
    category: 'Bike Scrapping',
    author: 'SCRAP ROOT Editorial Desk',
    authorRole: 'Vehicle Retirement Advisory · E-114 Mayapuri',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'How to Scrap an Old Bike in Delhi | SCRAP ROOT',
    seoDescription:
      'Learn how to scrap an old or non-running bike in Delhi safely with free doorstep pickup, transparent valuation, payment at pickup, and handover documentation.',
    excerpt:
      'A practical guide for Delhi two-wheeler owners looking to retire an old or 15+ year bike without dealing with unorganised scrap yards or risking future liability.',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    toc: [
      { id: 'when-to-retire', title: '1. When Is the Right Time to Scrap an Old Bike in Delhi?' },
      { id: 'step-by-step', title: '2. The 4-Step Doorstep Bike Scrapping Process' },
      { id: 'paperwork-checklist', title: '3. Essential Ownership Details & Handover Records' },
      { id: 'preventing-misuse', title: '4. Why Our 100% No-Misuse Commitment Protects You' },
    ],
    sections: [
      {
        id: 'when-to-retire',
        heading: '1. When Is the Right Time to Scrap an Old Bike in Delhi?',
        paragraphs: [
          'In Delhi NCR, two-wheelers that have completed 15 years from their initial registration date reach the end of their permitted road life. In addition, many older motorcycles sit stationary in residential parking due to engine wear, corrosion, or unavailability of spare parts.',
          'Rather than letting an unused bike deteriorate or handing it over to an unverified cash buyer, structured vehicle scrapping ensures permanent, documented retirement.',
        ],
      },
      {
        id: 'step-by-step',
        heading: '2. The 4-Step Doorstep Bike Scrapping Process',
        paragraphs: [
          'With SCRAP ROOT (headquartered at E-114, Mayapuri, Delhi), you do not have to tow a non-running motorcycle to a scrap market yourself. The process follows four transparent steps:',
        ],
        bullets: [
          'Step 01: Share your bike make, model, manufacturing year, condition, RC status, and Delhi locality',
          'Step 02: Review and discuss the valuation offer based on model weight and completeness',
          'Step 03: Confirm a free doorstep pickup slot at your home or apartment society',
          'Step 04: Receive payment at pickup after final agreement, along with handover documentation',
        ],
      },
      {
        id: 'paperwork-checklist',
        heading: '3. Essential Ownership Details & Handover Records',
        paragraphs: [
          'At pickup, our team verifies the Registration Certificate (RC) and owner identity proof against the physical chassis and engine numbers stamped on the motorcycle, issuing a formal written handover record.',
        ],
      },
      {
        id: 'preventing-misuse',
        heading: '4. Why Our 100% No-Misuse Commitment Protects You',
        paragraphs: [
          'When you retire your bike with SCRAP ROOT, no vehicle part is resold or misused—not even tyres are sold. Your motorcycle is permanently dismantled for material recycling.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is doorstep bike pickup really free across Delhi?',
        a: 'Yes. Doorstep pickup is free within our confirmed Delhi NCR service coverage areas once the valuation and schedule are confirmed.',
      },
      {
        q: 'Can I scrap a bike that has flat tyres and has not started in years?',
        a: 'Yes. Our pickup vehicle and crew are equipped to load stationary and non-running two-wheelers safely.',
      },
    ],
    relatedServicePage: 'bike-scrapping',
    relatedArticleSlugs: [
      'documents-required-for-bike-scrapping',
      'what-determines-old-bike-scrap-value',
      'how-to-protect-yourself-during-vehicle-handover',
    ],
  },
  {
    slug: 'documents-required-for-bike-scrapping',
    title: 'Documents Required for Bike Scrapping',
    category: 'Vehicle Documents',
    author: 'SCRAP ROOT Documentation Desk',
    authorRole: 'Compliance & Verification Team',
    date: 'December 2026',
    readingTime: '4 min read',
    seoTitle: 'Documents Required for Bike Scrapping | SCRAP ROOT',
    seoDescription:
      'Complete checklist of documents required for bike and two-wheeler scrapping in Delhi NCR, including RC verification, owner ID, and missing RC procedures.',
    excerpt:
      'Know exactly which ownership documents are reviewed during two-wheeler scrapping, why verification matters, and how cases with misplaced RCs are evaluated.',
    heroImage: '/src/assets/images/sample_scrapping_certificate_1796671674203.jpg',
    toc: [
      { id: 'standard-checklist', title: '1. Standard Document Checklist for Two-Wheeler Scrapping' },
      { id: 'why-verification', title: '2. Why Legitimate Recyclers Always Verify Ownership' },
      { id: 'lost-rc-guidance', title: '3. What If Your Original RC Is Misplaced?' },
    ],
    sections: [
      {
        id: 'standard-checklist',
        heading: '1. Standard Document Checklist for Two-Wheeler Scrapping',
        paragraphs: [
          'Documented verification protects both the registered vehicle owner and the scrapping platform. For a standard bike or scooty handover, keep the following ready:',
        ],
        bullets: [
          'Registration Certificate (RC) of the two-wheeler',
          'Valid government-issued photo ID of the registered owner',
          'Signed vehicle handover and scrapping declaration',
          'Hypothecation clearance / NOC if the bike had an active finance endorsement',
        ],
      },
      {
        id: 'why-verification',
        heading: '2. Why Legitimate Recyclers Always Verify Ownership',
        paragraphs: [
          'Only the rightful registered owner (or an authorised legal representative) can authorise the permanent scrapping of a motor vehicle. Matching the RC to the chassis imprint ensures 100% legitimate retirement.',
        ],
      },
      {
        id: 'lost-rc-guidance',
        heading: '3. What If Your Original RC Is Misplaced?',
        paragraphs: [
          'If an older bike’s paper RC has been lost over the years, acceptance depends on verifiable registration particulars (such as official Parivahan records), owner identity proof, and applicable legal declarations. We never promise acceptance without verifying ownership records first.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I have to upload my Aadhaar card just to get a scrap valuation quote?',
        a: 'No. You only need to share basic vehicle and locality details to receive an initial valuation discussion.',
      },
    ],
    relatedServicePage: 'two-wheeler-scrapping',
    relatedArticleSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'vehicle-scrapping-rules-and-documents-in-india',
      'how-to-protect-yourself-during-vehicle-handover',
    ],
  },
  {
    slug: 'what-determines-old-bike-scrap-value',
    title: 'What Determines Old Bike Scrap Value?',
    category: 'Scrap Valuation',
    author: 'SCRAP ROOT Valuation Desk',
    authorRole: 'Material & Kerb-Weight Specialists',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'What Determines Old Bike Scrap Value? | SCRAP ROOT',
    seoDescription:
      'Discover how old bike and motorcycle scrap value is calculated transparently based on kerb weight, metal composition, completeness, and condition.',
    excerpt:
      'Why we never advertise misleading flat scrap prices online—and how your motorcycle or scooty valuation is genuinely calculated.',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    toc: [
      { id: 'kerb-weight', title: '1. Recoverable Kerb Weight & Metal Composition' },
      { id: 'component-completeness', title: '2. Physical Completeness of Core Assemblies' },
      { id: 'why-no-fixed-rates', title: '3. Why Fixed Online Price Promises Are Misleading' },
    ],
    sections: [
      {
        id: 'kerb-weight',
        heading: '1. Recoverable Kerb Weight & Metal Composition',
        paragraphs: [
          'Because SCRAP ROOT strictly recycles vehicles for raw materials and never resells spare parts or tyres, the primary foundation of scrap value is recoverable metal mass—including the steel chassis frame, aluminium engine crankcase, alloy wheels, and copper harnesses.',
          'A heavier 350cc metal-bodied motorcycle naturally contains higher recyclable metal weight than a compact 100cc commuter or fibre-bodied scooter.',
        ],
      },
      {
        id: 'component-completeness',
        heading: '2. Physical Completeness of Core Assemblies',
        paragraphs: [
          'Whether the engine starts does not diminish metal recycling value. However, whether the vehicle is complete matters:',
        ],
        bullets: [
          'Presence of complete engine and transmission assembly',
          'Both wheels, suspension forks, and fuel tank intact',
          'Presence or absence of battery and exhaust system',
          'Documentation status and pickup location in Delhi NCR',
        ],
      },
      {
        id: 'why-no-fixed-rates',
        heading: '3. Why Fixed Online Price Promises Are Misleading',
        paragraphs: [
          'Many websites lure customers with inflated flat numbers and then cut the price in half at your doorstep. At SCRAP ROOT, we review your exact make, model, and condition first, discuss an honest valuation, and confirm the final price with you before handover.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there any deduction for doorstep pickup in confirmed Delhi NCR zones?',
        a: 'No. Doorstep pickup is arranged without a pickup fee within our confirmed service areas.',
      },
    ],
    relatedServicePage: 'bike-scrapping',
    relatedArticleSlugs: [
      'scrap-or-sell-your-old-motorcycle',
      'how-to-scrap-an-old-bike-in-delhi',
      'how-scooty-scrapping-works',
    ],
  },
  {
    slug: 'how-scooty-scrapping-works',
    title: 'How Scooty Scrapping Works',
    category: 'Customer Guides',
    author: 'SCRAP ROOT Editorial Desk',
    authorRole: 'Two-Wheeler Retirement Guides',
    date: 'December 2026',
    readingTime: '4 min read',
    seoTitle: 'How Scooty Scrapping Works in Delhi NCR | SCRAP ROOT',
    seoDescription:
      'Step-by-step guide to scrapping an old Honda Activa, TVS Jupiter, or gearless scooty in Delhi NCR with free pickup and payment at handover.',
    excerpt:
      'From clearing apartment parking spaces to ensuring your old gearless scooter is never ridden illegally, here is how scooty retirement works from enquiry to documentation.',
    heroImage: '/src/assets/images/hero_scrap_root_pickup_1796671668421.jpg',
    toc: [
      { id: 'scooty-retirement', title: '1. Retiring Old Gearless Scooters in Delhi NCR' },
      { id: 'pickup-and-loading', title: '2. How Non-Running Scooties Are Collected' },
      { id: 'no-tyre-or-part-resale', title: '3. Zero Part or Tyre Resale Guarantee' },
    ],
    sections: [
      {
        id: 'scooty-retirement',
        heading: '1. Retiring Old Gearless Scooters in Delhi NCR',
        paragraphs: [
          'Gearless scooters such as the Honda Activa, Dio, TVS Scooty Pep+, Jupiter, and Suzuki Access are ubiquitous across Delhi NCR homes. Once they cross 15 years or suffer major chassis rust and engine seizure, scrapping is the safest exit.',
        ],
      },
      {
        id: 'pickup-and-loading',
        heading: '2. How Non-Running Scooties Are Collected',
        paragraphs: [
          'You simply submit your scooty details via our booking page or WhatsApp. Once the valuation and schedule are confirmed, our pickup team loads the scooter from your residence, completes payment at pickup, and provides handover documentation.',
        ],
      },
      {
        id: 'no-tyre-or-part-resale',
        heading: '3. Zero Part or Tyre Resale Guarantee',
        paragraphs: [
          'Under our 100% No-Misuse Commitment, your retired scooty is dismantled strictly for material recycling—no panels, engines, or even tyres are resold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you accept all brands of old gearless scooters?',
        a: 'Yes. We scrap Honda, TVS, Suzuki, Hero, Yamaha, Kinetic, Bajaj, and all other scooter makes.',
      },
    ],
    relatedServicePage: 'scooty-scrapping',
    relatedArticleSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'documents-required-for-bike-scrapping',
      'what-happens-after-a-vehicle-is-scrapped',
    ],
  },
  {
    slug: 'scrap-or-sell-your-old-motorcycle',
    title: 'Scrap or Sell Your Old Motorcycle?',
    category: 'Customer Guides',
    author: 'SCRAP ROOT Advisory Team',
    authorRole: 'Automotive Lifecycle Analysts',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'Scrap or Sell Your Old Motorcycle? | SCRAP ROOT',
    seoDescription:
      'Compare scrapping vs selling an old motorcycle in Delhi NCR. Understand the 15-year rule, RC transfer risks, and when responsible scrapping is the smarter choice.',
    excerpt:
      'Trying to decide whether to resell an ageing motorcycle or retire it for scrap? Here is how to evaluate registration validity, repair costs, and legal liability risks.',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    toc: [
      { id: 'registration-age', title: '1. Registration Age & Delhi NCR End-of-Life Rules' },
      { id: 'untransferred-rc-risk', title: '2. The Hidden Liability of Uncompleted RC Transfers' },
      { id: 'when-scrapping-wins', title: '3. When Responsible Scrapping Is the Smarter Choice' },
    ],
    sections: [
      {
        id: 'registration-age',
        heading: '1. Registration Age & Delhi NCR End-of-Life Rules',
        paragraphs: [
          'If your motorcycle is approaching or has passed 15 years of registration in Delhi NCR, it can no longer be legally operated on public roads in the region, and RC ownership transfer for local road use becomes impractical.',
        ],
      },
      {
        id: 'untransferred-rc-risk',
        heading: '2. The Hidden Liability of Uncompleted RC Transfers',
        paragraphs: [
          'Even for bikes between 10 and 14 years old, low-value cash buyers frequently skip formal RTO transfer. If the buyer commits a traffic offence or is involved in an accident, legal notices still arrive at the original owner’s address.',
        ],
      },
      {
        id: 'when-scrapping-wins',
        heading: '3. When Responsible Scrapping Is the Smarter Choice',
        paragraphs: [
          'When repair costs exceed the bike’s utility or registration is expiring, retiring the motorcycle through SCRAP ROOT gives you instant payment at pickup, documented handover, and a 100% guarantee that the vehicle will never be misused on the road.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I scrap an accidental motorcycle instead of repairing it?',
        a: 'Yes. If an accidental motorcycle has structural chassis damage or is uneconomical to repair, scrapping provides a clean, documented closure.',
      },
    ],
    relatedServicePage: 'two-wheeler-scrapping',
    relatedArticleSlugs: [
      'what-determines-old-bike-scrap-value',
      'how-to-protect-yourself-during-vehicle-handover',
      'how-to-scrap-an-old-bike-in-delhi',
    ],
  },
  {
    slug: 'vehicle-scrapping-rules-and-documents-in-india',
    title: 'Vehicle Scrapping Rules and Documents in India',
    category: 'Delhi NCR Updates',
    author: 'SCRAP ROOT Compliance Desk',
    authorRole: 'Documentation & Policy Research',
    date: 'December 2026',
    readingTime: '6 min read',
    seoTitle: 'Vehicle Scrapping Rules & Documents India | SCRAP ROOT',
    seoDescription:
      'An honest, factual overview of end-of-life vehicle scrapping guidelines in India and Delhi NCR, handover documentation, and statutory certificate channels.',
    excerpt:
      'Understand the regulatory framework around 10-year diesel and 15-year petrol vehicles in Delhi NCR, handover documentation, and how statutory scrapping certificates work.',
    heroImage: '/src/assets/images/sample_scrapping_certificate_1796671674203.jpg',
    toc: [
      { id: 'delhi-ncr-guidelines', title: '1. End-of-Life Vehicle Guidelines in Delhi NCR' },
      { id: 'handover-vs-statutory', title: '2. Handover Documentation vs Statutory Certificates' },
      { id: 'verify-before-handover', title: '3. Always Ask Clear Questions Before Handover' },
    ],
    sections: [
      {
        id: 'delhi-ncr-guidelines',
        heading: '1. End-of-Life Vehicle Guidelines in Delhi NCR',
        paragraphs: [
          'Under prevailing environmental and transport directives in Delhi NCR, diesel vehicles older than 10 years and petrol/CNG vehicles older than 15 years are classified as End-of-Life Vehicles (ELVs) and are not permitted to ply or park in public spaces within the region.',
        ],
      },
      {
        id: 'handover-vs-statutory',
        heading: '2. Handover Documentation vs Statutory Certificates',
        paragraphs: [
          'When retiring a vehicle, customers should understand the documentation involved: formal Vehicle Handover & No-Misuse documentation records the physical transfer and dismantling undertaking at pickup, whereas statutory Certificate of Deposit (CoD) and Certificate of Vehicle Scrapping (CVS) documents are issued through government-authorised Registered Vehicle Scrapping Facilities (RVSFs).',
        ],
      },
      {
        id: 'verify-before-handover',
        heading: '3. Always Ask Clear Questions Before Handover',
        paragraphs: [
          'At SCRAP ROOT, we never invent fake authorisations or display misleading government seals. Our team clearly explains the applicable handover paperwork and certificate procedure for your vehicle before collection is scheduled.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does SCRAP ROOT explain the exact documentation before picking up my vehicle?',
        a: 'Yes. Before you confirm pickup, we clearly explain the handover documents and applicable certificate procedure for your vehicle category.',
      },
    ],
    relatedServicePage: 'two-wheeler-scrapping',
    relatedArticleSlugs: [
      'documents-required-for-bike-scrapping',
      'how-to-protect-yourself-during-vehicle-handover',
      'what-happens-after-a-vehicle-is-scrapped',
    ],
  },
  {
    slug: 'how-to-protect-yourself-during-vehicle-handover',
    title: 'How to Protect Yourself During Vehicle Handover',
    category: 'Customer Guides',
    author: 'SCRAP ROOT Trust & Safety Desk',
    authorRole: 'Customer Protection Advisory',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'Safe Two-Wheeler Scrap Handover Guide | SCRAP ROOT',
    seoDescription:
      'Follow this essential checklist when handing over your old bike, scooty, or motorcycle for scrapping to ensure zero misuse, instant payment, and proper documentation.',
    excerpt:
      'Five essential safeguards every two-wheeler owner in Delhi, Noida, Gurugram, Ghaziabad, and Faridabad should insist on before handing over an old bike or scooty for scrapping.',
    heroImage: '/src/assets/images/no_misuse_dismantling_1796671675375.jpg',
    toc: [
      { id: 'safeguard-1-office', title: '1. Verify a Real Physical Office & Organised Identity' },
      { id: 'safeguard-2-no-misuse', title: '2. Insist on a 100% No-Misuse & Non-Resale Commitment' },
      { id: 'safeguard-3-payment', title: '3. Never Let the Vehicle Leave Before Payment & Paperwork' },
    ],
    sections: [
      {
        id: 'safeguard-1-office',
        heading: '1. Verify a Real Physical Office & Organised Identity',
        paragraphs: [
          'Avoid anonymous roadside agents with no verifiable address. SCRAP ROOT operates from a transparent, verifiable office at E-114, Mayapuri, Delhi.',
        ],
      },
      {
        id: 'safeguard-2-no-misuse',
        heading: '2. Insist on a 100% No-Misuse & Non-Resale Commitment',
        paragraphs: [
          'Ask the buyer directly whether they resell engines, chassis parts, or used tyres. At SCRAP ROOT, our promise is unequivocal: no vehicle part is resold or misused, and not even tyres are sold.',
        ],
      },
      {
        id: 'safeguard-3-payment',
        heading: '3. Never Let the Vehicle Leave Before Payment & Paperwork',
        paragraphs: [
          'Ensure that final price confirmation, full payment at pickup, and signed handover documentation are completed at your doorstep before the two-wheeler departs. You can also request video proof of dismantling.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I request video proof of my vehicle being dismantled?',
        a: 'Yes. SCRAP ROOT provides video proof of the two-wheeler scrapping process on request.',
      },
    ],
    relatedServicePage: 'two-wheeler-scrapping',
    relatedArticleSlugs: [
      'what-happens-after-a-vehicle-is-scrapped',
      'how-to-scrap-an-old-bike-in-delhi',
      'documents-required-for-bike-scrapping',
    ],
  },
  {
    slug: 'what-happens-after-a-vehicle-is-scrapped',
    title: 'What Happens After a Vehicle Is Scrapped?',
    category: 'Vehicle Recycling',
    author: 'SCRAP ROOT Operations Desk',
    authorRole: 'Dismantling & Material Recovery Team',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'What Happens After a Bike Is Scrapped? | SCRAP ROOT',
    seoDescription:
      'Trace what happens inside the recycling facility after your old bike or scooty is picked up: chassis logging, fluid depollution, dismantling, and metal recycling.',
    excerpt:
      'Go behind the scenes of responsible two-wheeler retirement—from chassis verification and fluid depollution to permanent dismantling and raw-material recovery.',
    heroImage: '/src/assets/images/no_misuse_dismantling_1796671675375.jpg',
    toc: [
      { id: 'facility-induction', title: '1. Facility Induction & Chassis Verification' },
      { id: 'safe-depollution', title: '2. Safe Depollution of Oils, Fuel & Battery' },
      { id: 'material-segregation', title: '3. Permanent Dismantling & Material Segregation' },
    ],
    sections: [
      {
        id: 'facility-induction',
        heading: '1. Facility Induction & Chassis Verification',
        paragraphs: [
          'Once our pickup vehicle brings your retired bike, scooty, or motorcycle to the processing bay, its registration plate, chassis stamping, and engine serial number are cross-checked against your handover record.',
        ],
      },
      {
        id: 'safe-depollution',
        heading: '2. Safe Depollution of Oils, Fuel & Battery',
        paragraphs: [
          'Responsible recycling starts with depollution: draining residual engine oil, transmission oil, brake fluid, and fuel into sealed containers and removing the lead-acid battery.',
        ],
      },
      {
        id: 'material-segregation',
        heading: '3. Permanent Dismantling & Material Segregation',
        paragraphs: [
          'The chassis is permanently cut and decommissioned. Steel, aluminium, copper, rubber (including tyres), and plastics are separated strictly for industrial material recycling—never resold as vehicle spare parts.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are any parts or tyres from my scrapped vehicle sold in the second-hand market?',
        a: 'No. Under our 100% No-Misuse Commitment, no vehicle parts—not even tyres—are resold.',
      },
    ],
    relatedServicePage: 'two-wheeler-scrapping',
    relatedArticleSlugs: [
      'how-to-protect-yourself-during-vehicle-handover',
      'vehicle-scrapping-rules-and-documents-in-india',
      'how-scooty-scrapping-works',
    ],
  },
];
