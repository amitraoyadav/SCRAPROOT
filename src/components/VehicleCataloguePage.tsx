import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  MessageSquare,
  PhoneCall,
  RotateCcw,
  Calendar,
  MapPin,
  Info,
  CheckCircle2,
} from 'lucide-react';
import {
  BusinessConfig,
  buildWhatsAppLink,
  buildTelLink,
} from '../config/businessConfig';
import {
  ALL_CATALOGUE_MANUFACTURERS,
  CatalogueManufacturer,
  CatalogueVehicleType,
  INDIA_VEHICLE_CATALOGUE,
  MODEL_LOCATION_CONTEXTUAL_LINKS,
  PRIORITY_MODEL_DETAIL_PAGES,
  SUPPORTED_MANUFACTURING_YEARS,
  VehicleCatalogueModel,
  VehicleEnquirySelection,
  getVehicleCatalogueStats,
  searchVehicleCatalogue,
} from '../config/indiaVehicleCatalogueData';
import { trackGA4Event } from '../config/finalSeoEngineData';
import { BRAND_SEO_PAGES } from '../config/phase2VehicleSeoData';

interface VehicleCataloguePageProps {
  config: BusinessConfig;
  onNavigatePath: (path: string) => void;
  onSelectForEnquiry: (selection: VehicleEnquirySelection) => void;
}

const EXAMPLE_SEARCHES = [
  'Honda Activa 2015',
  'Bajaj Pulsar 150 2012',
  'Hero Splendor 2018',
  'TVS Apache RTR 160',
  'Yamaha FZ-S 2016',
  'Royal Enfield Classic 350 2014',
];

