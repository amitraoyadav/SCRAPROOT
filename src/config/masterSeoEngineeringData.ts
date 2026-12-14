// ============================================================================
// SCRAP ROOT — MASTER SEO ENGINEERING DATABASE
// Phase 3: 42-Keyword Research & Anti-Cannibalization Mapping Database
// Phase 5: Google Business Profile Optimization Plan & Citation Checklist
// Phase 8: Live Competitor Gap Analysis (Mariinox, MotoScrap, Hero MotoCorp, ScrapFleet)
// Phase 11: Before/After Technical Audit & 90-Day SEO Roadmap
// ============================================================================

export interface KeywordMappingRecord {
  keyword: string;
  cluster: 'Primary' | 'Pickup & Payment' | 'Local' | 'Vehicle Model';
  searchIntent: 'Commercial / Transactional' | 'Local Transactional' | 'Informational / Commercial';
  classification: 'Primary' | 'Secondary';
  targetUrl: string;
  relatedKeywords: string[];
  location: string;
  suggestedTitle: string;
  suggestedH1: string;
  contentRequirements: string;
  searchVolumeCpcDifficulty: string;
}

export const PHASE_3_KEYWORD_MAPPING_DATABASE: KeywordMappingRecord[] = [
  // 11 PRIMARY KEYWORDS
  {
    keyword: 'bike scrap dealer Delhi NCR',
    cluster: 'Primary',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/',
    relatedKeywords: ['two wheeler scrap dealer near me', 'trusted bike scrapper Delhi NCR'],
    location: 'Delhi NCR',
    suggestedTitle: 'Best 2 Wheeler Scrap Dealer in Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Scrap your old Two-Wheeler. With complete peace of mind.',
    contentRequirements:
      'Hero 4-field valuation form, 4-step workflow, 100% No-Misuse Commitment, 10 confirmed service area hubs, real NAP (E-114 Mayapuri), FAQs.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console for live volume, CPC & difficulty',
  },
  {
    keyword: 'bike scrapping service Delhi',
    cluster: 'Primary',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/services/bike-scrapping',
    relatedKeywords: ['bike scrapping near me', 'old motorcycle disposal Delhi'],
    location: 'Delhi',
    suggestedTitle: 'Bike Scrapping Service Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Old Bike Scrapping Service in Delhi NCR',
    contentRequirements:
      'Step-by-step bike scrapping workflow, accepted conditions (running/non-running/rusted), valuation factors, handover receipt, CTA.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'scooty scrap dealer Delhi',
    cluster: 'Primary',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/scooty-scrap-dealer-delhi',
    relatedKeywords: ['old scooty buyer Delhi', 'Activa scrap dealer Delhi'],
    location: 'Delhi',
    suggestedTitle: 'Scooty Scrap Dealer Delhi | Free Pickup | SCRAP ROOT',
    suggestedH1: 'Scooty Scrap Dealer in Delhi — Free Doorstep Pickup',
    contentRequirements:
      'Delhi scooty pickup coverage from Mayapuri HQ, gearless scooter alloy/body valuation differences, society pickup notes, CTA.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'scooter scrapping Delhi',
    cluster: 'Primary',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/services/scooter-recycling',
    relatedKeywords: ['old scooter recycling Delhi NCR', 'gearless scooter scrap'],
    location: 'Delhi NCR',
    suggestedTitle: 'Scooter Recycling & Scrapping Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Scooter Scrapping & Responsible Recycling in Delhi NCR',
    contentRequirements:
      'Metal vs fibre scooter body recycling process, battery/fluid depollution, no-resale guarantee, model links.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'old bike scrap Delhi',
    cluster: 'Primary',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/bike-scrap-dealer-delhi',
    relatedKeywords: ['bike scrap dealer Delhi', '15 year old bike scrap Delhi'],
    location: 'Delhi',
    suggestedTitle: 'Bike Scrap Dealer in Delhi | Free Pickup | SCRAP ROOT',
    suggestedH1: 'Bike Scrap Dealer in Delhi — E-114 Mayapuri Pickup Hub',
    contentRequirements:
      'Delhi zone pickup coverage (West, South, North, East, Central Delhi), 15-year petrol rule guidance, Mayapuri HQ NAP.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'old scooty scrap Delhi',
    cluster: 'Primary',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/services/scooty-scrapping',
    relatedKeywords: ['sell old scooty for scrap Delhi', 'scooty scrapping Delhi NCR'],
    location: 'Delhi NCR',
    suggestedTitle: 'Old Scooty Scrapping Service Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Old Scooty Scrapping Service in Delhi NCR',
    contentRequirements:
      'Dedicated scooty scrapping workflow for Activa, Jupiter, Access, Dio, Scooty Pep+, free pickup & instant payment.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'two wheeler scrapping Delhi NCR',
    cluster: 'Primary',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/services/two-wheeler-scrapping',
    relatedKeywords: ['2 wheeler recycling Delhi NCR', 'retire old two wheeler'],
    location: 'Delhi NCR',
    suggestedTitle: 'Two-Wheeler Scrapping Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Two-Wheeler Scrapping in Delhi NCR — Bikes & Scooties',
    contentRequirements:
      'Overview hub linking bikes, scooties, motorcycles, 10 NCR service areas, documentation checklist, and No-Misuse policy.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'sell old bike for scrap Delhi',
    cluster: 'Primary',
    searchIntent: 'Commercial / Transactional',
    classification: 'Secondary',
    targetUrl: '/services/bike-scrapping',
    relatedKeywords: ['sell scrap motorcycle Delhi', 'dispose old bike Delhi'],
    location: 'Delhi',
    suggestedTitle: 'Bike Scrapping Service Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Old Bike Scrapping Service in Delhi NCR',
    contentRequirements:
      'Consolidated onto /services/bike-scrapping (301 redirect from /sell-scrap-bike) to prevent cannibalization.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'sell old scooty for scrap Delhi',
    cluster: 'Primary',
    searchIntent: 'Commercial / Transactional',
    classification: 'Secondary',
    targetUrl: '/services/scooty-scrapping',
    relatedKeywords: ['sell scrap scooter Delhi', 'dispose old scooty'],
    location: 'Delhi',
    suggestedTitle: 'Old Scooty Scrapping Service Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Old Scooty Scrapping Service in Delhi NCR',
    contentRequirements:
      'Consolidated onto /services/scooty-scrapping (301 redirect from /sell-scrap-scooty) to prevent cannibalization.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'bike scrap price Delhi',
    cluster: 'Primary',
    searchIntent: 'Informational / Commercial',
    classification: 'Primary',
    targetUrl: '/guides/bike-scrap-price-guide',
    relatedKeywords: ['old bike scrap rate per kg Delhi', 'how much for scrap bike'],
    location: 'Delhi NCR',
    suggestedTitle: 'Bike Scrap Price Guide Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Bike Scrap Price Guide in Delhi NCR — Valuation Factors',
    contentRequirements:
      'Honest explanation of kerb weight, metal/alloy content, engine completeness, RC status, and zero misleading flat-rate promises.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'scooty scrap price Delhi',
    cluster: 'Primary',
    searchIntent: 'Informational / Commercial',
    classification: 'Primary',
    targetUrl: '/guides/scooty-scrap-price-guide',
    relatedKeywords: ['Activa scrap price Delhi', 'old scooty scrap value'],
    location: 'Delhi NCR',
    suggestedTitle: 'Scooty Scrap Price Guide Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Scooty Scrap Price Guide in Delhi NCR',
    contentRequirements:
      'Metal-body vs fibre-panel scooty valuation factors, CVT transmission & battery recovery, links to Activa/Jupiter/Access pages.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },

  // 11 PICKUP & PAYMENT KEYWORDS
  {
    keyword: 'free bike scrap pickup Delhi',
    cluster: 'Pickup & Payment',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/services/old-vehicle-pickup',
    relatedKeywords: ['free scooty pickup Delhi', 'non running bike pickup Delhi'],
    location: 'Delhi NCR',
    suggestedTitle: 'Free Old Bike & Scooty Pickup Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Free Doorstep Old Bike & Scooty Pickup in Delhi NCR',
    contentRequirements:
      'Doorstep recovery details for non-running, flat-tyre, or basement-parked two-wheelers across all 10 confirmed NCR zones.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'free scooty pickup Delhi',
    cluster: 'Pickup & Payment',
    searchIntent: 'Commercial / Transactional',
    classification: 'Secondary',
    targetUrl: '/services/old-vehicle-pickup',
    relatedKeywords: ['doorstep scooty scrap pickup', 'home pickup old scooty'],
    location: 'Delhi NCR',
    suggestedTitle: 'Free Old Bike & Scooty Pickup Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Free Doorstep Old Bike & Scooty Pickup in Delhi NCR',
    contentRequirements: 'Dedicated section on free scooty loading from residential parking and apartments.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'doorstep bike scrap pickup',
    cluster: 'Pickup & Payment',
    searchIntent: 'Informational / Commercial',
    classification: 'Secondary',
    targetUrl: '/blog/how-doorstep-bike-pickup-works',
    relatedKeywords: ['how bike scrap pickup works', 'home pickup two wheeler scrap'],
    location: 'Delhi NCR',
    suggestedTitle: 'How Doorstep Bike Scrap Pickup Works | SCRAP ROOT',
    suggestedH1: 'How Doorstep Bike Pickup Works in Delhi NCR',
    contentRequirements: 'Step-by-step walkthrough from enquiry to on-site chassis check, payment, and loading.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'bike scrap pickup near me',
    cluster: 'Pickup & Payment',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/service-areas',
    relatedKeywords: ['scooty scrap pickup near me', 'two wheeler scrap areas Delhi NCR'],
    location: 'Delhi NCR',
    suggestedTitle: 'Delhi NCR Two-Wheeler Scrap Service Areas | SCRAP ROOT',
    suggestedH1: 'Delhi NCR Service Areas for Free Two-Wheeler Pickup',
    contentRequirements: 'Directory of all 10 confirmed NCR hubs with direct links to city/locality pages and Mayapuri HQ.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'scooty scrap pickup near me',
    cluster: 'Pickup & Payment',
    searchIntent: 'Local Transactional',
    classification: 'Secondary',
    targetUrl: '/service-areas',
    relatedKeywords: ['nearby scooty scrap buyer', 'local scooty pickup'],
    location: 'Delhi NCR',
    suggestedTitle: 'Delhi NCR Two-Wheeler Scrap Service Areas | SCRAP ROOT',
    suggestedH1: 'Delhi NCR Service Areas for Free Two-Wheeler Pickup',
    contentRequirements: 'Same regional hub directory with locality search and instant WhatsApp pickup check.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'instant payment for scrap bike',
    cluster: 'Pickup & Payment',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/how-it-works',
    relatedKeywords: ['on spot payment for old bike', 'UPI payment scrap two wheeler'],
    location: 'Delhi NCR',
    suggestedTitle: 'How Two-Wheeler Scrapping Works | SCRAP ROOT',
    suggestedH1: 'How Two-Wheeler Scrapping Works — 4 Simple Steps',
    contentRequirements: 'Clear payment timing explanation: instant UPI/bank transfer at pickup before loading.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'on spot payment for old bike',
    cluster: 'Pickup & Payment',
    searchIntent: 'Commercial / Transactional',
    classification: 'Secondary',
    targetUrl: '/how-it-works',
    relatedKeywords: ['spot cash UPI old bike scrap'],
    location: 'Delhi NCR',
    suggestedTitle: 'How Two-Wheeler Scrapping Works | SCRAP ROOT',
    suggestedH1: 'How Two-Wheeler Scrapping Works — 4 Simple Steps',
    contentRequirements: 'Highlighted in Step 3 (Pickup & On-the-Spot Payment) with handover receipt details.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'bike scrap certificate Delhi',
    cluster: 'Pickup & Payment',
    searchIntent: 'Informational / Commercial',
    classification: 'Primary',
    targetUrl: '/certificate-video-proof',
    relatedKeywords: ['scooty scrapping certificate', 'handover receipt & video proof'],
    location: 'Delhi NCR',
    suggestedTitle: 'Scrapping Certificate & Video Proof | SCRAP ROOT',
    suggestedH1: 'Scrapping Documentation, Handover Record & Video Proof',
    contentRequirements:
      'Honest distinction between SCRAP ROOT Handover Acknowledgement, optional video proof, and statutory CoD/CVS via authorised RVSF channels (no fabricated RVSF claims).',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'scooty scrapping certificate',
    cluster: 'Pickup & Payment',
    searchIntent: 'Informational / Commercial',
    classification: 'Primary',
    targetUrl: '/guides/certificate-of-vehicle-scrapping-cvs-explained',
    relatedKeywords: ['CVS certificate two wheeler', 'CoD certificate bike'],
    location: 'Delhi NCR',
    suggestedTitle: 'Certificate of Vehicle Scrapping (CVS) | SCRAP ROOT',
    suggestedH1: 'Certificate of Vehicle Scrapping (CVS) Explained for Two-Wheelers',
    contentRequirements: 'Factual guide on CVS vs CoD vs handover acknowledgement with verification disclaimer.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'scrap bike with RC',
    cluster: 'Pickup & Payment',
    searchIntent: 'Informational / Commercial',
    classification: 'Primary',
    targetUrl: '/guides/two-wheeler-scrapping-document-checklist',
    relatedKeywords: ['documents required to scrap bike Delhi', 'RC cancellation checklist'],
    location: 'Delhi NCR',
    suggestedTitle: 'Bike & Scooty Scrapping Document Checklist | SCRAP ROOT',
    suggestedH1: 'Documents Required for Two-Wheeler Scrapping in Delhi NCR',
    contentRequirements: 'Complete checklist: original RC, owner ID, bank NOC for hypothecation, chassis verification.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'scrap bike without RC',
    cluster: 'Pickup & Payment',
    searchIntent: 'Informational / Commercial',
    classification: 'Primary',
    targetUrl: '/guides/how-two-wheeler-rc-cancellation-works',
    relatedKeywords: ['lost RC bike scrapping Delhi', 'mParivahan ownership check'],
    location: 'Delhi NCR',
    suggestedTitle: 'Two-Wheeler RC Cancellation Guide | SCRAP ROOT',
    suggestedH1: 'How Two-Wheeler RC Cancellation Works in Delhi NCR',
    contentRequirements:
      'Clear legal compliance guidance: ownership verification via digital records/loss report is mandatory; never accept unverified vehicles.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },

  // 9 LOCAL KEYWORDS
  {
    keyword: 'bike scrap dealer Najafgarh',
    cluster: 'Local',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/bike-scrap-dealer-najafgarh',
    relatedKeywords: ['scooty scrap Najafgarh', 'old bike pickup Najafgarh'],
    location: 'Najafgarh, Delhi',
    suggestedTitle: 'Bike Scrap Dealer Najafgarh | Free Pickup | SCRAP ROOT',
    suggestedH1: 'Bike & Scooty Scrap Dealer in Najafgarh, Delhi',
    contentRequirements: 'Najafgarh, Chhawla, Dichaon Kalan & Nangli pickup notes, distance from Mayapuri HQ, CTA.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'bike scrap dealer Dwarka',
    cluster: 'Local',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/bike-scrap-dealer-dwarka',
    relatedKeywords: ['scooty scrap Dwarka sectors', 'CGHS bike pickup Dwarka'],
    location: 'Dwarka, Delhi',
    suggestedTitle: 'Bike Scrap Dealer Dwarka | Free Pickup | SCRAP ROOT',
    suggestedH1: 'Bike & Scooty Scrap Dealer in Dwarka, New Delhi',
    contentRequirements: 'Dwarka Sectors 1–29, CGHS society gate-pass pickup coordination, Palam & Dabri coverage.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'scooty scrap Uttam Nagar',
    cluster: 'Local',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/bike-scrapping-uttam-nagar',
    relatedKeywords: ['bike scrap dealer Uttam Nagar', 'old scooty pickup Janakpuri'],
    location: 'Uttam Nagar, Delhi',
    suggestedTitle: 'Bike & Scooty Scrap Uttam Nagar Delhi | SCRAP ROOT',
    suggestedH1: 'Bike & Scooty Scrapping Pickup in Uttam Nagar, Delhi',
    contentRequirements: 'Narrow-lane doorstep recovery in Uttam Nagar, Mohan Garden, Nawada & Vikas Puri.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'bike scrap dealer Mayapuri',
    cluster: 'Local',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/bike-scrapping-mayapuri',
    relatedKeywords: ['Mayapuri bike scrap market alternative', 'E-114 Mayapuri SCRAP ROOT'],
    location: 'Mayapuri, New Delhi',
    suggestedTitle: 'Bike Scrapping Mayapuri (E-114 HQ) | SCRAP ROOT',
    suggestedH1: 'Bike & Scooty Scrapping in Mayapuri — E-114 Headquarters',
    contentRequirements: 'Verifiable HQ at E-114 Mayapuri, why organised No-Misuse scrapping beats informal street buyers.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'bike scrapping Noida',
    cluster: 'Local',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/bike-scrapping-noida',
    relatedKeywords: ['bike scrap dealer Noida', 'UP-16 bike scrapping'],
    location: 'Noida, UP',
    suggestedTitle: 'Bike Scrapping in Noida | Free Pickup | SCRAP ROOT',
    suggestedH1: 'Bike Scrapping Service in Noida (UP-16)',
    contentRequirements: 'Noida Sectors 1–168 & Expressway basement pickup logistics, UP-16 RTO handover notes.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'bike scrap dealer Greater Noida',
    cluster: 'Local',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/greater-noida-scrapping',
    relatedKeywords: ['scooty scrap Noida Extension', 'Greater Noida West bike pickup'],
    location: 'Greater Noida, UP',
    suggestedTitle: 'Bike & Scooty Scrap Greater Noida | SCRAP ROOT',
    suggestedH1: 'Bike & Scooty Scrap Dealer in Greater Noida & Noida Extension',
    contentRequirements: 'Pari Chowk, Alpha/Beta/Gamma sectors & Greater Noida West high-rise pickup workflow.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'old bike scrap Gurgaon',
    cluster: 'Local',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/bike-scrapping-gurugram',
    relatedKeywords: ['bike scrap dealer Gurugram', 'HR-26 bike scrapping'],
    location: 'Gurugram, Haryana',
    suggestedTitle: 'Bike Scrapping Gurugram | Free Pickup | SCRAP ROOT',
    suggestedH1: 'Old Bike Scrapping in Gurugram / Gurgaon (HR-26)',
    contentRequirements: 'DLF Phases 1–5, Sohna Road, Palam Vihar & New Gurugram gated society pickup coordination.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'scooty scrap Ghaziabad',
    cluster: 'Local',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/scooty-scrapping-ghaziabad',
    relatedKeywords: ['old scooty buyer Indirapuram Vaishali', 'UP-14 scooty scrap'],
    location: 'Ghaziabad, UP',
    suggestedTitle: 'Scooty Scrapping Ghaziabad | SCRAP ROOT',
    suggestedH1: 'Scooty Scrapping Service in Ghaziabad (UP-14)',
    contentRequirements: 'Indirapuram, Vaishali, Vasundhara, Kaushambi & Raj Nagar Extension doorstep scooty collection.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'bike scrap dealer Faridabad',
    cluster: 'Local',
    searchIntent: 'Local Transactional',
    classification: 'Primary',
    targetUrl: '/locations/faridabad-scrapping',
    relatedKeywords: ['old bike scrap Faridabad', 'HR-51 two wheeler scrap'],
    location: 'Faridabad, Haryana',
    suggestedTitle: 'Bike & Scooty Scrap Dealer Faridabad | SCRAP ROOT',
    suggestedH1: 'Bike & Scooty Scrap Dealer in Faridabad (HR-51)',
    contentRequirements: 'NIT Faridabad, Sectors 14–21, Neharpar & Ballabhgarh scheduled doorstep pickup details.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },

  // 12 VEHICLE MODEL KEYWORDS
  {
    keyword: 'Honda Activa scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/honda-activa-scrapping',
    relatedKeywords: ['old Honda Activa scrap price Delhi', 'Activa 3G 4G 5G scrap'],
    location: 'Delhi NCR',
    suggestedTitle: 'Honda Activa Scrap Value Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Honda Activa Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: 'Metal body kerb weight (~106–112 kg), CVT engine block valuation, free pickup CTA.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'TVS Jupiter scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/tvs-jupiter-scrapping',
    relatedKeywords: ['old TVS Jupiter scrap value', 'Jupiter scooty scrap Delhi'],
    location: 'Delhi NCR',
    suggestedTitle: 'TVS Jupiter Scrap Value Delhi NCR | SCRAP ROOT',
    suggestedH1: 'TVS Jupiter Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: 'Kerb weight (~107–109 kg), metal body panels & 110cc alloy block factors, CTA.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'Suzuki Access scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/suzuki-access-scrapping',
    relatedKeywords: ['Suzuki Access 125 scrap price', 'old Access scooter scrap'],
    location: 'Delhi NCR',
    suggestedTitle: 'Suzuki Access 125 Scrap Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Suzuki Access 125 Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: '125cc aluminium block, frame & body completeness valuation factors, CTA.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'Hero Splendor scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/hero-splendor-scrapping',
    relatedKeywords: ['old Hero Splendor scrap price Delhi', 'Splendor Plus scrap value'],
    location: 'Delhi NCR',
    suggestedTitle: 'Hero Splendor Scrap Value Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Hero Splendor Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: 'Steel tubular chassis (~112 kg), 97.2cc engine recovery, 15-year petrol rule guidance.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'Bajaj Pulsar scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/bajaj-pulsar-scrapping',
    relatedKeywords: ['Bajaj Pulsar 150 scrap price Delhi', 'old Pulsar bike scrap'],
    location: 'Delhi NCR',
    suggestedTitle: 'Bajaj Pulsar Scrap Value Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Bajaj Pulsar Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: 'Heavier steel tank & 150–220cc DTS-i engine (~144–155 kg), alloy wheels, doorstep recovery.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'TVS Apache scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/tvs-apache-scrapping',
    relatedKeywords: ['Apache RTR 160 scrap Delhi', 'old TVS Apache scrap price'],
    location: 'Delhi NCR',
    suggestedTitle: 'TVS Apache RTR Scrap Delhi NCR | SCRAP ROOT',
    suggestedH1: 'TVS Apache RTR Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: '160–200cc RTR frame & cast-aluminium engine block valuation, non-running pickup.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'Yamaha FZ scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/yamaha-fz-scrapping',
    relatedKeywords: ['Yamaha FZ-S scrap value Delhi', 'old FZ bike scrapping'],
    location: 'Delhi NCR',
    suggestedTitle: 'Yamaha FZ Scrap Value Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Yamaha FZ Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: 'Diamond frame, 149cc aluminium engine, disc brake assemblies & completeness checklist.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'Royal Enfield Bullet scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/royal-enfield-bullet-scrapping',
    relatedKeywords: ['old Bullet 350 scrap price Delhi', 'heavy motorcycle scrap Delhi'],
    location: 'Delhi NCR',
    suggestedTitle: 'Royal Enfield Bullet Scrap Delhi | SCRAP ROOT',
    suggestedH1: 'Royal Enfield Bullet Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: 'High kerb weight (~185–195 kg) cast-iron/UCE steel & aluminium content, heavy recovery pickup.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'Honda Shine scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/honda-shine-scrapping',
    relatedKeywords: ['CB Shine 125 scrap price Delhi', 'old Honda Shine scrapping'],
    location: 'Delhi NCR',
    suggestedTitle: 'Honda Shine Scrap Value Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Honda Shine Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: '125cc commuter steel/alloy breakdown (~114–120 kg), RC verification, doorstep pickup.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'Yamaha R15 scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/yamaha-r15-scrapping',
    relatedKeywords: ['old Yamaha R15 accident scrap Delhi', 'R15 v2 v3 scrap value'],
    location: 'Delhi NCR',
    suggestedTitle: 'Yamaha R15 Scrap Value Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Yamaha R15 Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: 'Deltabox frame, liquid-cooled 155cc block, accident-damaged fairing assessment.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'Hero Passion scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/hero-passion-scrapping',
    relatedKeywords: ['Hero Passion Pro scrap price Delhi', 'old Passion bike scrap'],
    location: 'Delhi NCR',
    suggestedTitle: 'Hero Passion Scrap Value Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Hero Passion Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: 'Commuter steel chassis (~115–118 kg), non-running recovery & handover documentation.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
  {
    keyword: 'Bajaj Platina scrap Delhi',
    cluster: 'Vehicle Model',
    searchIntent: 'Commercial / Transactional',
    classification: 'Primary',
    targetUrl: '/models/bajaj-platina-scrapping',
    relatedKeywords: ['old Bajaj Platina scrap value Delhi', 'Platina 100 scrap'],
    location: 'Delhi NCR',
    suggestedTitle: 'Bajaj Platina Scrap Value Delhi NCR | SCRAP ROOT',
    suggestedH1: 'Bajaj Platina Scrapping & Kerb-Weight Valuation Guide in Delhi NCR',
    contentRequirements: 'Lightweight commuter kerb weight (~111–117 kg), honest valuation & instant spot payment.',
    searchVolumeCpcDifficulty: 'Unverified — connect Google Keyword Planner / Search Console',
  },
];

// ============================================================================
// PHASE 8: COMPETITOR GAP ANALYSIS (LIVE OBSERVATIONS — ZERO FABRICATED DATA)
// ============================================================================
export interface CompetitorGapProfile {
  competitorName: string;
  url: string;
  observedPositioning: string;
  observedStrengths: string[];
  observedGapsForScrapRoot: string[];
  scrapRootAdvantageAction: string;
}

export const PHASE_8_COMPETITOR_GAP_REPORT: CompetitorGapProfile[] = [
  {
    competitorName: 'Mariinox',
    url: 'https://mariinox.com/',
    observedPositioning:
      'National vehicle-scrapping network brand connecting owners to partner RVSFs (e.g., Sega Tech Solution) for cars and two-wheelers across Delhi NCR.',
    observedStrengths: [
      'Strong statutory compliance messaging (VAHAN, CoD, CVS, end-of-life impounding rules in Delhi NCR).',
      'Clear end-to-end digital pickup and RTO deregistration workflow.',
    ],
    observedGapsForScrapRoot: [
      'Multi-vehicle general focus (cars + commercial + bikes) dilutes dedicated two-wheeler & scooty topical authority.',
      'Limited granular Delhi NCR sub-locality pages (Najafgarh, Dwarka, Uttam Nagar, Mayapuri, Indirapuram) and model-specific two-wheeler pages.',
      'Does not lead with a strict "100% No-Misuse — not even tyres resold" consumer promise.',
    ],
    scrapRootAdvantageAction:
      'Win long-tail two-wheeler, scooty, locality (Dwarka/Najafgarh/Uttam Nagar/Mayapuri), and model-level searches (Activa, Splendor, Pulsar, Bullet) with faster 4-field valuation and Mayapuri local trust.',
  },
  {
    competitorName: 'MotoScrap',
    url: 'https://motoscrap.com/',
    observedPositioning:
      'Pan-India online vehicle scrapping marketplace operating across Bangalore, Chennai, Hyderabad, Mumbai, Pune, and Delhi NCR.',
    observedStrengths: [
      'Explicitly mentions popular two-wheeler models (Honda Activa, TVS Scooty, Bajaj Pulsar, Hero Passion, Royal Enfield).',
      'Clear 5-step process including chassis-cut photo/video proof and instant payment.',
    ],
    observedGapsForScrapRoot: [
      'Broad pan-India footprint (headquartered outside Delhi) weakens hyper-local Delhi NCR Google Map Pack & Mayapuri physical-presence trust.',
      'Mixed car + bike marketplace architecture rather than a 100% two-wheeler specialist.',
      'Less depth on Delhi NCR-specific locality pickup logistics (CGHS Dwarka gates, Noida/Gurugram basements, narrow Uttam Nagar lanes).',
    ],
    scrapRootAdvantageAction:
      'Outrank locally in Delhi NCR via verified physical HQ at E-114 Mayapuri, dedicated model pages (/models/*), and deep Delhi/UP/Haryana documentation guides.',
  },
  {
    competitorName: 'Hero MotoCorp Vehicle Scrap',
    url: 'https://www.heromotocorp.com/en-in/vehicle-scrap.html',
    observedPositioning:
      'OEM corporate scrap-and-exchange program incentivizing owners to scrap old two-wheelers when purchasing a new Hero MotoCorp vehicle.',
    observedStrengths: [
      'Massive domain authority and brand trust; highlights exchange bonuses (e.g. Green Bonus) and state road-tax benefits.',
    ],
    observedGapsForScrapRoot: [
      'Single landing page tied primarily to buying a new Hero vehicle — does not serve owners who simply want cash/UPI scrap value without buying a new bike.',
      'No local Delhi NCR pickup pages, no multi-brand scrap valuation guides (Honda Activa, TVS Jupiter, Bajaj Pulsar, Suzuki Access, Royal Enfield), and no instant WhatsApp doorstep booking.',
    ],
    scrapRootAdvantageAction:
      'Capture high-intent "no-purchase-required, instant payment, free doorstep pickup" owners across all brands (Honda, TVS, Bajaj, Suzuki, Yamaha, Royal Enfield, Hero).',
  },
  {
    competitorName: 'ScrapFleet India',
    url: 'https://scrapfleetindia.in/sell-scrap-bike-delhi-ncr-mumbai-hyderabad-kolkata-jaipur',
    observedPositioning:
      'Multi-city digital car and bike scrapping platform partnering with RVSFs across Delhi NCR, Mumbai, Hyderabad, Kolkata, Bangalore, and Jaipur.',
    observedStrengths: [
      'Combines cars and two-wheelers with online quote, free pickup, instant on-site payment, and named RVSF partner disclosure.',
    ],
    observedGapsForScrapRoot: [
      'Bundles 5+ cities into a single URL slug ("delhi-ncr-mumbai-hyderabad-kolkata-jaipur"), diluting geographic relevance for Delhi NCR local intent.',
      'Lacks dedicated NCR city/locality landing pages, individual model scrap guides, and comprehensive educational blog depth.',
    ],
    scrapRootAdvantageAction:
      'Beat multi-city bundled pages with focused single-city canonical URLs (/locations/bike-scrap-dealer-delhi, /locations/bike-scrapping-noida, etc.) and deep original content.',
  },
];

// ============================================================================
// PHASE 5: GOOGLE BUSINESS PROFILE OPTIMIZATION PLAN & CITATIONS
// ============================================================================
export const PHASE_5_GBP_OPTIMIZATION_PLAN = {
  businessName: 'SCRAP ROOT',
  verifiedAddress: 'E-114, Mayapuri, New Delhi, India',
  phone: '+91 85069 25495',
  websiteUrl: 'https://scraproot.com/',
  primaryCategoryRecommendation: 'Recycling center (actual Google Business Profile category)',
  secondaryCategoriesRecommendation: [
    'Auto wrecker',
    'Scrap metal dealer',
    'Salvage dealer',
  ],
  compliantBusinessDescription:
    'SCRAP ROOT — The Best Way to Retire Your Vehicle. Operating from E-114, Mayapuri, New Delhi, we provide organised old bike, scooty, and motorcycle scrapping across Delhi, Najafgarh, Dwarka, Uttam Nagar, Mayapuri, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad. Free doorstep pickup, competitive scrap valuation, on-the-spot payment at pickup, handover documentation support, and our 100% No-Misuse Commitment (we do not resell parts or tyres).',
  servicesList: [
    'Old Bike Scrapping',
    'Old Scooty & Scooter Scrapping',
    'Heavy Motorcycle Scrapping',
    'Free Doorstep Two-Wheeler Pickup',
    'Non-Running & Damaged Bike Collection',
    'On-the-Spot Scrap Valuation & Payment',
    'Handover Receipt & Scrapping Documentation Support',
  ],
  serviceAreas: [
    'Delhi',
    'Najafgarh',
    'Dwarka',
    'Uttam Nagar',
    'Mayapuri',
    'Noida',
    'Greater Noida',
    'Gurugram',
    'Ghaziabad',
    'Faridabad',
  ],
  genuinePhotoChecklist: [
    'Exterior signage photo of E-114, Mayapuri, New Delhi office (clear street view + board)',
    'Branded doorstep pickup vehicle / loading ramp with safety straps',
    'Team member handing over signed Vehicle Handover Acknowledgement (owner face/ID blurred)',
    'Depollution & dismantling workspace photos showing organised material segregation',
    'Logo (square 1:1) and cover banner (16:9) matching scraproot.com branding',
  ],
  reviewResponseTemplates: {
    positive:
      'Thank you [Customer Name] for trusting SCRAP ROOT with your [Bike/Scooty Model] in [Locality]. We are glad our free doorstep pickup, on-the-spot payment, and transparent handover process gave you complete peace of mind.',
    neutralOrIssue:
      'Thank you for sharing your feedback, [Customer Name]. At SCRAP ROOT (E-114, Mayapuri), we take scheduling and transparent valuation seriously. Please reach our desk at +91 85069 25495 so we can resolve your concern immediately.',
  },
  consistentCitationsChecklist: [
    'Google Business Profile (Primary — exact NAP: SCRAP ROOT, E-114, Mayapuri, New Delhi, +91 85069 25495, https://scraproot.com/)',
    'Apple Business Connect & Bing Places for Business',
    'Justdial (Two-Wheeler Scrap / Recycling category — exact matching NAP)',
    'IndiaMART & Sulekha (Delhi NCR vehicle recycling listing)',
    'Facebook Business Page, Instagram Business & LinkedIn Company Page (linking to https://scraproot.com/)',
  ],
  strictIntegrityRule:
    'Do NOT claim government RVSF authorization, official RTO affiliation, or fabricated star ratings on GBP or website unless independently substantiated with valid licence documentation.',
};

// ============================================================================
// PHASE 11: BEFORE-AND-AFTER TECHNICAL AUDIT & 90-DAY EXECUTION ROADMAP
// ============================================================================
export interface TechnicalAuditFixRow {
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  issue: string;
  beforeState: string;
  afterState: string;
  verificationStatus: 'FIXED & VERIFIED' | 'REQUIRES OWNER CREDENTIALS';
}

export const PHASE_11_TECHNICAL_AUDIT_FIXES: TechnicalAuditFixRow[] = [
  {
    severity: 'CRITICAL',
    issue: 'Canonical Domain Mismatch (Legacy .in vs https://scraproot.com/)',
    beforeState:
      'All canonicals, sitemap URLs, robots.txt, OG URLs, and JSON-LD previously pointed to the legacy .in domain.',
    afterState:
      'Unified 100% of canonical tags, sitemap.xml, robots.txt, OG/Twitter tags, and JSON-LD @id references to https://scraproot.com/.',
    verificationStatus: 'FIXED & VERIFIED',
  },
  {
    severity: 'CRITICAL',
    issue: 'Empty <div id="root"></div> in Prerendered Static HTML (JS-Only Content)',
    beforeState:
      'All 100 prerendered HTML files only injected <head> tags; <body> was an empty <div id="root"></div> with zero H1, text, or internal links.',
    afterState:
      'Vite build plugin now prerenders full semantic HTML (nav <a href>, breadcrumbs, unique H1, H2/H3 sections, FAQs, NAP) + route-specific JSON-LD inside all 98 public route HTML files.',
    verificationStatus: 'FIXED & VERIFIED',
  },
  {
    severity: 'CRITICAL',
    issue: 'Noindex & 404 URLs Submitted Inside public/sitemap.xml',
    beforeState:
      'public/sitemap.xml included /seo-audit-report (noindex) and /404 (error page), causing GSC indexing errors.',
    afterState:
      'generateSitemapXmlFromInventory() strictly exports only the 98 indexable HTTP 200 canonical https://scraproot.com/ URLs.',
    verificationStatus: 'FIXED & VERIFIED',
  },
  {
    severity: 'CRITICAL',
    issue: 'Uncrawlable <button> Navigation & Redirected Internal Links',
    beforeState:
      'Header nav, service cards, location cards, and footer links used <button onClick>; homepage linked to 301-redirected /bike-scrapping and /scooty-scrapping.',
    afterState:
      'Converted navigation, service cards, location cards, and all 10 Delhi NCR footer links to crawlable <a href="/..."> links pointing directly to canonical URLs.',
    verificationStatus: 'FIXED & VERIFIED',
  },
  {
    severity: 'CRITICAL',
    issue: '23 of 30 Blog Articles Used Identical Boilerplate Paragraphs',
    beforeState:
      '23 auto-generated blog posts repeated the exact same 2 generic paragraphs on every H2 section.',
    afterState:
      'Upgraded all 23 articles with unique, topic-specific Delhi NCR content, practical checklists, and tailored FAQs.',
    verificationStatus: 'FIXED & VERIFIED',
  },
  {
    severity: 'CRITICAL',
    issue: 'Soft-404 Blanket Rewrite & Duplicate Self-Canonical Aliases',
    beforeState:
      'vercel.json rewrote unknown URLs to /index.html (HTTP 200 soft 404); vite.config.ts generated 11 duplicate self-canonical alias pages.',
    afterState:
      'Removed soft-404 rewrite, added dist/404.html for true HTTP 404 responses, and 301-redirected all 16 legacy/alias slugs to canonical URLs.',
    verificationStatus: 'FIXED & VERIFIED',
  },
  {
    severity: 'HIGH',
    issue: '59 Meta Descriptions Over 160 Chars & 1 Title Under 30 Chars',
    beforeState:
      '59 URLs exceeded 160 chars (up to 198 chars); /privacy-policy title was 27 chars.',
    afterState:
      'All 100 URLs verified with unique titles (30–60 chars) and meta descriptions (120–158 chars).',
    verificationStatus: 'FIXED & VERIFIED',
  },
  {
    severity: 'HIGH',
    issue: 'Static Homepage-Only JSON-LD & Missing Telephone in LocalBusiness',
    beforeState:
      'Only static homepage JSON-LD existed; telephone was missing and subpages never received Service, BreadcrumbList, BlogPosting, or FAQPage schema.',
    afterState:
      'Dynamic + build-time route-specific JSON-LD @graph includes telephone (+91-85069-25495), verified service areas, Organization, LocalBusiness, Service, BreadcrumbList, and Article/BlogPosting (visible FAQs preserved without deprecated FAQPage rich-result claims).',
    verificationStatus: 'FIXED & VERIFIED',
  },
  {
    severity: 'HIGH',
    issue: '1.41 MB Monolithic Initial JS Bundle & Unpreloaded LCP Image',
    beforeState:
      'All 3,721 lines of SeoAuditReportView and subpages bundled into a single 1,409 kB main chunk; hero LCP image was not preloaded.',
    afterState:
      'Code-split heavy views via React.lazy(), preloaded hero LCP image with fetchpriority="high", and added immutable Cache-Control headers.',
    verificationStatus: 'FIXED & VERIFIED',
  },
  {
    severity: 'MEDIUM',
    issue: 'Literal Placeholder Tokens in Production HTML & Live GSC/GA4 Connection',
    beforeState:
      'index.html previously rendered bracketed GSC verification and GA4 measurement placeholders.',
    afterState:
      'Removed literal placeholders; GSC meta tag and GA4 gtag.js now inject cleanly via VITE_GSC_VERIFICATION_CODE and VITE_GA_ID when supplied by owner.',
    verificationStatus: 'REQUIRES OWNER CREDENTIALS',
  },
];

export const PHASE_11_NINETY_DAY_ROADMAP = [
  {
    phase: 'Days 1–15: Indexing & Verification Foundation',
    tasks: [
      'Deploy production build to https://scraproot.com/ with real VITE_GSC_VERIFICATION_CODE and VITE_GA_ID.',
      'Verify Domain property (scraproot.com) in Google Search Console via DNS TXT and submit https://scraproot.com/sitemap.xml (98 URLs).',
      'Inspect and request indexing for Homepage, /services/bike-scrapping, /services/scooty-scrapping, /services/old-vehicle-pickup, and top 10 NCR location pages.',
      'Claim and complete Google Business Profile for E-114, Mayapuri, New Delhi with real facility & pickup van photos.',
    ],
  },
  {
    phase: 'Days 16–45: Local Authority, Citations & Conversion Tracking',
    tasks: [
      'Build consistent NAP citations on Apple Business Connect, Bing Places, Justdial, IndiaMART, and Sulekha pointing to https://scraproot.com/.',
      'Verify GA4 conversion events (form_submit, generate_lead, click_whatsapp, click_phone) in GA4 DebugView.',
      'Begin post-pickup genuine Google review requests via WhatsApp after completed handovers (never incentivize or fabricate reviews).',
      'Audit GSC Page Indexing report weekly to resolve any "Crawled - currently not indexed" URLs.',
    ],
  },
  {
    phase: 'Days 46–90: CTR Optimization, Content Expansion & Authority Links',
    tasks: [
      'Export 30-day GSC Queries & Pages data to replace "Unverified" volume/CTR cells in the 42-keyword matrix with real performance metrics.',
      'Refine titles and meta descriptions on pages with high impressions and < 2.5% CTR.',
      'Publish real local case studies (e.g., Delhi/Dwarka/Noida society two-wheeler clearance drives with real photos) and earn local automotive/RWA community mentions.',
      'Audit Core Web Vitals (LCP, INP, CLS) in Search Console CrUX once field traffic crosses threshold and convert hero/gallery JPGs to WebP/AVIF.',
    ],
  },
];
