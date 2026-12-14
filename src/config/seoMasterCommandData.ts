// ============================================================================
// SCRAP ROOT — ULTIMATE SEO DOMINATION & WEBSITE ENGINEERING MASTER COMMAND
// Model-Specific SEO Profiles, 30-Page Matrix, 30-Article Editorial Plan,
// Meta Pixel & Conversion Tracking Engine, Review Workflow & 18 Deliverables
// ============================================================================

export interface TwoWheelerModelSeoProfile {
  slug: string;
  brand: 'Honda' | 'TVS' | 'Hero' | 'Bajaj' | 'Suzuki' | 'Yamaha' | 'Royal Enfield';
  modelName: string;
  category: 'Scooty' | 'Bike';
  displacementClass: string;
  approxKerbWeightRange: string;
  bodyConstruction: string;
  targetKeyword: string;
  seoTitle: string;
  metaDescription: string;
  eligibilitySummary: string;
  valuationFactors: string[];
  conditionAcceptance: string;
  documentRequirements: string[];
  pickupProcedure: string;
  noMisuseNote: string;
  /** When a dedicated transactional /bike-scrapping/* or /scooty-scrapping/* page exists, link upward to prevent keyword cannibalization */
  primaryTransactionalPath?: string;
}

export const TWO_WHEELER_MODEL_PROFILES: TwoWheelerModelSeoProfile[] = [
  // HONDA
  {
    slug: 'honda-activa-scrapping',
    brand: 'Honda',
    modelName: 'Honda Activa (1st Gen, 3G, 4G, 5G, 6G & Activa 125)',
    category: 'Scooty',
    displacementClass: '102cc – 124cc Gearless Scooter',
    approxKerbWeightRange: '106 kg – 111 kg',
    bodyConstruction: 'Steel Metal Body Panels (High Ferrous Recovery)',
    targetKeyword: 'Honda Activa kerb weight & scrap valuation factors',
    seoTitle: 'Honda Activa Scrap Weight & Valuation Guide | SCRAP ROOT',
    metaDescription:
      'Educational guide to Honda Activa scrap valuation factors: 106–111 kg metal body kerb weight, ferrous steel vs aluminium recovery & RC documents in Delhi NCR.',
    eligibilitySummary:
      'All generations of Honda Activa (2001–2012+ 15-year ELV units, non-running units, rusted floorboard units, or accident-damaged scooters) registered in DL, HR, or UP.',
    valuationFactors: [
      'Full steel metal body panels yield higher ferrous steel weight than fibre scooters',
      'Completeness of aluminium engine crankcase, CVT variator, and both wheel rims',
      'Original Registration Certificate (RC) and clear ownership status',
    ],
    conditionAcceptance:
      'Accepted in running, non-starting, flat-tyre, jammed rear-wheel, or accident-damaged condition.',
    documentRequirements: [
      'Original RC or verifiable Parivahan registration record',
      'Registered owner government photo ID',
      'Signed doorstep Vehicle Handover Acknowledgement',
    ],
    pickupProcedure:
      'Our doorstep team loads non-running Activa scooters directly from society stilt parking or residential lanes, settles agreed payment via UPI/bank transfer before loading, and logs chassis details.',
    noMisuseNote:
      '100% No-Misuse Commitment: Your old Activa will never be used for illegal local deliveries. Neither engine, metal panels, nor tyres are resold.',
    primaryTransactionalPath: '/scooty-scrapping/honda-activa',
  },
  {
    slug: 'honda-dio-scrapping',
    brand: 'Honda',
    modelName: 'Honda Dio (102cc / 110cc Gearless Moto-Scooter)',
    category: 'Scooty',
    displacementClass: '102cc – 109.5cc Gearless Scooter',
    approxKerbWeightRange: '103 kg – 105 kg',
    bodyConstruction: 'Underbone Steel Frame with High-Impact Fibre Bodywork',
    targetKeyword: 'Honda Dio kerb weight & fibre vs metal scrap valuation',
    seoTitle: 'Honda Dio Scrap Weight & Valuation Guide | SCRAP ROOT',
    metaDescription:
      'Learn how Honda Dio scrap value is calculated: 103–105 kg kerb weight, fibre panel vs underbone steel frame weight, aluminium engine mass & RC requirements.',
    eligibilitySummary:
      'Eligible for 15+ year end-of-life Honda Dio units, long-parked college commuters, and mechanically seized or accidental scooters across Delhi NCR.',
    valuationFactors: [
      'Underbone steel frame mass and cast-aluminium HET engine block',
      'Presence of both wheels, front suspension forks, exhaust muffler, and battery',
      'Document verification and confirmed Delhi NCR pickup zone',
    ],
    conditionAcceptance:
      'Accepted even with cracked fibre panels, dead battery, locked handle, or flat tyres.',
    documentRequirements: [
      'Original Registration Certificate (RC)',
      'Owner photo ID proof',
      'Signed scrapping handover form at pickup',
    ],
    pickupProcedure:
      'Scheduled doorstep pickup across Delhi, Noida, Gurugram, Ghaziabad, and Faridabad with on-spot UPI/bank payment.',
    noMisuseNote:
      'Every Honda Dio is permanently dismantled for metal recycling—zero spare parts or tyres are sold.',
    primaryTransactionalPath: '/scooty-scrapping/honda-dio',
  },
  {
    slug: 'honda-shine-scrapping',
    brand: 'Honda',
    modelName: 'Honda CB Shine / Shine 125',
    category: 'Bike',
    displacementClass: '124.7cc Geared Commuter Motorcycle',
    approxKerbWeightRange: '113 kg – 122 kg',
    bodyConstruction: 'Diamond Steel Frame, Metal Fuel Tank & Alloy/Spoke Wheels',
    targetKeyword: 'Honda Shine 125 kerb weight & scrap valuation factors',
    seoTitle: 'Honda Shine 125 Scrap Value & Weight Guide | SCRAP ROOT',
    metaDescription:
      'Understand Honda CB Shine 125 scrap valuation: 113–122 kg kerb weight, diamond steel frame, 125cc aluminium engine recovery & Delhi NCR handover checklist.',
    eligibilitySummary:
      'All 15-year-old, seized-engine, or damaged Honda CB Shine motorcycles across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
    valuationFactors: [
      '125cc aluminium engine & gearbox mass plus diamond steel chassis frame',
      'Alloy wheels, telescopic forks, metal tank, and exhaust completeness',
      'RC and hypothecation status',
    ],
    conditionAcceptance:
      'Running, non-running, rusted exhaust, or stationary parking-lot bikes accepted.',
    documentRequirements: [
      'Original RC smart card or paper book',
      'Owner government photo ID',
      'Bank NOC if loan hypothecation is active on RC',
    ],
    pickupProcedure:
      'Free doorstep pickup with chassis imprint verification, instant payment before loading, and written handover receipt.',
    noMisuseNote:
      'Your Honda Shine engine and frame are permanently cut and recycled—never resold in rural second-hand markets.',
    primaryTransactionalPath: '/bike-scrapping/honda-shine',
  },
  {
    slug: 'honda-unicorn-scrapping',
    brand: 'Honda',
    modelName: 'Honda Unicorn 150 / CB Unicorn 160',
    category: 'Bike',
    displacementClass: '149.1cc – 162.7cc Commuter Motorcycle',
    approxKerbWeightRange: '139 kg – 146 kg',
    bodyConstruction: 'Heavy Diamond Steel Frame, Monoshock Suspension & Alloy Wheels',
    targetKeyword: 'Honda Unicorn 150 bike scrapping Delhi NCR',
    seoTitle: 'Honda Unicorn 150 Bike Scrapping Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Retire your old Honda Unicorn 150 or 160 motorcycle in Delhi NCR. Higher 145kg kerb-weight valuation, free doorstep pickup, instant payment & 100% No-Misuse.',
    eligibilitySummary:
      'Early spoke-wheel and alloy-wheel Honda Unicorn 150/160 motorcycles reaching 15 years or retired due to engine/monoshock wear.',
    valuationFactors: [
      'Heavier ~145 kg kerb weight yields higher steel and aluminium recovery than 100cc bikes',
      'Intact 150cc engine crankcase, alloy wheels, and heavy fuel tank',
      'Registration & ownership documents',
    ],
    conditionAcceptance:
      'All mechanical and cosmetic conditions accepted, subject to ownership verification.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Signed Handover Declaration'],
    pickupProcedure:
      'Doorstep loading with heavy-duty ramp, immediate payment at pickup, and chassis logging.',
    noMisuseNote:
      'We do not resell Unicorn engines, carburetors, alloy wheels, or tyres.',
  },

  // TVS
  {
    slug: 'tvs-jupiter-scrapping',
    brand: 'TVS',
    modelName: 'TVS Jupiter (110cc / 125cc Gearless Scooter)',
    category: 'Scooty',
    displacementClass: '109.7cc – 124.8cc Gearless Scooter',
    approxKerbWeightRange: '107 kg – 109 kg',
    bodyConstruction: 'High-Rigidity Underbone Frame with Metal Body Panels',
    targetKeyword: 'TVS Jupiter kerb weight & metal body scrap valuation',
    seoTitle: 'TVS Jupiter Scrap Weight & Valuation Guide | SCRAP ROOT',
    metaDescription:
      'Educational breakdown of TVS Jupiter scrap valuation: 107–109 kg metal-panel kerb weight, 12-inch wheel & CVT engine metal recovery factors in Delhi NCR.',
    eligibilitySummary:
      'Old, accidental, or non-running TVS Jupiter scooters across all Delhi NCR sectors.',
    valuationFactors: [
      'Metal body panels, underbone chassis, and 12-inch alloy/sheet-metal wheels',
      'Completeness of CVT engine block and front telescopic suspension',
      'Clear ownership paperwork',
    ],
    conditionAcceptance: 'Running, non-running, or accident-damaged units accepted.',
    documentRequirements: ['Original RC', 'Owner ID Proof', 'Signed Handover Form'],
    pickupProcedure:
      'Free apartment or house doorstep collection with instant payment before vehicle loading.',
    noMisuseNote: 'Zero part or tyre resale—100% material recycling.',
    primaryTransactionalPath: '/scooty-scrapping/tvs-jupiter',
  },
  {
    slug: 'tvs-apache-scrapping',
    brand: 'TVS',
    modelName: 'TVS Apache RTR (150, 160, 180 & 200)',
    category: 'Bike',
    displacementClass: '150cc – 197.7cc Performance Motorcycle',
    approxKerbWeightRange: '136 kg – 148 kg',
    bodyConstruction: 'Double Cradle SynchroSTIFF Steel Frame & Alloy Wheels',
    targetKeyword: 'TVS Apache RTR kerb weight & scrap valuation factors',
    seoTitle: 'TVS Apache RTR Scrap Value & Weight Guide | SCRAP ROOT',
    metaDescription:
      'Explore TVS Apache RTR 160/180/200 scrap valuation factors: 136–148 kg double-cradle steel frame, alloy wheel & RTR engine metal recovery guide.',
    eligibilitySummary:
      '15-year-old first-gen Apache 150/160/180 motorcycles as well as accidental or engine-seized performance units.',
    valuationFactors: [
      'Heavier double-cradle frame, RTR engine assembly, and dual alloy wheels',
      'Presence of front disc assembly, forks, fuel tank, and exhaust',
      'Verified RC and owner identity',
    ],
    conditionAcceptance: 'Running, seized engine, or collision-damaged motorcycles accepted.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Bank NOC if financed'],
    pickupProcedure:
      'Scheduled doorstep pickup across Delhi NCR with payment at handover and written acknowledgement.',
    noMisuseNote:
      'Performance bike engines are never resold or swapped; 100% permanent chassis and engine destruction.',
    primaryTransactionalPath: '/bike-scrapping/tvs-apache-rtr-160',
  },
  {
    slug: 'tvs-scooty-pep-scrapping',
    brand: 'TVS',
    modelName: 'TVS Scooty Pep / Pep+ / Streak / ES',
    category: 'Scooty',
    displacementClass: '75cc – 87.8cc Lightweight Scooty',
    approxKerbWeightRange: '93 kg – 95 kg',
    bodyConstruction: 'Tubular Steel Frame with Lightweight Polymer Panels',
    targetKeyword: 'Old TVS Scooty Pep scrap price Delhi NCR',
    seoTitle: 'TVS Scooty Pep+ Scrapping in Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Clear your old, long-parked TVS Scooty Pep, Pep+, or Streak from home parking in Delhi NCR. Free doorstep pickup, instant payment & 100% No-Misuse.',
    eligibilitySummary:
      '15+ year TVS Scooty ES, Pep, Pep+, and Streak models parked in Delhi NCR homes and societies.',
    valuationFactors: [
      'Lightweight ~95 kg kerb weight and tubular steel frame composition',
      'Intact 88cc engine block, wheels, and handlebar assembly',
      'RC and owner ID verification',
    ],
    conditionAcceptance:
      'Long-parked, rusted stand, flat tyres, or dead battery scooties loaded effortlessly.',
    documentRequirements: ['Original RC', 'Registered Owner ID', 'Handover Undertaking'],
    pickupProcedure:
      'Easy doorstep pickup from stilt parking or narrow residential lanes at zero pickup fee.',
    noMisuseNote: 'Even tyres and small scooty parts are never resold.',
  },
  {
    slug: 'tvs-ntorq-scrapping',
    brand: 'TVS',
    modelName: 'TVS Ntorq 125',
    category: 'Scooty',
    displacementClass: '124.8cc Scooter',
    approxKerbWeightRange: '116 kg – 118 kg',
    bodyConstruction: 'High-Rigidity Underbone Tubular Frame & 12-Inch Alloy Wheels',
    targetKeyword: 'Damaged TVS Ntorq 125 scrapping Delhi NCR',
    seoTitle: 'TVS Ntorq 125 Scrapping in Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your total-loss, accidental, or non-running TVS Ntorq 125 scooter in Delhi NCR with transparent valuation, free pickup, and 100% No-Misuse documentation.',
    eligibilitySummary:
      'Accidental, flood-damaged, or uneconomical-to-repair TVS Ntorq 125 scooters with clear ownership & zero active loan encumbrance.',
    valuationFactors: [
      'Heavier 118 kg scooter kerb weight and wide 12-inch alloy wheels',
      'Completeness of 3-valve 125cc CVT engine and suspension',
      'Clear RC and NOC (if previously financed)',
    ],
    conditionAcceptance: 'Accidental, non-running, or damaged condition accepted after RC check.',
    documentRequirements: ['Original RC', 'Owner ID', 'Finance NOC if hypothecated'],
    pickupProcedure: 'Doorstep recovery across Delhi NCR with payment at pickup.',
    noMisuseNote: 'Strict no-resale policy protects your registration from misuse.',
  },

  // HERO
  {
    slug: 'hero-splendor-scrapping',
    brand: 'Hero',
    modelName: 'Hero / Hero Honda Splendor, Splendor Plus & Super Splendor',
    category: 'Bike',
    displacementClass: '97.2cc – 124.7cc Commuter Bike',
    approxKerbWeightRange: '109 kg – 122 kg',
    bodyConstruction: 'Tubular Double Cradle Steel Frame & Metal Fuel Tank',
    targetKeyword: 'Hero Splendor kerb weight & scrap valuation factors',
    seoTitle: 'Hero Splendor Scrap Value & Weight Guide | SCRAP ROOT',
    metaDescription:
      'Understand Hero Splendor & Splendor Plus scrap valuation: 109–122 kg steel frame weight, aluminium engine recovery, completeness factors & document checklist.',
    eligibilitySummary:
      'Delhi NCR’s most common 15+ year end-of-life commuter bike—including Hero Honda Splendor, Splendor+, NXG, and Super Splendor.',
    valuationFactors: [
      'Tubular double-cradle steel chassis, metal tank, and 97.2cc horizontal aluminium engine',
      'Spoke or alloy wheel completeness, forks, and exhaust',
      'Verifiable RC and owner identity',
    ],
    conditionAcceptance:
      'Accepted in any physical state—whether parked for 5+ years, rusted, or non-starting.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Signed Handover Form'],
    pickupProcedure:
      'Free doorstep pickup across Delhi, Dwarka, Najafgarh, Mayapuri, Noida, Gurugram, Ghaziabad & Faridabad.',
    noMisuseNote:
      'Old Splendor bikes are heavily targeted by informal buyers for unrecorded rural resale. SCRAP ROOT permanently cuts the frame and resells zero parts or tyres.',
    primaryTransactionalPath: '/bike-scrapping/hero-splendor-plus',
  },
  {
    slug: 'hero-hf-deluxe-scrapping',
    brand: 'Hero',
    modelName: 'Hero HF Deluxe / CD Deluxe / CD Dawn',
    category: 'Bike',
    displacementClass: '97.2cc Commuter Bike',
    approxKerbWeightRange: '107 kg – 112 kg',
    bodyConstruction: 'Tubular Double Cradle Steel Frame',
    targetKeyword: 'Old Hero CD Deluxe HF Deluxe bike scrap Delhi NCR',
    seoTitle: 'Hero HF Deluxe & CD Deluxe Scrap Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Retire your old Hero CD Dawn, CD Deluxe, or HF Deluxe bike in Delhi NCR with free doorstep collection, transparent valuation, and 100% No-Misuse protection.',
    eligibilitySummary:
      '15+ year Hero Honda CD Dawn, CD Deluxe, and Hero HF Deluxe commuter bikes across Delhi NCR.',
    valuationFactors: [
      'Standard ~110 kg commuter steel & aluminium weight',
      'Engine block, gearbox, wheels, and frame completeness',
      'Registration status',
    ],
    conditionAcceptance: 'Running or stationary non-running condition accepted.',
    documentRequirements: ['Original RC', 'Owner ID Proof', 'Handover Declaration'],
    pickupProcedure: 'Scheduled doorstep pickup with immediate payment before loading.',
    noMisuseNote: '100% permanent dismantling—not even tyres are resold.',
  },
  {
    slug: 'hero-passion-scrapping',
    brand: 'Hero',
    modelName: 'Hero / Hero Honda Passion, Passion Plus & Passion Pro',
    category: 'Bike',
    displacementClass: '97.2cc – 109.1cc Commuter Bike',
    approxKerbWeightRange: '112 kg – 118 kg',
    bodyConstruction: 'Tubular Double Cradle Steel Frame & Alloy/Spoke Wheels',
    targetKeyword: 'Hero Passion Plus Pro bike scrapping Delhi NCR',
    seoTitle: 'Hero Passion Plus & Pro Scrapping Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Hero Honda Passion Plus or Passion Pro in Delhi NCR with free doorstep pickup, payment at pickup, and documented 100% No-Misuse handover.',
    eligibilitySummary:
      '15-year-old Hero Honda Passion, Passion Plus, Passion Pro, and XPro bikes across Delhi NCR.',
    valuationFactors: [
      'Kerb weight of steel frame, fuel tank, and alloy/spoke wheel assemblies',
      'Intact engine crankcase and suspension forks',
      'Clear RC verification',
    ],
    conditionAcceptance: 'All running and non-running conditions accepted.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Signed Handover Slip'],
    pickupProcedure: 'Doorstep collection across all confirmed Delhi NCR residential sectors.',
    noMisuseNote: 'Zero spare part or tyre resale guaranteed.',
  },
  {
    slug: 'hero-glamour-scrapping',
    brand: 'Hero',
    modelName: 'Hero / Hero Honda Glamour 125',
    category: 'Bike',
    displacementClass: '124.7cc Commuter Motorcycle',
    approxKerbWeightRange: '122 kg – 125 kg',
    bodyConstruction: 'Tubular Double Cradle Steel Frame & Alloy Wheels',
    targetKeyword: 'Old Hero Glamour 125 bike scrap dealer Delhi',
    seoTitle: 'Hero Glamour 125 Bike Scrapping Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Retire your old 125cc Hero Honda Glamour motorcycle across Delhi NCR with fair kerb-weight valuation, free doorstep pickup & 100% No-Misuse Commitment.',
    eligibilitySummary:
      'End-of-life 15+ year or mechanically retired Hero Glamour 125 motorcycles.',
    valuationFactors: [
      '125cc Quantum Core engine mass and ~124 kg kerb weight',
      'Alloy wheels, telescopic forks, and exhaust completeness',
      'Owner RC and ID verification',
    ],
    conditionAcceptance: 'Running, non-starting, or accident-damaged units accepted.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Handover Declaration'],
    pickupProcedure: 'Free doorstep pickup and instant UPI/bank settlement at handover.',
    noMisuseNote: 'Permanent chassis destruction and raw-material recycling only.',
  },
  {
    slug: 'hero-maestro-scrapping',
    brand: 'Hero',
    modelName: 'Hero Maestro / Maestro Edge / Pleasure',
    category: 'Scooty',
    displacementClass: '102cc – 110.9cc Gearless Scooter',
    approxKerbWeightRange: '101 kg – 110 kg',
    bodyConstruction: 'Underbone Tubular Steel Frame & Composite/Metal Bodywork',
    targetKeyword: 'Hero Maestro Pleasure scooty scrapping Delhi NCR',
    seoTitle: 'Hero Maestro & Pleasure Scrapping Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Hero Maestro, Maestro Edge, or Hero Honda Pleasure scooty in Delhi NCR with free society pickup, spot payment & 100% No-Misuse.',
    eligibilitySummary:
      'Old Hero Honda Pleasure and Hero Maestro gearless scooters parked across Delhi NCR.',
    valuationFactors: [
      'Underbone frame weight and 110cc CVT engine completeness',
      'Both wheels, suspension, and battery presence',
      'RC ownership verification',
    ],
    conditionAcceptance: 'Stationary, flat-tyre, or non-starting scooties accepted.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Handover Acknowledgement'],
    pickupProcedure: 'Society-friendly doorstep pickup with payment before loading.',
    noMisuseNote: 'We do not resell scooty engines, panels, or tyres.',
  },

  // BAJAJ
  {
    slug: 'bajaj-pulsar-scrapping',
    brand: 'Bajaj',
    modelName: 'Bajaj Pulsar (135LS, 150, 180, 200NS & 220F)',
    category: 'Bike',
    displacementClass: '135cc – 220cc Performance Motorcycle',
    approxKerbWeightRange: '138 kg – 156 kg',
    bodyConstruction: 'Heavy Double Cradle / Perimeter Steel Frame & Alloy Wheels',
    targetKeyword: 'Bajaj Pulsar 150 180 220 kerb weight & scrap valuation',
    seoTitle: 'Bajaj Pulsar Scrap Weight & Value Guide | SCRAP ROOT',
    metaDescription:
      'Educational breakdown of Bajaj Pulsar 150/180/220 scrap valuation: 138–156 kg kerb weight, steel perimeter frame & DTS-i aluminium engine recovery factors.',
    eligibilitySummary:
      '15+ year classic Pulsar 150/180/220 DTS-i motorcycles and non-running or accidental Pulsar units across Delhi NCR.',
    valuationFactors: [
      'Higher ~143 kg to 156 kg kerb weight yields stronger steel & aluminium recovery',
      'Presence of DTS-i engine block, heavy fuel tank, 17-inch alloy wheels, and forks',
      'Verified RC and owner ID',
    ],
    conditionAcceptance:
      'Accepted with seized engine, rusted tank, flat tyres, or accidental damage.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Bank NOC if financed'],
    pickupProcedure:
      'Heavy-duty ramp loading from your home or basement parking with instant payment at pickup.',
    noMisuseNote:
      'Pulsar engines and alloy wheels are prime targets for illegal part swaps in informal markets. SCRAP ROOT guarantees zero part or tyre resale.',
    primaryTransactionalPath: '/bike-scrapping/bajaj-pulsar-150',
  },
  {
    slug: 'bajaj-platina-scrapping',
    brand: 'Bajaj',
    modelName: 'Bajaj Platina 100 / 110 & CT100',
    category: 'Bike',
    displacementClass: '99.2cc – 115cc Commuter Bike',
    approxKerbWeightRange: '108 kg – 117 kg',
    bodyConstruction: 'Tubular Single Down-Tube Steel Frame',
    targetKeyword: 'Bajaj Platina CT100 kerb weight & scrap valuation',
    seoTitle: 'Bajaj Platina Scrap Weight & Value Guide | SCRAP ROOT',
    metaDescription:
      'Learn what drives Bajaj Platina 100/110 & CT100 scrap value: 108–117 kg commuter steel weight, aluminium engine completeness & Delhi NCR RC checklist.',
    eligibilitySummary:
      '15-year-old Bajaj Boxer, CT100, and Platina commuter motorcycles across Delhi NCR.',
    valuationFactors: [
      'Commuter steel frame, metal tank, and 100cc aluminium engine block',
      'Alloy/spoke wheel and exhaust completeness',
      'RC and owner ID check',
    ],
    conditionAcceptance: 'Running or long-parked non-running bikes accepted.',
    documentRequirements: ['Original RC', 'Owner ID', 'Handover Form'],
    pickupProcedure: 'Free doorstep pickup across Delhi, Noida, Gurugram, Ghaziabad & Faridabad.',
    noMisuseNote: 'Permanent frame destruction; not even tyres are resold.',
    primaryTransactionalPath: '/bike-scrapping/bajaj-platina-100',
  },
  {
    slug: 'bajaj-discover-scrapping',
    brand: 'Bajaj',
    modelName: 'Bajaj Discover (100, 125, 135 & 150)',
    category: 'Bike',
    displacementClass: '94.3cc – 144.8cc Commuter Motorcycle',
    approxKerbWeightRange: '115 kg – 130 kg',
    bodyConstruction: 'Double Cradle / Semi-Double Cradle Steel Frame & Alloy Wheels',
    targetKeyword: 'Old Bajaj Discover 125 135 bike scrapping Delhi NCR',
    seoTitle: 'Bajaj Discover 100/125/135 Scrap Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your discontinued or 15-year-old Bajaj Discover 100, 125, 135, or 150 bike in Delhi NCR. Free doorstep pickup, instant payment & 100% No-Misuse.',
    eligibilitySummary:
      'Discontinued and 15+ year Bajaj Discover motorcycles across Delhi NCR.',
    valuationFactors: [
      '118 kg – 130 kg kerb weight including alloy wheels and DTS-i engine block',
      'Completeness of core assemblies',
      'Clear RC and owner identity',
    ],
    conditionAcceptance: 'Any physical or mechanical condition accepted.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Signed Handover Slip'],
    pickupProcedure: 'Scheduled doorstep collection with spot UPI/bank transfer.',
    noMisuseNote: '100% material recycling with zero spare-part resale.',
  },
  {
    slug: 'bajaj-avenger-scrapping',
    brand: 'Bajaj',
    modelName: 'Bajaj Avenger (180, 200 & 220 Cruiser)',
    category: 'Bike',
    displacementClass: '178.6cc – 220cc Cruiser Motorcycle',
    approxKerbWeightRange: '150 kg – 159 kg',
    bodyConstruction: 'Long-Wheelbase Tubular Double Cradle Steel Cruiser Frame',
    targetKeyword: 'Bajaj Avenger cruiser bike scrapping Delhi NCR',
    seoTitle: 'Bajaj Avenger Cruiser Scrapping Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Retire your old Bajaj Avenger cruiser motorcycle in Delhi NCR. Heavy 155kg cruiser kerb-weight valuation, free doorstep pickup & 100% No-Misuse.',
    eligibilitySummary:
      '15+ year Bajaj Avenger 180/200/220 and Kawasaki Bajaj Eliminator cruiser motorcycles.',
    valuationFactors: [
      'Heavy ~155 kg long-wheelbase steel frame, 220cc engine, and chrome/metal assemblies',
      'Intact forks, wheels, fuel tank, and exhaust',
      'Clear RC & owner ID',
    ],
    conditionAcceptance: 'Running, non-running, or rusted cruiser units accepted.',
    documentRequirements: ['Original RC', 'Owner ID', 'Handover Declaration'],
    pickupProcedure: 'Doorstep pickup using long-wheelbase loading ramp and instant payment.',
    noMisuseNote: 'Cruiser frames and engines are permanently dismantled—zero resale.',
  },

  // SUZUKI
  {
    slug: 'suzuki-access-scrapping',
    brand: 'Suzuki',
    modelName: 'Suzuki Access 125 & Swish 125',
    category: 'Scooty',
    displacementClass: '124cc Gearless Scooter',
    approxKerbWeightRange: '102 kg – 112 kg',
    bodyConstruction: 'Underbone Frame with Steel Fender / Mixed Body Panels',
    targetKeyword: 'Suzuki Access 125 kerb weight & scrap valuation guide',
    seoTitle: 'Suzuki Access 125 Scrap Value & Weight Guide | SCRAP ROOT',
    metaDescription:
      'Educational guide to Suzuki Access 125 & Swish scrap valuation: 102–112 kg kerb weight, 125cc aluminium CVT engine mass & steel fender recovery factors.',
    eligibilitySummary:
      '2007–2012+ 15-year-old Suzuki Access 125 and Swish 125 gearless scooters across Delhi NCR.',
    valuationFactors: [
      '125cc aluminium CVT engine block and steel frame/body panels',
      'Both wheels, front telescopic forks, and exhaust',
      'Original RC and owner ID',
    ],
    conditionAcceptance: 'Accepted with seized engine, flat tyres, or rusted floorboard.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Signed Handover Form'],
    pickupProcedure: 'Free doorstep loading from society or independent house parking.',
    noMisuseNote: 'Zero resale of parts, panels, or tyres.',
    primaryTransactionalPath: '/scooty-scrapping/suzuki-access-125',
  },
  {
    slug: 'suzuki-burgman-scrapping',
    brand: 'Suzuki',
    modelName: 'Suzuki Burgman Street 125',
    category: 'Scooty',
    displacementClass: '124cc Maxi-Scooter',
    approxKerbWeightRange: '108 kg – 110 kg',
    bodyConstruction: 'Underbone Tubular Frame with Maxi-Scooter Bodywork',
    targetKeyword: 'Suzuki Burgman 125 accidental scrap Delhi NCR',
    seoTitle: 'Suzuki Burgman 125 Scrapping in Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Retire an accidental, flood-damaged, or end-of-life Suzuki Burgman Street 125 scooter in Delhi NCR with free pickup, transparent valuation & 100% No-Misuse.',
    eligibilitySummary:
      'Accidental, total-loss, or end-of-life Suzuki Burgman 125 scooters with verified ownership.',
    valuationFactors: [
      '110 kg kerb weight and 124cc aluminium engine completeness',
      'Alloy wheels and suspension assemblies',
      'Clear RC and loan NOC if applicable',
    ],
    conditionAcceptance: 'Accidental or non-running scooters accepted after document check.',
    documentRequirements: ['Original RC', 'Owner ID', 'Loan NOC if hypothecated'],
    pickupProcedure: 'Scheduled doorstep recovery with payment at pickup.',
    noMisuseNote: '100% permanent dismantling with written handover acknowledgement.',
  },

  // YAMAHA
  {
    slug: 'yamaha-fz-scrapping',
    brand: 'Yamaha',
    modelName: 'Yamaha FZ-16, FZ-S & Fazer 150',
    category: 'Bike',
    displacementClass: '149cc – 153cc Street Motorcycle',
    approxKerbWeightRange: '135 kg – 141 kg',
    bodyConstruction: 'Diamond Steel Frame, Wide 41mm Front Forks & Wide Alloy Wheels',
    targetKeyword: 'Yamaha FZ-16 & FZ-S kerb weight & scrap valuation',
    seoTitle: 'Yamaha FZ & FZ-S Scrap Weight & Value Guide | SCRAP ROOT',
    metaDescription:
      'Understand Yamaha FZ-16, FZ-S & Fazer 150 scrap valuation: 135–141 kg kerb weight, 41mm front forks, wide cast-alloy wheels & steel frame metal recovery.',
    eligibilitySummary:
      '2008–2012+ first-generation Yamaha FZ-16, FZ-S, and Fazer 150 motorcycles reaching 15 years in Delhi NCR.',
    valuationFactors: [
      'Heavier ~137 kg frame, thick 41mm front forks, wide cast-alloy wheels, and 153cc engine',
      'Completeness of engine, wheels, and monoshock suspension',
      'Original RC and owner ID',
    ],
    conditionAcceptance: 'Running, non-running, or damaged condition accepted.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Handover Declaration'],
    pickupProcedure: 'Free doorstep pickup across Delhi NCR with spot payment.',
    noMisuseNote: 'We never resell FZ alloy wheels, forks, engines, or tyres.',
    primaryTransactionalPath: '/bike-scrapping/yamaha-fz',
  },
  {
    slug: 'yamaha-r15-scrapping',
    brand: 'Yamaha',
    modelName: 'Yamaha YZF-R15 (V1, V2 & V3)',
    category: 'Bike',
    displacementClass: '149.8cc – 155cc Liquid-Cooled Sports Motorcycle',
    approxKerbWeightRange: '131 kg – 142 kg',
    bodyConstruction: 'Deltabox Perimeter Frame, Aluminium Swingarm & Alloy Wheels',
    targetKeyword: 'Yamaha R15 bike scrapping Delhi NCR',
    seoTitle: 'Yamaha YZF-R15 Bike Scrapping in Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Retire your old 15-year-old R15 V1/V2 or accidental Yamaha R15 in Delhi NCR with fair Deltabox/aluminium valuation, free doorstep pickup & 100% No-Misuse.',
    eligibilitySummary:
      '15-year-old Yamaha R15 V1/V2 motorcycles and accidental total-loss R15 units across Delhi NCR.',
    valuationFactors: [
      'Deltabox frame, cast-aluminium swingarm, liquid-cooled engine block, and alloy wheels',
      'Completeness of front forks, radiator, and wheel assemblies',
      'Clear RC and owner identity verification',
    ],
    conditionAcceptance: '15+ year end-of-life or collision-damaged R15 units accepted.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Finance NOC if applicable'],
    pickupProcedure: 'Doorstep ramp loading with immediate payment and chassis verification.',
    noMisuseNote:
      'Sports-bike engines and Deltabox frames are never resold—100% permanent destruction.',
  },

  // ROYAL ENFIELD
  {
    slug: 'royal-enfield-classic-scrapping',
    brand: 'Royal Enfield',
    modelName: 'Royal Enfield Classic 350 / Classic 500 / Thunderbird',
    category: 'Bike',
    displacementClass: '346cc – 499cc Heavy Cruiser Motorcycle',
    approxKerbWeightRange: '187 kg – 195 kg',
    bodyConstruction: 'Heavy Single Down-Tube Steel Frame & All-Metal Bodywork',
    targetKeyword: 'Royal Enfield Classic 350 kerb weight & scrap valuation',
    seoTitle: 'Classic 350 Scrap Weight & Valuation Guide | SCRAP ROOT',
    metaDescription:
      'Educational guide to Royal Enfield Classic 350/500 & Thunderbird scrap valuation: 187–195 kg all-metal kerb weight, steel/aluminium recovery & RC checklist.',
    eligibilitySummary:
      '15+ year UCE Royal Enfield Classic 350, Classic 500, and Thunderbird motorcycles across Delhi NCR.',
    valuationFactors: [
      'Very high ~190 kg+ all-metal kerb weight (nearly double a 100cc commuter bike)',
      'Heavy unit-construction aluminium/iron engine block, metal mudguards, tank, and wheels',
      'Original RC and owner ID verification',
    ],
    conditionAcceptance:
      'Heavy non-running, rusted, or seized-engine motorcycles loaded using heavy-duty hydraulic/ramp gear.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Signed Handover Undertaking'],
    pickupProcedure:
      'Two-man heavy-motorcycle recovery team picks up from your doorstep with instant payment before loading.',
    noMisuseNote:
      'Royal Enfield frames and engines are never re-stamped or resold—100% documented frame cutting.',
    primaryTransactionalPath: '/bike-scrapping/royal-enfield-classic-350',
  },
  {
    slug: 'royal-enfield-bullet-scrapping',
    brand: 'Royal Enfield',
    modelName: 'Royal Enfield Bullet 350 / Electra 350 / Cast-Iron Standard',
    category: 'Bike',
    displacementClass: '346cc – 499cc Heavy Motorcycle',
    approxKerbWeightRange: '185 kg – 196 kg',
    bodyConstruction: 'Heavy Tubular Steel Frame, Cast-Iron/Aluminium Engine & All-Steel Panels',
    targetKeyword: 'Royal Enfield Bullet 350 kerb weight & scrap valuation',
    seoTitle: 'Bullet 350 Scrap Weight & Valuation Guide | SCRAP ROOT',
    metaDescription:
      'Learn how Royal Enfield Bullet 350 & Electra scrap value is calculated: 185–196 kg heavy steel & cast-iron engine weight, completeness & Delhi NCR handover.',
    eligibilitySummary:
      '15+ year Royal Enfield Bullet Standard 350, Electra 350/5S, and Machismo motorcycles in Delhi NCR.',
    valuationFactors: [
      'Maximum two-wheeler metal mass (~190 kg of heavy gauge steel, cast iron, and aluminium)',
      'Completeness of engine, gearbox, fuel tank, mudguards, and wheels',
      'RC ownership verification',
    ],
    conditionAcceptance: 'Any physical condition accepted, including long-parked rusted units.',
    documentRequirements: ['Original RC', 'Owner Photo ID', 'Signed Handover Record'],
    pickupProcedure:
      'Free heavy-duty doorstep pickup across Delhi, Noida, Gurugram, Ghaziabad & Faridabad.',
    noMisuseNote:
      'Your Bullet chassis and engine are permanently destroyed for raw metal recovery—zero parts or tyres resold.',
    primaryTransactionalPath: '/bike-scrapping/royal-enfield-bullet-350',
  },
];

