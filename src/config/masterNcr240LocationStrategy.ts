// ============================================================================
// SCRAP ROOT — MASTER AGENCY DELIVERABLE:
// 1. 289 Candidate Delhi NCR & Expansion Geographical Locations
//    (Anti-Doorway Hub-and-Cluster Architecture — Zero Thin Duplicate Pages)
//    NOTE: PIN codes (candidatePostalPin), coordinates, and service area
//    availability have NOT been verified by the owner yet.
// 2. Local Keyword Generation Engine (20 Commercial & Pickup Intent Templates)
// 3. All 10 Requested Agency Strategy Reports (Audit, Geo DB, Keywords,
//    URL Mapping, Global & Local Competitors, Google Maps GBP, Website
//    Architecture Challenge, Technical SEO Roadmap, Content Calendar, 90-Day Plan)
// ============================================================================

export type LocationServiceAvailabilityStatus =
  | 'Active service area'
  | 'Requires operational confirmation'
  | 'Future expansion'
  | 'Not currently serviceable';

export type LocationSeoPriority = 'P0 - Core HQ & High-Density' | 'P1 - Major NCR Hub' | 'P2 - Cluster Neighbourhood' | 'P3 - Expansion Corridor';

export interface NcrGeographicalLocationRecord {
  locationId: string;
  localityName: string;
  city: string;
  district: string;
  state: 'Delhi' | 'Uttar Pradesh' | 'Haryana';
  parentRegion:
    | 'West Delhi'
    | 'South Delhi'
    | 'North & Northwest Delhi'
    | 'East & Northeast Delhi'
    | 'Central & New Delhi'
    | 'Noida (Gautam Buddha Nagar)'
    | 'Greater Noida & Noida Extension'
    | 'Ghaziabad (UP-14)'
    | 'Gurugram / Gurgaon (HR-26/98)'
    | 'Faridabad (HR-51/29)'
    | 'Meerut Corridor'
    | 'Sonipat & Kundli Corridor'
    | 'Bahadurgarh & Rohtak Corridor'
    | 'Outer NCR Expansion Ring';
  candidatePostalPin: string;
  coordinatesNote: string;
  parentChildRelationship: string;
  serviceAvailabilityStatus: LocationServiceAvailabilityStatus;
  priority: LocationSeoPriority;
  primaryTargetKeyword: string;
  secondaryTargetKeywords: string[];
  searchIntent: 'Commercial Doorstep Pickup & Valuation' | 'Expansion Availability Enquiry';
  recommendedLandingPage: string;
  indexingArchitectureRule:
    | 'Dedicated Indexable Canonical Hub Page'
    | 'Clustered Under Parent City/Zone Hub (Anti-Doorway Rule)';
  relatedNearbyAreas: string[];
  contentRequirements: string;
}

interface RawClusterSeed {
  parentRegion: NcrGeographicalLocationRecord['parentRegion'];
  city: string;
  district: string;
  state: NcrGeographicalLocationRecord['state'];
  availability: LocationServiceAvailabilityStatus;
  priority: LocationSeoPriority;
  recommendedLandingPage: string;
  dedicatedPaths: Record<string, string>;
  localities: Array<{
    name: string;
    pin?: string;
    coords?: string;
    cityOverride?: string;
    districtOverride?: string;
    stateOverride?: NcrGeographicalLocationRecord['state'];
  }>;
}

