import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  PhoneCall,
  MapPin,
  User,
  Bike,
  CheckCircle2,
  MessageSquare,
  Copy,
  Check,
  RotateCcw,
} from 'lucide-react';
import {
  BusinessConfig,
  buildWhatsAppLink,
  buildTelLink,
} from '../config/businessConfig';
import { trackScrapRootConversion } from '../config/seoMasterCommandData';
import { trackGA4Event } from '../config/finalSeoEngineData';
import { recordAttributedEnquiryLead } from '../config/phase16LeadBiEngine';

export type CompactVehicleOption = 'Scooty' | 'Bike';

interface CompactEstimateCardProps {
  config: BusinessConfig;
  presetCategory?: string;
  presetCity?: string;
  presetPincode?: string;
  focusInputId?: string | null;
  onOpenDetailedWizard?: () => void;
}

const QUICK_NCR_CITIES = [
  'Delhi',
  'Dwarka',
  'Najafgarh',
  'Janakpuri',
  'Uttam Nagar',
  'Rohini',
  'Noida',
  'Gurgaon',
  'Ghaziabad',
  'Faridabad',
];

const LAST_SUBMIT_TS_KEY = 'scrap_root_last_pickup_submit_ts';
const RATE_LIMIT_COOLDOWN_MS = 30_000; // 30 seconds spam rate limit

