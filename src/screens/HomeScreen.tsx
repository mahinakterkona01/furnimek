import React, { useEffect, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  calculateStudioPricing,
  DEFAULT_STUDIO_CONFIG,
  getMakerReviewStats,
  getProductReviewStats,
  HERO_SHOWCASE_MODELS,
  HOME_CATEGORIES,
  MATERIAL_OPTIONS,
} from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import {
  AppTab,
  CatalogItem,
  FurnitureCategory,
  LocalizedText,
  MakerProposal,
  MaterialId,
  ProductReview,
  RoomFilter,
  StudioConfig,
  StudioModules,
} from '../types';
import { getUserInitials } from '../utils/authStore';

interface HomeScreenProps {
  products: CatalogItem[];
  makers: MakerProposal[];
  reviews: ProductReview[];
  followedMakerIds: string[];
  isMakerAccount: boolean;
  onNavigate: (tab: AppTab) => void;
  onOpenInStudio: (partial: Partial<StudioConfig>) => void;
  onExploreCategory: (room: RoomFilter) => void;
  onViewProduct: (item: CatalogItem) => void;
  onCustomizeProduct: (item: CatalogItem) => void;
  onAddToCart: (item: CatalogItem) => void;
  onViewMakerProfile: (makerId: string) => void;
  onToggleFollowMaker: (makerId: string) => void;
}

interface AiParsedSpec {
  title: LocalizedText;
  price: number;
  summary: LocalizedText;
  config: Partial<StudioConfig>;
}

const BN_DIGITS: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function normalizeNumerals(input: string): string {
  return input.replace(/[০-৯]/g, (d) => BN_DIGITS[d] || d);
}