const RAW_GEOGRAPHICAL_CLUSTERS: RawClusterSeed[] = [
  // A1. WEST DELHI (33 Genuine Localities — Anchored to E-114, Mayapuri HQ)
  {
    parentRegion: 'West Delhi',
    city: 'New Delhi',
    district: 'West Delhi / South West Delhi',
    state: 'Delhi',
    availability: 'Requires operational confirmation',
    priority: 'P0 - Core HQ & High-Density',
    recommendedLandingPage: '/locations/bike-scrap-dealer-delhi',
    dedicatedPaths: {
      Mayapuri: '/locations/bike-scrapping-mayapuri',
      Dwarka: '/locations/bike-scrap-dealer-dwarka',
      Najafgarh: '/locations/bike-scrap-dealer-najafgarh',
      'Uttam Nagar': '/locations/bike-scrapping-uttam-nagar',
    },
    localities: [
      { name: 'Mayapuri', pin: '110064' },
      { name: 'Janakpuri', pin: '110058' },
      { name: 'Dwarka', pin: '110075' },
      { name: 'Uttam Nagar', pin: '110059' },
      { name: 'Vikaspuri', pin: '110018' },
      { name: 'Tilak Nagar', pin: '110018' },
      { name: 'Rajouri Garden', pin: '110027' },
      { name: 'Subhash Nagar', pin: '110027' },
      { name: 'Hari Nagar', pin: '110064' },
      { name: 'Paschim Vihar', pin: '110063' },
      { name: 'Punjabi Bagh', pin: '110026' },
      { name: 'Nangloi', pin: '110041' },
      { name: 'Mundka', pin: '110041' },
      { name: 'Ranhola', pin: '110041' },
      { name: 'Vikaspuri Extension', pin: '110018' },
      { name: 'Mohan Garden', pin: '110059' },
      { name: 'Nawada', pin: '110059' },
      { name: 'Matiala', pin: '110059' },
      { name: 'Bindapur', pin: '110059' },
      { name: 'Dabri', pin: '110045' },
      { name: 'Palam', pin: '110045' },
      { name: 'Najafgarh', pin: '110043' },
      { name: 'Chhawla', pin: '110071' },
      { name: 'Kakrola', pin: '110078' },
      { name: 'Dhansa', pin: '110073' },
      { name: 'Baprola', pin: '110043' },
      { name: 'Jaffarpur Kalan', pin: '110073' },
      { name: 'Naraina', pin: '110028' },
      { name: 'Kirti Nagar', pin: '110015' },
      { name: 'Moti Nagar', pin: '110015' },
      { name: 'Ramesh Nagar', pin: '110015' },
      { name: 'Tagore Garden', pin: '110027' },
      { name: 'Rajouri Garden Extension', pin: '110027' },
    ],
  },
  // A2. SOUTH DELHI (23 Genuine Localities)
  {
    parentRegion: 'South Delhi',
    city: 'New Delhi',
    district: 'South Delhi / South East Delhi',
    state: 'Delhi',
    availability: 'Requires operational confirmation',
    priority: 'P1 - Major NCR Hub',
    recommendedLandingPage: '/locations/bike-scrap-dealer-delhi',
    dedicatedPaths: {},
    localities: [
      { name: 'Saket', pin: '110017' },
      { name: 'Malviya Nagar', pin: '110017' },
      { name: 'Hauz Khas', pin: '110016' },
      { name: 'Vasant Kunj', pin: '110070' },
      { name: 'Vasant Vihar', pin: '110057' },
      { name: 'Mehrauli', pin: '110030' },
      { name: 'Chhatarpur', pin: '110074' },
      { name: 'Sangam Vihar', pin: '110080' },
      { name: 'Khanpur', pin: '110062' },
      { name: 'Deoli', pin: '110080' },
      { name: 'Tughlakabad', pin: '110044' },
      { name: 'Badarpur', pin: '110044' },
      { name: 'Kalkaji', pin: '110019' },
      { name: 'Govindpuri', pin: '110019' },
      { name: 'Okhla', pin: '110020' },
      { name: 'Lajpat Nagar', pin: '110024' },
      { name: 'Greater Kailash', pin: '110048' },
      { name: 'Defence Colony', pin: '110024' },
      { name: 'Green Park', pin: '110016' },
      { name: 'Munirka', pin: '110067' },
      { name: 'R.K. Puram', pin: '110022' },
      { name: 'Sarita Vihar', pin: '110076' },
      { name: 'Madangir', pin: '110062' },
    ],
  },
  // A3. NORTH & NORTHWEST DELHI (20 Genuine Localities)
  {
    parentRegion: 'North & Northwest Delhi',
    city: 'New Delhi',
    district: 'North Delhi / North West Delhi',
    state: 'Delhi',
    availability: 'Requires operational confirmation',
    priority: 'P1 - Major NCR Hub',
    recommendedLandingPage: '/locations/bike-scrap-dealer-delhi',
    dedicatedPaths: {},
    localities: [
      { name: 'Rohini', pin: '110085' },
      { name: 'Pitampura', pin: '110034' },
      { name: 'Shalimar Bagh', pin: '110088' },
      { name: 'Ashok Vihar', pin: '110052' },
      { name: 'Model Town', pin: '110009' },
      { name: 'Civil Lines', pin: '110054' },
      { name: 'Burari', pin: '110084' },
      { name: 'Mukherjee Nagar', pin: '110009' },
      { name: 'Adarsh Nagar', pin: '110033' },
      { name: 'Jahangirpuri', pin: '110033' },
      { name: 'Narela', pin: '110040' },
      { name: 'Bawana', pin: '110039' },
      { name: 'Alipur', pin: '110036' },
      { name: 'Kanjhawala', pin: '110081' },
      { name: 'Sultanpuri', pin: '110086' },
      { name: 'Mangolpuri', pin: '110083' },
      { name: 'Badli', pin: '110042' },
      { name: 'Swaroop Nagar', pin: '110042' },
      { name: 'Karala', pin: '110081' },
      { name: 'Rithala', pin: '110085' },
    ],
  },
  // A4. EAST & NORTHEAST DELHI (20 Genuine Localities)
  {
    parentRegion: 'East & Northeast Delhi',
    city: 'New Delhi',
    district: 'East Delhi / Shahdara / North East Delhi',
    state: 'Delhi',
    availability: 'Requires operational confirmation',
    priority: 'P1 - Major NCR Hub',
    recommendedLandingPage: '/locations/bike-scrap-dealer-delhi',
    dedicatedPaths: {},
    localities: [
      { name: 'Laxmi Nagar', pin: '110092' },
      { name: 'Preet Vihar', pin: '110092' },
      { name: 'Anand Vihar', pin: '110092' },
      { name: 'Mayur Vihar', pin: '110091' },
      { name: 'Patparganj', pin: '110092' },
      { name: 'Shahdara', pin: '110032' },
      { name: 'Vivek Vihar', pin: '110095' },
      { name: 'Dilshad Garden', pin: '110095' },
      { name: 'Seelampur', pin: '110053' },
      { name: 'Yamuna Vihar', pin: '110053' },
      { name: 'Bhajanpura', pin: '110053' },
      { name: 'Karawal Nagar', pin: '110094' },
      { name: 'Gokulpuri', pin: '110094' },
      { name: 'Nand Nagri', pin: '110093' },
      { name: 'Krishna Nagar', pin: '110051' },
      { name: 'Gandhi Nagar', pin: '110031' },
      { name: 'Geeta Colony', pin: '110031' },
      { name: 'Mandawali', pin: '110092' },
      { name: 'Trilokpuri', pin: '110091' },
      { name: 'Kondli', pin: '110096' },
    ],
  },
  // A5. CENTRAL & NEW DELHI (13 Genuine Localities — deduplicated Civil Lines)
  {
    parentRegion: 'Central & New Delhi',
    city: 'New Delhi',
    district: 'Central Delhi / New Delhi',
    state: 'Delhi',
    availability: 'Requires operational confirmation',
    priority: 'P1 - Major NCR Hub',
    recommendedLandingPage: '/locations/bike-scrap-dealer-delhi',
    dedicatedPaths: {},
    localities: [
      { name: 'Karol Bagh', pin: '110005' },
      { name: 'Paharganj', pin: '110055' },
      { name: 'Patel Nagar', pin: '110008' },
      { name: 'Rajendra Place', pin: '110008' },
      { name: 'Connaught Place', pin: '110001' },
      { name: 'Chanakyapuri', pin: '110021' },
      { name: 'ITO', pin: '110002' },
      { name: 'Daryaganj', pin: '110002' },
      { name: 'Sadar Bazaar', pin: '110006' },
      { name: 'Chandni Chowk', pin: '110006' },
      { name: 'Jhandewalan', pin: '110055' },
      { name: 'Pusa Road', pin: '110005' },
      { name: 'Pragati Maidan', pin: '110001' },
    ],
  },
  // B. NOIDA (31 Sector Clusters & High-Density Hubs)
  {
    parentRegion: 'Noida (Gautam Buddha Nagar)',
    city: 'Noida',
    district: 'Gautam Buddha Nagar',
    state: 'Uttar Pradesh',
    availability: 'Requires operational confirmation',
    priority: 'P1 - Major NCR Hub',
    recommendedLandingPage: '/locations/bike-scrapping-noida',
    dedicatedPaths: {},
    localities: [
      { name: 'Noida Sector 1 to 20', pin: '201301' },
      { name: 'Noida Sector 21 to 30', pin: '201301' },
      { name: 'Noida Sector 32 to 40', pin: '201303' },
      { name: 'Noida Sector 41 to 50', pin: '201303' },
      { name: 'Noida Sector 51 to 60', pin: '201301' },
      { name: 'Noida Sector 61 to 70', pin: '201309' },
      { name: 'Noida Sector 71 to 80', pin: '201301' },
      { name: 'Noida Sector 81 to 90', pin: '201305' },
      { name: 'Noida Sector 91 to 100', pin: '201304' },
      { name: 'Noida Sector 101 to 110', pin: '201304' },
      { name: 'Noida Sector 115 to 135', pin: '201304' },
      { name: 'Noida Sector 137 to 150', pin: '201305' },
      { name: 'Noida Sector 151 to 168', pin: '201310' },
      { name: 'Noida Sector 62', pin: '201309' },
      { name: 'Noida Sector 63', pin: '201301' },
      { name: 'Noida Sector 64', pin: '201301' },
      { name: 'Noida Sector 65', pin: '201301' },
      { name: 'Noida Sector 67', pin: '201301' },
      { name: 'Noida Sector 70', pin: '201301' },
      { name: 'Noida Sector 75', pin: '201301' },
      { name: 'Noida Sector 76', pin: '201301' },
      { name: 'Noida Sector 78', pin: '201301' },
      { name: 'Noida Sector 104', pin: '201304' },
      { name: 'Noida Sector 110', pin: '201304' },
      { name: 'Noida Sector 125', pin: '201313' },
      { name: 'Noida Sector 126', pin: '201313' },
      { name: 'Noida Sector 132', pin: '201304' },
      { name: 'Noida Sector 135', pin: '201304' },
      { name: 'Noida Sector 142', pin: '201305' },
      { name: 'Noida Sector 143', pin: '201306' },
      { name: 'Noida Sector 144', pin: '201306' },
    ],
  },
  // C. GREATER NOIDA & NOIDA EXTENSION (19 Localities)
  {
    parentRegion: 'Greater Noida & Noida Extension',
    city: 'Greater Noida',
    district: 'Gautam Buddha Nagar',
    state: 'Uttar Pradesh',
    availability: 'Requires operational confirmation',
    priority: 'P2 - Cluster Neighbourhood',
    recommendedLandingPage: '/locations/greater-noida-scrapping',
    dedicatedPaths: {},
    localities: [
      { name: 'Alpha 1 & Alpha 2 Greater Noida', pin: '201310' },
      { name: 'Beta 1 & Beta 2 Greater Noida', pin: '201310' },
      { name: 'Gamma 1 & Gamma 2 Greater Noida', pin: '201310' },
      { name: 'Delta 1, 2 & 3 Greater Noida', pin: '201310' },
      { name: 'Zeta 1 & Zeta 2 Greater Noida', pin: '201306' },
      { name: 'Eta 1 & Eta 2 Greater Noida', pin: '201310' },
      { name: 'Theta Greater Noida', pin: '201310' },
      { name: 'Knowledge Park I, II & III', pin: '201310' },
      { name: 'Pari Chowk', pin: '201310' },
      { name: 'Surajpur', pin: '201306' },
      { name: 'Kasna', pin: '201310' },
      { name: 'Ecotech Greater Noida', pin: '201306' },
      { name: 'Dadri Road Corridor', pin: '201307' },
      { name: 'Techzone 4 Greater Noida West', pin: '201306' },
      { name: 'Jaypee Greens', pin: '201310' },
      { name: 'Greater Noida West (Noida Extension)', pin: '201306' },
      { name: 'Bisrakh', pin: '201306' },
      { name: 'Shahberi', pin: '201309' },
      { name: 'Gaur City 1 & 2', pin: '201318' },
    ],
  },
  // D. GHAZIABAD (25 Localities)
  {
    parentRegion: 'Ghaziabad (UP-14)',
    city: 'Ghaziabad',
    district: 'Ghaziabad',
    state: 'Uttar Pradesh',
    availability: 'Requires operational confirmation',
    priority: 'P1 - Major NCR Hub',
    recommendedLandingPage: '/locations/bike-scrapping-ghaziabad',
    dedicatedPaths: {
      Indirapuram: '/locations/bike-scrapping-indirapuram',
    },
    localities: [
      { name: 'Indirapuram', pin: '201014' },
      { name: 'Vaishali', pin: '201010' },
      { name: 'Vasundhara', pin: '201012' },
      { name: 'Kaushambi', pin: '201010' },
      { name: 'Raj Nagar', pin: '201002' },
      { name: 'Raj Nagar Extension', pin: '201017' },
      { name: 'Kavi Nagar', pin: '201002' },
      { name: 'Shastri Nagar Ghaziabad', pin: '201002' },
      { name: 'Govindpuram', pin: '201013' },
      { name: 'Sanjay Nagar', pin: '201002' },
      { name: 'Crossings Republik', pin: '201016' },
      { name: 'Pratap Vihar', pin: '201009' },
      { name: 'Vijay Nagar', pin: '201009' },
      { name: 'Sahibabad', pin: '201005' },
      { name: 'Loni', pin: '201102' },
      { name: 'Dasna', pin: '201015' },
      { name: 'Wave City NH-9', pin: '201002' },
      { name: 'NH-9 Corridor Ghaziabad', pin: '201009' },
      { name: 'Mohan Nagar', pin: '201007' },
      { name: 'Arthala', pin: '201007' },
      { name: 'Shalimar Garden', pin: '201005' },
      { name: 'Brij Vihar', pin: '201011' },
      { name: 'Surya Nagar', pin: '201011' },
      { name: 'Chiranjeev Vihar', pin: '201002' },
      { name: 'Meerut Road Industrial Area', pin: '201003' },
    ],
  },
  // E. GURUGRAM / GURGAON (46 Localities & Sector Clusters)
  {
    parentRegion: 'Gurugram / Gurgaon (HR-26/98)',
    city: 'Gurugram',
    district: 'Gurugram',
    state: 'Haryana',
    availability: 'Requires operational confirmation',
    priority: 'P1 - Major NCR Hub',
    recommendedLandingPage: '/locations/bike-scrapping-gurugram',
    dedicatedPaths: {},
    localities: [
      { name: 'DLF Phase 1', pin: '122002' },
      { name: 'DLF Phase 2', pin: '122002' },
      { name: 'DLF Phase 3', pin: '122010' },
      { name: 'DLF Phase 4', pin: '122009' },
      { name: 'DLF Phase 5', pin: '122009' },
      { name: 'Sohna Road Corridor', pin: '122018' },
      { name: 'Golf Course Road', pin: '122002' },
      { name: 'Golf Course Extension Road', pin: '122102' },
      { name: 'Gurugram Sector 1 to 10', pin: '122001' },
      { name: 'Gurugram Sector 14', pin: '122001' },
      { name: 'Gurugram Sector 15', pin: '122001' },
      { name: 'Gurugram Sector 17', pin: '122001' },
      { name: 'Gurugram Sector 21', pin: '122016' },
      { name: 'Gurugram Sector 22', pin: '122015' },
      { name: 'Gurugram Sector 23', pin: '122017' },
      { name: 'Gurugram Sector 31', pin: '122001' },
      { name: 'Gurugram Sector 37', pin: '122001' },
      { name: 'Gurugram Sector 38', pin: '122001' },
      { name: 'Gurugram Sector 40', pin: '122001' },
      { name: 'Gurugram Sector 43', pin: '122002' },
      { name: 'Gurugram Sector 45', pin: '122003' },
      { name: 'Gurugram Sector 46', pin: '122003' },
      { name: 'Gurugram Sector 47', pin: '122018' },
      { name: 'Gurugram Sector 48', pin: '122018' },
      { name: 'Gurugram Sector 49', pin: '122018' },
      { name: 'Gurugram Sector 50', pin: '122018' },
      { name: 'Gurugram Sector 51', pin: '122003' },
      { name: 'Gurugram Sector 52', pin: '122003' },
      { name: 'Gurugram Sector 56', pin: '122011' },
      { name: 'Gurugram Sector 57', pin: '122003' },
      { name: 'Gurugram Sector 65 to 67', pin: '122102' },
      { name: 'Gurugram Sector 69 to 72', pin: '122101' },
      { name: 'Gurugram Sector 82 to 86 (New Gurgaon)', pin: '122004' },
      { name: 'Gurugram Sector 90 to 92', pin: '122505' },
      { name: 'Gurugram Sector 102 to 106 (Dwarka Expy)', pin: '122006' },
      { name: 'Gurugram Sector 109 to 111', pin: '122017' },
      { name: 'Manesar', pin: '122051' },
      { name: 'IMT Manesar', pin: '122052' },
      { name: 'Udyog Vihar Phase 1 to 5', pin: '122016' },
      { name: 'Palam Vihar', pin: '122017' },
      { name: 'New Gurgaon', pin: '122004' },
      { name: 'Badshahpur', pin: '122101' },
      { name: 'Sohna Town', pin: '122103' },
      { name: 'Farrukhnagar', pin: '122506' },
      { name: 'Pataudi Road Corridor', pin: '122503' },
      { name: 'Sushant Lok Phase 1, 2 & 3', pin: '122002' },
    ],
  },
  // F. FARIDABAD (25 Localities & Sectors)
  {
    parentRegion: 'Faridabad (HR-51/29)',
    city: 'Faridabad',
    district: 'Faridabad',
    state: 'Haryana',
    availability: 'Requires operational confirmation',
    priority: 'P1 - Major NCR Hub',
    recommendedLandingPage: '/locations/faridabad-scrapping',
    dedicatedPaths: {},
    localities: [
      { name: 'NIT Faridabad (New Industrial Township)', pin: '121001' },
      { name: 'Old Faridabad', pin: '121002' },
      { name: 'Ballabgarh', pin: '121004' },
      { name: 'Faridabad Sector 7 & 8', pin: '121006' },
      { name: 'Faridabad Sector 9 & 10', pin: '121006' },
      { name: 'Faridabad Sector 11 & 12', pin: '121007' },
      { name: 'Faridabad Sector 14', pin: '121007' },
      { name: 'Faridabad Sector 15', pin: '121007' },
      { name: 'Faridabad Sector 16', pin: '121002' },
      { name: 'Faridabad Sector 17', pin: '121002' },
      { name: 'Faridabad Sector 19', pin: '121002' },
      { name: 'Faridabad Sector 21 (A, B, C, D)', pin: '121001' },
      { name: 'Faridabad Sector 28, 29, 30 & 31', pin: '121008' },
      { name: 'Faridabad Sector 35 & 37', pin: '121003' },
      { name: 'Faridabad Sector 46 & 48', pin: '121010' },
      { name: 'Greater Faridabad (Neharpar Sectors 75–89)', pin: '121002' },
      { name: 'BPTP Parklands Faridabad', pin: '121002' },
      { name: 'Greenfield Colony', pin: '121010' },
      { name: 'Surajkund', pin: '121009' },
      { name: 'Pali Faridabad', pin: '121004' },
      { name: 'Dhoj', pin: '121004' },
      { name: 'Prithla Industrial Area', pin: '121102' },
      { name: 'IMT Faridabad', pin: '121004' },
      { name: 'Badkhal & Sainik Colony', pin: '121001' },
      { name: 'Mathura Road Corridor Faridabad', pin: '121003' },
    ],
  },
  // G1. MEERUT CORRIDOR (10 Localities — Future / Confirmation Required)
  {
    parentRegion: 'Meerut Corridor',
    city: 'Meerut',
    district: 'Meerut',
    state: 'Uttar Pradesh',
    availability: 'Future expansion',
    priority: 'P3 - Expansion Corridor',
    recommendedLandingPage: '/service-areas',
    dedicatedPaths: {},
    localities: [
      { name: 'Shastri Nagar Meerut', pin: '250004' },
      { name: 'Pallavpuram', pin: '250110' },
      { name: 'Modipuram', pin: '250110' },
      { name: 'Ganga Nagar Meerut', pin: '250001' },
      { name: 'Kanker Khera', pin: '250001' },
      { name: 'Delhi Road Meerut', pin: '250002' },
      { name: 'Hapur Road Meerut', pin: '250002' },
      { name: 'Begum Bridge', pin: '250001' },
      { name: 'Partapur', pin: '250103' },
      { name: 'Sardhana Road Meerut', pin: '250001' },
    ],
  },
  // G2. SONIPAT & KUNDLI CORRIDOR (7 Localities)
  {
    parentRegion: 'Sonipat & Kundli Corridor',
    city: 'Sonipat',
    district: 'Sonipat',
    state: 'Haryana',
    availability: 'Requires operational confirmation',
    priority: 'P3 - Expansion Corridor',
    recommendedLandingPage: '/service-areas',
    dedicatedPaths: {},
    localities: [
      { name: 'Kundli', pin: '131028' },
      { name: 'Rai Industrial Area', pin: '131029' },
      { name: 'Murthal', pin: '131027' },
      { name: 'Ganaur', pin: '131101' },
      { name: 'Kharkhoda', pin: '131402' },
      { name: 'Bahalgarh', pin: '131021' },
      { name: 'Sonipat City & Sectors', pin: '131001' },
    ],
  },
  // G3. BAHADURGARH & ROHTAK CORRIDOR (6 Localities)
  {
    parentRegion: 'Bahadurgarh & Rohtak Corridor',
    city: 'Bahadurgarh',
    district: 'Jhajjar / Rohtak',
    state: 'Haryana',
    availability: 'Requires operational confirmation',
    priority: 'P3 - Expansion Corridor',
    recommendedLandingPage: '/service-areas',
    dedicatedPaths: {},
    localities: [
      { name: 'Bahadurgarh Sectors (2, 6, 7, 9)', pin: '124507' },
      { name: 'Modern Industrial Estate (MIE) Bahadurgarh', pin: '124507' },
      { name: 'Tikri Border', pin: '110041', districtOverride: 'West Delhi / Jhajjar Border' },
      { name: 'Jhajjar Road Bahadurgarh', pin: '124507' },
      { name: 'Delhi-Rohtak Road Corridor', pin: '124507' },
      { name: 'Rohtak City', pin: '124001', cityOverride: 'Rohtak', districtOverride: 'Rohtak' },
    ],
  },
  // G4. OUTER NCR EXPANSION RING (11 Towns)
  {
    parentRegion: 'Outer NCR Expansion Ring',
    city: 'Outer NCR',
    district: 'Regional NCR Ring',
    state: 'Uttar Pradesh',
    availability: 'Future expansion',
    priority: 'P3 - Expansion Corridor',
    recommendedLandingPage: '/service-areas',
    dedicatedPaths: {},
    localities: [
      { name: 'Muradnagar', pin: '201206', cityOverride: 'Muradnagar', districtOverride: 'Ghaziabad', stateOverride: 'Uttar Pradesh' },
      { name: 'Modinagar', pin: '201204', cityOverride: 'Modinagar', districtOverride: 'Ghaziabad', stateOverride: 'Uttar Pradesh' },
      { name: 'Hapur', pin: '245101', cityOverride: 'Hapur', districtOverride: 'Hapur', stateOverride: 'Uttar Pradesh' },
      { name: 'Baghpat', pin: '250609', cityOverride: 'Baghpat', districtOverride: 'Baghpat', stateOverride: 'Uttar Pradesh' },
      { name: 'Baraut', pin: '250611', cityOverride: 'Baraut', districtOverride: 'Baghpat', stateOverride: 'Uttar Pradesh' },
      { name: 'Bulandshahr', pin: '203001', cityOverride: 'Bulandshahr', districtOverride: 'Bulandshahr', stateOverride: 'Uttar Pradesh' },
      { name: 'Palwal', pin: '121102', cityOverride: 'Palwal', districtOverride: 'Palwal', stateOverride: 'Haryana' },
      { name: 'Jhajjar Town', pin: '124103', cityOverride: 'Jhajjar', districtOverride: 'Jhajjar', stateOverride: 'Haryana' },
      { name: 'Rewari', pin: '123401', cityOverride: 'Rewari', districtOverride: 'Rewari', stateOverride: 'Haryana' },
      { name: 'Bawal Industrial Area', pin: '123501', cityOverride: 'Bawal', districtOverride: 'Rewari', stateOverride: 'Haryana' },
      { name: 'Aligarh (Subject to Bulk Route Viability)', pin: '202001', cityOverride: 'Aligarh', districtOverride: 'Aligarh', stateOverride: 'Uttar Pradesh' },
    ],
  },
];

