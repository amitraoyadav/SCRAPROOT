import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  PhoneCall,
  Mail,
  CheckCircle2,
  ShieldCheck,
  Copy,
  Check,
  ArrowRight,
  Bike,
  User,
  MapPin,
} from 'lucide-react';
import {
  BusinessConfig,
  buildWhatsAppLink,
  buildTelLink,
} from '../config/businessConfig';
import { trackGA4Event } from '../config/finalSeoEngineData';
import { recordAttributedEnquiryLead } from '../config/phase16LeadBiEngine';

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

  const [errors, setErrors] = useState<Partial<Record<keyof RedesignBookingFields, string>>>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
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
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof RedesignBookingFields, string>> = {};
    if (!fields.vehicleName.trim() || fields.vehicleName.trim().length < 2) {
      nextErrors.vehicleName =
        'Please enter your vehicle name (e.g. Honda Activa, Hero Splendor, Bajaj Pulsar).';
    }
    const phoneDigits = fields.mobileNumber.replace(/[^\d]/g, '');
    if (phoneDigits.length !== 10) {
      nextErrors.mobileNumber = 'Enter a valid 10-digit mobile number.';
    }
    if (!fields.personName.trim() || fields.personName.trim().length < 2) {
      nextErrors.personName = 'Please enter your name.';
    }
    if (!fields.city.trim() || fields.city.trim().length < 2) {
      nextErrors.city = 'Please enter or select your city.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildPrefilledText = (): string => {
    return [
      'Hello SCRAP ROOT,',
      '',
      'I want to book a two-wheeler scrapping pickup and get a free estimate.',
      '',
      `• Vehicle Name: ${fields.vehicleName.trim()} (${fields.vehicleCategory})`,
      `• Mobile Number: +91 ${fields.mobileNumber.trim()}`,
      `• Person Name: ${fields.personName.trim()}`,
      `• Location / City: ${fields.city.trim()}`,
      '',
      'Please contact me regarding transparent valuation and doorstep pickup under your 100% No-Misuse Commitment.',
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanCategory: 'Scooty / Scooter' | 'Bike / Motorcycle' =
      fields.vehicleCategory.toLowerCase().includes('scoot') ||
      fields.vehicleName.toLowerCase().includes('activa') ||
      fields.vehicleName.toLowerCase().includes('jupiter') ||
      fields.vehicleName.toLowerCase().includes('scoot')
        ? 'Scooty / Scooter'
        : 'Bike / Motorcycle';

    recordAttributedEnquiryLead({
      vehicleCategory: cleanCategory,
      vehicleName: fields.vehicleName.trim(),
      mobileNumber: fields.mobileNumber.replace(/[^\d]/g, '').slice(0, 10),
      personName: fields.personName.trim(),
      cityLocation: fields.city.trim(),
      sourceFormComponent: 'RedesignBookingPanel',
    });

    trackGA4Event('generate_lead', {
      vehicle_category: cleanCategory,
      city_region: fields.city.trim(),
      source_component: 'RedesignBookingPanel',
    });

    const text = buildPrefilledText();
    setSubmittedSummary(text);

    const waUrl = buildWhatsAppLink(config.whatsappNumber, text);
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const mailtoUrl = submittedSummary
    ? `mailto:${config.emailAddress}?subject=${encodeURIComponent(
        `SCRAP ROOT Pickup Enquiry - ${fields.vehicleName}`
      )}&body=${encodeURIComponent(submittedSummary)}`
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
          <p className="text-xs sm:text-sm text-[#77827A] max-w-md">
            Share your Vehicle Name, Mobile Number, Name, and Location/City below to receive a
            transparent two-wheeler valuation and confirm pickup.
          </p>
        </div>
      )}

      {submittedSummary ? (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-[#F5F2E9] border border-[#D9E2D9] flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#102A24] text-[#C7F36B] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-[#18211D]">
                Enquiry Ready — WhatsApp Confirmation Launched
              </h3>
              <p className="text-sm text-[#77827A] mt-1 leading-relaxed">
                Your details have been formatted and opened in WhatsApp. You may also send your
                request via Email or speak directly with our Mayapuri pickup desk by phone.
              </p>
            </div>
          </div>

          <div className="bg-[#102A24] text-white rounded-2xl p-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3">
              <span className="font-mono-num text-xs font-bold text-[#C7F36B]">
                PREFILLED ENQUIRY DETAILS
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(submittedSummary);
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
              {submittedSummary}
            </pre>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <a
              href={buildWhatsAppLink(config.whatsappNumber, submittedSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-4 px-5 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>SEND ON WHATSAPP</span>
            </a>

            <a
              href={mailtoUrl}
              className="inline-flex items-center justify-center gap-2 py-4 px-5 text-xs font-heading font-bold text-[#18211D] bg-[#F5F2E9] hover:bg-[#D9E2D9] border border-[#D9E2D9] rounded-xl transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#176B52]" />
              <span>SEND VIA EMAIL</span>
            </a>

            <a
              href={buildTelLink(config.phoneDial)}
              className="inline-flex items-center justify-center gap-2 py-4 px-5 text-xs font-heading font-bold text-white bg-[#176B52] hover:bg-[#102A24] rounded-xl transition-colors whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-[#C7F36B]" />
              <span>CALL PICKUP DESK</span>
            </a>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setSubmittedSummary(null)}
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
              <label className="block text-xs font-semibold text-[#18211D] mb-1.5">
                1. Vehicle Name (Bike / Scooty Model) *
              </label>
              <div className="relative flex items-center">
                <Bike className="w-4 h-4 text-[#176B52] absolute left-3.5" />
                <input
                  type="text"
                  value={fields.vehicleName}
                  onChange={(e) => handleChange('vehicleName', e.target.value)}
                  placeholder="e.g. Honda Activa, Hero Splendor, Bajaj Pulsar"
                  className={`w-full pl-10 pr-4 py-3 text-base sm:text-sm bg-[#F5F2E9]/70 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#176B52] ${
                    errors.vehicleName ? 'border-red-500' : 'border-[#D9E2D9]'
                  }`}
                />
              </div>
              {errors.vehicleName && (
                <p className="text-xs text-red-600 mt-1">{errors.vehicleName}</p>
              )}
            </div>

            {/* 2. Mobile Number */}
            <div>
              <label className="block text-xs font-semibold text-[#18211D] mb-1.5">
                2. Mobile Number (10 Digits) *
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 inline-flex items-center gap-1 text-xs font-bold text-[#176B52]">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>+91</span>
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={fields.mobileNumber}
                  onChange={(e) =>
                    handleChange('mobileNumber', e.target.value.replace(/[^\d]/g, '').slice(0, 10))
                  }
                  placeholder="10-digit mobile number"
                  className={`w-full pl-14 pr-4 py-3 text-base sm:text-sm bg-[#F5F2E9]/70 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#176B52] ${
                    errors.mobileNumber ? 'border-red-500' : 'border-[#D9E2D9]'
                  }`}
                />
              </div>
              {errors.mobileNumber && (
                <p className="text-xs text-red-600 mt-1">{errors.mobileNumber}</p>
              )}
            </div>

            {/* 3. Person Name */}
            <div>
              <label className="block text-xs font-semibold text-[#18211D] mb-1.5">
                3. Your Name *
              </label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-[#176B52] absolute left-3.5" />
                <input
                  type="text"
                  value={fields.personName}
                  onChange={(e) => handleChange('personName', e.target.value)}
                  placeholder="Enter your name"
                  className={`w-full pl-10 pr-4 py-3 text-base sm:text-sm bg-[#F5F2E9]/70 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#176B52] ${
                    errors.personName ? 'border-red-500' : 'border-[#D9E2D9]'
                  }`}
                />
              </div>
              {errors.personName && (
                <p className="text-xs text-red-600 mt-1">{errors.personName}</p>
              )}
            </div>

            {/* 4. Location / City */}
            <div>
              <label className="block text-xs font-semibold text-[#18211D] mb-1.5">
                4. Location / City (Delhi NCR) *
              </label>
              <div className="relative flex items-center">
                <MapPin className="w-4 h-4 text-[#176B52] absolute left-3.5" />
                <input
                  type="text"
                  value={fields.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  placeholder="City (e.g. Delhi, Noida, Gurugram, Ghaziabad)"
                  className={`w-full pl-10 pr-4 py-3 text-base sm:text-sm bg-[#F5F2E9]/70 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#176B52] ${
                    errors.city ? 'border-red-500' : 'border-[#D9E2D9]'
                  }`}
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
              {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
            </div>
          </div>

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
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>GET ESTIMATE &amp; BOOK PICKUP</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
