// ============================================================================
// SCRAP ROOT — UNIQUE ORIGINAL EDITORIAL CONTENT FOR 23 BLOG ARTICLES
// Eliminates boilerplate repetition across /blog/:slug pages with practical,
// topic-specific Delhi NCR two-wheeler scrapping guidance.
// ============================================================================

export interface UniqueBlogContentOverride {
  seoDescription: string;
  excerpt: string;
  sectionBodies: Array<{
    paragraphs: string[];
    bullets: string[];
  }>;
  faqs: Array<{ q: string; a: string }>;
}

export const UNIQUE_BLOG_CONTENT_MAP: Record<string, UniqueBlogContentOverride> = {
  'scooty-scrap-price-guide': {
    seoDescription:
      'Learn what drives old scooty scrap prices in Delhi NCR: metal vs fibre body panels, CVT engine completeness, battery presence, and free pickup.',
    excerpt:
      'Understand how metal-body vs fibre-panel construction, CVT engine condition, and missing parts determine a fair old scooty scrap quote in Delhi NCR.',
    sectionBodies: [
      {
        paragraphs: [
          'Not all gearless scooters carry the same recoverable material weight. Early metal-body models like Honda Activa 3G/4G/5G and TVS Jupiter contain significantly more sheet steel than lighter fibre-bodied models such as Honda Dio or TVS Scooty Pep+.',
          'At SCRAP ROOT, valuation starts with the verified dry kerb weight of your specific scooter variant rather than a vague flat rate quoted blindly over the phone.',
        ],
        bullets: [
          'Metal-panel scooters typically yield higher ferrous steel recovery than ABS/fibre-body scooters.',
          'Rust through floorboard plates or missing side panels is assessed transparently before pickup.',
          'Cosmetic paint fade or seat tears do not penalize raw metal scrap value.',
        ],
      },
      {
        paragraphs: [
          'The single highest-value assembly inside any old scooty is the cast-aluminium CVT engine casing, stator copper winding, and front/rear wheel hubs. A scooter with an intact engine and battery always commands a stronger scrap offer than a stripped shell.',
          'Even if the engine is seized, kick-jammed, or fails to start after years in storage, the aluminium alloy and copper mass inside remains 100% recoverable.',
        ],
        bullets: [
          'Intact CVT crankcases and cylinder heads retain full cast-aluminium recovery weight.',
          'Presence of the 12V lead-acid battery and original exhaust muffler adds measurable value.',
          'Always disclose missing wheels, battery, or engine internals upfront for an exact offer.',
        ],
      },
      {
        paragraphs: [
          'Many informal scrap dealers quote an inflated figure on the phone and then deduct ₹500–₹1,200 at your doorstep for loading labour or tempo charges. SCRAP ROOT includes free doorstep pickup within our confirmed Delhi NCR service zones.',
          'Your agreed scrap offer is transferred via UPI or bank transfer at your doorstep before the scooter is rolled onto our pickup vehicle.',
        ],
        bullets: [
          'Zero loading or towing deductions across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
          'Written Vehicle Handover Acknowledgement issued on the spot with chassis and engine numbers.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a non-starting scooty get a lower scrap price than a running scooty?',
        a: 'No. Because SCRAP ROOT recycles vehicles for raw materials rather than reselling them, a seized engine or dead battery does not reduce metal weight value as long as the core parts are intact.',
      },
      {
        q: 'Why does an old Honda Activa fetch more than a fibre-body scooter?',
        a: 'Older Activa generations use heavier steel side panels and floorboard structures (~108–112 kg kerb weight) compared to lightweight fibre-body scooters (~93–98 kg).',
      },
    ],
  },

  'two-wheeler-scrapping-document-checklist': {
    seoDescription:
      'Complete document checklist for bike and scooty scrapping in Delhi NCR: original RC, owner ID, bank NOC for financed vehicles, and handover records.',
    excerpt:
      'Prepare the exact ownership documents required before handing over your old bike or scooty in Delhi NCR, including hypothecation NOC and lost-RC rules.',
    sectionBodies: [
      {
        paragraphs: [
          'Legitimate two-wheeler scrapping always starts with verifiable ownership. At the time of physical doorstep pickup, keep the original Registration Certificate (RC) and one self-attested government photo ID (PAN card, Driving Licence, or masked Aadhaar) of the registered owner ready for verification.',
          'Never send sensitive Aadhaar copies or OTPs to unknown callers during initial price enquiries. SCRAP ROOT only verifies ownership documents in person when executing the signed Vehicle Handover Acknowledgement.',
        ],
        bullets: [
          'Original smart-card or paper RC matching the stamped chassis and engine number on the frame.',
          'Self-attested photo ID of the registered owner (or authorization letter if represented by family).',
          'Owner mobile number for UPI/bank payment confirmation and handover receipt copy.',
        ],
      },
      {
        paragraphs: [
          'Special registration situations require extra steps before handover. If your RC still shows active bank hypothecation, you must confirm loan closure and hold a bank NOC (Form 35). If the physical RC is lost, digital Parivahan/mParivahan records and a police lost-document report may be required depending on RTO norms.',
          'For vehicles registered in the name of a deceased family member, a copy of the death certificate and legal heir identity documentation are reviewed so custody transfer stays legally documented.',
        ],
        bullets: [
          'Active bank loan on RC: must be closed with lender NOC before scrapping.',
          'Lost physical RC: verify digital record on mParivahan and confirm applicable loss-report steps with our desk.',
          'Always double-check current Delhi/UP/Haryana RTO requirements via official Parivahan portals.',
        ],
      },
      {
        paragraphs: [
          'Two-wheeler owners often confuse the pickup receipt with statutory government certificates. At doorstep collection, SCRAP ROOT issues a signed Vehicle Handover Acknowledgement confirming transfer of custody and our 100% No-Misuse Commitment.',
          'Where statutory Certificate of Deposit (CoD) and Certificate of Vehicle Scrapping (CVS) are required for formal VAHAN deregistration or road-tax rebates, those are issued strictly through designated authorised RVSF channels subject to vehicle eligibility.',
        ],
        bullets: [
          'Vehicle Handover Acknowledgement: issued immediately at pickup by SCRAP ROOT.',
          'Optional dismantling/chassis-cut video proof: available on request for peace of mind.',
          'Statutory CoD / CVS: subject to official RVSF channel eligibility and VAHAN records.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I upload my Aadhaar or RC photo online just to get a scrap quote?',
        a: 'No. Our 4-field estimate form only asks for your vehicle name, mobile number, name, and city. Original documents are verified safely at doorstep handover.',
      },
      {
        q: 'Can I scrap a bike if my bank loan was paid off years ago but HP is still printed on the RC?',
        a: 'Yes, once loan closure is confirmed with your financier NOC or closure letter. Inform our team during booking so we guide you cleanly.',
      },
    ],
  },

  'can-you-scrap-a-non-running-bike': {
    seoDescription:
      'Yes, you can scrap a non-running, rusted, or flat-tyre bike in Delhi NCR. SCRAP ROOT offers free doorstep loading and on-the-spot payment.',
    excerpt:
      'Engine seized, battery dead, or tyres jammed? Learn how SCRAP ROOT picks up non-running bikes from basements and narrow lanes across Delhi NCR for free.',
    sectionBodies: [
      {
        paragraphs: [
          'Many owners delay retiring a long-parked motorcycle because they assume they must spend ₹1,500–₹3,000 repairing the battery, clutch cable, or tyres first. In reality, spending money to make a scrap bike startable is pure financial loss.',
          'Because SCRAP ROOT dismantles vehicles strictly for metal and material recycling under our 100% No-Misuse Commitment, a seized piston, rusted chain, or dead wiring harness does not lower the steel and aluminium weight of your motorcycle.',
        ],
        bullets: [
          'Do not waste money on new tyres, batteries, or mechanic servicing before scrapping.',
          'Seized engines and jammed kick levers retain 100% of their aluminium and steel recovery value.',
          'Only missing heavy components (like a removed engine block or missing wheels) affect weight valuation.',
        ],
      },
      {
        paragraphs: [
          'Extracting a 115 kg commuter bike or 190 kg Royal Enfield with flat tyres from a multi-level basement in Noida, Dwarka, or Gurugram requires two trained handlers and portable wheel dollies or loading ramps.',
          'When scheduling your slot, simply tell our desk if the wheels are locked or if the bike is in basement/stilt parking so we dispatch the right loading equipment on the first visit.',
        ],
        bullets: [
          'Equipped pickup vans with folding ramps and wheel-skid support for locked brakes.',
          'Smooth security-gate and MyGate entry coordination for RWAs and high-rise apartments.',
          'Careful handling so apartment floors and neighbouring parked cars remain untouched.',
        ],
      },
      {
        paragraphs: [
          'Within our confirmed Delhi NCR service areas (Delhi, Najafgarh, Dwarka, Uttam Nagar, Mayapuri, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad), pickup is completely free even for non-running two-wheelers.',
          'Payment is settled immediately via UPI or bank transfer at your parking spot before our team loads the vehicle.',
        ],
        bullets: [
          'Zero surprise towing fees or basement extraction deductions.',
          'Signed Vehicle Handover Acknowledgement handed over before departure.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What if both tyres are completely flat and the brakes are jammed shut?',
        a: 'No problem. Mention jammed wheels when booking so our two-person pickup team arrives with loading skids and ramps at no extra cost.',
      },
      {
        q: 'Will I need to push the bike out to the main road myself?',
        a: 'No. Our pickup crew retrieves the bike directly from your home porch, colony lane, or society stilt/basement parking.',
      },
    ],
  },

  'can-you-scrap-an-accident-damaged-scooty': {
    seoDescription:
      'Scrap an accident-damaged or bent-chassis scooty in Delhi NCR with SCRAP ROOT. Free pickup, honest material valuation, and safe documentation.',
    excerpt:
      'When front forks bend or repair bills exceed a scooter’s market worth, learn how to scrap an accident-damaged scooty safely in Delhi NCR.',
    sectionBodies: [
      {
        paragraphs: [
          'After a major front-end impact, straightening a twisted scooter chassis, replacing bent telescopic forks, and rebuilding cracked CVT casings often costs more than the resale value of a 7-to-12-year-old scooty—and still leaves permanent alignment hazards.',
          'Retiring an unsafe accident-damaged scooter ensures it is never patched up cheaply and resold to an unsuspecting buyer on the used market.',
        ],
        bullets: [
          'Bent steering columns and cracked main frames compromise braking stability permanently.',
          'Scrapping recovers honest metal/alloy value immediately without endless workshop delays.',
        ],
      },
      {
        paragraphs: [
          'If your scooty has active comprehensive insurance and your insurer declares a Total Loss (CTL), confirm with your insurance surveyor whether the insurer retains salvage or allows owner-retained salvage disposal before booking scrap pickup.',
          'For third-party-only policies or uninsured older scooters, the registered owner can directly schedule doorstep scrapping once any police accident formalities (if applicable) are closed.',
        ],
        bullets: [
          'Comprehensive claim pending? Confirm salvage release in writing with your insurer first.',
          'No pending police seizure or court hold? Ready for direct doorstep valuation and pickup.',
        ],
      },
      {
        paragraphs: [
          'Before our team collects an accident-damaged scooty, we inspect the readable chassis and engine numbers stamped on the frame against the original RC and owner photo ID so the handover record is 100% verifiable.',
          'Even if body panels are shattered or detached, keep all broken metal/engine pieces together so they are counted toward your total valuation.',
        ],
        bullets: [
          'Keep detached silencers, wheels, and batteries alongside the scooter during inspection.',
          'Instant UPI/bank payment at your doorstep plus signed Handover Acknowledgement.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can you pick up a damaged scooty directly from a local repair workshop?',
        a: 'Yes, provided the registered owner is present (or authorizes the handover with matching original RC and ID) and workshop dues are settled.',
      },
      {
        q: 'Are bent alloys or cracked body panels accepted?',
        a: 'Yes. We accept scooters in any damaged or non-running condition, subject to clean ownership verification.',
      },
    ],
  },

  'why-responsible-bike-recycling-matters': {
    seoDescription:
      'Why responsible bike recycling matters in Delhi NCR: safe engine oil & battery depollution, zero part misuse, and circular steel/aluminium recovery.',
    excerpt:
      'Discover how organised two-wheeler recycling protects Delhi NCR groundwater from oil and battery acid while keeping unsafe second-hand parts off the road.',
    sectionBodies: [
      {
        paragraphs: [
          'Every end-of-life bike or scooty contains hazardous fluids and materials: degraded engine oil, fork hydraulic oil, residual petrol, brake fluid, and a lead-acid battery. When dismantled on open roadside dirt, these toxins seep directly into urban soil and drains.',
          'Structured recycling begins with dry depollution—draining fluids into sealed containment drums and isolating batteries before any mechanical dismantling starts.',
        ],
        bullets: [
          'Controlled draining of engine oil, gear oil, brake fluid, and residual fuel.',
          'Lead-acid batteries segregated for authorised smelter recycling instead of landfill dumping.',
        ],
      },
      {
        paragraphs: [
          'Informal roadside dismantling fuels a dangerous secondary market: worn tyres with compromised sidewalls, fatigued brake drums, and unverified engine blocks are cleaned up and resold onto other two-wheelers—often creating road safety risks and legal headaches for the original owner.',
          'SCRAP ROOT operates on a clear 100% No-Misuse Commitment: we do not resell vehicle parts — not even tyres.',
        ],
        bullets: [
          'No engines, chassis frames, body panels, or used tyres re-enter the second-hand market.',
          'Permanent frame decommissioning protects the former owner’s registration identity.',
        ],
      },
      {
        paragraphs: [
          'Over 75% of an average motorcycle or metal-body scooter consists of recyclable ferrous steel, cast aluminium, and copper wiring. Recycling scrap steel and aluminium consumes dramatically less energy than smelting virgin ore.',
          'By choosing organised scrapping from E-114, Mayapuri, Delhi NCR riders turn idle parking clutter into clean industrial raw material.',
        ],
        bullets: [
          'Steel frames, tanks, and exhausts routed to ferrous recycling streams.',
          'Aluminium engine blocks and alloy wheels sorted cleanly for non-ferrous recovery.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What happens to the old tyres and plastic panels of my scrapped bike?',
        a: 'Tyres are never resold for road use; rubber and segregated plastics are routed to material recycling channels rather than second-hand shops.',
      },
      {
        q: 'Can I request visual proof that my bike was dismantled responsibly?',
        a: 'Yes. You can request dismantling confirmation or video proof from our desk after handover.',
      },
    ],
  },

  'how-doorstep-bike-pickup-works': {
    seoDescription:
      'See how SCRAP ROOT doorstep bike scrap pickup works in 3 simple steps: 4-field valuation, pre-dispatch offer agreement, on-site check & instant payment.',
    excerpt:
      'From submitting our compact 4-field form to receiving on-the-spot UPI payment and a signed handover record, see every step of doorstep bike pickup.',
    sectionBodies: [
      {
        paragraphs: [
          'Booking a two-wheeler pickup takes under 30 seconds. Simply enter four details in our enquiry card: Vehicle Name (e.g., Honda Activa or Hero Splendor), 10-digit Mobile Number, Your Name, and Location/City.',
          'We deliberately avoid long 15-field forms or requesting sensitive identity documents online so you get a fast, privacy-respecting callback or WhatsApp response.',
        ],
        bullets: [
          'Only 4 fields required: Vehicle Name, Mobile Number, Name, and City/Locality.',
          'Direct WhatsApp option (+91 85069 25495) if you prefer sharing bike photos right away.',
        ],
      },
      {
        paragraphs: [
          'Our Mayapuri valuation desk reviews your model, approximate age, physical completeness, and document status, then shares a clear scrap offer before any pickup vehicle is dispatched.',
          'There is zero obligation to book—we schedule a convenient time window only after you approve the estimate.',
        ],
        bullets: [
          'Transparent offer communicated upfront before dispatch.',
          'Flexible morning, afternoon, or weekend slots across Delhi NCR.',
        ],
      },
      {
        paragraphs: [
          'At your doorstep, our team verifies the stamped chassis and engine numbers against your original RC and photo ID, transfers the agreed amount via instant UPI or bank transfer, and hands you a signed Vehicle Handover Acknowledgement.',
          'Only after you confirm payment receipt does our crew load the two-wheeler onto the pickup van.',
        ],
        bullets: [
          'Instant payment completed before the vehicle leaves your gate.',
          'Written handover record documenting timestamp, vehicle numbers, and No-Misuse pledge.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does the actual doorstep visit take?',
        a: 'Most doorstep inspections, UPI payments, handover acknowledgements, and loading are completed within 15 to 25 minutes.',
      },
      {
        q: 'Do I have to pay anything if I decline the final offer on site?',
        a: 'No. If the vehicle condition matches what was described, our offer stays unchanged; if anything differs, you are never forced to hand over your vehicle.',
      },
    ],
  },

  'old-honda-activa-scrapping-guide': {
    seoDescription:
      'Scrap your old Honda Activa (1G, 2G, 3G, 4G, 5G) in Delhi NCR. Understand metal-body kerb weight valuation, doorstep pickup & instant payment.',
    excerpt:
      'Retiring a 15-year-old Honda Activa in Delhi NCR? Learn why older metal-body Activas hold strong scrap value and how free doorstep pickup works.',
    sectionBodies: [
      {
        paragraphs: [
          'First-generation through 5G Honda Activa scooters are among the most common end-of-life two-wheelers across Delhi NCR colonies. Unlike plastic-bodied competitors, classic Activa models feature stamped steel side cowls, floorboard channels, and a sturdy steel chassis weighing roughly 108–112 kg.',
          'Because scrap value tracks recoverable steel and aluminium weight, an intact older Activa consistently achieves strong material valuation.',
        ],
        bullets: [
          'Steel side body panels and heavy tubular underbone frame drive strong ferrous recovery.',
          '109cc/124cc cast-aluminium CVT engine block adds high-grade non-ferrous value.',
        ],
      },
      {
        paragraphs: [
          'Long-parked Activas frequently suffer from seized rear drum brakes, rusted center stands, and punctured tubed tyres. Attempting to ride or tow a 15-year-old Activa to Mayapuri risks traffic challans and mechanical failure.',
          'SCRAP ROOT dispatches pickup teams equipped to lift jammed Activas cleanly out of residential lanes and society stilt parking at zero cost.',
        ],
        bullets: [
          'Free doorstep loading across Delhi, Dwarka, Najafgarh, Uttam Nagar, Noida, Gurugram, Ghaziabad & Faridabad.',
          'No towing fees deducted from your agreed Activa scrap offer.',
        ],
      },
      {
        paragraphs: [
          'Because Activa spare panels, headlights, and engines are heavily sought after in informal repair markets, handing your old scooter to an unverified scrapper creates a real risk of illegal part reuse or frame re-stamping.',
          'With SCRAP ROOT’s 100% No-Misuse Commitment, your Activa’s panels, engine, and even tyres are never resold—and you receive a signed Handover Acknowledgement on the spot.',
        ],
        bullets: [
          'Written chassis/engine handover record issued at pickup.',
          'Optional dismantling video proof available upon request.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you scrap old 2005–2011 Honda Activa models past the 15-year Delhi limit?',
        a: 'Yes. We regularly collect 15-year-old and older Honda Activas from homes across Delhi NCR with free doorstep pickup.',
      },
      {
        q: 'What if the Activa seat lock or ignition key is lost?',
        a: 'Missing keys are fine as long as the registered owner’s RC and identity match the stamped chassis and engine numbers.',
      },
    ],
  },

  'old-hero-splendor-scrapping-guide': {
    seoDescription:
      'Scrap your old Hero Honda Splendor or Splendor Plus in Delhi NCR. Fair kerb-weight valuation, free doorstep pickup & 100% No-Misuse guarantee.',
    excerpt:
      'Own a 15+ year Hero Honda Splendor or Splendor Plus in Delhi NCR? Learn how kerb weight, steel frame recovery, and frame cutting protect you.',
    sectionBodies: [
      {
        paragraphs: [
          'Hero Honda Splendor, Splendor+, and Super Splendor bikes served Delhi NCR commuters reliably for decades, which means thousands of 2005–2012 registrations have now crossed Delhi’s 15-year petrol validity limit.',
          'Rather than risking vehicle impounding on Delhi roads or leaving a rusted bike occupying colony parking, retiring your Splendor via organised scrapping unlocks immediate value safely.',
        ],
        bullets: [
          'Accepts Hero Honda CD100, Splendor, Splendor Plus, Splendor Pro & Super Splendor.',
          'Avoids municipal towing or traffic enforcement penalties on expired 15-year registrations.',
        ],
      },
      {
        paragraphs: [
          'A complete Splendor weighs roughly 110–115 kg dry, featuring a steel tubular double-cradle frame, steel fuel tank, chrome mudguards (on older models), and the 97.2cc cast-aluminium horizontal engine.',
          'Our valuation reflects the complete ferrous steel and aluminium alloy mass—not arbitrary lowball guesses.',
        ],
        bullets: [
          'Steel fuel tank, spokes/alloys, shock absorbers, and frame assessed fairly by completeness.',
          'Intact 97.2cc engine and battery preserve full scrap value even if non-running.',
        ],
      },
      {
        paragraphs: [
          'Old Splendors are prime targets for informal buyers who secretly transport expired Delhi bikes to rural districts without transferring the RC—leaving the original Delhi owner legally exposed in case of accidents or misuse.',
          'SCRAP ROOT eliminates that danger completely through permanent chassis decommissioning and our written No-Misuse Commitment.',
        ],
        bullets: [
          'Zero rural resale or unregistered road circulation of retired Splendor motorcycles.',
          'Instant UPI/bank payment at your doorstep plus written Handover Acknowledgement.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is an older metal-mudguard Hero Honda Splendor valued fairly?',
        a: 'Yes. Older metal-fender and heavier steel-frame Splendors are evaluated honestly according to their actual complete material weight.',
      },
      {
        q: 'How soon can you pick up a Splendor in West or South-West Delhi?',
        a: 'Operating directly from E-114 Mayapuri, we offer rapid scheduled pickup across West Delhi, Dwarka, Najafgarh, Uttam Nagar, and wider Delhi NCR.',
      },
    ],
  },

  'old-bajaj-pulsar-scrapping-guide': {
    seoDescription:
      'Scrap your old Bajaj Pulsar 150, 180, 200, or 220 in Delhi NCR. Higher kerb-weight valuation (144–156 kg), free doorstep loading & instant payment.',
    excerpt:
      'Bajaj Pulsar motorcycles carry substantially heavier steel frames and DTS-i engines than 100cc commuters. See how Pulsar scrap valuation works in Delhi NCR.',
    sectionBodies: [
      {
        paragraphs: [
          'Bajaj Pulsar 150, 180, 200NS, and 220F motorcycles weigh between 144 kg and 156 kg dry—nearly 30–40 kg heavier than entry-level commuter bikes. That extra mass sits in thick steel fuel tanks, heavier perimeter/cradle frames, dual disc assemblies, and larger cast-aluminium DTS-i engine blocks.',
          'When you scrap a Pulsar with SCRAP ROOT, your offer accounts for that substantially higher ferrous and non-ferrous metal yield.',
        ],
        bullets: [
          'Covers Pulsar 135LS, 150 Classic/UG, 180, 200NS, AS200, and 220F.',
          'Heavier alloy wheels, front disc rotors, and engine crankcases increase recoverable metal value.',
        ],
      },
      {
        paragraphs: [
          'High-demand Pulsar components—DTS-i heads, digital speedometers, alloy rims, and exhaust canisters—are frequently stripped by unorganised scrap shops for illegal resale.',
          'Under SCRAP ROOT’s 100% No-Misuse Commitment, every retired Pulsar is permanently dismantled for metal recovery; no engine parts or tyres are ever resold.',
        ],
        bullets: [
          'Protects you from engine-number swaps or illicit spare-part circulation.',
          'Signed Handover Acknowledgement records your exact chassis and engine numbers.',
        ],
      },
      {
        paragraphs: [
          'Moving a 150 kg stationary Pulsar with a seized chain or flat rear tubeless tyre is physically difficult. Our pickup crew arrives with heavy-duty ramps to load the motorcycle cleanly from your driveway or apartment basement.',
          'You receive instant UPI or bank settlement at your doorstep before loading begins.',
        ],
        bullets: [
          'Free doorstep loading across Delhi, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
          'Optional dismantling video confirmation available on request.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does a Bajaj Pulsar 150 or 220 fetch more scrap value than a 100cc bike?',
        a: 'Pulsar models have 30–45 kg more kerb weight in steel frame/tank structure and larger aluminium engine assemblies, directly increasing recoverable scrap value.',
      },
      {
        q: 'Do you accept accident-damaged or fairing-broken Pulsar 220F bikes?',
        a: 'Yes. Broken plastic fairings have minimal impact on raw metal weight; we accept damaged and non-running Pulsars with valid ownership verification.',
      },
    ],
  },

  'old-tvs-jupiter-scrapping-guide': {
    seoDescription:
      'Scrap your old TVS Jupiter in Delhi NCR with SCRAP ROOT. Metal-body recovery valuation, free society pickup & instant payment at handover.',
    excerpt:
      'Retiring an old TVS Jupiter in Delhi, Noida, or Gurugram? See how its metal body panels, 12-inch alloy wheels, and CVT engine determine scrap value.',
    sectionBodies: [
      {
        paragraphs: [
          'TVS Jupiter scooters combine metal exterior body panels with a 109.7cc/124.8cc aluminium engine and 12-inch wheels (~107–109 kg kerb weight). That balanced metal construction gives older Jupiters solid material recovery value even after heavy commuter wear.',
          'Whether your Jupiter has worn CVT rollers, rusted underbody brackets, or a failed self-starter, we evaluate it transparently on complete weight and alloy content.',
        ],
        bullets: [
          'Metal side panels and steel frame provide dependable ferrous scrap weight.',
          '12-inch wheel assemblies and CVT engine casing contribute clean aluminium recovery.',
        ],
      },
      {
        paragraphs: [
          'Many TVS Jupiter owners live in gated DDA flats, CGHS societies in Dwarka, or high-rise towers in Noida, Indirapuram, and Gurugram. Our pickup drivers coordinate security gate entry smoothly and load non-running scooters quietly from stilt or basement bays.',
          'There is zero pickup fee across our confirmed Delhi NCR zones.',
        ],
        bullets: [
          'Society-friendly doorstep scheduling with advance driver call confirmation.',
          'Equipment on board for dead-battery or flat-tyre Jupiters.',
        ],
      },
      {
        paragraphs: [
          'Before loading, we verify the RC and owner ID, transfer your agreed scrap value immediately via UPI or bank transfer, and provide a signed Vehicle Handover Acknowledgement backed by our 100% No-Misuse Commitment.',
        ],
        bullets: [
          'Zero resale of Jupiter body panels, mirrors, engines, or tyres.',
          'Documentation guidance for formal RC closure / RVSF channels where applicable.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you scrap both TVS Jupiter 110 and Jupiter 125 models?',
        a: 'Yes. We scrap all TVS Jupiter variants (Base, ZX, Classic, Grande, and 125) in running or non-running condition across Delhi NCR.',
      },
    ],
  },

  'old-royal-enfield-scrapping-guide': {
    seoDescription:
      'Scrap your old Royal Enfield Bullet or Classic 350/500 in Delhi NCR. 190kg+ heavy-metal valuation, free heavy loading & permanent chassis cutting.',
    excerpt:
      'Royal Enfield Bullet and Classic models weigh 185–195 kg of heavy steel and cast aluminium. Learn how to retire your vintage or 15-year cruiser safely.',
    sectionBodies: [
      {
        paragraphs: [
          'Royal Enfield Bullet 350, Electra, Thunderbird, and Classic 350/500 motorcycles are in a class of their own for scrap valuation. Weighing 185 kg to 195+ kg with thick steel mudguards, heavy steel fuel tanks, cast-iron or UCE aluminium engine blocks, and heavy exhausts, they deliver significantly higher raw metal recovery than standard commuter bikes.',
          'SCRAP ROOT evaluates every Royal Enfield honestly based on its full heavy-cruiser kerb weight and component completeness.',
        ],
        bullets: [
          'Heavy steel chassis, mudguards, toolboxes, and tank deliver premium ferrous weight.',
          'Large 346cc/499cc engine & gearbox assemblies yield substantial aluminium/steel recovery.',
        ],
      },
      {
        paragraphs: [
          'Pushing a 192 kg stationary Bullet with deflated tyres out of a basement or courtyard is back-breaking and risky. Our pickup crew arrives prepared for heavy cruiser recovery with reinforced loading ramps and tie-down straps.',
          'Pickup remains completely free across all confirmed Delhi NCR service areas.',
        ],
        bullets: [
          'Two-person heavy-motorcycle loading crew included at zero extra cost.',
          'Safe extraction from residential garages, basements, and narrow colony streets.',
        ],
      },
      {
        paragraphs: [
          'Old Royal Enfield chassis numbers and cast-iron engine crankcases are notorious targets for illegal re-stamping and black-market restoration rackets. Never hand a retired Bullet to an informal buyer without strict non-resale protection.',
          'SCRAP ROOT enforces permanent structural decommissioning and issues a signed Vehicle Handover Acknowledgement recording your stamped chassis and engine numbers—plus optional video proof upon request.',
        ],
        bullets: [
          'Strict 100% No-Misuse Commitment: no tanks, engines, wheels, or tyres resold.',
          'Instant UPI/bank payment at pickup before the cruiser is loaded.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you scrap old cast-iron right-side-gear Royal Enfield Bullets too?',
        a: 'Yes, provided ownership documents (RC and registered owner ID) are verified cleanly. Cast-iron Bullets are assessed fairly on their heavy metal weight.',
      },
    ],
  },

  'bike-scrapping-in-delhi-complete-guide': {
    seoDescription:
      'Complete Delhi bike scrapping guide: 15-year petrol rules, free pickup from E-114 Mayapuri HQ across all Delhi zones, spot payment & No-Misuse safety.',
    excerpt:
      'Everything Delhi two-wheeler owners need to know about 15-year petrol vehicle restrictions, doorstep pickup from Mayapuri HQ, and safe handover.',
    sectionBodies: [
      {
        paragraphs: [
          'Under Delhi NCR air-quality and end-of-life vehicle enforcement rules, petrol two-wheelers that have completed 15 years from initial registration face deregistration and impounding risk if parked on public streets or driven on Delhi roads.',
          'Always verify your exact registration expiry on the official Vahan/Parivahan portal and confirm current Delhi Transport Department notifications before making a final decision.',
        ],
        bullets: [
          '15-year-old petrol bikes and scooties parked on public roads risk municipal impounding.',
          'Voluntary organised scrapping preserves your vehicle’s scrap value and avoids towing penalties.',
        ],
      },
      {
        paragraphs: [
          'Operating directly from our verifiable headquarters at E-114, Mayapuri, New Delhi, SCRAP ROOT runs daily doorstep pickup routes across West Delhi (Mayapuri, Janakpuri, Uttam Nagar, Rajouri Garden), South-West Delhi (Dwarka, Najafgarh, Palam), South Delhi (Saket, Lajpat Nagar, Kalkaji), North Delhi (Rohini, Pitampura, Civil Lines), and East Delhi (Laxmi Nagar, Mayur Vihar).',
        ],
        bullets: [
          'Direct headquarters at E-114, Mayapuri — never an anonymous middleman.',
          'Free doorstep collection for running, rusted, or non-running bikes across Delhi.',
        ],
      },
      {
        paragraphs: [
          'At pickup, our team inspects the chassis/engine numbers against your RC, transfers payment instantly via UPI or bank transfer, and hands you a signed Vehicle Handover Acknowledgement backed by our 100% No-Misuse Commitment.',
        ],
        bullets: [
          'Instant settlement at your gate before loading.',
          'Zero resale of engines, frames, or used tyres.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I visit SCRAP ROOT in person in Mayapuri?',
        a: 'Yes, our office is at E-114, Mayapuri, New Delhi, though most customers prefer our free doorstep pickup directly from their home.',
      },
    ],
  },

  'scooty-scrapping-in-noida-complete-guide': {
    seoDescription:
      'Scrap your old scooty in Noida (Sectors 1–168 & Expressway). Free high-rise society pickup for UP16 & DL scooters, spot UPI payment & paperwork.',
    excerpt:
      'Living in a Noida high-rise with an idle UP16 or DL-registered scooty? Learn how society gate pickup, valuation, and UP documentation work.',
    sectionBodies: [
      {
        paragraphs: [
          'Noida apartments along Sectors 15–62, Sector 74–79, Sector 137, and the Noida Expressway enforce strict basement parking audits and security gate passes. Leaving an unused Activa or Jupiter in basement B2 often triggers RWA notices.',
          'SCRAP ROOT coordinates driver ID, vehicle number, and arrival windows ahead of time so society security approvals (MyGate/NoBrokerHood) take minutes.',
        ],
        bullets: [
          'Scheduled pickup across Noida Sectors 1–168 and Noida Expressway townships.',
          'Equipped to extract flat-tyre or dead-battery scooters from multi-level basements.',
        ],
      },
      {
        paragraphs: [
          'Because many Noida residents commute across borders, we regularly handle both UP16 (Gautam Buddha Nagar) and DL-registered scooters currently parked in Noida. Ownership verification follows the same transparent RC + owner ID check regardless of state plate.',
        ],
        bullets: [
          'Accepts UP16, DL, HR, and other valid Indian registrations parked in Noida (subject to RC verification).',
          'Instant UPI or bank payment at your tower gate before loading.',
        ],
      },
      {
        paragraphs: [
          'Uttar Pradesh transport notifications outline road-tax rebate eligibility when a statutory Certificate of Deposit (CoD) is obtained via an authorised RVSF channel. Because state rules and percentages can update, always confirm current UP Transport Department terms before relying on a tax concession.',
        ],
        bullets: [
          'Written SCRAP ROOT Handover Acknowledgement issued immediately at pickup.',
          'Honest guidance on statutory CoD/CVS eligibility through authorised RVSF channels.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can you scrap my Delhi-registered (DL) scooty parked in Noida Sector 76?',
        a: 'Yes. We pick up both UP16 and DL-registered two-wheelers from Noida societies with free doorstep collection.',
      },
    ],
  },

  'bike-scrapping-in-ghaziabad-complete-guide': {
    seoDescription:
      'Scrap your old bike or scooty in Ghaziabad (Indirapuram, Vaishali, Vasundhara, Raj Nagar). Free doorstep pickup, spot payment & UP14 doc guide.',
    excerpt:
      'Organised bike and scooty scrapping across Indirapuram, Vaishali, Vasundhara, Kaushambi, and Raj Nagar Extension with free doorstep pickup.',
    sectionBodies: [
      {
        paragraphs: [
          'Whether your old motorcycle is parked in an Indirapuram high-rise (Ahinsa Khand, Vaibhav Khand, Shakti Khand), Vaishali Sector 1–9, Vasundhara, Kaushambi, or Raj Nagar Extension, SCRAP ROOT schedules free doorstep collection directly from your gate.',
          'There is no need to hire a tempo or push a broken bike across NH-9 toward Delhi.',
        ],
        bullets: [
          'Regular scheduled pickup routes covering all major Ghaziabad residential hubs.',
          'Same-visit inspection, instant UPI settlement, and van loading.',
        ],
      },
      {
        paragraphs: [
          'For UP14 (Ghaziabad RTO) bikes and scooties, keep your original Registration Certificate, owner photo ID, and bank closure NOC (if financed previously) ready at handover. Always verify pending UP traffic e-challans on Parivahan beforehand.',
        ],
        bullets: [
          'Transparent chassis and engine number match recorded on your Handover Acknowledgement.',
          'Clear distinction between handover receipt and authorised RVSF CoD/CVS documentation.',
        ],
      },
      {
        paragraphs: [
          'Ghaziabad owners choose SCRAP ROOT over street kabadiwalas because we settle payment via traceable UPI/bank transfer at your gate and guarantee our 100% No-Misuse Commitment—no parts or tyres ever resold.',
        ],
        bullets: [
          'Zero hidden pickup deductions.',
          'Optional dismantling video proof on request.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is doorstep pickup free in Indirapuram and Raj Nagar Extension?',
        a: 'Yes. Indirapuram, Vaishali, Vasundhara, Kaushambi, and Raj Nagar Extension are covered under our free Ghaziabad pickup schedule.',
      },
    ],
  },

  'bike-scrapping-in-gurugram-complete-guide': {
    seoDescription:
      'Scrap your old bike or scooty in Gurugram / Gurgaon (DLF, Sohna Road, Palam Vihar). Free condominium basement pickup, spot payment & HR26 guide.',
    excerpt:
      'Clear old HR26 or DL bikes and scooties from Gurugram condominiums across DLF Phases 1–5, Sohna Road, Golf Course Road, and New Gurugram.',
    sectionBodies: [
      {
        paragraphs: [
          'Gurugram condominiums along DLF Phases 1–5, Golf Course Extension Road, Sohna Road, Palam Vihar, and Sectors 56–109 require structured visitor entry and basement loading clearance. Our pickup team shares driver details beforehand so your society gate pass is seamless.',
          'We bring ramps and loading support for non-running bikes parked in tight stilt or basement slots.',
        ],
        bullets: [
          'Smooth MyGate and society RWA gate-pass coordination.',
          'Free doorstep collection across confirmed Gurugram zones.',
        ],
      },
      {
        paragraphs: [
          'Gurugram has a high mix of HR26, HR98, and DL-registered two-wheelers left behind after job transfers or upgrades. As long as the registered owner’s documents verify cleanly, SCRAP ROOT accepts all state-code two-wheelers parked in Gurugram.',
        ],
        bullets: [
          'Transparent kerb-weight offer agreed before pickup dispatch.',
          'Instant UPI or bank transfer at your society gate before vehicle loading.',
        ],
      },
      {
        paragraphs: [
          'Haryana’s vehicle scrappage rules align with central MoRTH/VAHAN norms for statutory CoD and CVS issued via authorised RVSF facilities. Verify current Haryana Transport Department concession notifications before planning a new-vehicle tax rebate.',
        ],
        bullets: [
          'Immediate SCRAP ROOT Vehicle Handover Acknowledgement + 100% No-Misuse guarantee.',
          'Zero resale of used engines, frames, or tyres.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you pick up bikes from Sohna Road and New Gurugram sectors?',
        a: 'Yes. Share your exact sector in the 4-field estimate form and our desk will confirm the next available free pickup slot.',
      },
    ],
  },

  'bike-scrapping-in-faridabad-complete-guide': {
    seoDescription:
      'Scrap your old bike or scooty in Faridabad (NIT, Sectors 14–37, Neharpar, Ballabhgarh). Free doorstep pickup, weight-based offer & spot payment.',
    excerpt:
      'Reliable doorstep bike and scooty scrapping across NIT Faridabad, Sectors 14–21, Greater Faridabad (Neharpar), and Ballabhgarh.',
    sectionBodies: [
      {
        paragraphs: [
          'SCRAP ROOT provides scheduled free doorstep pickup across NIT Faridabad, Sectors 14, 15, 16, 21A–D, 28–37, Greater Faridabad (Neharpar Sectors 75–89), and Ballabhgarh.',
          'Instead of negotiating with roadside scrap yards, you receive a clear pre-dispatch valuation and organised doorstep loading.',
        ],
        bullets: [
          'Covers both independent sector houses and Greater Faridabad apartment societies.',
          'Free pickup even for non-running, rusted, or accident-damaged two-wheelers.',
        ],
      },
      {
        paragraphs: [
          'HR51 and HR29 two-wheelers are evaluated strictly on vehicle model, dry kerb weight, engine/metal completeness, and valid ownership records—with zero hidden loading deductions.',
        ],
        bullets: [
          'Honest weight-based valuation for commuter bikes, scooties, and Royal Enfields.',
          'Instant UPI or bank transfer completed before the bike is loaded.',
        ],
      },
      {
        paragraphs: [
          'Every Faridabad pickup includes a signed Vehicle Handover Acknowledgement recording your stamped chassis and engine numbers, backed by our 100% No-Misuse Commitment and optional dismantling video proof.',
        ],
        bullets: [
          'We do not resell vehicle parts — not even tyres.',
          'Clear guidance on HR51 RC closure and official VAHAN documentation.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is doorstep pickup available in Greater Faridabad (Neharpar)?',
        a: 'Yes. Greater Faridabad / Neharpar societies are part of our scheduled Faridabad pickup route.',
      },
    ],
  },

  'how-vehicle-condition-affects-scrap-valuation': {
    seoDescription:
      'How bike & scooty condition affects scrap value in Delhi NCR: why non-running engines do not lose metal weight, and which missing parts matter.',
    excerpt:
      'Separate myths from reality: learn which physical defects actually affect two-wheeler scrap valuation and which cosmetic issues do not matter at all.',
    sectionBodies: [
      {
        paragraphs: [
          'When selling a used bike to a resale dealer, a noisy engine, worn clutch plate, or dead battery slashes the price by 50%. When scrapping a two-wheeler for material recovery, mechanical operability is largely irrelevant.',
          'A seized engine block still weighs the exact same amount of cast aluminium and steel as a smoothly running engine.',
        ],
        bullets: [
          'Dead battery, snapped cables, jammed brakes, or expired insurance do NOT reduce metal weight.',
          'Faded paint, torn seats, cracked indicators, or broken mirrors have negligible impact.',
        ],
      },
      {
        paragraphs: [
          'What genuinely lowers a scrap quote is missing heavy metal mass. If a previous mechanic stripped the cylinder head, carburettor, alloy wheels, silencer, or battery out of the bike, the recoverable ferrous and non-ferrous weight drops accordingly.',
        ],
        bullets: [
          'Complete bike (intact engine, tank, wheels, silencer, battery) = full model valuation.',
          'Stripped shell or missing major assemblies = adjusted transparently for missing weight.',
        ],
      },
      {
        paragraphs: [
          'To avoid any price disagreement at your gate, share 2 clear photos over WhatsApp (+91 85069 25495) if parts are missing or heavily rusted. That lets our desk lock in an accurate pre-dispatch quote you can rely on.',
        ],
        bullets: [
          'Pre-pickup clarity eliminates last-minute haggling at your doorstep.',
          'No obligation to proceed until you approve the final valuation.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does heavy rust on the silencer or chain cover cut my scrap quote in half?',
        a: 'No. Surface rust is normal on 15-year-old two-wheelers. Only severe structural loss or missing core parts measurably change recoverable weight.',
      },
    ],
  },

  'difference-between-reselling-parts-and-responsible-scrapping': {
    seoDescription:
      'Understand the difference between illegal spare-part reselling and responsible bike scrapping. Why SCRAP ROOT never resells parts or tyres.',
    excerpt:
      'Why informal scrap buyers resell engines and worn tyres—and how responsible dismantling with a 100% No-Misuse Commitment protects you legally.',
    sectionBodies: [
      {
        paragraphs: [
          'Traditional informal scrap yards maximize margin by stripping usable engines, carburettors, speedometers, body panels, and half-worn tyres to resell in second-hand markets. In worst cases, intact chassis frames are illegally re-sold with tampered numbers.',
          'If your unregistered engine or frame ends up involved in an accident or police investigation, the trail still leads back to the last registered owner on Vahan.',
        ],
        bullets: [
          'Informal buyers prioritize spare-part resale over permanent vehicle retirement.',
          'Unrecorded cash handovers leave former owners without legal proof of custody transfer.',
        ],
      },
      {
        paragraphs: [
          'Re-circulating 15-year-old fatigued brake shoes, dried-out tyres, and uncertified engines also creates severe road-safety hazards for other riders across Delhi NCR.',
          'Responsible recycling permanently ends the road lifecycle of an end-of-life two-wheeler.',
        ],
        bullets: [
          'Eliminates aged rubber tyres and fatigued mechanical parts from returning to public roads.',
          'Prevents unauthorised cloning or reuse of stamped engine and chassis identifiers.',
        ],
      },
      {
        paragraphs: [
          'SCRAP ROOT stands behind an unambiguous 100% No-Misuse Commitment: we do not resell vehicle parts — not even tyres. Every retired bike and scooty moves straight into depollution, dismantling, and raw material recycling.',
        ],
        bullets: [
          'Written No-Misuse undertaking included on your Vehicle Handover Acknowledgement.',
          'Dismantling video proof available upon request.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does SCRAP ROOT specifically mention that even tyres are not resold?',
        a: 'Used tyres from old bikes are frequently resold by roadside shops despite dry-rot and structural weakness. Our pledge covers every single component without exception.',
      },
    ],
  },

  'common-mistakes-when-selling-a-scrap-bike': {
    seoDescription:
      'Avoid the 3 biggest mistakes when selling a scrap bike in Delhi NCR: unverified buyers, bait-and-switch quotes, and missing chassis records.',
    excerpt:
      'Protect your money and legal peace of mind by avoiding the most frequent mistakes two-wheeler owners make when handing over an old bike for scrap.',
    sectionBodies: [
      {
        paragraphs: [
          'Mistake #1 is calling a random phone number from a street pole sticker and handing over your bike on a blank torn notebook slip with no verifiable office address. If a future challan or misuse notice arrives, you have no accountable business to trace.',
          'Always verify a physical business address (such as SCRAP ROOT at E-114, Mayapuri, New Delhi) and insist on a signed handover receipt recording both chassis and engine numbers.',
        ],
        bullets: [
          'Never hand over an old bike without verifying the buyer’s business identity and address.',
          'Keep a signed handover receipt plus photos of your bike before loading.',
        ],
      },
      {
        paragraphs: [
          'Mistake #2 is trusting unrealistic phone quotes designed purely to get a tempo to your gate, followed by aggressive deductions for “towing”, “rusted frame”, or “documentation” once the driver arrives.',
          'Confirm upfront that doorstep pickup is free and that the quote reflects your vehicle’s actual condition.',
        ],
        bullets: [
          'Ask explicitly whether pickup/loading is 100% free before scheduling.',
          'Never allow loading before the agreed UPI or bank payment reflects in your account.',
        ],
      },
      {
        paragraphs: [
          'Mistake #3 is forgetting to photograph the stamped chassis number on the headstock/frame and the engine number before handover, and failing to confirm how the bike will be dismantled.',
        ],
        bullets: [
          'Photograph the RC, chassis stamping, and engine stamping before the van departs.',
          'Choose a service with a written No-Misuse Commitment and optional video proof.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I remove the number plates myself before handover?',
        a: 'Take clear photos of the bike with plates intact for your records, and confirm plate handling during handover documentation so identifiers are properly recorded and destroyed.',
      },
    ],
  },

  'how-to-check-vehicle-details-before-scrapping': {
    seoDescription:
      'Check Vahan RC status, active bank hypothecation, and pending Parivahan e-challans before scrapping your old bike or scooty in Delhi NCR.',
    excerpt:
      'Run a quick 5-minute online check on Parivahan/mParivahan before booking pickup so hypothecation or pending challans never delay your handover.',
    sectionBodies: [
      {
        paragraphs: [
          'Before retiring a two-wheeler, look up your registration number on the official MoRTH Parivahan portal or mParivahan app. Verify the registration date, 15-year fitness expiry date, owner name spelling, and whether the vehicle status is Active or Deregistered.',
          'Checking early helps confirm whether your bike qualifies for standard handover or requires additional steps.',
        ],
        bullets: [
          'Confirm exact registration date and chassis/engine last 5 digits on mParivahan.',
          'Verify that there is no theft report or blacklist flag on the registration.',
        ],
      },
      {
        paragraphs: [
          'Many owners finished paying off their two-wheeler EMI years ago but never removed the Hypothecation (HP) endorsement from the RC. Check the "Financer Name" field on your RC and digital record.',
          'If an active or unclosed hypothecation appears, contact your bank or NBFC for a No Objection Certificate (NOC / Form 35) prior to formal deregistration.',
        ],
        bullets: [
          'Active unpaid loan: cannot be scrapped until settled with the lender.',
          'Paid-off loan with HP still printed: request bank NOC/closure letter.',
        ],
      },
      {
        paragraphs: [
          'Finally, check the official Parivahan E-Challan and Delhi Traffic Police / Virtual Court portals for any pending red-light, helmet, or expired-PUC challans tied to your vehicle number.',
        ],
        bullets: [
          'Clearing pending challans ensures clean records during statutory RC closure.',
          'Always use official .gov.in portals—never third-party unofficial sites.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can SCRAP ROOT help me understand what my RC status means?',
        a: 'Yes. Share your vehicle details when booking and our desk will explain what documents are needed for your specific scenario (always verify final legal rules on official Parivahan portals).',
      },
    ],
  },

  'how-free-doorstep-pickup-saves-time-and-transport-cost': {
    seoDescription:
      'See how free doorstep bike pickup in Delhi NCR saves ₹800–₹2,000 in towing costs and avoids 15-year vehicle traffic challans.',
    excerpt:
      'Transporting an expired or non-running bike to a scrap market yourself costs tempo rent, fuel, and hours in traffic. Here is why free doorstep pickup wins.',
    sectionBodies: [
      {
        paragraphs: [
          'Hiring a local mini-tempo or e-rickshaw to haul a non-running bike from Dwarka, Noida, Gurugram, or Ghaziabad to Mayapuri easily costs ₹800 to ₹2,000 one way—wiping out a huge chunk of your scrap value before you even receive an offer.',
          'Driving an expired 15-year-old petrol bike on Delhi roads is even riskier, exposing you to traffic challans, impounding, and breakdown hazards.',
        ],
        bullets: [
          'Saves ₹800–₹2,000 in private tempo or towing fees.',
          'Eliminates the legal risk of riding an expired-RC or uninsured vehicle in traffic.',
        ],
      },
      {
        paragraphs: [
          'SCRAP ROOT keeps doorstep pickup 100% free by batching scheduled collections efficiently across our 10 confirmed Delhi NCR hubs—Delhi, Najafgarh, Dwarka, Uttam Nagar, Mayapuri, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
        ],
        bullets: [
          'Route-batched pickup vans keep logistics costs off the customer.',
          'Same transparent scrap valuation whether you live in Mayapuri or Noida.',
        ],
      },
      {
        paragraphs: [
          'Instead of losing half a workday bargaining in a crowded scrap market, inspection, UPI/bank payment, signed handover receipt, and van loading happen right outside your home in 15–25 minutes.',
        ],
        bullets: [
          'No wasted weekend trips or physical heavy lifting.',
          'Payment reflects in your bank/UPI before your two-wheeler leaves.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are there really zero hidden pickup charges in Noida, Gurugram, or Faridabad?',
        a: 'Yes. Within our confirmed Delhi NCR service areas, pickup is completely free with zero deductions from your agreed valuation.',
      },
    ],
  },

  'old-two-wheeler-disposal-guide-for-families-and-societies': {
    seoDescription:
      'Guide for Delhi NCR families and RWAs clearing long-parked old bikes from CGHS & apartment stilt parking legally with free doorstep pickup.',
    excerpt:
      'How families and apartment RWAs across Dwarka, Noida, Indirapuram, and Gurugram can clear long-parked bikes safely and legally.',
    sectionBodies: [
      {
        paragraphs: [
          'Across Delhi NCR apartment complexes, rusted two-wheelers often sit untouched for 3 to 6 years in stilt bays or basement corners—collecting dust, flat tyres, and RWA parking notices.',
          'Families can clear multiple idle bikes or scooties in a single coordinated SCRAP ROOT visit, freeing valuable parking slots while recovering honest scrap value.',
        ],
        bullets: [
          'Single-visit doorstep clearance for 1 or multiple family two-wheelers.',
          'Clean, low-noise loading that respects apartment security and common areas.',
        ],
      },
      {
        paragraphs: [
          'When an older bike is registered in the name of a deceased parent or grandparent, families often hesitate because they are unsure of the paperwork. Never hand such a vehicle to an informal buyer without proper documentation.',
          'Keep the original RC, death certificate copy, and legal heir photo ID ready so ownership succession and handover acknowledgement are documented responsibly.',
        ],
        bullets: [
          'Respectful, clear document guidance for family-inherited two-wheelers.',
          'Always verify current RTO succession requirements for formal VAHAN closure.',
        ],
      },
      {
        paragraphs: [
          'Residential Welfare Associations (RWAs) in Dwarka CGHS societies, Noida sectors, and Gurugram condominiums can also coordinate scheduled weekend pickup slots for consenting resident owners—note that SCRAP ROOT only collects vehicles with verified owner consent and documentation, never abandoned vehicles without legal authority.',
        ],
        bullets: [
          'Group weekend slots available for consenting residents in the same society.',
          'Strict legal ownership verification on every single two-wheeler collected.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can an RWA ask you to scrap an unclaimed vehicle whose owner cannot be found?',
        a: 'No. SCRAP ROOT strictly requires verifiable owner consent and ownership documentation. Unclaimed abandoned vehicles must be handled through local police / municipal authority procedures.',
      },
    ],
  },

  'complete-checklist-before-handing-over-old-bike-or-scooty': {
    seoDescription:
      'Final 5-point checklist before handing over your old bike or scooty for scrap in Delhi NCR: documents, personal items, payment & handover proof.',
    excerpt:
      'Run through this practical 5-minute pre-handover checklist before our pickup team arrives so your two-wheeler retirement is fast, safe, and fully documented.',
    sectionBodies: [
      {
        paragraphs: [
          'Before your pickup slot begins, keep five essentials ready: (1) Original RC (or digital mParivahan status if lost), (2) Self-attested owner photo ID, (3) Bank NOC if hypothecation is printed on RC, (4) Clear photos of the chassis and engine numbers, and (5) Empty under-seat storage and helmet box.',
          'Check inside the scooty boot or bike side-box for old toll cards, spare keys, toolkits, or original insurance papers before handover.',
        ],
        bullets: [
          'Remove personal items, spare keys, and documents from under-seat storage.',
          'Take 3 timestamped photos: front/side view, stamped chassis number, and engine number.',
        ],
      },
      {
        paragraphs: [
          'Confirm the final mutual valuation on site after chassis verification and wait until the agreed UPI or bank transfer credit message arrives on your own phone before allowing the bike to be loaded.',
        ],
        bullets: [
          'Never accept vague promises of “payment tomorrow after weighing”.',
          'At SCRAP ROOT, 100% of your agreed payment is settled on the spot at pickup.',
        ],
      },
      {
        paragraphs: [
          'Finally, collect and safely store your signed SCRAP ROOT Vehicle Handover Acknowledgement containing the date, pickup location, vehicle registration/chassis/engine details, and our 100% No-Misuse Commitment. If you would like dismantling video proof, request it directly on WhatsApp (+91 85069 25495).',
        ],
        bullets: [
          'Verify that registration, chassis, and engine numbers on the handover slip match your RC.',
          'Store a digital scan of the signed receipt for your permanent personal records.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I drain the petrol tank myself before the pickup team arrives?',
        a: 'You do not need to drain fluids yourself—our dismantling facility handles safe depollution. However, avoid refilling fuel before your scheduled pickup.',
      },
    ],
  },
};