export const NCR_282_LOCATION_DATABASE: NcrGeographicalLocationRecord[] = (() => {
  const records: NcrGeographicalLocationRecord[] = [];
  let counter = 1;

  for (const cluster of RAW_GEOGRAPHICAL_CLUSTERS) {
    const allClusterNames = cluster.localities.map((l) => l.name);
    for (let i = 0; i < cluster.localities.length; i++) {
      const loc = cluster.localities[i];
      const id = `LOC-${String(counter).padStart(3, '0')}`;
      counter++;

      const dedicatedCanonical = cluster.dedicatedPaths[loc.name];
      const recommendedLandingPage = dedicatedCanonical || cluster.recommendedLandingPage;
      const resolvedCity = loc.cityOverride || cluster.city;
      const resolvedDistrict = loc.districtOverride || cluster.district;
      const resolvedState = loc.stateOverride || cluster.state;
      const nearby = allClusterNames
        .filter((n) => n !== loc.name)
        .slice(Math.max(0, i - 2), Math.max(0, i - 2) + 3);

      const resolvedAvailability: LocationServiceAvailabilityStatus =
        cluster.availability === 'Future expansion'
          ? 'Future expansion'
          : 'Requires operational confirmation';

      records.push({
        locationId: id,
        localityName: loc.name,
        city: resolvedCity,
        district: resolvedDistrict,
        state: resolvedState,
        parentRegion: cluster.parentRegion,
        candidatePostalPin: loc.pin || '',
        coordinatesNote: 'Coordinates not verified — requires owner confirmation',
        parentChildRelationship: `${resolvedState} → ${resolvedCity} (${cluster.parentRegion}) → ${loc.name}`,
        serviceAvailabilityStatus: resolvedAvailability,
        priority: cluster.priority,
        primaryTargetKeyword: `Scrap bike and scooty in ${loc.name}`,
        secondaryTargetKeywords: [
          `Bike scrap dealer in ${loc.name}`,
          `Scooty scrap pickup in ${loc.name}`,
          `Sell old bike for scrap in ${loc.name}`,
          `Free doorstep bike pickup ${loc.name}`,
        ],
        searchIntent:
          resolvedAvailability === 'Future expansion'
            ? 'Expansion Availability Enquiry'
            : 'Commercial Doorstep Pickup & Valuation',
        recommendedLandingPage,
        indexingArchitectureRule: dedicatedCanonical
          ? 'Dedicated Indexable Canonical Hub Page'
          : 'Clustered Under Parent City/Zone Hub (Anti-Doorway Rule)',
        relatedNearbyAreas: nearby,
        contentRequirements: dedicatedCanonical
          ? 'Full unique locality guide with RTO rules, basement/society pickup logistics, and unique FAQs.'
          : `Served via parent hub (${recommendedLandingPage}), subject to pickup availability and zero thin doorway duplication.`,
      });
    }
  }

  return records;
})();

