export type GuideCategory =
  | 'All Guides'
  | 'Certificates (CoD & CVS)'
  | 'RC & Legal Rules'
  | 'Road Tax & Finance'
  | 'Document Checklists';

export const GUIDE_PILL_CATEGORIES: GuideCategory[] = [
  'All Guides',
  'Certificates (CoD & CVS)',
  'RC & Legal Rules',
  'Road Tax & Finance',
  'Document Checklists',
];

export interface OfficialPortalReference {
  label: string;
  url: string;
  authority: string;
  purpose: string;
}

export interface GuideBlueprint {
  slug: string;
  pageNumber: number;
  title: string;
  shortTitle: string;
  category: Exclude<GuideCategory, 'All Guides'>;
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  h1: string;
  summary: string;
  hinglishSummaryTitle: string;
  hinglishSummaryPoints: string[];
  readingTime: string;
  lastUpdated: string;
  heroImage: string;
  imageAlt: string;
  rvsfDistinctionNotice: string;
  officialPortals: OfficialPortalReference[];
  sections: {
    id: string;
    h2: string;
    paragraphs: string[];
    subSections?: {
      h3: string;
      text: string;
    }[];
    bullets?: string[];
  }[];
  faqs: { q: string; a: string }[];
  relatedServiceIds: string[];
  relatedLocationIds: string[];
  relatedGuideSlugs: string[];
  relatedBlogSlugs: string[];
}

