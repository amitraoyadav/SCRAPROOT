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
  'Noida',
  'Gurugram',
  'Ghaziabad',
  'Faridabad',
  'Mayapuri',
  'Dwarka',
  'Najafgarh',
];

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
  const [error, setError] = useState<string>('');
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanVehicleName = vehicleName.trim();
    if (!cleanVehicleName || cleanVehicleName.length < 2) {
      setError('Please enter your Vehicle Name (e.g. Honda Activa, Hero Splendor, Bajaj Pulsar).');
      return;
    }

    const cleanMobile = mobileNumber.replace(/[^\d]/g, '');
    if (cleanMobile.length !== 10) {
      setError('Please enter a valid 10-digit Mobile Number.');
      return;
    }

    const cleanPersonName = personName.trim();
    if (!cleanPersonName || cleanPersonName.length < 2) {
      setError('Please enter your Name.');
      return;
    }

    const cleanCity = cityLocation.trim();
    if (!cleanCity || cleanCity.length < 2) {
      setError('Please enter or select your Location / City (e.g. Delhi, Noida, Gurugram).');
      return;
    }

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
      'Please share the transparent valuation under your 100% No-Misuse Commitment.',
    ].join('\n');

    if (config.leadEndpointUrl && config.leadEndpointUrl.trim().startsWith('http')) {
      try {
        await fetch(config.leadEndpointUrl.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'SCRAP ROOT Two-Wheeler Estimate Form',
            vehicleType,
            vehicleName: cleanVehicleName,
            mobileNumber: cleanMobile,
            personName: cleanPersonName,
            locationCity: cleanCity,
            submittedAt: new Date().toISOString(),
          }),
        });
      } catch {
        // fallback to WhatsApp
      }
    }

    setSubmittedText(message);

    const waUrl = buildWhatsAppLink(config.whatsappNumber, message);
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
          Get a Free Estimate
        </h2>
        <p className="text-[11px] sm:text-xs text-[#4F6659] mt-0.5">
          Bikes &amp; Scooties Only · Delhi NCR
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
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-heading font-bold text-white bg-[#0D6838] hover:bg-[#094D29] rounded-xl transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#C7F36B]" />
              <span>WhatsApp →</span>
            </a>

            <a
              href={buildTelLink(config.phoneDial)}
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

          {/* 1. VEHICLE NAME */}
          <div>
            <label
              htmlFor="compact-vehicle-name"
              className="block text-[10px] font-heading font-bold text-[#0B3829] uppercase tracking-wider mb-1"
            >
              Vehicle Name *
            </label>
            <div className="relative flex items-center">
              <Bike className="w-3.5 h-3.5 text-[#0D6838] absolute left-3 shrink-0" />
              <input
                id="compact-vehicle-name"
                type="text"
                value={vehicleName}
                onChange={(e) => {
                  setVehicleName(e.target.value);
                  setError('');
                }}
                placeholder={
                  vehicleType === 'Scooty'
                    ? 'Honda Activa, Jupiter, Access...'
                    : 'Hero Splendor, Pulsar, Bullet...'
                }
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-xs font-medium bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] placeholder:text-[#5F7568] placeholder:font-normal"
              />
            </div>
          </div>

          {/* Row: 2. MOBILE NUMBER & 3. PERSON NAME */}
          <div className="grid grid-cols-2 gap-2">
            {/* 2. Mobile Number */}
            <div>
              <label
                htmlFor="compact-mobile-no"
                className="block text-[10px] font-heading font-bold text-[#0B3829] uppercase tracking-wider mb-1"
              >
                Mobile Number *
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
                  onChange={(e) => {
                    setMobileNumber(e.target.value.replace(/[^\d]/g, '').slice(0, 10));
                    setError('');
                  }}
                  placeholder="10-digit Mobile"
                  className="w-full pl-9 pr-2.5 py-2 text-xs font-medium bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] placeholder:text-[#5F7568] placeholder:font-normal"
                />
              </div>
            </div>

            {/* 3. Person Name */}
            <div>
              <label
                htmlFor="compact-person-name"
                className="block text-[10px] font-heading font-bold text-[#0B3829] uppercase tracking-wider mb-1"
              >
                Your Name *
              </label>
              <div className="relative flex items-center">
                <User className="w-3.5 h-3.5 text-[#0D6838] absolute left-2.5 shrink-0" />
                <input
                  id="compact-person-name"
                  type="text"
                  autoComplete="name"
                  value={personName}
                  onChange={(e) => {
                    setPersonName(e.target.value);
                    setError('');
                  }}
                  placeholder="Your Name"
                  className="w-full pl-8 pr-2.5 py-2 text-xs font-medium bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] placeholder:text-[#5F7568] placeholder:font-normal"
                />
              </div>
            </div>
          </div>

          {/* 4. LOCATION / CITY */}
          <div>
            <label
              htmlFor="compact-city-location"
              className="block text-[10px] font-heading font-bold text-[#0B3829] uppercase tracking-wider mb-1"
            >
              Location / City *
            </label>
            <div className="relative flex items-center">
              <MapPin className="w-3.5 h-3.5 text-[#0D6838] absolute left-3 shrink-0" />
              <input
                id="compact-city-location"
                type="text"
                value={cityLocation}
                onChange={(e) => {
                  setCityLocation(e.target.value);
                  setError('');
                }}
                placeholder="City (Delhi, Noida, Gurugram...)"
                className="w-full pl-9 pr-3 py-2 text-xs font-medium bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] placeholder:text-[#5F7568] placeholder:font-normal"
              />
            </div>

            {/* Quick 1-Tap Delhi NCR City Chips */}
            <div className="flex flex-wrap items-center gap-1 mt-1.5">
              {QUICK_NCR_CITIES.slice(0, 6).map((cityItem) => {
                const isCitySelected =
                  cityLocation.trim().toLowerCase() === cityItem.toLowerCase();
                return (
                  <button
                    key={cityItem}
                    type="button"
                    onClick={() => {
                      setCityLocation(cityItem);
                      setError('');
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

          {error && (
            <div
              role="alert"
              className="p-2 rounded-xl bg-red-50 border border-red-200 text-[11px] font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {/* Primary CTA Button */}
          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0B5D34] to-[#0D6838] hover:from-[#094D2B] hover:to-[#0B5D34] text-white font-heading text-xs sm:text-sm font-bold shadow-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <span>Check Pickup &amp; Get Estimate</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>
      )}
    </div>
  );
};