const DELHI_NCR_AREAS = [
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

export const VehicleCataloguePage: React.FC<VehicleCataloguePageProps> = ({
  config,
  onNavigatePath,
  onSelectForEnquiry,
}) => {
  const stats = useMemo(() => getVehicleCatalogueStats(), []);

  // Cascading Vehicle Selector State (Type -> Brand -> Model -> Variant -> Year)
  const [selectorType, setSelectorType] = useState<CatalogueVehicleType>('Scooty');
  const [selectorBrand, setSelectorBrand] = useState<CatalogueManufacturer>('Honda');
  const [selectorModelId, setSelectorModelId] = useState<string>('honda-activa-3g');
  const [selectorVariant, setSelectorVariant] = useState<string>('');
  const [selectorYear, setSelectorYear] = useState<string>('2015');
  const [selectorCity, setSelectorCity] = useState<string>('Delhi');
  const [useCustomModel, setUseCustomModel] = useState<boolean>(false);
  const [customBrand, setCustomBrand] = useState<string>('');
  const [customModelName, setCustomModelName] = useState<string>('');

  // Catalogue Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterType, setFilterType] = useState<'All' | CatalogueVehicleType>('All');
  const [filterBrand, setFilterBrand] = useState<'All' | CatalogueManufacturer>('All');
  const [filterModelId, setFilterModelId] = useState<string>('All');
  const [filterYear, setFilterYear] = useState<'All' | number>('All');
  const [discontinuedOnly, setDiscontinuedOnly] = useState<boolean>(false);

  // Cascading selector derived options
  const selectorBrandsForType = useMemo(() => {
    const set = new Set<CatalogueManufacturer>();
    for (const m of INDIA_VEHICLE_CATALOGUE) {
      if (m.vehicleType === selectorType) set.add(m.brand);
    }
    return ALL_CATALOGUE_MANUFACTURERS.filter((b) => set.has(b));
  }, [selectorType]);

  const selectorModelsForBrand = useMemo(() => {
    return INDIA_VEHICLE_CATALOGUE.filter(
      (m) => m.vehicleType === selectorType && m.brand === selectorBrand
    );
  }, [selectorType, selectorBrand]);

  const activeSelectorModel: VehicleCatalogueModel | undefined = useMemo(() => {
    return (
      selectorModelsForBrand.find((m) => m.id === selectorModelId) ||
      selectorModelsForBrand[0]
    );
  }, [selectorModelsForBrand, selectorModelId]);

  const selectorAvailableYears: number[] = useMemo(() => {
    if (!activeSelectorModel) return SUPPORTED_MANUFACTURING_YEARS;
    if (selectorVariant) {
      const vObj = activeSelectorModel.variants.find((v) => v.name === selectorVariant);
      if (vObj) {
        const arr: number[] = [];
        for (let y = vObj.startYear; y <= vObj.endYear; y++) arr.push(y);
        return arr;
      }
    }
    return activeSelectorModel.years;
  }, [activeSelectorModel, selectorVariant]);

  const handleSelectorTypeChange = (nextType: CatalogueVehicleType) => {
    setSelectorType(nextType);
    const firstModel = INDIA_VEHICLE_CATALOGUE.find((m) => m.vehicleType === nextType);
    if (firstModel) {
      setSelectorBrand(firstModel.brand);
      setSelectorModelId(firstModel.id);
      setSelectorVariant('');
      setSelectorYear(String(firstModel.years[0]));
    }
  };

  const handleSelectorBrandChange = (nextBrand: CatalogueManufacturer) => {
    setSelectorBrand(nextBrand);
    const firstModel = INDIA_VEHICLE_CATALOGUE.find(
      (m) => m.vehicleType === selectorType && m.brand === nextBrand
    );
    if (firstModel) {
      setSelectorModelId(firstModel.id);
      setSelectorVariant('');
      setSelectorYear(String(firstModel.years[0]));
    }
    trackGA4Event('vehicle_selector_use', {
      vehicle_category: selectorType,
      brand_selected: nextBrand,
      source_component: 'VehicleCatalogueSelector_Brand',
    });
  };

  const handleSelectorModelChange = (nextModelId: string) => {
    setSelectorModelId(nextModelId);
    setSelectorVariant('');
    const found = INDIA_VEHICLE_CATALOGUE.find((m) => m.id === nextModelId);
    if (found && selectorYear !== 'Unknown Year' && !found.years.includes(Number(selectorYear))) {
      setSelectorYear(String(found.years[0]));
    }
    trackGA4Event('vehicle_selector_use', {
      vehicle_category: selectorType,
      brand_selected: selectorBrand,
      model_selected: found?.modelName || nextModelId,
      source_component: 'VehicleCatalogueSelector_Model',
    });
  };

  const handleSelectorVariantChange = (nextVariant: string) => {
    setSelectorVariant(nextVariant);
    if (nextVariant && activeSelectorModel) {
      const vObj = activeSelectorModel.variants.find((v) => v.name === nextVariant);
      if (
        vObj &&
        selectorYear !== 'Unknown Year' &&
        (Number(selectorYear) < vObj.startYear || Number(selectorYear) > vObj.endYear)
      ) {
        setSelectorYear(String(vObj.startYear));
      }
    }
  };

  const buildCurrentSelectorSelection = (): VehicleEnquirySelection => {
    if (useCustomModel) {
      return {
        vehicleType: selectorType,
        manufacturer: customBrand.trim() || 'Other / Custom Brand',
        model: customModelName.trim() || `Custom ${selectorType}`,
        variant: '',
        manufacturingYear: selectorYear,
        city: selectorCity,
        isCustomModel: true,
      };
    }
    return {
      vehicleType: activeSelectorModel?.vehicleType || selectorType,
      manufacturer: activeSelectorModel?.brand || selectorBrand,
      model: activeSelectorModel?.modelName || 'Two-Wheeler',
      variant: selectorVariant || '',
      manufacturingYear: selectorYear,
      city: selectorCity,
      isCustomModel: false,
    };
  };

  const buildWhatsAppForSelection = (sel: VehicleEnquirySelection) => {
    const msg = [
      'Hello SCRAP ROOT,',
      '',
      'I want a free scrap valuation & doorstep pickup for my two-wheeler:',
      `• Vehicle Type: ${sel.vehicleType}`,
      `• Manufacturer: ${sel.manufacturer}`,
      `• Model: ${sel.model}${sel.variant ? ` (${sel.variant})` : ''}`,
      `• Manufacturing Year: ${sel.manufacturingYear}`,
      `• Area: ${sel.city || 'Delhi NCR'}`,
      '',
      'Please share the valuation and pickup schedule.',
    ].join('\n');
    return buildWhatsAppLink(config.whatsappNumber, msg);
  };

  // Catalogue filtered models for dropdown
  const filterModelsDropdown = useMemo(() => {
    return INDIA_VEHICLE_CATALOGUE.filter((m) => {
      if (filterType !== 'All' && m.vehicleType !== filterType) return false;
      if (filterBrand !== 'All' && m.brand !== filterBrand) return false;
      return true;
    });
  }, [filterType, filterBrand]);

  // Live search results
  const searchResults = useMemo(() => {
    return searchVehicleCatalogue({
      query: searchQuery,
      vehicleType: filterType,
      brand: filterBrand,
      modelId: filterModelId,
      year: filterYear,
      discontinuedOnly,
    });
  }, [searchQuery, filterType, filterBrand, filterModelId, filterYear, discontinuedOnly]);

  // Alphabetical brand directory
  const alphabeticalBrands = useMemo(() => {
    const sorted = [...ALL_CATALOGUE_MANUFACTURERS].sort((a, b) => a.localeCompare(b));
    return sorted.map((brand) => {
      const models = INDIA_VEHICLE_CATALOGUE.filter((m) => m.brand === brand);
      return {
        brand,
        letter: brand[0].toUpperCase(),
        count: models.length,
        types: Array.from(new Set(models.map((m) => m.vehicleType))).join(' & '),
      };
    });
  }, []);

  const resetFilters = () => {
    setSearchQuery('');
    setFilterType('All');
    setFilterBrand('All');
    setFilterModelId('All');
    setFilterYear('All');
    setDiscontinuedOnly(false);
  };

  const currentSelection = buildCurrentSelectorSelection();

  return (
    <div className="bg-white min-h-screen pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#CBE5D4] py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4F6659]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/');
              }}
              className="inline-flex items-center gap-1 font-heading font-bold text-[#0D6838] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#072318]">
              All India Bike &amp; Scooty Models (2009–2021)
            </span>
          </nav>

          <div className="text-xs text-[#4F6659] tabular-nums">
            <span>{stats.manufacturerCount} Manufacturers</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{stats.modelCount} Models</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{stats.verifiedModelYearCombinations} Model-Year Records (2009–2021)</span>
          </div>
        </div>
      </div>

      {/* Hero & Interactive Cascading Vehicle Selector */}
      <section className="bg-gradient-to-b from-[#F4FBF6] to-white border-b border-[#CBE5D4] py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold text-[#0D6838]">
              All-India Two-Wheeler Database · Manufacturing Years 2009–2021 · Delhi NCR Pickup
            </p>
            <h1
              className="font-heading text-2xl sm:text-4xl font-extrabold text-[#072318] tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              All India Bike &amp; Scooty Scrap Catalogue (2009–2021)
            </h1>
            <p className="text-sm sm:text-base text-[#2E4A3B] leading-relaxed">
              Select or search your bike or scooty by manufacturer, model, variant, and actual
              manufacturing year to get a transparent scrap quote, free doorstep pickup across
              Delhi NCR, and on-the-spot UPI or cash payment.
            </p>
          </div>

          {/* Interactive Cascading Selector: Type -> Brand -> Model -> Variant -> Year */}
          <div className="bg-white border border-[#CBE5D4] rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E2EFE6]">
              <div>
                <h2 className="font-heading text-base sm:text-lg font-bold text-[#072318]">
                  Step-by-Step Vehicle Selector
                </h2>
                <p className="text-xs text-[#4F6659]">
                  Choose Vehicle Type → Manufacturer → Model → Variant → Manufacturing Year
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUseCustomModel((prev) => !prev)}
                className="self-start sm:self-auto text-xs font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
              >
                {useCustomModel
                  ? '← Choose from 2009–2021 Catalogue'
                  : 'Model not listed? Enter Custom Model →'}
              </button>
            </div>

            {useCustomModel ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#072318] mb-1">
                    Vehicle Type
                  </label>
                  <select
                    value={selectorType}
                    onChange={(e) => setSelectorType(e.target.value as CatalogueVehicleType)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    <option value="Scooty">Scooty / Scooter</option>
                    <option value="Bike">Bike / Motorcycle</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#072318] mb-1">
                    Manufacturer
                  </label>
                  <input
                    type="text"
                    value={customBrand}
                    onChange={(e) => setCustomBrand(e.target.value)}
                    placeholder="e.g. Bajaj, Hero, Kinetic..."
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#072318] mb-1">
                    Model &amp; Variant
                  </label>
                  <input
                    type="text"
                    value={customModelName}
                    onChange={(e) => setCustomModelName(e.target.value)}
                    placeholder="e.g. Chetak 4-Stroke, Caliber"
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#072318] mb-1">
                    Manufacturing Year
                  </label>
                  <select
                    value={selectorYear}
                    onChange={(e) => setSelectorYear(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    <option value="Unknown Year">Unknown Year</option>
                    {SUPPORTED_MANUFACTURING_YEARS.map((y) => (
                      <option key={y} value={String(y)}>
                        {y}
                      </option>
                    ))}
                    <option value="Before 2009">Before 2009</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#072318] mb-1">
                    Delhi NCR Area
                  </label>
                  <select
                    value={selectorCity}
                    onChange={(e) => setSelectorCity(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    {DELHI_NCR_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                {/* 1. Vehicle Type */}
                <div>
                  <label
                    htmlFor="sel-vehicle-type"
                    className="block text-xs font-semibold text-[#072318] mb-1"
                  >
                    1. Vehicle Type
                  </label>
                  <select
                    id="sel-vehicle-type"
                    value={selectorType}
                    onChange={(e) =>
                      handleSelectorTypeChange(e.target.value as CatalogueVehicleType)
                    }
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    <option value="Scooty">Scooty / Scooter</option>
                    <option value="Bike">Bike / Motorcycle</option>
                  </select>
                </div>

                {/* 2. Manufacturer */}
                <div>
                  <label
                    htmlFor="sel-brand"
                    className="block text-xs font-semibold text-[#072318] mb-1"
                  >
                    2. Manufacturer
                  </label>
                  <select
                    id="sel-brand"
                    value={selectorBrand}
                    onChange={(e) =>
                      handleSelectorBrandChange(e.target.value as CatalogueManufacturer)
                    }
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    {selectorBrandsForType.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 3. Model */}
                <div>
                  <label
                    htmlFor="sel-model"
                    className="block text-xs font-semibold text-[#072318] mb-1"
                  >
                    3. Model
                  </label>
                  <select
                    id="sel-model"
                    value={activeSelectorModel?.id || ''}
                    onChange={(e) => handleSelectorModelChange(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    {selectorModelsForBrand.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.modelName} ({m.startYear}–{m.endYear})
                      </option>
                    ))}
                  </select>
                </div>

                {/* 4. Variant */}
                <div>
                  <label
                    htmlFor="sel-variant"
                    className="block text-xs font-semibold text-[#072318] mb-1"
                  >
                    4. Variant (Optional)
                  </label>
                  <select
                    id="sel-variant"
                    value={selectorVariant}
                    onChange={(e) => handleSelectorVariantChange(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    <option value="">Any / Not Sure</option>
                    {(activeSelectorModel?.variants || []).map((v) => (
                      <option key={v.name} value={v.name}>
                        {v.name} ({v.startYear}–{v.endYear})
                      </option>
                    ))}
                  </select>
                </div>

                {/* 5. Manufacturing Year */}
                <div>
                  <label
                    htmlFor="sel-year"
                    className="block text-xs font-semibold text-[#072318] mb-1"
                  >
                    5. Mfg. Year
                  </label>
                  <select
                    id="sel-year"
                    value={selectorYear}
                    onChange={(e) => setSelectorYear(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] tabular-nums"
                  >
                    {selectorAvailableYears.map((y) => (
                      <option key={y} value={String(y)}>
                        {y}
                      </option>
                    ))}
                    <option value="Unknown Year">Unknown Year</option>
                  </select>
                </div>

                {/* 6. Area */}
                <div>
                  <label
                    htmlFor="sel-area"
                    className="block text-xs font-semibold text-[#072318] mb-1"
                  >
                    6. Pickup Area
                  </label>
                  <select
                    id="sel-area"
                    value={selectorCity}
                    onChange={(e) => {
                      setSelectorCity(e.target.value);
                      trackGA4Event('location_select', {
                        city_region: e.target.value,
                        source_component: 'VehicleCatalogueSelector_Area',
                      });
                    }}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
                  >
                    {DELHI_NCR_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Manufacturing vs Registration Year Guidance + CTA Row */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-3 border-t border-[#E2EFE6]">
              <p className="text-xs text-[#4F6659] flex items-start gap-2 max-w-2xl">
                <Info className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#072318]">Manufacturing Year vs. Registration Year:</strong>{' '}
                  Check &ldquo;Mfg. Year&rdquo; on your RC smart card (distinct from RTO registration
                  date). If unsure, select <strong>Unknown Year</strong> and our team will verify at
                  pickup.
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    trackGA4Event('vehicle_category_selection', {
                      vehicle_category: currentSelection.vehicleType,
                      source_component: 'VehicleCatalogueSelector',
                    });
                    onSelectForEnquiry(currentSelection);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Free Pickup</span>
                </button>

                <a
                  href={buildWhatsAppForSelection(currentSelection)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackGA4Event('click_whatsapp', {
                      source_component: 'VehicleCatalogueSelector',
                      vehicle_category: currentSelection.vehicleType,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E6F7EB] hover:bg-[#CBE5D4] text-[#072318] border border-[#0D6838]/30 font-heading text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-4 h-4 text-[#0D6838]" />
                  <span>WhatsApp Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Dedicated Brand Scrapping Pages Hub */}
      <section className="py-7 border-b border-[#E2EFE6] bg-[#FAFDFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5">
          <div>
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#072318] tracking-tight">
              Browse Brand-Wise Two-Wheeler Scrapping Pages
            </h2>
            <p className="text-xs sm:text-sm text-[#4F6659] mt-0.5">
              Dedicated Delhi NCR scrapping guides for India&rsquo;s 7 highest-volume bike and scooty brands
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {BRAND_SEO_PAGES.map((bp) => (
              <a
                key={bp.path}
                href={bp.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(bp.path);
                }}
                className="p-3 rounded-xl bg-white border border-[#CBE5D4] hover:border-[#0D6838] transition-colors flex flex-col justify-between gap-1"
              >
                <span className="font-heading text-sm font-bold text-[#072318]">{bp.brand}</span>
                <span className="text-[11px] text-[#0D6838] font-semibold">
                  {bp.vehicleScope} →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Priority Crawlable Model Detail Pages Shelf */}
      <section className="py-8 sm:py-10 border-b border-[#E2EFE6] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318] tracking-tight">
                Popular Delhi NCR Bike &amp; Scooty Scrap Guides ({PRIORITY_MODEL_DETAIL_PAGES.length} Models)
              </h2>
              <p className="text-xs sm:text-sm text-[#4F6659] mt-0.5">
                Dedicated model pages with chassis identification, valid years, and doorstep pickup details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {PRIORITY_MODEL_DETAIL_PAGES.map((pm) => (
              <div
                key={pm.path}
                className="bg-[#FAFDFB] border border-[#CBE5D4] rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-[#0D6838] transition-colors"
              >
                <div className="space-y-1">
                  <p className="text-xs text-[#4F6659]">
                    <span>{pm.brand}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{pm.vehicleType}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {pm.validYears[0]}–{pm.validYears[pm.validYears.length - 1]}
                    </span>
                  </p>
                  <h3 className="font-heading text-base font-bold text-[#072318]">
                    <a
                      href={pm.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePath(pm.path);
                      }}
                      className="hover:text-[#0D6838] hover:underline"
                    >
                      {pm.modelName}
                    </a>
                  </h3>
                  <p className="text-xs text-[#4F6659] line-clamp-2">
                    {pm.knownVariants.slice(0, 2).join(' · ')}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#E2EFE6]">
                  <a
                    href={pm.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(pm.path);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-heading font-bold text-[#0D6838] hover:underline whitespace-nowrap"
                  >
                    <span>Model Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectForEnquiry({
                        vehicleType: pm.vehicleType,
                        manufacturer: pm.brand,
                        model: pm.modelName,
                        manufacturingYear: 'Unknown Year',
                        city: selectorCity,
                      })
                    }
                    className="text-xs font-heading font-bold text-[#072318] hover:text-[#0D6838] cursor-pointer whitespace-nowrap"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Search & Faceted Catalogue Explorer */}
      <section className="py-8 sm:py-12 border-b border-[#E2EFE6]" id="catalogue-search">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-3">
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318] tracking-tight">
              Search All {stats.modelCount} Indian Bike &amp; Scooty Models (2009–2021)
            </h2>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#0D6838] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search e.g. "Honda Activa 2015", "Bajaj Pulsar 150 2012", "Hero Splendor 2018", "Royal Enfield Classic 350 2014"...'
                aria-label="Search bike and scooty models and years"
                className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] placeholder:text-[#5F7568]"
              />
            </div>

            {/* Quick Example Searches */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-[#4F6659] font-medium mr-1">Try:</span>
              {EXAMPLE_SEARCHES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    setSearchQuery(example);
                    setFilterType('All');
                    setFilterBrand('All');
                    setFilterModelId('All');
                    setFilterYear('All');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#F4FBF6] hover:bg-[#E6F7EB] text-[#072318] border border-[#CBE5D4] font-medium transition-colors cursor-pointer"
                >
                  {example}
                </button>
              ))}
            </div>

            {/* Faceted Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
              {/* Category Segmented Filter */}
              <div className="flex items-center gap-1 p-1 bg-[#F4FBF6] border border-[#CBE5D4] rounded-xl">
                {(['All', 'Bike', 'Scooty'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFilterType(cat);
                      setFilterModelId('All');
                    }}
                    className={`flex-1 py-1.5 px-2 text-xs font-heading font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      filterType === cat
                        ? 'bg-[#0D6838] text-white'
                        : 'text-[#072318] hover:bg-white'
                    }`}
                  >
                    {cat === 'All' ? 'All' : cat === 'Bike' ? 'Bikes' : 'Scooties'}
                  </button>
                ))}
              </div>

              {/* Brand Filter */}
              <select
                aria-label="Filter by manufacturer"
                value={filterBrand}
                onChange={(e) => {
                  setFilterBrand(e.target.value as 'All' | CatalogueManufacturer);
                  setFilterModelId('All');
                }}
                className="px-3 py-2 text-xs font-semibold bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
              >
                <option value="All">All 17 Manufacturers</option>
                {ALL_CATALOGUE_MANUFACTURERS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>

              {/* Model Filter */}
              <select
                aria-label="Filter by model"
                value={filterModelId}
                onChange={(e) => setFilterModelId(e.target.value)}
                className="px-3 py-2 text-xs font-semibold bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838]"
              >
                <option value="All">All Models ({filterModelsDropdown.length})</option>
                {filterModelsDropdown.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.brand} {m.modelName}
                  </option>
                ))}
              </select>

              {/* Year Filter */}
              <select
                aria-label="Filter by manufacturing year"
                value={filterYear === 'All' ? 'All' : String(filterYear)}
                onChange={(e) =>
                  setFilterYear(e.target.value === 'All' ? 'All' : Number(e.target.value))
                }
                className="px-3 py-2 text-xs font-semibold bg-white border border-[#CBE5D4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D6838] tabular-nums"
              >
                <option value="All">All Years (2009–2021)</option>
                {SUPPORTED_MANUFACTURING_YEARS.map((y) => (
                  <option key={y} value={String(y)}>
                    Year {y}
                  </option>
                ))}
              </select>

              {/* Discontinued Toggle & Reset */}
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#072318] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={discontinuedOnly}
                    onChange={(e) => setDiscontinuedOnly(e.target.checked)}
                    className="rounded border-[#CBE5D4] text-[#0D6838] focus:ring-[#0D6838]"
                  />
                  <span>Discontinued only</span>
                </label>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-heading font-bold text-[#0D6838] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4F6659] border-y border-[#E2EFE6] py-2.5">
            <p className="tabular-nums">
              Showing <strong className="text-[#072318]">{searchResults.length}</strong> matching
              models
              {filterBrand !== 'All' ? ` from ${filterBrand}` : ''}
              {filterYear !== 'All' ? ` available in ${filterYear}` : ''}
            </p>
            <button
              type="button"
              onClick={() => {
                setUseCustomModel(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-heading font-bold text-[#0D6838] hover:underline cursor-pointer"
            >
              Can&apos;t find your model? Enter Custom Model ↑
            </button>
          </div>

          {/* Results List */}
          {searchResults.length === 0 ? (
            <div className="p-8 text-center border border-[#CBE5D4] rounded-2xl bg-[#FAFDFB] space-y-3">
              <p className="font-heading text-base font-bold text-[#072318]">
                No exact catalogue match for &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-xs sm:text-sm text-[#4F6659] max-w-lg mx-auto">
                This model may have been launched outside your selected year or use a different
                regional name. You can still get a free Delhi NCR scrap valuation by submitting a
                custom model enquiry.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onSelectForEnquiry({
                      vehicleType: filterType === 'Scooty' ? 'Scooty' : 'Bike',
                      manufacturer: filterBrand === 'All' ? 'Other / Custom' : filterBrand,
                      model: searchQuery.trim() || 'Custom Two-Wheeler',
                      manufacturingYear:
                        filterYear === 'All' ? 'Unknown Year' : String(filterYear),
                      city: selectorCity,
                      isCustomModel: true,
                    })
                  }
                  className="px-4 py-2.5 rounded-xl bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs font-bold cursor-pointer"
                >
                  Request Quote for This Vehicle
                </button>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#CBE5D4] text-[#072318] font-heading text-xs font-bold cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {searchResults.map(({ model, matchedYear, matchedVariant }) => {
                const chosenYear = matchedYear
                  ? String(matchedYear)
                  : `${model.startYear}–${model.endYear}`;
                const enquiryObj: VehicleEnquirySelection = {
                  vehicleType: model.vehicleType,
                  manufacturer: model.brand,
                  model: model.modelName,
                  variant: matchedVariant || '',
                  manufacturingYear: matchedYear ? String(matchedYear) : 'Unknown Year',
                  city: selectorCity,
                };

                return (
                  <article
                    key={model.id}
                    className="bg-white border border-[#CBE5D4] rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-[#0D6838] transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="text-xs text-[#4F6659] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                        <span className="font-semibold text-[#0D6838]">{model.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span>{model.subCategory}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums font-medium text-[#072318]">
                          {model.startYear}–{model.endYear}
                        </span>
                        {model.discontinued && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#7A5410] font-medium">Discontinued</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-heading text-base font-bold text-[#072318] leading-snug">
                        {model.priorityDetailPath ? (
                          <a
                            href={model.priorityDetailPath}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigatePath(model.priorityDetailPath!);
                            }}
                            className="hover:text-[#0D6838] hover:underline"
                          >
                            {model.brand} {model.modelName}
                          </a>
                        ) : (
                          <span>
                            {model.brand} {model.modelName}
                          </span>
                        )}
                      </h3>

                      <p className="text-xs text-[#4F6659] leading-relaxed">
                        {model.generationNote}
                      </p>

                      <div className="text-[11px] text-[#2E4A3B] space-y-1 pt-1">
                        <p>
                          <span className="font-semibold text-[#072318]">Variants:</span>{' '}
                          {model.variants
                            .map((v) => `${v.name} (${v.startYear}–${v.endYear})`)
                            .join('; ')}
                        </p>
                        {model.aliases.length > 0 && (
                          <p className="text-[#4F6659]">
                            <span className="font-semibold text-[#072318]">Also known as:</span>{' '}
                            {model.aliases.slice(0, 3).join(', ')}
                          </p>
                        )}
                        {matchedYear && (
                          <p className="text-[#0D6838] font-semibold">
                            Verified available in {matchedYear}
                            {matchedVariant ? ` (${matchedVariant})` : ''}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E2EFE6] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectForEnquiry(enquiryObj)}
                          className="px-3 py-1.5 rounded-lg bg-[#0D6838] hover:bg-[#094D29] text-white font-heading text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Scrap Quote ({chosenYear})
                        </button>
                        <a
                          href={buildWhatsAppForSelection(enquiryObj)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackGA4Event('click_whatsapp', {
                              source_component: 'VehicleCatalogueCard',
                              vehicle_category: model.vehicleType,
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-[#F4FBF6] hover:bg-[#E6F7EB] text-[#072318] border border-[#CBE5D4] font-heading text-xs font-bold transition-colors whitespace-nowrap"
                        >
                          WhatsApp
                        </a>
                      </div>

                      {model.priorityDetailPath && (
                        <a
                          href={model.priorityDetailPath}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigatePath(model.priorityDetailPath!);
                          }}
                          className="text-xs font-heading font-bold text-[#0D6838] hover:underline whitespace-nowrap"
                        >
                          Details →
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Alphabetical Brand Directory (A–Z) */}
      <section className="py-8 sm:py-12 border-b border-[#E2EFE6] bg-[#FAFDFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318] tracking-tight">
              Alphabetical Manufacturer Directory (17 Brands)
            </h2>
            <p className="text-xs sm:text-sm text-[#4F6659] mt-0.5">
              Click any manufacturer to filter all 2009–2021 models and variants
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {alphabeticalBrands.map((item) => {
              const isSelected = filterBrand === item.brand;
              return (
                <button
                  key={item.brand}
                  type="button"
                  onClick={() => {
                    setFilterBrand(item.brand);
                    setFilterModelId('All');
                    setSearchQuery('');
                    document
                      .getElementById('catalogue-search')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#072318] text-white border-[#072318]'
                      : 'bg-white text-[#072318] border-[#CBE5D4] hover:border-[#0D6838]'
                  }`}
                >
                  <p className="font-heading text-sm font-bold truncate">{item.brand}</p>
                  <p
                    className={`text-[11px] mt-0.5 tabular-nums ${
                      isSelected ? 'text-[#C7F36B]' : 'text-[#4F6659]'
                    }`}
                  >
                    {item.count} models · {item.types}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contextual Model + Delhi NCR Location Internal Links (Part 6) */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="max-w-3xl">
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#072318] tracking-tight">
              Popular Model &amp; Delhi NCR Pickup Combinations
            </h2>
            <p className="text-xs sm:text-sm text-[#4F6659] mt-1">
              Free doorstep bike and scooty pickup from E-114, Mayapuri, New Delhi across Delhi,
              Dwarka, Najafgarh, Janakpuri, Uttam Nagar, Rohini, Noida, Gurgaon, Ghaziabad, and
              Faridabad.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {MODEL_LOCATION_CONTEXTUAL_LINKS.map((item) => (
              <div
                key={item.keyword}
                className="p-3.5 rounded-xl border border-[#CBE5D4] bg-[#FAFDFB] flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#0D6838] shrink-0 mt-0.5" />
                  <p className="font-heading text-xs sm:text-sm font-bold text-[#072318]">
                    {item.keyword}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <a
                    href={item.modelPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(item.modelPath);
                    }}
                    className="font-semibold text-[#0D6838] hover:underline"
                  >
                    {item.model} Guide
                  </a>
                  <span aria-hidden="true" className="text-[#CBE5D4]">·</span>
                  <a
                    href={item.locationPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(item.locationPath);
                    }}
                    className="font-semibold text-[#072318] hover:text-[#0D6838] hover:underline"
                  >
                    {item.city} Pickup
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Direct Support Bar */}
          <div className="mt-6 p-5 rounded-2xl bg-[#072318] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-heading text-base sm:text-lg font-bold">
                Ready to retire your bike or scooty in Delhi NCR?
              </p>
              <p className="text-xs text-white/80 flex flex-wrap items-center gap-x-2">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C7F36B]" /> Free Doorstep Pickup
                </span>
                <span>·</span>
                <span>On-the-Spot UPI / Cash Payment</span>
                <span>·</span>
                <span>
                  {config.rvsfPartnerName
                    ? `Scrapping Certificate Support (${config.rvsfPartnerName})`
                    : 'Scrapping Certificate Support (Authorised RVSF)'}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={buildTelLink(config.phoneDial)}
                onClick={() => trackGA4Event('click_phone', { source_component: 'CatalogueBottomCta' })}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#072318] font-heading text-xs font-bold whitespace-nowrap"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#0D6838]" />
                <span>Call {config.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppForSelection(currentSelection)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackGA4Event('click_whatsapp', { source_component: 'CatalogueBottomCta' })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C7F36B] text-[#072318] font-heading text-xs font-extrabold whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
