import React, { useState, useEffect, useMemo } from 'react';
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
  Calendar,
  FileCheck2,
  Wrench,
} from 'lucide-react';
import {
  BusinessConfig,
  buildWhatsAppLink,
  buildTelLink,
} from '../config/businessConfig';
import { trackGA4Event } from '../config/finalSeoEngineData';
import { recordAttributedEnquiryLead } from '../config/phase16LeadBiEngine';
import {
  ALL_CATALOGUE_MANUFACTURERS,
  INDIA_VEHICLE_CATALOGUE,
  SUPPORTED_MANUFACTURING_YEARS,
  VehicleEnquirySelection,
} from '../config/indiaVehicleCatalogueData';

export type WizardVehicleCategory = 'Scooty / Scooter' | 'Bike / Motorcycle';

export type VehicleConditionOption =
  | 'Running'
  | 'Non-Running'
  | 'Accidental / Damaged'
  | 'Long-Parked / Rusted';

export type RcAvailabilityOption =
  | 'Original RC Available'
  | 'RC Lost / Digital Record Only'
  | 'Loan / Hypothecation on RC';

export interface SmartEnquiryData {
  vehicleType: WizardVehicleCategory;
  manufacturer: string;
  model: string;
  variant: string;
  manufacturingYear: string;
  vehicleName: string;
  mobileNumber: string;
  personName: string;
  city: string;
  condition: VehicleConditionOption;
  rcAvailability: RcAvailabilityOption;
}

const SESSION_STORAGE_KEY = 'scrap_root_quick_4field_estimate_v2';

const DEFAULT_WIZARD_DATA: SmartEnquiryData = {
  vehicleType: 'Scooty / Scooter',
  manufacturer: 'Honda',
  model: '',
  variant: '',
  manufacturingYear: '2015',
  vehicleName: '',
  mobileNumber: '',
  personName: '',
  city: 'Delhi',
  condition: 'Non-Running',
  rcAvailability: 'Original RC Available',
};

const QUICK_CITIES = [
  'Delhi',
  'Dwarka',
  'Najafgarh',
  'Janakpuri',
  'Uttam Nagar',
  'Rohini',
  'Mayapuri',
  'Noida',
  'Greater Noida',
  'Gurgaon',
  'Ghaziabad',
  'Faridabad',
];

const CONDITION_OPTIONS: VehicleConditionOption[] = [
  'Running',
  'Non-Running',
  'Accidental / Damaged',
  'Long-Parked / Rusted',
];

const RC_OPTIONS: RcAvailabilityOption[] = [
  'Original RC Available',
  'RC Lost / Digital Record Only',
  'Loan / Hypothecation on RC',
];

interface SmartEnquiryWizardProps {
  config: BusinessConfig;
  presetVehicleType?: string;
  presetCity?: string;
  presetSelection?: VehicleEnquirySelection | null;
  onNavigatePrivacy?: () => void;
}

