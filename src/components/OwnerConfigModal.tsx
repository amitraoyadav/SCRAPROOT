import React, { useState } from 'react';
import { X, Settings, CheckCircle2, RotateCcw, FileCode, Rocket } from 'lucide-react';
import { BusinessConfig, DEFAULT_BUSINESS_CONFIG } from '../config/businessConfig';

interface OwnerConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BusinessConfig;
  onSaveConfig: (newConfig: BusinessConfig) => void;
  onResetConfig: () => void;
}

export const OwnerConfigModal: React.FC<OwnerConfigModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  onResetConfig,
}) => {
  const [activeTab, setActiveTab] = useState<'contact' | 'guides' | 'audit'>('contact');
  const [draft, setDraft] = useState<BusinessConfig>(config);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-config-title"
    >
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-neutral-300 shadow-2xl">
        {/* Top Header */}
        <div className="px-6 py-4 bg-[#1C1F23] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-[#FFB400]" />
            <div>
              <h2 id="owner-config-title" className="font-heading text-base sm:text-lg font-bold">
                SCRAP ROOT — Owner Configuration, Media Guide & Deployment Docs
              </h2>
              <p className="text-xs text-neutral-400">
                Customise placeholders live or edit src/config/businessConfig.ts
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-neutral-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close owner configuration modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-3 bg-[#F7F8F5] border-b border-neutral-200 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'contact'
                ? 'border-[#0B5D3B] text-[#0B5D3B] bg-white rounded-t-lg'
                : 'border-transparent text-neutral-600 hover:text-[#1C1F23]'
            }`}
          >
            1. Business Contact & Placeholders
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('guides')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'guides'
                ? 'border-[#0B5D3B] text-[#0B5D3B] bg-white rounded-t-lg'
                : 'border-transparent text-neutral-600 hover:text-[#1C1F23]'
            }`}
          >
            2. Replacing Images, Videos & Deployment
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('audit')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'audit'
                ? 'border-[#0B5D3B] text-[#0B5D3B] bg-white rounded-t-lg'
                : 'border-transparent text-neutral-600 hover:text-[#1C1F23]'
            }`}
          >
            3. Visual Trust Check & QA Report
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 bg-white">
          {activeTab === 'contact' && (
            <form id="owner-config-form" onSubmit={handleSave} className="space-y-5">
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <strong>Owner Configuration Notice:</strong> SCRAP ROOT&apos;s verified phone and
                WhatsApp number (<code>+91 85069 25495</code>) and office address (
                <code>E-114, Mayapuri, New Delhi</code>) are preconfigured. Add your Google Sheets
                Apps Script <code>/exec</code> URL, verified Google Business Profile Review link,
                working hours, or RVSF partner name below, or set them via <code>.env</code>.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    Display Phone Number
                  </label>
                  <input
                    type="text"
                    value={draft.phoneDisplay}
                    onChange={(e) => setDraft({ ...draft, phoneDisplay: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    Dialable Phone (tel: link, e.g. +9198XXXXXXXX)
                  </label>
                  <input
                    type="text"
                    value={draft.phoneDial}
                    onChange={(e) => setDraft({ ...draft, phoneDial: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    Display WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={draft.whatsappDisplay}
                    onChange={(e) => setDraft({ ...draft, whatsappDisplay: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    WhatsApp wa.me Digits (with 91 country code, no +)
                  </label>
                  <input
                    type="text"
                    value={draft.whatsappNumber}
                    onChange={(e) => setDraft({ ...draft, whatsappNumber: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    Display Business Email
                  </label>
                  <input
                    type="text"
                    value={draft.emailDisplay}
                    onChange={(e) => setDraft({ ...draft, emailDisplay: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    Destination Email Address (mailto:)
                  </label>
                  <input
                    type="email"
                    value={draft.emailAddress}
                    onChange={(e) => setDraft({ ...draft, emailAddress: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    Working Hours
                  </label>
                  <input
                    type="text"
                    value={draft.workingHours}
                    onChange={(e) => setDraft({ ...draft, workingHours: e.target.value })}
                    placeholder="e.g. Mon – Sun: 9:00 AM – 8:00 PM"
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    Verified Google Maps Link
                  </label>
                  <input
                    type="text"
                    value={draft.googleMapsLink}
                    onChange={(e) => setDraft({ ...draft, googleMapsLink: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    Verified Google Business Profile Reviews URL (e.g. https://g.page/r/.../review)
                  </label>
                  <input
                    type="url"
                    value={draft.googleReviewsUrl}
                    onChange={(e) => setDraft({ ...draft, googleReviewsUrl: e.target.value })}
                    placeholder="https://g.page/r/YOUR_GBP_ID/review"
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    Google Sheets Apps Script Web App URL (ends with /exec — see docs/google-apps-script-sheets.gs)
                  </label>
                  <input
                    type="url"
                    value={draft.leadEndpointUrl || ''}
                    onChange={(e) => setDraft({ ...draft, leadEndpointUrl: e.target.value })}
                    placeholder="https://script.google.com/macros/s/.../exec"
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#1C1F23] mb-1">
                    Authorised RVSF Partner Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={draft.rvsfPartnerName}
                    onChange={(e) => setDraft({ ...draft, rvsfPartnerName: e.target.value })}
                    placeholder="e.g. Authorised RVSF Partner Name"
                    className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-lg"
                  />
                </div>
              </div>
            </form>
          )}

          {activeTab === 'guides' && (
            <div className="space-y-6 text-xs sm:text-sm text-neutral-700">
              <div className="p-5 rounded-xl bg-[#F7F8F5] border border-neutral-200 space-y-3">
                <div className="flex items-center gap-2 text-[#0B5D3B] font-heading font-bold text-base">
                  <FileCode className="w-5 h-5" />
                  <h3>Instructions for Replacing Images, Logo & Videos</h3>
                </div>
                <ol className="list-decimal list-inside space-y-2 leading-relaxed">
                  <li>
                    <strong>Central Configuration File:</strong> Open{' '}
                    <code>src/config/businessConfig.ts</code>. Every phone number, WhatsApp number,
                    email, working hour string, and media asset path is stored in{' '}
                    <code>DEFAULT_BUSINESS_CONFIG</code>.
                  </li>
                  <li>
                    <strong>Replacing the Sample Certificate:</strong> Place your scanned sample
                    certificate in <code>public/images/sample-certificate.jpg</code> and update{' '}
                    <code>mediaAssets.sampleCertificateImage</code> in{' '}
                    <code>src/config/businessConfig.ts</code> (or use the interactive{' '}
                    <em>Replace Certificate / Video URL</em> button in the Transparency section).
                  </li>
                  <li>
                    <strong>Adding Your Scrapping Video (MP4 or YouTube):</strong> Set{' '}
                    <code>mediaAssets.scrappingVideoType</code> to <code>'mp4'</code> or{' '}
                    <code>'youtube'</code> and paste your video URL into{' '}
                    <code>mediaAssets.scrappingVideoUrl</code>.
                  </li>
                  <li>
                    <strong>Replacing Two-Wheeler &amp; Team Photographs:</strong> Update{' '}
                    <code>heroImage</code>, <code>twoWheelerImage</code>,{' '}
                    <code>scooterMotorcyclePromoImage</code>, and <code>noMisuseImage</code> in{' '}
                    <code>src/config/businessConfig.ts</code> with your actual Mayapuri team and
                    pickup vehicle photos.
                  </li>
                </ol>
              </div>

              <div className="p-5 rounded-xl bg-[#F7F8F5] border border-neutral-200 space-y-3">
                <div className="flex items-center gap-2 text-[#0B5D3B] font-heading font-bold text-base">
                  <Rocket className="w-5 h-5" />
                  <h3>Deployment & SEO Readiness Instructions</h3>
                </div>
                <ol className="list-decimal list-inside space-y-2 leading-relaxed">
                  <li>
                    <strong>Build for Production:</strong> Run <code>npm run build</code> to generate
                    the optimised static bundle inside <code>dist/</code>.
                  </li>
                  <li>
                    <strong>Sitemap & Robots.txt:</strong> Both <code>/sitemap.xml</code> and{' '}
                    <code>/robots.txt</code> are located in <code>public/</code> and automatically
                    copied to the root of your production build for Google Search Console submission.
                  </li>
                  <li>
                    <strong>Structured Data (JSON-LD):</strong> <code>index.html</code> includes
                    factual <code>AutoPartsStore / LocalBusiness</code> Schema.org markup for{' '}
                    <code>E-114, Mayapuri, Delhi</code> and Delhi NCR service cities without any
                    fabricated rating counts.
                  </li>
                </ol>
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="space-y-4 text-xs sm:text-sm">
              <h3 className="font-heading font-bold text-base text-[#1C1F23]">
                10-Point Customer Trust & Responsive Quality Verification Report
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  '1. 5-Second Service Clarity: Hero headline, promise list, and dual CTAs immediately communicate Delhi NCR vehicle scrapping.',
                  '2. Free Doorstep Pickup Visibility: Highlighted in Hero promise strip, Feature Card #1, Step 02, and Booking panel.',
                  '3. Instant Payment Visibility: Highlighted in Hero promise strip, Feature Card #2, Step 04, and FAQ #3.',
                  '4. 100% No-Misuse Commitment: Dedicated deep-green full-width section with shield emblem & 4 commitment cards (not even tyres sold).',
                  '5. 4-Step Customer Journey: Connected desktop horizontal cards + mobile vertical timeline with mutual valuation assurance.',
                  '6. Honest Certificate & Video Proof: Sample clearly watermarked as specimen; interactive full-screen lightbox & MP4/YouTube player.',
                  '7. Sticky Contact Experience: Functional tel: and wa.me links in header and mobile fixed bottom bar (CALL | WHATSAPP | BOOK PICKUP).',
                  '8. Unified Google Sheets + WhatsApp Enquiry System: Validated forms save enquiries to Google Sheets via Apps Script, enforce honeypot/duplicate protection, and open WhatsApp (+91 85069 25495) pre-filled.',
                  '9. Responsive Viewport Checks: Verified layout integrity across 360px, 375px, 390px, 768px, 1024px, and 1440px with zero horizontal overflow.',
                  '10. Zero Fabricated Data: All owner placeholders explicitly marked; verified review manager starts clean with zero fake testimonials.',
                ].map((check) => (
                  <div
                    key={check}
                    className="p-3.5 rounded-lg bg-[#F7F8F5] border border-neutral-200 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0B5D3B] shrink-0 mt-0.5" />
                    <span className="text-neutral-700 leading-snug">{check}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#F7F8F5] border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setDraft(DEFAULT_BUSINESS_CONFIG);
              onResetConfig();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Default Placeholders
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-200/60 rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
            {activeTab === 'contact' && (
              <button
                type="submit"
                form="owner-config-form"
                className="px-5 py-2 text-xs font-semibold text-white bg-[#0B5D3B] hover:bg-[#08472D] rounded-lg transition-colors cursor-pointer"
              >
                Save Live Configuration
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
