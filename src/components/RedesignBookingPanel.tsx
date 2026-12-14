import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  PhoneCall,
  Mail,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Copy,
  Check,
  ArrowRight,
  RefreshCw,
  Bike,
  User,
  MapPin,
} from 'lucide-react';
import {
  BusinessConfig,
  buildTelLink,
} from '../config/businessConfig';
import { trackGA4Event } from '../config/finalSeoEngineData';
import { trackScrapRootConversion } from '../config/seoMasterCommandData';
import {
  EnquirySubmissionResult,
  openWhatsAppUrl,
  submitEnquiryToGoogleSheets,
  validateEnquiryInput,
} from '../config/googleSheetsEnquiryService';

export interface RedesignBookingFields {
  vehicleCategory: string;
  vehicleName: string;
  mobileNumber: string;
  personName: string;
  city: string;
}

interface RedesignBookingPanelProps {
  config: BusinessConfig;
  presetCategory?: string;
  presetCity?: string;
  compactHeader?: boolean;
}

const NCR_CITIES = [
  'Delhi',
  'Noida',
  'Gurugram',
  'Ghaziabad',
  'Faridabad',
  'Greater Noida',
  'Mayapuri',
  'Dwarka',
  'Najafgarh',
];

export const RedesignBookingPanel: React.FC<RedesignBookingPanelProps> = ({
  config,
  presetCategory,
  presetCity,
  compactHeader = false,
}) => {
  const [fields, setFields] = useState<RedesignBookingFields>({
    vehicleCategory: 'Two-Wheeler (Bike / Scooty / Motorcycle)',
    vehicleName: '',
    mobileNumber: '',
    personName: '',
    city: presetCity || 'Delhi',
  });

  const [contactConsent, setContactConsent] = useState<boolean>(false);
  const [honeypotWebsite, setHoneypotWebsite] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionResult, setSubmissionResult] = useState<EnquirySubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (presetCategory) {
      setFields((prev) => ({ ...prev, vehicleCategory: presetCategory }));
    }
  }, [presetCategory]);

  useEffect(() => {
    if (presetCity) {
      setFields((prev) => ({ ...prev, city: presetCity }));
    }
  }, [presetCity]);

  const handleChange = (key: keyof RedesignBookingFields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    setFormError('');
  };

  const resolveCategory = (): 'Scooty / Scooter' | 'Bike / Motorcycle' => {
    return fields.vehicleCategory.toLowerCase().includes('scoot') ||
      fields.vehicleName.toLowerCase().includes('activa') ||
      fields.vehicleName.toLowerCase().includes('jupiter') ||
      fields.vehicleName.toLowerCase().includes('scoot')
      ? 'Scooty / Scooter'
      : 'Bike / Motorcycle';
  };

  const executeSubmission = async (isRetry = false, existingEnquiryId?: string) => {
    setFormError('');
    const cleanCategory = resolveCategory();
    const input = {
      customerName: fields.personName,
      mobileNumber: fields.mobileNumber,
      vehicleType: cleanCategory,
      model: fields.vehicleName,
      locationCity: fields.city,
      sourceForm: 'RedesignBookingPanel' as const,
      contactConsent,
      honeypotValue: honeypotWebsite,
      isRetry,
      existingEnquiryId,
    };

    const validation = validateEnquiryInput(input);
    if (!validation.valid) {
      setFormError(validation.error || 'Please check your entered details.');
      return;
    }

    setIsSubmitting(true);
    const result = await submitEnquiryToGoogleSheets(input, config);
    setIsSubmitting(false);
    setSubmissionResult(result);

    if (result.status === 'saved') {
      trackScrapRootConversion('Lead', {
        vehicleCategory: `${cleanCategory} (${result.payload.model})`,
        city: result.payload.locationCity,
        sourceComponent: 'RedesignBookingPanel',
      });
      trackGA4Event('generate_lead', {
        vehicle_category: cleanCategory,
        vehicle_model: result.payload.model,
        city_region: result.payload.locationCity,
        channel: 'google_sheets_and_whatsapp',
        source_component: 'RedesignBookingPanel',
      });

      openWhatsAppUrl(result.whatsappUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await executeSubmission(false);
  };

  const hasEmail = Boolean(config.emailAddress && config.emailAddress.includes('@'));
  const mailtoUrl =
    hasEmail && submissionResult
      ? `mailto:${config.emailAddress}?subject=${encodeURIComponent(
          `SCRAP ROOT Pickup Enquiry (${submissionResult.enquiryId}) - ${fields.vehicleName}`
        )}&body=${encodeURIComponent(submissionResult.whatsappMessage)}`
      : `mailto:${config.emailAddress}`;

  return (
    <div className="bg-white border border-[#D9E2D9] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
      {!compactHeader && (
        <div className="border-b border-[#D9E2D9] pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-6 h-0.5 bg-[#C7F36B]" />
              <span className="font-mono-num text-xs font-bold tracking-widest uppercase text-[#176B52]">
                DOORSTEP VALUATION &amp; PICKUP BOOKING
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18211D] tracking-tight">
              Schedule Your Free Doorstep Pickup
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#4B5D53] max-w-md">
            Share your Vehicle Name, Mobile Number, Name, and Location/City below to receive a
            transparent two-wheeler valuation and confirm pickup.
          </p>
        </div>
      )}

      {submissionResult ? (
        <div className="space-y-6">
          {submissionResult.status === 'saved' ? (
            <div className="p-6 rounded-2xl bg-[#F5F2E9] border border-[#D9E2D9] flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#102A24] text-[#C7F36B] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-[#18211D]">
                  Enquiry Saved ({submissionResult.enquiryId}) — WhatsApp Launched
                </h3>
                <p className="text-sm text-[#4B5D53] mt-1 leading-relaxed">
                  Your details have been saved to SCRAP ROOT&apos;s Google Sheet and opened in
                  WhatsApp. You may also tap the WhatsApp button below or speak directly with our
                  Mayapuri pickup desk by phone.
                </p>
              </div>
            </div>
          ) : (
            <div
              role="alert"
              className={`p-6 rounded-2xl border flex items-start gap-4 ${
                submissionResult.status === 'failed'
                  ? 'bg-red-50 border-red-200'
                  : 'bg-amber-50 border-amber-300'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  submissionResult.status === 'failed'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3
                  className={`font-heading text-lg font-bold ${
                    submissionResult.status === 'failed' ? 'text-red-900' : 'text-amber-950'
                  }`}
                >
                  {submissionResult.status === 'failed'
                    ? 'Could Not Confirm Google Sheets Save — Send via WhatsApp or Retry'
                    : 'Ready to Send via WhatsApp (Google Sheets Sync Pending Setup)'}
                </h3>
                <p
                  className={`text-sm mt-1 leading-relaxed ${
                    submissionResult.status === 'failed' ? 'text-red-800' : 'text-amber-900'
                  }`}
                >
                  {submissionResult.errorMessage}
                </p>
              </div>
            </div>
          )}

          <div className="bg-[#102A24] text-white rounded-2xl p-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3">
              <span className="font-mono-num text-xs font-bold text-[#C7F36B]">
                PREFILLED ENQUIRY DETAILS · {submissionResult.enquiryId}
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(submissionResult.whatsappMessage);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C7F36B] hover:underline cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Details
                  </>
                )}
              </button>
            </div>
            <pre className="text-xs sm:text-sm font-mono-num text-white/90 whitespace-pre-wrap leading-relaxed">
              {submissionResult.whatsappMessage}
            </pre>
          </div>

          {submissionResult.status === 'failed' && (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => executeSubmission(true, submissionResult.enquiryId)}
              className="w-full py-3.5 px-5 text-xs font-heading font-bold text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${isSubmitting ? 'animate-spin' : ''}`} />
              <span>{isSubmitting ? 'Retrying Save...' : 'RETRY SAVING TO GOOGLE SHEETS'}</span>
            </button>
          )}

          <div
            className={`grid grid-cols-1 ${hasEmail ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-3.5`}
          >
            <a
              href={submissionResult.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackGA4Event('click_whatsapp', {
                  source_component: 'RedesignBookingPanel_PostSubmit',
                  city_region: fields.city,
                })
              }
              className="inline-flex items-center justify-center gap-2 py-4 px-5 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>SEND ON WHATSAPP</span>
            </a>

            {hasEmail && (
              <a
                href={mailtoUrl}
                className="inline-flex items-center justify-center gap-2 py-4 px-5 text-xs font-heading font-bold text-[#18211D] bg-[#F5F2E9] hover:bg-[#D9E2D9] border border-[#D9E2D9] rounded-xl transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#176B52]" />
                <span>SEND VIA EMAIL</span>
              </a>
            )}

            <a
              href={buildTelLink(config.phoneDial)}
              onClick={() =>
                trackGA4Event('click_phone', {
                  source_component: 'RedesignBookingPanel_PostSubmit',
                  city_region: fields.city,
                })
              }
              className="inline-flex items-center justify-center gap-2 py-4 px-5 text-xs font-heading font-bold text-white bg-[#176B52] hover:bg-[#102A24] rounded-xl transition-colors whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-[#C7F36B]" />
              <span>CALL PICKUP DESK</span>
            </a>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setSubmissionResult(null)}
              className="text-xs font-semibold text-[#176B52] hover:underline cursor-pointer"
            >
              ← Modify Details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* 1. Vehicle Name */}
            <div>
              <label
                htmlFor="booking-vehicle-name"
                className="block text-xs font-semibold text-[#18211D] mb-1.5"
              >
                1. Vehicle Name (Bike / Scooty Model &amp; Year) *
              </label>
              <div className="relative flex items-center">
                <Bike className="w-4 h-4 text-[#176B52] absolute left-3.5" />
                <input
                  id="booking-vehicle-name"
                  type="text"
                  value={fields.vehicleName}
                  onChange={(e) => handleChange('vehicleName', e.target.value)}
                  placeholder="e.g. Honda Activa 2012, Hero Splendor 2011"
                  className="w-full pl-10 pr-4 py-3 text-base sm:text-sm bg-[#F5F2E9]/70 border border-[#D9E2D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#176B52]"
                />
              </div>
            </div>

            {/* 2. Mobile Number */}
            <div>
              <label
                htmlFor="booking-mobile-number"
                className="block text-xs font-semibold text-[#18211D] mb-1.5"
              >
                2. Mobile Number (10 Digits) *
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 inline-flex items-center gap-1 text-xs font-bold text-[#176B52]">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>+91</span>
                </span>
                <input
                  id="booking-mobile-number"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={fields.mobileNumber}
                  onChange={(e) =>
                    handleChange('mobileNumber', e.target.value.replace(/[^\d]/g, '').slice(0, 10))
                  }
                  placeholder="10-digit mobile number"
                  className="w-full pl-14 pr-4 py-3 text-base sm:text-sm bg-[#F5F2E9]/70 border border-[#D9E2D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#176B52]"
                />
              </div>
            </div>

            {/* 3. Person Name */}
            <div>
              <label
                htmlFor="booking-person-name"
                className="block text-xs font-semibold text-[#18211D] mb-1.5"
              >
                3. Your Name *
              </label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-[#176B52] absolute left-3.5" />
                <input
                  id="booking-person-name"
                  type="text"
                  autoComplete="name"
                  value={fields.personName}
                  onChange={(e) => handleChange('personName', e.target.value)}
                  placeholder="Enter your name"
                  className="w-full pl-10 pr-4 py-3 text-base sm:text-sm bg-[#F5F2E9]/70 border border-[#D9E2D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#176B52]"
                />
              </div>
            </div>

            {/* 4. Location / City */}
            <div>
              <label
                htmlFor="booking-city"
                className="block text-xs font-semibold text-[#18211D] mb-1.5"
              >
                4. Location / City (Delhi NCR) *
              </label>
              <div className="relative flex items-center">
                <MapPin className="w-4 h-4 text-[#176B52] absolute left-3.5" />
                <input
                  id="booking-city"
                  type="text"
                  value={fields.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  placeholder="City (e.g. Delhi, Noida, Gurugram, Ghaziabad)"
                  className="w-full pl-10 pr-4 py-3 text-base sm:text-sm bg-[#F5F2E9]/70 border border-[#D9E2D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#176B52]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {NCR_CITIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleChange('city', c)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-heading font-bold transition-colors cursor-pointer border ${
                      fields.city.trim().toLowerCase() === c.toLowerCase()
                        ? 'bg-[#102A24] text-[#C7F36B] border-[#102A24]'
                        : 'bg-[#F5F2E9] text-[#18211D] border-[#D9E2D9] hover:border-[#176B52]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Explicit Enquiry Contact Consent */}
          <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F5F2E9]/70 border border-[#D9E2D9] cursor-pointer select-none">
            <input
              id="booking-contact-consent"
              type="checkbox"
              checked={contactConsent}
              onChange={(e) => {
                setContactConsent(e.target.checked);
                setFormError('');
              }}
              className="mt-0.5 h-4 w-4 rounded border-[#176B52] text-[#176B52] focus:ring-[#176B52] shrink-0 cursor-pointer"
            />
            <span className="text-xs text-[#37483F] leading-relaxed">
              I agree for SCRAP ROOT to save this pickup enquiry and contact me via Phone or
              WhatsApp (+91 85069 25495) for two-wheeler valuation and pickup scheduling.
            </span>
          </label>

          {/* Hidden Honeypot Anti-Spam Field */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="booking-hp-website">Company Website (Leave blank)</label>
            <input
              id="booking-hp-website"
              type="text"
              name="booking_company_website_hp"
              tabIndex={-1}
              autoComplete="off"
              value={honeypotWebsite}
              onChange={(e) => setHoneypotWebsite(e.target.value)}
            />
          </div>

          {formError && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700"
            >
              {formError}
            </div>
          )}

          {/* Submit Bar */}
          <div className="pt-4 border-t border-[#D9E2D9] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs text-[#77827A]">
              <ShieldCheck className="w-4 h-4 text-[#176B52] shrink-0" />
              <span>
                Free doorstep pickup · Payment at pickup after final agreement · 100% No-Misuse
                Commitment (including tyres)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildTelLink(config.phoneDial)}
                className="inline-flex items-center gap-2 px-5 py-4 text-xs font-heading font-bold text-[#18211D] bg-[#F5F2E9] hover:bg-[#D9E2D9] border border-[#D9E2D9] rounded-xl transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-[#176B52]" />
                <span>CALL US</span>
              </a>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isSubmitting ? 'SAVING ENQUIRY...' : 'GET ESTIMATE & OPEN WHATSAPP'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