export const CompactEstimateCard: React.FC<CompactEstimateCardProps> = ({
  config,
  presetCategory,
  presetCity,
  focusInputId,
}) => {
  const [vehicleType, setVehicleType] = useState<CompactVehicleOption>('Scooty');
  const [vehicleName, setVehicleName] = useState<string>('');
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [personName, setPersonName] = useState<string>('');
  const [cityLocation, setCityLocation] = useState<string>(presetCity || 'Delhi');
  // Honeypot anti-spam field (must remain empty for human visitors)
  const [honeypotWebsite, setHoneypotWebsite] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [formStarted, setFormStarted] = useState<boolean>(false);

  const triggerFormStartOnce = () => {
    if (!formStarted) {
      setFormStarted(true);
      trackGA4Event('form_start', {
        form_id: 'compact_4_field_estimate',
        vehicle_category: vehicleType,
      });
    }
  };

  useEffect(() => {
    if (!presetCategory) return;
    const lower = presetCategory.toLowerCase();
    if (lower.includes('scoot')) setVehicleType('Scooty');
    else setVehicleType('Bike');
  }, [presetCategory]);

  useEffect(() => {
    if (presetCity) {
      setCityLocation(presetCity);
    }
  }, [presetCity]);

  useEffect(() => {
    if (focusInputId) {
      const mappedId =
        focusInputId === 'compact-reg-no'
          ? 'compact-vehicle-name'
          : focusInputId === 'compact-pincode'
          ? 'compact-city-location'
          : focusInputId;
      const el = document.getElementById(mappedId);
      if (el) {
        el.focus();
      }
    }
  }, [focusInputId]);

  const buildPrefilledWhatsAppText = () => {
    const vName = vehicleName.trim() || `${vehicleType} (Model to be shared)`;
    const pName = personName.trim() || 'Customer';
    const cLoc = cityLocation.trim() || 'Delhi NCR';
    const mNum = mobileNumber.replace(/[^\d]/g, '');
    return [
      'Hello SCRAP ROOT,',
      '',
      'I want to request a doorstep pickup and scrap valuation for my two-wheeler:',
      `• Vehicle Name: ${vName} (${vehicleType})`,
      mNum ? `• Mobile Number: +91 ${mNum}` : '• Mobile Number: [Sharing on WhatsApp]',
      `• Your Name: ${pName}`,
      `• Location / City: ${cLoc}`,
    ].join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 1. Honeypot spam protection check
    if (honeypotWebsite.trim().length > 0) {
      setError('Spam check triggered. Please clear automated fields and try again.');
      return;
    }

    // 2. Rate-limiting spam protection check (30s cooldown)
    try {
      const lastTs = Number(sessionStorage.getItem(LAST_SUBMIT_TS_KEY) || '0');
      if (lastTs > 0 && Date.now() - lastTs < RATE_LIMIT_COOLDOWN_MS) {
        const waitSec = Math.ceil((RATE_LIMIT_COOLDOWN_MS - (Date.now() - lastTs)) / 1000);
        setError(`Please wait ${waitSec} seconds before sending another pickup request.`);
        return;
      }
    } catch {
      // ignore storage restrictions
    }

    const cleanPersonName = personName.trim();
    if (!cleanPersonName || cleanPersonName.length < 2) {
      setError('Please enter your Name.');
      return;
    }

    const cleanMobile = mobileNumber.replace(/[^\d]/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanMobile) && cleanMobile.length !== 10) {
      setError('Please enter a valid 10-digit Phone Number.');
      return;
    }

    const cleanCity = cityLocation.trim();
    if (!cleanCity || cleanCity.length < 2) {
      setError('Please enter or select your Area (e.g. Delhi, Dwarka, Rohini, Noida, Gurgaon).');
      return;
    }

    const cleanVehicleName = vehicleName.trim();
    if (!cleanVehicleName || cleanVehicleName.length < 2) {
      setError('Please enter your Vehicle Model & Year (e.g. Honda Activa 2012, Hero Splendor 2011).');
      return;
    }

    setIsSending(true);

    const message = [
      'Hello SCRAP ROOT,',
      '',
      'I want to check doorstep pickup availability and get a free two-wheeler scrapping estimate.',
      '',
      `• Two-Wheeler Category: ${vehicleType === 'Scooty' ? 'Scooty / Scooter' : 'Bike / Motorcycle'}`,
      `• Vehicle Name: ${cleanVehicleName}`,
      `• Mobile Number: +91 ${cleanMobile}`,
      `• Person Name: ${cleanPersonName}`,
      `• Location / City: ${cleanCity}`,
      '',
      'Please share the transparent valuation and pickup schedule.',
    ].join('\n');

    // Placeholder / configurable backend endpoint submission before showing success state
    if (config.leadEndpointUrl && config.leadEndpointUrl.trim().startsWith('http')) {
      try {
        await fetch(config.leadEndpointUrl.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'SCRAP ROOT Two-Wheeler Pickup Form',
            vehicleType,
            vehicleName: cleanVehicleName,
            mobileNumber: cleanMobile,
            personName: cleanPersonName,
            locationCity: cleanCity,
            submittedAt: new Date().toISOString(),
          }),
        });
      } catch {
        // Fallback to local attributed lead store + WhatsApp handoff
      }
    }

    recordAttributedEnquiryLead({
      vehicleCategory: vehicleType === 'Scooty' ? 'Scooty / Scooter' : 'Bike / Motorcycle',
      vehicleName: cleanVehicleName,
      mobileNumber: cleanMobile,
      personName: cleanPersonName,
      cityLocation: cleanCity,
      sourceFormComponent: 'CompactEstimateCard',
    });

    trackScrapRootConversion('Lead', {
      vehicleCategory: `${vehicleType} (${cleanVehicleName})`,
      city: cleanCity,
      sourceComponent: 'CompactEstimateCard',
    });
    trackScrapRootConversion('PickupBookingSubmission', {
      vehicleCategory: `${vehicleType} (${cleanVehicleName})`,
      city: cleanCity,
      sourceComponent: 'CompactEstimateCard',
    });

    // PII-safe GA4 events (never sends mobile number or person name)
    trackGA4Event('form_submit', {
      form_id: 'compact_4_field_estimate',
      vehicle_category: vehicleType,
      city_region: cleanCity,
    });
    trackGA4Event('generate_lead', {
      vehicle_category: vehicleType,
      city_region: cleanCity,
      lead_channel: 'whatsapp_and_web',
    });
    trackGA4Event('pickup_booking', {
      vehicle_category: vehicleType,
      city_region: cleanCity,
    });

    try {
      sessionStorage.setItem(LAST_SUBMIT_TS_KEY, String(Date.now()));
    } catch {
      // ignore
    }

    setIsSending(false);
    setSubmittedText(message);
  };

  const vehicleOptions: Array<{
    id: CompactVehicleOption;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'Scooty',
      label: 'Scooty / Scooter',
      icon: (
        <svg
          className="w-5 h-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="6" cy="18" r="2.8" />
          <circle cx="18" cy="18" r="2.8" />
          <path
            d="M9 18h6l2-8h-3M14 6h3l1 12M6 15a4 4 0 0 1 4-4h3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: 'Bike',
      label: 'Bike / Motorcycle',
      icon: (
        <svg
          className="w-5 h-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="5.5" cy="17.5" r="3.2" />
          <circle cx="18.5" cy="17.5" r="3.2" />
          <path
            d="M15 6h3l2 5M5.5 17.5L9 10h6l3.5 7.5M9 10L7 7H4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-white text-[#18211D] rounded-2xl p-4 sm:p-5 shadow-xl border border-[#CBE5D4]">
      <div className="text-center mb-3">
        <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#0B3829] tracking-tight">
          Get a Free Scrap Quote
        </h2>
        <p className="text-[11px] sm:text-xs text-[#4F6659] mt-0.5">
          Free Pickup · On-the-Spot UPI / Cash Payment · Delhi NCR
        </p>
      </div>

      {submittedText ? (
        <div className="space-y-3 animate-step-enter">
          <div className="p-3 rounded-xl bg-[#EAF7EE] border border-[#36A66A]/40 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-heading text-xs sm:text-sm font-bold text-[#0B3829]">
                Opened in WhatsApp
              </h3>
              <p className="text-[11px] text-[#18211D]/80 mt-0.5 leading-snug">
                {personName} · {vehicleName} ({vehicleType}) · {cityLocation}
              </p>
            </div>
          </div>

          <div className="bg-[#F4FAF6] border border-[#CBE5D4] rounded-xl p-2.5">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono-num text-[10px] font-bold text-[#0D6838] uppercase">
                SUMMARY
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(submittedText);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D6838] hover:underline cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="text-[11px] font-mono-num text-[#18211D] whitespace-pre-wrap leading-snug">
              {submittedText}
            </pre>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={buildWhatsAppLink(config.whatsappNumber, submittedText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackGA4Event('click_whatsapp', {
                  source_component: 'CompactEstimateCard_PostSubmit',
                  vehicle_category: vehicleType,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-heading font-bold text-white bg-[#0D6838] hover:bg-[#094D29] rounded-xl transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#C7F36B]" />
              <span>WhatsApp →</span>
            </a>

            <a
              href={buildTelLink(config.phoneDial)}
              onClick={() =>
                trackGA4Event('click_phone', {
                  source_component: 'CompactEstimateCard_PostSubmit',
                  vehicle_category: vehicleType,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-heading font-bold text-[#0B3829] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Desk</span>
            </a>
          </div>

          <div className="pt-1.5 border-t border-[#CBE5D4] flex items-center justify-between text-[11px]">
            <button
              type="button"
              onClick={() => setSubmittedText(null)}
              className="font-semibold text-[#0D6838] hover:underline cursor-pointer"
            >
              ← Edit
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmittedText(null);
                setVehicleName('');
                setMobileNumber('');
                setPersonName('');
                setCityLocation(presetCity || 'Delhi');
              }}
              className="inline-flex items-center gap-1 text-[#4F6659] hover:text-[#18211D] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
          {/* Two-Wheeler Options: Scooty | Bike */}
          <div
            className="grid grid-cols-2 gap-2"
            role="radiogroup"
            aria-label="Select two-wheeler type"
          >
            {vehicleOptions.map((opt) => {
              const isSelected = vehicleType === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setVehicleType(opt.id);
                    setError('');
                    trackGA4Event('vehicle_category_selection', {
                      vehicle_category: opt.id,
                      source_component: 'CompactEstimateCard',
                    });
                  }}
                  className={`py-2 px-2.5 rounded-xl border font-heading text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#E6F7EB] border-[#0D6838] text-[#0B3829] shadow-2xs ring-1 ring-[#0D6838]'
                      : 'bg-white border-[#CBE5D4] text-[#18211D] hover:bg-[#F3FAF5]'
                  }`}
                >
                  <span className={isSelected ? 'text-[#0D6838]' : 'text-[#176B52]'}>
                    {opt.icon}
                  </span>
                  <span>{opt.id === 'Scooty' ? 'Scooty' : 'Bike'}</span>
                </button>
              );
            })}
          </div>

          {/* Row: 1. NAME & 2. PHONE */}
          <div className="grid grid-cols-2 gap-2">
            {/* 1. Name */}
            <div>
              <label
                htmlFor="compact-person-name"
                className="block text-[10px] font-heading font-bold text-[#0B3829] uppercase tracking-wider mb-1"
              >
                Name *
              </label>
              <div className="relative flex items-center">
                <User className="w-3.5 h-3.5 text-[#0D6838] absolute left-2.5 shrink-0" />
                <input
                  id="compact-person-name"
                  type="text"
                  autoComplete="name"
                  value={personName}
                  onFocus={triggerFormStartOnce}
                  onChange={(e) => {
                    setPersonName(e.target.value);
                    setError('');
                  }}
                  placeholder="Your Name"
                  className="w-full pl-8 pr-2.5 py-2 text-xs font-medium bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] placeholder:text-[#5F7568] placeholder:font-normal"
                />
              </div>
            </div>

            {/* 2. Phone */}
            <div>
              <label
                htmlFor="compact-mobile-no"
                className="block text-[10px] font-heading font-bold text-[#0B3829] uppercase tracking-wider mb-1"
              >
                Phone *
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-2.5 inline-flex items-center gap-0.5 text-[11px] font-bold text-[#0D6838]">
                  <span>+91</span>
                </span>
                <input
                  id="compact-mobile-no"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={mobileNumber}
                  onFocus={triggerFormStartOnce}
                  onChange={(e) => {
                    setMobileNumber(e.target.value.replace(/[^\d]/g, '').slice(0, 10));
                    setError('');
                  }}
                  placeholder="10-digit Phone"
                  className="w-full pl-9 pr-2.5 py-2 text-xs font-medium bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] placeholder:text-[#5F7568] placeholder:font-normal"
                />
              </div>
            </div>
          </div>

          {/* 3. AREA */}
          <div>
            <label
              htmlFor="compact-city-location"
              className="block text-[10px] font-heading font-bold text-[#0B3829] uppercase tracking-wider mb-1"
            >
              Area *
            </label>
            <div className="relative flex items-center">
              <MapPin className="w-3.5 h-3.5 text-[#0D6838] absolute left-3 shrink-0" />
              <input
                id="compact-city-location"
                type="text"
                value={cityLocation}
                onFocus={triggerFormStartOnce}
                onChange={(e) => {
                  setCityLocation(e.target.value);
                  setError('');
                }}
                placeholder="Delhi, Dwarka, Janakpuri, Rohini, Noida, Gurgaon..."
                className="w-full pl-9 pr-3 py-2 text-xs font-medium bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] placeholder:text-[#5F7568] placeholder:font-normal"
              />
            </div>

            {/* Quick 1-Tap Delhi NCR Area Chips */}
            <div className="flex flex-wrap items-center gap-1 mt-1.5">
              {QUICK_NCR_CITIES.map((cityItem) => {
                const isCitySelected =
                  cityLocation.trim().toLowerCase() === cityItem.toLowerCase();
                return (
                  <button
                    key={cityItem}
                    type="button"
                    onClick={() => {
                      setCityLocation(cityItem);
                      setError('');
                      trackGA4Event('location_select', {
                        city_region: cityItem,
                        source_component: 'CompactEstimateCard_AreaChip',
                      });
                    }}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-heading font-bold transition-colors cursor-pointer border ${
                      isCitySelected
                        ? 'bg-[#0D6838] text-white border-[#0D6838]'
                        : 'bg-[#F4FAF6] text-[#18211D] border-[#CBE5D4] hover:border-[#0D6838]'
                    }`}
                  >
                    {cityItem}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. VEHICLE MODEL AND YEAR */}
          <div>
            <label
              htmlFor="compact-vehicle-name"
              className="block text-[10px] font-heading font-bold text-[#0B3829] uppercase tracking-wider mb-1"
            >
              Vehicle Model &amp; Year *
            </label>
            <div className="relative flex items-center">
              <Bike className="w-3.5 h-3.5 text-[#0D6838] absolute left-3 shrink-0" />
              <input
                id="compact-vehicle-name"
                type="text"
                value={vehicleName}
                onFocus={triggerFormStartOnce}
                onChange={(e) => {
                  setVehicleName(e.target.value);
                  setError('');
                }}
                placeholder={
                  vehicleType === 'Scooty'
                    ? 'e.g. Honda Activa 2012, TVS Jupiter 2013'
                    : 'e.g. Hero Splendor 2011, Bajaj Pulsar 2012'
                }
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-xs font-medium bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] placeholder:text-[#5F7568] placeholder:font-normal"
              />
            </div>

            {/* 1-Tap Popular Model Quick-Fill for Faster Mobile Completion */}
            <div className="flex flex-wrap items-center gap-1 mt-1.5">
              {(vehicleType === 'Scooty'
                ? ['Honda Activa', 'TVS Jupiter', 'Suzuki Access 125', 'Honda Dio']
                : ['Hero Splendor', 'Bajaj Pulsar 150', 'TVS Apache', 'Royal Enfield Bullet']
              ).map((quickModel) => (
                <button
                  key={quickModel}
                  type="button"
                  onClick={() => {
                    triggerFormStartOnce();
                    setVehicleName(quickModel);
                    setError('');
                    trackGA4Event('vehicle_selector_use', {
                      vehicle_category: vehicleType,
                      model_selected: quickModel,
                      source_component: 'CompactEstimateCard_QuickModel',
                    });
                  }}
                  className="px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-[#F4FAF6] hover:bg-[#E6F7EB] text-[#072318] border border-[#CBE5D4] transition-colors cursor-pointer"
                >
                  + {quickModel}
                </button>
              ))}
            </div>
          </div>

          {/* Hidden Honeypot Anti-Spam Field (ignored by screen readers and human users) */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="compact-hp-website">Company Website (Leave blank)</label>
            <input
              id="compact-hp-website"
              type="text"
              name="company_website_hp"
              tabIndex={-1}
              autoComplete="off"
              value={honeypotWebsite}
              onChange={(e) => setHoneypotWebsite(e.target.value)}
            />
          </div>

          {error && (
            <div
              role="alert"
              className="p-2 rounded-xl bg-red-50 border border-red-200 text-[11px] font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {/* Compact Pre-Submit Trust Assurance */}
          <p className="text-[11px] font-semibold text-[#0D6838] text-center">
            Free doorstep pickup · Instant UPI/cash at pickup · Zero hidden charges
          </p>

          {/* Primary CTA Button: Request Pickup */}
          <button
            type="submit"
            disabled={isSending}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0B5D34] to-[#0D6838] hover:from-[#094D2B] hover:to-[#0B5D34] text-white font-heading text-xs sm:text-sm font-bold shadow-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-60"
          >
            <span>{isSending ? 'Submitting Request...' : 'Request Pickup'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Direct WhatsApp Us & Call Now Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <a
              href={buildWhatsAppLink(config.whatsappNumber, buildPrefilledWhatsAppText())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackGA4Event('click_whatsapp', {
                  source_component: 'CompactEstimateCard_DirectButton',
                  vehicle_category: vehicleType,
                  city_region: cityLocation,
                })
              }
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#E6F7EB] hover:bg-[#CBE5D4] text-[#0B3829] border border-[#0D6838]/30 font-heading text-xs font-bold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#0D6838]" />
              <span>WhatsApp Us</span>
            </a>

            <a
              href={buildTelLink(config.phoneDial)}
              onClick={() =>
                trackGA4Event('click_phone', {
                  source_component: 'CompactEstimateCard_DirectButton',
                  vehicle_category: vehicleType,
                  city_region: cityLocation,
                })
              }
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#F4FAF6] hover:bg-[#E6F7EB] text-[#0B3829] border border-[#CBE5D4] font-heading text-xs font-bold transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#0D6838]" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Short Privacy Note */}
          <p className="text-[10px] text-[#4F6659] text-center leading-snug pt-0.5">
            Privacy Note: Your details are used only to coordinate your two-wheeler valuation and
            doorstep pickup. Never shared or sold.
          </p>
        </form>
      )}
    </div>
  );
};
