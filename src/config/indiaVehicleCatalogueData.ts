// ============================================================================
// SCRAP ROOT — ALL-INDIA BIKE & SCOOTY MODEL & MANUFACTURING YEAR DATABASE (2009–2021)
// Carefully curated seed dataset covering 17 major two-wheeler manufacturers in India.
// Rules:
// - Covers manufacturing years 2009 through 2021 only.
// - Never assigns a model or variant to years before its Indian launch or after discontinuation.
// - Distinguishes Manufacturing Year (VIN / RC Mfg. Year) from Registration Year.
// - Records model aliases, older generation names (e.g., Hero Honda), and discontinued status.
// - Does NOT fabricate year-wise technical specifications or fixed scrap rates.
// ============================================================================

export type CatalogueVehicleType = 'Bike' | 'Scooty';

export type CatalogueManufacturer =
  | 'Hero'
  | 'Honda'
  | 'Bajaj'
  | 'TVS'
  | 'Yamaha'
  | 'Suzuki'
  | 'Royal Enfield'
  | 'KTM'
  | 'Mahindra'
  | 'Jawa'
  | 'Vespa'
  | 'Aprilia'
  | 'Benelli'
  | 'LML'
  | 'Kinetic'
  | 'Hero Electric'
  | 'Okinawa';

export interface VehicleVariantRecord {
  name: string;
  startYear: number; // clamped to 2009..2021
  endYear: number;   // clamped to 2009..2021
  note?: string;
}

export interface VehicleCatalogueModel {
  id: string;
  slug: string;
  brand: CatalogueManufacturer;
  modelName: string;
  vehicleType: CatalogueVehicleType;
  subCategory:
    | 'Commuter Bike'
    | 'Sports / Naked Bike'
    | 'Cruiser / Retro Bike'
    | 'Adventure / Dual-Sport'
    | 'Gearless Scooter'
    | 'Geared Scooter'
    | 'Moped'
    | 'Electric Scooter';
  startYear: number;
  endYear: number;
  years: number[];
  variants: VehicleVariantRecord[];
  aliases: string[];
  discontinued: boolean;
  popular?: boolean;
  priorityDetailPath?: string; // e.g., /bike-scrapping/bajaj-pulsar-150 or /scooty-scrapping/honda-activa
  generationNote: string;
}

export interface PriorityModelDetailProfile {
  path: string; // e.g. /bike-scrapping/bajaj-pulsar-150
  slug: string; // e.g. bajaj-pulsar-150
  vehicleType: CatalogueVehicleType;
  brand: CatalogueManufacturer;
  modelName: string;
  catalogueModelIds: string[]; // links to VehicleCatalogueModel records
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroImage: string;
  heroImageAlt: string;
  knownVariants: string[];
  manufacturingYearsLabel: string;
  validYears: number[];
  chassisIdentificationGuide: string;
  engineNumberGuide: string;
  manufacturingVsRegistrationNote: string;
  bodyAndMaterialSummary: string;
  valuationFactors: string[];
  howToScrapSteps: string[];
  documentChecklist: string[];
  localNcrLinks: Array<{
    keywordAnchor: string;
    href: string;
    locality: string;
  }>;
  relatedPriorityPaths: string[];
  faqs: Array<{ q: string; a: string }>;
}

export interface VehicleEnquirySelection {
  vehicleType: CatalogueVehicleType;
  manufacturer: string;
  model: string;
  variant?: string;
  manufacturingYear: string; // '2009'..'2021' or 'Unknown Year'
  city?: string;
  condition?: string;
  rcAvailability?: string;
  isCustomModel?: boolean;
}

export const SUPPORTED_MANUFACTURING_YEARS: number[] = [
  2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021,
];

export const ALL_CATALOGUE_MANUFACTURERS: CatalogueManufacturer[] = [
  'Hero',
  'Honda',
  'Bajaj',
  'TVS',
  'Yamaha',
  'Suzuki',
  'Royal Enfield',
  'KTM',
  'Mahindra',
  'Jawa',
  'Vespa',
  'Aprilia',
  'Benelli',
  'LML',
  'Kinetic',
  'Hero Electric',
  'Okinawa',
];

function buildYearRange(start: number, end: number): number[] {
  const s = Math.max(2009, start);
  const e = Math.min(2021, end);
  const arr: number[] = [];
  for (let y = s; y <= e; y++) arr.push(y);
  return arr;
}

interface RawModelInput {
  id: string;
  slug: string;
  brand: CatalogueManufacturer;
  modelName: string;
  vehicleType: CatalogueVehicleType;
  subCategory: VehicleCatalogueModel['subCategory'];
  startYear: number;
  endYear: number;
  variants: VehicleVariantRecord[];
  aliases: string[];
  discontinued: boolean;
  popular?: boolean;
  priorityDetailPath?: string;
  generationNote: string;
}

function createModel(raw: RawModelInput): VehicleCatalogueModel {
  return {
    ...raw,
    years: buildYearRange(raw.startYear, raw.endYear),
  };
}

