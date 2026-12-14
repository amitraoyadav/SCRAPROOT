export interface VerifiedCustomerReview {
  id: string;
  customerName: string;
  vehicleType: string;
  locality: string;
  feedback: string;
  photoUrl?: string;
  verifiedDate: string;
}

export interface FaqItem {
  id: string;
  category:
    | 'Valuation & Payment'
    | 'Pickup & Areas'
    | 'RC & Documents'
    | 'No-Misuse & Recycling'
    | 'Certificates';
  question: string;
  answer: string;
}

export interface BusinessConfig {
  businessName: 'SCRAP ROOT';
  tagline: string;
  primaryMarket: string;
  officeAddress: string;
  phoneDisplay: string;
  phoneDial: string;
  whatsappDisplay: string;
  whatsappNumber: string; // Digits with country code for wa.me link (e.g. 91XXXXXXXXXX)
  emailDisplay: string;
  emailAddress: string;
  workingHours: string;
  googleMapsLink: string;
  googleMapsEmbedUrl: string;
  googleReviewsUrl: string; // Empty until owner adds verified Google Business Profile URL
  rvsfPartnerName: string; // Optional authorised RVSF partner name once confirmed
  leadEndpointUrl?: string; // Optional configurable webhook/endpoint for saving enquiry leads
  socialLinks: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  mediaAssets: {
    heroImage: string;
    twoWheelerImage: string;
    scooterMotorcyclePromoImage: string;
    noMisuseImage: string;
    sampleCertificateImage: string;
    scrappingVideoType: 'youtube' | 'mp4';
    scrappingVideoUrl: string;
  };
}

function readPublicViteEnv(key: string): string {
  try {
    const env =
      typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: Record<string, string> }).env
        ? (import.meta as unknown as { env: Record<string, string> }).env
        : {};
    const val = env[key];
    return typeof val === 'string' ? val.trim() : '';
  } catch {
    return '';
  }
}

export const DEFAULT_BUSINESS_CONFIG: BusinessConfig = {
  businessName: 'SCRAP ROOT',
  tagline: 'The Best Way to Retire Your Vehicle.',
  primaryMarket: 'Delhi NCR, India',
  officeAddress: 'E-114, Mayapuri, New Delhi, India',
  // Verified SCRAP ROOT business contact numbers
  phoneDisplay: '+91 85069 25495',
  phoneDial: '+918506925495',
  whatsappDisplay: '+91 85069 25495',
  whatsappNumber: '918506925495',
  emailDisplay: '',
  emailAddress: 'contact@scraproot.com',
  workingHours: '',
  googleMapsLink:
    'https://www.google.com/maps/search/?api=1&query=E-114,+Mayapuri,+New+Delhi,+Delhi,+India',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=E-114,+Mayapuri,+New+Delhi,+Delhi,+India&output=embed',
  googleReviewsUrl:
    readPublicViteEnv('VITE_GOOGLE_REVIEWS_URL') || readPublicViteEnv('VITE_GBP_URL') || '',
  rvsfPartnerName: '', // Optional authorised RVSF partner name once confirmed
  leadEndpointUrl:
    readPublicViteEnv('VITE_GOOGLE_SHEETS_WEBHOOK_URL') ||
    readPublicViteEnv('VITE_LEAD_ENDPOINT_URL') ||
    '',
  socialLinks: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
  mediaAssets: {
    heroImage: '/src/assets/images/hero_scrap_root_pickup_1796671668421.jpg',
    twoWheelerImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    scooterMotorcyclePromoImage:
      '/src/assets/images/scooter_motorcycle_recycling_1796712366196.jpg',
    noMisuseImage: '/src/assets/images/no_misuse_dismantling_1796671675375.jpg',
    sampleCertificateImage: '/src/assets/images/sample_scrapping_certificate_1796671674203.jpg',
    scrappingVideoType: 'mp4',
    scrappingVideoUrl: '', // Ready for owner's actual MP4 or YouTube scrapping footage URL
  },
};