function parsePromptToSpec(prompt: string): AiParsedSpec {
  const p = normalizeNumerals(prompt).toLowerCase();

  let furnitureType: FurnitureCategory = 'wardrobe';
  let title: LocalizedText = {
    en: 'Custom Timber Wardrobe',
    bn: 'কাস্টম কাঠের ওয়ার্ডরোব',
  };
  let width = 180;
  let height = 210;
  let depth = 60;
  let materialId: MaterialId = 'teak';
  const modules: StudioModules = { ...DEFAULT_STUDIO_CONFIG.modules };

  // Detect Material
  if (p.includes('walnut') || p.includes('ওয়ালনাট')) materialId = 'walnut';
  else if (p.includes('oak') || p.includes('ওক')) materialId = 'oak';
  else if (p.includes('cane') || p.includes('rattan') || p.includes('বেত')) materialId = 'cane';
  else if (p.includes('black') || p.includes('ash') || p.includes('কালো')) materialId = 'black';
  else if (p.includes('forest') || p.includes('green') || p.includes('সবুজ')) materialId = 'forest';
  else if (p.includes('teak') || p.includes('segun') || p.includes('সেগুন')) materialId = 'teak';

  // Detect Category & Defaults
  if (p.includes('tv') || p.includes('console') || p.includes('sideboard') || p.includes('টিভি') || p.includes('সাইডবোর্ড')) {
    furnitureType = 'sideboard';
    title = { en: 'Fluted Architectural TV Console', bn: 'ফ্লুটেড আর্কিটেকচারাল টিভি কনসোল' };
    width = 185;
    height = 64;
    depth = 44;
    modules.doorsCount = 3;
    modules.drawersCount = 2;
  } else if (p.includes('l-shape') || p.includes('l shape') || p.includes('sectional') || p.includes('chaise')) {
    furnitureType = 'sofa';
    title = { en: 'L-Shaped Sectional Sofa', bn: 'L-শেপ সেকশনাল সোফা' };
    width = 250;
    height = 78;
    depth = 95;
    modules.seatingCount = 4;
    modules.chaiseModule = true;
  } else if (p.includes('lounge chair') || p.includes('armchair') || p.includes('reading chair') || p.includes('চেয়ার')) {
    furnitureType = 'sofa';
    title = { en: 'Sculpted Timber Lounge Chair', bn: 'কাঠের লাউঞ্জ চেয়ার' };
    width = 92;
    height = 76;
    depth = 82;
    modules.seatingCount = 1;
    modules.chaiseModule = false;
  } else if (p.includes('sofa') || p.includes('couch') || p.includes('সোফা')) {
    furnitureType = 'sofa';
    title = { en: 'Komorebi Custom Sofa', bn: 'কোমোরেবি কাস্টম সোফা' };
    width = 210;
    height = 78;
    depth = 88;
    if (!p.includes('teak') && !p.includes('walnut') && !p.includes('সেগুন')) materialId = 'oak';
  } else if (p.includes('bedside') || p.includes('nightstand') || p.includes('বেডসাইড')) {
    furnitureType = 'cabinet';
    title = { en: 'Nordic Two-Drawer Bedside Table', bn: 'নর্ডিক ২-ড্রয়ার বেডসাইড টেবিল' };
    width = 90;
    height = 60;
    depth = 42;
    modules.doorsCount = 1;
    modules.drawersCount = 2;
  } else if (p.includes('shoe') || p.includes('জুতা')) {
    furnitureType = 'cabinet';
    title = { en: 'Slatted Foyer Shoe Cabinet', bn: 'স্ল্যাটেড ফয়ার জুতার ক্যাবিনেট' };
    width = 110;
    height = 95;
    depth = 38;
    modules.doorsCount = 2;
    modules.shelvesCount = 5;
  } else if (p.includes('kitchen') || p.includes('pantry') || p.includes('কিচেন')) {
    furnitureType = 'cabinet';
    title = { en: 'Modular Timber Kitchen Cabinet', bn: 'মডিউলার কাঠের কিচেন ক্যাবিনেট' };
    width = 160;
    height = 200;
    depth = 55;
    modules.doorsCount = 4;
    modules.drawersCount = 3;
  } else if (p.includes('storage cabinet') || p.includes('cabinet') || p.includes('ক্যাবিনেট')) {
    furnitureType = 'cabinet';
    title = { en: 'Fluted Timber Storage Cabinet', bn: 'ফ্লুটেড স্টোরেজ ক্যাবিনেট' };
    width = 130;
    height = 150;
    depth = 44;
  } else if (p.includes('bed') || p.includes('king') || p.includes('queen') || p.includes('খাট') || p.includes('বিছানা')) {
    furnitureType = 'bed';
    title = { en: 'Aarhus Solid Platform Bed', bn: 'আরহাস সলিড প্ল্যাটফর্ম খাট' };
    width = p.includes('queen') ? 160 : 180;
    height = 92;
    depth = 205;
    if (p.includes('storage') || p.includes('hydraulic')) modules.hydraulicStorage = true;
    if (!p.includes('teak') && !p.includes('walnut') && !p.includes('সেগুন')) materialId = 'oak';
  } else if (p.includes('coffee table') || p.includes('tea table') || p.includes('কফি টেবিল')) {
    furnitureType = 'table';
    title = { en: 'Solid Timber Coffee Table', bn: 'সলিড কাঠের কফি টেবিল' };
    width = 120;
    height = 44;
    depth = 65;
    modules.extendableRail = false;
  } else if (p.includes('dining') || p.includes('table') || p.includes('টেবিল') || p.includes('ডাইনিং')) {
    furnitureType = 'table';
    title = { en: 'Solid Timber Dining Table', bn: 'সলিড কাঠের ডাইনিং টেবিল' };
    width = 180;
    height = 76;
    depth = 95;
    modules.seatingCount = 6;
  } else if (p.includes('dressing') || p.includes('vanity') || p.includes('ড্রেসিং')) {
    furnitureType = 'desk';
    title = { en: 'Architectural Dressing & Vanity Table', bn: 'আর্কিটেকচারাল ড্রেসিং টেবিল' };
    width = 115;
    height = 78;
    depth = 48;
    modules.mirror = true;
    modules.drawersCount = 3;
  } else if (p.includes('desk') || p.includes('office') || p.includes('study') || p.includes('ডেস্ক') || p.includes('পড়ার')) {
    furnitureType = 'desk';
    title = { en: 'ErgoCraft Solid Timber Desk', bn: 'আর্গোক্রাফট সলিড কাঠের ডেস্ক' };
    width = 150;
    height = 75;
    depth = 70;
    modules.cableManagement = true;
  } else if (p.includes('book') || p.includes('shelf') || p.includes('বুক') || p.includes('তাক')) {
    furnitureType = 'bookshelf';
    title = { en: 'Nordic Geometric Bookshelf', bn: 'নর্ডিক জ্যামিতিক বুকশেলফ' };
    width = 140;
    height = 185;
    depth = 36;
    if (!p.includes('teak') && !p.includes('walnut')) materialId = 'oak';
  }

  // Extract dimensions in feet or cm
  const ftMatch = p.match(/(\d+(?:\.\d+)?)\s*(?:-|\s)?(?:ft|foot|feet|ফুট)/);
  const cmMatch = p.match(/(\d{2,3})\s*(?:cm|সেমি)/);
  if (ftMatch) {
    const cmVal = Math.round(parseFloat(ftMatch[1]) * 30.48);
    width = Math.max(85, Math.min(280, cmVal));
  } else if (cmMatch) {
    const cmVal = parseInt(cmMatch[1], 10);
    if (cmVal >= 60 && cmVal <= 300) width = cmVal;
  }

  // Extract explicit door / drawer / seat counts
  const doorMatch = p.match(/(\d+)\s*(?:-|\s)?(?:doors?|পাল্লা)/);
  if (doorMatch) {
    modules.doorsCount = Math.max(1, Math.min(6, parseInt(doorMatch[1], 10)));
    if (!ftMatch && !cmMatch && furnitureType === 'wardrobe') {
      width = Math.max(120, Math.min(240, modules.doorsCount * 58));
    }
  }
  const drawerMatch = p.match(/(\d+)\s*(?:-|\s)?(?:drawers?|ড্রয়ার)/);
  if (drawerMatch) {
    modules.drawers = true;
    modules.drawersCount = Math.max(1, Math.min(8, parseInt(drawerMatch[1], 10)));
  }
  const seatMatch = p.match(/(\d+)\s*(?:-|\s)?(?:seater|seats?|সিটার|জন)/);
  if (seatMatch) {
    modules.seatingCount = Math.max(1, Math.min(10, parseInt(seatMatch[1], 10)));
    if (furnitureType === 'table' && !ftMatch && !cmMatch) {
      width = Math.max(120, Math.min(260, modules.seatingCount * 30));
    }
  }

  // Style tags
  if (p.includes('fluted') || p.includes('ফ্লুটেড')) {
    modules.headboardStyle = 'fluted';
    modules.premiumHandles = true;
  } else if (p.includes('slatted') || p.includes('স্ল্যাটেড')) {
    modules.headboardStyle = 'slatted';
  }
  if (p.includes('velvet')) modules.upholstery = 'velvet';
  else if (p.includes('linen')) modules.upholstery = 'linen';
  if (p.includes('led') || p.includes('light')) modules.led = true;
  if (p.includes('mirror') || p.includes('আয়না')) modules.mirror = true;

  // Budget target extraction (handles "under ৳60,000", "60k", "৳60000", "৬০,০০০ টাকা")
  let budgetTarget = 48000;
  const budgetKMatch = p.match(
    /(?:under|below|within|budget|max|নিচে|মধ্যে)?\s*(?:৳|tk|bdt|টাকা)?\s*(\d{2,3})\s*k\b/i
  );
  const budgetNumMatch = p.match(
    /(?:under|below|within|budget|max|নিচে|মধ্যে|৳|tk|bdt|টাকা)\s*(?:৳|tk|bdt|টাকা)?\s*([\d,]{4,7})/i
  );
  if (budgetKMatch) {
    budgetTarget = parseInt(budgetKMatch[1], 10) * 1000;
  } else if (budgetNumMatch) {
    const parsedNum = parseInt(budgetNumMatch[1].replace(/,/g, ''), 10);
    if (parsedNum >= 5000) budgetTarget = parsedNum;
  }

  let parsedConfig: StudioConfig = {
    ...DEFAULT_STUDIO_CONFIG,
    furnitureType,
    title: title.en,
    titleLocalized: title,
    width,
    height,
    depth,
    materialId,
    modules,
    budgetTarget,
    isOptimized: false,
  };

  let pricing = calculateStudioPricing(parsedConfig);
  const explicitWoodRequested =
    p.includes('teak') ||
    p.includes('সেগুন') ||
    p.includes('shegun') ||
    p.includes('mahogany') ||
    p.includes('মেহগনি') ||
    p.includes('walnut') ||
    p.includes('oak') ||
    p.includes('ওক') ||
    p.includes('pine') ||
    p.includes('পাইন');

  if ((budgetKMatch || budgetNumMatch) && pricing.total > budgetTarget) {
    parsedConfig = {
      ...parsedConfig,
      isOptimized: true,
      materialId: !explicitWoodRequested && budgetTarget < 75000 ? 'oak' : parsedConfig.materialId,
    };
    pricing = calculateStudioPricing(parsedConfig);
  }
  const mat =
    MATERIAL_OPTIONS.find((m) => m.id === parsedConfig.materialId) ||
    MATERIAL_OPTIONS[0];
  const featureBitsEn: string[] = [];
  const featureBitsBn: string[] = [];
  if (furnitureType === 'wardrobe' || furnitureType === 'sideboard' || furnitureType === 'cabinet') {
    featureBitsEn.push(`${modules.doorsCount} doors`);
    featureBitsBn.push(`${modules.doorsCount} পাল্লা`);
  }
  if (modules.drawers) {
    featureBitsEn.push(`${modules.drawersCount} drawers`);
    featureBitsBn.push(`${modules.drawersCount} ড্রয়ার`);
  }
  if (furnitureType === 'sofa' || furnitureType === 'table') {
    featureBitsEn.push(`${modules.seatingCount}-seater`);
    featureBitsBn.push(`${modules.seatingCount}-সিটার`);
  }
  if (budgetKMatch || budgetNumMatch) {
    featureBitsEn.push(`Target ≤ ৳${budgetTarget.toLocaleString('en-US')}`);
    featureBitsBn.push(`বাজেট ≤ ৳${budgetTarget.toLocaleString('bn-BD')}`);
  }

  const summary: LocalizedText = {
    en: `${width}×${height}×${depth} cm · ${mat.name.en}${featureBitsEn.length ? ' · ' + featureBitsEn.join(' · ') : ''}`,
    bn: `${width}×${height}×${depth} সেমি · ${mat.name.bn}${featureBitsBn.length ? ' · ' + featureBitsBn.join(' · ') : ''}`,
  };

  return {
    title,
    price: pricing.total,
    summary,
    config: {
      furnitureType,
      title: title.en,
      titleLocalized: title,
      width,
      height,
      depth,
      materialId: parsedConfig.materialId,
      modules,
      budgetTarget,
      isOptimized: parsedConfig.isOptimized,
    },
  };
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  products,
  makers,
  reviews,
  followedMakerIds,
  isMakerAccount,
  onNavigate,
  onOpenInStudio,
  onExploreCategory,
  onViewProduct,
  onCustomizeProduct,
  onAddToCart,
  onViewMakerProfile,
  onToggleFollowMaker,
}) => {
  const { lang, t, pick, formatNumber } = useI18n();
  const [activeCat, setActiveCat] = useState<FurnitureCategory>('sofa');
  const [promptEdited, setPromptEdited] = useState(false);
  const [aiPrompt, setAiPrompt] = useState(() => t('home.aiDefaultPrompt'));
  const [aiResult, setAiResult] = useState<AiParsedSpec>(() =>
    parsePromptToSpec(t('home.aiDefaultPrompt'))
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (!promptEdited) {
      setAiPrompt(t('home.aiDefaultPrompt'));
    }
  }, [lang, promptEdited, t]);

  const selectedModel =
    HERO_SHOWCASE_MODELS.find((m) => m.category === activeCat) ||
    HERO_SHOWCASE_MODELS[0];

  const featuredProducts = products
    .filter((p) => p.available !== false)
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    .slice(0, 6);

  const featuredMakers = makers.slice(0, 4);

  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setIsAnalyzing(true);
    window.setTimeout(() => {
      setAiResult(parsePromptToSpec(aiPrompt));
      setIsAnalyzing(false);
    }, 180);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 pb-12 space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#855230] uppercase tracking-wider">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
              <span>{t('home.eyebrow')}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.14] text-black tracking-tight font-bold [text-wrap:balance]">
              {t('home.heroTitle')}
            </h1>

            <p className="text-sm sm:text-base text-[#444748] leading-relaxed max-w-xl">
              {t('home.heroDesc')}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1 max-w-md">
              <button
                type="button"
                onClick={() => onNavigate('3d-studio')}
                className="min-h-[46px] flex items-center justify-center gap-2 px-4 py-2.5 bg-black text-white rounded-xl font-medium text-sm shadow-sm hover:bg-[#1c1b1b] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  view_in_ar
                </span>
                <span>{t('home.startDesigning')}</span>
              </button>
              <button
                type="button"
                onClick={() => onExploreCategory('all')}
                className="min-h-[46px] flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#eee7de] text-black rounded-xl font-medium text-sm hover:bg-[#e8e1d8] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t('home.exploreCats')}</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-[#faf3e9] text-xs text-[#444748] max-w-md">
              <span>{t('home.subStripText')}</span>
              <span className="text-[#855230] font-semibold whitespace-nowrap">
                {t('common.escrowSafe')}
              </span>
            </div>
          </div>

          {/* AI Furniture Architect Bar */}
          <div className="bg-[#f4ede3] rounded-xl p-4 sm:p-5 flex flex-col gap-3 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-[#855230] flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-[16px]">
                    magic_button
                  </span>
                </div>
                <span className="font-display text-base font-semibold text-black">
                  {t('home.aiArchitect')}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#855230] font-semibold uppercase tracking-wider">
                {t('home.promptToCad')}
              </span>
            </div>

            <form onSubmit={handleAiSubmit} className="relative flex items-center">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => {
                  setPromptEdited(true);
                  setAiPrompt(e.target.value);
                }}
                placeholder={t('home.aiPlaceholder')}
                className="w-full bg-white text-[#1e1b16] text-sm pl-3.5 pr-12 py-3 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-black placeholder:text-[#444748]/60"
              />
              <button
                type="submit"
                aria-label={t('home.aiGenerateAria')}
                className="absolute right-1.5 w-9 h-9 rounded-md bg-black text-white flex items-center justify-center hover:bg-[#1c1b1b] active:scale-95 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  auto_awesome
                </span>
              </button>
            </form>

            <div
              className={`bg-[#eee7de] p-3 rounded-lg flex flex-col gap-2 transition-opacity duration-150 ${
                isAnalyzing ? 'opacity-60' : 'opacity-100'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-1.5 font-semibold text-black min-w-0">
                  <span className="material-symbols-outlined text-[17px] text-[#855230] shrink-0">
                    check_circle
                  </span>
                  <span className="truncate">
                    {t('home.aiSuggestedPrefix', { title: pick(aiResult.title) })}
                  </span>
                </div>
                <span className="font-mono font-bold text-black tabular-nums shrink-0">
                  ৳{formatNumber(aiResult.price)}
                </span>
              </div>
              <p className="font-mono text-xs text-[#444748] leading-relaxed">
                {pick(aiResult.summary)}
              </p>
              <button
                type="button"
                onClick={() => onOpenInStudio(aiResult.config)}
                className="w-full py-2 px-3 bg-[#855230] hover:bg-[#693b1b] text-white rounded-md font-mono text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{t('common.openInStudio')}</span>
                <span className="material-symbols-outlined text-[15px]">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D Showcase Hero Card */}
        <div className="lg:col-span-6">
          <div className="h-full bg-[#faf3e9] rounded-xl p-4 sm:p-5 shadow-xs flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#444748]">
                <span className="text-[#855230] font-semibold">
                  {t('home.liveCustomizer')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t('home.realtimeBdt')}</span>
                <span aria-hidden="true">·</span>
                <span>{t('home.madeToOrder')}</span>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {HERO_SHOWCASE_MODELS.map((model) => {
                  const isActive = model.category === activeCat;
                  return (
                    <button
                      key={model.category}
                      type="button"
                      onClick={() => setActiveCat(model.category)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-black text-white shadow-xs'
                          : 'bg-[#f4ede3] text-[#1e1b16] hover:bg-[#eee7de]'
                      }`}
                    >
                      {pick(model.tabLabel)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative w-full aspect-[16/10] lg:flex-1 lg:min-h-[290px] rounded-lg overflow-hidden bg-[#eee7de] group">
              <SafeImage
                src={selectedModel.imageUrl}
                alt={pick(selectedModel.imageAlt)}
                fallbackTitle={pick(selectedModel.name)}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

              <button
                type="button"
                onClick={() => onOpenInStudio(selectedModel.defaultConfig)}
                className="absolute top-3 right-3 bg-[#fff8f1]/95 px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs text-[11px] font-semibold text-black hover:bg-white cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px] text-[#855230]">
                  360
                </span>
                <span className="uppercase tracking-wide">
                  {t('home.interactive3d')}
                </span>
              </button>

              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-[#fff8f1]/95 px-2.5 py-1 rounded-md text-[#1e1b16] font-mono text-[11px] font-medium shadow-xs tabular-nums">
                <span className="material-symbols-outlined text-[14px] text-[#855230]">
                  straighten
                </span>
                <span>{pick(selectedModel.dims)}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenInStudio(selectedModel.defaultConfig)}
                className="absolute bottom-3 right-3 px-3.5 py-1.5 bg-black hover:bg-[#1c1b1b] text-white rounded-md font-mono text-xs font-medium flex items-center gap-1.5 shadow-md active:scale-95 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">
                  view_in_ar
                </span>
                <span>{t('home.customizeBtn')}</span>
              </button>
            </div>

            <div className="pt-1 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold text-[#444748] uppercase tracking-wider block">
                  {pick(selectedModel.name)}
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-2xl font-bold text-black tabular-nums">
                    ৳ {formatNumber(selectedModel.price)}
                  </span>
                  <span className="text-xs text-[#444748]">
                    {t('home.estBuild')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenInStudio(selectedModel.defaultConfig)}
                className="flex items-center gap-1.5 hover:opacity-80 cursor-pointer"
                title={t('home.changeFinishTitle')}
              >
                <span className="w-5 h-5 rounded-full bg-[#8C5835] shadow-xs" />
                <span className="w-5 h-5 rounded-full bg-[#D4A373] shadow-xs" />
                <span className="w-5 h-5 rounded-full bg-[#E5DCC5] shadow-xs" />
                <span className="text-[11px] font-mono text-[#444748] ml-1">
                  {t('home.plusFinishes')}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Custom Pieces (Marketplace Discovery) */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-2xl text-black font-bold">
              {t('home.featuredPiecesTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[#444748]">
              {t('home.featuredPiecesSub')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="font-mono text-xs sm:text-sm text-[#855230] font-semibold hover:underline cursor-pointer whitespace-nowrap"
          >
            {t('home.viewAll')}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredProducts.map((item) => {
            const title = pick(item.title);
            const prodStats = getProductReviewStats(item, reviews);
            return (
              <article
                key={item.id}
                className="bg-white rounded-xl p-3.5 border border-[#e8e1d8]/75 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-3"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onViewProduct(item)}
                    className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#eee7de] mb-3 group block cursor-pointer"
                  >
                    <SafeImage
                      src={item.imageUrl}
                      alt={pick(item.imageAlt)}
                      fallbackTitle={title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 text-white font-mono text-[10px] font-semibold">
                      {pick(item.badgeLeft)}
                    </span>
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#fff8f1]/95 font-mono text-[11px] font-bold text-[#855230] tabular-nums">
                      ★ {prodStats.rating.toFixed(1)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onViewMakerProfile(item.makerId)}
                    className="text-[11px] font-mono font-semibold text-[#855230] hover:underline cursor-pointer block truncate"
                  >
                    {item.makerName}
                  </button>
                  <button
                    type="button"
                    onClick={() => onViewProduct(item)}
                    className="text-left block w-full cursor-pointer"
                  >
                    <h3 className="font-display text-base font-bold text-black mt-0.5 truncate hover:underline">
                      {title}
                    </h3>
                  </button>
                  <p className="text-xs text-[#444748] line-clamp-2 mt-1">
                    {pick(item.subtitle)}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#f4ede3] flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#444748] block">
                      {t('catalog.startingFrom')}
                    </span>
                    <span className="font-display text-lg font-bold text-black tabular-nums">
                      ৳ {formatNumber(item.startingPrice)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onViewProduct(item)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#faf3e9] hover:bg-[#eee7de] text-[#1e1b16] font-mono text-[11px] font-semibold cursor-pointer"
                    >
                      {t('home.viewDetails')}
                    </button>
                    {!isMakerAccount && (
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#855230] hover:bg-[#693b1b] text-white font-mono text-[11px] font-semibold cursor-pointer"
                      >
                        {t('home.addToCart')}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onCustomizeProduct(item)}
                      title={t('catalog.customizeIn3d')}
                      className="px-2.5 py-1.5 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-[11px] font-semibold cursor-pointer"
                    >
                      3D
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Featured Verified Makers */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-2xl text-black font-bold">
              {t('home.featuredMakersTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[#444748]">
              {t('home.featuredMakersSub')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('makers')}
            className="font-mono text-xs sm:text-sm text-[#855230] font-semibold hover:underline cursor-pointer whitespace-nowrap"
          >
            {t('home.browseAllMakers')}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredMakers.map((maker) => {
            const isFollowing = followedMakerIds.includes(maker.id);
            const makerStats = getMakerReviewStats(maker, reviews);
            return (
              <div
                key={maker.id}
                className="bg-[#faf3e9] rounded-xl p-4 border border-[#e8e1d8] flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#eee7de] shrink-0 flex items-center justify-center">
                      {maker.avatarUrl ? (
                        <SafeImage
                          src={maker.avatarUrl}
                          alt={pick(maker.avatarAlt)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-display text-base font-bold text-[#855230]">
                          {getUserInitials(maker.name)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-black truncate">
                        {maker.name}
                      </h3>
                      <p className="text-xs text-[#444748] truncate">
                        {pick(maker.location)}
                      </p>
                      <p className="font-mono text-[11px] text-[#855230] font-semibold">
                        ★ {makerStats.rating.toFixed(1)} · {t('makers.yearsExp', { years: formatNumber(maker.experienceYears) })}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#444748] line-clamp-2 leading-relaxed">
                    {pick(maker.shortBio)}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#e8e1d8] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleFollowMaker(maker.id)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                      isFollowing
                        ? 'bg-[#c8ead8] text-[#012116]'
                        : 'bg-white text-black hover:bg-[#eee7de]'
                    }`}
                  >
                    {isFollowing ? t('makers.following') : t('makers.follow')}
                  </button>
                  <button
                    type="button"
                    onClick={() => onViewMakerProfile(maker.id)}
                    className="px-3 py-1.5 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-[11px] font-semibold cursor-pointer"
                  >
                    {t('makers.viewProfile')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Engineered for Precision */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl text-black font-bold">
            {t('home.whyTitle')}
          </h2>
          <span className="text-xs font-mono text-[#444748] uppercase tracking-wider">
            {t('home.whyEyebrow')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#faf3e9] rounded-xl p-5 flex items-start gap-3.5 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-[#e8e1d8] shrink-0 flex items-center justify-center text-black">
              <span className="material-symbols-outlined text-[22px]">
                square_foot
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-black">
                {t('home.feat1Title')}
              </h3>
              <p className="text-sm text-[#444748] mt-1 leading-relaxed">
                {t('home.feat1Desc')}
              </p>
              <p className="mt-2 font-mono text-xs text-[#855230] font-medium">
                {t('home.feat1Meta')}
              </p>
            </div>
          </div>

          <div className="bg-[#faf3e9] rounded-xl p-5 flex items-start gap-3.5 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-[#e8e1d8] shrink-0 flex items-center justify-center text-black">
              <span className="material-symbols-outlined text-[22px]">
                photo_camera
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-black">
                {t('home.feat2Title')}
              </h3>
              <p className="text-sm text-[#444748] mt-1 leading-relaxed">
                {t('home.feat2Desc')}
              </p>
              <p className="mt-2 font-mono text-xs text-[#855230] font-medium">
                {t('home.feat2Meta')}
              </p>
            </div>
          </div>

          <div className="bg-[#faf3e9] rounded-xl p-5 flex items-start gap-3.5 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-[#e8e1d8] shrink-0 flex items-center justify-center text-black">
              <span className="material-symbols-outlined text-[22px]">
                gavel
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-black">
                {t('home.feat3Title')}
              </h3>
              <p className="text-sm text-[#444748] mt-1 leading-relaxed">
                {t('home.feat3Desc')}
              </p>
              <p className="mt-2 font-mono text-xs text-[#855230] font-medium">
                {t('home.feat3Meta')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Ready to Build */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl sm:text-2xl text-black font-bold">
              {t('home.catsTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[#444748]">
              {t('home.catsSubtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onExploreCategory('all')}
            className="font-mono text-xs sm:text-sm text-[#855230] font-semibold hover:underline cursor-pointer whitespace-nowrap"
          >
            {t('home.viewAll')}
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {HOME_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onExploreCategory(cat.room)}
              className="bg-[#faf3e9] hover:bg-[#f4ede3] rounded-xl p-3 flex flex-col gap-2.5 shadow-xs text-left transition-colors group cursor-pointer"
            >
              <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#eee7de]">
                <SafeImage
                  src={cat.imageUrl}
                  alt={pick(cat.imageAlt)}
                  fallbackTitle={pick(cat.title)}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <span className="block font-semibold text-sm sm:text-base text-black">
                  {pick(cat.title)}
                </span>
                <span className="font-mono text-xs text-[#444748] tabular-nums">
                  {pick(cat.variations)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Artisan Network Proof + Testimonial */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-6 bg-black text-white rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-md">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-[#c4c7c7] uppercase tracking-wider">
              {t('home.networkEyebrow')}
            </span>
            <span className="text-xs font-semibold text-[#c8ead8]">
              {t('home.networkBadge')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#fff8f1] tabular-nums">
                {formatNumber(480)}+
              </span>
              <span className="block text-xs sm:text-sm text-[#c4c7c7] mt-1">
                {t('home.networkWorkshops')}
              </span>
            </div>
            <div>
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#fff8f1] tabular-nums">
                {formatNumber(12400)}+
              </span>
              <span className="block text-xs sm:text-sm text-[#c4c7c7] mt-1">
                {t('home.networkDelivered')}
              </span>
            </div>
          </div>

          <div className="bg-white/10 rounded-lg p-3 flex items-center gap-3">
            <span className="material-symbols-outlined text-[#febb90] text-[22px] shrink-0">
              verified_user
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#fff8f1] truncate">
                {t('home.networkQcTitle')}
              </p>
              <p className="font-mono text-[11px] text-[#c4c7c7] truncate">
                {t('home.networkQcDesc')}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#faf3e9] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-black">
              {t('home.testimonialTitle')}
            </h2>
            <div className="flex items-center text-[#855230]">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className="material-symbols-outlined text-[16px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              ))}
              <span className="font-mono text-xs text-black ml-1.5 font-bold tabular-nums">
                4.9/5
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#1e1b16] italic leading-relaxed">
            {t('home.testimonialQuote')}
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-[#e8e1d8]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#ffdbc7] text-[#311300] font-semibold text-xs flex items-center justify-center">
                TA
              </div>
              <div>
                <p className="text-sm font-semibold text-black">
                  {t('home.testimonialAuthor')}
                </p>
                <p className="font-mono text-xs text-[#444748]">
                  {t('home.testimonialMeta')}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-[#855230] tabular-nums">
              {t('home.testimonialOrder')}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