// ============================================================================
// SEED DATASET: 17 MANUFACTURERS · INDIAN MARKET AVAILABILITY (2009–2021)
// ============================================================================
const RAW_VEHICLE_CATALOGUE: RawModelInput[] = [
  // --------------------------------------------------------------------------
  // 1. HERO (Hero Honda up to 2011; Hero MotoCorp 2011–2021)
  // --------------------------------------------------------------------------
  {
    id: 'hero-splendor-plus',
    slug: 'hero-splendor-plus',
    brand: 'Hero',
    modelName: 'Splendor Plus',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Kick / Spoke', startYear: 2009, endYear: 2019 },
      { name: 'Self / Alloy', startYear: 2009, endYear: 2021 },
      { name: 'i3S', startYear: 2016, endYear: 2021 },
      { name: 'BS6 Self / Black & Accent', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Hero Honda Splendor Plus', 'Hero Honda Splendor+', 'Splendor+', 'Splendor 100'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/bike-scrapping/hero-splendor-plus',
    generationNote: 'Sold under Hero Honda badging until 2011 and Hero MotoCorp from 2011 onward; BS6 transition occurred in 2020.',
  },
  {
    id: 'hero-splendor-pro',
    slug: 'hero-splendor-pro',
    brand: 'Hero',
    modelName: 'Splendor Pro',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2010,
    endYear: 2018,
    variants: [
      { name: 'Kick / Spoke', startYear: 2010, endYear: 2017 },
      { name: 'Self / Alloy', startYear: 2010, endYear: 2018 },
      { name: 'Splendor Pro Classic', startYear: 2014, endYear: 2017 },
    ],
    aliases: ['Hero Honda Splendor Pro', 'Splendor Pro Classic'],
    discontinued: true,
    generationNote: 'Introduced in 2010 as a restyled Splendor derivative with electric start; phased out prior to BS6.',
  },
  {
    id: 'hero-splendor-nxg',
    slug: 'hero-splendor-nxg',
    brand: 'Hero',
    modelName: 'Splendor NXG',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2015,
    variants: [
      { name: 'Kick / Spoke', startYear: 2009, endYear: 2014 },
      { name: 'Self / Alloy', startYear: 2009, endYear: 2015 },
    ],
    aliases: ['Hero Honda Splendor NXG', 'Splendor Next Gen'],
    discontinued: true,
    generationNote: 'Youth-styled Hero Honda / Hero Splendor variant sold through mid-2010s.',
  },
  {
    id: 'hero-super-splendor',
    slug: 'hero-super-splendor',
    brand: 'Hero',
    modelName: 'Super Splendor',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: '125cc Drum', startYear: 2009, endYear: 2021 },
      { name: 'i3S', startYear: 2018, endYear: 2021 },
      { name: 'BS6 Disc / Drum', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Hero Honda Super Splendor', 'Super Splendor 125'],
    discontinued: false,
    popular: true,
    generationNote: '125cc commuter platform spanning Hero Honda and Hero MotoCorp eras across 2009–2021.',
  },
  {
    id: 'hero-passion-plus',
    slug: 'hero-passion-plus',
    brand: 'Hero',
    modelName: 'Passion Plus',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2010,
    variants: [{ name: 'Standard 100cc', startYear: 2009, endYear: 2010 }],
    aliases: ['Hero Honda Passion Plus', 'Passion+'],
    discontinued: true,
    generationNote: 'Hero Honda era commuter model succeeded by the Passion Pro in 2010.',
  },
  {
    id: 'hero-passion-pro',
    slug: 'hero-passion-pro',
    brand: 'Hero',
    modelName: 'Passion Pro',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: '100cc Drum / Disc', startYear: 2009, endYear: 2018 },
      { name: 'i3S', startYear: 2016, endYear: 2021 },
      { name: '110cc BS4 / BS6', startYear: 2018, endYear: 2021 },
    ],
    aliases: ['Hero Honda Passion Pro', 'Passion Pro 110', 'Passion Pro TR'],
    discontinued: false,
    popular: true,
    generationNote: 'Sold in 100cc form from 2009 and upgraded to a 110cc engine in 2018.',
  },
  {
    id: 'hero-passion-xpro',
    slug: 'hero-passion-xpro',
    brand: 'Hero',
    modelName: 'Passion XPro',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2012,
    endYear: 2019,
    variants: [
      { name: 'Drum / Disc', startYear: 2012, endYear: 2019 },
      { name: 'i3S 110cc', startYear: 2018, endYear: 2019 },
    ],
    aliases: ['Passion X Pro', 'Hero Passion XPro 110'],
    discontinued: true,
    generationNote: '110cc styled Passion line sold from 2012 until BS4 phase-out.',
  },
  {
    id: 'hero-hf-deluxe',
    slug: 'hero-hf-deluxe',
    brand: 'Hero',
    modelName: 'HF Deluxe',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'CD Deluxe (Hero Honda era)', startYear: 2009, endYear: 2012 },
      { name: 'HF Deluxe Kick / Self', startYear: 2012, endYear: 2021 },
      { name: 'HF Deluxe Eco / i3S', startYear: 2014, endYear: 2021 },
    ],
    aliases: ['Hero Honda CD Deluxe', 'CD Deluxe', 'HF Deluxe Eco'],
    discontinued: false,
    popular: true,
    generationNote: 'Originally sold as Hero Honda CD Deluxe before being rebranded as Hero HF Deluxe in 2012.',
  },
  {
    id: 'hero-hf-dawn',
    slug: 'hero-hf-dawn',
    brand: 'Hero',
    modelName: 'HF Dawn',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2019,
    variants: [
      { name: 'CD Dawn (Hero Honda era)', startYear: 2009, endYear: 2012 },
      { name: 'HF Dawn Standard', startYear: 2012, endYear: 2019 },
    ],
    aliases: ['Hero Honda CD Dawn', 'CD Dawn'],
    discontinued: true,
    generationNote: 'Entry-level Hero commuter originally named CD Dawn before transitioning to HF Dawn.',
  },
  {
    id: 'hero-glamour',
    slug: 'hero-glamour',
    brand: 'Hero',
    modelName: 'Glamour',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Carb Drum / Disc', startYear: 2009, endYear: 2019 },
      { name: 'Glamour i3S / BS6', startYear: 2017, endYear: 2021 },
    ],
    aliases: ['Hero Honda Glamour', 'Glamour 125'],
    discontinued: false,
    generationNote: '125cc executive commuter spanning carburetted and BS6 fuel-injected generations.',
  },
  {
    id: 'hero-glamour-fi',
    slug: 'hero-glamour-fi',
    brand: 'Hero',
    modelName: 'Glamour FI',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Programmed FI (BS3/BS4)', startYear: 2009, endYear: 2019 },
      { name: 'BS6 Programmed FI', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Hero Honda Glamour PGM-FI', 'Glamour Programmed FI'],
    discontinued: false,
    generationNote: 'One of India’s earliest fuel-injected 125cc commuters, offered continuously across 2009–2021.',
  },
  {
    id: 'hero-hunk',
    slug: 'hero-hunk',
    brand: 'Hero',
    modelName: 'Hunk',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2017,
    variants: [
      { name: 'Single Disc', startYear: 2009, endYear: 2017 },
      { name: 'Double Disc', startYear: 2011, endYear: 2017 },
    ],
    aliases: ['Hero Honda Hunk', 'Hunk 150'],
    discontinued: true,
    generationNote: '150cc muscular commuter motorcycle sold from the Hero Honda era until 2017.',
  },
  {
    id: 'hero-xtreme',
    slug: 'hero-xtreme',
    brand: 'Hero',
    modelName: 'Xtreme',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'CBZ Xtreme (150cc)', startYear: 2009, endYear: 2014 },
      { name: 'Xtreme 200R / 200S', startYear: 2018, endYear: 2021 },
      { name: 'Xtreme 160R', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Hero Honda CBZ Xtreme', 'CBZ Xtreme', 'Xtreme 150', 'Xtreme 160R', 'Xtreme 200R'],
    discontinued: false,
    generationNote: 'Evolved from Hero Honda CBZ Xtreme (150cc) to Xtreme 200R (2018) and Xtreme 160R (2020).',
  },
  {
    id: 'hero-xtreme-sports',
    slug: 'hero-xtreme-sports',
    brand: 'Hero',
    modelName: 'Xtreme Sports',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2015,
    endYear: 2019,
    variants: [
      { name: 'Single Disc', startYear: 2015, endYear: 2019 },
      { name: 'Double Disc', startYear: 2015, endYear: 2019 },
    ],
    aliases: ['Hero Xtreme Sports 150'],
    discontinued: true,
    generationNote: 'Higher-output 150cc Xtreme variant sold between 2015 and 2019.',
  },
  {
    id: 'hero-karizma',
    slug: 'hero-karizma',
    brand: 'Hero',
    modelName: 'Karizma',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2016,
    variants: [
      { name: 'Karizma R (Hero Honda era)', startYear: 2009, endYear: 2013 },
      { name: 'Karizma R (Restyled)', startYear: 2014, endYear: 2016 },
    ],
    aliases: ['Hero Honda Karizma', 'Karizma R', 'Karizma 223'],
    discontinued: true,
    generationNote: '223cc semi-faired sport-tourer sold as Karizma R until mid-2010s.',
  },
  {
    id: 'hero-karizma-zmr',
    slug: 'hero-karizma-zmr',
    brand: 'Hero',
    modelName: 'Karizma ZMR',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2019,
    variants: [
      { name: 'ZMR PGM-FI (1st Gen)', startYear: 2009, endYear: 2013 },
      { name: 'ZMR Dual-Headlamp', startYear: 2014, endYear: 2019 },
    ],
    aliases: ['Hero Honda Karizma ZMR', 'ZMR 223'],
    discontinued: true,
    generationNote: 'Full-faired fuel-injected Karizma launched in late 2009 and discontinued before BS6.',
  },
  {
    id: 'hero-impulse',
    slug: 'hero-impulse',
    brand: 'Hero',
    modelName: 'Impulse',
    vehicleType: 'Bike',
    subCategory: 'Adventure / Dual-Sport',
    startYear: 2011,
    endYear: 2016,
    variants: [{ name: '150cc Dual-Sport', startYear: 2011, endYear: 2016 }],
    aliases: ['Hero Impulse 150'],
    discontinued: true,
    generationNote: 'India’s early 150cc on/off-road motorcycle sold from 2011 to 2016.',
  },
  {
    id: 'hero-achiever',
    slug: 'hero-achiever',
    brand: 'Hero',
    modelName: 'Achiever',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2019,
    variants: [
      { name: 'Achiever 150 (BS3)', startYear: 2009, endYear: 2015 },
      { name: 'Achiever 150 i3S (BS4)', startYear: 2016, endYear: 2019 },
    ],
    aliases: ['Hero Honda Achiever', 'Achiever 150'],
    discontinued: true,
    generationNote: '150cc commuter motorcycle discontinued ahead of BS6 norms.',
  },
  {
    id: 'hero-maestro',
    slug: 'hero-maestro',
    brand: 'Hero',
    modelName: 'Maestro',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2012,
    endYear: 2017,
    variants: [{ name: 'Maestro 110', startYear: 2012, endYear: 2017 }],
    aliases: ['Hero Maestro 110'],
    discontinued: true,
    generationNote: 'First-generation Hero 110cc scooter introduced in 2012 and superseded by Maestro Edge.',
  },
  {
    id: 'hero-maestro-edge',
    slug: 'hero-maestro-edge',
    brand: 'Hero',
    modelName: 'Maestro Edge',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'Maestro Edge 110', startYear: 2015, endYear: 2021 },
      { name: 'Maestro Edge 125', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Maestro Edge 110', 'Maestro Edge 125'],
    discontinued: false,
    generationNote: 'Launched in 2015 in 110cc form, joined by Maestro Edge 125 in 2019.',
  },
  {
    id: 'hero-pleasure',
    slug: 'hero-pleasure',
    brand: 'Hero',
    modelName: 'Pleasure',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Pleasure 100cc', startYear: 2009, endYear: 2019 },
      { name: 'Pleasure Plus 110', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Hero Honda Pleasure', 'Pleasure+', 'Pleasure Plus'],
    discontinued: false,
    popular: true,
    generationNote: 'Lightweight scooter sold since the Hero Honda era; updated to Pleasure Plus 110 in 2019.',
  },
  {
    id: 'hero-duet',
    slug: 'hero-duet',
    brand: 'Hero',
    modelName: 'Duet',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2015,
    endYear: 2019,
    variants: [
      { name: 'Duet LX', startYear: 2015, endYear: 2019 },
      { name: 'Duet VX', startYear: 2015, endYear: 2019 },
    ],
    aliases: ['Hero Duet 110'],
    discontinued: true,
    generationNote: 'Metal-body 110cc family scooter sold from 2015 to 2019.',
  },

  // --------------------------------------------------------------------------
  // 2. HONDA
  // --------------------------------------------------------------------------
  {
    id: 'honda-activa',
    slug: 'honda-activa',
    brand: 'Honda',
    modelName: 'Activa (110cc / 2nd Gen)',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2015,
    variants: [
      { name: 'Activa 110 (New Gen)', startYear: 2009, endYear: 2014 },
      { name: 'Activa-i (Fibre Body)', startYear: 2013, endYear: 2015 },
    ],
    aliases: ['Honda Activa 2G', 'Activa 110', 'Activa Old Model', 'Activa-i'],
    discontinued: true,
    popular: true,
    priorityDetailPath: '/scooty-scrapping/honda-activa',
    generationNote: '2009–2014 110cc steel-body Activa generation preceding Activa 3G.',
  },
  {
    id: 'honda-activa-3g',
    slug: 'honda-activa-3g',
    brand: 'Honda',
    modelName: 'Activa 3G',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2015,
    endYear: 2017,
    variants: [{ name: 'Activa 3G Standard', startYear: 2015, endYear: 2017 }],
    aliases: ['Honda Activa 3G', 'Activa 3 G'],
    discontinued: true,
    popular: true,
    priorityDetailPath: '/scooty-scrapping/honda-activa',
    generationNote: 'Third-generation 110cc Activa sold from 2015 until the 4G BS4 update in early 2017.',
  },
  {
    id: 'honda-activa-4g',
    slug: 'honda-activa-4g',
    brand: 'Honda',
    modelName: 'Activa 4G',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2017,
    endYear: 2018,
    variants: [{ name: 'Activa 4G BS4', startYear: 2017, endYear: 2018 }],
    aliases: ['Honda Activa 4G', 'Activa 4 G'],
    discontinued: true,
    priorityDetailPath: '/scooty-scrapping/honda-activa',
    generationNote: 'BS4-compliant 110cc Activa sold in 2017–2018 with AHO headlamp.',
  },
  {
    id: 'honda-activa-5g',
    slug: 'honda-activa-5g',
    brand: 'Honda',
    modelName: 'Activa 5G',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2018,
    endYear: 2020,
    variants: [
      { name: 'STD', startYear: 2018, endYear: 2020 },
      { name: 'DLX', startYear: 2018, endYear: 2020 },
    ],
    aliases: ['Honda Activa 5G', 'Activa 5 G'],
    discontinued: true,
    priorityDetailPath: '/scooty-scrapping/honda-activa',
    generationNote: 'Fifth-generation Activa with LED headlamp sold from 2018 until BS6 Activa 6G arrived in 2020.',
  },
  {
    id: 'honda-activa-6g',
    slug: 'honda-activa-6g',
    brand: 'Honda',
    modelName: 'Activa 6G',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2020,
    endYear: 2021,
    variants: [
      { name: 'STD BS6', startYear: 2020, endYear: 2021 },
      { name: 'DLX BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Honda Activa 6G', 'Activa BS6'],
    discontinued: false,
    priorityDetailPath: '/scooty-scrapping/honda-activa',
    generationNote: 'BS6 fuel-injected Activa launched in January 2020 with telescopic front forks.',
  },
  {
    id: 'honda-activa-125',
    slug: 'honda-activa-125',
    brand: 'Honda',
    modelName: 'Activa 125',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'Drum / Standard', startYear: 2014, endYear: 2021 },
      { name: 'Alloy / Disc Deluxe', startYear: 2014, endYear: 2021 },
      { name: 'BS6 FI', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Honda Activa 125cc'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/scooty-scrapping/honda-activa',
    generationNote: 'Launched in 2014; became Honda’s first BS6 two-wheeler in India in late 2019.',
  },
  {
    id: 'honda-dio',
    slug: 'honda-dio',
    brand: 'Honda',
    modelName: 'Dio',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Dio 102cc (Old Gen)', startYear: 2009, endYear: 2011 },
      { name: 'Dio 110cc HET', startYear: 2012, endYear: 2019 },
      { name: 'Dio DLX / BS6', startYear: 2018, endYear: 2021 },
    ],
    aliases: ['Honda Dio 110', 'Dio Scooty'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/scooty-scrapping/honda-dio',
    generationNote: 'Sporty fibre-body moto-scooter upgraded from 102cc to 110cc in 2012 and BS6 in 2020.',
  },
  {
    id: 'honda-aviator',
    slug: 'honda-aviator',
    brand: 'Honda',
    modelName: 'Aviator',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2019,
    variants: [
      { name: 'Standard Drum', startYear: 2009, endYear: 2019 },
      { name: 'Deluxe Disc', startYear: 2009, endYear: 2019 },
    ],
    aliases: ['Honda Aviator 110'],
    discontinued: true,
    generationNote: 'Tall-stance 110cc Honda scooter discontinued ahead of BS6 norms.',
  },
  {
    id: 'honda-shine',
    slug: 'honda-shine',
    brand: 'Honda',
    modelName: 'Shine',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'CB Shine Kick / Self Drum', startYear: 2009, endYear: 2019 },
      { name: 'CB Shine Disc / CBS', startYear: 2009, endYear: 2019 },
      { name: 'Shine BS6 5-Speed', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Honda CB Shine', 'Shine 125', 'CB Shine 125'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/bike-scrapping/honda-shine',
    generationNote: 'India’s top-selling 125cc commuter; transitioned from 4-speed CB Shine to 5-speed Shine BS6 in 2020.',
  },
  {
    id: 'honda-cb-shine-sp',
    slug: 'honda-cb-shine-sp',
    brand: 'Honda',
    modelName: 'CB Shine SP',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2015,
    endYear: 2019,
    variants: [
      { name: 'Drum', startYear: 2015, endYear: 2019 },
      { name: 'Disc / CBS', startYear: 2015, endYear: 2019 },
    ],
    aliases: ['Shine SP', 'Honda Shine SP 125'],
    discontinued: true,
    priorityDetailPath: '/bike-scrapping/honda-shine',
    generationNote: '5-speed restyled Shine launched in late 2015; replaced by SP 125 BS6 in late 2019.',
  },
  {
    id: 'honda-sp-125',
    slug: 'honda-sp-125',
    brand: 'Honda',
    modelName: 'SP 125',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2019,
    endYear: 2021,
    variants: [
      { name: 'Drum BS6', startYear: 2019, endYear: 2021 },
      { name: 'Disc BS6', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Honda SP125', 'SP 125 BS6'],
    discontinued: false,
    generationNote: 'Launched in late 2019 as the BS6 successor to CB Shine SP.',
  },
  {
    id: 'honda-unicorn-150',
    slug: 'honda-unicorn-150',
    brand: 'Honda',
    modelName: 'Unicorn / Unicorn 150',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2019,
    variants: [
      { name: 'CB Unicorn 150', startYear: 2009, endYear: 2019 },
      { name: 'CB Unicorn Dazzler', startYear: 2010, endYear: 2013 },
    ],
    aliases: ['CB Unicorn 150', 'Honda Unicorn', 'Unicorn Dazzler'],
    discontinued: true,
    popular: true,
    generationNote: 'Classic 150cc monoshock commuter sold through 2019 before moving to the 160cc BS6 Unicorn.',
  },
  {
    id: 'honda-unicorn-160',
    slug: 'honda-unicorn-160',
    brand: 'Honda',
    modelName: 'Unicorn 160',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'CB Unicorn 160 STD / CBS', startYear: 2014, endYear: 2019 },
      { name: 'Unicorn BS6 (162cc)', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['CB Unicorn 160', 'Honda Unicorn BS6'],
    discontinued: false,
    generationNote: 'Introduced in late 2014 as CB Unicorn 160 and consolidated into the BS6 Unicorn 160 in 2020.',
  },
  {
    id: 'honda-cb-trigger',
    slug: 'honda-cb-trigger',
    brand: 'Honda',
    modelName: 'CB Trigger',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2013,
    endYear: 2015,
    variants: [
      { name: 'STD', startYear: 2013, endYear: 2015 },
      { name: 'DLX / CBS', startYear: 2013, endYear: 2015 },
    ],
    aliases: ['Honda Trigger 150'],
    discontinued: true,
    generationNote: '150cc street commuter sold between 2013 and 2015 prior to CB Hornet 160R.',
  },
  {
    id: 'honda-dream-yuga',
    slug: 'honda-dream-yuga',
    brand: 'Honda',
    modelName: 'Dream Yuga',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2012,
    endYear: 2019,
    variants: [{ name: '110cc Kick / Self', startYear: 2012, endYear: 2019 }],
    aliases: ['Honda Dream Yuga 110'],
    discontinued: true,
    generationNote: '110cc mass-market commuter produced from 2012 through the BS4 period.',
  },
  {
    id: 'honda-dream-neo',
    slug: 'honda-dream-neo',
    brand: 'Honda',
    modelName: 'Dream Neo',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2013,
    endYear: 2019,
    variants: [{ name: '110cc Kick / Self', startYear: 2013, endYear: 2019 }],
    aliases: ['Honda Dream Neo 110'],
    discontinued: true,
    generationNote: 'Entry 110cc Dream series commuter sold from 2013 to 2019.',
  },
  {
    id: 'honda-livo',
    slug: 'honda-livo',
    brand: 'Honda',
    modelName: 'Livo',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'Drum', startYear: 2015, endYear: 2021 },
      { name: 'Disc', startYear: 2015, endYear: 2021 },
    ],
    aliases: ['Honda Livo 110'],
    discontinued: false,
    generationNote: 'Styled 110cc commuter launched in 2015 and updated to BS6 in 2020.',
  },
  {
    id: 'honda-cbr-150r',
    slug: 'honda-cbr-150r',
    brand: 'Honda',
    modelName: 'CBR 150R',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2012,
    endYear: 2017,
    variants: [{ name: 'Standard / Repsol', startYear: 2012, endYear: 2017 }],
    aliases: ['Honda CBR150R'],
    discontinued: true,
    generationNote: 'Liquid-cooled faired 150cc motorcycle discontinued when BS4 took effect in 2017.',
  },
  {
    id: 'honda-cbr-250r',
    slug: 'honda-cbr-250r',
    brand: 'Honda',
    modelName: 'CBR 250R',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2011,
    endYear: 2019,
    variants: [
      { name: 'STD', startYear: 2011, endYear: 2019 },
      { name: 'C-ABS / Repsol', startYear: 2011, endYear: 2019 },
    ],
    aliases: ['Honda CBR250R'],
    discontinued: true,
    generationNote: 'Quarter-litre sport-tourer launched in 2011 and discontinued prior to BS6.',
  },
  {
    id: 'honda-cb-hornet-160r',
    slug: 'honda-cb-hornet-160r',
    brand: 'Honda',
    modelName: 'CB Hornet 160R',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2015,
    endYear: 2019,
    variants: [
      { name: 'STD / CBS', startYear: 2015, endYear: 2019 },
      { name: 'ABS', startYear: 2018, endYear: 2019 },
    ],
    aliases: ['Hornet 160R', 'Honda Hornet'],
    discontinued: true,
    generationNote: '160cc streetfighter sold from late 2015 to 2019; replaced by Hornet 2.0 in 2020.',
  },
  {
    id: 'honda-x-blade',
    slug: 'honda-x-blade',
    brand: 'Honda',
    modelName: 'X-Blade',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2018,
    endYear: 2021,
    variants: [
      { name: 'Single Disc / ABS', startYear: 2018, endYear: 2021 },
      { name: 'Double Disc BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Honda XBlade', 'X Blade 160'],
    discontinued: false,
    generationNote: 'Sharp-styled 160cc motorcycle introduced in 2018.',
  },
  {
    id: 'honda-cb-twister',
    slug: 'honda-cb-twister',
    brand: 'Honda',
    modelName: 'Twister',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2015,
    variants: [{ name: 'CB Twister Kick / Self / Disc', startYear: 2009, endYear: 2015 }],
    aliases: ['Honda CB Twister', 'CB Twister 110'],
    discontinued: true,
    generationNote: '110cc sporty commuter launched in late 2009 and discontinued in 2015.',
  },
  {
    id: 'honda-cbf-stunner',
    slug: 'honda-cbf-stunner',
    brand: 'Honda',
    modelName: 'Stunner',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2014,
    variants: [
      { name: 'CBF Stunner Carb', startYear: 2009, endYear: 2014 },
      { name: 'CBF Stunner PGM-FI', startYear: 2009, endYear: 2013 },
    ],
    aliases: ['Honda CBF Stunner', 'Stunner 125'],
    discontinued: true,
    generationNote: 'Half-faired 125cc motorcycle sold through 2014.',
  },
  {
    id: 'honda-grazia',
    slug: 'honda-grazia',
    brand: 'Honda',
    modelName: 'Grazia',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2017,
    endYear: 2021,
    variants: [
      { name: 'STD / Alloy / DLX', startYear: 2017, endYear: 2021 },
      { name: 'Grazia 125 BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Honda Grazia 125'],
    discontinued: false,
    generationNote: 'Sporty 125cc scooter launched in late 2017.',
  },

  // --------------------------------------------------------------------------
  // 3. BAJAJ
  // --------------------------------------------------------------------------
  {
    id: 'bajaj-pulsar-135-ls',
    slug: 'bajaj-pulsar-135-ls',
    brand: 'Bajaj',
    modelName: 'Pulsar 135 LS',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2018,
    variants: [{ name: '135 LS (Light Sport)', startYear: 2009, endYear: 2018 }],
    aliases: ['Pulsar 135', 'Bajaj Pulsar 135LS'],
    discontinued: true,
    generationNote: '4-valve 135cc Pulsar introduced in late 2009 and discontinued in 2018.',
  },
  {
    id: 'bajaj-pulsar-150',
    slug: 'bajaj-pulsar-150',
    brand: 'Bajaj',
    modelName: 'Pulsar 150',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'UG4 / UG4.5 Classic', startYear: 2009, endYear: 2018 },
      { name: 'Pulsar 150 Twin Disc', startYear: 2018, endYear: 2021 },
      { name: 'Pulsar 150 Neon', startYear: 2018, endYear: 2021 },
      { name: 'Pulsar 150 BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Bajaj Pulsar 150 DTS-i', 'Pulsar 150 Neon', 'Pulsar 150 Twin Disc'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/bike-scrapping/bajaj-pulsar-150',
    generationNote: 'Continuous production across 2009–2021 spanning UG4, BS4 Twin Disc/Neon, and BS6 generations.',
  },
  {
    id: 'bajaj-pulsar-180',
    slug: 'bajaj-pulsar-180',
    brand: 'Bajaj',
    modelName: 'Pulsar 180',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Pulsar 180 UG4 / BS4', startYear: 2009, endYear: 2019 },
      { name: 'Pulsar 180F Neon', startYear: 2019, endYear: 2021 },
      { name: 'Pulsar 180 Dagger Edge BS6', startYear: 2021, endYear: 2021 },
    ],
    aliases: ['Pulsar 180 DTS-i', 'Pulsar 180F'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/bike-scrapping/bajaj-pulsar-180',
    generationNote: 'Naked 180cc Pulsar until 2019, offered as semi-faired 180F in 2019–2020 and naked BS6 in 2021.',
  },
  {
    id: 'bajaj-pulsar-200',
    slug: 'bajaj-pulsar-200',
    brand: 'Bajaj',
    modelName: 'Pulsar 200 (DTS-i)',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2010,
    variants: [{ name: '200 DTS-i Oil-Cooled', startYear: 2009, endYear: 2010 }],
    aliases: ['Old Pulsar 200', 'Bajaj Pulsar 200 Oil Cooled'],
    discontinued: true,
    generationNote: 'Original oil-cooled Pulsar 200 discontinued in 2009/2010 as Pulsar 220F took over.',
  },
  {
    id: 'bajaj-pulsar-200ns',
    slug: 'bajaj-pulsar-200ns',
    brand: 'Bajaj',
    modelName: 'Pulsar 200NS',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2012,
    endYear: 2015,
    variants: [{ name: '200NS BS3', startYear: 2012, endYear: 2015 }],
    aliases: ['NS 200 Old', 'Bajaj 200NS'],
    discontinued: true,
    generationNote: 'Original 200NS badge sold 2012–2015 before relaunching as Pulsar NS200 in 2017.',
  },
  {
    id: 'bajaj-pulsar-ns200',
    slug: 'bajaj-pulsar-ns200',
    brand: 'Bajaj',
    modelName: 'Pulsar NS200',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2017,
    endYear: 2021,
    variants: [
      { name: 'NS200 BS4 / ABS', startYear: 2017, endYear: 2019 },
      { name: 'NS200 FI BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['NS 200', 'Bajaj Pulsar NS 200'],
    discontinued: false,
    popular: true,
    generationNote: 'Relaunched in 2017 with BS4 compliance and updated to FI BS6 in 2020.',
  },
  {
    id: 'bajaj-pulsar-ns160',
    slug: 'bajaj-pulsar-ns160',
    brand: 'Bajaj',
    modelName: 'Pulsar NS160',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2017,
    endYear: 2021,
    variants: [
      { name: 'Single Disc / Twin Disc', startYear: 2017, endYear: 2019 },
      { name: 'BS6 ABS', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['NS 160', 'Pulsar NS 160'],
    discontinued: false,
    generationNote: 'Oil-cooled 160cc perimeter-frame streetfighter launched in 2017.',
  },
  {
    id: 'bajaj-pulsar-220f',
    slug: 'bajaj-pulsar-220f',
    brand: 'Bajaj',
    modelName: 'Pulsar 220F',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: '220 DTS-Fi / 220F Carb', startYear: 2009, endYear: 2019 },
      { name: '220S Streetfighter', startYear: 2010, endYear: 2011 },
      { name: '220F ABS / BS6', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Pulsar 220', 'Bajaj 220F', 'Pulsar 220S'],
    discontinued: false,
    popular: true,
    generationNote: 'Iconic semi-faired 220cc Pulsar produced continuously from 2009 through 2021.',
  },
  {
    id: 'bajaj-pulsar-rs200',
    slug: 'bajaj-pulsar-rs200',
    brand: 'Bajaj',
    modelName: 'Pulsar RS200',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'Non-ABS / Single-Channel ABS', startYear: 2015, endYear: 2019 },
      { name: 'Dual-Channel ABS BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['RS 200', 'Bajaj RS200'],
    discontinued: false,
    generationNote: 'Full-faired liquid-cooled Pulsar launched in March 2015.',
  },
  {
    id: 'bajaj-discover-100',
    slug: 'bajaj-discover-100',
    brand: 'Bajaj',
    modelName: 'Discover 100',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2015,
    variants: [
      { name: 'Discover 100 DTS-Si', startYear: 2009, endYear: 2014 },
      { name: 'Discover 100T / 100M', startYear: 2013, endYear: 2015 },
    ],
    aliases: ['Discover 100T', 'Discover 100M', 'Bajaj Discover 100cc'],
    discontinued: true,
    generationNote: 'High-mileage 100cc Discover family discontinued in 2015.',
  },
  {
    id: 'bajaj-discover-125',
    slug: 'bajaj-discover-125',
    brand: 'Bajaj',
    modelName: 'Discover 125',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2019,
    variants: [
      { name: 'Discover 125 DTS-i', startYear: 2009, endYear: 2019 },
      { name: 'Discover 125 ST / 125M', startYear: 2012, endYear: 2016 },
    ],
    aliases: ['Discover 125ST', 'Discover 125M', 'Bajaj Discover'],
    discontinued: true,
    popular: true,
    generationNote: '125cc Discover range including ST and M variants, phased out before BS6.',
  },
  {
    id: 'bajaj-discover-150',
    slug: 'bajaj-discover-150',
    brand: 'Bajaj',
    modelName: 'Discover 150',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2010,
    endYear: 2016,
    variants: [
      { name: 'Discover 150 DTS-i', startYear: 2010, endYear: 2013 },
      { name: 'Discover 150S / 150F', startYear: 2014, endYear: 2016 },
    ],
    aliases: ['Discover 150F', 'Discover 150S'],
    discontinued: true,
    generationNote: '150cc Discover commuter including semi-faired 150F variant, discontinued in 2016.',
  },
  {
    id: 'bajaj-platina-100',
    slug: 'bajaj-platina-100',
    brand: 'Bajaj',
    modelName: 'Platina 100',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Platina 100 / 125 DTS-Si', startYear: 2009, endYear: 2014 },
      { name: 'Platina 100 ES Comfortec', startYear: 2015, endYear: 2021 },
      { name: 'Platina 100 KS / BS6', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Bajaj Platina', 'Platina 100 ES', 'Platina Comfortec'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/bike-scrapping/bajaj-platina-100',
    generationNote: 'Long-running mileage commuter produced continuously across 2009–2021.',
  },
  {
    id: 'bajaj-platina-110',
    slug: 'bajaj-platina-110',
    brand: 'Bajaj',
    modelName: 'Platina 110',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2018,
    endYear: 2021,
    variants: [
      { name: 'Platina 110 CBS', startYear: 2018, endYear: 2020 },
      { name: 'Platina 110 H-Gear / ABS', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Platina 110 H-Gear', 'Platina H Gear'],
    discontinued: false,
    generationNote: 'Introduced in late 2018, joined by 5-speed H-Gear in 2019.',
  },
  {
    id: 'bajaj-ct100',
    slug: 'bajaj-ct100',
    brand: 'Bajaj',
    modelName: 'CT100',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'CT100B / Spoke / Alloy', startYear: 2015, endYear: 2020 },
      { name: 'CT100 KS / ES BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Bajaj CT 100', 'CT100B'],
    discontinued: false,
    generationNote: 'Relaunched in India in 2015 as an entry-level utility commuter.',
  },
  {
    id: 'bajaj-ct110',
    slug: 'bajaj-ct110',
    brand: 'Bajaj',
    modelName: 'CT110',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2019,
    endYear: 2021,
    variants: [
      { name: 'KS / ES', startYear: 2019, endYear: 2021 },
      { name: 'CT110X', startYear: 2021, endYear: 2021 },
    ],
    aliases: ['Bajaj CT 110', 'CT110X'],
    discontinued: false,
    generationNote: 'Launched in 2019 as a ruggedised 115cc commuter.',
  },
  {
    id: 'bajaj-avenger-150',
    slug: 'bajaj-avenger-150',
    brand: 'Bajaj',
    modelName: 'Avenger 150',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2015,
    endYear: 2018,
    variants: [{ name: 'Avenger Street 150', startYear: 2015, endYear: 2018 }],
    aliases: ['Avenger Street 150'],
    discontinued: true,
    generationNote: 'Entry cruiser sold from late 2015 to early 2018 before Avenger Street 180/160.',
  },
  {
    id: 'bajaj-avenger-160',
    slug: 'bajaj-avenger-160',
    brand: 'Bajaj',
    modelName: 'Avenger 160',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2019,
    endYear: 2021,
    variants: [{ name: 'Avenger Street 160 ABS', startYear: 2019, endYear: 2021 }],
    aliases: ['Avenger Street 160'],
    discontinued: false,
    generationNote: 'Launched in 2019 with single-channel ABS to replace the 180 Street.',
  },
  {
    id: 'bajaj-avenger-180',
    slug: 'bajaj-avenger-180',
    brand: 'Bajaj',
    modelName: 'Avenger 180',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2018,
    endYear: 2019,
    variants: [{ name: 'Avenger Street 180', startYear: 2018, endYear: 2019 }],
    aliases: ['Avenger Street 180'],
    discontinued: true,
    generationNote: 'Short-run 180cc cruiser sold in 2018–2019.',
  },
  {
    id: 'bajaj-avenger-200',
    slug: 'bajaj-avenger-200',
    brand: 'Bajaj',
    modelName: 'Avenger 200',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2009,
    endYear: 2010,
    variants: [{ name: 'Avenger 200 DTS-i', startYear: 2009, endYear: 2010 }],
    aliases: ['Bajaj Avenger 200 Oil Cooled'],
    discontinued: true,
    generationNote: 'Early oil-cooled Avenger 200 replaced by the Avenger 220 in late 2010.',
  },
  {
    id: 'bajaj-avenger-220',
    slug: 'bajaj-avenger-220',
    brand: 'Bajaj',
    modelName: 'Avenger 220',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2010,
    endYear: 2021,
    variants: [
      { name: 'Avenger 220 DTS-i', startYear: 2010, endYear: 2015 },
      { name: 'Avenger Cruise 220', startYear: 2015, endYear: 2021 },
      { name: 'Avenger Street 220', startYear: 2015, endYear: 2020 },
    ],
    aliases: ['Avenger Cruise 220', 'Avenger Street 220'],
    discontinued: false,
    popular: true,
    generationNote: 'Launched in 2010 and split into Cruise 220 and Street 220 trims in late 2015.',
  },
  {
    id: 'bajaj-dominar-400',
    slug: 'bajaj-dominar-400',
    brand: 'Bajaj',
    modelName: 'Dominar 400',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2016,
    endYear: 2021,
    variants: [
      { name: 'Dominar 400 (1st Gen)', startYear: 2016, endYear: 2018 },
      { name: 'Dominar 400 UG / BS6', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Bajaj Dominar', 'Dominar 400 UG'],
    discontinued: false,
    generationNote: 'Launched in December 2016; received USD forks and DOHC engine update in 2019.',
  },

  // --------------------------------------------------------------------------
  // 4. TVS
  // --------------------------------------------------------------------------
  {
    id: 'tvs-apache-rtr-160',
    slug: 'tvs-apache-rtr-160',
    brand: 'TVS',
    modelName: 'Apache RTR 160',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'RTR 160 2V (Single / Rear Disc)', startYear: 2009, endYear: 2021 },
      { name: 'RTR 160 Hyper Edge / BS4', startYear: 2011, endYear: 2019 },
      { name: 'RTR 160 2V BS6 ABS', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['TVS Apache 160', 'Apache 160 2V', 'RTR 160'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/bike-scrapping/tvs-apache-rtr-160',
    generationNote: '2-valve Apache RTR 160 produced across 2009–2021 alongside the 4V sibling from 2018.',
  },
  {
    id: 'tvs-apache-rtr-160-4v',
    slug: 'tvs-apache-rtr-160-4v',
    brand: 'TVS',
    modelName: 'Apache RTR 160 4V',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2018,
    endYear: 2021,
    variants: [
      { name: 'Carb / EFI BS4', startYear: 2018, endYear: 2019 },
      { name: 'BS6 Drum / Disc', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Apache 160 4V', 'RTR 160 4V'],
    discontinued: false,
    priorityDetailPath: '/bike-scrapping/tvs-apache-rtr-160',
    generationNote: '4-valve oil-cooled Apache 160 introduced in March 2018.',
  },
  {
    id: 'tvs-apache-rtr-180',
    slug: 'tvs-apache-rtr-180',
    brand: 'TVS',
    modelName: 'Apache RTR 180',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Standard', startYear: 2009, endYear: 2018 },
      { name: 'ABS / BS6', startYear: 2011, endYear: 2021 },
    ],
    aliases: ['TVS Apache 180', 'RTR 180 ABS'],
    discontinued: false,
    popular: true,
    generationNote: 'Launched in 2009; offered India’s earliest mass-market bike ABS option from 2011.',
  },
  {
    id: 'tvs-apache-rtr-200-4v',
    slug: 'tvs-apache-rtr-200-4v',
    brand: 'TVS',
    modelName: 'Apache RTR 200 4V',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2016,
    endYear: 2021,
    variants: [
      { name: 'Carb / FI Race Edition', startYear: 2016, endYear: 2019 },
      { name: 'BS6 Ride Modes / ABS', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Apache 200', 'RTR 200 4V'],
    discontinued: false,
    generationNote: 'Launched in 2016 with Race Edition 2.0 update in 2018 and BS6 in 2020.',
  },
  {
    id: 'tvs-apache-rr-310',
    slug: 'tvs-apache-rr-310',
    brand: 'TVS',
    modelName: 'Apache RR 310',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2017,
    endYear: 2021,
    variants: [
      { name: 'BS4 Dual-Channel ABS', startYear: 2017, endYear: 2019 },
      { name: 'BS6 Ride-by-Wire', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['RR 310', 'Apache 310'],
    discontinued: false,
    generationNote: 'Flagship faired TVS motorcycle launched in December 2017.',
  },
  {
    id: 'tvs-star-city',
    slug: 'tvs-star-city',
    brand: 'TVS',
    modelName: 'Star City',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2014,
    variants: [{ name: 'Star City 110', startYear: 2009, endYear: 2014 }],
    aliases: ['TVS Star City 110'],
    discontinued: true,
    generationNote: '110cc commuter succeeded by Star City Plus in 2014.',
  },
  {
    id: 'tvs-star-city-plus',
    slug: 'tvs-star-city-plus',
    brand: 'TVS',
    modelName: 'Star City Plus',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'Drum / Special Edition', startYear: 2014, endYear: 2021 },
      { name: 'BS6 Disc / Drum', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Star City+', 'TVS Star City+'],
    discontinued: false,
    generationNote: 'Launched in 2014 and updated continuously through BS6.',
  },
  {
    id: 'tvs-sport',
    slug: 'tvs-sport',
    brand: 'TVS',
    modelName: 'Sport',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: '100cc Kick / Electric Start', startYear: 2009, endYear: 2019 },
      { name: '110cc BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['TVS Star Sport', 'TVS Sport 100', 'TVS Sport 110'],
    discontinued: false,
    generationNote: 'Entry commuter produced from 2009 to 2021; moved to 110cc for BS6 in 2020.',
  },
  {
    id: 'tvs-radeon',
    slug: 'tvs-radeon',
    brand: 'TVS',
    modelName: 'Radeon',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2018,
    endYear: 2021,
    variants: [
      { name: 'Base Drum', startYear: 2018, endYear: 2021 },
      { name: 'Commuter of the Year / Disc', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['TVS Radeon 110'],
    discontinued: false,
    generationNote: 'Classic-styled 110cc commuter introduced in August 2018.',
  },
  {
    id: 'tvs-victor',
    slug: 'tvs-victor',
    brand: 'TVS',
    modelName: 'Victor',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2016,
    endYear: 2019,
    variants: [
      { name: 'Drum / Disc 110cc', startYear: 2016, endYear: 2019 },
      { name: 'Premium Edition', startYear: 2017, endYear: 2019 },
    ],
    aliases: ['TVS Victor 110', 'New Victor'],
    discontinued: true,
    generationNote: 'Revived 3-valve 110cc Victor sold between 2016 and 2019.',
  },
  {
    id: 'tvs-phoenix',
    slug: 'tvs-phoenix',
    brand: 'TVS',
    modelName: 'Phoenix',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2012,
    endYear: 2017,
    variants: [{ name: 'Phoenix 125 Drum / Disc', startYear: 2012, endYear: 2017 }],
    aliases: ['TVS Phoenix 125'],
    discontinued: true,
    generationNote: '125cc executive commuter discontinued around 2017.',
  },
  {
    id: 'tvs-xl-super',
    slug: 'tvs-xl-super',
    brand: 'TVS',
    modelName: 'XL Super',
    vehicleType: 'Scooty',
    subCategory: 'Moped',
    startYear: 2009,
    endYear: 2017,
    variants: [
      { name: 'XL Super 70cc', startYear: 2009, endYear: 2017 },
      { name: 'XL Super Heavy Duty', startYear: 2009, endYear: 2017 },
    ],
    aliases: ['TVS XL Super HD', 'TVS Moped 70cc'],
    discontinued: true,
    generationNote: '2-stroke utility moped phased out by 2017 in favour of the 4-stroke XL100.',
  },
  {
    id: 'tvs-xl100',
    slug: 'tvs-xl100',
    brand: 'TVS',
    modelName: 'XL100',
    vehicleType: 'Scooty',
    subCategory: 'Moped',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'Comfort', startYear: 2015, endYear: 2021 },
      { name: 'Heavy Duty / i-Touchstart', startYear: 2016, endYear: 2021 },
    ],
    aliases: ['TVS XL 100', 'XL 100 Heavy Duty'],
    discontinued: false,
    generationNote: '4-stroke 100cc utility moped launched in 2015.',
  },
  {
    id: 'tvs-scooty-pep',
    slug: 'tvs-scooty-pep',
    brand: 'TVS',
    modelName: 'Scooty Pep',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2012,
    variants: [{ name: 'Scooty Pep / Teenz', startYear: 2009, endYear: 2012 }],
    aliases: ['TVS Scooty Teenz', 'Scooty Pep Old'],
    discontinued: true,
    generationNote: 'Earlier Scooty Pep / Teenz trims consolidated into Scooty Pep Plus.',
  },
  {
    id: 'tvs-scooty-pep-plus',
    slug: 'tvs-scooty-pep-plus',
    brand: 'TVS',
    modelName: 'Scooty Pep Plus',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: '87.8cc Standard', startYear: 2009, endYear: 2019 },
      { name: 'Matte / Babelicious / BS6', startYear: 2018, endYear: 2021 },
    ],
    aliases: ['Scooty Pep+', 'TVS Pep Plus'],
    discontinued: false,
    popular: true,
    generationNote: 'Lightweight 87.8cc gearless scooter sold throughout 2009–2021.',
  },
  {
    id: 'tvs-scooty-zest',
    slug: 'tvs-scooty-zest',
    brand: 'TVS',
    modelName: 'Scooty Zest',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'Zest 110 Standard', startYear: 2014, endYear: 2021 },
      { name: 'Himalayan High / Matte', startYear: 2016, endYear: 2021 },
    ],
    aliases: ['Zest 110', 'TVS Zest'],
    discontinued: false,
    generationNote: '110cc Scooty launched in August 2014.',
  },
  {
    id: 'tvs-wego',
    slug: 'tvs-wego',
    brand: 'TVS',
    modelName: 'Wego',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2010,
    endYear: 2019,
    variants: [
      { name: 'Drum', startYear: 2010, endYear: 2019 },
      { name: 'Disc', startYear: 2014, endYear: 2019 },
    ],
    aliases: ['TVS Wego 110'],
    discontinued: true,
    generationNote: 'Metal-body 110cc scooter with 12-inch wheels sold 2010–2019.',
  },
  {
    id: 'tvs-jupiter',
    slug: 'tvs-jupiter',
    brand: 'TVS',
    modelName: 'Jupiter',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2013,
    endYear: 2021,
    variants: [
      { name: 'Standard / Sheet Metal', startYear: 2013, endYear: 2021 },
      { name: 'Classic Edition', startYear: 2017, endYear: 2021 },
      { name: 'Grande', startYear: 2018, endYear: 2020 },
    ],
    aliases: ['TVS Jupiter 110', 'Jupiter Classic'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/scooty-scrapping/tvs-jupiter',
    generationNote: 'Launched in September 2013; metal-body 110cc family scooter updated to BS6 in 2020.',
  },
  {
    id: 'tvs-jupiter-zx',
    slug: 'tvs-jupiter-zx',
    brand: 'TVS',
    modelName: 'Jupiter ZX',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'ZX Drum', startYear: 2015, endYear: 2021 },
      { name: 'ZX Disc / i-Touchstart', startYear: 2016, endYear: 2021 },
    ],
    aliases: ['TVS Jupiter ZX Disc'],
    discontinued: false,
    priorityDetailPath: '/scooty-scrapping/tvs-jupiter',
    generationNote: 'Higher-trim Jupiter ZX variant offered from 2015 onward.',
  },
  {
    id: 'tvs-ntorq-125',
    slug: 'tvs-ntorq-125',
    brand: 'TVS',
    modelName: 'NTORQ 125',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2018,
    endYear: 2021,
    variants: [
      { name: 'Drum / Disc', startYear: 2018, endYear: 2021 },
      { name: 'Race Edition / SuperSquad', startYear: 2019, endYear: 2021 },
      { name: 'Race XP', startYear: 2021, endYear: 2021 },
    ],
    aliases: ['TVS Ntorq', 'N Torq 125'],
    discontinued: false,
    popular: true,
    generationNote: 'Sporty 125cc connected scooter launched in February 2018.',
  },

  // --------------------------------------------------------------------------
  // 5. YAMAHA
  // --------------------------------------------------------------------------
  {
    id: 'yamaha-fz16',
    slug: 'yamaha-fz16',
    brand: 'Yamaha',
    modelName: 'FZ16',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2014,
    variants: [{ name: 'FZ16 Carburetted 153cc', startYear: 2009, endYear: 2014 }],
    aliases: ['Yamaha FZ 16', 'FZ-16', 'Old Yamaha FZ'],
    discontinued: true,
    popular: true,
    priorityDetailPath: '/bike-scrapping/yamaha-fz',
    generationNote: 'Original 153cc carburetted FZ16 replaced by the fuel-injected Version 2.0 in 2014.',
  },
  {
    id: 'yamaha-fz',
    slug: 'yamaha-fz',
    brand: 'Yamaha',
    modelName: 'FZ (FI V2.0 / V3.0)',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'FZ FI V2.0', startYear: 2014, endYear: 2018 },
      { name: 'FZ FI V3.0 ABS', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Yamaha FZ FI', 'FZ V2', 'FZ V3'],
    discontinued: false,
    priorityDetailPath: '/bike-scrapping/yamaha-fz',
    generationNote: '149cc Blue Core fuel-injected FZ line starting in 2014.',
  },
  {
    id: 'yamaha-fz-s',
    slug: 'yamaha-fz-s',
    brand: 'Yamaha',
    modelName: 'FZ-S',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2014,
    variants: [{ name: 'FZ-S Carburetted (V1)', startYear: 2009, endYear: 2014 }],
    aliases: ['Yamaha FZS', 'FZ S V1'],
    discontinued: true,
    popular: true,
    priorityDetailPath: '/bike-scrapping/yamaha-fzs',
    generationNote: 'Visor-equipped carburetted FZ-S sold from 2009 to 2014.',
  },
  {
    id: 'yamaha-fz-s-fi',
    slug: 'yamaha-fz-s-fi',
    brand: 'Yamaha',
    modelName: 'FZ-S FI',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'FZ-S FI V2.0 (Single / Rear Disc)', startYear: 2014, endYear: 2019 },
      { name: 'FZ-S FI V3.0 / Dark Knight / BS6', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Yamaha FZS FI', 'FZ-S V2', 'FZ-S V3', 'FZS 2016'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/bike-scrapping/yamaha-fzs',
    generationNote: 'Fuel-injected FZ-S launched in June 2014 (V2.0) and restyled in 2019 (V3.0).',
  },
  {
    id: 'yamaha-fz25',
    slug: 'yamaha-fz25',
    brand: 'Yamaha',
    modelName: 'FZ25',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2017,
    endYear: 2021,
    variants: [
      { name: 'FZ25 BS4 / ABS', startYear: 2017, endYear: 2019 },
      { name: 'FZ25 / FZS 25 BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Yamaha FZ 25', 'FZS 25'],
    discontinued: false,
    generationNote: '249cc oil-cooled streetfighter introduced in early 2017.',
  },
  {
    id: 'yamaha-fazer',
    slug: 'yamaha-fazer',
    brand: 'Yamaha',
    modelName: 'Fazer',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2014,
    variants: [{ name: 'Fazer 153cc Carb', startYear: 2009, endYear: 2014 }],
    aliases: ['Yamaha Fazer 150', 'Fazer V1'],
    discontinued: true,
    generationNote: 'Semi-faired touring sibling of the FZ16 sold from 2009 to 2014.',
  },
  {
    id: 'yamaha-fazer-fi',
    slug: 'yamaha-fazer-fi',
    brand: 'Yamaha',
    modelName: 'Fazer FI',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2014,
    endYear: 2019,
    variants: [
      { name: 'Fazer FI V2.0', startYear: 2014, endYear: 2019 },
      { name: 'Fazer 25', startYear: 2017, endYear: 2019 },
    ],
    aliases: ['Yamaha Fazer V2', 'Fazer 25'],
    discontinued: true,
    generationNote: 'Fuel-injected Fazer FI V2.0 and Fazer 25 discontinued ahead of BS6.',
  },
  {
    id: 'yamaha-sz',
    slug: 'yamaha-sz',
    brand: 'Yamaha',
    modelName: 'SZ',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2010,
    endYear: 2013,
    variants: [
      { name: 'SZ', startYear: 2010, endYear: 2012 },
      { name: 'SZ-X / SZ-S', startYear: 2010, endYear: 2013 },
    ],
    aliases: ['Yamaha SZ-X', 'Yamaha SZ 150'],
    discontinued: true,
    generationNote: '150cc commuter range launched in 2010.',
  },
  {
    id: 'yamaha-sz-r',
    slug: 'yamaha-sz-r',
    brand: 'Yamaha',
    modelName: 'SZ-R',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2010,
    endYear: 2014,
    variants: [{ name: 'SZ-R Disc', startYear: 2010, endYear: 2014 }],
    aliases: ['Yamaha SZR'],
    discontinued: true,
    generationNote: 'Disc-brake SZ commuter sold until SZ-RR V2.0 replaced it in 2014.',
  },
  {
    id: 'yamaha-sz-rr',
    slug: 'yamaha-sz-rr',
    brand: 'Yamaha',
    modelName: 'SZ-RR',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2013,
    endYear: 2019,
    variants: [
      { name: 'SZ-RR V1', startYear: 2013, endYear: 2014 },
      { name: 'SZ-RR V2.0 Blue Core', startYear: 2014, endYear: 2019 },
    ],
    aliases: ['Yamaha SZRR', 'SZ-RR V2'],
    discontinued: true,
    generationNote: '149cc Blue Core commuter discontinued prior to BS6.',
  },
  {
    id: 'yamaha-saluto',
    slug: 'yamaha-saluto',
    brand: 'Yamaha',
    modelName: 'Saluto',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2015,
    endYear: 2019,
    variants: [{ name: 'Saluto 125 Drum / Disc', startYear: 2015, endYear: 2019 }],
    aliases: ['Yamaha Saluto 125'],
    discontinued: true,
    generationNote: '125cc Blue Core commuter sold from 2015 until 2019.',
  },
  {
    id: 'yamaha-saluto-rx',
    slug: 'yamaha-saluto-rx',
    brand: 'Yamaha',
    modelName: 'Saluto RX',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2016,
    endYear: 2019,
    variants: [{ name: 'Saluto RX 110', startYear: 2016, endYear: 2019 }],
    aliases: ['Yamaha Saluto RX 110'],
    discontinued: true,
    generationNote: 'Lightweight 110cc commuter sold from 2016 to 2019.',
  },
  {
    id: 'yamaha-r15',
    slug: 'yamaha-r15',
    brand: 'Yamaha',
    modelName: 'R15 (V1 / S)',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2009,
    endYear: 2018,
    variants: [
      { name: 'YZF-R15 V1', startYear: 2009, endYear: 2011 },
      { name: 'YZF-R15S (Unibody Seat)', startYear: 2015, endYear: 2018 },
    ],
    aliases: ['YZF R15 V1', 'R15S', 'Yamaha R15'],
    discontinued: true,
    generationNote: 'First-generation R15 (2009–2011) and single-seat R15S (2015–2018).',
  },
  {
    id: 'yamaha-r15-v2',
    slug: 'yamaha-r15-v2',
    brand: 'Yamaha',
    modelName: 'R15 V2',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2011,
    endYear: 2018,
    variants: [{ name: 'YZF-R15 Version 2.0', startYear: 2011, endYear: 2018 }],
    aliases: ['Yamaha R15 V2.0', 'YZF-R15 V2'],
    discontinued: true,
    popular: true,
    generationNote: 'Split-seat second-generation R15 launched in September 2011.',
  },
  {
    id: 'yamaha-r15-v3',
    slug: 'yamaha-r15-v3',
    brand: 'Yamaha',
    modelName: 'R15 V3',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2018,
    endYear: 2021,
    variants: [
      { name: 'V3.0 Non-ABS / Dual-Channel ABS', startYear: 2018, endYear: 2019 },
      { name: 'V3.0 BS6 / MotoGP', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Yamaha R15 V3.0', 'YZF-R15 V3'],
    discontinued: false,
    popular: true,
    generationNote: '155cc VVA third-generation R15 launched at Auto Expo 2018.',
  },
  {
    id: 'yamaha-mt-15',
    slug: 'yamaha-mt-15',
    brand: 'Yamaha',
    modelName: 'MT-15',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2019,
    endYear: 2021,
    variants: [
      { name: 'MT-15 BS4', startYear: 2019, endYear: 2019 },
      { name: 'MT-15 BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Yamaha MT15', 'MT 15'],
    discontinued: false,
    generationNote: 'Naked 155cc VVA streetfighter launched in March 2019.',
  },
  {
    id: 'yamaha-alpha',
    slug: 'yamaha-alpha',
    brand: 'Yamaha',
    modelName: 'Alpha',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2014,
    endYear: 2019,
    variants: [{ name: 'Alpha 113cc Drum / Disc', startYear: 2014, endYear: 2019 }],
    aliases: ['Yamaha Alpha 113'],
    discontinued: true,
    generationNote: 'Family-oriented 113cc Yamaha scooter sold 2014–2019.',
  },
  {
    id: 'yamaha-ray',
    slug: 'yamaha-ray',
    brand: 'Yamaha',
    modelName: 'Ray',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2012,
    endYear: 2016,
    variants: [{ name: 'Ray 113cc', startYear: 2012, endYear: 2016 }],
    aliases: ['Yamaha Ray 113'],
    discontinued: true,
    generationNote: 'Yamaha’s debut Indian gearless scooter launched in September 2012.',
  },
  {
    id: 'yamaha-ray-z',
    slug: 'yamaha-ray-z',
    brand: 'Yamaha',
    modelName: 'Ray Z',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2013,
    endYear: 2019,
    variants: [{ name: 'Ray Z 113cc', startYear: 2013, endYear: 2019 }],
    aliases: ['Yamaha RayZ'],
    discontinued: true,
    generationNote: 'Sportier Ray variant launched in 2013.',
  },
  {
    id: 'yamaha-ray-zr',
    slug: 'yamaha-ray-zr',
    brand: 'Yamaha',
    modelName: 'Ray ZR',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2016,
    endYear: 2021,
    variants: [
      { name: 'Ray ZR 113cc Drum / Disc', startYear: 2016, endYear: 2019 },
      { name: 'RayZR 125 FI / Street Rally', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['RayZR 125', 'Yamaha Ray ZR Street Rally'],
    discontinued: false,
    generationNote: '113cc model launched in 2016; upgraded to RayZR 125 FI in 2020.',
  },
  {
    id: 'yamaha-fascino',
    slug: 'yamaha-fascino',
    brand: 'Yamaha',
    modelName: 'Fascino',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'Fascino 113cc', startYear: 2015, endYear: 2019 },
      { name: 'Fascino 125 FI BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Yamaha Fascino 113', 'Yamaha Fascino 125'],
    discontinued: false,
    popular: true,
    generationNote: 'Retro-styled scooter introduced in 2015 (113cc) and upgraded to 125cc FI in 2020.',
  },
  {
    id: 'yamaha-crux',
    slug: 'yamaha-crux',
    brand: 'Yamaha',
    modelName: 'Crux',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2016,
    variants: [{ name: 'Crux 106cc', startYear: 2009, endYear: 2016 }],
    aliases: ['Yamaha Crux S', 'Crux R'],
    discontinued: true,
    generationNote: 'Simple 106cc utility commuter discontinued in 2016.',
  },
  {
    id: 'yamaha-gladiator',
    slug: 'yamaha-gladiator',
    brand: 'Yamaha',
    modelName: 'Gladiator',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2012,
    variants: [
      { name: 'Gladiator 125 / Type SS / RS', startYear: 2009, endYear: 2010 },
      { name: 'SS 125 (Rebranded Gladiator)', startYear: 2010, endYear: 2012 },
    ],
    aliases: ['Yamaha SS 125', 'Gladiator SS', 'Gladiator RS'],
    discontinued: true,
    generationNote: '125cc commuter transitioned into the Yamaha SS 125 badge in 2010.',
  },

  // --------------------------------------------------------------------------
  // 6. SUZUKI
  // --------------------------------------------------------------------------
  {
    id: 'suzuki-access-125',
    slug: 'suzuki-access-125',
    brand: 'Suzuki',
    modelName: 'Access 125',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Access 125 (Old Gen Steel Body)', startYear: 2009, endYear: 2015 },
      { name: 'New Access 125 SEP Drum / Disc', startYear: 2016, endYear: 2019 },
      { name: 'Access 125 BS6 / Special Edition', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Suzuki Access', 'Access 125 Old', 'Access 125 SE'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/scooty-scrapping/suzuki-access-125',
    generationNote: 'Best-selling 125cc scooter; redesigned in 2016 with SEP engine and updated to BS6 in 2020.',
  },
  {
    id: 'suzuki-swish-125',
    slug: 'suzuki-swish-125',
    brand: 'Suzuki',
    modelName: 'Swish 125',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2012,
    endYear: 2017,
    variants: [{ name: 'Swish 125 Standard', startYear: 2012, endYear: 2017 }],
    aliases: ['Suzuki Swish'],
    discontinued: true,
    generationNote: '125cc sibling of the first-generation Access sold from 2012 to 2017.',
  },
  {
    id: 'suzuki-lets',
    slug: 'suzuki-lets',
    brand: 'Suzuki',
    modelName: "Let's",
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2014,
    endYear: 2019,
    variants: [{ name: "Let's 113cc", startYear: 2014, endYear: 2019 }],
    aliases: ['Suzuki Lets', 'Lets 110'],
    discontinued: true,
    generationNote: 'Lightweight 113cc gearless scooter sold from 2014 until BS4 phase-out.',
  },
  {
    id: 'suzuki-burgman-street',
    slug: 'suzuki-burgman-street',
    brand: 'Suzuki',
    modelName: 'Burgman Street',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2018,
    endYear: 2021,
    variants: [
      { name: 'Burgman Street 125 BS4', startYear: 2018, endYear: 2019 },
      { name: 'Burgman Street 125 BS6 / Ride Connect', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Suzuki Burgman 125'],
    discontinued: false,
    generationNote: 'Maxi-style 125cc scooter launched in July 2018.',
  },
  {
    id: 'suzuki-gixxer',
    slug: 'suzuki-gixxer',
    brand: 'Suzuki',
    modelName: 'Gixxer',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'Gixxer 155 (1st Gen Drum/Rear Disc)', startYear: 2014, endYear: 2018 },
      { name: 'New Gixxer 155 ABS / BS6', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Suzuki Gixxer 155', 'Gixxer 150'],
    discontinued: false,
    popular: true,
    generationNote: '155cc naked motorcycle launched in 2014 and restyled in 2019.',
  },
  {
    id: 'suzuki-gixxer-sf',
    slug: 'suzuki-gixxer-sf',
    brand: 'Suzuki',
    modelName: 'Gixxer SF',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'Gixxer SF Carb / FI (1st Gen)', startYear: 2015, endYear: 2018 },
      { name: 'New Gixxer SF BS4 / BS6 / MotoGP', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Gixxer SF 155', 'Gixxer SF MotoGP'],
    discontinued: false,
    generationNote: 'Full-faired 155cc motorcycle introduced in 2015 and redesigned in May 2019.',
  },
  {
    id: 'suzuki-gixxer-250',
    slug: 'suzuki-gixxer-250',
    brand: 'Suzuki',
    modelName: 'Gixxer 250',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2019,
    endYear: 2021,
    variants: [{ name: 'Gixxer 250 Oil-Cooled ABS', startYear: 2019, endYear: 2021 }],
    aliases: ['Suzuki Gixxer 250 Naked'],
    discontinued: false,
    generationNote: '249cc SOCS oil-cooled naked motorcycle launched in August 2019.',
  },
  {
    id: 'suzuki-gixxer-sf-250',
    slug: 'suzuki-gixxer-sf-250',
    brand: 'Suzuki',
    modelName: 'Gixxer SF 250',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2019,
    endYear: 2021,
    variants: [{ name: 'Gixxer SF 250 / MotoGP', startYear: 2019, endYear: 2021 }],
    aliases: ['SF 250'],
    discontinued: false,
    generationNote: 'Faired 249cc sport-tourer launched in May 2019.',
  },
  {
    id: 'suzuki-intruder-150',
    slug: 'suzuki-intruder-150',
    brand: 'Suzuki',
    modelName: 'Intruder 150',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2017,
    endYear: 2021,
    variants: [
      { name: 'Intruder 150 Carb / FI', startYear: 2017, endYear: 2019 },
      { name: 'Intruder 150 BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Suzuki Intruder'],
    discontinued: true,
    generationNote: '155cc cruiser launched in November 2017.',
  },
  {
    id: 'suzuki-hayate',
    slug: 'suzuki-hayate',
    brand: 'Suzuki',
    modelName: 'Hayate',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2012,
    endYear: 2019,
    variants: [
      { name: 'Hayate 113cc', startYear: 2012, endYear: 2016 },
      { name: 'Hayate EP', startYear: 2016, endYear: 2019 },
    ],
    aliases: ['Suzuki Hayate EP'],
    discontinued: true,
    generationNote: '113cc commuter bike sold from 2012 until BS4 end.',
  },
  {
    id: 'suzuki-slingshot',
    slug: 'suzuki-slingshot',
    brand: 'Suzuki',
    modelName: 'Slingshot',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2010,
    endYear: 2015,
    variants: [{ name: 'Slingshot / Slingshot Plus 125', startYear: 2010, endYear: 2015 }],
    aliases: ['Suzuki Slingshot Plus'],
    discontinued: true,
    generationNote: '125cc commuter sold from 2010 to 2015.',
  },
  {
    id: 'suzuki-gs150r',
    slug: 'suzuki-gs150r',
    brand: 'Suzuki',
    modelName: 'GS150R',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2015,
    variants: [{ name: 'GS150R 6-Speed', startYear: 2009, endYear: 2015 }],
    aliases: ['Suzuki GS 150 R'],
    discontinued: true,
    generationNote: '6-speed 150cc touring commuter sold through 2015.',
  },
  {
    id: 'suzuki-heat',
    slug: 'suzuki-heat',
    brand: 'Suzuki',
    modelName: 'Heat',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2011,
    variants: [{ name: 'Heat 125', startYear: 2009, endYear: 2011 }],
    aliases: ['Suzuki Heat 125', 'Suzuki Zeus'],
    discontinued: true,
    generationNote: 'Early Suzuki 125cc commuter replaced by the Slingshot.',
  },

  // --------------------------------------------------------------------------
  // 7. ROYAL ENFIELD
  // --------------------------------------------------------------------------
  {
    id: 're-bullet-350',
    slug: 'royal-enfield-bullet-350',
    brand: 'Royal Enfield',
    modelName: 'Bullet 350',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Bullet 350 Standard (Cast Iron / UCE)', startYear: 2009, endYear: 2019 },
      { name: 'Bullet 350X KS / ES', startYear: 2019, endYear: 2021 },
      { name: 'Bullet 350 BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['Royal Enfield Standard 350', 'Bullet Standard', 'RE Bullet 350'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/bike-scrapping/royal-enfield-bullet-350',
    generationNote: 'Transitioned from cast-iron engine to UCE around 2010 and BS6 EFI in 2020.',
  },
  {
    id: 're-bullet-electra',
    slug: 'royal-enfield-bullet-electra',
    brand: 'Royal Enfield',
    modelName: 'Bullet Electra',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Electra Twinspark / UCE', startYear: 2009, endYear: 2016 },
      { name: 'Bullet 350 ES (Electra)', startYear: 2017, endYear: 2021 },
    ],
    aliases: ['Royal Enfield Electra 350', 'Bullet 350 ES'],
    discontinued: false,
    priorityDetailPath: '/bike-scrapping/royal-enfield-bullet-350',
    generationNote: 'Electric-start Bullet 350 platform marketed as Electra and later Bullet 350 ES.',
  },
  {
    id: 're-bullet-500',
    slug: 'royal-enfield-bullet-500',
    brand: 'Royal Enfield',
    modelName: 'Bullet 500',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2013,
    endYear: 2020,
    variants: [
      { name: 'Bullet 500 Carb', startYear: 2013, endYear: 2016 },
      { name: 'Bullet 500 EFI / ABS', startYear: 2017, endYear: 2020 },
    ],
    aliases: ['RE Bullet 500'],
    discontinued: true,
    generationNote: 'UCE 500cc Bullet sold from 2013 until Royal Enfield phased out 500cc singles in early 2020.',
  },
  {
    id: 're-classic-350',
    slug: 'royal-enfield-classic-350',
    brand: 'Royal Enfield',
    modelName: 'Classic 350',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Classic 350 UCE Carb', startYear: 2009, endYear: 2019 },
      { name: 'Signals / Gunmetal Grey / Redditch', startYear: 2017, endYear: 2021 },
      { name: 'Classic 350 BS6 / Reborn J-Series', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['RE Classic 350', 'Classic 350 Signals', 'Classic 350 BS4', 'Classic 350 Reborn'],
    discontinued: false,
    popular: true,
    priorityDetailPath: '/bike-scrapping/royal-enfield-classic-350',
    generationNote: 'Launched in late 2009 on the UCE platform; J-Series Classic 350 Reborn debuted in September 2021.',
  },
  {
    id: 're-classic-500',
    slug: 'royal-enfield-classic-500',
    brand: 'Royal Enfield',
    modelName: 'Classic 500',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2009,
    endYear: 2020,
    variants: [
      { name: 'Classic 500 EFI', startYear: 2009, endYear: 2020 },
      { name: 'Desert Storm / Chrome / Stealth Black / Tribute Black', startYear: 2011, endYear: 2020 },
    ],
    aliases: ['RE Classic 500', 'Desert Storm 500'],
    discontinued: true,
    generationNote: '499cc UCE Classic discontinued in March 2020 with the Tribute Black edition.',
  },
  {
    id: 're-thunderbird-350',
    slug: 'royal-enfield-thunderbird-350',
    brand: 'Royal Enfield',
    modelName: 'Thunderbird 350',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2009,
    endYear: 2020,
    variants: [
      { name: 'Thunderbird Twinspark', startYear: 2009, endYear: 2012 },
      { name: 'New Thunderbird 350 (UCE)', startYear: 2012, endYear: 2020 },
    ],
    aliases: ['RE Thunderbird 350', 'TBTS 350'],
    discontinued: true,
    generationNote: 'Cruiser platform discontinued in 2020 ahead of the Meteor 350.',
  },
  {
    id: 're-thunderbird-500',
    slug: 'royal-enfield-thunderbird-500',
    brand: 'Royal Enfield',
    modelName: 'Thunderbird 500',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2012,
    endYear: 2020,
    variants: [{ name: 'Thunderbird 500 EFI', startYear: 2012, endYear: 2020 }],
    aliases: ['RE Thunderbird 500'],
    discontinued: true,
    generationNote: 'Launched in October 2012 and discontinued in early 2020.',
  },
  {
    id: 're-thunderbird-x',
    slug: 'royal-enfield-thunderbird-x',
    brand: 'Royal Enfield',
    modelName: 'Thunderbird X',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2018,
    endYear: 2020,
    variants: [
      { name: 'Thunderbird 350X', startYear: 2018, endYear: 2020 },
      { name: 'Thunderbird 500X', startYear: 2018, endYear: 2020 },
    ],
    aliases: ['Thunderbird 350X', 'Thunderbird 500X'],
    discontinued: true,
    generationNote: 'Alloy-wheel urban cruiser series sold from 2018 to early 2020.',
  },
  {
    id: 're-himalayan',
    slug: 'royal-enfield-himalayan',
    brand: 'Royal Enfield',
    modelName: 'Himalayan',
    vehicleType: 'Bike',
    subCategory: 'Adventure / Dual-Sport',
    startYear: 2016,
    endYear: 2021,
    variants: [
      { name: 'Himalayan 411 BS3 Carb', startYear: 2016, endYear: 2017 },
      { name: 'Himalayan FI / Sleet / ABS', startYear: 2017, endYear: 2019 },
      { name: 'Himalayan BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['RE Himalayan 411'],
    discontinued: false,
    generationNote: '411cc adventure tourer launched in March 2016.',
  },
  {
    id: 're-continental-gt-535',
    slug: 'royal-enfield-continental-gt-535',
    brand: 'Royal Enfield',
    modelName: 'Continental GT 535',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2013,
    endYear: 2018,
    variants: [{ name: 'GT 535 Single-Cylinder Cafe Racer', startYear: 2013, endYear: 2018 }],
    aliases: ['RE GT 535', 'Continental GT 535cc'],
    discontinued: true,
    generationNote: 'Single-cylinder 535cc cafe racer sold from late 2013 to 2018.',
  },
  {
    id: 're-continental-gt-650',
    slug: 'royal-enfield-continental-gt-650',
    brand: 'Royal Enfield',
    modelName: 'Continental GT 650',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2018,
    endYear: 2021,
    variants: [{ name: 'GT 650 Twin BS4 / BS6', startYear: 2018, endYear: 2021 }],
    aliases: ['GT 650', 'RE Continental GT 650'],
    discontinued: false,
    generationNote: 'Parallel-twin 648cc cafe racer launched in November 2018.',
  },
  {
    id: 're-interceptor-650',
    slug: 'royal-enfield-interceptor-650',
    brand: 'Royal Enfield',
    modelName: 'Interceptor 650',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2018,
    endYear: 2021,
    variants: [{ name: 'INT 650 Twin BS4 / BS6', startYear: 2018, endYear: 2021 }],
    aliases: ['INT 650', 'RE Interceptor 650'],
    discontinued: false,
    generationNote: 'Parallel-twin 648cc roadster launched in November 2018.',
  },
  {
    id: 're-meteor-350',
    slug: 'royal-enfield-meteor-350',
    brand: 'Royal Enfield',
    modelName: 'Meteor 350',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2020,
    endYear: 2021,
    variants: [
      { name: 'Fireball', startYear: 2020, endYear: 2021 },
      { name: 'Stellar', startYear: 2020, endYear: 2021 },
      { name: 'Supernova', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['RE Meteor 350'],
    discontinued: false,
    generationNote: 'J-Series 349cc cruiser launched in November 2020.',
  },

  // --------------------------------------------------------------------------
  // 8. KTM
  // --------------------------------------------------------------------------
  {
    id: 'ktm-duke-125',
    slug: 'ktm-duke-125',
    brand: 'KTM',
    modelName: '125 Duke',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2018,
    endYear: 2021,
    variants: [
      { name: '125 Duke BS4', startYear: 2018, endYear: 2019 },
      { name: '125 Duke BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['KTM Duke 125', 'Duke 125'],
    discontinued: false,
    generationNote: 'Launched in November 2018 as KTM India’s entry naked motorcycle.',
  },
  {
    id: 'ktm-duke-200',
    slug: 'ktm-duke-200',
    brand: 'KTM',
    modelName: '200 Duke',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2012,
    endYear: 2021,
    variants: [
      { name: '200 Duke (1st Gen)', startYear: 2012, endYear: 2019 },
      { name: '200 Duke BS6 (New Chassis)', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['KTM Duke 200', 'Duke 200'],
    discontinued: false,
    popular: true,
    generationNote: 'KTM’s debut India model launched in January 2012.',
  },
  {
    id: 'ktm-duke-250',
    slug: 'ktm-duke-250',
    brand: 'KTM',
    modelName: '250 Duke',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2017,
    endYear: 2021,
    variants: [
      { name: '250 Duke BS4 / ABS', startYear: 2017, endYear: 2019 },
      { name: '250 Duke BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['KTM Duke 250', 'Duke 250'],
    discontinued: false,
    generationNote: 'Quarter-litre KTM naked bike introduced in February 2017.',
  },
  {
    id: 'ktm-duke-390',
    slug: 'ktm-duke-390',
    brand: 'KTM',
    modelName: '390 Duke',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2013,
    endYear: 2021,
    variants: [
      { name: '390 Duke (1st Gen)', startYear: 2013, endYear: 2016 },
      { name: '390 Duke (2nd Gen TFT / BS6)', startYear: 2017, endYear: 2021 },
    ],
    aliases: ['KTM Duke 390', 'Duke 390'],
    discontinued: false,
    generationNote: 'Launched in June 2013 and completely redesigned in 2017.',
  },
  {
    id: 'ktm-rc-200',
    slug: 'ktm-rc-200',
    brand: 'KTM',
    modelName: 'RC 200',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'RC 200 BS3 / BS4', startYear: 2014, endYear: 2019 },
      { name: 'RC 200 BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['KTM RC200'],
    discontinued: false,
    generationNote: 'Full-faired 200cc supersport launched in September 2014.',
  },
  {
    id: 'ktm-rc-390',
    slug: 'ktm-rc-390',
    brand: 'KTM',
    modelName: 'RC 390',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'RC 390 BS3 / BS4', startYear: 2014, endYear: 2019 },
      { name: 'RC 390 BS6', startYear: 2020, endYear: 2021 },
    ],
    aliases: ['KTM RC390'],
    discontinued: false,
    generationNote: 'Full-faired 373cc track-focused KTM launched in September 2014.',
  },

  // --------------------------------------------------------------------------
  // 9. MAHINDRA
  // --------------------------------------------------------------------------
  {
    id: 'mahindra-centuro',
    slug: 'mahindra-centuro',
    brand: 'Mahindra',
    modelName: 'Centuro',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2013,
    endYear: 2018,
    variants: [
      { name: 'Centuro N1 / O1 / Rockstar', startYear: 2013, endYear: 2017 },
      { name: 'Centuro XT / Disc', startYear: 2014, endYear: 2018 },
    ],
    aliases: ['Mahindra Centuro 110', 'Centuro Rockstar'],
    discontinued: true,
    generationNote: '110cc commuter motorcycle sold between 2013 and 2018.',
  },
  {
    id: 'mahindra-mojo',
    slug: 'mahindra-mojo',
    brand: 'Mahindra',
    modelName: 'Mojo',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'Mojo XT 300', startYear: 2015, endYear: 2019 },
      { name: 'Mojo UT 300', startYear: 2018, endYear: 2019 },
      { name: 'Mojo 300 ABS BS6', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Mahindra Mojo 300', 'Mojo XT300', 'Mojo UT300'],
    discontinued: false,
    generationNote: '295cc touring motorcycle introduced in October 2015.',
  },
  {
    id: 'mahindra-gusto',
    slug: 'mahindra-gusto',
    brand: 'Mahindra',
    modelName: 'Gusto',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2014,
    endYear: 2019,
    variants: [
      { name: 'Gusto 110 DX / VX', startYear: 2014, endYear: 2019 },
      { name: 'Gusto 125', startYear: 2016, endYear: 2019 },
    ],
    aliases: ['Mahindra Gusto 110', 'Mahindra Gusto 125'],
    discontinued: true,
    generationNote: 'Height-adjustable seat scooter sold from 2014 until BS4 end.',
  },
  {
    id: 'mahindra-rodeo',
    slug: 'mahindra-rodeo',
    brand: 'Mahindra',
    modelName: 'Rodeo',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2016,
    variants: [
      { name: 'Rodeo 125', startYear: 2009, endYear: 2012 },
      { name: 'Rodeo RZ / UZO 125', startYear: 2012, endYear: 2016 },
    ],
    aliases: ['Mahindra Rodeo RZ', 'Rodeo UZO', 'Mahindra Duro'],
    discontinued: true,
    generationNote: '125cc Mahindra scooter sold from 2009 through mid-2010s.',
  },

  // --------------------------------------------------------------------------
  // 10. JAWA
  // --------------------------------------------------------------------------
  {
    id: 'jawa-300',
    slug: 'jawa-300',
    brand: 'Jawa',
    modelName: 'Jawa 300 (Classic)',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2018,
    endYear: 2021,
    variants: [
      { name: 'Single-Channel ABS / Dual-Channel ABS', startYear: 2018, endYear: 2021 },
    ],
    aliases: ['Jawa Classic', 'Jawa Standard 293'],
    discontinued: false,
    generationNote: 'Modern liquid-cooled 293cc Jawa launched in November 2018.',
  },
  {
    id: 'jawa-forty-two',
    slug: 'jawa-forty-two',
    brand: 'Jawa',
    modelName: 'Forty Two',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2018,
    endYear: 2021,
    variants: [
      { name: 'Forty Two Single / Dual ABS', startYear: 2018, endYear: 2021 },
      { name: '42 Version 2.1', startYear: 2021, endYear: 2021 },
    ],
    aliases: ['Jawa 42', 'Jawa 42 2.1'],
    discontinued: false,
    generationNote: 'Modern-retro roadster launched alongside Jawa Classic in November 2018.',
  },
  {
    id: 'jawa-perak',
    slug: 'jawa-perak',
    brand: 'Jawa',
    modelName: 'Perak',
    vehicleType: 'Bike',
    subCategory: 'Cruiser / Retro Bike',
    startYear: 2019,
    endYear: 2021,
    variants: [{ name: 'Perak 334cc Bobber BS6', startYear: 2019, endYear: 2021 }],
    aliases: ['Jawa Perak Bobber'],
    discontinued: false,
    generationNote: 'Factory bobber launched in November 2019 with deliveries commencing in 2020.',
  },

  // --------------------------------------------------------------------------
  // 11. VESPA
  // --------------------------------------------------------------------------
  {
    id: 'vespa-lx',
    slug: 'vespa-lx',
    brand: 'Vespa',
    modelName: 'LX 125',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2012,
    endYear: 2015,
    variants: [{ name: 'LX 125 Drum', startYear: 2012, endYear: 2015 }],
    aliases: ['Vespa LX', 'Piaggio Vespa LX 125'],
    discontinued: true,
    generationNote: 'Piaggio India’s debut modern steel-monocoque Vespa launched in April 2012.',
  },
  {
    id: 'vespa-vx',
    slug: 'vespa-vx',
    brand: 'Vespa',
    modelName: 'VX 125',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2013,
    endYear: 2015,
    variants: [{ name: 'VX 125 Front Disc', startYear: 2013, endYear: 2015 }],
    aliases: ['Vespa VX'],
    discontinued: true,
    generationNote: 'Disc-brake Vespa 125 sold from 2013 until VXL arrived in 2015.',
  },
  {
    id: 'vespa-s',
    slug: 'vespa-s',
    brand: 'Vespa',
    modelName: 'S 125',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2014,
    endYear: 2015,
    variants: [{ name: 'Vespa S Square Headlamp', startYear: 2014, endYear: 2015 }],
    aliases: ['Vespa S'],
    discontinued: true,
    generationNote: 'Square-headlamp Vespa sold in 2014–2015 before becoming SXL.',
  },
  {
    id: 'vespa-vxl',
    slug: 'vespa-vxl',
    brand: 'Vespa',
    modelName: 'VXL',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'VXL 125', startYear: 2015, endYear: 2021 },
      { name: 'VXL 150 / 149cc BS6', startYear: 2015, endYear: 2021 },
    ],
    aliases: ['Vespa VXL 125', 'Vespa VXL 150'],
    discontinued: false,
    generationNote: 'Round-headlamp steel-body Vespa offered in 125cc and 150cc from 2015 onward.',
  },
  {
    id: 'vespa-sxl',
    slug: 'vespa-sxl',
    brand: 'Vespa',
    modelName: 'SXL',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2015,
    endYear: 2021,
    variants: [
      { name: 'SXL 125', startYear: 2015, endYear: 2021 },
      { name: 'SXL 150 / 149cc BS6', startYear: 2015, endYear: 2021 },
    ],
    aliases: ['Vespa SXL 125', 'Vespa SXL 150'],
    discontinued: false,
    generationNote: 'Square-headlamp Vespa line launched in September 2015.',
  },
  {
    id: 'vespa-elegante',
    slug: 'vespa-elegante',
    brand: 'Vespa',
    modelName: 'Elegante',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'Elegante 125', startYear: 2014, endYear: 2016 },
      { name: 'Elegante 150 / BS6', startYear: 2017, endYear: 2021 },
    ],
    aliases: ['Vespa Elegante 125', 'Vespa Elegante 150'],
    discontinued: false,
    generationNote: 'Special-edition chrome-trimmed Vespa offered across 125cc and 150cc variants.',
  },

  // --------------------------------------------------------------------------
  // 12. APRILIA
  // --------------------------------------------------------------------------
  {
    id: 'aprilia-sr-125',
    slug: 'aprilia-sr-125',
    brand: 'Aprilia',
    modelName: 'SR 125',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2018,
    endYear: 2021,
    variants: [{ name: 'SR 125 CBS / BS6', startYear: 2018, endYear: 2021 }],
    aliases: ['Aprilia SR125'],
    discontinued: false,
    generationNote: '14-inch wheel sporty 125cc scooter launched at Auto Expo 2018.',
  },
  {
    id: 'aprilia-sr-150',
    slug: 'aprilia-sr-150',
    brand: 'Aprilia',
    modelName: 'SR 150',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2016,
    endYear: 2019,
    variants: [
      { name: 'SR 150 Standard', startYear: 2016, endYear: 2019 },
      { name: 'SR 150 Race / Carbon', startYear: 2017, endYear: 2019 },
    ],
    aliases: ['Aprilia SR150', 'SR 150 Race'],
    discontinued: true,
    generationNote: 'Launched in August 2016; succeeded by BS6 Aprilia SR 160 in 2020.',
  },
  {
    id: 'aprilia-sr-160',
    slug: 'aprilia-sr-160',
    brand: 'Aprilia',
    modelName: 'SR 160',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2020,
    endYear: 2021,
    variants: [{ name: 'SR 160 / Carbon / Race BS6', startYear: 2020, endYear: 2021 }],
    aliases: ['Aprilia SR160'],
    discontinued: false,
    generationNote: '160cc fuel-injected BS6 evolution of the SR 150 launched in 2020.',
  },
  {
    id: 'aprilia-storm-125',
    slug: 'aprilia-storm-125',
    brand: 'Aprilia',
    modelName: 'Storm 125',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2019,
    endYear: 2021,
    variants: [{ name: 'Storm 125 Drum / Disc', startYear: 2019, endYear: 2021 }],
    aliases: ['Aprilia Storm'],
    discontinued: false,
    generationNote: 'Chunky-tyre 12-inch wheel 125cc scooter launched in May 2019.',
  },

  // --------------------------------------------------------------------------
  // 13. BENELLI
  // --------------------------------------------------------------------------
  {
    id: 'benelli-tnt-300',
    slug: 'benelli-tnt-300',
    brand: 'Benelli',
    modelName: 'TNT 300',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2015,
    endYear: 2020,
    variants: [
      { name: 'TNT 300 Standard', startYear: 2015, endYear: 2017 },
      { name: 'TNT 300 ABS', startYear: 2018, endYear: 2020 },
    ],
    aliases: ['DSK Benelli TNT 300', 'Benelli 300'],
    discontinued: true,
    generationNote: 'Parallel-twin 300cc naked bike sold from 2015 until BS4 closure in 2020.',
  },
  {
    id: 'benelli-tnt-600i',
    slug: 'benelli-tnt-600i',
    brand: 'Benelli',
    modelName: 'TNT 600i',
    vehicleType: 'Bike',
    subCategory: 'Sports / Naked Bike',
    startYear: 2015,
    endYear: 2020,
    variants: [
      { name: 'TNT 600i Standard / ABS', startYear: 2015, endYear: 2020 },
      { name: 'TNT 600 GT', startYear: 2015, endYear: 2018 },
    ],
    aliases: ['Benelli TNT 600', 'DSK Benelli 600i', 'TNT 600GT'],
    discontinued: true,
    generationNote: 'Inline-four 600cc naked motorcycle sold in India from 2015 to 2020.',
  },

  // --------------------------------------------------------------------------
  // 14. LML
  // --------------------------------------------------------------------------
  {
    id: 'lml-freedom',
    slug: 'lml-freedom',
    brand: 'LML',
    modelName: 'Freedom',
    vehicleType: 'Bike',
    subCategory: 'Commuter Bike',
    startYear: 2009,
    endYear: 2017,
    variants: [
      { name: 'Freedom Prima 110', startYear: 2009, endYear: 2012 },
      { name: 'Freedom Topper / DX 110', startYear: 2013, endYear: 2017 },
    ],
    aliases: ['LML Freedom 110', 'LML Freedom DX'],
    discontinued: true,
    generationNote: '110cc commuter motorcycle produced until LML ceased operations in 2017.',
  },
  {
    id: 'lml-star',
    slug: 'lml-star',
    brand: 'LML',
    modelName: 'Star (Automatic / Euro 150)',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2014,
    endYear: 2017,
    variants: [
      { name: 'Star Euro 150 (Geared)', startYear: 2014, endYear: 2017 },
      { name: 'Star Automatic 125 (CVT)', startYear: 2014, endYear: 2017 },
    ],
    aliases: ['LML Star 125 Automatic', 'LML Star Euro'],
    discontinued: true,
    generationNote: 'Retro steel-body LML scooter sold from 2014 until factory closure in 2017.',
  },
  {
    id: 'lml-nv',
    slug: 'lml-nv',
    brand: 'LML',
    modelName: 'NV (4-Stroke / 2-Stroke)',
    vehicleType: 'Scooty',
    subCategory: 'Geared Scooter',
    startYear: 2009,
    endYear: 2017,
    variants: [
      { name: 'NV 2-Stroke (Early BS3)', startYear: 2009, endYear: 2011 },
      { name: 'NV 4-Stroke 150cc', startYear: 2009, endYear: 2017 },
    ],
    aliases: ['LML NV Spl', 'LML Vespa NV', 'LML Select'],
    discontinued: true,
    generationNote: 'Classic steel-body geared scooter sold across Delhi NCR until LML’s 2017 shutdown.',
  },

  // --------------------------------------------------------------------------
  // 15. KINETIC
  // --------------------------------------------------------------------------
  {
    id: 'kinetic-nova',
    slug: 'kinetic-nova',
    brand: 'Kinetic',
    modelName: 'Nova',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2011,
    variants: [{ name: 'Nova 135', startYear: 2009, endYear: 2011 }],
    aliases: ['Kinetic Nova 135', 'Mahindra Kinetic Nova'],
    discontinued: true,
    generationNote: '135cc gearless scooter sold through the Kinetic-to-Mahindra transition around 2009–2011.',
  },
  {
    id: 'kinetic-flyte',
    slug: 'kinetic-flyte',
    brand: 'Kinetic',
    modelName: 'Flyte',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2012,
    variants: [{ name: 'Flyte 125', startYear: 2009, endYear: 2012 }],
    aliases: ['Mahindra Flyte', 'Kinetic SYM Flyte'],
    discontinued: true,
    generationNote: '125cc SYM-developed scooter sold under Kinetic and Mahindra Flyte badging.',
  },
  {
    id: 'kinetic-blaze',
    slug: 'kinetic-blaze',
    brand: 'Kinetic',
    modelName: 'Blaze',
    vehicleType: 'Scooty',
    subCategory: 'Gearless Scooter',
    startYear: 2009,
    endYear: 2011,
    variants: [{ name: 'Blaze 165cc Maxi-Scooter', startYear: 2009, endYear: 2011 }],
    aliases: ['Kinetic Italjet Blaze', 'Blaze 165'],
    discontinued: true,
    generationNote: 'Early 165cc maxi-scooter discontinued around 2011.',
  },

  // --------------------------------------------------------------------------
  // 16. HERO ELECTRIC
  // --------------------------------------------------------------------------
  {
    id: 'hero-electric-optima',
    slug: 'hero-electric-optima',
    brand: 'Hero Electric',
    modelName: 'Optima',
    vehicleType: 'Scooty',
    subCategory: 'Electric Scooter',
    startYear: 2009,
    endYear: 2021,
    variants: [
      { name: 'Optima Plus / Lead-Acid', startYear: 2009, endYear: 2018 },
      { name: 'Optima LA / Li / HX / E5', startYear: 2018, endYear: 2021 },
    ],
    aliases: ['Hero Electric Optima Plus', 'Optima Li', 'Optima HX'],
    discontinued: false,
    generationNote: 'Long-running electric commuter scooter spanning lead-acid and lithium-ion variants (2009–2021).',
  },
  {
    id: 'hero-electric-flash',
    slug: 'hero-electric-flash',
    brand: 'Hero Electric',
    modelName: 'Flash',
    vehicleType: 'Scooty',
    subCategory: 'Electric Scooter',
    startYear: 2017,
    endYear: 2021,
    variants: [
      { name: 'Flash LA (Lead-Acid)', startYear: 2017, endYear: 2020 },
      { name: 'Flash Li / LX (Lithium-Ion)', startYear: 2018, endYear: 2021 },
    ],
    aliases: ['Hero Flash Electric', 'Flash E2'],
    discontinued: false,
    generationNote: 'Low-speed city electric scooter introduced in 2017.',
  },
  {
    id: 'hero-electric-photon',
    slug: 'hero-electric-photon',
    brand: 'Hero Electric',
    modelName: 'Photon',
    vehicleType: 'Scooty',
    subCategory: 'Electric Scooter',
    startYear: 2014,
    endYear: 2021,
    variants: [
      { name: 'Photon 48V / 72V', startYear: 2014, endYear: 2019 },
      { name: 'Photon HX / Li', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Hero Photon Electric'],
    discontinued: false,
    generationNote: 'High-speed registered Hero Electric scooter sold from 2014 onward.',
  },
  {
    id: 'hero-electric-nyx',
    slug: 'hero-electric-nyx',
    brand: 'Hero Electric',
    modelName: 'NYX',
    vehicleType: 'Scooty',
    subCategory: 'Electric Scooter',
    startYear: 2016,
    endYear: 2021,
    variants: [
      { name: 'NYX LA / Li', startYear: 2016, endYear: 2020 },
      { name: 'NYX E5 / HX Dual Battery', startYear: 2019, endYear: 2021 },
    ],
    aliases: ['Hero Electric NYX E5', 'NYX HX'],
    discontinued: false,
    generationNote: 'Utility/commuter electric scooter introduced in 2016.',
  },

  // --------------------------------------------------------------------------
  // 17. OKINAWA
  // --------------------------------------------------------------------------
  {
    id: 'okinawa-ridge',
    slug: 'okinawa-ridge',
    brand: 'Okinawa',
    modelName: 'Ridge / Ridge+',
    vehicleType: 'Scooty',
    subCategory: 'Electric Scooter',
    startYear: 2017,
    endYear: 2021,
    variants: [
      { name: 'Ridge (Lead-Acid)', startYear: 2017, endYear: 2019 },
      { name: 'Ridge+ (Lithium-Ion)', startYear: 2018, endYear: 2021 },
    ],
    aliases: ['Okinawa Ridge Plus'],
    discontinued: false,
    generationNote: 'Okinawa’s debut electric scooter launched in early 2017; Ridge+ followed in 2018.',
  },
  {
    id: 'okinawa-praise',
    slug: 'okinawa-praise',
    brand: 'Okinawa',
    modelName: 'Praise',
    vehicleType: 'Scooty',
    subCategory: 'Electric Scooter',
    startYear: 2017,
    endYear: 2020,
    variants: [{ name: 'Praise VRLA / Lithium', startYear: 2017, endYear: 2020 }],
    aliases: ['Okinawa Praise Electric'],
    discontinued: true,
    generationNote: 'High-speed electric scooter launched in December 2017.',
  },
  {
    id: 'okinawa-praisepro',
    slug: 'okinawa-praisepro',
    brand: 'Okinawa',
    modelName: 'PraisePro',
    vehicleType: 'Scooty',
    subCategory: 'Electric Scooter',
    startYear: 2019,
    endYear: 2021,
    variants: [{ name: 'PraisePro Detachable Li-Ion', startYear: 2019, endYear: 2021 }],
    aliases: ['Okinawa Praise Pro'],
    discontinued: false,
    generationNote: 'Detachable lithium-ion battery variant launched in September 2019.',
  },
  {
    id: 'okinawa-ipraise',
    slug: 'okinawa-ipraise',
    brand: 'Okinawa',
    modelName: 'iPraise+',
    vehicleType: 'Scooty',
    subCategory: 'Electric Scooter',
    startYear: 2019,
    endYear: 2021,
    variants: [{ name: 'i-Praise / iPraise+ Connected', startYear: 2019, endYear: 2021 }],
    aliases: ['Okinawa i-Praise', 'iPraise Plus'],
    discontinued: false,
    generationNote: 'Connected long-range electric scooter introduced in 2019.',
  },
];

export const INDIA_VEHICLE_CATALOGUE: VehicleCatalogueModel[] =
  RAW_VEHICLE_CATALOGUE.map(createModel);

export interface CatalogueStatsSummary {
  manufacturerCount: number;
  modelCount: number;
  variantCount: number;
  verifiedModelYearCombinations: number;
  bikeCount: number;
  scootyCount: number;
  discontinuedCount: number;
  yearRange: string;
}

export function getVehicleCatalogueStats(): CatalogueStatsSummary {
  const brands = new Set(INDIA_VEHICLE_CATALOGUE.map((m) => m.brand));
  let variantCount = 0;
  let verifiedModelYearCombinations = 0;
  let bikeCount = 0;
  let scootyCount = 0;
  let discontinuedCount = 0;

  for (const m of INDIA_VEHICLE_CATALOGUE) {
    variantCount += m.variants.length;
    verifiedModelYearCombinations += m.years.length;
    if (m.vehicleType === 'Bike') bikeCount++;
    else scootyCount++;
    if (m.discontinued) discontinuedCount++;
  }

  return {
    manufacturerCount: brands.size,
    modelCount: INDIA_VEHICLE_CATALOGUE.length,
    variantCount,
    verifiedModelYearCombinations,
    bikeCount,
    scootyCount,
    discontinuedCount,
    yearRange: '2009–2021',
  };
}

export interface VehicleSearchFilterState {
  query?: string;
  vehicleType?: 'All' | CatalogueVehicleType;
  brand?: 'All' | CatalogueManufacturer;
  modelId?: string;
  year?: 'All' | number;
  discontinuedOnly?: boolean;
}

export interface VehicleSearchResultItem {
  model: VehicleCatalogueModel;
  matchedYear: number | null;
  matchedVariant: string | null;
}

/**
 * Multi-token intelligent search across brand, model name, variants, aliases, and years (2009-2021).
 * Supports queries like:
 * - "Honda Activa 2015"
 * - "Bajaj Pulsar 150 2012"
 * - "Hero Splendor 2018"
 * - "TVS Apache RTR 160"
 * - "Yamaha FZ-S 2016"
 * - "Royal Enfield Classic 350 2014"
 */
export function searchVehicleCatalogue(
  filters: VehicleSearchFilterState
): VehicleSearchResultItem[] {
  const rawQuery = (filters.query || '').trim();
  const yearMatch = rawQuery.match(/\b(2009|201[0-9]|2020|2021)\b/);
  const queryYear = yearMatch ? Number(yearMatch[1]) : null;
  const effectiveYear =
    typeof filters.year === 'number' ? filters.year : queryYear;

  const textQuery = rawQuery
    .replace(/\b(2009|201[0-9]|2020|2021)\b/g, ' ')
    .replace(/[^a-zA-Z0-9+\s-]/g, ' ')
    .trim()
    .toLowerCase();

  const tokens = textQuery
    .split(/\s+/)
    .map((t) => t.replace(/-/g, ''))
    .filter(Boolean);

  const results: VehicleSearchResultItem[] = [];

  for (const model of INDIA_VEHICLE_CATALOGUE) {
    if (filters.vehicleType && filters.vehicleType !== 'All' && model.vehicleType !== filters.vehicleType) {
      continue;
    }
    if (filters.brand && filters.brand !== 'All' && model.brand !== filters.brand) {
      continue;
    }
    if (filters.modelId && filters.modelId !== 'All' && model.id !== filters.modelId) {
      continue;
    }
    if (filters.discontinuedOnly && !model.discontinued) {
      continue;
    }
    if (effectiveYear !== null && !model.years.includes(effectiveYear)) {
      continue;
    }

    if (tokens.length > 0) {
      const searchableBlob = [
        model.brand,
        model.modelName,
        model.vehicleType,
        model.subCategory,
        ...model.aliases,
        ...model.variants.map((v) => v.name),
      ]
        .join(' ')
        .toLowerCase();

      const compactBlob = searchableBlob.replace(/[-.\s]/g, '');

      const allMatch = tokens.every(
        (tok) => searchableBlob.includes(tok) || compactBlob.includes(tok)
      );
      if (!allMatch) continue;
    }

    let matchedVariant: string | null = null;
    if (effectiveYear !== null) {
      const varForYear = model.variants.find(
        (v) => effectiveYear >= v.startYear && effectiveYear <= v.endYear
      );
      matchedVariant = varForYear ? varForYear.name : null;
    }

    results.push({
      model,
      matchedYear: effectiveYear,
      matchedVariant,
    });
  }

  return results;
}

// ============================================================================
// PART 5: PRIORITY CRAWLABLE VEHICLE DETAIL PAGES
// (12 high-demand Delhi NCR models — NO thin model-year doorway pages)
// ============================================================================
export const PRIORITY_MODEL_DETAIL_PAGES: PriorityModelDetailProfile[] = [
  {
    path: '/bike-scrapping/bajaj-pulsar-150',
    slug: 'bajaj-pulsar-150',
    vehicleType: 'Bike',
    brand: 'Bajaj',
    modelName: 'Bajaj Pulsar 150',
    catalogueModelIds: ['bajaj-pulsar-150'],
    seoTitle: 'Bajaj Pulsar 150 Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Bajaj Pulsar 150 (2009–2021) in Delhi NCR. Free doorstep pickup, on-the-spot UPI/cash payment, fair kerb-weight valuation & documentation support.',
    h1: 'Scrap Your Old Bajaj Pulsar 150 in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    heroImageAlt: 'Bajaj Pulsar 150 responsible two-wheeler scrapping pickup in Delhi NCR by SCRAP ROOT',
    knownVariants: [
      'Pulsar 150 UG4 / UG4.5 (2009–2018)',
      'Pulsar 150 Twin Disc (2018–2021)',
      'Pulsar 150 Neon (2018–2021)',
      'Pulsar 150 BS6 (2020–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (Select exact year in quote form)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Locate the 17-character VIN / chassis number stamped on the right side of the steering head tube (near the front fork neck) of your Pulsar 150.',
    engineNumberGuide:
      'The engine number is stamped on the lower left crankcase near the gear shifter pedal. Ensure it matches your RC before handover.',
    manufacturingVsRegistrationNote:
      'Check the "Mfg. Year / Month" field on your RC smart card or the 10th character of the chassis VIN—this may differ from the RTO Registration Year if the bike was registered early the following year.',
    bodyAndMaterialSummary:
      'Double-cradle steel chassis, metal sculpted fuel tank, cast-aluminium 149cc DTS-i engine assembly, heavy front telescopic forks, and alloy wheels.',
    valuationFactors: [
      'Complete metal fuel tank, steel frame, exhaust muffler, and intact aluminium engine block',
      'Manufacturing generation (UG4, Twin Disc, Neon, BS6) and overall structural completeness',
      'Presence of original battery, alloy rims, and clear RC ownership documentation',
      'Zero deduction for free doorstep pickup within confirmed Delhi NCR localities',
    ],
    howToScrapSteps: [
      'Select your Bajaj Pulsar 150 manufacturing year (2009–2021 or Unknown) and Delhi NCR area below.',
      'Receive a transparent valuation range over phone or WhatsApp before booking.',
      'Schedule free doorstep pickup at your residence or society parking—even for non-running or rusted bikes.',
      'Our team verifies chassis/engine numbers against your RC, pays you on the spot via UPI/cash, and issues a signed Vehicle Handover Acknowledgement.',
    ],
    documentChecklist: [
      'Original Registration Certificate (RC) or verifiable Parivahan registration record',
      'Registered owner government photo ID (verified at pickup—do not upload Aadhaar online)',
      'Bank NOC if an old loan hypothecation is still printed on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Bajaj Pulsar 150 scrap dealer Delhi', href: '/locations/bike-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Scrap old Pulsar in Noida', href: '/locations/bike-scrapping-noida', locality: 'Noida' },
      { keywordAnchor: 'Pulsar 150 scrap pickup Gurgaon', href: '/locations/bike-scrapping-gurugram', locality: 'Gurgaon' },
      { keywordAnchor: 'Bike scrap dealer Ghaziabad', href: '/locations/bike-scrapping-ghaziabad', locality: 'Ghaziabad' },
    ],
    relatedPriorityPaths: [
      '/bike-scrapping/tvs-apache-rtr-160',
      '/bike-scrapping/bajaj-pulsar-180',
      '/bike-scrapping/yamaha-fzs',
      '/bike-scrapping/hero-splendor-plus',
    ],
    faqs: [
      {
        q: 'Can I scrap a 2009–2011 15-year-old Bajaj Pulsar 150 in Delhi NCR?',
        a: 'Yes. Under Delhi NCR end-of-life vehicle enforcement for 15-year-old petrol two-wheelers, SCRAP ROOT offers free doorstep pickup, on-the-spot UPI/cash payment, and scrapping documentation support for all 2009–2021 Pulsar 150 models.',
      },
      {
        q: 'Will you pick up a Bajaj Pulsar 150 with a dead battery or jammed wheels?',
        a: 'Yes. Most retired Pulsar 150 motorcycles we collect have flat tyres, dead batteries, or seized engines. Our recovery team loads non-running bikes directly from basement or street parking at no extra cost.',
      },
      {
        q: 'Do you resell Pulsar 150 parts or engines after scrapping?',
        a: 'No. Under SCRAP ROOT’s 100% No-Misuse Commitment, we never resell parts, engines, chassis frames, or even tyres from scrapped Pulsar motorcycles.',
      },
    ],
  },
  {
    path: '/bike-scrapping/hero-splendor-plus',
    slug: 'hero-splendor-plus',
    vehicleType: 'Bike',
    brand: 'Hero',
    modelName: 'Hero Splendor Plus',
    catalogueModelIds: ['hero-splendor-plus', 'hero-splendor-pro', 'hero-splendor-nxg'],
    seoTitle: 'Hero Splendor Plus Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Hero Honda or Hero Splendor Plus (2009–2021) in Delhi NCR. Free doorstep pickup, instant UPI/cash payment & scrapping certificate support.',
    h1: 'Scrap Your Old Hero Splendor Plus in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    heroImageAlt: 'Hero Splendor Plus two-wheeler scrapping pickup service in Delhi NCR',
    knownVariants: [
      'Hero Honda Splendor Plus Kick/Self (2009–2011)',
      'Hero Splendor Plus Spoke/Alloy (2011–2021)',
      'Splendor Plus i3S (2016–2021)',
      'Splendor Plus BS6 (2020–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (Covers Hero Honda & Hero MotoCorp)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Check the right side of the steering head tube behind the headlamp assembly for the stamped 17-digit chassis number on Hero Honda / Hero Splendor Plus models.',
    engineNumberGuide:
      'Found on the left lower engine crankcase below the cylinder head. Match this number with your original RC before pickup.',
    manufacturingVsRegistrationNote:
      'Early 2009–2011 units carry Hero Honda badging on the RC. Always verify the Manufacturing Year listed on the RC separately from the Registration Date.',
    bodyAndMaterialSummary:
      'Tubular double-cradle steel frame, metal fuel tank, cast-aluminium 97.2cc sloper engine, steel fenders/exhaust, and alloy or spoke wheels.',
    valuationFactors: [
      'Complete ferrous frame, metal tank, exhaust pipe, and intact 100cc aluminium engine block',
      'Presence of wheels, battery, and standard mechanical assemblies',
      'RC availability and clear registered-owner verification',
    ],
    howToScrapSteps: [
      'Choose your Splendor Plus year (2009–2021 or Unknown) and Delhi NCR locality.',
      'Confirm our honest scrap valuation with zero hidden pickup fees.',
      'Book a free doorstep collection slot across Delhi, Gurgaon, Noida, Ghaziabad, or Faridabad.',
      'Receive on-the-spot UPI/cash payment and written handover documentation at pickup.',
    ],
    documentChecklist: [
      'Original RC smart card or booklet (or verifiable Parivahan digital record)',
      'Registered owner ID proof checked during pickup',
      'Bank NOC if an earlier loan hypothecation remains printed on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Hero Splendor scrap dealer Gurgaon', href: '/locations/bike-scrapping-gurugram', locality: 'Gurgaon' },
      { keywordAnchor: 'Hero Splendor scrap pickup Delhi', href: '/locations/bike-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Old bike scrapping in Mayapuri', href: '/locations/bike-scrapping-mayapuri', locality: 'Mayapuri' },
      { keywordAnchor: 'Bike scrapping service Faridabad', href: '/locations/faridabad-scrapping', locality: 'Faridabad' },
    ],
    relatedPriorityPaths: [
      '/bike-scrapping/honda-shine',
      '/bike-scrapping/bajaj-platina-100',
      '/bike-scrapping/bajaj-pulsar-150',
    ],
    faqs: [
      {
        q: 'Do you scrap old 2009–2011 Hero Honda Splendor Plus bikes?',
        a: 'Yes. We regularly collect 15-year-old Hero Honda Splendor Plus, Splendor Pro, and Splendor NXG bikes across Delhi NCR with free doorstep pickup and on-the-spot payment.',
      },
      {
        q: 'How is scrap price calculated for a Hero Splendor Plus?',
        a: 'Valuation depends on complete kerb weight, intact metal tank and engine components, condition, and document status. We share an honest offer upfront before scheduling pickup.',
      },
    ],
  },
  {
    path: '/bike-scrapping/tvs-apache-rtr-160',
    slug: 'tvs-apache-rtr-160',
    vehicleType: 'Bike',
    brand: 'TVS',
    modelName: 'TVS Apache RTR 160',
    catalogueModelIds: ['tvs-apache-rtr-160', 'tvs-apache-rtr-160-4v'],
    seoTitle: 'TVS Apache RTR 160 Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old TVS Apache RTR 160 or 160 4V (2009–2021) in Delhi NCR. Free doorstep pickup, on-the-spot payment & transparent handover documentation.',
    h1: 'Scrap Your Old TVS Apache RTR 160 in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    heroImageAlt: 'TVS Apache RTR 160 bike scrapping service across Delhi NCR by SCRAP ROOT',
    knownVariants: [
      'Apache RTR 160 2V Single / Rear Disc (2009–2021)',
      'Apache RTR 160 Hyper Edge (2011–2017)',
      'Apache RTR 160 4V Carb / EFI (2018–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (2V & 4V generations)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'The chassis VIN is stamped on the right side of the head tube near the front fork triple clamp on both 2V and 4V Apache RTR 160 models.',
    engineNumberGuide:
      'Stamped on the left side crankcase housing near the gear lever. Keep your RC ready for quick on-site verification.',
    manufacturingVsRegistrationNote:
      'RTR 160 2V ran continuously across 2009–2021, while RTR 160 4V launched in 2018. Confirm the manufacturing year printed on the RC rather than just registration year.',
    bodyAndMaterialSummary:
      'Double-cradle SynchroSTIFF steel chassis, metal fuel tank, 159.7cc aluminium engine block, dual gas-charged shocks (2V) or monoshock (4V), and cast alloy wheels.',
    valuationFactors: [
      'Heavier 160cc chassis, metal fuel tank, exhaust assembly, and aluminium crankcase weight',
      'Presence of alloy wheels, front disc brake assembly, and battery',
      'RC verification and clear ownership status',
    ],
    howToScrapSteps: [
      'Select your Apache RTR 160 (2V or 4V) manufacturing year and pickup locality.',
      'Get a transparent scrap quote over WhatsApp or phone.',
      'Schedule free doorstep pickup anywhere in Delhi, Noida, Gurgaon, Ghaziabad, or Faridabad.',
      'Collect instant UPI/cash payment and signed handover proof before loading.',
    ],
    documentChecklist: [
      'Original Registration Certificate (RC) or Parivahan verification record',
      'Registered owner government photo ID at pickup',
      'Loan closure NOC if hypothecation is active on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'TVS Apache scrap Noida', href: '/locations/bike-scrapping-noida', locality: 'Noida' },
      { keywordAnchor: 'Apache RTR 160 scrap Delhi', href: '/locations/bike-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Bike scrap dealer Ghaziabad', href: '/locations/bike-scrapping-ghaziabad', locality: 'Ghaziabad' },
      { keywordAnchor: 'Bike scrap pickup Dwarka', href: '/locations/bike-scrap-dealer-dwarka', locality: 'Dwarka' },
    ],
    relatedPriorityPaths: [
      '/bike-scrapping/bajaj-pulsar-150',
      '/bike-scrapping/yamaha-fz',
      '/bike-scrapping/yamaha-fzs',
      '/scooty-scrapping/tvs-jupiter',
    ],
    faqs: [
      {
        q: 'Do you scrap both older Apache RTR 160 2V and newer RTR 160 4V models?',
        a: 'Yes. We accept all 2009–2021 Apache RTR 160 2V and 2018–2021 Apache RTR 160 4V motorcycles in running, non-running, or accident-damaged condition.',
      },
      {
        q: 'Is doorstep pickup really free in Noida and Ghaziabad for an Apache RTR 160?',
        a: 'Yes. SCRAP ROOT provides free doorstep pickup across confirmed zones in Delhi, Noida, Greater Noida, Ghaziabad, Gurgaon, and Faridabad with no hidden loading charges.',
      },
    ],
  },
  {
    path: '/scooty-scrapping/honda-activa',
    slug: 'honda-activa',
    vehicleType: 'Scooty',
    brand: 'Honda',
    modelName: 'Honda Activa',
    catalogueModelIds: [
      'honda-activa',
      'honda-activa-3g',
      'honda-activa-4g',
      'honda-activa-5g',
      'honda-activa-6g',
      'honda-activa-125',
    ],
    seoTitle: 'Honda Activa Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Honda Activa (2G, 3G, 4G, 5G, 6G & 125 | 2009–2021) in Delhi NCR. Free doorstep pickup, on-the-spot UPI/cash payment & certificate support.',
    h1: 'Scrap Your Old Honda Activa in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/hero_scrap_root_pickup_1796671668421.jpg',
    heroImageAlt: 'Honda Activa scooty doorstep scrap pickup across Delhi NCR by SCRAP ROOT',
    knownVariants: [
      'Activa 110 / 2nd Gen (2009–2015)',
      'Activa 3G (2015–2017)',
      'Activa 4G (2017–2018)',
      'Activa 5G (2018–2020)',
      'Activa 6G (2020–2021)',
      'Activa 125 (2014–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (All Activa generations)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Lift the seat or check the frame rail below the rear grab-rail / floorboard inspection panel to read the stamped Honda Activa chassis number.',
    engineNumberGuide:
      'Stamped on the lower left crankcase near the kick-start lever and rear wheel swingarm assembly.',
    manufacturingVsRegistrationNote:
      'Activa generations map tightly to manufacturing years (2009–2014 2nd Gen, 2015–2016 3G, 2017 4G, 2018–2019 5G, 2020–2021 6G). Verify the RC Mfg. Year before quoting.',
    bodyAndMaterialSummary:
      'Full steel metal side panels and underbone tubular frame (higher ferrous steel content than fibre-body scooters) paired with a cast-aluminium 110cc/125cc HET engine.',
    valuationFactors: [
      'Steel metal body panels yield strong ferrous metal recovery compared to plastic scooters',
      'Completeness of aluminium engine block, CVT variator, exhaust, and both wheel rims',
      'Original RC availability and confirmed Delhi NCR pickup location',
    ],
    howToScrapSteps: [
      'Select your Activa generation (Activa 110, 3G, 4G, 5G, 6G, or 125) and manufacturing year.',
      'Receive an honest kerb-weight valuation over WhatsApp or phone.',
      'Our team arrives free of cost at your home, flat, or society basement parking.',
      'Complete chassis check, collect instant UPI/cash payment, and receive your written Handover Acknowledgement.',
    ],
    documentChecklist: [
      'Original RC smart card or paper RC (or verifiable Parivahan record)',
      'Registered owner government ID proof checked at handover',
      'Bank NOC if loan hypothecation appears on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Honda Activa scrap Delhi', href: '/locations/scooty-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Old Activa scrap pickup Dwarka', href: '/locations/bike-scrap-dealer-dwarka', locality: 'Dwarka' },
      { keywordAnchor: 'Scooty scrapping Noida', href: '/locations/scooty-scrapping-noida', locality: 'Noida' },
      { keywordAnchor: 'Scooty scrap dealer Gurgaon', href: '/locations/scooty-scrapping-gurugram', locality: 'Gurgaon' },
    ],
    relatedPriorityPaths: [
      '/scooty-scrapping/tvs-jupiter',
      '/scooty-scrapping/suzuki-access-125',
      '/scooty-scrapping/honda-dio',
    ],
    faqs: [
      {
        q: 'Why does an old Honda Activa often get strong scrap value compared to fibre scooters?',
        a: 'Honda Activa models use full steel metal side body panels alongside an underbone steel chassis and aluminium engine crankcase, resulting in higher recoverable ferrous steel weight.',
      },
      {
        q: 'Can SCRAP ROOT pick up a rusted or non-starting 2010–2015 Honda Activa from society parking?',
        a: 'Yes. We handle non-running, jammed-wheel, and flat-tyre Activa scooters directly from apartment basements and residential colonies across Delhi NCR with free pickup.',
      },
    ],
  },
  {
    path: '/scooty-scrapping/tvs-jupiter',
    slug: 'tvs-jupiter',
    vehicleType: 'Scooty',
    brand: 'TVS',
    modelName: 'TVS Jupiter',
    catalogueModelIds: ['tvs-jupiter', 'tvs-jupiter-zx'],
    seoTitle: 'TVS Jupiter Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old TVS Jupiter or Jupiter ZX (2013–2021) in Delhi NCR. Free doorstep pickup, on-the-spot UPI/cash payment & 100% No-Misuse Commitment.',
    h1: 'Scrap Your Old TVS Jupiter in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/hero_scrap_root_pickup_1796671668421.jpg',
    heroImageAlt: 'TVS Jupiter metal-body scooty scrap pickup in Delhi NCR by SCRAP ROOT',
    knownVariants: [
      'Jupiter Standard / Sheet Metal (2013–2021)',
      'Jupiter ZX Drum / Disc (2015–2021)',
      'Jupiter Classic Edition (2017–2021)',
      'Jupiter Grande (2018–2020)',
    ],
    manufacturingYearsLabel: '2013 – 2021 (Launched September 2013)',
    validYears: buildYearRange(2013, 2021),
    chassisIdentificationGuide:
      'Stamped on the lower frame tube accessible behind the floorboard panel or under the seat luggage box lip on TVS Jupiter scooters.',
    engineNumberGuide:
      'Located on the left rear crankcase housing near the kick lever and centre stand mount.',
    manufacturingVsRegistrationNote:
      'TVS Jupiter debuted in India in late 2013—never confuse an earlier TVS Wego (2010–2012) with a Jupiter. Check the exact model and Mfg. Year on your RC.',
    bodyAndMaterialSummary:
      'High-rigidity underbone steel frame with metal side body panels, 109.7cc aluminium engine, 12-inch alloy/steel wheels, and telescopic front forks.',
    valuationFactors: [
      'Metal body panels and sturdy 12-inch wheel assemblies contribute to recyclable metal mass',
      'Intact 110cc aluminium engine, CVT unit, exhaust, and battery',
      'Clear RC ownership record and Delhi NCR pickup area',
    ],
    howToScrapSteps: [
      'Select your TVS Jupiter variant (Standard, ZX, Classic) and manufacturing year (2013–2021).',
      'Confirm our upfront scrap offer with zero towing or loading deductions.',
      'Schedule free home pickup across Delhi, Najafgarh, Dwarka, Noida, Gurgaon, Ghaziabad, or Faridabad.',
      'Get paid on the spot via UPI or cash and collect your written Handover Acknowledgement.',
    ],
    documentChecklist: [
      'Original RC or verifiable Parivahan digital record',
      'Owner government photo ID checked at handover',
      'Loan NOC if hypothecation is still recorded on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'TVS Jupiter scrap Najafgarh', href: '/locations/bike-scrap-dealer-najafgarh', locality: 'Najafgarh' },
      { keywordAnchor: 'Scooty scrap dealer Delhi', href: '/locations/scooty-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Scooty scrap Uttam Nagar', href: '/locations/bike-scrapping-uttam-nagar', locality: 'Uttam Nagar' },
      { keywordAnchor: 'Scooty scrapping Ghaziabad', href: '/locations/scooty-scrapping-ghaziabad', locality: 'Ghaziabad' },
    ],
    relatedPriorityPaths: [
      '/scooty-scrapping/honda-activa',
      '/scooty-scrapping/suzuki-access-125',
      '/scooty-scrapping/honda-dio',
    ],
    faqs: [
      {
        q: 'What manufacturing years of TVS Jupiter does SCRAP ROOT accept?',
        a: 'We accept every TVS Jupiter and Jupiter ZX manufactured from 2013 through 2021, whether running, accidental, or parked non-running for years.',
      },
      {
        q: 'Do you provide scrapping certificate support for TVS Jupiter?',
        a: 'Yes. You receive a written Vehicle Handover Acknowledgement at doorstep pickup plus statutory CoD/CVS scrapping certificate support through our authorised RVSF channel where eligible.',
      },
    ],
  },
  {
    path: '/scooty-scrapping/suzuki-access-125',
    slug: 'suzuki-access-125',
    vehicleType: 'Scooty',
    brand: 'Suzuki',
    modelName: 'Suzuki Access 125',
    catalogueModelIds: ['suzuki-access-125'],
    seoTitle: 'Suzuki Access 125 Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Suzuki Access 125 (2009–2021) in Delhi NCR. Free doorstep pickup, on-the-spot UPI/cash payment & documented handover with SCRAP ROOT.',
    h1: 'Scrap Your Old Suzuki Access 125 in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/hero_scrap_root_pickup_1796671668421.jpg',
    heroImageAlt: 'Suzuki Access 125 scooter scrapping and doorstep pickup in Delhi NCR',
    knownVariants: [
      'Access 125 Old Gen (2009–2015)',
      'New Access 125 SEP Drum / Disc (2016–2019)',
      'Access 125 BS6 / Special Edition (2020–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (Old Gen & SEP/BS6)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Open the seat compartment or inspect the lower rear chassis rail near the battery/floorboard cover to locate the Suzuki Access 125 frame number.',
    engineNumberGuide:
      'Stamped on the lower left crankcase beside the kick-start lever and rear transmission housing.',
    manufacturingVsRegistrationNote:
      '2009–2015 Access 125 units belong to the first-generation body style, while 2016–2021 units use the redesigned SEP frame. Confirm Mfg. Year on your RC.',
    bodyAndMaterialSummary:
      'Steel underbone chassis, metal front apron (on older/updated trims), 124cc cast-aluminium engine assembly, and steel/alloy wheels.',
    valuationFactors: [
      '125cc aluminium engine block mass and steel chassis completeness',
      'Presence of exhaust, wheels, front forks, and battery',
      'RC status and clear ownership verification at pickup',
    ],
    howToScrapSteps: [
      'Select your Suzuki Access 125 manufacturing year (2009–2021) and area.',
      'Get an upfront valuation offer via call or WhatsApp.',
      'Book free doorstep pickup from your home or society parking.',
      'Receive instant UPI/cash payment and written Handover Acknowledgement on site.',
    ],
    documentChecklist: [
      'Original Registration Certificate (RC) or verifiable Parivahan record',
      'Registered owner government photo ID',
      'Bank NOC if hypothecation is active on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Suzuki Access 125 scrap Delhi', href: '/locations/scooty-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Scooty scrapping Noida', href: '/locations/scooty-scrapping-noida', locality: 'Noida' },
      { keywordAnchor: 'Scooty scrapping Gurgaon', href: '/locations/scooty-scrapping-gurugram', locality: 'Gurgaon' },
      { keywordAnchor: 'Scooty scrap pickup Faridabad', href: '/locations/faridabad-scrapping', locality: 'Faridabad' },
    ],
    relatedPriorityPaths: [
      '/scooty-scrapping/honda-activa',
      '/scooty-scrapping/tvs-jupiter',
      '/scooty-scrapping/honda-dio',
    ],
    faqs: [
      {
        q: 'Can I scrap a 15-year-old 2009–2011 Suzuki Access 125 in Delhi?',
        a: 'Yes. First-generation 2009–2011 Suzuki Access 125 scooters approaching or past Delhi NCR’s 15-year petrol vehicle limit qualify for free doorstep pickup and on-the-spot payment.',
      },
      {
        q: 'What if my Suzuki Access 125 has been parked idle with a jammed brake or dead battery?',
        a: 'No problem. Our recovery team loads stationary or jammed scooters directly from residential lanes and society basements without charging pickup fees.',
      },
    ],
  },
  {
    path: '/bike-scrapping/bajaj-pulsar-180',
    slug: 'bajaj-pulsar-180',
    vehicleType: 'Bike',
    brand: 'Bajaj',
    modelName: 'Bajaj Pulsar 180 / 180F',
    catalogueModelIds: ['bajaj-pulsar-180'],
    seoTitle: 'Bajaj Pulsar 180 Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Bajaj Pulsar 180 or Pulsar 180F (2009–2021) in Delhi NCR. Free doorstep pickup, heavy-bike scrap valuation, instant UPI/cash & RVSF docs.',
    h1: 'Scrap Your Old Bajaj Pulsar 180 in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    heroImageAlt: 'Bajaj Pulsar 180 motorcycle scrap pickup in Delhi NCR by SCRAP ROOT',
    knownVariants: [
      'Pulsar 180 UG4 / DTS-i (2009–2016)',
      'Pulsar 180 BS4 Twin Disc (2017–2019)',
      'Pulsar 180F Neon Semi-Faired (2019–2021)',
      'Pulsar 180 Dagger Edge BS6 (2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (UG4, BS4, 180F & BS6)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Locate the 17-character MD2 Bajaj VIN stamped on the right side of the steering head tube underneath the front fork yoke.',
    engineNumberGuide:
      'Stamped on the left lower crankcase near the gear shift lever and clutch cover.',
    manufacturingVsRegistrationNote:
      'Bajaj Pulsar 180 transitioned from naked UG4/BS4 (2009–2019) to semi-faired Pulsar 180F (2019–2021) and back to naked BS6 in 2021. Always check the RC Manufacturing Year.',
    bodyAndMaterialSummary:
      'Heavier 178.6cc DTS-i cast-aluminium engine block, double-cradle steel frame, 15L steel fuel tank, beefy front forks, alloy wheels, and Nitrox rear suspension.',
    valuationFactors: [
      'Higher kerb weight (~145–151 kg) than 100–150cc commuter bikes boosts metal scrap recovery',
      'Intact 180cc twin-spark engine, steel fuel tank, dual disc assemblies, and exhaust muffler',
      'Clean RC record and absence of uncleared bank hypothecation',
    ],
    howToScrapSteps: [
      'Select your Pulsar 180 / 180F manufacturing year (2009–2021) and NCR area below.',
      'Get a transparent weight-and-completeness scrap valuation over phone or WhatsApp.',
      'Book free doorstep pickup from Delhi, Dwarka, Najafgarh, Mayapuri, Noida, Gurugram, Ghaziabad, or Faridabad.',
      'Receive instant UPI/cash payment before loading plus handover receipt and RVSF certificate coordination.',
    ],
    documentChecklist: [
      'Original Registration Certificate (RC) or verified Parivahan digital RC',
      'Owner Aadhaar / PAN photo ID for handover receipt',
      'Bank NOC / Form 35 if an active loan hypothecation is printed on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Bajaj Pulsar 180 scrap dealer Delhi', href: '/locations/bike-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Bajaj bike scrap Mayapuri', href: '/locations/bike-scrapping-mayapuri', locality: 'Mayapuri' },
      { keywordAnchor: 'Bajaj Pulsar scrap Noida', href: '/locations/bike-scrapping-noida', locality: 'Noida' },
      { keywordAnchor: 'Bajaj Pulsar scrap Gurgaon', href: '/locations/bike-scrapping-gurugram', locality: 'Gurgaon' },
    ],
    relatedPriorityPaths: [
      '/bike-scrapping/bajaj-pulsar-150',
      '/bike-scrapping/tvs-apache-rtr-160',
      '/bike-scrapping/bajaj-platina-100',
    ],
    faqs: [
      {
        q: 'Does a Bajaj Pulsar 180 fetch a higher scrap price than a 100cc commuter bike?',
        a: 'Yes. Because the Pulsar 180 carries a heavier double-cradle steel chassis, larger 178.6cc engine assembly, heavier forks, and twin-disc hardware, its recoverable metal weight is typically higher than 100–110cc bikes.',
      },
      {
        q: 'Can SCRAP ROOT pick up a non-running or accidental Pulsar 180F from basement parking?',
        a: 'Yes. Our recovery team brings ramps and loading support for jammed-brake, rusted, or accidental Pulsar 180/180F motorcycles at zero towing cost across Delhi NCR.',
      },
      {
        q: 'Are Pulsar 180 engine parts or alloy wheels resold after scrapping?',
        a: 'No. Under our 100% No-Misuse Commitment, we never resell engines, frames, discs, alloy wheels, or tyres.',
      },
    ],
  },
  {
    path: '/bike-scrapping/yamaha-fz',
    slug: 'yamaha-fz',
    vehicleType: 'Bike',
    brand: 'Yamaha',
    modelName: 'Yamaha FZ / FZ16 / FZ-FI',
    catalogueModelIds: ['yamaha-fz16', 'yamaha-fz'],
    seoTitle: 'Yamaha FZ & FZ16 Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Yamaha FZ16 or FZ-FI (2009–2021) in Delhi NCR. Free doorstep pickup, fair scrap valuation, on-the-spot UPI/cash & scrapping documentation.',
    h1: 'Scrap Your Old Yamaha FZ / FZ16 in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    heroImageAlt: 'Yamaha FZ16 and FZ-FI motorcycle scrap pickup in Delhi NCR',
    knownVariants: [
      'Yamaha FZ16 153cc Carburetted (2009–2014)',
      'Yamaha FZ-FI Version 2.0 149cc (2014–2018)',
      'Yamaha FZ-FI Version 3.0 ABS / BS6 (2019–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (FZ16 Carb, FZ-FI V2 & V3)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Check the 17-character ME1 Yamaha VIN stamped on the right side of the steering head tube behind the headlamp stay.',
    engineNumberGuide:
      'Stamped on the upper-left crankcase behind the cylinder barrel near the chain sprocket cover.',
    manufacturingVsRegistrationNote:
      '2009–2014 units are 153cc carburetted FZ16 bikes, whereas 2014–2021 units are 149cc fuel-injected FZ-FI V2/V3 models. Match the RC Manufacturing Year.',
    bodyAndMaterialSummary:
      'Diamond tubular steel frame, thick 41mm telescopic forks, wide alloy rims, cast-aluminium 149cc/153cc engine block, and stubby midship muffler.',
    valuationFactors: [
      'Diamond frame, wide alloy wheels, heavy 41mm front forks, and intact aluminium crankcase',
      'Presence of exhaust canister, battery tray, wiring harness, and front disc brake kit',
      'Clear RC ownership documentation for safe de-registration coordination',
    ],
    howToScrapSteps: [
      'Select your Yamaha FZ16 or FZ-FI variant and manufacturing year (2009–2021).',
      'Receive an upfront scrap valuation with zero pickup or loading charges.',
      'Confirm a convenient doorstep pickup slot anywhere in Delhi NCR.',
      'Verify handover receipt, collect instant UPI/cash payment, and opt for RVSF scrapping certificate support.',
    ],
    documentChecklist: [
      'Original Registration Certificate (RC) or verifiable Parivahan digital RC',
      'Owner Aadhaar or PAN photo ID',
      'Loan closure NOC if hypothecation is still active on RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Yamaha FZ scrap Ghaziabad', href: '/locations/bike-scrapping-ghaziabad', locality: 'Ghaziabad' },
      { keywordAnchor: 'Yamaha FZ scrap dealer Delhi', href: '/locations/bike-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Yamaha bike scrap Noida', href: '/locations/bike-scrapping-noida', locality: 'Noida' },
      { keywordAnchor: 'Yamaha bike scrap Gurgaon', href: '/locations/bike-scrapping-gurugram', locality: 'Gurgaon' },
    ],
    relatedPriorityPaths: [
      '/bike-scrapping/yamaha-fzs',
      '/bike-scrapping/bajaj-pulsar-150',
      '/bike-scrapping/tvs-apache-rtr-160',
    ],
    faqs: [
      {
        q: 'Do you scrap old 2009–2014 carburetted Yamaha FZ16 bikes that are past 15 years in Delhi?',
        a: 'Yes. Many 2009–2011 Yamaha FZ16 motorcycles in Delhi NCR have crossed the 15-year petrol vehicle limit. We provide free home pickup and instant UPI/cash payout.',
      },
      {
        q: 'What if the plastic tank shrouds on my Yamaha FZ are broken or missing?',
        a: 'Broken fibre tank shrouds or missing side panels do not stop pickup. Valuation depends primarily on the steel frame, engine assembly, forks, and alloy wheels.',
      },
      {
        q: 'Can I request dismantling proof for my Yamaha FZ?',
        a: 'Yes. We provide a written handover receipt immediately and can share chassis/dismantling photo or video proof on request.',
      },
    ],
  },
  {
    path: '/bike-scrapping/yamaha-fzs',
    slug: 'yamaha-fzs',
    vehicleType: 'Bike',
    brand: 'Yamaha',
    modelName: 'Yamaha FZ-S / FZ-S FI',
    catalogueModelIds: ['yamaha-fz-s', 'yamaha-fz-s-fi'],
    seoTitle: 'Yamaha FZ-S & FZS FI Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Yamaha FZ-S or FZ-S FI V2/V3 (2009–2021) in Delhi NCR. Free doorstep pickup, instant UPI/cash payment & 100% No-Misuse Commitment.',
    h1: 'Scrap Your Old Yamaha FZ-S in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    heroImageAlt: 'Yamaha FZ-S and FZ-S FI motorcycle scrap pickup across Delhi NCR',
    knownVariants: [
      'FZ-S Carburetted V1 (2009–2014)',
      'FZ-S FI Version 2.0 Single / Dual Disc (2014–2019)',
      'FZ-S FI Version 3.0 ABS / BS6 (2019–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (FZ-S V1 Carb, V2 FI & V3 ABS)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Read the 17-character ME1 chassis VIN stamped on the right side of the steering head pipe behind the headlamp cowling.',
    engineNumberGuide:
      'Located on the upper left crankcase housing behind the cylinder block.',
    manufacturingVsRegistrationNote:
      '2009–2014 models are 153cc carburetted FZ-S V1, while 2014+ models are 149cc fuel-injected FZ-S FI V2/V3. Verify Mfg. Year on your RC.',
    bodyAndMaterialSummary:
      'Diamond steel frame, wide alloy wheels, 41mm heavy telescopic front forks, midship exhaust muffler, and cast-aluminium 149cc/153cc engine block.',
    valuationFactors: [
      'Substantial diamond frame, 41mm front forks, wide alloy rims, and intact engine block',
      'Completeness of exhaust, fuel tank assembly, and electrical harness',
      'RC verification and clear ownership documents',
    ],
    howToScrapSteps: [
      'Select your Yamaha FZ-S generation and year (2009–2021) below.',
      'Receive a fair scrap offer with no hidden pickup fees.',
      'Schedule free doorstep recovery anywhere in Delhi, Ghaziabad, Noida, Gurgaon, or Faridabad.',
      'Collect instant UPI/cash payment and written handover acknowledgement.',
    ],
    documentChecklist: [
      'Original RC or verifiable Parivahan digital registration record',
      'Owner photo ID verified at pickup',
      'Bank NOC if an earlier loan hypothecation is printed on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Yamaha FZS scrap Ghaziabad', href: '/locations/bike-scrapping-ghaziabad', locality: 'Ghaziabad' },
      { keywordAnchor: 'Yamaha FZS scrap dealer Delhi', href: '/locations/bike-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Bike scrap Noida', href: '/locations/bike-scrapping-noida', locality: 'Noida' },
      { keywordAnchor: 'Bike scrap Gurgaon', href: '/locations/bike-scrapping-gurugram', locality: 'Gurgaon' },
    ],
    relatedPriorityPaths: [
      '/bike-scrapping/yamaha-fz',
      '/bike-scrapping/bajaj-pulsar-150',
      '/bike-scrapping/tvs-apache-rtr-160',
    ],
    faqs: [
      {
        q: 'Do you scrap both old carburetted Yamaha FZ-S V1 and fuel-injected FZ-S FI bikes?',
        a: 'Yes. We scrap all 2009–2014 FZ-S V1 bikes and 2014–2021 FZ-S FI V2/V3 bikes across Delhi NCR with free doorstep pickup.',
      },
      {
        q: 'Are Yamaha FZ-S alloy wheels or engines resold after pickup?',
        a: 'Never. Under our 100% No-Misuse Commitment, engines, frames, alloy wheels, and even tyres are never resold into second-hand markets.',
      },
    ],
  },
  {
    path: '/bike-scrapping/royal-enfield-classic-350',
    slug: 'royal-enfield-classic-350',
    vehicleType: 'Bike',
    brand: 'Royal Enfield',
    modelName: 'Royal Enfield Classic 350',
    catalogueModelIds: ['re-classic-350'],
    seoTitle: 'Scrap Royal Enfield Classic 350 (2009–2021) | SCRAP ROOT',
    metaDescription:
      'Scrap your old Royal Enfield Classic 350 (2009–2021) in Delhi NCR. Heavy kerb-weight valuation, free doorstep pickup & on-the-spot UPI/cash payment.',
    h1: 'Scrap Your Old Royal Enfield Classic 350 in Delhi NCR – Free Pickup',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    heroImageAlt: 'Royal Enfield Classic 350 heavy motorcycle scrapping in Delhi NCR by SCRAP ROOT',
    knownVariants: [
      'Classic 350 UCE Carb (2009–2019)',
      'Classic 350 Signals / Gunmetal Grey / Redditch (2017–2021)',
      'Classic 350 BS6 / J-Series Reborn (2020–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (UCE & BS6)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Stamped vertically on the right side of the steering head tube near the front fork assembly.',
    engineNumberGuide:
      'Stamped on the left side crankcase beneath the cylinder barrel on UCE Classic 350 engines.',
    manufacturingVsRegistrationNote:
      'Classic 350 debuted in late 2009 with the UCE 346cc engine and moved to BS6 EFI in 2020. Verify the Mfg. Year on your RC carefully.',
    bodyAndMaterialSummary:
      'Heavy-gauge steel single-downtube chassis, all-metal mudguards, metal fuel tank, metal toolboxes, heavy 346cc aluminium/iron powertrain, and long chrome/black steel exhaust.',
    valuationFactors: [
      'Significantly higher all-metal kerb weight (~187–195 kg) yields premium ferrous and aluminium scrap recovery',
      'Completeness of original metal mudguards, tank, heavy silencer, and engine assembly',
      'Clear RC ownership and hypothecation status',
    ],
    howToScrapSteps: [
      'Select your Classic 350 manufacturing year (2009–2021) and Delhi NCR locality.',
      'Receive a heavy-motorcycle kerb-weight valuation over call or WhatsApp.',
      'Schedule free doorstep pickup with our recovery vehicle—no pushing a 190+ kg non-running bike to a scrap market.',
      'Complete chassis check, receive instant UPI/cash payment, and get signed handover records.',
    ],
    documentChecklist: [
      'Original RC smart card or paper booklet',
      'Registered owner government photo ID at pickup',
      'Bank NOC if loan hypothecation appears on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Royal Enfield Classic 350 scrap Delhi', href: '/locations/bike-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Royal Enfield scrap Faridabad', href: '/locations/faridabad-scrapping', locality: 'Faridabad' },
      { keywordAnchor: 'Heavy bike scrap Gurgaon', href: '/locations/bike-scrapping-gurugram', locality: 'Gurgaon' },
      { keywordAnchor: 'Bike scrap pickup Noida', href: '/locations/bike-scrapping-noida', locality: 'Noida' },
    ],
    relatedPriorityPaths: [
      '/bike-scrapping/royal-enfield-bullet-350',
      '/bike-scrapping/bajaj-pulsar-180',
      '/bike-scrapping/yamaha-fzs',
    ],
    faqs: [
      {
        q: 'Why does a Royal Enfield Classic 350 receive a higher scrap quote than 100cc bikes?',
        a: 'The Classic 350 uses heavy-gauge steel mudguards, metal side boxes, a large steel tank, and a heavier 350cc powertrain, giving it substantially higher recoverable metal weight.',
      },
      {
        q: 'How do you load a non-running 195 kg Classic 350 from basement parking?',
        a: 'Our trained recovery crew brings loading ramps and equipment to safely extract heavy non-running Royal Enfield motorcycles from basement or street parking free of charge.',
      },
    ],
  },
  {
    path: '/bike-scrapping/royal-enfield-bullet-350',
    slug: 'royal-enfield-bullet-350',
    vehicleType: 'Bike',
    brand: 'Royal Enfield',
    modelName: 'Royal Enfield Bullet 350',
    catalogueModelIds: ['re-bullet-350', 're-bullet-electra', 're-bullet-500'],
    seoTitle: 'Scrap Royal Enfield Bullet 350 (2009–2021) | SCRAP ROOT',
    metaDescription:
      'Scrap your old Royal Enfield Bullet 350 or Electra (2009–2021) in Delhi NCR. Free doorstep pickup, heavy metal valuation & on-the-spot UPI/cash payment.',
    h1: 'Scrap Your Old Royal Enfield Bullet 350 in Delhi NCR – Free Pickup',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    heroImageAlt: 'Royal Enfield Bullet 350 doorstep scrapping service across Delhi NCR',
    knownVariants: [
      'Bullet 350 Standard Cast Iron / UCE (2009–2019)',
      'Bullet Electra / 350 ES (2009–2021)',
      'Bullet 350X / BS6 (2019–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (Standard & Electra)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Check the right side of the steering neck tube for the stamped Bullet 350 chassis number.',
    engineNumberGuide:
      'Stamped on the left engine crankcase below the cylinder barrel; verify against your original RC.',
    manufacturingVsRegistrationNote:
      '2009–2010 Bullet models transitioned from Cast Iron to UCE engines; confirm the exact Mfg. Year listed on your RC.',
    bodyAndMaterialSummary:
      'All-metal steel frame, heavy mudguards, metal fuel tank, steel exhaust, and high-mass 346cc cast-iron or UCE aluminium powertrain.',
    valuationFactors: [
      'Heavy all-metal construction and 350cc powertrain mass',
      'Completeness of wheels, steel fenders, tank, and silencer',
      'Original RC verification and Delhi NCR pickup confirmation',
    ],
    howToScrapSteps: [
      'Select your Bullet 350 / Electra manufacturing year and Delhi NCR locality.',
      'Get an upfront valuation offer over phone or WhatsApp.',
      'Book free doorstep pickup from your home or society.',
      'Collect instant UPI/cash payment and signed handover receipt at pickup.',
    ],
    documentChecklist: [
      'Original Registration Certificate (RC) or Parivahan verification record',
      'Registered owner government photo ID',
      'Bank NOC if hypothecation is active on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Royal Enfield Bullet scrap Faridabad', href: '/locations/faridabad-scrapping', locality: 'Faridabad' },
      { keywordAnchor: 'Bullet 350 scrap dealer Delhi', href: '/locations/bike-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Bike scrap Mayapuri', href: '/locations/bike-scrapping-mayapuri', locality: 'Mayapuri' },
      { keywordAnchor: 'Bike scrap Ghaziabad', href: '/locations/bike-scrapping-ghaziabad', locality: 'Ghaziabad' },
    ],
    relatedPriorityPaths: [
      '/bike-scrapping/royal-enfield-classic-350',
      '/bike-scrapping/bajaj-pulsar-150',
      '/bike-scrapping/hero-splendor-plus',
    ],
    faqs: [
      {
        q: 'Do you scrap 15-year-old Cast Iron and UCE Royal Enfield Bullet 350 bikes?',
        a: 'Yes. We retire both Cast Iron and UCE Bullet 350 / Electra models across Delhi, Faridabad, Gurgaon, Noida, and Ghaziabad with free doorstep pickup and zero part resale.',
      },
    ],
  },
  {
    path: '/bike-scrapping/honda-shine',
    slug: 'honda-shine',
    vehicleType: 'Bike',
    brand: 'Honda',
    modelName: 'Honda CB Shine / Shine 125',
    catalogueModelIds: ['honda-shine', 'honda-cb-shine-sp', 'honda-sp-125'],
    seoTitle: 'Honda Shine 125 Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Honda CB Shine or Shine SP (2009–2021) in Delhi NCR. Free doorstep pickup, on-the-spot UPI/cash payment & scrapping documentation support.',
    h1: 'Scrap Your Old Honda Shine 125 in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    heroImageAlt: 'Honda CB Shine 125 motorcycle scrapping in Delhi NCR by SCRAP ROOT',
    knownVariants: [
      'CB Shine Drum / Disc (2009–2019)',
      'CB Shine SP 5-Speed (2015–2019)',
      'Shine BS6 5-Speed (2020–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (CB Shine, SP & BS6)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Stamped on the right side of the steering head tube behind the front headlamp cowl.',
    engineNumberGuide:
      'Stamped on the lower left crankcase behind the gear shift lever.',
    manufacturingVsRegistrationNote:
      'CB Shine (4-speed) ran through 2019, CB Shine SP from 2015–2019, and Shine BS6 (5-speed) from 2020 onward. Confirm Mfg. Year on your RC.',
    bodyAndMaterialSummary:
      'Diamond steel frame, metal fuel tank, 124.7cc cast-aluminium engine & gearbox, and alloy/spoke wheels.',
    valuationFactors: [
      'Intact 125cc aluminium engine block, diamond steel chassis, and metal fuel tank',
      'Completeness of wheels, exhaust muffler, and front fork assembly',
      'Clear RC ownership status',
    ],
    howToScrapSteps: [
      'Select your Honda Shine variant and manufacturing year (2009–2021).',
      'Get an upfront valuation via call or WhatsApp.',
      'Schedule free doorstep pickup across Delhi NCR.',
      'Receive instant UPI/cash payment and signed Handover Acknowledgement.',
    ],
    documentChecklist: [
      'Original RC or verifiable Parivahan digital record',
      'Registered owner government photo ID at handover',
      'Loan NOC if hypothecation is active on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Honda Shine scrap dealer Delhi', href: '/locations/bike-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Bike scrap Noida', href: '/locations/bike-scrapping-noida', locality: 'Noida' },
      { keywordAnchor: 'Bike scrap Gurgaon', href: '/locations/bike-scrapping-gurugram', locality: 'Gurgaon' },
      { keywordAnchor: 'Bike scrap Uttam Nagar', href: '/locations/bike-scrapping-uttam-nagar', locality: 'Uttam Nagar' },
    ],
    relatedPriorityPaths: [
      '/bike-scrapping/hero-splendor-plus',
      '/bike-scrapping/bajaj-platina-100',
      '/scooty-scrapping/honda-activa',
    ],
    faqs: [
      {
        q: 'Can I scrap a non-running Honda CB Shine with an expired 15-year RC?',
        a: 'Yes. Expired 15-year petrol bikes are eligible for responsible scrapping and free doorstep pickup across Delhi NCR with SCRAP ROOT.',
      },
    ],
  },
  {
    path: '/bike-scrapping/bajaj-platina-100',
    slug: 'bajaj-platina-100',
    vehicleType: 'Bike',
    brand: 'Bajaj',
    modelName: 'Bajaj Platina 100',
    catalogueModelIds: ['bajaj-platina-100', 'bajaj-platina-110'],
    seoTitle: 'Bajaj Platina 100 Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Bajaj Platina 100 or 110 (2009–2021) in Delhi NCR. Free doorstep pickup, on-the-spot UPI/cash payment & transparent documentation.',
    h1: 'Scrap Your Old Bajaj Platina 100 in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    heroImageAlt: 'Bajaj Platina 100 commuter bike scrapping pickup in Delhi NCR',
    knownVariants: [
      'Platina 100 DTS-Si (2009–2014)',
      'Platina 100 ES Comfortec (2015–2021)',
      'Platina 100 KS / BS6 (2019–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (Platina 100 & ES Comfortec)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Check the right side of the front steering head pipe for the stamped 17-character Bajaj chassis VIN.',
    engineNumberGuide:
      'Stamped on the lower left engine crankcase near the gear pedal.',
    manufacturingVsRegistrationNote:
      'Platina 100 ran continuously across 2009–2021, while Platina 110 debuted in late 2018. Check Mfg. Year on your RC.',
    bodyAndMaterialSummary:
      'Tubular single-downtube steel frame, metal fuel tank, 102cc aluminium engine, and steel/alloy wheels.',
    valuationFactors: [
      'Complete steel frame, metal tank, exhaust, and 100cc aluminium engine assembly',
      'Presence of wheels, shock absorbers, and battery',
      'RC availability and confirmed Delhi NCR pickup locality',
    ],
    howToScrapSteps: [
      'Select your Platina manufacturing year (2009–2021) and city/locality.',
      'Review our fair upfront scrap valuation.',
      'Book free doorstep pickup from home or workplace.',
      'Receive on-the-spot UPI/cash payment and written handover acknowledgement.',
    ],
    documentChecklist: [
      'Original Registration Certificate (RC) or Parivahan record',
      'Owner government photo ID checked at handover',
      'Loan NOC if hypothecation is active on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Bajaj Platina scrap Delhi', href: '/locations/bike-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Bike scrap pickup Ghaziabad', href: '/locations/bike-scrapping-ghaziabad', locality: 'Ghaziabad' },
      { keywordAnchor: 'Bike scrap Faridabad', href: '/locations/faridabad-scrapping', locality: 'Faridabad' },
      { keywordAnchor: 'Bike scrap Najafgarh', href: '/locations/bike-scrap-dealer-najafgarh', locality: 'Najafgarh' },
    ],
    relatedPriorityPaths: [
      '/bike-scrapping/hero-splendor-plus',
      '/bike-scrapping/honda-shine',
      '/bike-scrapping/bajaj-pulsar-150',
    ],
    faqs: [
      {
        q: 'Is there any pickup fee for scrapping an old Bajaj Platina 100?',
        a: 'No. Doorstep pickup is 100% free within our confirmed Delhi NCR service areas, and payment is made on the spot before loading.',
      },
    ],
  },
  {
    path: '/scooty-scrapping/honda-dio',
    slug: 'honda-dio',
    vehicleType: 'Scooty',
    brand: 'Honda',
    modelName: 'Honda Dio',
    catalogueModelIds: ['honda-dio'],
    seoTitle: 'Honda Dio Scrap Dealer Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Honda Dio scooty (2009–2021) in Delhi NCR. Free doorstep pickup in Dwarka, Delhi, Noida & Gurgaon, on-the-spot payment & 100% No-Misuse.',
    h1: 'Scrap Your Old Honda Dio Scooty in Delhi NCR – Free Doorstep Pickup',
    heroImage: '/src/assets/images/hero_scrap_root_pickup_1796671668421.jpg',
    heroImageAlt: 'Honda Dio scooty scrap pickup across Dwarka and Delhi NCR by SCRAP ROOT',
    knownVariants: [
      'Dio 102cc Old Gen (2009–2011)',
      'Dio 110cc HET (2012–2019)',
      'Dio DLX / BS6 (2018–2021)',
    ],
    manufacturingYearsLabel: '2009 – 2021 (102cc & 110cc HET/BS6)',
    validYears: buildYearRange(2009, 2021),
    chassisIdentificationGuide:
      'Stamped on the rear frame rail beneath the seat hinge or behind the floorboard access cover.',
    engineNumberGuide:
      'Located on the lower left crankcase housing beside the kick-start lever.',
    manufacturingVsRegistrationNote:
      '2009–2011 Honda Dio models used the 102cc engine, while 2012–2021 models use the 110cc HET engine. Always check RC Mfg. Year.',
    bodyAndMaterialSummary:
      'Underbone tubular steel chassis with fibre outer bodywork, 102cc/110cc cast-aluminium engine, exhaust muffler, and steel wheels.',
    valuationFactors: [
      'Intact underbone steel chassis and cast-aluminium engine/CVT assembly',
      'Presence of wheels, front forks, exhaust, and battery (cracked fibre panels are accepted)',
      'RC status and registered owner verification',
    ],
    howToScrapSteps: [
      'Select your Honda Dio manufacturing year (2009–2021) and locality.',
      'Get an upfront valuation via WhatsApp or phone.',
      'Book free doorstep pickup from Dwarka, Delhi, Noida, Gurgaon, Ghaziabad, or Faridabad.',
      'Receive on-the-spot UPI/cash payment and signed Handover Acknowledgement.',
    ],
    documentChecklist: [
      'Original RC or verifiable Parivahan digital record',
      'Registered owner government photo ID',
      'Loan NOC if hypothecation is active on the RC',
    ],
    localNcrLinks: [
      { keywordAnchor: 'Honda Dio scrap Dwarka', href: '/locations/bike-scrap-dealer-dwarka', locality: 'Dwarka' },
      { keywordAnchor: 'Scooty scrap dealer Delhi', href: '/locations/scooty-scrap-dealer-delhi', locality: 'Delhi' },
      { keywordAnchor: 'Scooty scrap Noida', href: '/locations/scooty-scrapping-noida', locality: 'Noida' },
      { keywordAnchor: 'Scooty scrap Gurgaon', href: '/locations/scooty-scrapping-gurugram', locality: 'Gurgaon' },
    ],
    relatedPriorityPaths: [
      '/scooty-scrapping/honda-activa',
      '/scooty-scrapping/tvs-jupiter',
      '/scooty-scrapping/suzuki-access-125',
    ],
    faqs: [
      {
        q: 'Will you accept a Honda Dio with broken plastic panels or a locked handle?',
        a: 'Yes. Cracked or faded fibre panels, dead batteries, and flat tyres are completely fine—our valuation focuses on the underlying steel frame and aluminium engine assembly.',
      },
    ],
  },
];

export function findPriorityModelDetailByPath(
  pathname: string
): PriorityModelDetailProfile | undefined {
  const clean =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return PRIORITY_MODEL_DETAIL_PAGES.find((p) => p.path === clean);
}

// Contextual Model + Location keyword combinations (Part 6 — no spammy doorway pages!)
export const MODEL_LOCATION_CONTEXTUAL_LINKS = [
  {
    keyword: 'Bajaj Pulsar 150 scrap dealer Delhi',
    modelPath: '/bike-scrapping/bajaj-pulsar-150',
    locationPath: '/locations/bike-scrap-dealer-delhi',
    city: 'Delhi',
    brand: 'Bajaj',
    model: 'Pulsar 150',
    vehicleType: 'Bike' as CatalogueVehicleType,
  },
  {
    keyword: 'Honda Activa scrap Delhi',
    modelPath: '/scooty-scrapping/honda-activa',
    locationPath: '/locations/scooty-scrap-dealer-delhi',
    city: 'Delhi',
    brand: 'Honda',
    model: 'Activa',
    vehicleType: 'Scooty' as CatalogueVehicleType,
  },
  {
    keyword: 'Hero Splendor scrap dealer Gurgaon',
    modelPath: '/bike-scrapping/hero-splendor-plus',
    locationPath: '/locations/bike-scrapping-gurugram',
    city: 'Gurgaon',
    brand: 'Hero',
    model: 'Splendor Plus',
    vehicleType: 'Bike' as CatalogueVehicleType,
  },
  {
    keyword: 'TVS Apache scrap Noida',
    modelPath: '/bike-scrapping/tvs-apache-rtr-160',
    locationPath: '/locations/bike-scrapping-noida',
    city: 'Noida',
    brand: 'TVS',
    model: 'Apache RTR 160',
    vehicleType: 'Bike' as CatalogueVehicleType,
  },
  {
    keyword: 'Yamaha FZ scrap Ghaziabad',
    modelPath: '/bike-scrapping/yamaha-fz',
    locationPath: '/locations/bike-scrapping-ghaziabad',
    city: 'Ghaziabad',
    brand: 'Yamaha',
    model: 'FZ / FZ16',
    vehicleType: 'Bike' as CatalogueVehicleType,
  },
  {
    keyword: 'Royal Enfield Bullet scrap Faridabad',
    modelPath: '/bike-scrapping/royal-enfield-bullet-350',
    locationPath: '/locations/faridabad-scrapping',
    city: 'Faridabad',
    brand: 'Royal Enfield',
    model: 'Bullet 350',
    vehicleType: 'Bike' as CatalogueVehicleType,
  },
  {
    keyword: 'Honda Dio scrap Dwarka',
    modelPath: '/scooty-scrapping/honda-dio',
    locationPath: '/locations/bike-scrap-dealer-dwarka',
    city: 'Dwarka',
    brand: 'Honda',
    model: 'Dio',
    vehicleType: 'Scooty' as CatalogueVehicleType,
  },
  {
    keyword: 'TVS Jupiter scrap Najafgarh',
    modelPath: '/scooty-scrapping/tvs-jupiter',
    locationPath: '/locations/bike-scrap-dealer-najafgarh',
    city: 'Najafgarh',
    brand: 'TVS',
    model: 'Jupiter',
    vehicleType: 'Scooty' as CatalogueVehicleType,
  },
];