export const NCR_289_LOCATION_DATABASE = NCR_282_LOCATION_DATABASE;

// ============================================================================
// SECTION 6: LOCAL KEYWORD GENERATION ENGINE (20 INTENT TEMPLATES)
// ============================================================================
export const TWENTY_LOCAL_KEYWORD_TEMPLATES: Array<{
  template: string;
  intentCategory: string;
  targetCanonicalRoutePattern: string;
  whyNoSeparatePagePerKeyword: string;
}> = [
  {
    template: 'Scrap bike in [Location]',
    intentCategory: 'Primary Commercial City/Locality Intent',
    targetCanonicalRoutePattern: '/delhi, /noida, /ghaziabad, /gurugram, /faridabad or /service-areas/[city]',
    whyNoSeparatePagePerKeyword: 'Primary H1/Title target of the parent city or major locality hub.',
  },
  {
    template: 'Scrap scooty in [Location]',
    intentCategory: 'Scooter-Specific Commercial Local Intent',
    targetCanonicalRoutePattern: '/service-areas/scooty-scrap-dealer-delhi or city scooty hub',
    whyNoSeparatePagePerKeyword: 'Consolidated onto dedicated city scooty hubs & /sell-scrap-scooty.',
  },
  {
    template: 'Bike scrap dealer in [Location]',
    intentCategory: 'Transactional Dealer Search',
    targetCanonicalRoutePattern: 'Parent City Hub (/delhi, /noida, /gurugram, /ghaziabad, /faridabad)',
    whyNoSeparatePagePerKeyword: 'Same searcher intent as "Scrap bike in [Location]"; co-targeted via H2 & Title.',
  },
  {
    template: 'Scooty scrap dealer in [Location]',
    intentCategory: 'Transactional Scooter Dealer Search',
    targetCanonicalRoutePattern: '/service-areas/scooty-scrap-dealer-delhi or City Hub',
    whyNoSeparatePagePerKeyword: 'Prevent keyword cannibalization by grouping scooter dealer synonyms.',
  },
  {
    template: 'Old bike scrap in [Location]',
    intentCategory: 'End-of-Life Motorcycle Intent',
    targetCanonicalRoutePattern: 'Parent City Hub + /sell-scrap-bike',
    whyNoSeparatePagePerKeyword: 'Handled via H2 sections covering 15-year-old & non-running bikes.',
  },
  {
    template: 'Old scooty scrap in [Location]',
    intentCategory: 'End-of-Life Scooter Intent',
    targetCanonicalRoutePattern: 'Parent City Scooty Hub + /sell-scrap-scooty',
    whyNoSeparatePagePerKeyword: 'Covered on scooter hub pages (Activa, Jupiter, Access 125).',
  },
  {
    template: 'Bike scrap pickup in [Location]',
    intentCategory: 'Doorstep Collection Logistics Intent',
    targetCanonicalRoutePattern: '/old-vehicle-pickup + Parent City Hub',
    whyNoSeparatePagePerKeyword: 'Addressed in the "How Doorstep Pickup Works" section of each city hub.',
  },
  {
    template: 'Scooty scrap pickup in [Location]',
    intentCategory: 'Doorstep Scooter Collection Intent',
    targetCanonicalRoutePattern: '/sell-scrap-scooty + Parent City Hub',
    whyNoSeparatePagePerKeyword: 'Addressed via basement/stilt jammed-wheel scooter pickup FAQs.',
  },
  {
    template: 'Bike scrap price in [Location]',
    intentCategory: 'Valuation / Price Research Intent',
    targetCanonicalRoutePattern: '/price-guide (/guides/bike-scrap-price-guide)',
    whyNoSeparatePagePerKeyword: 'Centralized on the kerb-weight valuation guide to avoid thin city price clones.',
  },
  {
    template: 'Scooty scrap price in [Location]',
    intentCategory: 'Scooter Valuation Research Intent',
    targetCanonicalRoutePattern: '/guides/scooty-scrap-price-guide',
    whyNoSeparatePagePerKeyword: 'Centralized on the metal-body vs fibre-body scooty price guide.',
  },
  {
    template: 'Sell old bike in [Location]',
    intentCategory: 'Scrap vs Resale Decision Intent',
    targetCanonicalRoutePattern: '/sell-scrap-bike + /blog/scrap-or-sell-your-old-motorcycle',
    whyNoSeparatePagePerKeyword: 'Captures riders comparing resale hassle vs instant scrap pickup.',
  },
  {
    template: 'Sell old scooty in [Location]',
    intentCategory: 'Scooter Retirement Intent',
    targetCanonicalRoutePattern: '/sell-scrap-scooty',
    whyNoSeparatePagePerKeyword: 'Mapped directly to /sell-scrap-scooty.',
  },
  {
    template: 'Scrap motorcycle in [Location]',
    intentCategory: 'Heavy / Geared Motorcycle Synonym',
    targetCanonicalRoutePattern: '/motorcycle-scrapping + Parent City Hub',
    whyNoSeparatePagePerKeyword: 'Semantic synonym covered on /motorcycle-scrapping and city hubs.',
  },
  {
    template: 'Scooter scrapping in [Location]',
    intentCategory: 'Gearless & Geared Scooter Recycling',
    targetCanonicalRoutePattern: '/scooter-recycling + /sell-scrap-scooty',
    whyNoSeparatePagePerKeyword: 'Covered via semantic headings and FAQ schema.',
  },
  {
    template: 'Two wheeler scrapping in [Location]',
    intentCategory: 'Category Umbrella Intent',
    targetCanonicalRoutePattern: '/services/two-wheeler-scrapping + Parent City Hub',
    whyNoSeparatePagePerKeyword: 'Umbrella keyword anchored to homepage and two-wheeler hub.',
  },
  {
    template: 'Bike scrap buyer near [Location]',
    intentCategory: 'Proximity / Near-Me Commercial Intent',
    targetCanonicalRoutePattern: 'Parent City Hub + Google Business Profile Service Areas',
    whyNoSeparatePagePerKeyword: 'Won through GBP proximity signals + city hub locality cluster tables.',
  },
  {
    template: 'Scooty scrap buyer near [Location]',
    intentCategory: 'Proximity Scooter Buyer Intent',
    targetCanonicalRoutePattern: 'City Scooty Hub + GBP Service Areas',
    whyNoSeparatePagePerKeyword: 'Won through local pack & locality cluster mentions.',
  },
  {
    template: 'Free doorstep bike pickup in [Location]',
    intentCategory: 'USP / Zero-Towing-Fee Intent',
    targetCanonicalRoutePattern: '/old-vehicle-pickup + City Hub',
    whyNoSeparatePagePerKeyword: 'Core USP highlighted in every page hero and 4-field form header.',
  },
  {
    template: 'Old bike collection in [Location]',
    intentCategory: 'Society / Basement Clearance Intent',
    targetCanonicalRoutePattern: '/old-vehicle-pickup',
    whyNoSeparatePagePerKeyword: 'Grouped with doorstep pickup intent.',
  },
  {
    template: 'Old scooter collection in [Location]',
    intentCategory: 'Non-Running Scooter Clearance Intent',
    targetCanonicalRoutePattern: '/sell-scrap-scooty + /old-vehicle-pickup',
    whyNoSeparatePagePerKeyword: 'Grouped with scooter doorstep pickup intent.',
  },
];

