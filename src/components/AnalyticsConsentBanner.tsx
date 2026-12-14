import React, { useEffect, useState } from 'react';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  CONSENT_CHANGED_EVENT,
  MarketingConsentDecision,
  getMarketingConsentDecision,
  setMarketingTrackingConsent,
} from '../config/seoMasterCommandData';

interface AnalyticsConsentBannerProps {
  isPreferencesOpen: boolean;
  onClosePreferences: () => void;
  onOpenPrivacyPolicy: () => void;
}

export const AnalyticsConsentBanner: React.FC<AnalyticsConsentBannerProps> = ({
  isPreferencesOpen,
  onClosePreferences,
  onOpenPrivacyPolicy,
}) => {
  const [decision, setDecision] = useState<MarketingConsentDecision>(() =>
    getMarketingConsentDecision()
  );

  useEffect(() => {
    const syncConsent = () => {
      setDecision(getMarketingConsentDecision());
    };
    window.addEventListener(CONSENT_CHANGED_EVENT, syncConsent);
    window.addEventListener('storage', syncConsent);
    return () => {
      window.removeEventListener(CONSENT_CHANGED_EVENT, syncConsent);
      window.removeEventListener('storage', syncConsent);
    };
  }, []);

  const handleChoice = (granted: boolean) => {
    setMarketingTrackingConsent(granted);
    setDecision(granted ? 'granted' : 'denied');
    if (isPreferencesOpen) {
      onClosePreferences();
    }
  };

  return (
    <>
      {/* First-visit non-blocking consent bar (shown only while decision === 'unset') */}
      {decision === 'unset' && !isPreferencesOpen && (
        <aside
          role="region"
          aria-label="Cookie and Analytics Consent"
          className="fixed bottom-16 md:bottom-4 left-3 right-3 md:left-4 md:right-auto md:max-w-lg z-40 rounded-2xl bg-[#072318] text-white border border-[#176B52] shadow-2xl p-4"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#C7F36B] shrink-0 mt-0.5" />
            <div className="space-y-2.5 text-xs leading-relaxed">
              <p className="font-heading font-bold text-white text-[13px]">
                Privacy &amp; Analytics Preferences
              </p>
              <p className="text-white/80">
                Essential features (quote form, Call &amp; WhatsApp) always work without tracking.
                Optional analytics &amp; ad measurement (GA4 / Meta Pixel) stay{' '}
                <strong className="text-white">off by default</strong> until you accept. Names,
                phone numbers, emails, RC numbers, and form contents are never sent to analytics.{' '}
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPrivacyPolicy();
                  }}
                  className="underline text-[#C7F36B] hover:text-white"
                >
                  Privacy Policy
                </a>
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => handleChoice(true)}
                  className="px-3.5 py-2 rounded-xl bg-[#C7F36B] hover:bg-[#b8e855] text-[#072318] font-heading font-extrabold text-xs transition-colors cursor-pointer"
                >
                  Accept Analytics
                </button>
                <button
                  type="button"
                  onClick={() => handleChoice(false)}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-heading font-bold text-xs transition-colors cursor-pointer"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Re-openable Preferences Modal (accessible anytime via Footer "Cookie Preferences") */}
      {isPreferencesOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Cookie and Analytics Preferences"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-[#CBE5D4] shadow-2xl overflow-hidden text-[#18211D]">
            <div className="bg-[#072318] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#C7F36B]" />
                <h2 className="font-heading text-sm font-extrabold">
                  Cookie &amp; Analytics Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={onClosePreferences}
                className="p-1 rounded-lg hover:bg-white/10 text-white cursor-pointer"
                aria-label="Close preferences dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs leading-relaxed">
              <div className="rounded-xl bg-[#F4FBF6] border border-[#CBE5D4] p-3">
                <p className="font-heading font-bold text-[#072318] mb-1">
                  Current Status:{' '}
                  <span
                    className={
                      decision === 'granted'
                        ? 'text-[#0D6838]'
                        : decision === 'denied'
                        ? 'text-[#8B2635]'
                        : 'text-[#4F6659]'
                    }
                  >
                    {decision === 'granted'
                      ? 'Analytics & Marketing Accepted'
                      : decision === 'denied'
                      ? 'Analytics & Marketing Rejected'
                      : 'Not Chosen Yet (Tracking Disabled by Default)'}
                  </span>
                </p>
                <p className="text-[#4F6659]">
                  You can change your choice at any time. Rejecting optional tracking does not
                  affect the pickup quote form, vehicle catalogue, WhatsApp, or phone call buttons.
                </p>
              </div>

              <div className="space-y-2">
                <div className="p-3 rounded-xl border border-[#CBE5D4]">
                  <p className="font-heading font-bold text-[#072318]">
                    Strictly Necessary Website Functionality — Always Active
                  </p>
                  <p className="text-[#4F6659] mt-0.5">
                    Required for page navigation, vehicle model selection, quote enquiry submission,
                    and saving your privacy preference.
                  </p>
                </div>

                <div className="p-3 rounded-xl border border-[#CBE5D4]">
                  <p className="font-heading font-bold text-[#072318]">
                    Optional Analytics &amp; Measurement (GA4 / Meta Pixel) — Opt-In Only
                  </p>
                  <p className="text-[#4F6659] mt-0.5">
                    Helps measure aggregate CTA interactions (WhatsApp, Call, model views) without
                    transmitting personal names, phone numbers, emails, RC plates, or form text.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onClosePreferences();
                    onOpenPrivacyPolicy();
                  }}
                  className="text-[#0D6838] font-semibold underline hover:text-[#072318]"
                >
                  Read Privacy Policy
                </a>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleChoice(false)}
                    className="px-3.5 py-2 rounded-xl border border-[#CBE5D4] bg-white hover:bg-[#F4FBF6] text-[#072318] font-heading font-bold text-xs cursor-pointer"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChoice(true)}
                    className="px-3.5 py-2 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading font-extrabold text-xs cursor-pointer"
                  >
                    Accept Analytics
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