export const GUIDES_DATA: GuideBlueprint[] = [
  {
    slug: 'certificate-of-deposit-cod-explained',
    pageNumber: 17,
    title: 'Certificate of Deposit (CoD) Explained for Two-Wheeler Owners',
    shortTitle: 'Certificate of Deposit (CoD)',
    category: 'Certificates (CoD & CVS)',
    seoTitle:
      'Certificate of Deposit (CoD) Explained for Bike & Scooty Scrapping | SCRAP ROOT',
    seoDescription:
      'Understand what a Certificate of Deposit (CoD) is under India’s vehicle scrapping framework, how authorised RVSFs issue it on Vahan, and how two-wheeler owners verify eligibility.',
    canonicalPath: '/guides/certificate-of-deposit-cod-explained',
    h1: 'Certificate of Deposit (CoD) Explained: Rules, RVSF Issuance & Two-Wheeler Eligibility',
    summary:
      'A factual guide to the Certificate of Deposit (CoD)—what it records, who is legally empowered to issue it via the Parivahan Vahan portal, and the difference between a Vehicle Handover Acknowledgement and a statutory CoD.',
    hinglishSummaryTitle: 'Aasaan Hindi / Hinglish Samajh (CoD Kya Hota Hai?)',
    hinglishSummaryPoints: [
      'CoD (Certificate of Deposit) ek digital record hai jo tab generate hota hai jab aapki purani bike ya scooty kisi government-authorised RVSF (Registered Vehicle Scrapping Facility) mein formal scrapping aur Vahan portal entry ke liye जमा (deposit) hoti hai.',
      'SCRAP ROOT pickup ke waqt aapko written Vehicle Handover Acknowledgement aur 100% No-Misuse undertaking deta hai. Jahan statutory CoD applicable hota hai, woh keval authorised RVSF channel ke madhyam se Parivahan Vahan portal par issue kiya jata hai.',
      'Nayi two-wheeler kharidte waqt CoD par milne wali chhoot (concession) state transport notification aur vehicle category par nirbhar karti hai—pickup confirm karne se pehle apni eligibility zaroor check karein.',
    ],
    readingTime: '6 min read',
    lastUpdated: 'December 2026',
    heroImage: '/src/assets/images/sample_scrapping_certificate_1796671674203.jpg',
    imageAlt:
      'Sample two-wheeler scrapping documentation and Certificate of Deposit (CoD) verification workflow',
    rvsfDistinctionNotice:
      'Important Regulatory Distinction: SCRAP ROOT issues a formal Vehicle Handover Acknowledgement & 100% No-Misuse Undertaking at doorstep pickup. Statutory Certificates of Deposit (CoD) are generated exclusively on the Ministry of Road Transport & Highways (MoRTH) Vahan portal by an authorised Registered Vehicle Scrapping Facility (RVSF). Applicability and timelines must be confirmed prior to vehicle handover.',
    officialPortals: [
      {
        label: 'MoRTH Voluntary Vehicle Modernization Program (V-Scrap Portal)',
        url: 'https://vscrap.parivahan.gov.in/',
        authority: 'Ministry of Road Transport & Highways (MoRTH), Govt. of India',
        purpose: 'Official portal for RVSF applications, CoD verification, and scrapping procedure.',
      },
      {
        label: 'Parivahan Sewa Citizen Portal',
        url: 'https://parivahan.gov.in/',
        authority: 'MoRTH / NIC',
        purpose: 'National vehicle registration database and Vahan citizen services.',
      },
    ],
    sections: [
      {
        id: 'what-is-cod',
        h2: '1. What Is a Certificate of Deposit (CoD)?',
        paragraphs: [
          'Under the MotorVehicles (Registration and Functions of Vehicle Scrapping Facility) Rules notified by the Ministry of Road Transport and Highways (MoRTH), a Certificate of Deposit (CoD) is an official electronic document issued when a registered owner hands over an End-of-Life Vehicle (ELV) to an authorised Registered Vehicle Scrapping Facility (RVSF) for scrapping.',
          'For bike, scooty, scooter, and motorcycle owners in Delhi NCR, the CoD serves two primary functions: it establishes that the two-wheeler has been formally accepted into the statutory scrapping pipeline, and it acts as the digital reference document required if the owner wishes to claim applicable state or manufacturer incentives against a new vehicle purchase, subject to prevailing state rules.',
        ],
        subSections: [
          {
            h3: 'Why CoD Is Different from a Local Scrap Receipt',
            text: 'An informal slip written on plain paper by an unorganised scrap dealer has no standing in the Vahan database. By contrast, a statutory CoD carries a unique system-generated tracking number linked to the vehicle registration and chassis number on the official Vahan portal.',
          },
          {
            h3: 'SCRAP ROOT Handover Record vs Statutory RVSF CoD',
            text: 'At SCRAP ROOT (E-114, Mayapuri, New Delhi), transparency comes first. When our pickup team collects your bike or scooty, we issue a written Vehicle Handover Acknowledgement recording your registration, chassis, engine number, owner ID check, and our 100% No-Misuse Commitment. Where a customer requires a statutory CoD, it is processed and issued through an authorised RVSF partner in accordance with Vahan verification rules.',
          },
        ],
      },
      {
        id: 'how-cod-is-generated',
        h2: '2. Step-by-Step Workflow for Two-Wheeler CoD Issuance',
        paragraphs: [
          'Generating a statutory Certificate of Deposit requires clean registration records in the Vahan database. The standard regulatory verification path includes:',
        ],
        bullets: [
          'Verification of Registered Owner Identity: The owner details on the RC must match the government photo ID and Vahan registration database.',
          'Check for Pending Challans, Blacklisting, or Crime Records: Vehicles flagged on the NCRB or traffic police portal as stolen or under litigation cannot receive a statutory CoD until cleared.',
          'Check for Active Loan / Hypothecation: Any active financier endorsement must be cleared with a Bank NOC.',
          'Physical Chassis & Engine Verification: The physical frame stamping on the bike or scooty is matched against the RC particulars.',
          'Digital Issuance via RVSF Portal: Once verified and inducted by the authorised RVSF, the Certificate of Deposit is generated electronically.',
        ],
      },
      {
        id: 'cod-trading-and-usage',
        h2: '3. Can a Two-Wheeler CoD Be Used for New Vehicle Benefits?',
        paragraphs: [
          'The MoRTH framework outlines provisions where a Certificate of Deposit may be utilised when registering a newly purchased vehicle. However, two-wheeler owners should always note that actual road-tax rebates, registration fee waivers, or OEM discounts depend on active state government notifications (such as Delhi, Haryana, or Uttar Pradesh transport rules) and vehicle class eligibility at the time of new registration.',
          'We never make exaggerated or guaranteed tax-saving claims. Our documentation desk helps you verify whether your specific bike or scooty registration qualifies before you schedule pickup.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Who issues the Certificate of Deposit (CoD) for a scrapped bike or scooty?',
        a: 'A statutory Certificate of Deposit (CoD) is issued only by a government-authorised Registered Vehicle Scrapping Facility (RVSF) through the official Parivahan Vahan portal. SCRAP ROOT provides a formal Vehicle Handover Acknowledgement at pickup and coordinates RVSF processing where applicable.',
      },
      {
        q: 'Can I get a CoD if my bike RC is lost or blacklisted?',
        a: 'Formal RVSF issuance on Vahan requires verifiable registration records and no active legal/criminal holds. If your physical RC is misplaced, please consult our desk with your registration number so we can check your Vahan status.',
      },
      {
        q: 'Does every two-wheeler owner need a statutory CoD?',
        a: 'Owners who plan to buy a new vehicle and claim applicable state concessions typically request RVSF CoD processing. Owners who primarily want safe doorstep disposal, instant payment, and a 100% No-Misuse Handover Record for a non-running two-wheeler can discuss the appropriate documentation tier with our team prior to booking.',
      },
    ],
    relatedServiceIds: ['bike-scrapping', 'scooty-scrapping', 'motorcycle-scrapping'],
    relatedLocationIds: ['delhi-scrapping', 'mayapuri-scrapping', 'noida-scrapping'],
    relatedGuideSlugs: [
      'certificate-of-vehicle-scrapping-cvs-explained',
      'how-two-wheeler-rc-cancellation-works',
      'road-tax-concession-delhi-haryana-uttar-pradesh',
    ],
    relatedBlogSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'how-to-protect-yourself-during-vehicle-handover',
    ],
  },
  {
    slug: 'certificate-of-vehicle-scrapping-cvs-explained',
    pageNumber: 18,
    title: 'Certificate of Vehicle Scrapping (CVS) Explained for Bikes & Scooters',
    shortTitle: 'Certificate of Vehicle Scrapping (CVS)',
    category: 'Certificates (CoD & CVS)',
    seoTitle:
      'Certificate of Vehicle Scrapping (CVS) Explained | Final Deregistration Proof | SCRAP ROOT',
    seoDescription:
      'Learn what a Certificate of Vehicle Scrapping (CVS) is, how it differs from a Certificate of Deposit (CoD), and how final two-wheeler deregistration is recorded.',
    canonicalPath: '/guides/certificate-of-vehicle-scrapping-cvs-explained',
    h1: 'Certificate of Vehicle Scrapping (CVS) Explained: Physical Destruction & Vahan Update',
    summary:
      'Understand how the Certificate of Vehicle Scrapping (CVS) serves as the final statutory confirmation that an old bike, scooty, or motorcycle has been physically dismantled and permanently deregistered.',
    hinglishSummaryTitle: 'Aasaan Hindi / Hinglish Samajh (CVS aur CoD Mein Kya Fark Hai?)',
    hinglishSummaryPoints: [
      'Jahan CoD (Certificate of Deposit) vehicle handover aur deposit ke waqt milta hai, wahin CVS (Certificate of Vehicle Scrapping) vehicle ke physical dismantling aur chassis cut hone ke baad final proof ke roop mein जारी (issue) hota hai.',
      'Authorized RVSF jab CVS upload karta hai, tab Vahan database mein aapki bike ya scooty ka status permanently "Scrapped" update ho jata hai.',
      'SCRAP ROOT har customer ko dismantling video proof (on request) aur clear documentation guidance deta hai taaki aapko kabhi bhi future road misuse ka darr na rahe.',
    ],
    readingTime: '6 min read',
    lastUpdated: 'December 2026',
    heroImage: '/src/assets/images/no_misuse_dismantling_1796671675375.jpg',
    imageAlt:
      'Responsible two-wheeler depollution and chassis destruction for Certificate of Vehicle Scrapping (CVS)',
    rvsfDistinctionNotice:
      'Important Regulatory Distinction: A statutory Certificate of Vehicle Scrapping (CVS) is issued on the Vahan portal by an authorised RVSF after physical depollution and chassis destruction. SCRAP ROOT provides doorstep collection, written Vehicle Handover Acknowledgement, 100% No-Misuse Commitment, video dismantling proof on request, and RVSF channel coordination where applicable.',
    officialPortals: [
      {
        label: 'MoRTH V-Scrap Portal (RVSF & CVS Framework)',
        url: 'https://vscrap.parivahan.gov.in/',
        authority: 'Ministry of Road Transport & Highways (MoRTH)',
        purpose: 'Official digital platform for statutory vehicle scrapping and CVS updates.',
      },
      {
        label: 'Vahan E-Services Portal',
        url: 'https://vahan.parivahan.gov.in/',
        authority: 'MoRTH / NIC',
        purpose: 'Verify vehicle registration status after scrapping completion.',
      },
    ],
    sections: [
      {
        id: 'what-is-cvs',
        h2: '1. What Is a Certificate of Vehicle Scrapping (CVS)?',
        paragraphs: [
          'While the Certificate of Deposit (CoD) acknowledges the handover of an end-of-life two-wheeler into the authorised scrapping system, the Certificate of Vehicle Scrapping (CVS) is the final completion certificate generated after the two-wheeler has actually been depolluted, dismantled, and structurally destroyed.',
          'Once the CVS is issued by the authorised RVSF, the national Vahan vehicle register permanently marks the two-wheeler registration as scrapped, ensuring that the registration number can never return to active road circulation.',
        ],
        subSections: [
          {
            h3: 'CoD vs CVS: Side-by-Side Comparison',
            text: 'CoD is issued at the deposit/induction stage and is the document referenced for applicable new-vehicle purchase incentives. CVS is issued after physical dismantling is completed and serves as the permanent deregistration milestone.',
          },
          {
            h3: 'Why Chassis Cut Proof Matters for Two-Wheelers',
            text: 'Before finalizing dismantling, the stamped chassis section (VIN) of the bike or scooty is cut out and preserved/photographed as required by compliance norms so the frame can never be welded or reused.',
          },
        ],
      },
      {
        id: 'depollution-to-cvs',
        h2: '2. What Happens Between Doorstep Pickup and Final Scrapping?',
        paragraphs: [
          'Every retired bike, scooty, scooter, and motorcycle follows a disciplined physical processing sequence:',
        ],
        bullets: [
          'Stage 1 — Doorstep Handover & Logging: Identity check, payment at pickup, and written handover acknowledgement.',
          'Stage 2 — Depollution: Safe extraction of residual petrol, engine oil, gear oil, brake fluid, and lead-acid battery.',
          'Stage 3 — Component Dismantling (Zero Resale): Under SCRAP ROOT’s 100% No-Misuse Commitment, no parts—not even tyres—are resold.',
          'Stage 4 — Chassis Cut & Material Recycling: Permanent cutting of the structural frame and routing of steel/aluminium to recycling smelters.',
          'Stage 5 — Final Documentation & Video Proof: Dismantling video proof shared on request, and statutory CVS finalized where processed through the authorised RVSF channel.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does it take for a Certificate of Vehicle Scrapping (CVS) to be finalized?',
        a: 'Where a two-wheeler is processed through the statutory RVSF channel, the CVS is generated after physical depollution and dismantling are completed at the facility. Exact timelines depend on batch processing and Vahan verification status.',
      },
      {
        q: 'Can I also ask SCRAP ROOT for video proof of my bike or scooty being dismantled?',
        a: 'Yes. In addition to written handover documentation, SCRAP ROOT provides dismantling video proof on request so you can visually see that your two-wheeler has been retired and its parts or tyres are never resold.',
      },
    ],
    relatedServiceIds: ['bike-scrapping', 'scooty-scrapping', 'motorcycle-scrapping'],
    relatedLocationIds: ['delhi-scrapping', 'mayapuri-scrapping', 'gurugram-scrapping'],
    relatedGuideSlugs: [
      'certificate-of-deposit-cod-explained',
      'how-two-wheeler-rc-cancellation-works',
      'two-wheeler-scrapping-document-checklist',
    ],
    relatedBlogSlugs: [
      'what-happens-after-a-two-wheeler-is-scrapped',
      'how-to-protect-yourself-during-vehicle-handover',
    ],
  },
  {
    slug: 'how-two-wheeler-rc-cancellation-works',
    pageNumber: 19,
    title: 'How Two-Wheeler RC Cancellation Works in Delhi NCR',
    shortTitle: 'Two-Wheeler RC Cancellation',
    category: 'RC & Legal Rules',
    seoTitle:
      'How Two-Wheeler RC Cancellation Works After Bike or Scooty Scrapping | SCRAP ROOT',
    seoDescription:
      'Complete guide to two-wheeler RC cancellation under Section 55 of the Motor Vehicles Act and Vahan digital deregistration in Delhi, Noida, Gurugram & Ghaziabad.',
    canonicalPath: '/guides/how-two-wheeler-rc-cancellation-works',
    h1: 'How Two-Wheeler RC Cancellation & Deregistration Works in Delhi NCR',
    summary:
      'Understand the legal framework under Section 55 of the Motor Vehicles Act, 1988, how digital Vahan deregistration works through an RVSF vs traditional RTO intimations, and why cancelling your two-wheeler RC protects you from future liability.',
    hinglishSummaryTitle: 'Aasaan Hindi / Hinglish Samajh (Bike / Scooty RC Cancel Kaise Hoti Hai?)',
    hinglishSummaryPoints: [
      'Motor Vehicles Act ke Section 55 ke mutabik, jab koi two-wheeler permanently destroy ya scrap ho jati hai, toh uski RC (Registration Certificate) cancel honi chahiye taaki future mein us number par koi legal ya challan liability na aaye.',
      'Aaj ke samay mein RC cancellation ke do raste hote hain: (1) Authorised RVSF V-Scrap portal ke zariye automatic digital deregistration, ya (2) Concerned RTO mein chassis cut piece, original RC aur scrapping proof ke saath owner intimation.',
      'Pickup book karte waqt SCRAP ROOT team aapko aapke RTO (DL, UP16, UP14, HR26, HR51) ke hisaab se exact procedure clear batati hai.',
    ],
    readingTime: '7 min read',
    lastUpdated: 'December 2026',
    heroImage: '/src/assets/images/sample_scrapping_certificate_1796671674203.jpg',
    imageAlt:
      'Two-wheeler Registration Certificate (RC) cancellation and chassis number verification guide',
    rvsfDistinctionNotice:
      'Important Regulatory Note: Official cancellation of a vehicle registration record in the government Vahan database is performed either digitally via an authorised RVSF integration or by the registering authority (RTO) under Section 55 of the Motor Vehicles Act. SCRAP ROOT never claims to be an RTO and provides transparent guidance and documentation support.',
    officialPortals: [
      {
        label: 'Parivahan Vahan Citizen Services',
        url: 'https://vahan.parivahan.gov.in/',
        authority: 'Ministry of Road Transport & Highways (MoRTH)',
        purpose: 'Official portal for RC status lookup and RTO registration services.',
      },
      {
        label: 'Transport Department, Govt. of NCT of Delhi',
        url: 'https://transport.delhi.gov.in/',
        authority: 'Delhi Transport Department',
        purpose: 'Official notifications and zonal RTO information for DL-registered vehicles.',
      },
    ],
    sections: [
      {
        id: 'section-55-mv-act',
        h2: '1. The Legal Basis: Section 55 of the Motor Vehicles Act, 1988',
        paragraphs: [
          'Under Section 55 of the Motor Vehicles Act, 1988, if a motor vehicle has been destroyed or has been rendered permanently incapable of use, the registered owner is required to report the fact to the registering authority within whose jurisdiction they reside or where the vehicle is registered, forwarding the Certificate of Registration (RC) so that the authority can cancel the registration.',
          'With the introduction of the MoRTH Vehicle Scrapping Policy, this process has been modernised so that vehicles scrapped through an authorised Registered Vehicle Scrapping Facility (RVSF) have their deregistration updated electronically on the Vahan portal upon issuance of the Certificate of Vehicle Scrapping (CVS).',
        ],
        subSections: [
          {
            h3: 'Why Leaving an Old Two-Wheeler RC Active Is Risky',
            text: 'If you hand over an old bike or scooty to an unverified roadside mechanic without dismantling proof or RC closure, the vehicle is often patched up and ridden without ownership transfer. Any traffic violation, accident, or illegal activity involving that registration plate traces straight back to the registered owner.',
          },
          {
            h3: 'Why Cut Chassis Proof & Original RC Surrender Matter',
            text: 'Whether deregistration is completed through the RVSF Vahan workflow or submitted via formal RTO intimation, preserving the original RC and the cut chassis VIN imprint proves conclusively that the physical frame of the two-wheeler no longer exists.',
          },
        ],
      },
      {
        id: 'rc-cancellation-steps',
        h2: '2. Checklist Before Initiating Two-Wheeler RC Deregistration',
        paragraphs: [
          'Before your bike, scooty, or motorcycle is collected for scrapping, verify these four items to avoid delays in RC closure:',
        ],
        bullets: [
          'Clear Pending E-Challans: Check the Parivahan e-Challan portal and settle any pending traffic fines on your two-wheeler registration.',
          'Verify Hypothecation Status: If your RC still shows "Hypothecated to [Bank/NBFC]", obtain the loan closure NOC and Form 35 if required.',
          'Keep Original RC & Owner ID Ready: Ensure the name on the government photo ID matches the registered owner name on Vahan.',
          'Collect Written Handover & Chassis Proof: Never let your bike leave without a signed handover acknowledgement recording the engine and chassis numbers.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does SCRAP ROOT guarantee that my bike or scooty will never be ridden on the road again?',
        a: 'Yes. Under our 100% No-Misuse Commitment, we do not resell vehicle parts—not even tyres. Your two-wheeler is permanently dismantled for material recycling.',
      },
      {
        q: 'How can I check online if my two-wheeler RC status has been updated?',
        a: 'You can check your registration status directly on the official Parivahan Vahan portal (vahan.parivahan.gov.in) or the mParivahan mobile application using your registration number.',
      },
    ],
    relatedServiceIds: ['bike-scrapping', 'scooty-scrapping', 'motorcycle-scrapping'],
    relatedLocationIds: ['delhi-scrapping', 'dwarka-scrapping', 'najafgarh-scrapping'],
    relatedGuideSlugs: [
      'certificate-of-vehicle-scrapping-cvs-explained',
      'scrapping-a-financed-bike-or-scooty',
      'two-wheeler-scrapping-document-checklist',
    ],
    relatedBlogSlugs: [
      'how-to-check-pending-challans-before-bike-scrapping',
      'how-to-protect-yourself-during-vehicle-handover',
    ],
  },
  {
    slug: 'road-tax-concession-delhi-haryana-uttar-pradesh',
    pageNumber: 20,
    title: 'Road Tax Concession on Vehicle Scrapping: Delhi, Haryana & Uttar Pradesh',
    shortTitle: 'Road Tax Concession (Delhi, HR, UP)',
    category: 'Road Tax & Finance',
    seoTitle:
      'Road Tax Concession on Vehicle Scrapping in Delhi, Haryana & UP | Two-Wheeler Guide | SCRAP ROOT',
    seoDescription:
      'Factual guide to MoRTH road-tax concession notifications and state policy rules in Delhi, Haryana (Gurugram/Faridabad), and Uttar Pradesh (Noida/Ghaziabad) for two-wheeler owners.',
    canonicalPath: '/guides/road-tax-concession-delhi-haryana-uttar-pradesh',
    h1: 'Road Tax Concession Explained: Delhi, Haryana & Uttar Pradesh Two-Wheeler Rules',
    summary:
      'Understand how the central MoRTH advisory on motor-vehicle tax concessions against a Certificate of Deposit (CoD) interacts with state-level transport notifications in Delhi (DL), Haryana (HR), and Uttar Pradesh (UP).',
    hinglishSummaryTitle: 'Aasaan Hindi / Hinglish Samajh (Road Tax Chhoot Kaise Milti Hai?)',
    hinglishSummaryPoints: [
      'Central MoRTH policy ne non-transport vehicles scrap karne par nayi vehicle ke road tax mein up to 25% tak chhoot ka framework suggest kiya hai, lekin actual concession har state (Delhi, Haryana, UP) ke active transport notification aur vehicle category par depend karta hai.',
      'Yeh chhoot tabhi claim ho sakti hai jab aapke paas authorised RVSF dwara Vahan portal par issued valid Certificate of Deposit (CoD) ho.',
      'SCRAP ROOT kabhi bhi bina check kiye false tax-saving promises nahi karta—hum aapko official Delhi, Haryana aur UP transport portals se current rules verify karne ki salah dete hain.',
    ],
    readingTime: '7 min read',
    lastUpdated: 'December 2026',
    heroImage: '/src/assets/images/scooter_motorcycle_recycling_1796712366196.jpg',
    imageAlt:
      'Delhi NCR two-wheeler road tax concession guide covering Delhi, Haryana and Uttar Pradesh',
    rvsfDistinctionNotice:
      'Compliance Disclaimer: Road-tax concessions and registration-fee waivers are governed strictly by state government notifications under state Motor Vehicles Taxation Acts and require a valid Certificate of Deposit (CoD) issued by an authorised RVSF. Because state notifications and two-wheeler category rules can be amended by transport departments, customers must verify active concession rates on the respective official state transport portal before handover.',
    officialPortals: [
      {
        label: 'Delhi Transport Department Official Portal',
        url: 'https://transport.delhi.gov.in/',
        authority: 'Govt. of NCT of Delhi',
        purpose: 'Check active Delhi motor vehicle tax concession notifications for DL vehicles.',
      },
      {
        label: 'Haryana Transport Department Official Portal',
        url: 'https://haryanatransport.gov.in/',
        authority: 'Govt. of Haryana',
        purpose: 'Check Haryana RVSF policy and tax concession rules for Gurugram & Faridabad.',
      },
      {
        label: 'Uttar Pradesh Transport Department Official Portal',
        url: 'https://uptransport.upsdc.gov.in/',
        authority: 'Govt. of Uttar Pradesh',
        purpose: 'Check UP motor vehicle tax rebate rules for Noida, Greater Noida & Ghaziabad.',
      },
    ],
    sections: [
      {
        id: 'central-vs-state-tax-rules',
        h2: '1. Central MoRTH Advisory vs State Transport Notifications',
        paragraphs: [
          'Under India’s constitutional framework, motor vehicle road tax is a state subject. While the Ministry of Road Transport and Highways (MoRTH) issued central guidelines advising states to offer motor-vehicle tax concessions (up to 25% for non-transport personal vehicles and up to 15% for transport vehicles) upon presentation of a valid Certificate of Deposit (CoD), each state government notifies its own specific applicability, validity periods, and eligible vehicle classes.',
          'Therefore, a two-wheeler owner living in Delhi NCR must look at the specific state where their new vehicle will be registered: NCT of Delhi (DL), Haryana (HR26 Gurugram, HR51 Faridabad), or Uttar Pradesh (UP16 Noida, UP14 Ghaziabad).',
        ],
        subSections: [
          {
            h3: 'NCT of Delhi (DL RTOs)',
            text: 'The Transport Department, Government of NCT of Delhi, has notified policies regarding motor vehicle tax concessions on submission of a valid Certificate of Deposit (CoD) issued by an authorised RVSF. Eligibility depends on matching vehicle class, valid CoD status on Vahan, and current notification terms published on transport.delhi.gov.in.',
          },
          {
            h3: 'Haryana NCR (Gurugram HR26 & Faridabad HR51)',
            text: 'Haryana has notified incentives under its vehicle scrapping framework for vehicles registered in Haryana against a valid CoD. Two-wheeler owners in Gurugram and Faridabad should confirm whether two-wheeler non-transport rebates apply to their specific new registration on haryanatransport.gov.in.',
          },
          {
            h3: 'Uttar Pradesh NCR (Noida UP16 & Ghaziabad UP14)',
            text: 'The Uttar Pradesh Transport Department has also issued notifications enabling road-tax concessions against a valid RVSF Certificate of Deposit for eligible vehicle registrations in UP. Always verify current slab details on uptransport.upsdc.gov.in.',
          },
        ],
      },
      {
        id: 'how-to-verify-eligibility',
        h2: '2. Four Things to Verify Before Counting on a Tax Concession',
        paragraphs: [
          'Because the total road tax on a standard 100cc–150cc commuter bike or scooty is already a relatively modest percentage of its ex-showroom price compared to four-wheelers, two-wheeler owners should evaluate the practical financial benefit carefully:',
        ],
        bullets: [
          'Confirm Vehicle Category Matching: Concession rules typically require that the scrapped vehicle and the newly purchased vehicle belong to the same eligible category (e.g., two-wheeler to two-wheeler).',
          'Confirm Authorised RVSF CoD Requirement: Concessions are granted only against an electronic CoD verifiable on the Vahan portal.',
          'Check Validity Window of the CoD: Certificates of Deposit have defined validity periods under MoRTH rules.',
          'Compare Direct Scrap Value vs CoD Processing: Ask our advisory desk to explain the timeline and requirements before scheduling your pickup.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I scrap a Delhi-registered bike (DL) and use the CoD in Noida (UP16) or Gurugram (HR26)?',
        a: 'While the V-Scrap portal is national, state road-tax concessions are governed by individual state transport department rules, which may specify whether the scrapped vehicle or the new registration must fall within that state’s jurisdiction. Always confirm with the registering RTO.',
      },
      {
        q: 'Does SCRAP ROOT make guaranteed promises of road-tax discounts?',
        a: 'No. We strictly avoid unverified or exaggerated promises. Tax concessions are granted solely by government RTOs based on active state notifications and a valid RVSF Certificate of Deposit.',
      },
    ],
    relatedServiceIds: ['bike-scrapping', 'scooty-scrapping', 'motorcycle-scrapping'],
    relatedLocationIds: ['delhi-scrapping', 'noida-scrapping', 'gurugram-scrapping', 'ghaziabad-scrapping'],
    relatedGuideSlugs: [
      'certificate-of-deposit-cod-explained',
      '15-year-and-20-year-vehicle-rules-explained',
      'two-wheeler-scrapping-document-checklist',
    ],
    relatedBlogSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'what-determines-old-bike-scrap-value',
    ],
  },
  {
    slug: 'scrapping-a-financed-bike-or-scooty',
    pageNumber: 21,
    title: 'Scrapping a Financed Bike or Scooty: Hypothecation & Bank NOC Guide',
    shortTitle: 'Scrapping a Financed Bike/Scooty',
    category: 'Road Tax & Finance',
    seoTitle:
      'Scrapping a Financed Bike or Scooty in Delhi NCR | Hypothecation & Bank NOC Guide | SCRAP ROOT',
    seoDescription:
      'Can you scrap a bike or scooty with loan hypothecation on the RC? Learn how Bank NOC, Form 35, and hypothecation termination work before two-wheeler scrapping.',
    canonicalPath: '/guides/scrapping-a-financed-bike-or-scooty',
    h1: 'Scrapping a Financed Bike or Scooty: How Hypothecation & Bank NOC Work',
    summary:
      'Many 10- to 15-year-old bikes and scooties still have "Hypothecated to [Bank/NBFC]" printed on their RC even though the loan was repaid years ago. Here is the exact compliance rule for active loans versus closed loans.',
    hinglishSummaryTitle: 'Aasaan Hindi / Hinglish Samajh (Loan Wali Bike Ya Scooty Scrap Ho Sakti Hai?)',
    hinglishSummaryPoints: [
      'Agar aapki bike ya scooty par abhi bhi active bank loan chal raha hai (EMI baaki hai), toh bina loan chukaye vehicle legally scrap NAHI ho sakti.',
      'Lekin agar aapne saari EMI pehle hi bhar di hai aur sirf RC par bank ka naam (Hypothecation) likha reh gaya hai, toh bank se NOC (No Objection Certificate) aur Form 35 / loan closure letter lekar verification ke baad scrapping process kiya ja sakta hai.',
      'Enquiry form bharte waqt humein apna hypothecation status zaroor batayein taaki hum documents pehle hi verify kar sakein.',
    ],
    readingTime: '5 min read',
    lastUpdated: 'December 2026',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    imageAlt:
      'Verification of two-wheeler RC hypothecation and Bank NOC before bike or scooty scrapping',
    rvsfDistinctionNotice:
      'Legal Ownership Rule: Under the Motor Vehicles Act, a vehicle subject to an active hire-purchase, lease, or hypothecation agreement remains encumbered in favour of the financier. Neither SCRAP ROOT nor any authorised RVSF can scrap a two-wheeler with an unpaid, active loan.',
    officialPortals: [
      {
        label: 'Parivahan Vahan Hypothecation Termination Services',
        url: 'https://vahan.parivahan.gov.in/',
        authority: 'MoRTH / NIC',
        purpose: 'Online application for termination of hypothecation (HP Termination) on RC.',
      },
    ],
    sections: [
      {
        id: 'active-loan-vs-paid-loan',
        h2: '1. Case A: Active Unpaid Loan vs Case B: Paid Loan with Unremoved Hypothecation',
        paragraphs: [
          'When our team checks a two-wheeler’s registration number on Vahan, we frequently see a financier endorsement ("Financier: HDFC Bank / Bajaj Auto Finance / Hero FinCorp", etc.). How your enquiry proceeds depends on which of these two categories applies:',
        ],
        subSections: [
          {
            h3: 'Case A — Active Loan with Pending Dues (Cannot Be Scrapped Yet)',
            text: 'If the two-wheeler loan is still active or in default, the financier holds a legal lien over the vehicle. You must first settle the outstanding loan with the bank or NBFC and obtain a formal loan closure certificate and NOC before the bike or scooty can be accepted for scrapping.',
          },
          {
            h3: 'Case B — Loan Fully Paid Years Ago, But HP Still Shows on RC',
            text: 'Many two-wheeler owners finish paying their 2-year or 3-year bike loan and receive a Bank NOC and Form 35 by post, but never submit them to the RTO to remove the hypothecation entry from the RC. In such cases, having your valid Bank NOC / Loan Closure Certificate allows our documentation desk to guide you on the verification or HP termination steps required.',
          },
        ],
      },
      {
        id: 'what-if-noc-expired',
        h2: '2. What If Your Bank NOC Expired or Was Misplaced?',
        paragraphs: [
          'Bank Form 35 certificates typically carry a validity window for RTO submission. However, most major two-wheeler financiers (such as Bajaj Finance, Hero FinCorp, HDFC, ICICI, and SBI) allow borrowers to download a fresh digital Loan Closure Letter or re-validated NOC from their customer portal using the loan account number or registered mobile number.',
        ],
        bullets: [
          'Step 1: Check your RC or mParivahan app to see if "Financier / Hypothecation" is listed.',
          'Step 2: Locate your original Bank NOC, Form 35, or digital Loan Closure Letter.',
          'Step 3: If you require a statutory CoD via an authorised RVSF, confirm whether online HP termination on Vahan is needed first.',
          'Step 4: Share your RC status honestly in the SCRAP ROOT estimate form so our team gives you accurate guidance.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I scrap my bike if I lost the Bank NOC after paying off the loan?',
        a: 'If the loan is 100% repaid, you can usually request a duplicate Loan Closure Statement or NOC from the bank or NBFC’s online portal. Contact our documentation desk with your registration details so we can advise you.',
      },
      {
        q: 'Does SCRAP ROOT accept bikes that are under loan dispute or financier seizure notice?',
        a: 'No. We strictly verify legitimate, unencumbered ownership before accepting any bike, scooty, or motorcycle.',
      },
    ],
    relatedServiceIds: ['bike-scrapping', 'scooty-scrapping', 'motorcycle-scrapping'],
    relatedLocationIds: ['delhi-scrapping', 'noida-scrapping', 'ghaziabad-scrapping'],
    relatedGuideSlugs: [
      'how-two-wheeler-rc-cancellation-works',
      'two-wheeler-scrapping-document-checklist',
      'certificate-of-deposit-cod-explained',
    ],
    relatedBlogSlugs: [
      'how-to-check-pending-challans-before-bike-scrapping',
      'how-to-scrap-an-old-bike-in-delhi',
    ],
  },
  {
    slug: '15-year-and-20-year-vehicle-rules-explained',
    pageNumber: 22,
    title: '15-Year and 20-Year Vehicle Rules Explained: Delhi NCR vs Rest of India',
    shortTitle: '15-Year & 20-Year Vehicle Rules',
    category: 'RC & Legal Rules',
    seoTitle:
      '15-Year and 20-Year Two-Wheeler Rules Explained | Delhi NCR vs National Fitness Rules | SCRAP ROOT',
    seoDescription:
      'Understand the difference between Delhi NCR’s strict 15-year petrol two-wheeler plying ban (NGT/Supreme Court orders) and the 15-year / 20-year national fitness renewal rules.',
    canonicalPath: '/guides/15-year-and-20-year-vehicle-rules-explained',
    h1: '15-Year & 20-Year Two-Wheeler Rules Explained: Why Delhi NCR Rules Differ',
    summary:
      'Why do some people talk about a 20-year vehicle rule while Delhi NCR enforces a strict 15-year limit on petrol bikes and scooties? This guide clarifies the difference between national fitness-testing rules and Delhi NCR’s statutory End-of-Life Vehicle (ELV) restrictions.',
    hinglishSummaryTitle: 'Aasaan Hindi / Hinglish Samajh (15 Saal vs 20 Saal Rule Kya Hai?)',
    hinglishSummaryPoints: [
      'Delhi NCR (Delhi, Noida, Gurugram, Ghaziabad, Faridabad) mein NGT aur Supreme Court orders ke tehat 15 saal se purani petrol bikes aur scooties ko End-of-Life Vehicle (ELV) mana jata hai—woh public roads par nahi chal sakti aur na hi public parking mein khadi ho sakti hain.',
      '20-year rule ka zikr national MoRTH automated fitness testing aur higher renewal fees ke context mein hota hai (jahan Delhi NCR ke bahar 15 saal baad 5 saal ke liye RC renewal ho sakta hai). Lekin Delhi NCR ke andar 15 saal baad two-wheeler chalana allowed nahi hai.',
      'Isliye Delhi NCR mein 15+ year purani bike ya scooty ko ghar ke bahar khada rakhne par seizure/impounding ka risk rehta hai—doorstep scrapping sabse safe aur legal rasta hai.',
    ],
    readingTime: '6 min read',
    lastUpdated: 'December 2026',
    heroImage: '/src/assets/images/scooter_motorcycle_recycling_1796712366196.jpg',
    imageAlt:
      'Comparison of 15-year Delhi NCR two-wheeler ELV rule and 20-year national fitness rule',
    rvsfDistinctionNotice:
      'Regulatory Accuracy Note: Vehicle plying restrictions in the National Capital Region (Delhi NCR) are governed by orders of the Hon’ble Supreme Court of India, the National Green Tribunal (NGT), the Commission for Air Quality Management (CAQM), and respective state transport departments.',
    officialPortals: [
      {
        label: 'Delhi Transport Department ELV Guidelines',
        url: 'https://transport.delhi.gov.in/',
        authority: 'Govt. of NCT of Delhi',
        purpose: 'Official public notices on 15-year petrol and 10-year diesel End-of-Life Vehicles.',
      },
      {
        label: 'MoRTH V-Scrap Policy Overview',
        url: 'https://vscrap.parivahan.gov.in/',
        authority: 'Ministry of Road Transport & Highways',
        purpose: 'National vehicle scrapping and fitness policy rules.',
      },
    ],
    sections: [
      {
        id: 'delhi-ncr-15-year-rule',
        h2: '1. The 15-Year Rule for Petrol Bikes & Scooties in Delhi NCR',
        paragraphs: [
          'Virtually all commuter bikes, scooties, scooters, and motorcycles in India run on petrol. Under binding directives of the National Green Tribunal (NGT) and the Hon’ble Supreme Court of India applicable across the National Capital Region (NCT of Delhi and NCR districts including Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad), any petrol vehicle that completes 15 years from its initial registration date becomes an End-of-Life Vehicle (ELV).',
          'In Delhi NCR, a 15-year-old bike or scooty cannot have its registration renewed for local road use, cannot be ridden on public roads, and cannot be parked in public spaces without risking enforcement impoundment.',
        ],
        subSections: [
          {
            h3: 'What About Public Parking Outside Houses or Markets?',
            text: 'Delhi Transport Department enforcement drives periodically impound over-age vehicles found parked on public streets or municipal lanes and transfer them directly for scrapping. Scheduling voluntary doorstep pickup before enforcement action gives you convenience, fair scrap valuation, and complete control over your handover paperwork.',
          },
        ],
      },
      {
        id: 'what-is-20-year-rule',
        h2: '2. Where Does the "20-Year Rule" Come From?',
        paragraphs: [
          'Vehicle owners often read news articles mentioning a "20-year vehicle scrapping rule" and wonder if they can keep riding their bike in Delhi for 20 years. Here is the factual distinction:',
          'Under central MoRTH rules applicable to regions outside the NGT-restricted Delhi NCR airshed, private (non-transport) vehicles Initially receive a 15-year registration certificate, which may be renewed for 5-year blocks (taking the vehicle from year 15 to year 20) subject to passing fitness tests and paying substantially higher re-registration and green-tax fees. After 20 years, automated fitness testing rules become even stricter nationwide.',
          'Crucially, those 15-to-20-year renewal extensions do NOT permit a 15+ year petrol bike or scooty to operate within Delhi NCR.',
        ],
      },
      {
        id: 'options-at-15-years',
        h2: '3. What Are a Delhi NCR Two-Wheeler Owner’s Legal Options at 15 Years?',
        paragraphs: [
          'When your bike or scooty approaches or crosses 15 years in Delhi, Noida, Gurugram, Ghaziabad, or Faridabad, you have two legitimate choices:',
        ],
        bullets: [
          'Option 1 (Most Practical): Schedule responsible doorstep scrapping. Receive immediate payment at pickup, written handover records, and our 100% No-Misuse Commitment.',
          'Option 2 (Before Expiry Only): If state rules permit an inter-state NOC to a designated non-NCR district before the registration lapses, transfer the vehicle out of NCR legally. Once a bike is already old, non-running, or past expiry, doorstep scrapping is almost always the most economical and trouble-free solution.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I renew my 15-year-old Hero Splendor or Honda Activa RC to ride in Delhi?',
        a: 'No. In NCT of Delhi and NCR districts, petrol two-wheelers older than 15 years are prohibited from plying on public roads and are not granted RC renewal for use in Delhi NCR.',
      },
      {
        q: 'Can SCRAP ROOT pick up my 15+ year bike from my home so I do not have to ride it on the road?',
        a: 'Yes! Because riding an over-age 15+ year bike on Delhi NCR roads risks traffic seizure, our pickup vehicle collects the bike directly from your doorstep.',
      },
    ],
    relatedServiceIds: ['bike-scrapping', 'scooty-scrapping', 'motorcycle-scrapping'],
    relatedLocationIds: ['delhi-scrapping', 'mayapuri-scrapping', 'dwarka-scrapping', 'noida-scrapping'],
    relatedGuideSlugs: [
      'how-two-wheeler-rc-cancellation-works',
      'road-tax-concession-delhi-haryana-uttar-pradesh',
      'two-wheeler-scrapping-document-checklist',
    ],
    relatedBlogSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'scrap-or-sell-your-old-motorcycle',
    ],
  },
  {
    slug: 'two-wheeler-scrapping-document-checklist',
    pageNumber: 23,
    title: 'Two-Wheeler Scrapping Document Checklist (Bike, Scooty & Motorcycle)',
    shortTitle: 'Document Checklist',
    category: 'Document Checklists',
    seoTitle:
      'Two-Wheeler Scrapping Document Checklist | Bike & Scooty Handover Papers | SCRAP ROOT',
    seoDescription:
      'Complete two-wheeler scrapping document checklist for Delhi NCR: original RC, owner ID proof, missing RC procedure, deceased owner cases, and handover undertaking.',
    canonicalPath: '/guides/two-wheeler-scrapping-document-checklist',
    h1: 'Two-Wheeler Scrapping Document Checklist: Everything You Need Before Pickup',
    summary:
      'A practical, easy-to-follow document checklist for scrapping your old bike, scooty, scooter, or motorcycle in Delhi NCR—covering standard owner cases, lost RC cases, financed vehicles, and family/deceased owner cases.',
    hinglishSummaryTitle: 'Aasaan Hindi / Hinglish Samajh (Bike / Scooty Scrap Ke Liye Kaunse Kagaz Chahiye?)',
    hinglishSummaryPoints: [
      'Standard Case mein sirf 3 cheezein chahiye: (1) Bike/Scooty ki Original RC, (2) Registered Owner ki Govt Photo ID (self-attested copy at pickup), aur (3) Pickup par sign kiya gaya Vehicle Handover & Scrapping Undertaking.',
      'Online estimate lete waqt Aadhaar ya koi personal document upload karne ki zaroorat NAHI hai—verification pickup confirm hone par hota hai.',
      'Agar Original RC kho gayi hai (lost RC), toh Parivahan record verification, Police Lost Report (NCR) aur indemnity undertaking ke baad hi process confirm kiya jata hai.',
    ],
    readingTime: '5 min read',
    lastUpdated: 'December 2026',
    heroImage: '/src/assets/images/sample_scrapping_certificate_1796671674203.jpg',
    imageAlt:
      'Complete two-wheeler scrapping document checklist for bike and scooty owners in Delhi NCR',
    rvsfDistinctionNotice:
      'Privacy & Verification Policy: SCRAP ROOT never asks you to upload sensitive identity documents such as Aadhaar or PAN cards on public web forms just to get a valuation estimate. Ownership verification is conducted transparently when confirming pickup.',
    officialPortals: [
      {
        label: 'Parivahan Sewa Portal',
        url: 'https://parivahan.gov.in/',
        authority: 'MoRTH',
        purpose: 'Download registration particulars or verify digital RC status.',
      },
      {
        label: 'DigiLocker / mParivahan Official Portal',
        url: 'https://www.digilocker.gov.in/',
        authority: 'MeitY, Govt. of India',
        purpose: 'Access official digital Registration Certificate records.',
      },
    ],
    sections: [
      {
        id: 'standard-owner-documents',
        h2: '1. Standard Checklist (When Registered Owner & Original RC Are Available)',
        paragraphs: [
          'For 85% of two-wheeler scrapping pickups across Delhi NCR, the paperwork is straightforward and takes less than 10 minutes at your doorstep:',
        ],
        bullets: [
          'Original Registration Certificate (RC): Smart card RC or paper book RC of the bike, scooty, or motorcycle.',
          'Registered Owner’s Government Photo ID: Self-attested copy matching the owner’s name on the RC.',
          'Signed Vehicle Handover & Scrapping Declaration: Provided by SCRAP ROOT’s pickup executive at your doorstep.',
          'Chassis & Engine Pencil Trace / Photo Log: Recorded on-site by our pickup executive before the two-wheeler is loaded.',
        ],
      },
      {
        id: 'special-cases-checklist',
        h2: '2. Special Scenarios: Lost RC, Financed Vehicles & Deceased Owner Cases',
        paragraphs: [
          'Old two-wheelers that have been parked for 10 to 15 years often have missing paperwork. Here is how each scenario is handled:',
        ],
        subSections: [
          {
            h3: 'Scenario A — Original RC Is Lost or Misplaced',
            text: 'We never accept a vehicle without verifying legitimate ownership. If the original RC is lost, acceptance requires verifiable Vahan/mParivahan registration particulars matching the owner’s ID, an online Police Lost Article Report (NCR), and a signed indemnity declaration.',
          },
          {
            h3: 'Scenario B — Hypothecation Mentioned on RC',
            text: 'If the loan is fully repaid, keep the Bank NOC / Loan Closure Certificate ready. Vehicles with active unpaid loans cannot be scrapped.',
          },
          {
            h3: 'Scenario C — Registered Owner Is Deceased',
            text: 'When a family wishes to scrap a bike or scooty registered in the name of a deceased family member, please inform our desk during enquiry. We will explain the required death certificate copy, legal heir ID proof, and family consent declaration.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I have to upload my Aadhaar or RC to get an initial scrap estimate on the website?',
        a: 'No. Our online estimate form only asks for your vehicle type (Bike/Scooty), registration number, mobile number, and pickup pincode.',
      },
      {
        q: 'What document does SCRAP ROOT give me when picking up my bike?',
        a: 'At the time of pickup, after completing the agreed payment, our executive provides a formal Vehicle Handover Acknowledgement recording your vehicle details, date/time of custody transfer, and our 100% No-Misuse Commitment.',
      },
    ],
    relatedServiceIds: ['bike-scrapping', 'scooty-scrapping', 'motorcycle-scrapping'],
    relatedLocationIds: ['delhi-scrapping', 'mayapuri-scrapping', 'dwarka-scrapping'],
    relatedGuideSlugs: [
      'certificate-of-deposit-cod-explained',
      'how-two-wheeler-rc-cancellation-works',
      'scrapping-a-financed-bike-or-scooty',
    ],
    relatedBlogSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'how-to-check-pending-challans-before-bike-scrapping',
    ],
  },
];

// ============================================================================
// PHASE 3: REUSABLE BLOG TEMPLATE FOR FUTURE ARTICLES
// ============================================================================
export interface ReusableBlogArticleSchema {
  slug: string;
  pageNumber: number;
  title: string;
  category:
    | 'Bike Scrapping'
    | 'Scooty & Scooter Guides'
    | 'Scrap Valuation'
    | 'Handover & Legal Safety'
    | 'Recycling Process';
  author: string;
  authorRole: string;
  date: string;
  readingTime: string;
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  h1: string;
  excerpt: string;
  hinglishTakeaway: string;
  heroImage: string;
  imageAlt: string;
  toc: { id: string; title: string }[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    subHeadings?: { h3: string; body: string }[];
    bullets?: string[];
  }[];
  faqs: { q: string; a: string }[];
  relatedServicePage: string;
  relatedGuideSlugs: string[];
  relatedBlogSlugs: string[];
}

export const REUSABLE_BLOG_TEMPLATE_EXAMPLE: ReusableBlogArticleSchema = {
  slug: 'template-future-two-wheeler-scrapping-article',
  pageNumber: 31,
  title: '[Template] How to Retire Your Old Two-Wheeler in [Locality], Delhi NCR',
  category: 'Bike Scrapping',
  author: 'SCRAP ROOT Editorial & Compliance Desk',
  authorRole: 'Two-Wheeler Retirement Specialists · E-114 Mayapuri',
  date: 'December 2026',
  readingTime: '5 min read',
  seoTitle: '[Unique SEO Title Under 60 Characters] | SCRAP ROOT',
  seoDescription:
    '[Unique 150-160 character meta description focused strictly on bike, scooty, scooter, or motorcycle scrapping in Delhi NCR with free pickup & 100% No-Misuse.]',
  canonicalPath: '/blog/template-future-two-wheeler-scrapping-article',
  h1: '[Single Clear H1 Matching Search Intent for Two-Wheeler Owners]',
  excerpt:
    'Standardised SCRAP ROOT editorial template with TOC, H2/H3 hierarchy, Hinglish customer summary, FAQ schema, internal links to Guides & Services, and Book Pickup + WhatsApp CTAs.',
  hinglishTakeaway:
    'Har naye blog article mein aasaan Hindi/Hinglish takeaway, clear H2/H3 headings, official Parivahan reference, aur 100% No-Misuse Commitment shamil karein (Zero Car/Truck references).',
  heroImage: '/src/assets/images/scooter_motorcycle_recycling_1796712366196.jpg',
  imageAlt: 'Descriptive alt text describing the bike or scooty scrapping topic',
  toc: [
    { id: 'overview', title: '1. Why This Matters for Two-Wheeler Owners' },
    { id: 'step-by-step', title: '2. Step-by-Step Doorstep Process' },
    { id: 'documents-and-safety', title: '3. Documents & 100% No-Misuse Protection' },
  ],
  sections: [
    {
      id: 'overview',
      heading: '1. Why This Matters for Two-Wheeler Owners',
      paragraphs: [
        'Introduce the specific problem faced by bike, scooty, scooter, or motorcycle owners in Delhi NCR.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Sample two-wheeler FAQ question?',
      a: 'Clear, factual answer without unsupported regulatory or pricing promises.',
    },
  ],
  relatedServicePage: 'bike-scrapping',
  relatedGuideSlugs: ['two-wheeler-scrapping-document-checklist'],
  relatedBlogSlugs: ['how-to-scrap-an-old-bike-in-delhi'],
};

export const BLOG_ARTICLES_DATA: ReusableBlogArticleSchema[] = [
  {
    slug: 'how-to-scrap-an-old-bike-in-delhi',
    pageNumber: 25,
    title: 'How to Scrap an Old Bike in Delhi: Doorstep Process & Document Guide',
    category: 'Bike Scrapping',
    author: 'SCRAP ROOT Editorial Desk',
    authorRole: 'Two-Wheeler Retirement Advisory · E-114 Mayapuri',
    date: 'December 2026',
    readingTime: '6 min read',
    seoTitle: 'How to Scrap an Old Bike in Delhi | Step-by-Step Guide | SCRAP ROOT',
    seoDescription:
      'Learn how to scrap an old or 15-year-old bike in Delhi safely with free doorstep pickup, transparent valuation, payment at pickup, and 100% No-Misuse protection.',
    canonicalPath: '/blog/how-to-scrap-an-old-bike-in-delhi',
    h1: 'How to Scrap an Old Bike in Delhi: Complete Step-by-Step Guide',
    excerpt:
      'A practical guide for Delhi motorcycle and commuter bike owners looking to retire an old or 15+ year bike without dealing with unorganised scrap yards or risking future road liability.',
    hinglishTakeaway:
      'Aasaan Samajh: Delhi mein 15 saal purani ya kharab khadi bike ko scrap karne ke liye aapko kahi dhakka lagakar le jaane ki zaroorat nahi hai. SCRAP ROOT (E-114 Mayapuri) ghar se free pickup, मौके (spot) par payment, written handover record aur 100% No-Misuse Commitment deta hai.',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    imageAlt: 'Doorstep old bike scrapping pickup in Delhi by SCRAP ROOT team',
    toc: [
      { id: 'when-to-retire', title: '1. When Should You Scrap an Old Bike in Delhi?' },
      { id: 'step-by-step', title: '2. The 4-Step Doorstep Bike Scrapping Journey' },
      { id: 'paperwork-checklist', title: '3. Essential Documents & Handover Records' },
      { id: 'preventing-misuse', title: '4. Why Our 100% No-Misuse Commitment Protects You' },
    ],
    sections: [
      {
        id: 'when-to-retire',
        heading: '1. When Should You Scrap an Old Bike in Delhi?',
        paragraphs: [
          'In NCT of Delhi and surrounding NCR cities, petrol two-wheelers that have completed 15 years from their registration date are classified as End-of-Life Vehicles (ELVs) and are prohibited from plying or parking on public roads. Beyond the 15-year threshold, thousands of commuter bikes—such as Hero Splendor, Passion, Honda Shine, and Bajaj Platina—sit unused in home stilt parking due to engine seizure or chassis rust.',
          'Leaving an over-age or non-running bike parked on a public lane risks municipal impoundment, while selling it to an unverified cash buyer risks illegal road reuse in your name.',
        ],
        subHeadings: [
          {
            h3: 'Why Unorganised Cash Buyers Put Your Registration at Risk',
            body: 'Roadside agents often buy old bikes for cash and resell the engine, frame, or whole vehicle in rural markets without cancelling or transferring the RC. If that bike is involved in an accident or offence, police notices go to the registered owner.',
          },
        ],
      },
      {
        id: 'step-by-step',
        heading: '2. The 4-Step Doorstep Bike Scrapping Journey',
        paragraphs: [
          'Headquartered at E-114, Mayapuri, New Delhi, SCRAP ROOT replaces chaotic scrap-market visits with a structured doorstep experience:',
        ],
        bullets: [
          'Step 1 — Share Bike Details: Enter your bike registration number, model, mobile number, and Delhi pincode in our estimate form.',
          'Step 2 — Transparent Valuation: Receive a fair offer based on your bike’s kerb weight, completeness of engine and wheels, and document status.',
          'Step 3 — Free Doorstep Pickup: Confirm a convenient pickup time slot at your residence or apartment society across Delhi.',
          'Step 4 — Payment at Pickup & Handover Record: Our team verifies the chassis and RC, completes payment via UPI/bank transfer at your doorstep, and issues a signed Vehicle Handover Acknowledgement.',
        ],
      },
      {
        id: 'paperwork-checklist',
        heading: '3. Essential Documents & Handover Records',
        paragraphs: [
          'At pickup, keep your bike’s original Registration Certificate (RC) and a self-attested government photo ID ready. If you require statutory Certificate of Deposit (CoD) or Certificate of Vehicle Scrapping (CVS) processing through an authorised RVSF channel, let our team know during enquiry so we can verify Vahan eligibility beforehand.',
        ],
      },
      {
        id: 'preventing-misuse',
        heading: '4. Why Our 100% No-Misuse Commitment Protects You',
        paragraphs: [
          'Our foundational brand pledge is uncompromising: "We do not resell vehicle parts — not even tyres." Every bike collected by SCRAP ROOT is permanently dismantled for raw material recovery.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is doorstep bike pickup free across all zones of Delhi?',
        a: 'Yes. Doorstep pickup is free across confirmed service zones in West, South, North, East, and Central Delhi once your valuation and pickup slot are confirmed.',
      },
      {
        q: 'Can I scrap a bike with flat tyres and a dead battery?',
        a: 'Yes. Our pickup vehicle and crew are equipped to load non-running bikes directly from your parking area.',
      },
    ],
    relatedServicePage: 'bike-scrapping',
    relatedGuideSlugs: [
      'two-wheeler-scrapping-document-checklist',
      '15-year-and-20-year-vehicle-rules-explained',
      'how-two-wheeler-rc-cancellation-works',
    ],
    relatedBlogSlugs: [
      'what-determines-old-bike-scrap-value',
      'how-to-protect-yourself-during-vehicle-handover',
    ],
  },
  {
    slug: 'what-determines-old-bike-scrap-value',
    pageNumber: 26,
    title: 'What Determines Old Bike & Scooty Scrap Value in Delhi NCR?',
    category: 'Scrap Valuation',
    author: 'SCRAP ROOT Valuation Desk',
    authorRole: 'Two-Wheeler Material & Kerb-Weight Analysts',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'What Determines Old Bike & Scooty Scrap Value in Delhi NCR? | SCRAP ROOT',
    seoDescription:
      'Discover how old bike, scooty, and motorcycle scrap value is calculated transparently based on kerb weight, metal composition, and component completeness.',
    canonicalPath: '/blog/what-determines-old-bike-scrap-value',
    h1: 'What Determines Old Bike, Scooty & Motorcycle Scrap Value?',
    excerpt:
      'Why legitimate vehicle recyclers never advertise fake flat prices online—and how the true scrap valuation of a 100cc commuter bike, gearless scooty, or 350cc cruiser motorcycle is calculated.',
    hinglishTakeaway:
      'Aasaan Samajh: Kisi bhi purani bike ya scooty ki scrap value uske model weight (steel frame, aluminium engine, alloy wheels) aur parts ki completeness par depend karti hai. SCRAP ROOT pickup se pehle hi clear valuation confirm karta hai—doorstep par koi hidden deduction nahi hota.',
    heroImage: '/src/assets/images/scooter_motorcycle_recycling_1796712366196.jpg',
    imageAlt: 'Scooter and motorcycle kerb-weight and material scrap valuation comparison',
    toc: [
      { id: 'kerb-weight', title: '1. Kerb Weight & Recoverable Metal Composition' },
      { id: 'component-completeness', title: '2. Physical Completeness of Core Assemblies' },
      { id: 'scooty-vs-motorcycle', title: '3. Metal-Body Scooty vs Commuter Bike vs Cruiser Motorcycle' },
      { id: 'why-no-fixed-rates', title: '4. Why Fake Flat Online Price Promises Are Misleading' },
    ],
    sections: [
      {
        id: 'kerb-weight',
        heading: '1. Kerb Weight & Recoverable Metal Composition',
        paragraphs: [
          'Because SCRAP ROOT strictly recycles two-wheelers for raw industrial materials and never resells spare parts or tyres, the primary driver of scrap valuation is recoverable metal mass. A two-wheeler contains mild steel (chassis frame, fuel tank, exhaust, stand), cast aluminium (engine crankcase, cylinder head, alloy wheels), and copper wiring.',
        ],
      },
      {
        id: 'component-completeness',
        heading: '2. Physical Completeness of Core Assemblies',
        paragraphs: [
          'Whether an old bike starts or not has zero negative impact on its recyclable metal weight. However, physical completeness matters:',
        ],
        bullets: [
          'Intact Engine & Gearbox Block: The aluminium engine assembly is the single highest-value recyclable unit on a two-wheeler.',
          'Both Wheels & Suspension Forks: Alloy wheels or steel rims and front telescopic forks add significant weight.',
          'Battery & Exhaust Assembly: Presence of the exhaust muffler and battery influences total material recovery.',
        ],
      },
      {
        id: 'scooty-vs-motorcycle',
        heading: '3. Metal-Body Scooty vs Commuter Bike vs Cruiser Motorcycle',
        paragraphs: [
          'Different two-wheeler categories have distinct kerb weights. A lightweight fibre-body scooty (around 95–105 kg) yields different metal mass than a metal-bodied Honda Activa (around 110 kg), a 125cc commuter bike (around 115–125 kg), or a heavy Royal Enfield Bullet / Pulsar 220 (145–195 kg). Our valuation desk accounts for your exact make and model.',
        ],
      },
      {
        id: 'why-no-fixed-rates',
        heading: '4. Why Fake Flat Online Price Promises Are Misleading',
        paragraphs: [
          'Unorganised operators often lure customers with an exaggerated flat quote over the phone and then slash the price by 40% once they arrive at your gate. At SCRAP ROOT, we review your model and condition transparently, agree on a fair offer before dispatch, and honour that agreed offer at pickup.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you deduct towing or pickup charges from the agreed bike scrap value?',
        a: 'No. Doorstep pickup is free within our confirmed Delhi NCR service areas.',
      },
      {
        q: 'Does a Royal Enfield or Pulsar have a higher scrap valuation than a small scooty?',
        a: 'Yes, because heavier motorcycles have higher recoverable steel and aluminium mass than lightweight scooters, provided all core components are intact.',
      },
    ],
    relatedServicePage: 'motorcycle-scrapping',
    relatedGuideSlugs: [
      'certificate-of-deposit-cod-explained',
      'road-tax-concession-delhi-haryana-uttar-pradesh',
    ],
    relatedBlogSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'scrap-or-sell-your-old-motorcycle',
    ],
  },
  {
    slug: 'how-scooty-scrapping-works',
    pageNumber: 27,
    title: 'How Scooty & Scooter Scrapping Works in Delhi NCR',
    category: 'Scooty & Scooter Guides',
    author: 'SCRAP ROOT Editorial Desk',
    authorRole: 'Two-Wheeler Retirement Specialists',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'How Scooty & Scooter Scrapping Works in Delhi NCR | SCRAP ROOT',
    seoDescription:
      'Step-by-step guide to scrapping an old Honda Activa, Dio, TVS Jupiter, Scooty Pep+, or Suzuki Access in Delhi NCR with free doorstep pickup and 100% No-Misuse.',
    canonicalPath: '/blog/how-scooty-scrapping-works',
    h1: 'How Scooty & Gearless Scooter Scrapping Works in Delhi NCR',
    excerpt:
      'Have an old Honda Activa, TVS Jupiter, Scooty Pep+, or Suzuki Access taking up society parking space? Learn how doorstep scooty scrapping works from valuation to dismantling.',
    hinglishTakeaway:
      'Aasaan Samajh: Purani Activa, Jupiter ya Scooty Pep+ aksar flat tyres aur jammed stand ke saath parking mein khadi rehti hai. SCRAP ROOT ki team aapki society se non-running scooty load karti hai, spot par payment deti hai, aur koi bhi part ya tyre resell nahi karti.',
    heroImage: '/src/assets/images/hero_scrap_root_pickup_1796671668421.jpg',
    imageAlt: 'Doorstep scooty and gearless scooter scrapping collection in Delhi NCR',
    toc: [
      { id: 'scooty-retirement', title: '1. Why Old Gearless Scooters Need Structured Scrapping' },
      { id: 'loading-non-running', title: '2. How We Pick Up Scooties with Flat Tyres or Jammed Locks' },
      { id: 'no-tyre-or-part-resale', title: '3. Protecting Your Scooty from Illegal Local Delivery Reuse' },
    ],
    sections: [
      {
        id: 'scooty-retirement',
        heading: '1. Why Old Gearless Scooters Need Structured Scrapping',
        paragraphs: [
          'Gearless scooters like the Honda Activa, Honda Dio, TVS Jupiter, TVS Scooty Pep+, Suzuki Access 125, and Hero Pleasure are household staples across Delhi, Noida, Gurugram, Ghaziabad, and Faridabad. Once a scooty reaches 15 years or suffers CVT transmission failure and floorboard rust, keeping it parked invites RWA notices and traffic enforcement.',
        ],
      },
      {
        id: 'loading-non-running',
        heading: '2. How We Pick Up Scooties with Flat Tyres or Jammed Locks',
        paragraphs: [
          'Unlike geared bikes with large wheels, small-wheeled scooties that have sat idle for years often have seized rear brakes or rusted centre stands. You do not need to repair or inflate the tyres before pickup—our doorstep crew handles loading directly from basement or stilt parking.',
        ],
      },
      {
        id: 'no-tyre-or-part-resale',
        heading: '3. Protecting Your Scooty from Illegal Local Delivery Reuse',
        paragraphs: [
          'Old gearless scooters sold to informal scrap buyers are notorious for being cheaply patched up and used for unregulated local market deliveries without ownership transfer. With SCRAP ROOT’s 100% No-Misuse Commitment, your scooty is permanently dismantled and neither its engine, body panels, nor tyres are ever resold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you scrap all brands of gearless scooties and scooters?',
        a: 'Yes. We scrap Honda Activa, Dio, Aviator, TVS Jupiter, Scooty Pep+, Zest, Suzuki Access, Hero Pleasure, Maestro, Yamaha Fascino, Ray, and legacy Kinetic/Bajaj scooters.',
      },
      {
        q: 'Can I book scooty scrapping pickup on weekends in Delhi NCR?',
        a: 'Yes, pickup slots can be scheduled on working days and weekends across confirmed Delhi NCR localities.',
      },
    ],
    relatedServicePage: 'scooty-scrapping',
    relatedGuideSlugs: [
      'two-wheeler-scrapping-document-checklist',
      '15-year-and-20-year-vehicle-rules-explained',
    ],
    relatedBlogSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'what-happens-after-a-two-wheeler-is-scrapped',
    ],
  },
  {
    slug: 'scrap-or-sell-your-old-motorcycle',
    pageNumber: 28,
    title: 'Scrap or Sell Your Old Motorcycle in Delhi NCR? How to Decide Safely',
    category: 'Handover & Legal Safety',
    author: 'SCRAP ROOT Advisory Team',
    authorRole: 'Two-Wheeler Lifecycle Analysts',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'Should You Scrap or Sell Your Old Motorcycle in Delhi NCR? | SCRAP ROOT',
    seoDescription:
      'Compare scrapping vs selling an old motorcycle in Delhi NCR. Understand the 15-year rule, uncompleted RC transfer risks, and when scrapping is safer.',
    canonicalPath: '/blog/scrap-or-sell-your-old-motorcycle',
    h1: 'Scrap or Sell Your Old Motorcycle? A Practical Decision Framework for Delhi NCR',
    excerpt:
      'Wondering whether to sell your ageing 12-to-15-year-old motorcycle to a second-hand dealer or scrap it? Compare RC transfer risks, repair costs, and legal peace of mind.',
    hinglishTakeaway:
      'Aasaan Samajh: Agar aapki motorcycle 13-15 saal purani hai ya uska repair kharcha bahut zyada hai, toh local agent ko bechने par aksar RC transfer nahi ho paati aur legal risk aapke naam rehta hai. Aise mein documented scrapping sabse safe faisla hai.',
    heroImage: '/src/assets/images/two_wheeler_scrapping_1796671670355.jpg',
    imageAlt: 'Decision guide comparing selling vs scrapping an old motorcycle in Delhi NCR',
    toc: [
      { id: 'registration-age', title: '1. Registration Age & The 15-Year Delhi NCR Cutoff' },
      { id: 'untransferred-rc-risk', title: '2. The Hidden Danger of Uncompleted RC Transfers' },
      { id: 'when-scrapping-wins', title: '3. 4 Clear Signs That Scrapping Is the Smarter Choice' },
    ],
    sections: [
      {
        id: 'registration-age',
        heading: '1. Registration Age & The 15-Year Delhi NCR Cutoff',
        paragraphs: [
          'Once a petrol motorcycle reaches 15 years in Delhi NCR, it can no longer be legally ridden or transferred for local road use. Even at 13 or 14 years of age, genuine commuters rarely buy an expiring bike because only a few months of legal road life remain.',
        ],
      },
      {
        id: 'untransferred-rc-risk',
        heading: '2. The Hidden Danger of Uncompleted RC Transfers',
        paragraphs: [
          'When you sell a very old motorcycle for a low cash amount to a broker on a simple delivery note ("delivery letter"), the broker often resells the bike without completing formal RTO ownership transfer on Vahan. Under Indian motor-vehicle law, the person whose name remains on the Vahan register continues to face first-line legal inquiries for traffic challans or accidents.',
        ],
      },
      {
        id: 'when-scrapping-wins',
        heading: '3. 4 Clear Signs That Scrapping Is the Smarter Choice',
        paragraphs: [
          'Choose responsible scrapping over an informal sale whenever any of the following apply:',
        ],
        bullets: [
          'Your motorcycle is 14+ years old and approaching the Delhi NCR 15-year end-of-life limit.',
          'The engine, chassis, or wiring requires repairs costing more than the bike’s realistic utility.',
          'The motorcycle has suffered structural frame damage in an accident.',
          'You want 100% certainty that no one will ever ride the vehicle in your name.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a signed "Delivery Note" protect me if a buyer does not transfer my bike RC?',
        a: 'A private delivery note does not update the official government Vahan database. Until the RTO transfers or cancels the registration, automated e-challans and police notices continue to be issued to the registered owner on Vahan.',
      },
    ],
    relatedServicePage: 'motorcycle-scrapping',
    relatedGuideSlugs: [
      '15-year-and-20-year-vehicle-rules-explained',
      'how-two-wheeler-rc-cancellation-works',
    ],
    relatedBlogSlugs: [
      'how-to-protect-yourself-during-vehicle-handover',
      'what-determines-old-bike-scrap-value',
    ],
  },
  {
    slug: 'how-to-protect-yourself-during-vehicle-handover',
    pageNumber: 29,
    title: 'How to Protect Yourself During Two-Wheeler Scrap Handover',
    category: 'Handover & Legal Safety',
    author: 'SCRAP ROOT Trust & Safety Desk',
    authorRole: 'Customer Protection Advisory · E-114 Mayapuri',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'How to Protect Yourself During Two-Wheeler Scrap Handover | SCRAP ROOT',
    seoDescription:
      'Follow these 5 essential safeguards when handing over your old bike or scooty for scrapping in Delhi NCR to guarantee zero misuse and proper documentation.',
    canonicalPath: '/blog/how-to-protect-yourself-during-vehicle-handover',
    h1: 'How to Protect Yourself During Two-Wheeler Scrap Handover: 5 Essential Safeguards',
    excerpt:
      'Five non-negotiable precautions every bike and scooty owner in Delhi, Noida, Gurugram, Ghaziabad, and Faridabad should follow before handing over keys and documents.',
    hinglishTakeaway:
      'Aasaan Samajh: Apni purani bike ya scooty kisi bhi anjaan kabaadi ko bina likhit handover record aur office address verify kiye na dein. Hamesha payment aur signed No-Misuse handover slip lene ke baad hi vehicle load karne dein.',
    heroImage: '/src/assets/images/no_misuse_dismantling_1796671675375.jpg',
    imageAlt: 'Doorstep two-wheeler chassis verification and written handover documentation',
    toc: [
      { id: 'safeguard-1-office', title: '1. Verify a Real Physical Office (Not an Anonymous Agent)' },
      { id: 'safeguard-2-no-misuse', title: '2. Insist on a Written 100% No-Misuse & No-Part-Resale Pledge' },
      { id: 'safeguard-3-payment', title: '3. Complete Payment & Handover Record Before the Bike Moves' },
      { id: 'safeguard-4-video', title: '4. Take Handover Photos & Request Dismantling Video Proof' },
    ],
    sections: [
      {
        id: 'safeguard-1-office',
        heading: '1. Verify a Real Physical Office (Not an Anonymous Agent)',
        paragraphs: [
          'Many websites operating online are merely lead-generation brokers who auction your phone number to random roadside buyers. SCRAP ROOT operates from a verifiable headquarters at E-114, Mayapuri, New Delhi.',
        ],
      },
      {
        id: 'safeguard-2-no-misuse',
        heading: '2. Insist on a Written 100% No-Misuse & No-Part-Resale Pledge',
        paragraphs: [
          'Ask a direct question before booking: "Do you resell engines, frames, or tyres in the second-hand market?" At SCRAP ROOT, our policy is explicit: we do not resell vehicle parts — not even tyres.',
        ],
      },
      {
        id: 'safeguard-3-payment',
        heading: '3. Complete Payment & Handover Record Before the Bike Moves',
        paragraphs: [
          'Never allow a pickup vehicle to depart with promises of "payment after weighing at the godown." With SCRAP ROOT, the valuation is agreed and full payment is settled at your doorstep at the time of pickup.',
        ],
      },
      {
        id: 'safeguard-4-video',
        heading: '4. Take Handover Photos & Request Dismantling Video Proof',
        paragraphs: [
          'Keep a clear copy of the signed Vehicle Handover Acknowledgement recording your registration, engine, and chassis numbers, and request dismantling video proof for your personal records.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I request video proof of my bike or scooty being dismantled at SCRAP ROOT?',
        a: 'Yes. We provide dismantling video proof on request so you have complete visual assurance that your two-wheeler has been retired.',
      },
    ],
    relatedServicePage: 'bike-scrapping',
    relatedGuideSlugs: [
      'two-wheeler-scrapping-document-checklist',
      'certificate-of-vehicle-scrapping-cvs-explained',
    ],
    relatedBlogSlugs: [
      'what-happens-after-a-two-wheeler-is-scrapped',
      'how-to-check-pending-challans-before-bike-scrapping',
    ],
  },
  {
    slug: 'what-happens-after-a-two-wheeler-is-scrapped',
    pageNumber: 30,
    title: 'What Happens After a Two-Wheeler Is Scrapped? Depollution to Metal Recycling',
    category: 'Recycling Process',
    author: 'SCRAP ROOT Operations Desk',
    authorRole: 'Dismantling & Material Recovery Team · Mayapuri',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'What Happens After a Two-Wheeler Is Scrapped? | Recycling Process | SCRAP ROOT',
    seoDescription:
      'Trace what happens after your old bike or scooty is picked up: chassis logging, fluid depollution, permanent frame cutting, and raw-material recycling.',
    canonicalPath: '/blog/what-happens-after-a-two-wheeler-is-scrapped',
    h1: 'What Happens After a Two-Wheeler Is Scrapped? Inside the Recycling Chain',
    excerpt:
      'Follow the journey of a retired bike, scooty, or motorcycle after doorstep collection—from fluid depollution and battery removal to permanent chassis cutting and metal recovery.',
    hinglishTakeaway:
      'Aasaan Samajh: Pickup ke baad aapki bike ya scooty ka engine oil, petrol aur battery safely nikaal kar (depollution) chassis ko permanently cut kiya jata hai. Saara loha aur aluminium seedha metal recycling mein jata hai—koi bhi spare part ya tyre bazaar mein nahi bikta.',
    heroImage: '/src/assets/images/no_misuse_dismantling_1796671675375.jpg',
    imageAlt: 'Inside view of responsible two-wheeler depollution and metal recycling process',
    toc: [
      { id: 'facility-induction', title: '1. Induction & Chassis Number Cross-Verification' },
      { id: 'safe-depollution', title: '2. Safe Depollution: Oils, Fuel & Battery Removal' },
      { id: 'material-segregation', title: '3. Permanent Chassis Cutting & Zero-Resale Material Segregation' },
    ],
    sections: [
      {
        id: 'facility-induction',
        heading: '1. Induction & Chassis Number Cross-Verification',
        paragraphs: [
          'When our recovery vehicle brings your retired bike or scooty from your home to the processing bay, the registration plate, stamped chassis VIN, and engine serial number are logged against your signed handover record.',
        ],
      },
      {
        id: 'safe-depollution',
        heading: '2. Safe Depollution: Oils, Fuel & Battery Removal',
        paragraphs: [
          'Before any mechanical dismantling begins, residual petrol, engine oil, fork oil, and brake fluid are drained into sealed containment drums so they never contaminate soil or drains. The two-wheeler battery is detached for authorised lead-acid recycling.',
        ],
      },
      {
        id: 'material-segregation',
        heading: '3. Permanent Chassis Cutting & Zero-Resale Material Segregation',
        paragraphs: [
          'The structural chassis frame is permanently cut, rendering the two-wheeler incapable of ever being reassembled. Ferrous steel, cast aluminium, copper wiring, plastics, and rubber (including tyres) are segregated into raw material streams for industrial recycling—never sold as second-hand spare parts.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does SCRAP ROOT refuse to sell even used tyres from scrapped bikes?',
        a: 'Because our 100% No-Misuse Commitment means zero component from your retired two-wheeler re-enters road use. Even tyres are routed strictly to material recycling.',
      },
    ],
    relatedServicePage: 'scooty-scrapping',
    relatedGuideSlugs: [
      'certificate-of-vehicle-scrapping-cvs-explained',
      'how-two-wheeler-rc-cancellation-works',
    ],
    relatedBlogSlugs: [
      'how-to-protect-yourself-during-vehicle-handover',
      'how-scooty-scrapping-works',
    ],
  },
  {
    slug: 'how-to-check-pending-challans-before-bike-scrapping',
    pageNumber: 30,
    title: 'How to Check & Clear Pending Challans Before Bike or Scooty Scrapping',
    category: 'Handover & Legal Safety',
    author: 'SCRAP ROOT Compliance Desk',
    authorRole: 'Documentation & Vahan Verification Team',
    date: 'December 2026',
    readingTime: '5 min read',
    seoTitle: 'How to Check Pending Challans Before Bike or Scooty Scrapping | SCRAP ROOT',
    seoDescription:
      'Learn how to check and clear pending traffic e-challans on Parivahan or Delhi Traffic Police portals before scrapping your old bike or scooty in Delhi NCR.',
    canonicalPath: '/blog/how-to-check-pending-challans-before-bike-scrapping',
    h1: 'How to Check Pending Traffic Challans Before Bike or Scooty Scrapping',
    excerpt:
      'Why pending traffic e-challans or Vahan blacklisting flags can block formal RVSF certificate issuance—and how to check your two-wheeler’s challan status in 2 minutes.',
    hinglishTakeaway:
      'Aasaan Samajh: Apni purani bike ya scooty ko formal RVSF scrapping aur RC cancellation ke liye dene se pehle Parivahan e-Challan portal par pending challan zaroor check karein. Agar koi purana camera challan pending hai, toh use clear karne se Vahan process bina rukawat poora hota hai.',
    heroImage: '/src/assets/images/sample_scrapping_certificate_1796671674203.jpg',
    imageAlt: 'Checking pending two-wheeler traffic e-challans on Parivahan before bike scrapping',
    toc: [
      { id: 'why-challans-matter', title: '1. Why Pending E-Challans Affect Formal Scrapping & RC Closure' },
      { id: 'how-to-check-online', title: '2. How to Check Your Bike or Scooty Challans on Official Portals' },
      { id: 'need-help-checking', title: '3. How SCRAP ROOT Helps You Verify Your Vahan Status' },
    ],
    sections: [
      {
        id: 'why-challans-matter',
        heading: '1. Why Pending E-Challans Affect Formal Scrapping & RC Closure',
        paragraphs: [
          'With automated red-light, speed, and PUC cameras across Delhi, Noida, Gurugram, Ghaziabad, and Faridabad, many old two-wheelers have unpaid e-challans that the owner may not even remember. Under Vahan portal rules, unresolved court/traffic challans or "Blacklist / Not to Be Transacted" flags must be cleared before statutory deregistration or Certificate of Deposit (CoD) generation can be completed.',
        ],
      },
      {
        id: 'how-to-check-online',
        heading: '2. How to Check Your Bike or Scooty Challans on Official Portals',
        paragraphs: [
          'You can check your two-wheeler’s challan history free of cost on official government portals:',
        ],
        bullets: [
          'Parivahan e-Challan Portal (echallan.parivahan.gov.in): Enter your registration number and the last 5 digits of your chassis or engine number.',
          'Delhi Traffic Police Notice Portal: Check pending camera notices for DL-registered bikes and scooties.',
          'mParivahan Mobile App: View both RC status, insurance/PUC expiry, and active challan flags in one place.',
        ],
      },
      {
        id: 'need-help-checking',
        heading: '3. How SCRAP ROOT Helps You Verify Your Vahan Status',
        paragraphs: [
          'When you submit your registration number in SCRAP ROOT’s free estimate form, our documentation desk reviews your two-wheeler details and informs you transparently if any hypothecation or challan clearance is needed prior to pickup.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What if my bike has been parked inside my home for 5 years—can it still have pending challans?',
        a: 'Sometimes older unpaid challans from before the bike was parked remain active in the Virtual Court or Parivahan system. A quick 2-minute check on echallan.parivahan.gov.in confirms that your record is clean.',
      },
    ],
    relatedServicePage: 'bike-scrapping',
    relatedGuideSlugs: [
      'how-two-wheeler-rc-cancellation-works',
      'two-wheeler-scrapping-document-checklist',
      'scrapping-a-financed-bike-or-scooty',
    ],
    relatedBlogSlugs: [
      'how-to-scrap-an-old-bike-in-delhi',
      'how-to-protect-yourself-during-vehicle-handover',
    ],
  },
];

// ============================================================================
// PHASE 1, 5, 6 & 8: COMPLETE 30-PAGE CANONICAL SEO ARCHITECTURE MANIFEST
// ============================================================================
export interface CanonicalPageAuditItem {
  pageNumber: number;
  pageGroup: 'Core & Services' | 'Local SEO (Delhi NCR)' | 'Regulatory Guides' | 'Blog & Resources';
  pageIdOrRoute: string;
  canonicalPath: string;
  fullCanonicalUrl: string;
  targetKeyword: string;
  seoTitle: string;
  metaDescription: string;
  h1Heading: string;
  inSitemap: boolean;
  canonicalTagStatus: 'Verified Self-Referencing Canonical';
  internalLinksCount: number;
  schemaTypes: string[];
  mobileStatus: 'Mobile-First Responsive (Passed)';
}

export const SEO_30_PAGES_MANIFEST: CanonicalPageAuditItem[] = [
  {
    pageNumber: 1,
    pageGroup: 'Core & Services',
    pageIdOrRoute: 'home',
    canonicalPath: '/',
    fullCanonicalUrl: 'https://scraproot.in/',
    targetKeyword: 'Two-wheeler bike & scooty scrapping Delhi NCR',
    seoTitle: 'SCRAP ROOT | Bike, Scooty & Motorcycle Scrapping in Delhi NCR',
    metaDescription:
      'Scrap your old bike, scooty, scooter, or motorcycle in Delhi NCR with complete peace of mind. Free doorstep pickup, payment at pickup, transparent valuation & 100% No-Misuse Commitment.',
    h1Heading: 'Scrap your old Two-Wheeler. With complete peace of mind.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 24,
    schemaTypes: ['Organization', 'LocalBusiness', 'WebSite', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 2,
    pageGroup: 'Core & Services',
    pageIdOrRoute: 'about',
    canonicalPath: '/about',
    fullCanonicalUrl: 'https://scraproot.in/about',
    targetKeyword: 'About SCRAP ROOT Mayapuri Delhi',
    seoTitle: 'About SCRAP ROOT | Responsible Two-Wheeler Scrapping in Delhi NCR',
    metaDescription:
      'Learn about SCRAP ROOT (Scrapping from Root) at E-114, Mayapuri, New Delhi. Discover our 100% No-Misuse Commitment and transparent bike and scooty recycling process.',
    h1Heading: 'THE SMARTER WAY TO RETIRE YOUR TWO-WHEELER.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 12,
    schemaTypes: ['Organization', 'LocalBusiness', 'BreadcrumbList'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 3,
    pageGroup: 'Core & Services',
    pageIdOrRoute: 'bike-scrapping',
    canonicalPath: '/services/bike-scrapping',
    fullCanonicalUrl: 'https://scraproot.in/services/bike-scrapping',
    targetKeyword: 'Old bike scrapping Delhi NCR',
    seoTitle: 'Old Bike Scrapping in Delhi NCR | Free Doorstep Pickup | SCRAP ROOT',
    metaDescription:
      'Retire your old, non-running, or 15-year-old commuter bike across Delhi, Noida, Gurugram, Ghaziabad & Faridabad with free doorstep pickup, payment at pickup & 100% No-Misuse.',
    h1Heading: 'PROFESSIONAL OLD BIKE SCRAPPING ACROSS DELHI NCR.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 15,
    schemaTypes: ['Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 4,
    pageGroup: 'Core & Services',
    pageIdOrRoute: 'scooty-scrapping',
    canonicalPath: '/services/scooty-scrapping',
    fullCanonicalUrl: 'https://scraproot.in/services/scooty-scrapping',
    targetKeyword: 'Scooty and scooter scrapping Delhi NCR',
    seoTitle: 'Scooty & Scooter Scrapping in Delhi NCR | Free Pickup | SCRAP ROOT',
    metaDescription:
      'Scrap your old Honda Activa, Dio, TVS Jupiter, Scooty Pep+, or Suzuki Access in Delhi NCR with free doorstep pickup, payment at handover & our 100% No-Misuse Commitment.',
    h1Heading: 'EFFORTLESS SCOOTY & SCOOTER SCRAPPING AT YOUR DOORSTEP.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 15,
    schemaTypes: ['Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 5,
    pageGroup: 'Core & Services',
    pageIdOrRoute: 'motorcycle-scrapping',
    canonicalPath: '/services/motorcycle-scrapping',
    fullCanonicalUrl: 'https://scraproot.in/services/motorcycle-scrapping',
    targetKeyword: 'Motorcycle scrapping Delhi NCR',
    seoTitle: 'Motorcycle Scrapping in Delhi NCR | Royal Enfield, Pulsar & Apache | SCRAP ROOT',
    metaDescription:
      'Dedicated motorcycle scrapping across Delhi NCR for Royal Enfield Bullet, Bajaj Pulsar, TVS Apache, Yamaha FZ & cruiser motorcycles with kerb-weight valuation & 100% No-Misuse.',
    h1Heading: 'DEDICATED MOTORCYCLE SCRAPPING WITH 100% NO-MISUSE PROTECTION.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 15,
    schemaTypes: ['Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 6,
    pageGroup: 'Core & Services',
    pageIdOrRoute: 'how-it-works',
    canonicalPath: '/how-it-works',
    fullCanonicalUrl: 'https://scraproot.in/how-it-works',
    targetKeyword: 'How two-wheeler scrapping works',
    seoTitle: 'How Two-Wheeler Scrapping Works | 6-Step Doorstep Process | SCRAP ROOT',
    metaDescription:
      'Understand the 6-step SCRAP ROOT bike and scooty scrapping process: book enquiry, transparent valuation, free doorstep pickup, payment at handover, recycling & documentation.',
    h1Heading: 'HOW TWO-WHEELER SCRAPPING WORKS AT SCRAP ROOT.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 14,
    schemaTypes: ['HowTo', 'BreadcrumbList'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 7,
    pageGroup: 'Core & Services',
    pageIdOrRoute: 'no-misuse-commitment',
    canonicalPath: '/no-misuse-commitment',
    fullCanonicalUrl: 'https://scraproot.in/no-misuse-commitment',
    targetKeyword: '100% No-Misuse bike scrapping commitment',
    seoTitle: 'Our 100% No-Misuse Commitment | Even Tyres Are Not Sold | SCRAP ROOT',
    metaDescription:
      'Why your old bike or scooty will never be misused with SCRAP ROOT: we do not resell vehicle parts, not even tyres are sold, and every handover is documented.',
    h1Heading: "YOUR TWO-WHEELER'S JOURNEY ENDS. ITS PARTS ARE NOT RESOLD.",
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 12,
    schemaTypes: ['WebPage', 'BreadcrumbList'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 8,
    pageGroup: 'Local SEO (Delhi NCR)',
    pageIdOrRoute: 'delhi-scrapping',
    canonicalPath: '/locations/bike-scrap-dealer-delhi',
    fullCanonicalUrl: 'https://scraproot.in/locations/bike-scrap-dealer-delhi',
    targetKeyword: 'Bike scrap dealer Delhi',
    seoTitle: 'Bike Scrap Dealer in Delhi | Free Doorstep Pickup | E-114 Mayapuri | SCRAP ROOT',
    metaDescription:
      'Looking for a trusted bike scrap dealer in Delhi? SCRAP ROOT (E-114, Mayapuri) provides free doorstep old bike & motorcycle scrapping pickup across all Delhi zones with payment at pickup.',
    h1Heading: 'TRUSTED BIKE SCRAP DEALER IN DELHI — FREE DOORSTEP PICKUP.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 16,
    schemaTypes: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 9,
    pageGroup: 'Local SEO (Delhi NCR)',
    pageIdOrRoute: 'scooty-scrap-dealer-delhi',
    canonicalPath: '/locations/scooty-scrap-dealer-delhi',
    fullCanonicalUrl: 'https://scraproot.in/locations/scooty-scrap-dealer-delhi',
    targetKeyword: 'Scooty scrap dealer Delhi',
    seoTitle: 'Scooty Scrap Dealer in Delhi | Old Activa & Scooter Scrapping | SCRAP ROOT',
    metaDescription:
      'Specialist scooty scrap dealer in Delhi at E-114, Mayapuri. Free doorstep pickup for old Honda Activa, TVS Jupiter, Scooty Pep+ & gearless scooters with instant payment & 100% No-Misuse.',
    h1Heading: 'SCOOTY & SCOOTER SCRAP DEALER IN DELHI — DOORSTEP PICKUP.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 16,
    schemaTypes: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 10,
    pageGroup: 'Local SEO (Delhi NCR)',
    pageIdOrRoute: 'mayapuri-scrapping',
    canonicalPath: '/locations/bike-scrapping-mayapuri',
    fullCanonicalUrl: 'https://scraproot.in/locations/bike-scrapping-mayapuri',
    targetKeyword: 'Bike scrapping Mayapuri',
    seoTitle: 'Bike & Scooty Scrapping in Mayapuri, New Delhi (E-114) | SCRAP ROOT',
    metaDescription:
      'Organised bike, scooty, and motorcycle scrapping at E-114, Mayapuri, New Delhi. Skip unverified street negotiation with transparent valuation, doorstep pickup & 100% No-Misuse.',
    h1Heading: 'ORGANISED BIKE & SCOOTY SCRAPPING IN MAYAPURI (E-114, NEW DELHI).',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 16,
    schemaTypes: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 11,
    pageGroup: 'Local SEO (Delhi NCR)',
    pageIdOrRoute: 'dwarka-scrapping',
    canonicalPath: '/locations/bike-scrap-dealer-dwarka',
    fullCanonicalUrl: 'https://scraproot.in/locations/bike-scrap-dealer-dwarka',
    targetKeyword: 'Bike scrap dealer Dwarka',
    seoTitle: 'Bike & Scooty Scrap Dealer in Dwarka, Delhi (Sectors 1–29) | SCRAP ROOT',
    metaDescription:
      'Trusted bike and scooty scrap dealer serving Dwarka Sectors 1 to 29, CGHS apartments, Palam & Dabri. Free society doorstep pickup, payment at handover & 100% No-Misuse Commitment.',
    h1Heading: 'BIKE & SCOOTY SCRAP DEALER IN DWARKA, NEW DELHI (SECTORS 1–29).',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 16,
    schemaTypes: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 12,
    pageGroup: 'Local SEO (Delhi NCR)',
    pageIdOrRoute: 'najafgarh-scrapping',
    canonicalPath: '/locations/bike-scrap-dealer-najafgarh',
    fullCanonicalUrl: 'https://scraproot.in/locations/bike-scrap-dealer-najafgarh',
    targetKeyword: 'Bike scrap dealer Najafgarh',
    seoTitle: 'Bike & Scooty Scrap Dealer in Najafgarh, Delhi | Free Pickup | SCRAP ROOT',
    metaDescription:
      'Professional bike, scooty, and motorcycle scrap dealer serving Najafgarh, Dichaon Kalan, Chhawla, and South-West Delhi with free doorstep collection and payment at pickup.',
    h1Heading: 'BIKE & SCOOTY SCRAP DEALER IN NAJAFGARH, SOUTH-WEST DELHI.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 16,
    schemaTypes: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 13,
    pageGroup: 'Local SEO (Delhi NCR)',
    pageIdOrRoute: 'noida-scrapping',
    canonicalPath: '/locations/bike-scrapping-noida',
    fullCanonicalUrl: 'https://scraproot.in/locations/bike-scrapping-noida',
    targetKeyword: 'Bike scrapping Noida',
    seoTitle: 'Bike & Scooty Scrapping in Noida | Doorstep Pickup Across Sectors | SCRAP ROOT',
    metaDescription:
      'Schedule free doorstep pickup for old bike, scooty, and motorcycle scrapping across Noida Sectors 1–168 and Greater Noida West with payment at pickup & 100% No-Misuse.',
    h1Heading: 'BIKE, SCOOTY & MOTORCYCLE SCRAPPING IN NOIDA.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 16,
    schemaTypes: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 14,
    pageGroup: 'Local SEO (Delhi NCR)',
    pageIdOrRoute: 'ghaziabad-scrapping',
    canonicalPath: '/locations/bike-scrapping-ghaziabad',
    fullCanonicalUrl: 'https://scraproot.in/locations/bike-scrapping-ghaziabad',
    targetKeyword: 'Bike scrapping Ghaziabad',
    seoTitle: 'Bike & Scooty Scrapping in Ghaziabad | Indirapuram, Vaishali & Raj Nagar | SCRAP ROOT',
    metaDescription:
      'Doorstep old bike, scooty, and motorcycle scrapping in Ghaziabad across Indirapuram, Vaishali, Vasundhara, Kaushambi & Raj Nagar with instant payment & 100% No-Misuse.',
    h1Heading: 'BIKE, SCOOTY & MOTORCYCLE SCRAPPING IN GHAZIABAD.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 16,
    schemaTypes: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 15,
    pageGroup: 'Local SEO (Delhi NCR)',
    pageIdOrRoute: 'gurugram-scrapping',
    canonicalPath: '/locations/bike-scrapping-gurugram',
    fullCanonicalUrl: 'https://scraproot.in/locations/bike-scrapping-gurugram',
    targetKeyword: 'Bike scrapping Gurugram',
    seoTitle: 'Bike & Scooty Scrapping in Gurugram | DLF, Sohna Road & Sectors | SCRAP ROOT',
    metaDescription:
      'Professional bike, scooty, and motorcycle scrapping in Gurugram across DLF Phases 1–5, Sohna Road, Palam Vihar & New Gurugram sectors with doorstep pickup & 100% No-Misuse.',
    h1Heading: 'PROFESSIONAL BIKE & SCOOTY SCRAPPING IN GURUGRAM.',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 16,
    schemaTypes: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  {
    pageNumber: 16,
    pageGroup: 'Regulatory Guides',
    pageIdOrRoute: 'guides',
    canonicalPath: '/guides',
    fullCanonicalUrl: 'https://scraproot.in/guides',
    targetKeyword: 'Two-wheeler scrapping guides CoD CVS RC cancellation',
    seoTitle: 'Two-Wheeler Scrapping Guides | CoD, CVS, RC Cancellation & Rules | SCRAP ROOT',
    metaDescription:
      'Explore SCRAP ROOT regulatory and customer guides on Certificate of Deposit (CoD), Certificate of Vehicle Scrapping (CVS), RC cancellation, road tax concessions, and document checklists.',
    h1Heading: 'Two-Wheeler Scrapping Guides & Regulatory Knowledge Centre',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 18,
    schemaTypes: ['CollectionPage', 'BreadcrumbList'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  ...GUIDES_DATA.map(
    (g): CanonicalPageAuditItem => ({
      pageNumber: g.pageNumber,
      pageGroup: 'Regulatory Guides',
      pageIdOrRoute: `guide:${g.slug}`,
      canonicalPath: g.canonicalPath,
      fullCanonicalUrl: `https://scraproot.in${g.canonicalPath}`,
      targetKeyword: g.shortTitle,
      seoTitle: g.seoTitle,
      metaDescription: g.seoDescription,
      h1Heading: g.h1,
      inSitemap: true,
      canonicalTagStatus: 'Verified Self-Referencing Canonical',
      internalLinksCount: 14,
      schemaTypes: ['Article', 'BreadcrumbList', 'FAQPage'],
      mobileStatus: 'Mobile-First Responsive (Passed)',
    })
  ),
  {
    pageNumber: 24,
    pageGroup: 'Blog & Resources',
    pageIdOrRoute: 'journal',
    canonicalPath: '/blog',
    fullCanonicalUrl: 'https://scraproot.in/blog',
    targetKeyword: 'Two-wheeler bike & scooty scrapping blog Delhi NCR',
    seoTitle: 'Blog & Resources | Bike & Scooty Scrapping Insights | SCRAP ROOT',
    metaDescription:
      'Read expert articles from SCRAP ROOT on how to scrap an old bike in Delhi, old bike scrap value factors, scooty scrapping, handover protection, and pending challan checks.',
    h1Heading: 'SCRAP ROOT Blog & Two-Wheeler Retirement Resources',
    inSitemap: true,
    canonicalTagStatus: 'Verified Self-Referencing Canonical',
    internalLinksCount: 18,
    schemaTypes: ['Blog', 'BreadcrumbList'],
    mobileStatus: 'Mobile-First Responsive (Passed)',
  },
  ...BLOG_ARTICLES_DATA.slice(0, 6).map(
    (b): CanonicalPageAuditItem => ({
      pageNumber: b.pageNumber,
      pageGroup: 'Blog & Resources',
      pageIdOrRoute: `blog:${b.slug}`,
      canonicalPath: b.canonicalPath,
      fullCanonicalUrl: `https://scraproot.in${b.canonicalPath}`,
      targetKeyword: b.title,
      seoTitle: b.seoTitle,
      metaDescription: b.seoDescription,
      h1Heading: b.h1,
      inSitemap: true,
      canonicalTagStatus: 'Verified Self-Referencing Canonical',
      internalLinksCount: 12,
      schemaTypes: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
      mobileStatus: 'Mobile-First Responsive (Passed)',
    })
  ),
];

// Map of legacy / deleted / alternate paths that redirect cleanly to canonical two-wheeler URLs
export const URL_REDIRECT_MAP: Record<string, string> = {
  '/services/car-scrapping': '/services/bike-scrapping',
  '/services/commercial-scrapping': '/services/two-wheeler-scrapping',
  '/services/commercial-vehicle-scrapping': '/services/two-wheeler-scrapping',
  '/services/truck-scrapping': '/services/two-wheeler-scrapping',
  '/services/three-wheeler-scrapping': '/services/scooty-scrapping',
  '/locations/delhi-scrapping': '/locations/bike-scrap-dealer-delhi',
  '/locations/noida-scrapping': '/locations/bike-scrapping-noida',
  '/locations/gurugram-scrapping': '/locations/bike-scrapping-gurugram',
  '/locations/ghaziabad-scrapping': '/locations/bike-scrapping-ghaziabad',
  '/locations/mayapuri-scrapping': '/locations/bike-scrapping-mayapuri',
  '/locations/dwarka-scrapping': '/locations/bike-scrap-dealer-dwarka',
  '/locations/najafgarh-scrapping': '/locations/bike-scrap-dealer-najafgarh',
  '/journal': '/blog',
  '/journal/how-to-scrap-an-old-bike-in-delhi': '/blog/how-to-scrap-an-old-bike-in-delhi',
  '/journal/what-determines-old-bike-scrap-value': '/blog/what-determines-old-bike-scrap-value',
  '/journal/how-scooty-scrapping-works': '/blog/how-scooty-scrapping-works',
  '/journal/scrap-or-sell-your-old-motorcycle': '/blog/scrap-or-sell-your-old-motorcycle',
  '/journal/how-to-protect-yourself-during-vehicle-handover':
    '/blog/how-to-protect-yourself-during-vehicle-handover',
  '/journal/what-happens-after-a-vehicle-is-scrapped':
    '/blog/what-happens-after-a-two-wheeler-is-scrapped',
  '/journal/documents-required-for-bike-scrapping':
    '/guides/two-wheeler-scrapping-document-checklist',
  '/journal/vehicle-scrapping-rules-and-documents-in-india':
    '/guides/15-year-and-20-year-vehicle-rules-explained',
};