export const SmartEnquiryWizard: React.FC<SmartEnquiryWizardProps> = ({
  config,
  presetVehicleType,
  presetCity,
  presetSelection,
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

  // Sync structured vehicle selection from /bike-scooty-models or /bike-scrapping/:slug
  useEffect(() => {
    if (!presetSelection) return;
    const mappedType: WizardVehicleCategory =
      presetSelection.vehicleType === 'Scooty' ? 'Scooty / Scooter' : 'Bike / Motorcycle';
    const combinedName = [
      presetSelection.manufacturer,
      presetSelection.model,
      presetSelection.variant,
    ]
      .filter(Boolean)
      .join(' ')
      .trim();

    setData((prev) => ({
      ...prev,
      vehicleType: mappedType,
      manufacturer: presetSelection.manufacturer || prev.manufacturer,
      model: presetSelection.model || '',
      variant: presetSelection.variant || '',
      manufacturingYear: presetSelection.manufacturingYear || 'Unknown Year',
      vehicleName: combinedName || prev.vehicleName,
      city: presetSelection.city || prev.city,
    }));
    setSubmissionState(null);
    setError('');
  }, [presetSelection]);

  useEffect(() => {
    if (!presetVehicleType || presetSelection) return;
    const normalized = presetVehicleType.toLowerCase();
    const mapped: WizardVehicleCategory = normalized.includes('scoot')
      ? 'Scooty / Scooter'
      : 'Bike / Motorcycle';
    setData((prev) => ({ ...prev, vehicleType: mapped }));
  }, [presetVehicleType, presetSelection]);

  useEffect(() => {
    if (presetCity && !presetSelection?.city) {
      setData((prev) => ({ ...prev, city: presetCity }));
    }
  }, [presetCity, presetSelection]);

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  const catalogueType = data.vehicleType === 'Scooty / Scooter' ? 'Scooty' : 'Bike';

  const matchingCatalogueModels = useMemo(() => {
    if (!data.manufacturer || data.manufacturer === 'Other / Custom') return [];
    return INDIA_VEHICLE_CATALOGUE.filter(
      (item) => item.vehicleType === catalogueType && item.brand === data.manufacturer
    );
  }, [catalogueType, data.manufacturer]);

  const activeCatalogueModel = useMemo(() => {
    return matchingCatalogueModels.find(
      (item) => item.modelName.toLowerCase() === data.model.trim().toLowerCase()
    );
  }, [matchingCatalogueModels, data.model]);

  const availableYearOptions = useMemo(() => {
    if (activeCatalogueModel) {
      return activeCatalogueModel.years.map(String);
    }
    return SUPPORTED_MANUFACTURING_YEARS.map(String);
  }, [activeCatalogueModel]);

  const updateField = <K extends keyof SmartEnquiryData>(
    key: K,
    value: SmartEnquiryData[K]
  ) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const resolvedVehicleSummary = useMemo(() => {
    const structured = [
      data.manufacturer && data.manufacturer !== 'Other / Custom' ? data.manufacturer : '',
      data.model.trim(),
      data.variant.trim(),
    ]
      .filter(Boolean)
      .join(' ')
      .trim();

    return structured || data.vehicleName.trim();
  }, [data.manufacturer, data.model, data.variant, data.vehicleName]);

  const validateForm = (): boolean => {
    setError('');
    if (!resolvedVehicleSummary || resolvedVehicleSummary.length < 2) {
      setError('Please select or enter your Vehicle Model (e.g. Honda Activa, Bajaj Pulsar 150).');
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
      setError('Please enter or select your City / Locality in Delhi NCR.');
      return false;
    }
    return true;
  };

  const buildPrefilledEnquiryText = (): string => {
    return [
      'Hello SCRAP ROOT,',
      '',
      'I would like to request a two-wheeler scrapping estimate and free doorstep pickup:',
      '',
      `• Vehicle Type: ${data.vehicleType}`,
      `• Manufacturer: ${data.manufacturer || 'Not specified'}`,
      `• Model: ${data.model.trim() || data.vehicleName.trim()}`,
      ...(data.variant.trim() ? [`• Variant: ${data.variant.trim()}`] : []),
      `• Manufacturing Year: ${data.manufacturingYear || 'Unknown Year'}`,
      `• Condition: ${data.condition}`,
      `• RC Availability: ${data.rcAvailability}`,
      `• City / Locality: ${data.city.trim()}`,
      `• Owner Name: ${data.personName.trim()}`,
      `• Mobile Number: +91 ${data.mobileNumber.trim()}`,
      '',
      'Please share the transparent scrap valuation and available doorstep pickup slot.',
    ].join('\n');
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    const message = buildPrefilledEnquiryText();
    let endpointSaved = false;

    const recordedVehicleLabel = `${resolvedVehicleSummary} (${data.manufacturingYear || 'Unknown Year'}) — ${data.condition}, ${data.rcAvailability}`;

    recordAttributedEnquiryLead({
      vehicleCategory: data.vehicleType,
      vehicleName: recordedVehicleLabel,
      mobileNumber: data.mobileNumber.replace(/[^\d]/g, '').slice(0, 10),
      personName: data.personName.trim(),
      cityLocation: data.city.trim(),
      sourceFormComponent: 'SmartEnquiryWizard',
    });

    trackGA4Event('generate_lead', {
      vehicle_category: data.vehicleType,
      vehicle_manufacturer: data.manufacturer,
      vehicle_model: data.model || data.vehicleName,
      manufacturing_year: data.manufacturingYear,
      vehicle_condition: data.condition,
      rc_availability: data.rcAvailability,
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
            vehicleName: resolvedVehicleSummary,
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
        `SCRAP ROOT Two-Wheeler Estimate Request - ${resolvedVehicleSummary}`
      )}&body=${encodeURIComponent(submissionState.message)}`
    : `mailto:${config.emailAddress}`;

  return (
    <div
      id="smart-estimate-wizard"
      className="bg-white text-[#18211D] rounded-2xl border border-[#CBE5D4] shadow-xl overflow-hidden"
    >
      {/* Top Header */}
      <div className="bg-[#072318] text-white px-5 py-4 sm:px-7">
        <span className="font-mono-num text-[11px] uppercase tracking-widest text-[#C7F36B] font-bold block">
          TWO-WHEELER VALUATION &amp; PICKUP DESK
        </span>
        <h2 className="font-heading text-lg sm:text-xl font-extrabold text-white mt-0.5 leading-snug">
          Book Free Doorstep Pickup &amp; Scrap Estimate
        </h2>
        <p className="text-xs text-white/80 mt-1">
          Confirm your model, manufacturing year, condition, and RC status for accurate valuation
          and on-the-spot payment in Delhi NCR.
        </p>
      </div>

      {/* Form Body */}
      <div className="p-5 sm:p-6">
        {submissionState ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#F4FBF6] border border-[#CBE5D4] flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#072318] text-[#C7F36B] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-base font-bold text-[#072318]">
                  {submissionState.endpointSaved
                    ? 'Estimate Request Submitted & Opened in WhatsApp'
                    : 'Estimate Request Ready — Complete via WhatsApp or Call'}
                </h3>
                <p className="text-xs text-[#4F6659] mt-1 leading-relaxed">
                  Details for {resolvedVehicleSummary} ({data.manufacturingYear}) in {data.city} are
                  prepared below.
                </p>
              </div>
            </div>

            <div className="bg-[#072318] text-white rounded-xl p-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-2">
                <span className="text-[11px] font-mono-num font-bold text-[#C7F36B]">
                  YOUR ENQUIRY SUMMARY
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
                className="inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-heading font-bold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send on WhatsApp</span>
              </a>

              <a
                href={mailtoUrl}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-heading font-bold text-[#072318] bg-[#F4FBF6] hover:bg-[#E2EFE6] border border-[#CBE5D4] rounded-xl transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#0D6838]" />
                <span>Send via Email</span>
              </a>

              <a
                href={buildTelLink(config.phoneDial)}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-heading font-bold text-white bg-[#072318] hover:bg-[#0D6838] rounded-xl transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-[#C7F36B]" />
                <span>Call Desk</span>
              </a>
            </div>

            <div className="pt-3 border-t border-[#E2EFE6] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSubmissionState(null)}
                className="text-xs font-semibold text-[#0D6838] hover:underline cursor-pointer"
              >
                ← Edit Enquiry Details
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs text-[#4F6659] hover:text-[#072318] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleFinalSubmit} noValidate className="space-y-4">
            {/* 1. Vehicle Type */}
            <div className="grid grid-cols-2 gap-2.5">
              {(['Scooty / Scooter', 'Bike / Motorcycle'] as WizardVehicleCategory[]).map(
                (typeOpt) => {
                  const selected = data.vehicleType === typeOpt;
                  return (
                    <button
                      key={typeOpt}
                      type="button"
                      onClick={() =>
                        setData((prev) => ({
                          ...prev,
                          vehicleType: typeOpt,
                          model: '',
                          variant: '',
                        }))
                      }
                      className={`py-2.5 px-3.5 rounded-xl border font-heading text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#072318] text-[#C7F36B] border-[#072318]'
                          : 'bg-[#F4FBF6] text-[#072318] border-[#CBE5D4] hover:border-[#0D6838]'
                      }`}
                    >
                      <span>{typeOpt}</span>
                    </button>
                  );
                }
              )}
            </div>

            {/* 2. Manufacturer & Model */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="wizard-manufacturer"
                  className="block text-xs font-heading font-bold text-[#072318] mb-1"
                >
                  Manufacturer *
                </label>
                <select
                  id="wizard-manufacturer"
                  value={data.manufacturer}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      manufacturer: e.target.value,
                      model: '',
                      variant: '',
                    }))
                  }
                  className="w-full px-3 py-2.5 text-sm bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                >
                  {ALL_CATALOGUE_MANUFACTURERS.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                  <option value="Other / Custom">Other / Custom Brand</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="wizard-model"
                  className="block text-xs font-heading font-bold text-[#072318] mb-1"
                >
                  Model Name *
                </label>
                <div className="relative flex items-center">
                  <Bike className="w-4 h-4 text-[#0D6838] absolute left-3 pointer-events-none" />
                  <input
                    id="wizard-model"
                    type="text"
                    list="wizard-model-suggestions"
                    value={data.model}
                    onChange={(e) => updateField('model', e.target.value)}
                    placeholder="e.g. Activa 3G, Pulsar 150, Splendor+"
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  />
                  <datalist id="wizard-model-suggestions">
                    {matchingCatalogueModels.map((item) => (
                      <option key={item.id} value={item.modelName} />
                    ))}
                  </datalist>
                </div>
              </div>
            </div>

            {/* 3. Variant & Manufacturing Year */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="wizard-variant"
                  className="block text-xs font-heading font-bold text-[#072318] mb-1"
                >
                  Variant (Optional)
                </label>
                <input
                  id="wizard-variant"
                  type="text"
                  list="wizard-variant-suggestions"
                  value={data.variant}
                  onChange={(e) => updateField('variant', e.target.value)}
                  placeholder="e.g. STD, Drum, Disc, 125cc, BS4"
                  className="w-full px-3 py-2.5 text-sm bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                />
                {activeCatalogueModel && activeCatalogueModel.variants.length > 0 && (
                  <datalist id="wizard-variant-suggestions">
                    {activeCatalogueModel.variants.map((variantOpt) => (
                      <option key={variantOpt.name} value={variantOpt.name} />
                    ))}
                  </datalist>
                )}
              </div>

              <div>
                <label
                  htmlFor="wizard-year"
                  className="block text-xs font-heading font-bold text-[#072318] mb-1"
                >
                  Manufacturing Year *
                </label>
                <div className="relative flex items-center">
                  <Calendar className="w-4 h-4 text-[#0D6838] absolute left-3 pointer-events-none" />
                  <select
                    id="wizard-year"
                    value={data.manufacturingYear}
                    onChange={(e) => updateField('manufacturingYear', e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] tabular-nums"
                  >
                    {availableYearOptions.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                    <option value="Before 2009">Before 2009</option>
                    <option value="After 2021">After 2021</option>
                    <option value="Unknown Year">Unknown Year</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 4. Condition & RC Availability */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="wizard-condition"
                  className="block text-xs font-heading font-bold text-[#072318] mb-1"
                >
                  Vehicle Condition *
                </label>
                <div className="relative flex items-center">
                  <Wrench className="w-4 h-4 text-[#0D6838] absolute left-3 pointer-events-none" />
                  <select
                    id="wizard-condition"
                    value={data.condition}
                    onChange={(e) =>
                      updateField('condition', e.target.value as VehicleConditionOption)
                    }
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    {CONDITION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="wizard-rc"
                  className="block text-xs font-heading font-bold text-[#072318] mb-1"
                >
                  RC Availability *
                </label>
                <div className="relative flex items-center">
                  <FileCheck2 className="w-4 h-4 text-[#0D6838] absolute left-3 pointer-events-none" />
                  <select
                    id="wizard-rc"
                    value={data.rcAvailability}
                    onChange={(e) =>
                      updateField('rcAvailability', e.target.value as RcAvailabilityOption)
                    }
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    {RC_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* 5. Owner Name, Mobile & City */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="wizard-person-name"
                  className="block text-xs font-heading font-bold text-[#072318] mb-1"
                >
                  Your Name *
                </label>
                <div className="relative flex items-center">
                  <User className="w-4 h-4 text-[#0D6838] absolute left-3 pointer-events-none" />
                  <input
                    id="wizard-person-name"
                    type="text"
                    autoComplete="name"
                    value={data.personName}
                    onChange={(e) => updateField('personName', e.target.value)}
                    placeholder="Full Name"
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="wizard-mobile"
                  className="block text-xs font-heading font-bold text-[#072318] mb-1"
                >
                  Mobile Number *
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 inline-flex items-center gap-1 text-xs font-bold text-[#0D6838]">
                    +91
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
                    placeholder="10-digit number"
                    className="w-full pl-11 pr-3 py-2.5 text-sm bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="wizard-city"
                  className="block text-xs font-heading font-bold text-[#072318] mb-1"
                >
                  City / Locality *
                </label>
                <div className="relative flex items-center">
                  <MapPin className="w-4 h-4 text-[#0D6838] absolute left-3 pointer-events-none" />
                  <input
                    id="wizard-city"
                    type="text"
                    list="wizard-city-suggestions"
                    value={data.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Dwarka, Noida"
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  />
                  <datalist id="wizard-city-suggestions">
                    {QUICK_CITIES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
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
              className="w-full py-3.5 px-5 text-sm font-heading font-extrabold text-[#072318] bg-[#C7F36B] hover:bg-[#b8e855] rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
            >
              <span>
                {isSubmitting ? 'Preparing Estimate...' : 'Get Scrap Estimate & Book Free Pickup'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 border-t border-[#E2EFE6] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#4F6659]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0D6838]" />
                <span>Free doorstep pickup · On-the-spot UPI/cash · 100% No-Misuse</span>
              </span>
              {onNavigatePrivacy && (
                <button
                  type="button"
                  onClick={onNavigatePrivacy}
                  className="text-[#0D6838] font-semibold hover:underline cursor-pointer"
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