// ============================================================================
// SECTION 3 & 17.1: COMPLETE 30-PAGE MASTER MATRIX (15 CORE + 10 CITY + 5 LOCAL)
// ============================================================================
export interface Master30PageBlueprintItem {
  number: number;
  tier: '15 Core Pages' | '10 City-Specific Pages' | '5 Local Landing Pages';
  pageName: string;
  pageId: string;
  urlSlug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: 'Transactional' | 'Commercial Investigation' | 'Informational' | 'Local Navigational';
  seoTitle: string;
  metaDescription: string;
  h1: string;
}

export const MASTER_30_PAGE_BLUEPRINT: Master30PageBlueprintItem[] = [
  // 15 CORE PAGES
  {
    number: 1,
    tier: '15 Core Pages',
    pageName: 'Homepage',
    pageId: 'home',
    urlSlug: '/',
    primaryKeyword: 'Two wheeler scrapping Delhi NCR',
    secondaryKeywords: ['Bike scrap dealer in Delhi', 'Scooty scrap dealer in Delhi', 'Free scrap bike pickup'],
    searchIntent: 'Transactional',
    seoTitle: 'Old Bike & Scooty Scrap Dealer in Delhi NCR | Free Pickup – SCRAP ROOT',
    metaDescription:
      'Sell your old bike or scooty for scrap in Delhi NCR. Free pickup, on-the-spot payment and scrapping certificate support. Call or WhatsApp for a quote.',
    h1: 'Scrap Your Old Bike or Scooty in Delhi NCR – Free Doorstep Pickup & On-the-Spot Payment',
  },
  {
    number: 2,
    tier: '15 Core Pages',
    pageName: 'About SCRAP ROOT',
    pageId: 'about',
    urlSlug: '/about',
    primaryKeyword: 'SCRAP ROOT Mayapuri New Delhi',
    secondaryKeywords: ['Scrapping from Root', 'Two wheeler recycling company Delhi NCR'],
    searchIntent: 'Commercial Investigation',
    seoTitle: 'About SCRAP ROOT | Two-Wheeler Scrapping in Delhi NCR',
    metaDescription:
      'Learn about SCRAP ROOT (Scrapping from Root) at E-114, Mayapuri, New Delhi. Discover our 100% No-Misuse Commitment and transparent bike and scooty recycling process.',
    h1: 'THE SMARTER WAY TO RETIRE YOUR TWO-WHEELER.',
  },
  {
    number: 3,
    tier: '15 Core Pages',
    pageName: 'Contact Us',
    pageId: 'contact',
    urlSlug: '/contact',
    primaryKeyword: 'Book bike scrap pickup Delhi NCR',
    secondaryKeywords: ['Scrap bike pickup near me', 'E-114 Mayapuri bike scrap contact'],
    searchIntent: 'Transactional',
    seoTitle: 'Book Bike or Scooty Scrap Pickup | Mayapuri | SCRAP ROOT',
    metaDescription:
      'Get a free two-wheeler estimate or book your doorstep bike and scooty pickup across Delhi NCR with SCRAP ROOT at E-114, Mayapuri, New Delhi.',
    h1: 'Get a Free Vehicle Estimate or Book Doorstep Pickup',
  },
  {
    number: 4,
    tier: '15 Core Pages',
    pageName: 'Bike Scrapping Services',
    pageId: 'bike-scrapping',
    urlSlug: '/services/bike-scrapping',
    primaryKeyword: 'Sell old bike for scrap Delhi NCR',
    secondaryKeywords: ['Old bike scrapping service', '15 year old bike scrap pickup'],
    searchIntent: 'Transactional',
    seoTitle: 'Old Bike Scrapping in Delhi NCR | Free Pickup | SCRAP ROOT',
    metaDescription:
      'Retire your old, non-running, or 15-year-old commuter bike across Delhi, Noida, Gurugram, Ghaziabad & Faridabad with free doorstep pickup, payment at pickup & 100% No-Misuse.',
    h1: 'PROFESSIONAL OLD BIKE SCRAPPING ACROSS DELHI NCR.',
  },
  {
    number: 5,
    tier: '15 Core Pages',
    pageName: 'Scooty Scrapping Services',
    pageId: 'scooty-scrapping',
    urlSlug: '/services/scooty-scrapping',
    primaryKeyword: 'Sell old scooty for scrap Delhi NCR',
    secondaryKeywords: ['Old Activa scrap pickup', 'Scooty scrapping service Delhi'],
    searchIntent: 'Transactional',
    seoTitle: 'Scooty & Scooter Scrapping in Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Scrap your old Honda Activa, Dio, TVS Jupiter, Scooty Pep+, or Suzuki Access in Delhi NCR with free doorstep pickup, payment at handover & our 100% No-Misuse Commitment.',
    h1: 'EFFORTLESS SCOOTY & SCOOTER SCRAPPING AT YOUR DOORSTEP.',
  },
  {
    number: 6,
    tier: '15 Core Pages',
    pageName: 'Motorcycle Scrapping Services',
    pageId: 'motorcycle-scrapping',
    urlSlug: '/services/motorcycle-scrapping',
    primaryKeyword: 'Old motorcycle scrap buyer Delhi NCR',
    secondaryKeywords: ['Royal Enfield scrap pickup', 'Bajaj Pulsar scrapping Delhi'],
    searchIntent: 'Transactional',
    seoTitle: 'Motorcycle Scrapping in Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Dedicated motorcycle scrapping across Delhi NCR for Royal Enfield Bullet, Bajaj Pulsar, TVS Apache, Yamaha FZ & cruiser motorcycles with kerb-weight valuation & 100% No-Misuse.',
    h1: 'DEDICATED MOTORCYCLE SCRAPPING WITH 100% NO-MISUSE PROTECTION.',
  },
  {
    number: 7,
    tier: '15 Core Pages',
    pageName: 'Scooter Recycling',
    pageId: 'scooter-recycling',
    urlSlug: '/services/scooter-recycling',
    primaryKeyword: 'Old scooter recycling Delhi NCR',
    secondaryKeywords: ['Eco friendly scooter dismantling', 'Gearless scooter material recovery'],
    searchIntent: 'Transactional',
    seoTitle: 'Scooter Recycling & Depollution in Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Responsible gearless and geared scooter recycling across Delhi NCR. Safe oil and battery depollution, permanent chassis dismantling, free doorstep pickup & 100% No-Misuse.',
    h1: 'RESPONSIBLE SCOOTER RECYCLING & DEPOLLUTION IN DELHI NCR.',
  },
  {
    number: 8,
    tier: '15 Core Pages',
    pageName: 'Old Vehicle Pickup (Two-Wheelers)',
    pageId: 'old-vehicle-pickup',
    urlSlug: '/services/old-vehicle-pickup',
    primaryKeyword: 'Scrap bike pickup near me Delhi NCR',
    secondaryKeywords: ['Non-running bike doorstep pickup', 'End-of-life two wheeler collection'],
    searchIntent: 'Transactional',
    seoTitle: 'Free Doorstep Old Bike & Scooty Pickup NCR | SCRAP ROOT',
    metaDescription:
      'Book free doorstep pickup for non-running, 15-year-old, or damaged bikes and scooties across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad & Faridabad.',
    h1: 'FREE DOORSTEP OLD TWO-WHEELER PICKUP ACROSS DELHI NCR.',
  },
  {
    number: 9,
    tier: '15 Core Pages',
    pageName: 'Bike Scrap Price Guide',
    pageId: 'bike-scrap-price-guide',
    urlSlug: '/guides/bike-scrap-price-guide',
    primaryKeyword: 'Old bike scrap price Delhi NCR',
    secondaryKeywords: ['How bike scrap value is calculated', '100cc vs 350cc bike scrap rate factors'],
    searchIntent: 'Commercial Investigation',
    seoTitle: 'Old Bike Scrap Price Guide in Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Understand how old bike and motorcycle scrap price is calculated in Delhi NCR based on kerb weight, steel/aluminium composition, and completeness—with zero hidden pickup deductions.',
    h1: 'OLD BIKE SCRAP PRICE GUIDE: HOW VALUATION IS CALCULATED IN DELHI NCR.',
  },
  {
    number: 10,
    tier: '15 Core Pages',
    pageName: 'Scooty Scrap Price Guide',
    pageId: 'scooty-scrap-price-guide',
    urlSlug: '/guides/scooty-scrap-price-guide',
    primaryKeyword: 'Scooty scrap price Delhi NCR',
    secondaryKeywords: ['Old Activa scrap price factors', 'Metal body vs fibre body scooty scrap value'],
    searchIntent: 'Commercial Investigation',
    seoTitle: 'Scooty Scrap Price Guide in Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Learn how old scooty and gearless scooter scrap value is determined in Delhi NCR for Honda Activa, Dio, TVS Jupiter, Scooty Pep+ & Access 125.',
    h1: 'SCOOTY SCRAP PRICE GUIDE: METAL VS FIBRE SCOOTER VALUATION EXPLAINED.',
  },
  {
    number: 11,
    tier: '15 Core Pages',
    pageName: 'How Vehicle Scrapping Works',
    pageId: 'how-it-works',
    urlSlug: '/how-it-works',
    primaryKeyword: 'How two-wheeler scrapping works',
    secondaryKeywords: ['Bike scrapping process step by step', 'Doorstep bike scrap procedure'],
    searchIntent: 'Informational',
    seoTitle: 'How Two-Wheeler Scrapping Works | 6 Steps | SCRAP ROOT',
    metaDescription:
      'Understand the 6-step SCRAP ROOT bike and scooty scrapping process: book enquiry, transparent valuation, free doorstep pickup, payment at handover, recycling & documentation.',
    h1: 'HOW TWO-WHEELER SCRAPPING WORKS AT SCRAP ROOT.',
  },
  {
    number: 12,
    tier: '15 Core Pages',
    pageName: 'Responsible Recycling Process (No-Misuse Commitment)',
    pageId: 'no-misuse-commitment',
    urlSlug: '/no-misuse-commitment',
    primaryKeyword: '100% No-Misuse bike scrapping commitment',
    secondaryKeywords: ['Responsible two wheeler recycling', 'No spare part resale bike scrap'],
    searchIntent: 'Commercial Investigation',
    seoTitle: '100% No-Misuse Commitment | Zero Part Resale | SCRAP ROOT',
    metaDescription:
      'Why your old bike or scooty will never be misused with SCRAP ROOT: we do not resell vehicle parts, not even tyres are sold, and every handover is documented.',
    h1: "YOUR TWO-WHEELER'S JOURNEY ENDS. ITS PARTS ARE NOT RESOLD.",
  },
  {
    number: 13,
    tier: '15 Core Pages',
    pageName: 'Frequently Asked Questions',
    pageId: 'faqs',
    urlSlug: '/faqs',
    primaryKeyword: 'Bike and scooty scrapping FAQs Delhi NCR',
    secondaryKeywords: ['Can I scrap a bike without RC', 'Financed bike scrapping questions'],
    searchIntent: 'Informational',
    seoTitle: 'Two-Wheeler Scrapping FAQs | Delhi NCR | SCRAP ROOT',
    metaDescription:
      'Searchable answers to common questions about bike and scooty valuation, doorstep pickup, RC availability, loan/hypothecation, certificates, and our 100% No-Misuse Commitment.',
    h1: 'FREQUENTLY ASKED QUESTIONS ABOUT TWO-WHEELER SCRAPPING.',
  },
  {
    number: 14,
    tier: '15 Core Pages',
    pageName: 'Customer Reviews',
    pageId: 'customer-reviews',
    urlSlug: '/customer-reviews',
    primaryKeyword: 'SCRAP ROOT customer reviews Delhi NCR',
    secondaryKeywords: ['Verified two-wheeler pickup feedback', 'Google reviews SCRAP ROOT Mayapuri'],
    searchIntent: 'Commercial Investigation',
    seoTitle: 'Customer Reviews & Handover Feedback | SCRAP ROOT',
    metaDescription:
      'Read verified customer experiences and submit genuine post-pickup feedback for SCRAP ROOT bike and scooty scrapping across Delhi NCR. Zero fabricated testimonials.',
    h1: 'VERIFIED CUSTOMER REVIEWS & POST-PICKUP FEEDBACK.',
  },
  {
    number: 15,
    tier: '15 Core Pages',
    pageName: 'Service Areas',
    pageId: 'service-areas',
    urlSlug: '/service-areas',
    primaryKeyword: 'Two wheeler scrapping service areas Delhi NCR',
    secondaryKeywords: ['Bike scrap pickup Delhi Noida Gurugram Ghaziabad Faridabad'],
    searchIntent: 'Local Navigational',
    seoTitle: 'Delhi NCR Two-Wheeler Scrapping Locations | SCRAP ROOT',
    metaDescription:
      'Explore SCRAP ROOT doorstep bike and scooty pickup coverage across Delhi, Mayapuri, Dwarka, Najafgarh, Uttam Nagar, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
    h1: 'SERVICE AREAS ACROSS DELHI NCR.',
  },

  // 10 CITY-SPECIFIC PAGES
  {
    number: 16,
    tier: '10 City-Specific Pages',
    pageName: 'Bike Scrapping in Delhi',
    pageId: 'delhi-scrapping',
    urlSlug: '/locations/bike-scrap-dealer-delhi',
    primaryKeyword: 'Bike scrap dealer in Delhi',
    secondaryKeywords: ['Old bike scrap pickup Delhi', '15 year old bike scrap Delhi'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike Scrap Dealer in Delhi | Free Pickup | SCRAP ROOT',
    metaDescription:
      'Looking for a trusted bike scrap dealer in Delhi? SCRAP ROOT (E-114, Mayapuri) provides free doorstep old bike & motorcycle scrapping pickup across all Delhi zones with payment at pickup.',
    h1: 'TRUSTED BIKE SCRAP DEALER IN DELHI — FREE DOORSTEP PICKUP.',
  },
  {
    number: 17,
    tier: '10 City-Specific Pages',
    pageName: 'Scooty Scrapping in Delhi',
    pageId: 'scooty-scrap-dealer-delhi',
    urlSlug: '/locations/scooty-scrap-dealer-delhi',
    primaryKeyword: 'Scooty scrap dealer in Delhi',
    secondaryKeywords: ['Old Activa scrap dealer Delhi', 'Gearless scooter scrap pickup Delhi'],
    searchIntent: 'Transactional',
    seoTitle: 'Scooty Scrap Dealer in Delhi | Free Pickup | SCRAP ROOT',
    metaDescription:
      'Specialist scooty scrap dealer in Delhi at E-114, Mayapuri. Free doorstep pickup for old Honda Activa, TVS Jupiter, Scooty Pep+ & gearless scooters with instant payment & 100% No-Misuse.',
    h1: 'SCOOTY & SCOOTER SCRAP DEALER IN DELHI — DOORSTEP PICKUP.',
  },
  {
    number: 18,
    tier: '10 City-Specific Pages',
    pageName: 'Bike Scrapping in Noida',
    pageId: 'noida-scrapping',
    urlSlug: '/locations/bike-scrapping-noida',
    primaryKeyword: 'Bike scrapping in Noida',
    secondaryKeywords: ['Old bike scrap dealer Noida', 'UP16 bike scrap pickup Noida sectors'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike & Scooty Scrapping in Noida | Free Pickup | SCRAP ROOT',
    metaDescription:
      'Schedule free doorstep pickup for old bike, scooty, and motorcycle scrapping across Noida Sectors 1–168 and Greater Noida West with payment at pickup & 100% No-Misuse.',
    h1: 'BIKE, SCOOTY & MOTORCYCLE SCRAPPING IN NOIDA.',
  },
  {
    number: 19,
    tier: '10 City-Specific Pages',
    pageName: 'Scooty Scrapping in Noida',
    pageId: 'scooty-scrapping-noida',
    urlSlug: '/locations/scooty-scrapping-noida',
    primaryKeyword: 'Scooty scrapping in Noida',
    secondaryKeywords: ['Old Activa scrap pickup Noida', 'Scooter scrap dealer Noida sectors'],
    searchIntent: 'Transactional',
    seoTitle: 'Scooty & Scooter Scrapping in Noida | SCRAP ROOT',
    metaDescription:
      'Scrap your old Honda Activa, TVS Jupiter, Dio, or Access 125 across Noida Sectors 1–168 with free high-rise society pickup, spot payment & 100% No-Misuse.',
    h1: 'DOORSTEP SCOOTY & GEARLESS SCOOTER SCRAPPING IN NOIDA.',
  },
  {
    number: 20,
    tier: '10 City-Specific Pages',
    pageName: 'Bike Scrapping in Greater Noida',
    pageId: 'greater-noida-scrapping',
    urlSlug: '/locations/greater-noida-scrapping',
    primaryKeyword: 'Bike scrapping in Greater Noida',
    secondaryKeywords: ['Gaur City bike scrap pickup', 'Noida Extension two wheeler scrapping'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike & Scooty Scrapping in Greater Noida | SCRAP ROOT',
    metaDescription:
      'Scheduled doorstep pickup for old two-wheelers across Greater Noida West (Gaur City), Pari Chowk, Knowledge Park, and Alpha/Beta/Gamma sectors.',
    h1: 'BIKE, SCOOTY & MOTORCYCLE SCRAPPING IN GREATER NOIDA.',
  },
  {
    number: 21,
    tier: '10 City-Specific Pages',
    pageName: 'Bike Scrapping in Ghaziabad',
    pageId: 'ghaziabad-scrapping',
    urlSlug: '/locations/bike-scrapping-ghaziabad',
    primaryKeyword: 'Bike scrapping in Ghaziabad',
    secondaryKeywords: ['UP14 bike scrap dealer Ghaziabad', 'Old motorcycle scrap Vaishali Vasundhara'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike & Scooty Scrapping in Ghaziabad | SCRAP ROOT',
    metaDescription:
      'Doorstep old bike, scooty, and motorcycle scrapping in Ghaziabad across Indirapuram, Vaishali, Vasundhara, Kaushambi & Raj Nagar with instant payment & 100% No-Misuse.',
    h1: 'BIKE, SCOOTY & MOTORCYCLE SCRAPPING IN GHAZIABAD.',
  },
  {
    number: 22,
    tier: '10 City-Specific Pages',
    pageName: 'Scooty Scrapping in Ghaziabad',
    pageId: 'scooty-scrapping-ghaziabad',
    urlSlug: '/locations/scooty-scrapping-ghaziabad',
    primaryKeyword: 'Scooty scrapping in Ghaziabad',
    secondaryKeywords: ['Old scooty scrap dealer Indirapuram Vaishali', 'UP14 scooter scrap pickup'],
    searchIntent: 'Transactional',
    seoTitle: 'Scooty & Scooter Scrapping in Ghaziabad | SCRAP ROOT',
    metaDescription:
      'Retire your old Honda Activa, TVS Jupiter, or Scooty Pep+ across Ghaziabad (Indirapuram, Vaishali, Vasundhara, Raj Nagar) with free doorstep pickup & 100% No-Misuse.',
    h1: 'SCOOTY & GEARLESS SCOOTER SCRAPPING IN GHAZIABAD.',
  },
  {
    number: 23,
    tier: '10 City-Specific Pages',
    pageName: 'Bike Scrapping in Gurugram',
    pageId: 'gurugram-scrapping',
    urlSlug: '/locations/bike-scrapping-gurugram',
    primaryKeyword: 'Bike scrapping in Gurugram',
    secondaryKeywords: ['HR26 bike scrap dealer Gurgaon', 'Old motorcycle scrap pickup DLF Sohna Road'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike & Scooty Scrapping in Gurugram | SCRAP ROOT',
    metaDescription:
      'Professional bike, scooty, and motorcycle scrapping in Gurugram across DLF Phases 1–5, Sohna Road, Palam Vihar & New Gurugram sectors with doorstep pickup & 100% No-Misuse.',
    h1: 'PROFESSIONAL BIKE & SCOOTY SCRAPPING IN GURUGRAM.',
  },
  {
    number: 24,
    tier: '10 City-Specific Pages',
    pageName: 'Scooty Scrapping in Gurugram',
    pageId: 'scooty-scrapping-gurugram',
    urlSlug: '/locations/scooty-scrapping-gurugram',
    primaryKeyword: 'Scooty scrapping in Gurugram',
    secondaryKeywords: ['Old Activa scrap dealer Gurgaon', 'HR26 scooty scrap pickup DLF'],
    searchIntent: 'Transactional',
    seoTitle: 'Scooty & Scooter Scrapping in Gurugram | SCRAP ROOT',
    metaDescription:
      'Scrap your old Honda Activa, Dio, TVS Jupiter, or Access 125 in Gurugram (DLF, Sushant Lok, Sohna Road, Palam Vihar) with free society basement pickup & 100% No-Misuse.',
    h1: 'SCOOTY & GEARLESS SCOOTER SCRAPPING IN GURUGRAM.',
  },
  {
    number: 25,
    tier: '10 City-Specific Pages',
    pageName: 'Bike Scrapping in Faridabad',
    pageId: 'faridabad-scrapping',
    urlSlug: '/locations/faridabad-scrapping',
    primaryKeyword: 'Bike scrapping in Faridabad',
    secondaryKeywords: ['HR51 bike scrap dealer Faridabad', 'Old scooty scrap NIT Neharpar Faridabad'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike, Scooty & Motorcycle Scrap Faridabad | SCRAP ROOT',
    metaDescription:
      'Responsible two-wheeler scrapping across NIT Faridabad, Sectors 14–21, Neharpar, and Ballabhgarh with free doorstep pickup, instant payment & 100% No-Misuse.',
    h1: 'RESPONSIBLE TWO-WHEELER SCRAPPING IN FARIDABAD.',
  },

  // 5 LOCAL LANDING PAGES
  {
    number: 26,
    tier: '5 Local Landing Pages',
    pageName: 'Bike Scrapping in Dwarka',
    pageId: 'dwarka-scrapping',
    urlSlug: '/locations/bike-scrap-dealer-dwarka',
    primaryKeyword: 'Bike scrap dealer Dwarka',
    secondaryKeywords: ['Scooty scrap pickup Dwarka Sectors 1-29', 'CGHS society bike scrap Dwarka'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike & Scooty Scrap Dealer in Dwarka, Delhi | SCRAP ROOT',
    metaDescription:
      'Trusted bike and scooty scrap dealer serving Dwarka Sectors 1 to 29, CGHS apartments, Palam & Dabri. Free society doorstep pickup, payment at handover & 100% No-Misuse Commitment.',
    h1: 'BIKE & SCOOTY SCRAP DEALER IN DWARKA, NEW DELHI (SECTORS 1–29).',
  },
  {
    number: 27,
    tier: '5 Local Landing Pages',
    pageName: 'Bike Scrapping in Najafgarh',
    pageId: 'najafgarh-scrapping',
    urlSlug: '/locations/bike-scrap-dealer-najafgarh',
    primaryKeyword: 'Bike scrap dealer Najafgarh',
    secondaryKeywords: ['Old bike scrap pickup Najafgarh Chhawla', 'DL9S bike scrapping Najafgarh'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike & Scooty Scrap Dealer in Najafgarh | SCRAP ROOT',
    metaDescription:
      'Professional bike, scooty, and motorcycle scrap dealer serving Najafgarh, Dichaon Kalan, Chhawla, and South-West Delhi with free doorstep collection and payment at pickup.',
    h1: 'BIKE & SCOOTY SCRAP DEALER IN NAJAFGARH, SOUTH-WEST DELHI.',
  },
  {
    number: 28,
    tier: '5 Local Landing Pages',
    pageName: 'Bike Scrapping in Uttam Nagar',
    pageId: 'uttam-nagar-scrapping',
    urlSlug: '/locations/bike-scrapping-uttam-nagar',
    primaryKeyword: 'Bike scrapping Uttam Nagar',
    secondaryKeywords: ['Scooty scrap dealer Uttam Nagar Vikaspuri', 'Old bike pickup Mohan Garden Bindapur'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike & Scooty Scrap Dealer in Uttam Nagar | SCRAP ROOT',
    metaDescription:
      'Free doorstep old bike and scooty scrapping pickup across Uttam Nagar East/West, Bindapur, Mohan Garden, Nawada & Vikaspuri with instant payment & 100% No-Misuse.',
    h1: 'BIKE & SCOOTY SCRAPPING IN UTTAM NAGAR, WEST DELHI.',
  },
  {
    number: 29,
    tier: '5 Local Landing Pages',
    pageName: 'Bike Scrapping in Mayapuri',
    pageId: 'mayapuri-scrapping',
    urlSlug: '/locations/bike-scrapping-mayapuri',
    primaryKeyword: 'Bike scrapping Mayapuri',
    secondaryKeywords: ['E-114 Mayapuri bike scrap dealer', 'Organised two wheeler scrapping Mayapuri'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike & Scooty Scrapping in Mayapuri (E-114) | SCRAP ROOT',
    metaDescription:
      'Organised bike, scooty, and motorcycle scrapping at E-114, Mayapuri, New Delhi. Skip unverified street negotiation with transparent valuation, doorstep pickup & 100% No-Misuse.',
    h1: 'ORGANISED BIKE & SCOOTY SCRAPPING IN MAYAPURI (E-114, NEW DELHI).',
  },
  {
    number: 30,
    tier: '5 Local Landing Pages',
    pageName: 'Bike Scrapping in Indirapuram',
    pageId: 'indirapuram-scrapping',
    urlSlug: '/locations/bike-scrapping-indirapuram',
    primaryKeyword: 'Bike scrapping Indirapuram',
    secondaryKeywords: ['Scooty scrap pickup Ahinsa Khand Vaibhav Khand', 'Old bike scrap Indirapuram Ghaziabad'],
    searchIntent: 'Transactional',
    seoTitle: 'Bike & Scooty Scrapping in Indirapuram | SCRAP ROOT',
    metaDescription:
      'Doorstep bike and scooty scrapping across Indirapuram (Ahinsa Khand, Vaibhav Khand, Nyay Khand, Niti Khand & Shakti Khand) with society gate coordination & 100% No-Misuse.',
    h1: 'DOORSTEP BIKE & SCOOTY SCRAPPING IN INDIRAPURAM, GHAZIABAD.',
  },
];

// ============================================================================
// SECTION 10: 30-ARTICLE EDITORIAL CONTENT SYSTEM & OUTLINES
// ============================================================================
export interface EditorialPlanArticleItem {
  articleNumber: number;
  title: string;
  slug: string;
  targetKeyword: string;
  category: 'Delhi NCR Local Guides' | 'Valuation & Pricing' | 'Documents & Legal Safety' | 'Model-Specific Guides' | 'Process & Recycling';
  status: 'Published Live' | 'Editorial Outline & Factual Review Ready';
  linkedLiveBlogSlug?: string;
  linkedLiveGuideSlug?: string;
  linkedPageId?: string;
  h2Outline: string[];
  factualComplianceNote: string;
}

export const THIRTY_ARTICLE_CONTENT_PLAN: EditorialPlanArticleItem[] = [
  {
    articleNumber: 1,
    title: 'How to Scrap an Old Bike in Delhi',
    slug: 'how-to-scrap-an-old-bike-in-delhi',
    targetKeyword: 'How to scrap an old bike in Delhi',
    category: 'Delhi NCR Local Guides',
    status: 'Published Live',
    linkedLiveBlogSlug: 'how-to-scrap-an-old-bike-in-delhi',
    h2Outline: [
      '1. When Should You Scrap an Old Bike in Delhi?',
      '2. The 4-Step Doorstep Bike Scrapping Journey',
      '3. Essential Documents & Handover Records',
      '4. Why Our 100% No-Misuse Commitment Protects You',
    ],
    factualComplianceNote: 'Verified against Delhi 15-year ELV directives; zero fabricated prices.',
  },
  {
    articleNumber: 2,
    title: 'How to Scrap an Old Scooty in Delhi NCR',
    slug: 'how-scooty-scrapping-works',
    targetKeyword: 'How to scrap an old scooty in Delhi NCR',
    category: 'Delhi NCR Local Guides',
    status: 'Published Live',
    linkedLiveBlogSlug: 'how-scooty-scrapping-works',
    h2Outline: [
      '1. Why Old Gearless Scooters Need Structured Scrapping',
      '2. How We Pick Up Scooties with Flat Tyres or Jammed Locks',
      '3. Protecting Your Scooty from Illegal Local Delivery Reuse',
    ],
    factualComplianceNote: 'Focuses strictly on gearless scooters (Activa, Jupiter, Pep+, Access).',
  },
  {
    articleNumber: 3,
    title: 'What Determines Old Bike Scrap Price?',
    slug: 'what-determines-old-bike-scrap-value',
    targetKeyword: 'Old bike scrap price factors',
    category: 'Valuation & Pricing',
    status: 'Published Live',
    linkedLiveBlogSlug: 'what-determines-old-bike-scrap-value',
    h2Outline: [
      '1. Kerb Weight & Recoverable Metal Composition',
      '2. Physical Completeness of Core Assemblies',
      '3. Metal-Body Scooty vs Commuter Bike vs Cruiser Motorcycle',
      '4. Why Fake Flat Online Price Promises Are Misleading',
    ],
    factualComplianceNote: 'Explains weight-based valuation transparently without fake flat rates.',
  },
  {
    articleNumber: 4,
    title: 'What Determines Old Scooty Scrap Price?',
    slug: 'scooty-scrap-price-guide',
    targetKeyword: 'Old scooty scrap price Delhi NCR',
    category: 'Valuation & Pricing',
    status: 'Published Live',
    linkedPageId: 'scooty-scrap-price-guide',
    h2Outline: [
      '1. Metal-Body vs Fibre-Panel Gearless Scooters',
      '2. CVT Engine & Wheel Rim Completeness',
      '3. Free Doorstep Pickup Without Hidden Towing Deductions',
    ],
    factualComplianceNote: 'Live on /guides/scooty-scrap-price-guide.',
  },
  {
    articleNumber: 5,
    title: 'Documents Needed for Bike Scrapping',
    slug: 'two-wheeler-scrapping-document-checklist',
    targetKeyword: 'Documents required for bike scrapping',
    category: 'Documents & Legal Safety',
    status: 'Published Live',
    linkedLiveGuideSlug: 'two-wheeler-scrapping-document-checklist',
    h2Outline: [
      '1. Standard Checklist (Original RC + Owner Photo ID)',
      '2. Special Scenarios: Lost RC, Financed Vehicles & Deceased Owner Cases',
      '3. Doorstep Handover Acknowledgement vs RVSF Certificates',
    ],
    factualComplianceNote: 'Live on /guides/two-wheeler-scrapping-document-checklist.',
  },
  {
    articleNumber: 6,
    title: 'Can You Scrap a Non-Running Bike?',
    slug: 'can-you-scrap-a-non-running-bike',
    targetKeyword: 'Scrap non-running bike pickup Delhi NCR',
    category: 'Process & Recycling',
    status: 'Published Live',
    linkedPageId: 'old-vehicle-pickup',
    h2Outline: [
      '1. Why Engine Seizure or Flat Tyres Do Not Reduce Metal Weight',
      '2. How Doorstep Loading Works from Basement or Stilt Parking',
      '3. Zero Towing Charges Across Confirmed Delhi NCR Zones',
    ],
    factualComplianceNote: 'Live via /services/old-vehicle-pickup.',
  },
  {
    articleNumber: 7,
    title: 'Can You Scrap an Accident-Damaged Scooty?',
    slug: 'can-you-scrap-an-accident-damaged-scooty',
    targetKeyword: 'Accident damaged scooty scrap Delhi NCR',
    category: 'Process & Recycling',
    status: 'Editorial Outline & Factual Review Ready',
    linkedPageId: 'scooty-scrapping',
    h2Outline: [
      '1. When Collision or Chassis Damage Makes Repair Unsafe',
      '2. Insurance Total-Loss vs Direct Owner Scrapping',
      '3. Document Verification & Safe Doorstep Recovery',
    ],
    factualComplianceNote: 'Requires clear ownership and no active police/court seizure hold.',
  },
  {
    articleNumber: 8,
    title: 'Why Responsible Bike Recycling Matters',
    slug: 'why-responsible-bike-recycling-matters',
    targetKeyword: 'Responsible bike recycling Delhi NCR',
    category: 'Process & Recycling',
    status: 'Published Live',
    linkedPageId: 'no-misuse-commitment',
    h2Outline: [
      '1. Safe Fluid Depollution (Engine Oil, Petrol & Battery Acid)',
      '2. Eliminating Black-Market Spare Part & Tyre Resale',
      '3. Circular Metal Recovery for Steel and Aluminium',
    ],
    factualComplianceNote: 'Live on /no-misuse-commitment.',
  },
  {
    articleNumber: 9,
    title: 'Risks of Selling an Old Bike to Unverified Buyers',
    slug: 'how-to-protect-yourself-during-vehicle-handover',
    targetKeyword: 'Risks of selling old bike to local scrap dealer',
    category: 'Documents & Legal Safety',
    status: 'Published Live',
    linkedLiveBlogSlug: 'how-to-protect-yourself-during-vehicle-handover',
    h2Outline: [
      '1. Uncompleted RC Transfers & Persistent Vahan Liability',
      '2. Illegal Engine Swaps & Unauthorised Rural Resale',
      '3. 5 Safeguards Before Handing Over Your Two-Wheeler Keys',
    ],
    factualComplianceNote: 'Live on /blog/how-to-protect-yourself-during-vehicle-handover.',
  },
  {
    articleNumber: 10,
    title: 'How Doorstep Bike Pickup Works',
    slug: 'how-doorstep-bike-pickup-works',
    targetKeyword: 'Doorstep bike scrap pickup process',
    category: 'Process & Recycling',
    status: 'Published Live',
    linkedPageId: 'how-it-works',
    h2Outline: [
      '1. Submitting Vehicle Name, Mobile, Owner Name & City',
      '2. Pre-Dispatch Valuation Agreement',
      '3. On-Site Chassis Verification & Instant UPI/Bank Payment',
    ],
    factualComplianceNote: 'Live on /how-it-works.',
  },
  {
    articleNumber: 11,
    title: 'How to Prepare Your Bike for Scrap Pickup',
    slug: 'how-to-check-pending-challans-before-bike-scrapping',
    targetKeyword: 'Prepare old bike for scrapping checklist',
    category: 'Documents & Legal Safety',
    status: 'Published Live',
    linkedLiveBlogSlug: 'how-to-check-pending-challans-before-bike-scrapping',
    h2Outline: [
      '1. Checking Pending E-Challans on Parivahan Portal',
      '2. Removing Personal Accessories & Fastags/Society Stickers',
      '3. Keeping Original RC & Self-Attested ID Ready',
    ],
    factualComplianceNote: 'Live on /blog/how-to-check-pending-challans-before-bike-scrapping.',
  },
  {
    articleNumber: 12,
    title: 'Old Honda Activa Scrapping Guide',
    slug: 'old-honda-activa-scrapping-guide',
    targetKeyword: 'Old Honda Activa scrapping guide Delhi NCR',
    category: 'Model-Specific Guides',
    status: 'Published Live',
    linkedPageId: 'scooty-scrapping',
    h2Outline: [
      '1. Why 1st-Gen & 15-Year Activa Models Have High Metal-Body Recovery',
      '2. Doorstep Pickup for Jammed Rear Wheels & Rusted Center Stands',
      '3. Preventing Illegal Local Market Reuse of Your Old Activa',
    ],
    factualComplianceNote: 'Covered in Model Valuation Hub (honda-activa-scrapping).',
  },
  {
    articleNumber: 13,
    title: 'Old Hero Splendor Scrapping Guide',
    slug: 'old-hero-splendor-scrapping-guide',
    targetKeyword: 'Old Hero Splendor scrapping guide Delhi NCR',
    category: 'Model-Specific Guides',
    status: 'Published Live',
    linkedPageId: 'bike-scrapping',
    h2Outline: [
      '1. Retiring 15+ Year Hero Honda Splendor & Splendor Plus Bikes',
      '2. Kerb-Weight Valuation of Double-Cradle Frame & 97.2cc Engine',
      '3. 100% Frame Cutting Guarantee Against Rural Resale',
    ],
    factualComplianceNote: 'Covered in Model Valuation Hub (hero-splendor-scrapping).',
  },
  {
    articleNumber: 14,
    title: 'Old Bajaj Pulsar Scrapping Guide',
    slug: 'old-bajaj-pulsar-scrapping-guide',
    targetKeyword: 'Old Bajaj Pulsar 150 180 220 scrapping guide',
    category: 'Model-Specific Guides',
    status: 'Published Live',
    linkedPageId: 'motorcycle-scrapping',
    h2Outline: [
      '1. Higher 145kg–156kg Kerb-Weight Valuation for Pulsar 150/180/220',
      '2. Protecting DTS-i Engines & Alloy Wheels from Illegal Part Swaps',
      '3. Doorstep Ramp Loading & Instant Payment at Handover',
    ],
    factualComplianceNote: 'Covered in Model Valuation Hub (bajaj-pulsar-scrapping).',
  },
  {
    articleNumber: 15,
    title: 'Old TVS Jupiter Scrapping Guide',
    slug: 'old-tvs-jupiter-scrapping-guide',
    targetKeyword: 'Old TVS Jupiter scooty scrapping Delhi NCR',
    category: 'Model-Specific Guides',
    status: 'Published Live',
    linkedPageId: 'scooty-scrapping',
    h2Outline: [
      '1. Metal-Body Panel & 12-Inch Wheel Material Recovery on TVS Jupiter',
      '2. Society Stilt Parking Pickup Across Delhi NCR',
      '3. Handover Documentation & Zero Part Resale',
    ],
    factualComplianceNote: 'Covered in Model Valuation Hub (tvs-jupiter-scrapping).',
  },
  {
    articleNumber: 16,
    title: 'Old Royal Enfield Scrapping Guide',
    slug: 'old-royal-enfield-scrapping-guide',
    targetKeyword: 'Old Royal Enfield Bullet Classic 350 scrapping Delhi',
    category: 'Model-Specific Guides',
    status: 'Published Live',
    linkedPageId: 'motorcycle-scrapping',
    h2Outline: [
      '1. Why 190kg+ Bullet & Classic 350 Motorcycles Command Heavy-Metal Valuation',
      '2. Heavy-Duty Doorstep Loading for Stationary Cruisers',
      '3. Permanent Chassis Destruction & Zero Re-Stamping Risk',
    ],
    factualComplianceNote: 'Covered in Model Valuation Hub (royal-enfield-bullet-scrapping).',
  },
  {
    articleNumber: 17,
    title: 'Bike Scrapping in Delhi: Complete Guide',
    slug: 'bike-scrapping-in-delhi-complete-guide',
    targetKeyword: 'Bike scrapping in Delhi complete guide',
    category: 'Delhi NCR Local Guides',
    status: 'Published Live',
    linkedPageId: 'delhi-scrapping',
    h2Outline: [
      '1. 15-Year Petrol Two-Wheeler Rules in NCT of Delhi',
      '2. Zone-Wise Free Pickup from E-114 Mayapuri Headquarters',
      '3. Spot Payment & Written No-Misuse Handover Record',
    ],
    factualComplianceNote: 'Live on /locations/bike-scrap-dealer-delhi.',
  },
  {
    articleNumber: 18,
    title: 'Scooty Scrapping in Noida: Complete Guide',
    slug: 'scooty-scrapping-in-noida-complete-guide',
    targetKeyword: 'Scooty scrapping in Noida complete guide',
    category: 'Delhi NCR Local Guides',
    status: 'Published Live',
    linkedPageId: 'scooty-scrapping-noida',
    h2Outline: [
      '1. High-Rise Society Gate Coordination Across Noida Sectors 1–168',
      '2. Scrapping UP16 and DL-Registered Scooties in Noida',
      '3. Uttar Pradesh Road Tax Concession Rules via Official RVSF Channels',
    ],
    factualComplianceNote: 'Live on /locations/scooty-scrapping-noida.',
  },
  {
    articleNumber: 19,
    title: 'Bike Scrapping in Ghaziabad: Complete Guide',
    slug: 'bike-scrapping-in-ghaziabad-complete-guide',
    targetKeyword: 'Bike scrapping in Ghaziabad complete guide',
    category: 'Delhi NCR Local Guides',
    status: 'Published Live',
    linkedPageId: 'ghaziabad-scrapping',
    h2Outline: [
      '1. Doorstep Coverage in Indirapuram, Vaishali, Vasundhara & Raj Nagar',
      '2. Document Checklist for UP14 Two-Wheelers',
      '3. Spot Payment & 100% No-Misuse Commitment',
    ],
    factualComplianceNote: 'Live on /locations/bike-scrapping-ghaziabad.',
  },
  {
    articleNumber: 20,
    title: 'Bike Scrapping in Gurugram: Complete Guide',
    slug: 'bike-scrapping-in-gurugram-complete-guide',
    targetKeyword: 'Bike scrapping in Gurugram complete guide',
    category: 'Delhi NCR Local Guides',
    status: 'Published Live',
    linkedPageId: 'gurugram-scrapping',
    h2Outline: [
      '1. MyGate / Condominium Basement Pickup in DLF, Sohna Road & New Gurugram',
      '2. Retiring HR26 and DL Registered Bikes & Scooties',
      '3. Haryana RVSF CoD & CVS Regulatory Overview',
    ],
    factualComplianceNote: 'Live on /locations/bike-scrapping-gurugram.',
  },
  {
    articleNumber: 21,
    title: 'Bike Scrapping in Faridabad: Complete Guide',
    slug: 'bike-scrapping-in-faridabad-complete-guide',
    targetKeyword: 'Bike scrapping in Faridabad complete guide',
    category: 'Delhi NCR Local Guides',
    status: 'Published Live',
    linkedPageId: 'faridabad-scrapping',
    h2Outline: [
      '1. Doorstep Collection Across NIT Faridabad, Sectors 14–37 & Neharpar',
      '2. Transparent Weight-Based Valuation for HR51 Two-Wheelers',
      '3. Instant Payment at Handover & Dismantling Video Proof',
    ],
    factualComplianceNote: 'Live on /locations/faridabad-scrapping.',
  },
  {
    articleNumber: 22,
    title: 'How Vehicle Condition Affects Scrap Valuation',
    slug: 'how-vehicle-condition-affects-scrap-valuation',
    targetKeyword: 'How bike condition affects scrap value',
    category: 'Valuation & Pricing',
    status: 'Published Live',
    linkedPageId: 'bike-scrap-price-guide',
    h2Outline: [
      '1. Running vs Non-Running: Why Mechanical Seizure Does Not Lower Metal Mass',
      '2. Missing Core Parts (Engine, Wheels, Battery) vs Cosmetic Scratches',
      '3. Pre-Pickup Photo Verification for Zero Doorstep Surprises',
    ],
    factualComplianceNote: 'Live on /guides/bike-scrap-price-guide.',
  },
  {
    articleNumber: 23,
    title: 'What Happens After Your Bike Is Picked Up for Scrapping',
    slug: 'what-happens-after-a-two-wheeler-is-scrapped',
    targetKeyword: 'What happens after bike is scrapped',
    category: 'Process & Recycling',
    status: 'Published Live',
    linkedLiveBlogSlug: 'what-happens-after-a-two-wheeler-is-scrapped',
    h2Outline: [
      '1. Induction & Chassis Number Cross-Verification',
      '2. Safe Depollution: Oils, Fuel & Battery Removal',
      '3. Permanent Chassis Cutting & Zero-Resale Material Segregation',
    ],
    factualComplianceNote: 'Live on /blog/what-happens-after-a-two-wheeler-is-scrapped.',
  },
  {
    articleNumber: 24,
    title: 'Difference Between Reselling Parts and Responsible Scrapping',
    slug: 'difference-between-reselling-parts-and-responsible-scrapping',
    targetKeyword: 'Part reselling vs responsible bike scrapping',
    category: 'Process & Recycling',
    status: 'Published Live',
    linkedPageId: 'no-misuse-commitment',
    h2Outline: [
      '1. Why Informal Mayapuri/Local Traders Strip Engines & Tyres for Resale',
      '2. Legal & Safety Dangers of Re-Circulating Unregistered Engines',
      '3. SCRAP ROOT’s Pledge: Not Even Tyres Are Sold',
    ],
    factualComplianceNote: 'Live on /no-misuse-commitment.',
  },
  {
    articleNumber: 25,
    title: 'When Should You Scrap Instead of Repairing an Old Bike?',
    slug: 'scrap-or-sell-your-old-motorcycle',
    targetKeyword: 'Scrap or repair old bike decision guide',
    category: 'Valuation & Pricing',
    status: 'Published Live',
    linkedLiveBlogSlug: 'scrap-or-sell-your-old-motorcycle',
    h2Outline: [
      '1. Registration Age & The 15-Year Delhi NCR Cutoff',
      '2. Comparing Engine Overhaul Cost vs Remaining Legal Road Life',
      '3. The Hidden Danger of Uncompleted RC Transfers',
    ],
    factualComplianceNote: 'Live on /blog/scrap-or-sell-your-old-motorcycle.',
  },
  {
    articleNumber: 26,
    title: 'Common Mistakes People Make When Selling a Scrap Bike',
    slug: 'common-mistakes-when-selling-a-scrap-bike',
    targetKeyword: 'Mistakes when selling old bike for scrap',
    category: 'Documents & Legal Safety',
    status: 'Editorial Outline & Factual Review Ready',
    linkedLiveBlogSlug: 'how-to-protect-yourself-during-vehicle-handover',
    h2Outline: [
      '1. Handing Over the Bike on a Plain Paper Note Without Verifying the Buyer’s Office',
      '2. Falling for Inflated Phone Quotes That Get Slashed at Your Gate',
      '3. Forgetting to Take Chassis Stamping Photos & Written No-Misuse Undertaking',
    ],
    factualComplianceNote: 'Linked with handover protection checklist.',
  },
  {
    articleNumber: 27,
    title: 'How to Check Vehicle Details Before Scrapping',
    slug: 'how-to-check-vehicle-details-before-scrapping',
    targetKeyword: 'Check bike RC hypothecation challan before scrapping',
    category: 'Documents & Legal Safety',
    status: 'Published Live',
    linkedLiveGuideSlug: 'how-two-wheeler-rc-cancellation-works',
    h2Outline: [
      '1. Checking Vahan Registration Status & Fitness/15-Year Expiry Date',
      '2. Verifying Active Finance Hypothecation (HP) Endorsements',
      '3. Checking Virtual Court & Parivahan E-Challan Records',
    ],
    factualComplianceNote: 'Links directly to official parivahan.gov.in portals.',
  },
  {
    articleNumber: 28,
    title: 'How Free Doorstep Pickup Saves Time and Transport Cost',
    slug: 'how-free-doorstep-pickup-saves-time-and-transport-cost',
    targetKeyword: 'Free doorstep scrap bike pickup benefits',
    category: 'Process & Recycling',
    status: 'Published Live',
    linkedPageId: 'old-vehicle-pickup',
    h2Outline: [
      '1. The Cost & Traffic Risk of Towing a 15-Year-Old Non-Running Bike Yourself',
      '2. How SCRAP ROOT Route Batching Enables 100% Free Doorstep Collection',
      '3. Same-Visit Inspection, UPI Payment & Handover Paperwork',
    ],
    factualComplianceNote: 'Live on /services/old-vehicle-pickup.',
  },
  {
    articleNumber: 29,
    title: 'Old Two-Wheeler Disposal Guide for Families and Societies',
    slug: 'old-two-wheeler-disposal-guide-for-families-and-societies',
    targetKeyword: 'RWA apartment society abandoned old bike disposal Delhi NCR',
    category: 'Delhi NCR Local Guides',
    status: 'Editorial Outline & Factual Review Ready',
    linkedPageId: 'dwarka-scrapping',
    h2Outline: [
      '1. How Families Can Clear Long-Parked Bikes from CGHS & High-Rise Stilt Parking',
      '2. Handling Deceased Family Member Two-Wheeler Registrations Legally',
      '3. Coordinating Multi-Vehicle Pickup Drives with Society RWAs',
    ],
    factualComplianceNote: 'Explicitly requires owner/legal-heir authorization—never scraps third-party vehicles without consent.',
  },
  {
    articleNumber: 30,
    title: 'Complete Checklist Before Handing Over Your Old Bike or Scooty',
    slug: 'complete-checklist-before-handing-over-old-bike-or-scooty',
    targetKeyword: 'Bike scrap handover checklist Delhi NCR',
    category: 'Documents & Legal Safety',
    status: 'Published Live',
    linkedLiveGuideSlug: 'two-wheeler-scrapping-document-checklist',
    h2Outline: [
      '1. 5-Point Document & Identity Readiness Check',
      '2. Verifying Payment Settlement Before Vehicle Loading',
      '3. Collecting Signed Handover Record & Requesting Dismantling Video Proof',
    ],
    factualComplianceNote: 'Live on /guides/two-wheeler-scrapping-document-checklist.',
  },
];

// ============================================================================
// SECTION 12: OPT-IN CONSENT MANAGER, GA4 & META PIXEL CONVERSION TRACKING
// Default consent is strictly DENIED (false) until a visitor explicitly accepts.
// Zero third-party analytics/marketing scripts or events fire before consent.
// ============================================================================
export type ScrapRootConversionEventName =
  | 'ViewContent'
  | 'Contact'
  | 'Lead'
  | 'SubmitApplication'
  | 'WhatsAppClick'
  | 'PhoneClick'
  | 'PickupBookingSubmission';

export type MarketingConsentDecision = 'unset' | 'granted' | 'denied';

export interface ConversionEventLogItem {
  id: string;
  timestamp: string;
  eventName: ScrapRootConversionEventName;
  vehicleCategory?: string;
  city?: string;
  sourceComponent: string;
  consentGranted: boolean;
}

export const CONSENT_STORAGE_KEY = 'scrap_root_marketing_consent_v1';
export const CONSENT_CHANGED_EVENT = 'scraproot:consent-changed';
const EVENT_LOG_STORAGE_KEY = 'scrap_root_conversion_events_v1';

/**
 * Scrubs any potential PII (phone numbers, emails, Indian vehicle RC registration plates)
 * before any non-PII analytics parameter is logged or sent to GA4 / Meta Pixel.
 */
export function scrubAnalyticsValue(value: unknown, maxLen = 120): string {
  return String(value ?? '')
    .replace(/\+?91[\s-]?\d{5}[\s-]?\d{5}/g, '[REDACTED]')
    .replace(/\b[6-9]\d{9}\b/g, '[REDACTED]')
    .replace(/\b\d{6,}\b/g, '[REDACTED]')
    .replace(/\b[A-Z]{2}\s?-?\d{1,2}\s?-?[A-Z]{1,3}\s?-?\d{3,4}\b/gi, '[REDACTED_RC]')
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[REDACTED_EMAIL]')
    .trim()
    .slice(0, maxLen);
}

function getConfiguredAnalyticsIds(): { gaId: string; metaPixelId: string } {
  try {
    const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env || {};
    const rawGa = (env.VITE_GA_ID || '').trim();
    const rawPixel = (env.VITE_META_PIXEL_ID || '').trim();
    const gaId =
      rawGa && !rawGa.startsWith('[') && /^G-[A-Z0-9]+$/i.test(rawGa) ? rawGa : '';
    const metaPixelId =
      rawPixel && !rawPixel.startsWith('[') && /^\d{8,20}$/.test(rawPixel) ? rawPixel : '';
    return { gaId, metaPixelId };
  } catch {
    return { gaId: '', metaPixelId: '' };
  }
}

export function getMarketingConsentDecision(): MarketingConsentDecision {
  try {
    if (typeof localStorage === 'undefined') return 'unset';
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'true') return 'granted';
    if (val === 'false') return 'denied';
    return 'unset';
  } catch {
    return 'unset';
  }
}

/**
 * Returns true ONLY when the visitor has explicitly accepted analytics/marketing consent.
 * Defaults to false when no choice has been made or when storage is unavailable.
 */
export function getMarketingTrackingConsent(): boolean {
  return getMarketingConsentDecision() === 'granted';
}

/**
 * Dynamically initializes GA4 (gtag.js) and Meta Pixel (fbevents.js) strictly AFTER
 * explicit visitor consent is granted and only when real IDs are configured in env.
 */
export function initializeConsentGatedTrackers(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (!getMarketingTrackingConsent()) return;

  const { gaId, metaPixelId } = getConfiguredAnalyticsIds();
  interface MetaFbqFn {
    (...args: unknown[]): void;
    callMethod?: (...args: unknown[]) => void;
    queue?: unknown[];
    loaded?: boolean;
    version?: string;
    push?: (...args: unknown[]) => void;
  }

  const win = window as unknown as Record<string, unknown> & {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: MetaFbqFn;
    _fbq?: unknown;
  };

  if (gaId) {
    win[`ga-disable-${gaId}`] = false;
    win.dataLayer = win.dataLayer || [];
    if (typeof win.gtag !== 'function') {
      win.gtag = function (...args: unknown[]) {
        (win.dataLayer as unknown[]).push(args);
      };
    }
    win.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
    });

    if (!document.getElementById('scraproot-ga4-loader')) {
      const script = document.createElement('script');
      script.id = 'scraproot-ga4-loader';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(script);

      win.gtag('js', new Date());
      win.gtag('config', gaId, {
        anonymize_ip: true,
        allow_google_signals: false,
      });
    }
  }

  if (metaPixelId) {
    if (typeof win.fbq !== 'function') {
      const fbqFn: MetaFbqFn = function (...args: unknown[]) {
        if (fbqFn.callMethod) {
          fbqFn.callMethod(...args);
        } else {
          (fbqFn.queue = fbqFn.queue || []).push(args);
        }
      };
      fbqFn.push = fbqFn;
      fbqFn.loaded = true;
      fbqFn.version = '2.0';
      fbqFn.queue = [];
      win.fbq = fbqFn;
      if (!win._fbq) win._fbq = fbqFn;
    }

    if (!document.getElementById('scraproot-meta-pixel-loader')) {
      const script = document.createElement('script');
      script.id = 'scraproot-meta-pixel-loader';
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(script);

      win.fbq('consent', 'grant');
      win.fbq('init', metaPixelId);
      win.fbq('track', 'PageView');
    } else {
      win.fbq('consent', 'grant');
    }
  }
}

export function setMarketingTrackingConsent(granted: boolean): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(CONSENT_STORAGE_KEY, granted ? 'true' : 'false');
    }
  } catch {
    // ignore storage errors
  }

  if (typeof window !== 'undefined') {
    const { gaId } = getConfiguredAnalyticsIds();
    const win = window as unknown as Record<string, unknown> & {
      gtag?: (...args: unknown[]) => void;
      fbq?: (...args: unknown[]) => void;
    };

    if (granted) {
      initializeConsentGatedTrackers();
    } else {
      if (gaId) {
        win[`ga-disable-${gaId}`] = true;
      }
      if (typeof win.gtag === 'function') {
        win.gtag('consent', 'update', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        });
      }
      if (typeof win.fbq === 'function') {
        win.fbq('consent', 'revoke');
      }
    }

    try {
      window.dispatchEvent(
        new CustomEvent(CONSENT_CHANGED_EVENT, {
          detail: { granted, decision: granted ? 'granted' : 'denied' },
        })
      );
    } catch {
      // ignore in environments without CustomEvent
    }
  }
}

export function getLoggedConversionEvents(): ConversionEventLogItem[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(EVENT_LOG_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Fires a strictly consent-gated, PII-scrubbed Meta Pixel / GA4 conversion event.
 * Does nothing when visitor consent is unset or rejected.
 */
export function trackScrapRootConversion(
  eventName: ScrapRootConversionEventName,
  params: {
    vehicleCategory?: string;
    city?: string;
    sourceComponent: string;
  }
): void {
  const consentGranted = getMarketingTrackingConsent();
  if (!consentGranted) return;

  const safeVehicleCategory = scrubAnalyticsValue(params.vehicleCategory || 'Two-Wheeler', 60);
  const safeCity = scrubAnalyticsValue(params.city || 'Delhi NCR', 60);
  const safeSource = scrubAnalyticsValue(params.sourceComponent, 80);

  const entry: ConversionEventLogItem = {
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toLocaleTimeString(),
    eventName,
    vehicleCategory: safeVehicleCategory,
    city: safeCity,
    sourceComponent: safeSource,
    consentGranted: true,
  };

  try {
    const existing = getLoggedConversionEvents();
    const updated = [entry, ...existing].slice(0, 25);
    localStorage.setItem(EVENT_LOG_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }

  // Fire standard Meta Pixel (fbq) and Google gtag strictly after explicit opt-in consent
  try {
    const win = window as unknown as {
      fbq?: (action: string, event: string, data?: Record<string, unknown>) => void;
      gtag?: (action: string, event: string, data?: Record<string, unknown>) => void;
    };
    if (typeof win.fbq === 'function') {
      const isStandardMeta = ['ViewContent', 'Contact', 'Lead', 'SubmitApplication'].includes(
        eventName
      );
      win.fbq(isStandardMeta ? 'track' : 'trackCustom', eventName, {
        content_category: 'Two-Wheeler Scrapping',
        vehicle_type: safeVehicleCategory,
        city: safeCity,
        source: safeSource,
      });
    }
    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, {
        event_category: 'Two_Wheeler_Lead',
        vehicle_type: safeVehicleCategory,
        city: safeCity,
        source_component: safeSource,
      });
    }
  } catch {
    // ignore
  }
}

// ============================================================================
// SECTION 17: 18-POINT FINAL DELIVERABLES & OWNER CHECKLISTS
// ============================================================================
export const GSC_AND_BING_SETUP_STEPS = [
  {
    platform: 'Google Search Console (GSC)',
    steps: [
      '1. Open search.google.com/search-console and add Property -> Domain (scraproot.com) via DNS TXT verification in cPanel Zone Editor, OR URL Prefix (https://scraproot.com/) via HTML meta tag <meta name="google-site-verification" content="YOUR_TOKEN" />.',
      '2. Navigate to Sitemaps in the left menu and submit: https://scraproot.com/sitemap.xml (contains all 45+ canonical two-wheeler pages, guides, and blog URLs).',
      '3. Use URL Inspection tool to request priority indexing for top revenue pages: /, /services/bike-scrapping, /services/scooty-scrapping, /locations/bike-scrap-dealer-delhi, /locations/scooty-scrap-dealer-delhi, /locations/bike-scrapping-mayapuri.',
      '4. Monitor Page Indexing -> Why pages aren’t indexed weekly to ensure zero soft-404s or duplicate non-canonical URLs.',
    ],
  },
  {
    platform: 'Bing Webmaster Tools',
    steps: [
      '1. Sign in at bing.com/webmasters and click "Import from Google Search Console" for 1-click verification.',
      '2. Confirm https://scraproot.com/sitemap.xml is imported and active.',
      '3. Enable IndexNow or use URL Submission for instant Bing/Yahoo/DuckDuckGo discovery of Delhi NCR location pages.',
    ],
  },
];

export const GBP_OPTIMIZATION_CHECKLIST = [
  {
    field: 'Business Name',
    recommendedValue: 'SCRAP ROOT',
    notes: 'Use exact brand name without keyword stuffing to comply with Google Business Profile guidelines.',
  },
  {
    field: 'Primary Category',
    recommendedValue: 'Recycling Center / Auto Wrecker (Two-Wheeler Vehicle Scrapping & Recycling)',
    notes: 'Specify exclusively bike, scooty, scooter, and motorcycle scrapping in services list.',
  },
  {
    field: 'Verified Headquarters Address',
    recommendedValue: 'E-114, Mayapuri, New Delhi, Delhi 110064, India',
    notes: 'Must match website footer, Contact page, and LocalBusiness JSON-LD character-for-character.',
  },
  {
    field: 'Service Areas (Hybrid Business)',
    recommendedValue: 'New Delhi, Dwarka, Najafgarh, Uttam Nagar, Mayapuri, Noida, Greater Noida, Ghaziabad, Indirapuram, Gurugram, Faridabad',
    notes: 'Configure as a hybrid business serving customers at E-114 Mayapuri and delivering doorstep pickup across Delhi NCR.',
  },
  {
    field: 'Services Menu in GBP',
    recommendedValue: 'Old Bike Scrapping, Old Scooty Scrapping, Scooter Recycling, Motorcycle Scrapping, Free Doorstep Two-Wheeler Pickup, Non-Running Bike Collection',
    notes: 'Do not list car, truck, or commercial vehicle services.',
  },
  {
    field: 'GBP Description (750 chars)',
    recommendedValue: 'SCRAP ROOT (Scrapping from Root) is Delhi NCR’s trusted two-wheeler scrapping and recycling company headquartered at E-114, Mayapuri, New Delhi. We specialise exclusively in old bikes, scooties, scooters, and motorcycles across Delhi, Noida, Greater Noida, Ghaziabad, Gurugram, and Faridabad. Enjoy free doorstep pickup, instant payment at vehicle pickup, transparent kerb-weight valuation, and our strict 100% No-Misuse Commitment: we do not resell vehicle parts — not even tyres.',
    notes: 'Highlights USPs honestly with zero fabricated government claims.',
  },
];

export const LOCAL_SEO_CITATION_CHECKLIST = [
  'Consistent NAP (Name: SCRAP ROOT | Address: E-114, Mayapuri, New Delhi, Delhi 110064 | Phone: Verified Owner Number) across all directories.',
  'Google Business Profile (Primary Maps Pin at E-114, Mayapuri, New Delhi).',
  'Bing Places for Business (Synced with GBP).',
  'Apple Business Connect (Apple Maps pin for iOS users in Delhi NCR).',
  'Justdial, IndiaMART (Service Category: Two-Wheeler Scrap Buyer / Bike Recycling), and Sulekha Business Profile.',
  'LinkedIn Company Page, Instagram Business Profile, and Facebook Page with matching website URL https://scraproot.com/.',
];

export const PENDING_OWNER_ACTIONS_CHECKLIST = [
  '1. Verify Google Search Console ownership token in Owner Settings or DNS TXT record and submit https://scraproot.com/sitemap.xml.',
  '2. Claim/verify Google Business Profile at E-114, Mayapuri, New Delhi and upload real photos of your E-114 Mayapuri office sign, pickup van, and two-wheeler loading team.',
  '3. Paste your live Google Business Profile Review Shortlink in the Customer Reviews Post-Pickup WhatsApp Generator to collect authentic Google reviews after every completed bike/scooty pickup.',
  '4. (Optional for Meta Ads) Add your Meta Pixel ID in index.html / Owner Settings when running Facebook or Instagram lead campaigns for Delhi NCR bike and scooty owners.',
];
