import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  PhoneCall,
  MessageSquare,
  Mail,
  Copy,
  Check,
  RotateCcw,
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

export type WizardVehicleCategory = 'Scooty / Scooter' | 'Bike / Motorcycle';

export interface SmartEnquiryData {
  vehicleType: WizardVehicleCategory;
  vehicleName: string;
  mobileNumber: string;
  personName: string;
  city: string;
}

const SESSION_STORAGE_KEY = 'scrap_root_quick_4field_estimate_v1';

const DEFAULT_WIZARD_DATA: SmartEnquiryData = {
  vehicleType: 'Scooty / Scooter',
  vehicleName: '',
  mobileNumber: '',
  personName: '',
  city: 'Delhi',
};

const QUICK_MODELS = [
  'Honda Activa',
  'TVS Jupiter',
  'Suzuki Access',
  'Hero Splendor',
  'Honda Shine',
  'Bajaj Pulsar',
  'Royal Enfield Bullet',
];

const QUICK_CITIES = [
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

interface SmartEnquiryWizardProps {
  config: BusinessConfig;
  presetVehicleType?: string;
  presetCity?: string;
  onNavigatePrivacy?: () => void;
}

export const SmartEnquiryWizard: React.FC<SmartEnquiryWizardProps> = ({
  config,
  presetVehicleType,
  presetCity,
  onNavigatePrivacy,
}) => {
  const [data, setData] = useState<SmartEnquiryData>(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_WIZARD_DATA, ...parsed };
      }
    } catch {
      // ignore
    }
    return DEFAULT_WIZARD_DATA;
  });

  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionState, setSubmissionState] = useState<{
    message: string;
    endpointSaved: boolean;
  } | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!presetVehicleType) return;
    const normalized = presetVehicleType.toLowerCase();
    const mapped: WizardVehicleCategory = normalized.includes('scoot')
      ? 'Scooty / Scooter'
      : 'Bike / Motorcycle';
    setData((prev) => ({ ...prev, vehicleType: mapped }));
  }, [presetVehicleType]);

  useEffect(() => {
    if (presetCity) {
      setData((prev) => ({ ...prev, city: presetCity }));
    }
  }, [presetCity]);

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  const updateField = <K extends keyof SmartEnquiryData>(
    key: K,
    value: SmartEnquiryData[K]
  ) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const validateForm = (): boolean => {
    setError('');
    if (!data.vehicleName.trim() || data.vehicleName.trim().length < 2) {
      setError('Please enter your Vehicle Name (e.g. Honda Activa, Hero Splendor, Bajaj Pulsar).');
      return false;
    }
    const phoneDigits = data.mobileNumber.replace(/[^\d]/g, '');
    if (phoneDigits.length !== 10) {
      setError('Please enter a valid 10-digit Mobile Number.');
      return false;
    }
    if (!data.personName.trim() || data.personName.trim().length < 2) {
      setError('Please enter your Name.');
      return false;
    }
    if (!data.city.trim() || data.city.trim().length < 2) {
      setError('Please enter or select your Location / City (e.g. Delhi, Noida, Gurugram).');
      return false;
    }
    return true;
  };

  const buildPrefilledEnquiryText = (): string => {
    return [
      'Hello SCRAP ROOT,',
      '',
      'I would like to request a two-wheeler scrapping estimate and check free doorstep pickup availability.',
      '',
      `• Two-Wheeler Category: ${data.vehicleType}`,
      `• Vehicle Name: ${data.vehicleName.trim()}`,
      `• Mobile Number: +91 ${data.mobileNumber.trim()}`,
      `• Person Name: ${data.personName.trim()}`,
      `• Location / City: ${data.city.trim()}`,
      '',
      'Please share the transparent valuation under your 100% No-Misuse Commitment.',
    ].join('\n');
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    const message = buildPrefilledEnquiryText();
    let endpointSaved = false;

    recordAttributedEnquiryLead({
      vehicleCategory: data.vehicleType,
      vehicleName: data.vehicleName.trim(),
      mobileNumber: data.mobileNumber.replace(/[^\d]/g, '').slice(0, 10),
      personName: data.personName.trim(),
      cityLocation: data.city.trim(),
      sourceFormComponent: 'SmartEnquiryWizard',
    });

    trackGA4Event('generate_lead', {
      vehicle_category: data.vehicleType,
      city_region: data.city.trim(),
      source_component: 'SmartEnquiryWizard',
    });

    if (config.leadEndpointUrl && config.leadEndpointUrl.trim().startsWith('http')) {
      try {
        const res = await fetch(config.leadEndpointUrl.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'SCRAP ROOT Two-Wheeler Estimate Form',
            submittedAt: new Date().toISOString(),
            ...data,
          }),
        });
        if (res.ok) {
          endpointSaved = true;
        }
      } catch {
        endpointSaved = false;
      }
    }

    setIsSubmitting(false);
    setSubmissionState({ message, endpointSaved });

    const waUrl = buildWhatsAppLink(config.whatsappNumber, message);
    const linkEl = document.createElement('a');
    linkEl.href = waUrl;
    linkEl.target = '_blank';
    linkEl.rel = 'noopener noreferrer';
    document.body.appendChild(linkEl);
    linkEl.click();
    document.body.removeChild(linkEl);
  };

  const handleReset = () => {
    setSubmissionState(null);
    setData(DEFAULT_WIZARD_DATA);
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const mailtoUrl = submissionState
    ? `mailto:${config.emailAddress}?subject=${encodeURIComponent(
        `SCRAP ROOT Two-Wheeler Estimate Request - ${data.vehicleName}`
      )}&body=${encodeURIComponent(submissionState.message)}`
    : `mailto:${config.emailAddress}`;

  return (
    <div
      id="smart-estimate-wizard"
      className="bg-white text-[#18211D] rounded-2xl border border-[#D9E2D9] shadow-xl overflow-hidden"
    >
      {/* Top Header */}
      <div className="bg-[#0B3829] text-white px-5 py-5 sm:px-7">
        <span className="font-mono-num text-[11px] uppercase tracking-widest text-[#C7F36B] font-bold block">
          QUICK TWO-WHEELER VALUATION &amp; PICKUP DESK
        </span>
        <h2 className="font-heading text-lg sm:text-2xl font-bold text-white mt-0.5 leading-snug">
          Get a Free Estimate for Your Bike or Scooty
        </h2>
        <p className="text-xs text-white/80 mt-1">
          Enter your Vehicle Name, Mobile Number, Name, and City for transparent valuation and free
          doorstep pickup across Delhi NCR.
        </p>
      </div>

      {/* Form Body */}
      <div className="p-5 sm:p-7">
        {submissionState ? (
          <div className="space-y-5 animate-step-enter">
            <div className="p-4 rounded-xl bg-[#F5F2E9] border border-[#D9E2D9] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#102A24] text-[#C7F36B] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#18211D]">
                  {submissionState.endpointSaved
                    ? 'Estimate Request Submitted & Opened in WhatsApp'
                    : 'Estimate Request Prepared — Complete Send via WhatsApp or Email'}
                </h3>
                <p className="text-xs sm:text-sm text-[#77827A] mt-1 leading-relaxed">
                  Your two-wheeler details ({data.vehicleName} · {data.city}) are formatted below
                  and opened in WhatsApp.
                </p>
              </div>
            </div>

            <div className="bg-[#102A24] text-white rounded-xl p-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5 mb-2.5">
                <span className="text-[11px] font-mono-num font-bold text-[#C7F36B]">
                  YOUR ENQUIRY DETAILS
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(submissionState.message);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C7F36B] hover:underline cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Text
                    </>
                  )}
                </button>
              </div>
              <pre className="text-xs font-mono-num text-white/90 whitespace-pre-wrap leading-relaxed">
                {submissionState.message}
              </pre>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <a
                href={buildWhatsAppLink(config.whatsappNumber, submissionState.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>SEND ON WHATSAPP →</span>
              </a>

              <a
                href={mailtoUrl}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-heading font-bold text-[#18211D] bg-[#F5F2E9] hover:bg-[#D9E2D9] border border-[#D9E2D9] rounded-xl transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#176B52]" />
                <span>SEND VIA EMAIL</span>
              </a>

              <a
                href={buildTelLink(config.phoneDial)}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-heading font-bold text-white bg-[#102A24] hover:bg-[#176B52] rounded-xl transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-[#C7F36B]" />
                <span>CALL PICKUP DESK</span>
              </a>
            </div>

            <div className="pt-3 border-t border-[#D9E2D9] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSubmissionState(null)}
                className="text-xs font-semibold text-[#176B52] hover:underline cursor-pointer"
              >
                ← Edit Enquiry Details
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs text-[#77827A] hover:text-[#18211D] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleFinalSubmit} noValidate className="space-y-4">
            {/* Two-Wheeler Type Toggle */}
            <div className="grid grid-cols-2 gap-2.5">
              {(['Scooty / Scooter', 'Bike / Motorcycle'] as WizardVehicleCategory[]).map(
                (typeOpt) => {
                  const selected = data.vehicleType === typeOpt;
                  return (
                    <button
                      key={typeOpt}
                      type="button"
                      onClick={() => updateField('vehicleType', typeOpt)}
                      className={`py-3 px-4 rounded-xl border font-heading text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#102A24] text-[#C7F36B] border-[#102A24]'
                          : 'bg-[#F5F2E9]/70 text-[#18211D] border-[#D9E2D9] hover:border-[#36A66A]'
                      }`}
                    >
                      <span>{typeOpt}</span>
                    </button>
                  );
                }
              )}
            </div>

            {/* 1. VEHICLE NAME */}
            <div>
              <label
                htmlFor="wizard-vehicle-name"
                className="block text-xs font-heading font-bold text-[#18211D] mb-1.5"
              >
                1. Vehicle Name *
              </label>
              <div className="relative flex items-center">
                <Bike className="w-4 h-4 text-[#176B52] absolute left-3.5" />
                <input
                  id="wizard-vehicle-name"
                  type="text"
                  value={data.vehicleName}
                  onChange={(e) => updateField('vehicleName', e.target.value)}
                  placeholder="e.g. Honda Activa, Hero Splendor, Bajaj Pulsar, Royal Enfield"
                  className="w-full pl-10 pr-3.5 py-3 text-base sm:text-sm bg-[#F5F2E9]/60 border border-[#D9E2D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#36A66A]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {QUICK_MODELS.map((model) => (
                  <button
                    key={model}
                    type="button"
                    onClick={() => updateField('vehicleName', model)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-full border transition-colors cursor-pointer ${
                      data.vehicleName.trim().toLowerCase() === model.toLowerCase()
                        ? 'bg-[#102A24] text-[#C7F36B] border-[#102A24]'
                        : 'bg-[#F5F2E9] text-[#18211D] border-[#D9E2D9] hover:border-[#36A66A]'
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. MOBILE NUMBER & 3. PERSON NAME */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="wizard-mobile"
                  className="block text-xs font-heading font-bold text-[#18211D] mb-1.5"
                >
                  2. Mobile Number *
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 inline-flex items-center gap-1 text-xs font-bold text-[#176B52]">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>+91</span>
                  </span>
                  <input
                    id="wizard-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={data.mobileNumber}
                    onChange={(e) =>
                      updateField(
                        'mobileNumber',
                        e.target.value.replace(/[^\d]/g, '').slice(0, 10)
                      )
                    }
                    placeholder="10-digit Mobile Number"
                    className="w-full pl-14 pr-3.5 py-3 text-base sm:text-sm bg-[#F5F2E9]/60 border border-[#D9E2D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#36A66A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="wizard-person-name"
                  className="block text-xs font-heading font-bold text-[#18211D] mb-1.5"
                >
                  3. Your Name *
                </label>
                <div className="relative flex items-center">
                  <User className="w-4 h-4 text-[#176B52] absolute left-3.5" />
                  <input
                    id="wizard-person-name"
                    type="text"
                    autoComplete="name"
                    value={data.personName}
                    onChange={(e) => updateField('personName', e.target.value)}
                    placeholder="Your Name"
                    className="w-full pl-10 pr-3.5 py-3 text-base sm:text-sm bg-[#F5F2E9]/60 border border-[#D9E2D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#36A66A]"
                  />
                </div>
              </div>
            </div>

            {/* 4. LOCATION / CITY */}
            <div>
              <label
                htmlFor="wizard-city"
                className="block text-xs font-heading font-bold text-[#18211D] mb-1.5"
              >
                4. Location / City *
              </label>
              <div className="relative flex items-center">
                <MapPin className="w-4 h-4 text-[#176B52] absolute left-3.5" />
                <input
                  id="wizard-city"
                  type="text"
                  value={data.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="City (e.g. Delhi, Noida, Gurugram, Ghaziabad, Faridabad)"
                  className="w-full pl-10 pr-3.5 py-3 text-base sm:text-sm bg-[#F5F2E9]/60 border border-[#D9E2D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#36A66A]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {QUICK_CITIES.map((cityOpt) => (
                  <button
                    key={cityOpt}
                    type="button"
                    onClick={() => updateField('city', cityOpt)}
                    className={`px-2.5 py-1 text-[11px] font-heading font-bold rounded-full border transition-colors cursor-pointer ${
                      data.city.trim().toLowerCase() === cityOpt.toLowerCase()
                        ? 'bg-[#102A24] text-[#C7F36B] border-[#102A24]'
                        : 'bg-[#F5F2E9] text-[#18211D] border-[#D9E2D9] hover:border-[#36A66A]'
                    }`}
                  >
                    {cityOpt}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-5 text-sm font-heading font-bold text-[#102A24] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <span>
                {isSubmitting ? 'PREPARING ESTIMATE...' : 'Check Pickup & Get Estimate'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 border-t border-[#D9E2D9] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#77827A]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#36A66A]" />
                <span>100% No-Misuse Commitment — not even tyres resold</span>
              </span>
              {onNavigatePrivacy && (
                <button
                  type="button"
                  onClick={onNavigatePrivacy}
                  className="text-[#176B52] font-semibold hover:underline cursor-pointer"
                >
                  Privacy Policy
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