export const SERVICE_CITIES = [
  {
    name: 'Delhi',
    type: 'Primary Hub & Main Office',
    coverageNote:
      'Direct doorstep bike and scooty pickup across West, South, North, East & Central Delhi.',
    keyAreas: [
      'Mayapuri (Main Office: E-114)',
      'Dwarka',
      'Najafgarh',
      'Uttam Nagar',
      'Janakpuri',
      'Rohini',
      'Saket',
      'Lajpat Nagar',
    ],
  },
  {
    name: 'Noida',
    type: 'NCR Service Zone',
    coverageNote:
      'Doorstep two-wheeler pickup across Noida residential sectors and Noida Expressway societies.',
    keyAreas: ['Sector 15–62', 'Sector 63–137', 'Noida Expressway', 'Sector 18 & 50'],
  },
  {
    name: 'Greater Noida',
    type: 'NCR Service Zone',
    coverageNote:
      'Scheduled bike and scooty collection across Greater Noida West (Noida Extension), Pari Chowk, and surrounding sectors.',
    keyAreas: [
      'Greater Noida West',
      'Pari Chowk',
      'Knowledge Park',
      'Alpha, Beta, Gamma & Delta Sectors',
    ],
  },
  {
    name: 'Gurugram',
    type: 'NCR Service Zone',
    coverageNote:
      'Scheduled doorstep two-wheeler recovery across DLF phases, Golf Course Road, Sohna Road & Palam Vihar.',
    keyAreas: [
      'DLF Phase 1–5',
      'Sohna Road',
      'MG Road',
      'Palam Vihar',
      'New Gurugram Sectors',
    ],
  },
  {
    name: 'Ghaziabad',
    type: 'NCR Service Zone',
    coverageNote:
      'Organised bike and scooty pickup scheduling across Indirapuram, Vaishali, Vasundhara, and Raj Nagar.',
    keyAreas: ['Indirapuram', 'Vaishali', 'Vasundhara', 'Kaushambi', 'Raj Nagar Extension'],
  },
  {
    name: 'Faridabad',
    type: 'NCR Service Zone',
    coverageNote:
      'Doorstep two-wheeler collection across NIT, Neharpar, Ballabhgarh, and surrounding sectors.',
    keyAreas: ['NIT Faridabad', 'Sector 14–21', 'Greater Faridabad (Neharpar)', 'Ballabhgarh'],
  },
];

export const ALL_SERVICE_AREAS = [
  'Delhi',
  'Dwarka',
  'Najafgarh',
  'Janakpuri',
  'Uttam Nagar',
  'Rohini',
  'Mayapuri',
  'Noida',
  'Greater Noida',
  'Gurgaon (Gurugram)',
  'Ghaziabad',
  'Faridabad',
];

