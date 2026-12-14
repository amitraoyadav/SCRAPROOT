import React, { useState } from 'react';
import {
  FileCheck2,
  QrCode,
  Maximize2,
  X,
  CheckCircle2,
  AlertCircle,
  Play,
  MessageSquare,
  SlidersHorizontal,
  ArrowRight,
  HelpCircle,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { BusinessConfig, buildWhatsAppLink } from '../config/businessConfig';
import { ResilientImage } from './ResilientImage';

interface RedesignTransparencyShowcaseProps {
  config: BusinessConfig;
  onUpdateMedia: (updates: Partial<BusinessConfig['mediaAssets']>) => void;
  onNavigateFaq?: () => void;
  isStandalonePage?: boolean;
}

export const RedesignTransparencyShowcase: React.FC<RedesignTransparencyShowcaseProps> = ({
  config,
  onUpdateMedia,
  onNavigateFaq,
  isStandalonePage = false,
}) => {
  const rvsfLabel =
    config.rvsfPartnerName?.trim() && !config.rvsfPartnerName.includes('[')
      ? config.rvsfPartnerName.trim()
      : 'an authorised RVSF partner';
  const [activeDocStage, setActiveDocStage] = useState<number>(0);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [showMediaReplacer, setShowMediaReplacer] = useState(false);

  const [certUrlInput, setCertUrlInput] = useState(config.mediaAssets.sampleCertificateImage);
  const [videoTypeInput, setVideoTypeInput] = useState<'mp4' | 'youtube'>(
    config.mediaAssets.scrappingVideoType
  );
  const [videoUrlInput, setVideoUrlInput] = useState(config.mediaAssets.scrappingVideoUrl);

  const handleSaveMedia = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateMedia({
      sampleCertificateImage: certUrlInput.trim() || config.mediaAssets.sampleCertificateImage,
      scrappingVideoType: videoTypeInput,
      scrappingVideoUrl: videoUrlInput.trim(),
    });
    setShowMediaReplacer(false);
  };

  const getYoutubeEmbedUrl = (url: string) => {
    if (!url) return '';
    if (url.includes('youtube.com/embed/')) return url;
    const match = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/))([a-zA-Z0-9_-]{11})/
    );
    return match ? `https://www.youtube.com/embed/${match[1]}` : url;
  };

  const visualJourneyStages = [
    {
      num: '01',
      title: 'Vehicle handover',
      roleTag: 'SCRAP ROOT ROLE',
      summary:
        'At doorstep pickup, SCRAP ROOT verifies the registered owner’s documents, logs the vehicle’s registration, chassis, and engine serial numbers, settles the agreed payment, and issues a written Vehicle Handover Acknowledgement.',
      issuedDocument: 'Vehicle Handover Acknowledgement & No-Misuse Undertaking',
    },
    {
      num: '02',
      title: 'Applicable documentation',
      roleTag: 'DOCUMENT VERIFICATION',
      summary:
        'Ownership records, RC status, and any hypothecation clearance (NOC) are compiled and verified so the vehicle can be inducted into the appropriate processing and statutory channel.',
      issuedDocument: 'Verified Ownership & Handover File',
    },
    {
      num: '03',
      title: 'Authorised facility processing',
      roleTag: 'AUTHORISED RVSF ROLE',
      summary:
        'Where statutory scrapping certificates apply, the vehicle is processed through an authorised Registered Vehicle Scrapping Facility (RVSF) for depollution, dismantling, and official portal entry.',
      issuedDocument: 'Certificate of Deposit (CoD), where applicable',
    },
    {
      num: '04',
      title: 'Certificate status',
      roleTag: 'AUTHORISED RVSF CLOSURE',
      summary:
        'Following completion of physical scrapping at the authorised facility, final statutory closure documentation is generated according to applicable government rules, and our support team keeps you updated.',
      issuedDocument: 'Certificate of Vehicle Scrapping (CVS), where applicable',
    },
  ];

  return (
    <section
      id="certificate-and-documentation-explainer"
      className="py-16 sm:py-20 lg:py-28 bg-white border-b border-[#D9E2D9]"
      aria-labelledby="documents-explainer-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-7 h-0.5 bg-[#C7F36B]" />
              <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#176B52]">
                CERTIFICATE &amp; DOCUMENTATION EXPLAINER
              </span>
            </div>
            {isStandalonePage ? (
              <h1
                id="documents-explainer-heading"
                className="font-heading text-3xl sm:text-5xl font-bold text-[#18211D] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                SCRAPPING CERTIFICATE &amp; DOCUMENTS EXPLAINED.
              </h1>
            ) : (
              <h2
                id="documents-explainer-heading"
                className="font-heading text-3xl sm:text-5xl font-bold text-[#18211D] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                YOUR DOCUMENTS. CLEARLY EXPLAINED.
              </h2>
            )}
            <p className="mt-4 text-base sm:text-lg text-[#77827A] leading-relaxed">
              We believe in complete clarity about vehicle scrapping paperwork—providing a written
              doorstep Handover Acknowledgement from{' '}
              <strong className="text-[#18211D]">SCRAP ROOT</strong> and statutory scrapping
              certificate (CoD/CVS) support through{' '}
              <strong className="text-[#18211D]">{rvsfLabel}</strong> where applicable.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onNavigateFaq && (
              <button
                type="button"
                onClick={onNavigateFaq}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-heading font-bold text-[#176B52] bg-[#F5F2E9] hover:bg-[#D9E2D9] border border-[#D9E2D9] rounded-xl transition-colors cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Read Documentation FAQs →</span>
              </button>
            )}
          </div>
        </div>

        {/* Owner Media Replacer Drawer */}
        {showMediaReplacer && (
          <form
            onSubmit={handleSaveMedia}
            className="p-6 bg-[#F5F2E9] border border-[#D9E2D9] rounded-2xl space-y-4"
          >
            <h3 className="font-heading text-base font-bold text-[#18211D]">
              Owner Configuration: Replace Sample Certificate Image or Video Proof URL
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#18211D] mb-1">
                  Sample Certificate Image URL
                </label>
                <input
                  type="text"
                  value={certUrlInput}
                  onChange={(e) => setCertUrlInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9E2D9] rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18211D] mb-1">
                  Video Proof Format
                </label>
                <select
                  value={videoTypeInput}
                  onChange={(e) => setVideoTypeInput(e.target.value as 'mp4' | 'youtube')}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9E2D9] rounded-xl"
                >
                  <option value="mp4">Direct MP4 Video URL</option>
                  <option value="youtube">YouTube Embed / Watch URL</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18211D] mb-1">
                  Video URL
                </label>
                <input
                  type="text"
                  value={videoUrlInput}
                  onChange={(e) => setVideoUrlInput(e.target.value)}
                  placeholder="https://youtube.com/... or /scrapping-proof.mp4"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9E2D9] rounded-xl"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] rounded-xl cursor-pointer"
              >
                Save Media URLs
              </button>
            </div>
          </form>
        )}

        {/* 3-Document Comparison Cards: Handover Acknowledgement vs CoD vs CVS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Document 1 */}
          <div className="bg-[#F5F2E9] border border-[#D9E2D9] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded bg-[#102A24] text-[#C7F36B]">
                  STAGE 01 · AT DOORSTEP PICKUP
                </span>
                <ShieldCheck className="w-5 h-5 text-[#176B52]" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#18211D] mb-2.5">
                1. Vehicle Handover Acknowledgement
              </h3>
              <p className="text-sm text-[#77827A] leading-relaxed mb-5">
                Provided at the time of doorstep collection once ownership verification and agreed
                payment are completed. It records the transfer of vehicle custody, registration,
                chassis, and engine numbers, along with our 100% No-Misuse Commitment.
              </p>
            </div>
            <div className="pt-4 border-t border-[#D9E2D9] space-y-1 text-xs">
              <p className="text-[#77827A]">ISSUED BY:</p>
              <p className="font-heading font-bold text-[#18211D]">
                SCRAP ROOT Pickup &amp; Verification Team at Handover
              </p>
            </div>
          </div>

          {/* Document 2 */}
          <div className="bg-[#F5F2E9] border border-[#D9E2D9] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded bg-[#176B52] text-white">
                  STAGE 02 · FACILITY INDUCTION
                </span>
                <Building2 className="w-5 h-5 text-[#176B52]" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#18211D] mb-2.5">
                2. Certificate of Deposit (CoD), where applicable
              </h3>
              <p className="text-sm text-[#77827A] leading-relaxed mb-5">
                Where an eligible vehicle is processed through an authorised Registered Vehicle
                Scrapping Facility (RVSF) under applicable government rules, the CoD serves as
                official deposit confirmation. Eligibility depends on registration status and
                applicable transport regulations.
              </p>
            </div>
            <div className="pt-4 border-t border-[#D9E2D9] space-y-1 text-xs">
              <p className="text-[#77827A]">ISSUED BY:</p>
              <p className="font-heading font-bold text-[#18211D]">
                Authorised RVSF Facility (Where Applicable)
              </p>
            </div>
          </div>

          {/* Document 3 */}
          <div className="bg-[#F5F2E9] border border-[#D9E2D9] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded bg-[#176B52] text-white">
                  STAGE 03 · SCRAPPING COMPLETION
                </span>
                <FileCheck2 className="w-5 h-5 text-[#176B52]" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#18211D] mb-2.5">
                3. Certificate of Vehicle Scrapping (CVS), where applicable
              </h3>
              <p className="text-sm text-[#77827A] leading-relaxed mb-5">
                Generated after physical dismantling and scrapping of an eligible vehicle at the
                authorised RVSF. It confirms final scrapping completion in accordance with
                applicable statutory procedures.
              </p>
            </div>
            <div className="pt-4 border-t border-[#D9E2D9] space-y-1 text-xs">
              <p className="text-[#77827A]">ISSUED BY:</p>
              <p className="font-heading font-bold text-[#18211D]">
                Authorised RVSF Facility Upon Completion (Where Applicable)
              </p>
            </div>
          </div>
        </div>

        {/* Clear Role Distinction Notice */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#102A24] text-white grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono-num font-bold text-[#C7F36B]">
              <AlertCircle className="w-4 h-4" />
              <span>TRANSPARENT ROLE DISTINCTION: SCRAP ROOT VS. AUTHORISED RVSF</span>
            </div>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              SCRAP ROOT coordinates your vehicle valuation, free doorstep pickup, payment at
              handover, written handover acknowledgement, and responsible routing. Statutory
              government certificates (<strong>CoD</strong> and <strong>CVS</strong>), where
              applicable to your vehicle, are issued through the designated authorised{' '}
              <strong>Registered Vehicle Scrapping Facility (RVSF)</strong>—never fabricated or
              misrepresented.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            {onNavigateFaq && (
              <button
                type="button"
                onClick={onNavigateFaq}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View Certificate FAQs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive 4-Stage Visual Documentation Journey */}
        <div className="bg-[#F5F2E9] border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <span className="font-mono-num text-xs font-bold text-[#176B52] uppercase">
              INTERACTIVE DOCUMENTATION JOURNEY
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#18211D] mt-1">
              Vehicle handover → Applicable documentation → Authorised facility processing →
              Certificate status
            </h3>
            <p className="text-xs sm:text-sm text-[#77827A] mt-1">
              Select any stage below to see how your paperwork progresses from doorstep pickup to
              completion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {visualJourneyStages.map((st, idx) => {
              const isSelected = activeDocStage === idx;
              return (
                <button
                  key={st.num}
                  type="button"
                  onClick={() => setActiveDocStage(idx)}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#102A24] text-white border-[#102A24] shadow-sm'
                      : 'bg-white text-[#18211D] border-[#D9E2D9] hover:border-[#36A66A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`font-mono-num text-xs font-bold ${
                        isSelected ? 'text-[#C7F36B]' : 'text-[#176B52]'
                      }`}
                    >
                      STAGE {st.num}
                    </span>
                    <span
                      className={`text-[10px] font-mono-num font-bold px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-white/15 text-[#C7F36B]'
                          : 'bg-[#F5F2E9] text-[#176B52]'
                      }`}
                    >
                      {st.roleTag}
                    </span>
                  </div>
                  <p className="font-heading font-bold text-sm sm:text-base">{st.title}</p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <div className="bg-white border border-[#D9E2D9] rounded-xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-step-enter">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="font-mono-num text-xs font-bold text-[#176B52]">
                  STAGE {visualJourneyStages[activeDocStage].num} ·{' '}
                  {visualJourneyStages[activeDocStage].roleTag}
                </span>
              </div>
              <h4 className="font-heading text-lg sm:text-xl font-bold text-[#18211D]">
                {visualJourneyStages[activeDocStage].title}
              </h4>
              <p className="text-xs sm:text-sm text-[#77827A] leading-relaxed">
                {visualJourneyStages[activeDocStage].summary}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F2E9] border border-[#D9E2D9] shrink-0 md:max-w-xs">
              <span className="font-mono-num text-[10px] font-bold text-[#176B52] uppercase block">
                STAGE RECORD / OUTPUT
              </span>
              <p className="font-heading font-bold text-xs sm:text-sm text-[#18211D] mt-1">
                {visualJourneyStages[activeDocStage].issuedDocument}
              </p>
            </div>
          </div>
        </div>

        {/* Specimen Documentation & Video Proof Preview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Sample Certificate Specimen */}
          <div className="bg-[#F5F2E9] border border-[#D9E2D9] rounded-2xl overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] w-full bg-[#102A24] relative overflow-hidden">
                <ResilientImage
                  src={config.mediaAssets.sampleCertificateImage}
                  alt="Sample Scrapping and Handover Documentation Format - Marked SAMPLE"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A24] via-black/35 to-transparent p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-[#C7F36B] text-[#102A24] font-mono-num text-xs font-bold px-3 py-1 rounded-md">
                      SAMPLE SPECIMEN ONLY
                    </span>
                    <div className="bg-white/95 text-[#102A24] px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                      <QrCode className="w-5 h-5 text-[#102A24]" />
                      <span className="font-mono-num text-[10px] font-bold">QR SPECIMEN</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-mono-num text-xs font-bold text-[#C7F36B]">
                      DOCUMENTATION FORMAT PREVIEW
                    </p>
                    <h3 className="font-heading text-xl font-bold text-white mt-0.5">
                      Sample Documentation Specimen
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-2.5">
                <p className="text-sm text-[#77827A] leading-relaxed">
                  Inspect our clearly labelled <strong>SAMPLE</strong> documentation layout showing
                  how vehicle details, chassis numbers, and handover undertakings are recorded.
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-3 border-t border-[#D9E2D9]/60 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsCertModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-heading font-bold text-white bg-[#102A24] hover:bg-[#176B52] rounded-xl transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#C7F36B]" />
                <span>View Sample Document</span>
              </button>
              <span className="text-[11px] font-mono-num text-[#77827A]">
                Marked SAMPLE for clarity
              </span>
            </div>
          </div>

          {/* Card 2: Process Video & Handling Updates */}
          <div className="bg-[#F5F2E9] border border-[#D9E2D9] rounded-2xl overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] w-full bg-[#102A24] relative overflow-hidden">
                <ResilientImage
                  src={config.mediaAssets.noMisuseImage}
                  alt="Responsible vehicle processing and dismantling facility"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A24] via-black/40 to-transparent p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="bg-[#176B52] text-white font-mono-num text-xs font-bold px-3 py-1 rounded-md">
                      PROCESS UPDATES &amp; VIDEO PROOF
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono-num text-xs font-bold text-[#C7F36B]">
                        ON-REQUEST CUSTOMER PROOF
                      </p>
                      <h3 className="font-heading text-xl font-bold text-white mt-0.5">
                        Handling &amp; Processing Proof
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsVideoModalOpen(true)}
                      className="w-11 h-11 rounded-full bg-[#C7F36B] text-[#102A24] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer shrink-0"
                      aria-label="Open processing proof modal"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-2.5">
                <p className="text-sm text-[#77827A] leading-relaxed">
                  Customers can ask about the handling and processing journey or request video proof
                  of their vehicle&apos;s dismantling during booking.
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-3 border-t border-[#D9E2D9]/60 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-heading font-bold text-[#18211D] bg-white hover:bg-[#D9E2D9] border border-[#D9E2D9] rounded-xl transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-[#176B52] fill-current" />
                <span>Inspect Process Proof</span>
              </button>

              <a
                href={buildWhatsAppLink(
                  config.whatsappNumber,
                  'Hello SCRAP ROOT, I want to ask about the documentation and processing journey for my vehicle.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#176B52] hover:underline"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Ask on WhatsApp →</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Modal 1: Sample Certificate Preview */}
      {isCertModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-specimen-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-[#D9E2D9] shadow-2xl">
            <div className="px-6 py-4 bg-[#102A24] text-white flex items-center justify-between">
              <div>
                <span className="font-mono-num text-xs text-[#C7F36B] font-bold block">
                  SPECIMEN PREVIEW — CLEARLY MARKED SAMPLE
                </span>
                <h3 id="cert-specimen-modal-title" className="font-heading text-lg font-bold">
                  Sample Vehicle Handover &amp; Scrapping Documentation Layout
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCertModalOpen(false)}
                className="p-2 text-white/80 hover:text-white rounded-lg cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#F5F2E9]">
              <div className="lg:col-span-7 bg-white rounded-xl border border-[#D9E2D9] overflow-hidden">
                <ResilientImage
                  src={config.mediaAssets.sampleCertificateImage}
                  alt="Sample documentation format marked SAMPLE"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-white p-5 rounded-xl border border-[#D9E2D9] space-y-3">
                  <p className="font-heading font-bold text-base text-[#18211D]">
                    How Documentation Responsibilities Work
                  </p>
                  <ul className="space-y-2.5 text-xs text-[#77827A] leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#36A66A] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#18211D]">SCRAP ROOT Handover Record:</strong>{' '}
                        Issued directly by SCRAP ROOT at pickup to confirm vehicle custody, payment,
                        and our 100% No-Misuse Commitment.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#36A66A] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#18211D]">Authorised RVSF Certificates:</strong>{' '}
                        Where Certificate of Deposit (CoD) and Certificate of Vehicle Scrapping
                        (CVS) apply, they are issued by the authorised RVSF facility.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Video Proof Modal */}
      {isVideoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-proof-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden border border-[#D9E2D9] shadow-2xl">
            <div className="px-6 py-4 bg-[#102A24] text-white flex items-center justify-between">
              <div>
                <span className="font-mono-num text-xs text-[#C7F36B] font-bold block">
                  HANDLING &amp; PROCESSING TRANSPARENCY
                </span>
                <h3 id="video-proof-modal-title" className="font-heading text-lg font-bold">
                  Customer Processing Updates &amp; Video Proof
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="p-2 text-white/80 hover:text-white rounded-lg cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 bg-[#F5F2E9] space-y-5">
              {config.mediaAssets.scrappingVideoUrl ? (
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
                  {config.mediaAssets.scrappingVideoType === 'youtube' ? (
                    <iframe
                      src={getYoutubeEmbedUrl(config.mediaAssets.scrappingVideoUrl)}
                      title="SCRAP ROOT Vehicle Processing Footage"
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      src={config.mediaAssets.scrappingVideoUrl}
                      controls
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              ) : (
                <div className="bg-white border border-[#D9E2D9] rounded-xl p-6 space-y-3">
                  <p className="font-heading font-bold text-base text-[#18211D]">
                    Real Media Placeholder — Ready for Facility Footage
                  </p>
                  <p className="text-xs sm:text-sm text-[#77827A] leading-relaxed">
                    In keeping with our strict authenticity policy, no stock or third-party video is
                    shown as facility proof. When you book a pickup with SCRAP ROOT, you can request
                    photo or video updates of your vehicle&apos;s dismantling journey via WhatsApp.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={buildWhatsAppLink(
                    config.whatsappNumber,
                    'Hello SCRAP ROOT, I want to request video proof and process updates for my vehicle scrapping.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] rounded-xl"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Ask About Process Updates on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsVideoModalOpen(false)}
                  className="px-5 py-2.5 text-xs font-semibold text-[#18211D] bg-white border border-[#D9E2D9] rounded-xl cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