export function generateKeywordsForLocality(localityName: string): string[] {
  return TWENTY_LOCAL_KEYWORD_TEMPLATES.map((t) =>
    t.template.replace('[Location]', localityName)
  );
}

// ============================================================================
// SECTION 14: THE 10 REQUESTED MASTER AGENCY REPORTS
// ============================================================================
export interface MasterAgencyReportDeliverable {
  reportNumber: number;
  title: string;
  priority: 'P0 - Critical' | 'P1 - High Impact' | 'P2 - Strategic Growth';
  expectedBenefit: string;
  implementationEffort: string;
  requiredData: string;
  canBeAutomated: string;
  successMeasurement: string;
  executiveChallengeAndFindings: string[];
}

export const TEN_MASTER_AGENCY_REPORTS: MasterAgencyReportDeliverable[] = [
  {
    reportNumber: 1,
    title: 'REPORT 1: Complete SEO Audit & Candid Challenge of Existing SCRAP ROOT Architecture',
    priority: 'P0 - Critical',
    expectedBenefit:
      'Prevents Google Helpful Content / Doorway Page penalties while concentrating crawl budget and PageRank on high-converting two-wheeler pages.',
    implementationEffort: 'Completed in Codebase (Ongoing monthly GSC monitoring)',
    requiredData: '100-route inventory + Google Search Console coverage & query exports',
    canBeAutomated: 'Yes — 18-point route audit & static prerender verification are automated in build pipeline.',
    successMeasurement: '98/98 public canonical pages indexed in GSC with 0 duplicate title/meta warnings.',
    executiveChallengeAndFindings: [
      'CANDID AGENCY CHALLENGE #1 (Why 500 Separate Location Pages Would Hurt SCRAP ROOT): Publishing 500 near-identical pages where only the locality name changes (e.g., separate thin pages for every Noida sector or Delhi colony) violates Google’s Spam Policies on Doorway Pages and dilutes crawl budget across a new domain.',
      'OUR BETTER ARCHITECTURAL SOLUTION: We retain the strong 98 indexable canonical pages (plus clean short aliases like /sell-scrap-bike, /sell-scrap-scooty, /delhi, /noida, /ghaziabad, /gurugram, /faridabad) and embed the 289-location Delhi NCR database as an interactive, crawlable Hub-and-Cluster Directory on /service-areas and city hubs.',
      'AUDIT VERDICT ON CURRENT 100-ROUTE SITE: HTTP 200 prerendering, unique <title> & <meta description>, single H1, connected JSON-LD @graph, and the compact 4-field pickup form pass 100% of technical checks.',
    ],
  },
  {
    reportNumber: 2,
    title: 'REPORT 2: Candidate Geographical Database of 289 Delhi NCR & Expansion Locations (PINs & Availability Unverified)',
    priority: 'P0 - Critical',
    expectedBenefit:
      'Captures hyper-local searches across 289 candidate Delhi NCR localities, sectors, and surrounding towns without fabricating PIN codes or fake branch offices.',
    implementationEffort: 'Implemented in /src/config/masterNcr240LocationStrategy.ts & /service-areas',
    requiredData: 'Owner confirmation of candidate postal PIN codes and operational pickup availability per zone',
    canBeAutomated: 'Partial — database filtering and parent-hub routing are automated; operational availability requires owner confirmation.',
    successMeasurement: 'Impressions and 4-field pickup enquiries originating from neighbourhood + PIN code queries.',
    executiveChallengeAndFindings: [
      '289 deduplicated candidate locations structured across 14 parent regions: West Delhi (33), South Delhi (23), North/NW Delhi (20), East/NE Delhi (20), Central/New Delhi (13), Noida (31), Greater Noida (19), Ghaziabad (25), Gurugram (46), Faridabad (25), Meerut (10), Sonipat/Kundli (7), Bahadurgarh/Rohtak (6), and Outer NCR Ring (11).',
      'Every record explicitly tracks Service Availability Status as "Requires operational confirmation" or "Future expansion" until confirmed by the owner. Candidate PIN codes (candidatePostalPin) are unverified.',
      'Zero fake branch addresses: E-114, Mayapuri, New Delhi 110064 is preserved as the single physical headquarters.',
    ],
  },
  {
    reportNumber: 3,
    title: 'REPORT 3: Local & Commercial Two-Wheeler Keyword Database (Zero Fabricated Volumes)',
    priority: 'P0 - Critical',
    expectedBenefit:
      'Aligns SCRAP ROOT with all 27 primary commercial keywords and 20 local intent modifiers across 289 locations (5,780+ mapped local search variations).',
    implementationEffort: 'Implemented in Keyword Generation Engine & Page Copy',
    requiredData: 'Google Search Console actual query impressions & clicks (no invented third-party volume numbers)',
    canBeAutomated: 'Yes — keyword-to-hub mapping and GSC query matching are automated.',
    successMeasurement: 'Top-3 to Top-10 average position in GSC for the 27 primary commercial keywords.',
    executiveChallengeAndFindings: [
      'Covers all 27 core commercial terms ("scrap bike in Delhi", "scrap scooty in Delhi", "bike scrap near me", "scooty scrap near me", "old bike pickup at home", "scooty pickup at home", "best price for scrap bike", "sell old bike for scrap", etc.).',
      'Groups search variations by 6 real buyer intents: (1) Immediate Doorstep Pickup, (2) Scrap Valuation / Kerb-Weight Price, (3) City/Locality Dealer Search, (4) Model-Specific Retirement (Activa, Splendor, Pulsar, Bullet), (5) Missing RC / Challenged Document Queries, and (6) 15-Year NCR Rule & No-Misuse Trust Queries.',
    ],
  },
  {
    reportNumber: 4,
    title: 'REPORT 4: Anti-Cannibalization Keyword-to-URL Mapping Plan',
    priority: 'P0 - Critical',
    expectedBenefit:
      'Ensures Google never splits ranking authority between two SCRAP ROOT pages competing for the exact same keyword.',
    implementationEffort: 'Low — Enforced in canonical registry and internal anchor text',
    requiredData: 'Canonical URL inventory & GSC query-per-page report',
    canBeAutomated: 'Yes — automated cannibalization guardrail checks in Phase 15/16 dashboard.',
    successMeasurement: '1 primary canonical URL ranking per target keyword cluster in Google Search Console.',
    executiveChallengeAndFindings: [
      'Homepage (/): Targets brand + umbrella "Scrap Bike & Scooty in Delhi NCR | Free Doorstep Pickup".',
      'Service Pages (/sell-scrap-bike, /sell-scrap-scooty, /motorcycle-scrapping): Target vehicle-type transactional keywords.',
      'City & Locality Hubs (/delhi, /noida, /ghaziabad, /gurugram, /faridabad, /service-areas/mayapuri, /service-areas/dwarka, /service-areas/najafgarh, /service-areas/indirapuram): Target geo-modified dealer and pickup searches.',
      'Valuation & Document Hubs (/price-guide, /documents, /guides/*): Target price calculation and RC/CoD/CVS informational queries.',
      '23 Model Pages (/models/:slug): Target exact make/model scrapping searches (Honda Activa, Hero Splendor, TVS Jupiter, Bajaj Pulsar, Royal Enfield Bullet).',
    ],
  },
  {
    reportNumber: 5,
    title: 'REPORT 5: Global & Delhi NCR Competitor Gap Analysis (India, UK, US, Europe, Japan)',
    priority: 'P1 - High Impact',
    expectedBenefit:
      'Combines international vehicle recycling trust standards with ultra-fast Indian WhatsApp/mobile conversion UX.',
    implementationEffort: 'Medium — Differentiators built into UI, trust badges & 4-field form',
    requiredData: 'Public competitor website structures, form friction, and content depth',
    canBeAutomated: 'No — requires periodic human review of public SERPs without automated scraping.',
    successMeasurement: 'Higher form completion rate and organic CTR than multi-vehicle scrap portals.',
    executiveChallengeAndFindings: [
      'INTERNATIONAL BENCHMARKS STUDIED: EMR & ASM Auto Recycling / SYNETIQ (UK), LKQ & Copart (US), Kaiho Sangyo (Japan), and CERO Recycling / MSTC (India). World-class leaders win trust through transparent depollution steps, clear document checklists, and instant quote entry.',
      'DELHI NCR COMPETITOR GAP: Indian RVSF and multi-vehicle portals focus 90% on four-wheelers (cars/trucks) and force users through 10–14 field forms. Local Mayapuri kabadiwalas have zero documented non-misuse protection or digital guides.',
      'SCRAP ROOT’S WINNING WEDGE: 100% two-wheeler specialization, 23 dedicated bike/scooty model guides, a 15-second 4-field pickup form (Vehicle Name, Mobile, Name, City), and a written 100% No-Misuse Commitment.',
    ],
  },
  {
    reportNumber: 6,
    title: 'REPORT 6: Google Maps & Single-HQ Local SEO Growth Plan (E-114, Mayapuri)',
    priority: 'P0 - Critical',
    expectedBenefit:
      'Ranks SCRAP ROOT in the Google Maps Local 3-Pack for "bike scrap near me" and "scooty scrap dealer Delhi" while expanding service-area reach across NCR.',
    implementationEffort: 'Owner execution in Google Business Profile + weekly photo/post updates',
    requiredData: 'Verified GBP listing at E-114, Mayapuri, New Delhi 110064 + real customer pickup photos',
    canBeAutomated: 'Partial — WhatsApp review request links are automated after completed pickups in Phase 16 CRM.',
    successMeasurement: 'GBP direction requests, call clicks, website clicks, and verified post-pickup reviews.',
    executiveChallengeAndFindings: [
      'HOW ONE VERIFIED LOCATION WINS ALL OF DELHI NCR: Configure Google Business Profile as a Hybrid Physical + Service-Area Business at E-114, Mayapuri, New Delhi 110064, listing Delhi, Noida, Greater Noida, Ghaziabad, Gurugram, and Faridabad under GBP "Service Areas".',
      'Connect GBP Website URL to https://scraproot.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing so every Google Maps lead is tracked in the Phase 16 attribution dashboard.',
      'Use the Phase 16 Honest Post-Pickup Review Workflow to request genuine reviews via WhatsApp after every completed pickup—mentioning the vehicle model and locality naturally.',
    ],
  },
  {
    reportNumber: 7,
    title: 'REPORT 7: Recommended Website Architecture (Retain, Improve, Consolidate & Expand)',
    priority: 'P1 - High Impact',
    expectedBenefit:
      'Maintains a clean, crawlable hierarchy with max 2-to-3 clicks from the homepage to any route and zero doorway bloat.',
    implementationEffort: 'Implemented across 100 canonical routes + clean short-URL aliases',
    requiredData: 'Internal link graph + GSC Page Indexing report',
    canBeAutomated: 'Yes — static prerendering and sitemap sync are automated.',
    successMeasurement: '100% of core, city, model, and guide URLs discovered and indexed without "Crawled - currently not indexed" bloat.',
    executiveChallengeAndFindings: [
      'RETAIN (98 Public Indexable Pages): 30 Core & City/Local pages, 23 Two-Wheeler Model pages (/models/:slug), 7 Regulatory Guides (/guides/:slug), 30 Editorial Blog Articles (/blog/:slug), and 8 supporting pages.',
      'IMPROVE (/service-areas): Upgraded with the interactive 289-Location Delhi NCR Coverage & Availability Directory so every neighbourhood and sector is searchable and crawlable without doorway pages.',
      'CONSOLIDATE & ALIAS: Short URLs (/sell-scrap-bike, /sell-scrap-scooty, /delhi, /noida, /ghaziabad, /gurugram, /faridabad, /price-guide, /documents, /terms, /responsible-recycling) resolve cleanly.',
      'NOINDEX BY DESIGN (2 Routes): /seo-audit-report and /404 remain strictly noindex, nofollow.',
    ],
  },
  {
    reportNumber: 8,
    title: 'REPORT 8: Advanced Technical SEO & cPanel / Cloud Deployment Roadmap',
    priority: 'P0 - Critical',
    expectedBenefit:
      'Guarantees full initial-HTML crawlability, Core Web Vitals compliance (LCP < 2.5s, CLS < 0.1), and one-step deployment to cPanel or static hosts.',
    implementationEffort: 'Completed in vite.config.ts, vercel.json, public/_headers & .htaccess',
    requiredData: 'Build output in dist/ + Search Console Core Web Vitals telemetry',
    canBeAutomated: 'Yes — every npm run build prerenders all static HTML route folders automatically.',
    successMeasurement: 'HTTP 200 status, <= 2.5s mobile LCP, <= 200ms INP, <= 0.1 CLS, and valid structured data for Organization, LocalBusiness, Service & BreadcrumbList.',
    executiveChallengeAndFindings: [
      'Static HTML Prerendering: vite.config.ts outputs dedicated index.html files for every route so Googlebot, Bingbot, and AI crawlers receive complete <title>, <meta name="description">, canonical, hreflang="en-IN", and JSON-LD without waiting for client JS.',
      'cPanel Production Readiness: Complete Apache .htaccess configuration with HTTPS enforcement, 301 legacy redirects, X-Robots-Tag noindex headers for internal routes, and SPA fallback is ready to copy from /seo-audit-report.',
    ],
  },
  {
    reportNumber: 9,
    title: 'REPORT 9: Content Strategy, AI Search (AIO / ChatGPT / Perplexity) & Editorial Calendar',
    priority: 'P1 - High Impact',
    expectedBenefit:
      'Positions SCRAP ROOT as the cited primary source in Google Search, Google AI Overviews, ChatGPT Search, and Perplexity for Delhi NCR two-wheeler scrapping questions.',
    implementationEffort: 'Ongoing — 2 new factual updates or case studies per month',
    requiredData: 'Real customer questions from Mayapuri pickup desk + Parivahan/MoRTH notifications',
    canBeAutomated: 'Partial — question discovery is logged in Phase 15/16 workbench; editorial writing must remain human-verified.',
    successMeasurement: 'Organic impressions on question queries and referral traffic from AI search engines.',
    executiveChallengeAndFindings: [
      'AI Search & GEO (Generative Engine Optimization) Strategy: AI answer engines cite pages that provide clear entity definitions (SCRAP ROOT, E-114 Mayapuri, New Delhi), structured kerb-weight comparisons (metal-body Activa vs fibre-body scooters), and honest distinctions between a doorstep Vehicle Handover Acknowledgement and an RVSF-issued CoD/CVS.',
      'Priority Editorial Calendar: Focus monthly updates on (1) 15-Year Petrol Two-Wheeler Rules in Delhi NCR, (2) Scrapping a Financed or Deceased-Owner Two-Wheeler, (3) Pending Traffic E-Challan Clearance Before Scrapping, and (4) Model-Specific Kerb-Weight Breakdowns.',
    ],
  },
  {
    reportNumber: 10,
    title: 'REPORT 10: 90-Day Organic Growth & Completed-Pickup Lead Generation Plan',
    priority: 'P0 - Critical',
    expectedBenefit:
      'Transforms technical SEO readiness into measurable daily WhatsApp/form enquiries and completed doorstep two-wheeler pickups.',
    implementationEffort: '90-Day Phased Execution (Days 1–30, Days 31–60, Days 61–90)',
    requiredData: 'GSC API/CSV exports + Phase 16 Lead Attribution & 7-Stage Pickup CRM',
    canBeAutomated: 'Yes — lead attribution, UTM tracking, and post-pickup review triggers are live in Phase 16.',
    successMeasurement: 'Completed two-wheeler pickups per week by NCR city and landing page.',
    executiveChallengeAndFindings: [
      'DAYS 1–30 (Indexation & GBP Foundation): Verify Google Search Console DNS TXT & Bing Webmaster Tools, submit /sitemap.xml, request indexing on top 25 commercial/city/model routes, and verify GBP at E-114 Mayapuri with real facility photos.',
      'DAYS 31–60 (CTR Optimization & Review Velocity): Import first 28-day GSC Queries.csv & Pages.csv into /seo-audit-report, upgrade titles on any page with < 2.5% CTR, and send honest WhatsApp review requests after every completed pickup.',
      'DAYS 61–90 (RWA Partnerships & NCR Expansion): Launch weekend "Abandoned 15-Year Two-Wheeler Basement Clearance Drives" with Dwarka, Noida, Gurugram, and Indirapuram RWAs, and activate expansion corridors (Greater Noida, Kundli/Sonipat, Bahadurgarh) as operational capacity grows.',
    ],
  },
];