export const SERVICE_AREA_CARDS = [
  {
    area: 'Delhi (Bike Scrap Dealer)',
    region: 'NCT of Delhi',
    pageId: 'delhi-scrapping',
    status: 'Primary Hub Coverage',
    summary:
      'Trusted bike scrap dealer in Delhi with free doorstep pickup across West, South, North, East & Central Delhi residential colonies.',
  },
  {
    area: 'Delhi (Scooty Scrap Dealer)',
    region: 'NCT of Delhi · Scooty & Activa',
    pageId: 'scooty-scrap-dealer-delhi',
    status: 'Dedicated Scooty Desk',
    summary:
      'Specialist scooty and gearless scooter scrap dealer in Delhi for old Honda Activa, Dio, TVS Jupiter & Scooty Pep+.',
  },
  {
    area: 'Mayapuri',
    region: 'West Delhi · Main Office (E-114)',
    pageId: 'mayapuri-scrapping',
    status: 'Headquarters Zone',
    summary:
      'Direct bike and scooty scrapping from our headquarters at E-114, Mayapuri, New Delhi with transparent valuation.',
  },
  {
    area: 'Dwarka',
    region: 'South-West Delhi (Sectors 1–29)',
    pageId: 'dwarka-scrapping',
    status: 'Regular Pickup Route',
    summary:
      'Dedicated bike and scooty scrap dealer serving Dwarka Sectors 1–29, CGHS apartments, Palam & Dabri.',
  },
  {
    area: 'Najafgarh',
    region: 'South-West Delhi',
    pageId: 'najafgarh-scrapping',
    status: 'Scheduled Route',
    summary:
      'Bike, scooty, and motorcycle scrap dealer serving Najafgarh, Dichaon Kalan, Chhawla, and adjoining colonies.',
  },
  {
    area: 'Noida',
    region: 'Gautam Buddha Nagar, UP',
    pageId: 'noida-scrapping',
    status: 'NCR Service Zone',
    summary:
      'Scheduled doorstep bike and scooty scrapping across Noida Sectors 1 to 168 and Noida Expressway societies.',
  },
  {
    area: 'Greater Noida',
    region: 'Gautam Buddha Nagar, UP',
    pageId: 'greater-noida-scrapping',
    status: 'NCR Service Zone',
    summary:
      'Coordinated two-wheeler collection across Greater Noida West (Noida Extension), Pari Chowk, and Knowledge Park.',
  },
  {
    area: 'Gurugram',
    region: 'Haryana NCR',
    pageId: 'gurugram-scrapping',
    status: 'NCR Service Zone',
    summary:
      'Society and stilt-parking bike & scooty scrapping across DLF Phases 1–5, Sohna Road, Palam Vihar, and New Gurugram.',
  },
  {
    area: 'Ghaziabad',
    region: 'UP NCR',
    pageId: 'ghaziabad-scrapping',
    status: 'NCR Service Zone',
    summary:
      'Doorstep bike and scooty scrapping across Indirapuram, Vaishali, Vasundhara, Kaushambi, and Raj Nagar.',
  },
  {
    area: 'Faridabad',
    region: 'Haryana NCR',
    pageId: 'faridabad-scrapping',
    status: 'NCR Service Zone',
    summary:
      'Scheduled two-wheeler pickup across NIT Faridabad, Sectors 14–21, Neharpar, and Ballabhgarh.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-valuation',
    category: 'Valuation & Payment',
    question: '1. How does two-wheeler valuation work at SCRAP ROOT?',
    answer:
      'We do not quote arbitrary or misleading flat rates. When you submit a bike or scooty estimate request, our team evaluates your two-wheeler based on its make, model, manufacturing year (if known), physical condition, completeness of core components, document status, and pickup locality. We share a transparent offer before scheduling pickup, and there is no obligation to proceed until you are satisfied.',
  },
  {
    id: 'faq-pickup-process',
    category: 'Pickup & Areas',
    question: '2. What happens during doorstep pickup?',
    answer:
      'Once you approve the valuation offer and confirm a slot, our pickup team arrives at your location. We inspect the bike or scooty to verify the chassis and engine details against the owner’s records, complete the agreed payment at pickup, and provide a written handover acknowledgement before loading the two-wheeler.',
  },
  {
    id: 'faq-free-pickup',
    category: 'Pickup & Areas',
    question: '3. Is doorstep pickup free across Delhi NCR?',
    answer:
      'Yes, doorstep pickup is free within our confirmed service areas across Delhi (including Mayapuri, Dwarka, Najafgarh, Janakpuri, Uttam Nagar, Rohini), Noida, Greater Noida, Gurgaon (Gurugram), Ghaziabad, and Faridabad. Because route availability depends on your exact locality and access, we confirm pickup availability when reviewing your enquiry.',
  },
  {
    id: 'faq-payment',
    category: 'Valuation & Payment',
    question: '4. How and when does the payment process work?',
    answer:
      'On-the-spot payment (UPI, cash, or instant bank transfer) is made at the time of pickup after on-site verification and final mutual agreement on the valuation—before your bike or scooty leaves your premises. We never deduct hidden pickup charges within confirmed service areas.',
  },
  {
    id: 'faq-rc-available',
    category: 'RC & Documents',
    question: '5. What documents are required when the original RC is available?',
    answer:
      'Normally, the original Registration Certificate (RC) and a self-attested government identity proof of the registered owner are reviewed at the time of handover. Do not upload sensitive identity documents like Aadhaar at the initial online estimate stage—our team will explain exact verification steps once you decide to proceed.',
  },
  {
    id: 'faq-no-rc',
    category: 'RC & Documents',
    question: '6. Can I submit an enquiry if the original RC is lost or not available?',
    answer:
      'Yes, you can select "RC not available" in our estimate form. However, SCRAP ROOT never accepts any two-wheeler without proper ownership verification. For bikes or scooties without a physical RC, acceptance depends on verifiable digital registration records (such as Parivahan/mParivahan) and applicable legal/police loss-report requirements, which must be confirmed with our team.',
  },
  {
    id: 'faq-loan-hypothecation',
    category: 'RC & Documents',
    question: '7. What if my bike or scooty has a loan or active hypothecation on the RC?',
    answer:
      'A two-wheeler with an active bank or financier loan cannot be scrapped until the loan is cleared. If your loan is already paid off but hypothecation is still mentioned on the RC, please inform our team during the enquiry so we can confirm the required bank NOC (No Objection Certificate) or closure documentation needed for processing.',
  },
  {
    id: 'faq-certificates',
    category: 'Certificates',
    question: '8. How does certificate documentation (Handover Record, CoD, and CVS) work?',
    answer:
      'There are three distinct documents in the vehicle scrapping lifecycle: (1) Vehicle Handover Acknowledgement, issued directly by SCRAP ROOT at pickup to confirm transfer of custody and our No-Misuse Commitment; (2) Certificate of Deposit (CoD); and (3) Certificate of Vehicle Scrapping (CVS). Where statutory CoD and CVS documents apply, scrapping certificate support is coordinated through an authorised Registered Vehicle Scrapping Facility (RVSF) channel, not fabricated by SCRAP ROOT. Eligibility and timelines depend on your two-wheeler’s registration status and require confirmation during booking.',
  },
  {
    id: 'faq-no-misuse',
    category: 'No-Misuse & Recycling',
    question: '9. What does SCRAP ROOT’s 100% No-Misuse Commitment mean?',
    answer:
      'Our core promise is clear: "We do not resell or misuse vehicle parts. Even tyres are not sold." When you retire your bike, scooty, or motorcycle with SCRAP ROOT, we do not allow unauthorised reuse of engines, chassis frames, body components, or tyres as second-hand road parts. Your two-wheeler’s road journey permanently ends at handover.',
  },
  {
    id: 'faq-processing-recycling',
    category: 'No-Misuse & Recycling',
    question: '10. How are retired bikes and scooters processed and recycled?',
    answer:
      'After doorstep handover and identity logging, two-wheelers move through a structured processing chain: safe depollution (removal of fuel, oils, and battery), systematic dismantling of components, permanent structural decommissioning, and routing of separated metals and materials into the recycling chain. Customers can also ask our team for process updates or request video proof.',
  },
  {
    id: 'faq-non-running-two-wheeler',
    category: 'Pickup & Areas',
    question: '11. Do you pick up non-running bikes, old scooties, or stationary motorcycles?',
    answer:
      'Yes. SCRAP ROOT specialises exclusively in two-wheeler scrapping (bikes, scooties, scooters, and motorcycles). Whether your two-wheeler has a dead battery, jammed wheels, flat tyres, or has been parked stationary for years, our recovery team handles loading safely.',
  },
  {
    id: 'faq-regulatory-confirmation',
    category: 'Certificates',
    question:
      '12. Do all scrapped two-wheelers automatically qualify for new-vehicle tax or registration concessions?',
    answer:
      'Government incentives and road-tax concessions linked to a Certificate of Deposit (CoD) depend on state-specific transport policies, two-wheeler category, and active RTO rules at the time of registration. Because regulatory notifications can change, any specific tax benefit or concession must be verified and confirmed with the relevant transport authority and authorised RVSF prior to handover.',
  },
];

export function buildWhatsAppLink(phone: string, message: string): string {
  const cleanDigits = phone.replace(/[^\d]/g, '') || '918506925495';
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildTelLink(phone: string): string {
  const cleanDial = phone.replace(/[^\d+]/g, '') || '+918506925495';
  return `tel:${cleanDial}`;
}
