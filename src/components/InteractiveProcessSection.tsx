import React, { useState } from 'react';
import {
  Smartphone,
  Scale,
  CalendarCheck,
  Truck,
  Recycle,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { BusinessConfig } from '../config/businessConfig';
import { ResilientImage } from './ResilientImage';

interface InteractiveProcessSectionProps {
  config: BusinessConfig;
  onStartQuote: () => void;
}

export const InteractiveProcessSection: React.FC<InteractiveProcessSectionProps> = ({
  config,
  onStartQuote,
}) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      num: '01',
      title: 'BOOK YOUR ENQUIRY',
      shortDesc: 'Tell us about your vehicle and pickup location.',
      detailedTitle: 'Step 01 — Tell Us About Your Vehicle & Pickup Location',
      detailedDesc:
        'Use our Quick Estimate form, 6-step Smart Estimate form, or WhatsApp to share your two-wheeler category (Bike, Scooty/Scooter, or Motorcycle), brand, model, condition, RC availability, and your Delhi NCR locality. No sensitive Aadhaar uploads are needed at the estimate stage.',
      highlights: [
        'Takes under 60 seconds on mobile or desktop',
        'No Aadhaar or sensitive ID required for estimate',
        'Supports running, non-running & long-parked two-wheelers',
      ],
      image: config.mediaAssets.scooterMotorcyclePromoImage,
      imageCaption: 'Step 01: Simple online or WhatsApp submission of your two-wheeler and locality.',
      icon: Smartphone,
    },
    {
      num: '02',
      title: 'VEHICLE VALUATION',
      shortDesc:
        'We review the vehicle details and share an offer based on model, condition, documents and location.',
      detailedTitle: 'Step 02 — Transparent Model & Condition Valuation',
      detailedDesc:
        'Our valuation specialist evaluates your two-wheeler’s make, model kerb weight, component completeness, registration status, and pickup location. We share a clear, honest valuation offer with zero pressure to proceed and no hidden pickup deductions in confirmed service areas.',
      highlights: [
        'Evaluated by model kerb weight & completeness',
        'Zero fake automated bait prices',
        'Clear explanation of valuation factors before pickup',
      ],
      image: config.mediaAssets.twoWheelerImage,
      imageCaption: 'Step 02: Transparent valuation based on model, condition, documents, and location.',
      icon: Scale,
    },
    {
      num: '03',
      title: 'CONFIRM PICKUP',
      shortDesc: 'You approve the final offer and schedule collection.',
      detailedTitle: 'Step 03 — Approve Offer & Schedule Doorstep Collection',
      detailedDesc:
        'Once you are happy with the valuation offer and document requirements, you confirm your preferred pickup date and time slot across our confirmed Delhi NCR service zones (Delhi, Mayapuri, Dwarka, Najafgarh, Uttam Nagar, Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad).',
      highlights: [
        'You stay in control—no collection until you approve',
        'Flexible morning, afternoon & evening pickup slots',
        'Free doorstep pickup within confirmed service areas',
      ],
      image: config.mediaAssets.heroImage,
      imageCaption: 'Step 03: Confirmed doorstep pickup slot across Delhi NCR.',
      icon: CalendarCheck,
    },
    {
      num: '04',
      title: 'VEHICLE HANDOVER',
      shortDesc: 'Pickup, identity checks, handover record and agreed payment.',
      detailedTitle: 'Step 04 — On-Site Verification, Handover Record & Payment',
      detailedDesc:
        'Our pickup crew arrives at your doorstep, verifies the vehicle’s chassis and engine numbers against the owner’s documents, completes the agreed payment at pickup, and provides a signed Vehicle Handover Acknowledgement before loading the vehicle.',
      highlights: [
        'On-site identity and registration verification',
        'Payment completed at pickup after final agreement',
        'Written Vehicle Handover Acknowledgement issued on the spot',
      ],
      image: config.mediaAssets.heroImage,
      imageCaption: 'Step 04: Doorstep verification, agreed payment at pickup, and written handover record.',
      icon: Truck,
    },
    {
      num: '05',
      title: 'RESPONSIBLE PROCESSING',
      shortDesc: 'The vehicle moves through the applicable processing chain.',
      detailedTitle: 'Step 05 — 100% No-Misuse Processing & Material Recovery',
      detailedDesc:
        'Your retired vehicle moves through the applicable recycling and processing chain for depollution and dismantling under our 100% No-Misuse Commitment. We do not resell or misuse vehicle parts—even tyres are not sold.',
      highlights: [
        'Safe depollution and structured dismantling',
        'Zero resale of engines, frames, parts, or tyres',
        'Customers can ask for handling and process updates',
      ],
      image: config.mediaAssets.noMisuseImage,
      imageCaption: 'Step 05: Responsible processing where no vehicle parts or tyres are resold.',
      icon: Recycle,
    },
    {
      num: '06',
      title: 'DOCUMENTATION',
      shortDesc:
        'Explain applicable Certificate of Deposit and Certificate of Vehicle Scrapping processes, where available through the authorised facility.',
      detailedTitle: 'Step 06 — Applicable CoD & CVS Documentation Process',
      detailedDesc:
        'In addition to your SCRAP ROOT Vehicle Handover Acknowledgement issued at pickup, where statutory Certificate of Deposit (CoD) and Certificate of Vehicle Scrapping (CVS) processes apply, they are facilitated through the designated authorised Registered Vehicle Scrapping Facility (RVSF) channel.',
      highlights: [
        'Clear distinction between handover record, CoD, and CVS',
        'Statutory certificates processed through the authorised RVSF facility where applicable',
        'Ongoing customer support for documentation status updates',
      ],
      image: config.mediaAssets.sampleCertificateImage,
      imageCaption: 'Step 06: Clear guidance and support for applicable scrapping documentation.',
      icon: FileCheck2,
    },
  ];

  const current = steps[activeStep];
  const CurrentIcon = current.icon;

  return (
    <section
      id="how-it-works-section"
      className="py-16 sm:py-20 lg:py-28 bg-white border-b border-[#D9E2D9]"
      aria-labelledby="how-scrapping-works-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-7 h-0.5 bg-[#C7F36B]" />
              <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#176B52]">
                6-STEP INTERACTIVE RETIREMENT JOURNEY
              </span>
            </div>
            <h2
              id="how-scrapping-works-heading"
              className="font-heading text-3xl sm:text-5xl font-bold text-[#18211D] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              HOW SCRAPPING WORKS.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#77827A] leading-relaxed">
              From your initial vehicle estimate request to doorstep handover, responsible
              processing, and documentation—select any step below to explore the full journey.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartQuote}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            <span>START STEP 01 — GET ESTIMATE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Desktop Interactive 6-Step Horizontal Timeline & Mobile Vertical Timeline */}
        <div className="relative mb-10">
          {/* Desktop Connecting Line */}
          <div
            className="hidden lg:block absolute top-11 left-12 right-12 h-0.5 bg-[#D9E2D9]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 relative">
            {steps.map((s, idx) => {
              const IconComponent = s.icon;
              const isSelected = activeStep === idx;
              const isCompleted = activeStep > idx;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-pressed={isSelected}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between relative ${
                    isSelected
                      ? 'bg-[#102A24] text-white border-[#102A24] shadow-lg'
                      : isCompleted
                      ? 'bg-[#F5F2E9] text-[#18211D] border-[#36A66A]/60 hover:border-[#102A24]'
                      : 'bg-[#F5F2E9]/70 text-[#18211D] border-[#D9E2D9] hover:border-[#36A66A]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between w-full mb-3">
                      <span
                        className={`font-mono-num text-xs font-bold px-2.5 py-1 rounded-md ${
                          isSelected
                            ? 'bg-[#C7F36B] text-[#102A24]'
                            : 'bg-white text-[#176B52] border border-[#D9E2D9]'
                        }`}
                      >
                        {s.num}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform duration-200 ${
                          isSelected
                            ? 'bg-white/15 text-[#C7F36B] scale-110'
                            : 'bg-white text-[#176B52]'
                        }`}
                      >
                        <IconComponent className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-heading font-bold text-xs sm:text-sm tracking-tight mb-1.5">
                      {s.title}
                    </h3>
                    <p
                      className={`text-[11px] leading-relaxed ${
                        isSelected ? 'text-white/80' : 'text-[#77827A]'
                      }`}
                    >
                      {s.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detailed Stage Card */}
        <div
          key={current.num}
          className="bg-[#F5F2E9] border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-step-enter"
        >
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#102A24] text-[#C7F36B] flex items-center justify-center shrink-0">
                <CurrentIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono-num font-bold text-[#176B52] uppercase">
                  STAGE {current.num} OF 06 · {current.title}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#18211D]">
                  {current.detailedTitle}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#18211D]/85 leading-relaxed">
              {current.detailedDesc}
            </p>

            <ul className="space-y-2.5 pt-1">
              {current.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#18211D]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#36A66A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#D9E2D9] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#77827A]">
                {activeStep < steps.length - 1 ? (
                  <span>
                    Next Stage:{' '}
                    <strong className="text-[#18211D]">
                      {steps[activeStep + 1].num} — {steps[activeStep + 1].title}
                    </strong>
                  </span>
                ) : (
                  <span>
                    Step 06 Complete —{' '}
                    <strong className="text-[#176B52]">Ready to Retire Your Vehicle</strong>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                {activeStep < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveStep((prev) => prev + 1)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-heading font-bold text-white bg-[#102A24] hover:bg-[#176B52] rounded-xl transition-colors cursor-pointer"
                  >
                    <span>Next: {steps[activeStep + 1].title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C7F36B]" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onStartQuote}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors cursor-pointer"
                  >
                    <span>Book Your Enquiry Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#D9E2D9] bg-white shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden relative bg-[#102A24]">
                <ResilientImage
                  src={current.image}
                  alt={`SCRAP ROOT ${current.title}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#102A24]/90 text-[#C7F36B] font-mono-num text-xs font-bold px-3 py-1 rounded-lg">
                  STEP {current.num} · {current.title}
                </div>
              </div>
              <div className="p-4 bg-white text-xs text-[#77827A] font-medium">
                {current.imageCaption}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
