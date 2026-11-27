import React, { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  COPY,
  HERO_SHOWCASE_MODELS,
  HOME_CATEGORIES,
} from '../data/furnimekData';
import {
  AppTab,
  FurnitureCategory,
  Language,
  MaterialId,
  RoomFilter,
  StudioConfig,
} from '../types';

interface HomeScreenProps {
  lang: Language;
  onNavigate: (tab: AppTab) => void;
  onOpenInStudio: (partial: Partial<StudioConfig>) => void;
  onExploreCategory: (room: RoomFilter) => void;
}

interface AiParsedSpec {
  title: string;
  price: number;
  summary: string;
  config: Partial<StudioConfig>;
}

function parsePromptToSpec(prompt: string): AiParsedSpec {
  const p = prompt.toLowerCase();
  let furnitureType: FurnitureCategory = 'wardrobe';
  let title = 'Suggested: Nordic Sliding Wardrobe';
  let width = 180;
  let height = 210;
  let depth = 60;
  let materialId: MaterialId = 'teak';
  let price = 38500;
  let summary =
    '200×120cm · Chittagong Teak · Built-in Soft-close damper · Fits 2.4m clearance';

  if (p.includes('sofa') || p.includes('couch') || p.includes('living')) {
    furnitureType = 'sofa';
    title = 'Suggested: Komorebi 3-Seater Sofa';
    width = 210;
    height = 78;
    depth = 88;
    materialId = p.includes('walnut') ? 'walnut' : 'oak';
    price = p.includes('40') || p.includes('35') ? 39500 : 44500;
    summary =
      '210×88cm · White Oak Frame · Water-repellent Linen · Fits standard lift entry';
  } else if (p.includes('bed') || p.includes('sleep') || p.includes('king')) {
    furnitureType = 'bed';
    title = 'Suggested: Aarhus Platform Bed';
    width = 180;
    height = 90;
    depth = 205;
    materialId = p.includes('teak') ? 'teak' : 'oak';
    price = 36500;
    summary =
      '180×205cm · Solid Oak Deck · Floating nightstands · Zero-hardware joinery';
  } else if (p.includes('table') || p.includes('dining')) {
    furnitureType = 'table';
    title = 'Suggested: Aethel 6-Seater Dining Table';
    width = 180;
    height = 76;
    depth = 95;
    materialId = p.includes('oak') ? 'oak' : 'walnut';
    price = 34500;
    summary =
      '180×95cm · Solid Walnut · Chamfered profile · Fits 6–8 chairs comfortably';
  } else if (p.includes('desk') || p.includes('office') || p.includes('study')) {
    furnitureType = 'desk';
    title = 'Suggested: ErgoCraft Solid Oak Desk';
    width = 150;
    height = 75;
    depth = 70;
    materialId = p.includes('black') ? 'black' : 'oak';
    price = 28500;
    summary =
      '150×70cm · White Oak · Magnetic cable channel · Dual monitor ergonomic depth';
  } else if (p.includes('sideboard') || p.includes('console') || p.includes('tv')) {
    furnitureType = 'sideboard';
    title = 'Suggested: ArchiForm Fluted Console';
    width = 185;
    height = 68;
    depth = 45;
    materialId = 'black';
    price = 25500;
    summary =
      '185×45cm · Smoked Ash · Tamboured sliding doors · Acoustic perforated rear';
  }

  return {
    title,
    price,
    summary,
    config: {
      furnitureType,
      title: title.replace('Suggested: ', ''),
      width,
      height,
      depth,
      materialId,
    },
  };
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  lang,
  onNavigate,
  onOpenInStudio,
  onExploreCategory,
}) => {
  const t = COPY[lang];
  const [activeCat, setActiveCat] = useState<FurnitureCategory>('sofa');
  const [aiPrompt, setAiPrompt] = useState(
    'I need a modern wardrobe for a small bedroom under ৳40,000'
  );
  const [aiResult, setAiResult] = useState<AiParsedSpec>(() =>
    parsePromptToSpec('I need a modern wardrobe for a small bedroom under ৳40,000')
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const selectedModel =
    HERO_SHOWCASE_MODELS.find((m) => m.category === activeCat) ||
    HERO_SHOWCASE_MODELS[0];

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
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 pb-12 space-y-8">
      {/* Hero Split: Welcome + AI Architect on Left, Interactive 3D Showcase on Right */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#855230] uppercase tracking-wider">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
              <span>Nordic Design · Artisan Built</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.14] text-black tracking-tight font-bold [text-wrap:balance]">
              {t.heroTitle}
            </h1>

            <p className="text-sm sm:text-base text-[#444748] leading-relaxed max-w-xl">
              {t.heroDesc}
            </p>

            {/* Quick CTAs */}
            <div className="grid grid-cols-2 gap-3 pt-1 max-w-md">
              <button
                type="button"
                onClick={() => onNavigate('3d-studio')}
                className="min-h-[46px] flex items-center justify-center gap-2 px-4 py-2.5 bg-black text-white rounded-xl font-medium text-sm shadow-sm hover:bg-[#1c1b1b] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  view_in_ar
                </span>
                <span>{t.startDesigning}</span>
              </button>
              <button
                type="button"
                onClick={() => onExploreCategory('all')}
                className="min-h-[46px] flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#eee7de] text-black rounded-xl font-medium text-sm hover:bg-[#e8e1d8] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.exploreCats}</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
            </div>

            {/* Bilingual Prompt Strip */}
            <div className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-[#faf3e9] text-xs text-[#444748] max-w-md">
              <span>ডিজাইন শুরু করুন · আসবাবপত্র আবিষ্কার</span>
              <span className="text-[#855230] font-semibold whitespace-nowrap">
                {t.escrowSafe}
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
                  {t.aiArchitect}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#855230] font-semibold uppercase tracking-wider">
                Prompt to CAD
              </span>
            </div>

            <form onSubmit={handleAiSubmit} className="relative flex items-center">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Describe wood, dimensions, room type..."
                className="w-full bg-white text-[#1e1b16] text-sm pl-3.5 pr-12 py-3 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-black placeholder:text-[#444748]/60"
              />
              <button
                type="submit"
                aria-label="Generate CAD suggestion"
                className="absolute right-1.5 w-9 h-9 rounded-md bg-black text-white flex items-center justify-center hover:bg-[#1c1b1b] active:scale-95 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  auto_awesome
                </span>
              </button>
            </form>

            {/* Instant Preview Generated Box */}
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
                  <span className="truncate">{aiResult.title}</span>
                </div>
                <span className="font-mono font-bold text-black tabular-nums shrink-0">
                  ৳{aiResult.price.toLocaleString()}
                </span>
              </div>
              <p className="font-mono text-xs text-[#444748] leading-relaxed">
                {aiResult.summary}
              </p>
              <button
                type="button"
                onClick={() => onOpenInStudio(aiResult.config)}
                className="w-full py-2 px-3 bg-[#855230] hover:bg-[#693b1b] text-white rounded-md font-mono text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{t.openInStudio}</span>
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
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#444748]">
                <span className="text-[#855230] font-semibold">
                  Live 3D Customizer
                </span>
                <span aria-hidden="true">·</span>
                <span>Real-time BDT (৳)</span>
                <span aria-hidden="true">·</span>
                <span>Made to Order</span>
              </div>

              {/* Category Filter Tabs */}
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
                      {model.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Showcase Image Frame */}
            <div className="relative w-full aspect-[16/10] lg:flex-1 lg:min-h-[290px] rounded-lg overflow-hidden bg-[#eee7de] group">
              <SafeImage
                src={selectedModel.imageUrl}
                alt={selectedModel.imageAlt}
                fallbackTitle={selectedModel.name}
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
                <span className="uppercase tracking-wide">Interactive 3D</span>
              </button>

              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-[#fff8f1]/95 px-2.5 py-1 rounded-md text-[#1e1b16] font-mono text-[11px] font-medium shadow-xs tabular-nums">
                <span className="material-symbols-outlined text-[14px] text-[#855230]">
                  straighten
                </span>
                <span>{selectedModel.dims}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenInStudio(selectedModel.defaultConfig)}
                className="absolute bottom-3 right-3 px-3.5 py-1.5 bg-black hover:bg-[#1c1b1b] text-white rounded-md font-mono text-xs font-medium flex items-center gap-1.5 shadow-md active:scale-95 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">
                  view_in_ar
                </span>
                <span>Customize</span>
              </button>
            </div>

            {/* Dynamic Spec Strip */}
            <div className="pt-1 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold text-[#444748] uppercase tracking-wider block">
                  {selectedModel.name}
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-2xl font-bold text-black tabular-nums">
                    ৳ {selectedModel.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#444748]">est. build</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenInStudio(selectedModel.defaultConfig)}
                className="flex items-center gap-1.5 hover:opacity-80 cursor-pointer"
                title="Change timber finish in 3D Studio"
              >
                <span className="w-5 h-5 rounded-full bg-[#8C5835] shadow-xs" />
                <span className="w-5 h-5 rounded-full bg-[#D4A373] shadow-xs" />
                <span className="w-5 h-5 rounded-full bg-[#E5DCC5] shadow-xs" />
                <span className="text-[11px] font-mono text-[#444748] ml-1">
                  +6 finishes
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Engineered for Precision */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl text-black font-bold">
            Engineered for Precision
          </h2>
          <span className="text-xs font-mono text-[#444748] uppercase tracking-wider">
            Why FurniMek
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
                Room Fit Clearance Check
              </h3>
              <p className="text-sm text-[#444748] mt-1 leading-relaxed">
                Real-time door swing and hallway turn simulation ensures custom
                timber units pass stairways before sawdust flies.
              </p>
              <p className="mt-2 font-mono text-xs text-[#855230] font-medium">
                ±2mm LiDAR accuracy · AR Preview ready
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
                Turn Photo into 3D CAD
              </h3>
              <p className="text-sm text-[#444748] mt-1 leading-relaxed">
                Snap any Pinterest or magazine design. Our parametric engine
                extracts joinery details, bill of materials, and mortise points.
              </p>
              <p className="mt-2 font-mono text-xs text-[#855230] font-medium">
                Auto Wood Grading · Instant Shop Drawing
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
                Direct Maker Bidding & Escrow
              </h3>
              <p className="text-sm text-[#444748] mt-1 leading-relaxed">
                Artisans bid directly with milestone check-ins. Your deposit stays
                safe in FurniMek Escrow until delivery inspection passes.
              </p>
              <p className="mt-2 font-mono text-xs text-[#855230] font-medium">
                bKash / Nagad / Card · 100% Milestone Lock
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 14+ Categories Ready to Build */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl sm:text-2xl text-black font-bold">
              14+ Categories Ready to Build
            </h2>
            <p className="text-xs sm:text-sm text-[#444748]">
              Tap to inspect structural presets
            </p>
          </div>
          <button
            type="button"
            onClick={() => onExploreCategory('all')}
            className="font-mono text-xs sm:text-sm text-[#855230] font-semibold hover:underline cursor-pointer whitespace-nowrap"
          >
            View All →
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
                  alt={cat.imageAlt}
                  fallbackTitle={cat.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <span className="block font-semibold text-sm sm:text-base text-black">
                  {cat.title}
                </span>
                <span className="font-mono text-xs text-[#444748] tabular-nums">
                  {cat.variations}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Artisan Network Proof + Built for Real Homes Testimonial */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-6 bg-black text-white rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-md">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-[#c4c7c7] uppercase tracking-wider">
              Artisan Network
            </span>
            <span className="text-xs font-semibold text-[#c8ead8]">
              Verified Guild
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#fff8f1] tabular-nums">
                480+
              </span>
              <span className="block text-xs sm:text-sm text-[#c4c7c7] mt-1">
                Workshops in Dhaka, Ctg & Sylhet
              </span>
            </div>
            <div>
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#fff8f1] tabular-nums">
                12,400+
              </span>
              <span className="block text-xs sm:text-sm text-[#c4c7c7] mt-1">
                Custom Pieces Delivered
              </span>
            </div>
          </div>

          <div className="bg-white/10 rounded-lg p-3 flex items-center gap-3">
            <span className="material-symbols-outlined text-[#febb90] text-[22px] shrink-0">
              verified_user
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#fff8f1] truncate">
                10-Point Wood Moisture & Joinery Test
              </p>
              <p className="font-mono text-[11px] text-[#c4c7c7] truncate">
                Every maker undergoes physical workshop calibration
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#faf3e9] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-black">
              Built for Real Homes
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
            “I customized a 6-seater solid Gamari dining set right on my phone
            during lunch. The 3D model was exact to millimeters. Maker Master
            Kabir delivered to Banani right on schedule.”
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-[#e8e1d8]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#ffdbc7] text-[#311300] font-semibold text-xs flex items-center justify-center">
                TA
              </div>
              <div>
                <p className="text-sm font-semibold text-black">Tanvir Ahmed</p>
                <p className="font-mono text-xs text-[#444748]">
                  Banani, Dhaka · Custom Dining Table
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-[#855230] tabular-nums">
              ৳ 58,000 Order
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
