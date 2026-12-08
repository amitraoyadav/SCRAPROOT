import React, { useState } from 'react';
import {
  ShieldCheck,
  Eye,
  FileSearch,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { BusinessConfig } from '../config/businessConfig';
import { ResilientImage } from './ResilientImage';

interface CustomerTrustSectionProps {
  config: BusinessConfig;
  onStartEstimate: () => void;
}

type TrustPillarId = 'trust' | 'transparency' | 'traceability';

export const CustomerTrustSection: React.FC<CustomerTrustSectionProps> = ({
  config,
  onStartEstimate,
}) => {
  const [activeTab, setActiveTab] = useState<TrustPillarId>('trust');

  const pillars: Record<
    TrustPillarId,
    {
      id: TrustPillarId;
      number: string;
      label: string;
      badge: string;
      headline: string;
      summary: string;
      points: { title: string; detail: string }[];
      image: string;
      imageCaption: string;
      icon: typeof ShieldCheck;
    }
  > = {
    trust: {
      id: 'trust',
      number: '01',
      label: 'TRUST',
      badge: 'PILLAR 01 · VERIFIED HANDOVER',
      headline: 'Agreed Valuation Before Pickup. Payment at Handover.',
      summary:
        'You always know where you stand before our recovery vehicle arrives. We agree on the valuation transparently, complete payment at pickup after final mutual agreement, and document every step of the handover.',
      points: [
        {
          title: 'Clear vehicle valuation before pickup',
          detail:
            'We evaluate your vehicle details and share a straightforward offer prior to scheduling doorstep collection.',
        },
        {
          title: 'Payment at pickup after final agreement',
          detail:
            'Payment is settled directly at your doorstep after on-site verification and mutual confirmation, before the vehicle leaves.',
        },
        {
          title: 'Clear handover process',
          detail:
            'Structured identity and registration check at your location with zero ambiguity about transfer of custody.',
        },
        {
          title: 'Proactive customer communication',
          detail:
            'Direct coordination from our E-114, Mayapuri, New Delhi desk via WhatsApp and phone throughout your booking.',
        },
      ],
      image: config.mediaAssets.heroImage,
      imageCaption: 'Doorstep verification, payment at pickup, and documented vehicle handover.',
      icon: ShieldCheck,
    },
    transparency: {
      id: 'transparency',
      number: '02',
      label: 'TRANSPARENCY',
      badge: 'PILLAR 02 · ZERO HIDDEN SURPRISES',
      headline: 'Honest Valuation Logic & Zero Pressure to Proceed.',
      summary:
        'Unorganised scrap buyers frequently lure vehicle owners with unrealistic numbers and then deduct arbitrary towing fees on arrival. SCRAP ROOT operates with complete upfront clarity.',
      points: [
        {
          title: 'No hidden pickup charges within confirmed service areas',
          detail:
            'Doorstep collection across our confirmed Delhi NCR zones is free—we never spring surprise loading or towing deductions.',
        },
        {
          title: 'Clear explanation of valuation',
          detail:
            'We explain how your vehicle’s make, model kerb weight, physical condition, and completeness shape the offer.',
        },
        {
          title: 'Clear documentation requirements',
          detail:
            'Know beforehand which ownership records, RC details, or hypothecation clearances apply to your vehicle.',
        },
        {
          title: 'No pressure to proceed',
          detail:
            'Requesting a vehicle estimate carries zero obligation. You decide whether to schedule pickup at your own pace.',
        },
      ],
      image: config.mediaAssets.twoWheelerImage,
      imageCaption: 'Transparent model-and-condition evaluation with zero hidden pickup charges.',
      icon: Eye,
    },
    traceability: {
      id: 'traceability',
      number: '03',
      label: 'TRACEABILITY',
      badge: 'PILLAR 03 · ACCOUNTABLE JOURNEY',
      headline: 'Logged Vehicle Identity & Clear Documentation Status.',
      summary:
        'Retiring a registered vehicle requires an accountable record. Every vehicle handed over to SCRAP ROOT is logged by its registration, chassis, and engine details from doorstep pickup through processing.',
      points: [
        {
          title: 'Vehicle handover record',
          detail:
            'Written acknowledgement issued at pickup recording the transfer of your vehicle for responsible scrapping.',
        },
        {
          title: 'Vehicle identity details',
          detail:
            'Registration number, chassis number, and engine number are formally logged to prevent any future misuse.',
        },
        {
          title: 'Documentation status',
          detail:
            'Clear tracking of ownership documents reviewed at handover and next steps in the processing chain.',
        },
        {
          title: 'Applicable certificate process',
          detail:
            'Honest guidance on applicable Certificate of Deposit (CoD) and Certificate of Vehicle Scrapping (CVS) procedures through the authorised facility.',
        },
        {
          title: 'Customer support for process updates',
          detail:
            'Dedicated WhatsApp and phone support if you have questions about your vehicle’s handling and documentation.',
        },
      ],
      image: config.mediaAssets.sampleCertificateImage,
      imageCaption: 'Traceable handover records, chassis logging, and clear certificate guidance.',
      icon: FileSearch,
    },
  };

  const current = pillars[activeTab];
  const CurrentIcon = current.icon;

  return (
    <section
      id="scrap-root-trust-system"
      className="py-16 sm:py-20 lg:py-28 bg-[#F5F2E9] border-b border-[#D9E2D9]"
      aria-labelledby="trust-system-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-7 h-0.5 bg-[#C7F36B]" />
              <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#176B52]">
                THE SCRAP ROOT TRUST SYSTEM
              </span>
            </div>
            <h2
              id="trust-system-heading"
              className="font-heading text-3xl sm:text-5xl font-bold text-[#18211D] tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              BUILT ON TRUST, TRANSPARENCY &amp; TRACEABILITY.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#77827A] leading-relaxed">
              Retiring your old bike, scooty, or motorcycle should feel as reliable as booking a
              modern automotive service. Select each pillar below to see how we protect your
              interests.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartEstimate}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            <span>GET VEHICLE ESTIMATE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive 3-Pillar Tab Selector */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8"
          role="tablist"
          aria-label="The SCRAP ROOT Trust System Pillars"
        >
          {(['trust', 'transparency', 'traceability'] as TrustPillarId[]).map((tabId) => {
            const p = pillars[tabId];
            const Icon = p.icon;
            const isSelected = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tabId)}
                className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-4 ${
                  isSelected
                    ? 'bg-[#102A24] text-white border-[#102A24] shadow-md'
                    : 'bg-white text-[#18211D] border-[#D9E2D9] hover:border-[#36A66A]'
                }`}
              >
                <div>
                  <span
                    className={`font-mono-num text-xs font-bold block ${
                      isSelected ? 'text-[#C7F36B]' : 'text-[#176B52]'
                    }`}
                  >
                    PILLAR {p.number}
                  </span>
                  <span className="font-heading text-lg sm:text-xl font-bold tracking-tight mt-0.5 block">
                    {p.label}
                  </span>
                </div>
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#C7F36B] text-[#102A24]'
                      : 'bg-[#F5F2E9] text-[#176B52] border border-[#D9E2D9]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Reveal Panel */}
        <div
          role="tabpanel"
          className="bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center animate-step-enter"
        >
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#F5F2E9] border border-[#D9E2D9]">
              <CurrentIcon className="w-4 h-4 text-[#176B52]" />
              <span className="font-mono-num text-xs font-bold text-[#176B52]">
                {current.badge}
              </span>
            </div>

            <div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#18211D] tracking-tight">
                {current.headline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#77827A] leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {current.points.map((pt) => (
                <div
                  key={pt.title}
                  className="p-4 rounded-xl bg-[#F5F2E9]/80 border border-[#D9E2D9] space-y-1.5"
                >
                  <p className="font-heading font-bold text-sm text-[#18211D] flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#36A66A] shrink-0 mt-0.5" />
                    <span>{pt.title}</span>
                  </p>
                  <p className="text-xs text-[#77827A] leading-relaxed pl-6">{pt.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#D9E2D9] bg-[#102A24]">
              <div className="aspect-[4/3] w-full relative overflow-hidden">
                <ResilientImage
                  src={current.image}
                  alt={`SCRAP ROOT ${current.label} Pillar - ${current.headline}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#102A24]/90 text-[#C7F36B] font-mono-num text-xs font-bold px-3 py-1 rounded-md">
                  {current.number} · {current.label}
                </div>
              </div>
              <div className="p-4 bg-[#102A24] text-white/90 text-xs leading-relaxed">
                {current.imageCaption}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
