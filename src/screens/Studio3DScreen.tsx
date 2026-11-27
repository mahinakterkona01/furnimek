import React, { useMemo, useState } from 'react';
import {
  CameraPreset,
  FurnitureViewport3D,
} from '../components/FurnitureViewport3D';
import { SafeImage } from '../components/SafeImage';
import {
  calculateStudioPricing,
  CRAFTSMEN_AVATARS,
  MATERIAL_OPTIONS,
  ROOM_PRESETS,
  STUDIO_CATEGORY_PRESETS,
} from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import { TranslationKey } from '../i18n/translations';
import { FurnitureCategory, MaterialId, StudioConfig } from '../types';

interface Studio3DScreenProps {
  config: StudioConfig;
  isMakerAccount: boolean;
  onChangeConfig: (updater: (prev: StudioConfig) => StudioConfig) => void;
  onSaveBlueprint: (estimatedPrice: number) => void;
  onAddCustomToCart: (pricingTotal: number) => void;
  onRequestQuotes: () => void;
}

const CAMERA_PRESET_KEYS: Record<CameraPreset, TranslationKey> = {
  iso: 'studio.presetIso',
  front: 'studio.presetFront',
  side: 'studio.presetSide',
  top: 'studio.presetTop',
};

export const Studio3DScreen: React.FC<Studio3DScreenProps> = ({
  config,
  isMakerAccount,
  onChangeConfig,
  onSaveBlueprint,
  onAddCustomToCart,
  onRequestQuotes,
}) => {
  const { t, pick, formatNumber } = useI18n();
  const [arRoomMode, setArRoomMode] = useState(false);
  const [showGuides, setShowGuides] = useState(true);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('iso');
  const [turntableActive, setTurntableActive] = useState(false);
  const [zoomTrigger, setZoomTrigger] = useState<{
    delta: number;
    seq: number;
  } | null>(null);
  const [breakdownOpen, setBreakdownOpen] = useState(true);
  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const bounds =
    STUDIO_CATEGORY_PRESETS.find((c) => c.id === config.furnitureType) ||
    STUDIO_CATEGORY_PRESETS[0];

  const pricing = useMemo(() => calculateStudioPricing(config), [config]);
  const selectedMat =
    MATERIAL_OPTIONS.find((m) => m.id === config.materialId) ||
    MATERIAL_OPTIONS[0];
  const selectedRoom =
    ROOM_PRESETS.find((r) => r.id === config.roomId) || ROOM_PRESETS[0];

  const clearanceCm = Math.max(
    18,
    selectedRoom.depthCm - config.depth - selectedRoom.doorSwingCm - 70
  );
  const fitsComfortably = clearanceCm >= 45;
  const budgetDiff = pricing.total - config.budgetTarget;

  // Dynamic ergonomics score
  const spaceEfficiency = Math.min(99, Math.max(78, 86 + Math.round(clearanceCm / 12)));
  const storageRatio =
    config.modules.drawers ||
    config.modules.hydraulicStorage ||
    config.modules.shelvesCount >= 4
      ? 95
      : 85;
  const durabilityScore =
    config.materialId === 'teak' || config.materialId === 'walnut' ? 98 : 94;
  const overallScore = Math.round(
    (spaceEfficiency + storageRatio + durabilityScore) / 3
  );

  const handleCategorySwitch = (catId: FurnitureCategory) => {
    const preset = STUDIO_CATEGORY_PRESETS.find((p) => p.id === catId);
    if (!preset) return;
    onChangeConfig((prev) => ({
      ...prev,
      furnitureType: catId,
      title: preset.title.en,
      titleLocalized: preset.title,
      width: preset.defW,
      height: preset.defH,
      depth: preset.defD,
      doorsOpen: false,
      sourceProductId: undefined,
    }));
  };

  const handleSave = () => {
    onSaveBlueprint(pricing.total);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const cmUnit = t('common.cm');
  const cat = config.furnitureType;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-4 pb-24 lg:pb-12">
      {/* Top Meta HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold text-[#1e1b16] bg-[#f4ede3] px-2.5 py-1 rounded-md">
            {config.designCode} · {t('studio.parametricCad')}
          </span>
          {/* Furniture Model Switcher across all 8 Categories */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {STUDIO_CATEGORY_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleCategorySwitch(preset.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  config.furnitureType === preset.id
                    ? 'bg-black text-white'
                    : 'bg-[#eee7de] text-[#444748] hover:text-black'
                }`}
              >
                {pick(preset.label)}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setArRoomMode((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs font-medium shadow-xs transition-colors whitespace-nowrap cursor-pointer ${
            arRoomMode
              ? 'bg-[#855230] text-white'
              : 'bg-[#f4ede3] text-black hover:bg-[#eee7de]'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">
            view_in_ar
          </span>
          <span>
            {arRoomMode ? t('studio.studioVoid') : t('studio.arRoomView')}
          </span>
        </button>
      </div>

      {/* Main Responsive Split: Left Sticky 3D Viewport + Quote, Right Config Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (7 cols on desktop) */}
        <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-20">
          {/* 3D Canvas Box */}
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-xl bg-[#faf3e9] overflow-hidden shadow-sm border border-[#e8e1d8]">
            <FurnitureViewport3D
              config={config}
              arRoomMode={arRoomMode}
              showGuides={showGuides}
              cameraPreset={cameraPreset}
              turntableActive={turntableActive}
              zoomTrigger={zoomTrigger}
            />

            {/* Bottom Controls Overlay */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-auto">
              {/* Camera Views & Inspect Doors */}
              <div className="flex items-center bg-[#fff8f1]/95 rounded-full px-1.5 py-1 shadow-sm gap-0.5 border border-[#e8e1d8]">
                {(['iso', 'front', 'side', 'top'] as CameraPreset[]).map(
                  (preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setTurntableActive(false);
                        setCameraPreset(preset);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase transition-colors cursor-pointer ${
                        cameraPreset === preset && !turntableActive
                          ? 'bg-black text-white'
                          : 'text-[#444748] hover:text-black'
                      }`}
                    >
                      {t(CAMERA_PRESET_KEYS[preset])}
                    </button>
                  )
                )}
                {(cat === 'wardrobe' || cat === 'cabinet' || cat === 'sideboard') && (
                  <button
                    type="button"
                    onClick={() =>
                      onChangeConfig((prev) => ({
                        ...prev,
                        doorsOpen: !prev.doorsOpen,
                      }))
                    }
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                      config.doorsOpen
                        ? 'bg-[#855230] text-white'
                        : 'text-[#855230] hover:bg-[#f4ede3]'
                    }`}
                  >
                    {config.doorsOpen
                      ? t('studio.closeDoors')
                      : t('studio.inspect')}
                  </button>
                )}
              </div>

              {/* Utility Icons */}
              <div className="flex items-center gap-1 bg-[#fff8f1]/95 rounded-full px-1.5 py-1 shadow-sm border border-[#e8e1d8]">
                <button
                  type="button"
                  onClick={() => setShowGuides((g) => !g)}
                  title={t('studio.toggleDimsTitle')}
                  aria-label={t('studio.toggleDimsTitle')}
                  className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                    showGuides
                      ? 'text-[#855230] bg-[#ffdbc7]/60'
                      : 'text-[#747878] hover:bg-[#eee7de]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[17px]">
                    straighten
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setZoomTrigger((prev) => ({
                      delta: -0.45,
                      seq: (prev?.seq || 0) + 1,
                    }))
                  }
                  title={t('studio.zoomInTitle')}
                  aria-label={t('studio.zoomInTitle')}
                  className="w-7 h-7 flex items-center justify-center rounded-full text-[#444748] hover:bg-[#eee7de] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[17px]">
                    add
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setZoomTrigger((prev) => ({
                      delta: 0.45,
                      seq: (prev?.seq || 0) + 1,
                    }))
                  }
                  title={t('studio.zoomOutTitle')}
                  aria-label={t('studio.zoomOutTitle')}
                  className="w-7 h-7 flex items-center justify-center rounded-full text-[#444748] hover:bg-[#eee7de] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[17px]">
                    remove
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setTurntableActive((val) => !val)}
                  title={t('studio.turntableTitle')}
                  aria-label={t('studio.turntableTitle')}
                  className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                    turntableActive
                      ? 'bg-[#855230] text-white'
                      : 'text-[#444748] hover:bg-[#eee7de]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[17px]">
                    360
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Live Dynamic Price Card & 5-Part Transparent Breakdown */}
          <div className="bg-white rounded-xl p-4 sm:p-5 shadow-xs border border-[#e8e1d8]/70">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-[#855230] uppercase font-semibold tracking-wider">
                    {t('studio.liveQuote')}
                  </span>
                  <span className="text-[10px] font-mono text-[#012116] bg-[#c8ead8] px-1.5 py-0.5 rounded font-semibold">
                    {t('studio.verifiedRates')}
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="font-display text-3xl text-black tracking-tight font-bold tabular-nums">
                    ৳ {formatNumber(pricing.total)}
                  </span>
                  <span className="font-mono text-xs text-[#444748]">
                    {t('studio.currencyBdt')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBreakdownOpen((b) => !b)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-[#f4ede3] text-[#1e1b16] font-mono text-xs font-medium hover:bg-[#eee7de] transition-colors cursor-pointer"
              >
                <span>{t('studio.breakdown')}</span>
                <span
                  className={`material-symbols-outlined text-[16px] transition-transform duration-200 ${
                    breakdownOpen ? 'rotate-180' : ''
                  }`}
                >
                  expand_more
                </span>
              </button>
            </div>

            {breakdownOpen && (
              <div className="mt-4 bg-[#faf3e9] rounded-lg p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between text-[#444748]">
                  <span>{t('studio.priceBase')}</span>
                  <span className="font-mono font-semibold text-[#1e1b16] tabular-nums">
                    ৳ {formatNumber(pricing.baseFurniture)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#444748]">
                  <span>
                    {t('studio.priceMaterial', { material: pick(selectedMat.name) })}{' '}
                    {config.isOptimized ? t('studio.warmMatteSwap') : ''}
                  </span>
                  <span className="font-mono font-semibold text-[#1e1b16] tabular-nums">
                    ৳ {formatNumber(pricing.materialCost)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#444748]">
                  <span>{t('studio.priceComponents')}</span>
                  <span className="font-mono font-semibold text-[#1e1b16] tabular-nums">
                    ৳ {formatNumber(pricing.componentsCost)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#444748]">
                  <span>{t('studio.priceCustomization')}</span>
                  <span className="font-mono font-semibold text-[#1e1b16] tabular-nums">
                    ৳ {formatNumber(pricing.customizationCost)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#444748]">
                  <span>{t('studio.priceOptional')}</span>
                  <span className="font-mono font-semibold text-[#1e1b16] tabular-nums">
                    ৳ {formatNumber(pricing.optionalFeaturesCost)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#e8e1d8] flex items-center justify-between text-xs font-bold text-black">
                  <span>{t('studio.priceTotal')}</span>
                  <span className="font-mono text-sm text-[#855230] tabular-nums">
                    ৳ {formatNumber(pricing.total)}
                  </span>
                </div>
                <div className="pt-1 flex items-center justify-between font-mono text-[11px] text-[#444748]">
                  <span>{t('studio.deliveryNote')}</span>
                  <span className="text-[#855230] font-semibold">
                    {t('studio.bespoke')}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Room Fit Checker + Atelier Quality Row on Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Atelier Quality & Ergonomics */}
            <div className="bg-white rounded-xl p-4 shadow-xs border border-[#e8e1d8]/70">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#855230] text-[19px]">
                    architecture
                  </span>
                  <span className="text-sm font-semibold text-black">
                    {t('studio.qualityTitle')}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#855230] uppercase font-semibold">
                  ISO 9001
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-[#eee7de]"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                    />
                    <path
                      className="text-[#855230]"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeDasharray={`${overallScore}, 100`}
                      strokeLinecap="round"
                      strokeWidth="3.5"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="font-display text-lg font-bold text-black leading-none tabular-nums">
                      {formatNumber(overallScore)}
                    </span>
                    <span className="font-mono text-[9px] text-[#444748]">
                      / {formatNumber(100)}
                    </span>
                  </div>
                </div>

                <div className="flex-1 space-y-2">
                  <div>
                    <div className="flex justify-between font-mono text-[11px] text-[#444748] mb-0.5">
                      <span>{t('studio.spaceEfficiency')}</span>
                      <span className="font-semibold text-black tabular-nums">
                        {formatNumber(spaceEfficiency)}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#eee7de] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#855230] rounded-full"
                        style={{ width: `${spaceEfficiency}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-mono text-[11px] text-[#444748] mb-0.5">
                      <span>{t('studio.storageRatio')}</span>
                      <span className="font-semibold text-black tabular-nums">
                        {formatNumber(storageRatio)}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#eee7de] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#fbb88e] rounded-full"
                        style={{ width: `${storageRatio}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-mono text-[11px] text-[#444748] mb-0.5">
                      <span>{t('studio.materialDurability')}</span>
                      <span className="font-semibold text-black tabular-nums">
                        {formatNumber(durabilityScore)}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#eee7de] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#adcebd] rounded-full"
                        style={{ width: `${durabilityScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Room Fit Checker */}
            <div className="bg-[#f4ede3] rounded-xl p-4 shadow-xs flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#c8ead8] text-[#012116] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">
                      door_front
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-black truncate">
                      {t('studio.roomFitTitle')}
                    </h4>
                    <span className="font-mono text-[11px] text-[#444748] truncate block tabular-nums">
                      {pick(selectedRoom.name)} (
                      {formatNumber(selectedRoom.widthCm)} ×{' '}
                      {formatNumber(selectedRoom.depthCm)} {cmUnit})
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRoomModalOpen(true)}
                  className="font-mono text-xs text-[#855230] uppercase font-semibold hover:underline shrink-0 cursor-pointer"
                >
                  {t('studio.changeRoom')}
                </button>
              </div>

              <div className="mt-3 p-3 rounded-lg bg-white flex items-center gap-2.5">
                <span
                  className={`material-symbols-outlined text-[22px] shrink-0 ${
                    fitsComfortably ? 'text-[#2f4d40]' : 'text-[#855230]'
                  }`}
                >
                  {fitsComfortably ? 'check_circle' : 'warning'}
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-black tabular-nums">
                    {t('studio.fitsClearance', { cm: formatNumber(clearanceCm) })}
                  </p>
                  <p className="text-[11px] text-[#444748] truncate">
                    {fitsComfortably
                      ? t('studio.clearanceGenerous')
                      : t('studio.clearanceTight')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Parametric Controls (5 cols on desktop) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Budget Auto-Optimizer */}
          <div className="bg-[#eee7de] rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#febb90] text-[#794827] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">
                    savings
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-black">
                    {t('studio.optimizerTitle')}
                  </h3>
                  <p className="text-xs text-[#444748]">
                    {t('studio.optimizerSub')}
                  </p>
                </div>
              </div>

              <span
                className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold tabular-nums ${
                  budgetDiff > 0
                    ? 'bg-[#ffdad6] text-[#93000a]'
                    : 'bg-[#c8ead8] text-[#012116]'
                }`}
              >
                {budgetDiff > 0
                  ? t('studio.overBudget', { amount: formatNumber(budgetDiff) })
                  : t('studio.underBudget', {
                      amount: formatNumber(Math.abs(budgetDiff)),
                    })}
              </span>
            </div>

            <div className="mt-3 bg-white rounded-lg p-3">
              <div className="flex justify-between items-center font-mono text-xs mb-1.5">
                <span className="text-[#444748]">{t('studio.targetBudget')}</span>
                <span className="font-bold text-black tabular-nums">
                  ৳ {formatNumber(config.budgetTarget)}
                </span>
              </div>
              <input
                type="range"
                min={20000}
                max={95000}
                step={500}
                value={config.budgetTarget}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    budgetTarget: Number(e.target.value),
                  }))
                }
                aria-label={t('studio.targetBudgetAria')}
                className="w-full h-1.5 bg-[#eee7de] rounded-lg appearance-none cursor-pointer accent-[#855230]"
              />
              <div className="flex justify-between text-[10px] text-[#747878] font-mono mt-1 tabular-nums">
                <span>৳ {formatNumber(20000)}</span>
                <span>
                  {t('studio.targetShort', {
                    k: formatNumber(Math.round(config.budgetTarget / 1000)),
                  })}
                </span>
                <span>৳ {formatNumber(95000)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onChangeConfig((prev) => ({
                  ...prev,
                  isOptimized: !prev.isOptimized,
                }))
              }
              className={`w-full mt-3 py-2.5 px-3 rounded-lg font-mono text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer ${
                config.isOptimized
                  ? 'bg-[#012116] text-[#c8ead8]'
                  : 'bg-black text-white hover:bg-[#1c1b1b]'
              }`}
            >
              <span className="material-symbols-outlined text-[17px]">
                {config.isOptimized ? 'check' : 'auto_fix_high'}
              </span>
              <span>
                {config.isOptimized
                  ? t('studio.optActive', { amount: formatNumber(pricing.savings) })
                  : t('studio.optTrigger', {
                      amount: formatNumber(pricing.savings),
                    })}
              </span>
            </button>

            {config.isOptimized && (
              <div className="mt-2.5 p-2.5 rounded-lg bg-white text-xs space-y-1">
                <div className="flex items-center justify-between font-semibold text-black">
                  <span>{t('studio.appliedSwaps')}</span>
                  <span className="font-mono text-[#2f4d40] tabular-nums">
                    {t('studio.newTotal', { amount: formatNumber(pricing.total) })}
                  </span>
                </div>
                <div className="flex justify-between text-[#444748]">
                  <span>{t('studio.swapVeneer')}</span>
                  <span className="font-mono text-[#855230]">
                    {t('studio.swapFinishPct')}
                  </span>
                </div>
                <div className="flex justify-between text-[#444748]">
                  <span>{t('studio.swapHinges')}</span>
                  <span className="font-mono text-[#855230]">
                    {t('studio.swapHingesSave')}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 1. Millimeter Dimensions */}
          <div className="bg-white rounded-xl p-4 shadow-xs border border-[#e8e1d8]/70 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#855230] text-[18px]">
                  aspect_ratio
                </span>
                <h3 className="text-sm font-semibold text-black">
                  {t('studio.dimensionsTitle')}
                </h3>
              </div>
              <span className="font-mono text-[10px] text-[#747878] uppercase">
                {t('studio.customScaling')}
              </span>
            </div>

            {/* Width */}
            <div className="space-y-1">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-[#1e1b16]">{t('studio.widthSpan')}</span>
                <span className="font-bold text-[#855230] tabular-nums">
                  {formatNumber(config.width)} {cmUnit}
                </span>
              </div>
              <input
                type="range"
                min={bounds.wMin}
                max={bounds.wMax}
                step={5}
                value={config.width}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    width: Number(e.target.value),
                  }))
                }
                aria-label={t('studio.widthAria')}
                className="w-full h-1.5 bg-[#eee7de] rounded-lg appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[11px] text-[#747878] font-mono tabular-nums">
                <span>
                  {formatNumber(bounds.wMin)} {cmUnit} ({t('studio.compact')})
                </span>
                <span>
                  {formatNumber(bounds.wMax)} {cmUnit} ({t('studio.grand')})
                </span>
              </div>
            </div>

            {/* Height */}
            <div className="space-y-1">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-[#1e1b16]">{t('studio.height')}</span>
                <span className="font-bold text-[#855230] tabular-nums">
                  {formatNumber(config.height)} {cmUnit}
                </span>
              </div>
              <input
                type="range"
                min={bounds.hMin}
                max={bounds.hMax}
                step={2}
                value={config.height}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    height: Number(e.target.value),
                  }))
                }
                aria-label={t('studio.heightAria')}
                className="w-full h-1.5 bg-[#eee7de] rounded-lg appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[11px] text-[#747878] font-mono tabular-nums">
                <span>
                  {formatNumber(bounds.hMin)} {cmUnit} ({t('studio.low')})
                </span>
                <span>
                  {formatNumber(bounds.hMax)} {cmUnit} ({t('studio.tall')})
                </span>
              </div>
            </div>

            {/* Depth */}
            <div className="space-y-1">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-[#1e1b16]">{t('studio.depth')}</span>
                <span className="font-bold text-[#855230] tabular-nums">
                  {formatNumber(config.depth)} {cmUnit}
                </span>
              </div>
              <input
                type="range"
                min={bounds.dMin}
                max={bounds.dMax}
                step={5}
                value={config.depth}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    depth: Number(e.target.value),
                  }))
                }
                aria-label={t('studio.depthAria')}
                className="w-full h-1.5 bg-[#eee7de] rounded-lg appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[11px] text-[#747878] font-mono tabular-nums">
                <span>
                  {formatNumber(bounds.dMin)} {cmUnit} ({t('studio.standard')})
                </span>
                <span>
                  {formatNumber(bounds.dMax)} {cmUnit} ({t('studio.deep')})
                </span>
              </div>
            </div>
          </div>

          {/* 2. Surface Texture & Finish */}
          <div className="bg-white rounded-xl p-4 shadow-xs border border-[#e8e1d8]/70 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#855230] text-[18px]">
                  texture
                </span>
                <h3 className="text-sm font-semibold text-black">
                  {t('studio.surfaceTitle')}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#855230] font-medium">
                {pick(selectedMat.name)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {MATERIAL_OPTIONS.map((mat) => {
                const selected = config.materialId === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() =>
                      onChangeConfig((prev) => ({
                        ...prev,
                        materialId: mat.id as MaterialId,
                      }))
                    }
                    className={`flex flex-col items-center p-2.5 rounded-lg transition-colors text-center cursor-pointer ${
                      selected
                        ? 'bg-[#eee7de] ring-1 ring-black'
                        : 'bg-[#faf3e9] hover:bg-[#f4ede3]'
                    }`}
                  >
                    <div
                      className="w-8 h-8 rounded-full shadow-inner mb-1.5 flex items-center justify-center"
                      style={{ backgroundColor: mat.hex }}
                    >
                      {selected && (
                        <span className="material-symbols-outlined text-white text-[16px]">
                          check
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-black font-medium truncate w-full">
                      {pick(mat.shortName)}
                    </span>
                    <span className="font-mono text-[10px] text-[#855230] tabular-nums">
                      {mat.priceDelta === 0
                        ? t('common.default')
                        : `+৳${formatNumber(mat.priceDelta)}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Category-Specific Structural Specifications & Features */}
          <div className="bg-white rounded-xl p-4 shadow-xs border border-[#e8e1d8]/70 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#855230] text-[18px]">
                  shelves
                </span>
                <h3 className="text-sm font-semibold text-black">
                  {t('studio.categoryOptionsTitle')}
                </h3>
              </div>
              <span className="font-mono text-[10px] text-[#747878] uppercase">
                {pick(bounds.label)}
              </span>
            </div>

            {/* Category-aware number controls */}
            {(cat === 'wardrobe' || cat === 'cabinet' || cat === 'sideboard') && (
              <div className="grid grid-cols-3 gap-2">
                <div className="p-2.5 rounded-lg bg-[#faf3e9] space-y-1.5">
                  <span className="font-mono text-[10px] uppercase text-[#444748] block">
                    {t('studio.doorsCount')}
                  </span>
                  <div className="flex items-center gap-1">
                    {[2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() =>
                          onChangeConfig((prev) => ({
                            ...prev,
                            modules: { ...prev.modules, doorsCount: num },
                          }))
                        }
                        className={`flex-1 py-1 rounded text-xs font-mono font-bold cursor-pointer ${
                          config.modules.doorsCount === num
                            ? 'bg-black text-white'
                            : 'bg-white text-[#1e1b16]'
                        }`}
                      >
                        {formatNumber(num)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#faf3e9] space-y-1.5">
                  <span className="font-mono text-[10px] uppercase text-[#444748] block">
                    {t('studio.drawersCount')}
                  </span>
                  <div className="flex items-center gap-1">
                    {[0, 2, 4, 6].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() =>
                          onChangeConfig((prev) => ({
                            ...prev,
                            modules: {
                              ...prev.modules,
                              drawers: num > 0,
                              drawersCount: num,
                            },
                          }))
                        }
                        className={`flex-1 py-1 rounded text-xs font-mono font-bold cursor-pointer ${
                          (config.modules.drawers ? config.modules.drawersCount : 0) === num
                            ? 'bg-black text-white'
                            : 'bg-white text-[#1e1b16]'
                        }`}
                      >
                        {formatNumber(num)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#faf3e9] space-y-1.5">
                  <span className="font-mono text-[10px] uppercase text-[#444748] block">
                    {t('studio.shelvesCount')}
                  </span>
                  <div className="flex items-center gap-1">
                    {[2, 4, 6].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() =>
                          onChangeConfig((prev) => ({
                            ...prev,
                            modules: { ...prev.modules, shelvesCount: num },
                          }))
                        }
                        className={`flex-1 py-1 rounded text-xs font-mono font-bold cursor-pointer ${
                          config.modules.shelvesCount === num
                            ? 'bg-black text-white'
                            : 'bg-white text-[#1e1b16]'
                        }`}
                      >
                        {formatNumber(num)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {cat === 'bookshelf' && (
              <div className="p-3 rounded-lg bg-[#faf3e9] space-y-1.5">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-[#444748]">{t('studio.shelvesCount')}</span>
                  <span className="font-bold text-black tabular-nums">
                    {formatNumber(config.modules.shelvesCount)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {[3, 4, 5, 6, 7].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() =>
                        onChangeConfig((prev) => ({
                          ...prev,
                          modules: { ...prev.modules, shelvesCount: num },
                        }))
                      }
                      className={`flex-1 py-1.5 rounded text-xs font-mono font-bold cursor-pointer ${
                        config.modules.shelvesCount === num
                          ? 'bg-black text-white'
                          : 'bg-white text-[#1e1b16]'
                      }`}
                    >
                      {formatNumber(num)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {cat === 'desk' && (
              <div className="p-3 rounded-lg bg-[#faf3e9] space-y-1.5">
                <span className="font-mono text-[10px] uppercase text-[#444748] block">
                  {t('studio.drawersCount')}
                </span>
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() =>
                        onChangeConfig((prev) => ({
                          ...prev,
                          modules: {
                            ...prev.modules,
                            drawers: num > 0,
                            drawersCount: num,
                          },
                        }))
                      }
                      className={`flex-1 py-1.5 rounded text-xs font-mono font-bold cursor-pointer ${
                        (config.modules.drawers ? config.modules.drawersCount : 0) === num
                          ? 'bg-black text-white'
                          : 'bg-white text-[#1e1b16]'
                      }`}
                    >
                      {formatNumber(num)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {cat === 'bed' && (
              <div className="p-3 rounded-lg bg-[#faf3e9] space-y-2">
                <span className="font-mono text-[10px] uppercase text-[#444748] block">
                  {t('studio.headboardStyle')}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'slatted', key: 'studio.headboardSlatted' },
                      { id: 'upholstered', key: 'studio.headboardUpholstered' },
                      { id: 'fluted', key: 'studio.headboardFluted' },
                    ] as const
                  ).map((hb) => (
                    <button
                      key={hb.id}
                      type="button"
                      onClick={() =>
                        onChangeConfig((prev) => ({
                          ...prev,
                          modules: { ...prev.modules, headboardStyle: hb.id },
                        }))
                      }
                      className={`py-2 px-2 rounded-lg text-[11px] font-semibold cursor-pointer ${
                        config.modules.headboardStyle === hb.id
                          ? 'bg-black text-white'
                          : 'bg-white text-[#1e1b16]'
                      }`}
                    >
                      {t(hb.key)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {cat === 'sofa' && (
              <div className="space-y-2.5">
                <div className="p-3 rounded-lg bg-[#faf3e9] space-y-1.5">
                  <span className="font-mono text-[10px] uppercase text-[#444748] block">
                    {t('studio.seatingCount')}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[2, 3, 4].map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() =>
                          onChangeConfig((prev) => ({
                            ...prev,
                            width: cnt === 2 ? 175 : cnt === 3 ? 215 : 265,
                            modules: { ...prev.modules, seatingCount: cnt },
                          }))
                        }
                        className={`py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                          config.modules.seatingCount === cnt
                            ? 'bg-black text-white'
                            : 'bg-white text-[#1e1b16]'
                        }`}
                      >
                        {formatNumber(cnt)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#faf3e9] space-y-1.5">
                  <span className="font-mono text-[10px] uppercase text-[#444748] block">
                    {t('studio.upholsteryType')}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'boucle', key: 'studio.upholsteryBoucle' },
                        { id: 'linen', key: 'studio.upholsteryLinen' },
                        { id: 'velvet', key: 'studio.upholsteryVelvet' },
                      ] as const
                    ).map((uph) => (
                      <button
                        key={uph.id}
                        type="button"
                        onClick={() =>
                          onChangeConfig((prev) => ({
                            ...prev,
                            modules: { ...prev.modules, upholstery: uph.id },
                          }))
                        }
                        className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                          config.modules.upholstery === uph.id
                            ? 'bg-black text-white'
                            : 'bg-white text-[#1e1b16]'
                        }`}
                      >
                        {t(uph.key)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {cat === 'table' && (
              <div className="p-3 rounded-lg bg-[#faf3e9] space-y-1.5">
                <span className="font-mono text-[10px] uppercase text-[#444748] block">
                  {t('studio.seatingCount')}
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[4, 6, 8, 10].map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() =>
                        onChangeConfig((prev) => ({
                          ...prev,
                          width: cnt === 4 ? 140 : cnt === 6 ? 180 : cnt === 8 ? 220 : 255,
                          modules: { ...prev.modules, seatingCount: cnt },
                        }))
                      }
                      className={`py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                        config.modules.seatingCount === cnt
                          ? 'bg-black text-white'
                          : 'bg-white text-[#1e1b16]'
                      }`}
                    >
                      {formatNumber(cnt)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Category-Specific Checkboxes */}
            <div className="space-y-2">
              {cat === 'wardrobe' && (
                <>
                  {(
                    [
                      { key: 'hangingRod', title: t('studio.modRodTitle'), desc: t('studio.modRodDesc'), priceLabel: `+৳ ${formatNumber(1200)}` },
                      { key: 'led', title: t('studio.modLedTitle'), desc: t('studio.modLedDesc'), priceLabel: `+৳ ${formatNumber(1800)}` },
                      { key: 'mirror', title: t('studio.modMirrorTitle'), desc: t('studio.modMirrorDesc'), priceLabel: `+৳ ${formatNumber(2400)}` },
                      { key: 'premiumHandles', title: t('studio.modHandlesTitle'), desc: t('studio.modHandlesDesc'), priceLabel: `+৳ ${formatNumber(1600)}` },
                    ] as const
                  ).map((mod) => (
                    <label
                      key={mod.key}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#faf3e9] hover:bg-[#f4ede3] cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={Boolean(config.modules[mod.key])}
                          onChange={(e) =>
                            onChangeConfig((prev) => ({
                              ...prev,
                              modules: { ...prev.modules, [mod.key]: e.target.checked },
                              doorsOpen: true,
                            }))
                          }
                          className="w-4 h-4 rounded accent-black shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-black truncate">{mod.title}</p>
                          <p className="text-[11px] text-[#444748] truncate">{mod.desc}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#855230] shrink-0 tabular-nums">
                        {mod.priceLabel}
                      </span>
                    </label>
                  ))}
                </>
              )}

              {cat === 'bed' && (
                <>
                  {(
                    [
                      { key: 'hydraulicStorage', title: t('studio.modHydraulicTitle'), desc: t('studio.modHydraulicDesc'), priceLabel: `+৳ ${formatNumber(6800)}` },
                      { key: 'led', title: t('studio.modLedTitle'), desc: t('studio.modLedDesc'), priceLabel: `+৳ ${formatNumber(1900)}` },
                    ] as const
                  ).map((mod) => (
                    <label
                      key={mod.key}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#faf3e9] hover:bg-[#f4ede3] cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={Boolean(config.modules[mod.key])}
                          onChange={(e) =>
                            onChangeConfig((prev) => ({
                              ...prev,
                              modules: { ...prev.modules, [mod.key]: e.target.checked },
                            }))
                          }
                          className="w-4 h-4 rounded accent-black shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-black truncate">{mod.title}</p>
                          <p className="text-[11px] text-[#444748] truncate">{mod.desc}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#855230] shrink-0 tabular-nums">
                        {mod.priceLabel}
                      </span>
                    </label>
                  ))}
                </>
              )}

              {cat === 'sofa' && (
                <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#faf3e9] hover:bg-[#f4ede3] cursor-pointer">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={config.modules.chaiseModule}
                      onChange={(e) =>
                        onChangeConfig((prev) => ({
                          ...prev,
                          modules: { ...prev.modules, chaiseModule: e.target.checked },
                        }))
                      }
                      className="w-4 h-4 rounded accent-black shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-black truncate">
                        {t('studio.modChaiseTitle')}
                      </p>
                      <p className="text-[11px] text-[#444748] truncate">
                        {t('studio.modChaiseDesc')}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#855230] shrink-0 tabular-nums">
                    +৳ {formatNumber(11500)}
                  </span>
                </label>
              )}

              {cat === 'table' && (
                <>
                  {(
                    [
                      { key: 'extendableRail', title: t('studio.modExtendableTitle'), desc: t('studio.modExtendableDesc'), priceLabel: `+৳ ${formatNumber(4600)}` },
                      { key: 'premiumHandles', title: t('studio.modHandlesTitle'), desc: t('studio.modHandlesDesc'), priceLabel: `+৳ ${formatNumber(1400)}` },
                    ] as const
                  ).map((mod) => (
                    <label
                      key={mod.key}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#faf3e9] hover:bg-[#f4ede3] cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={Boolean(config.modules[mod.key])}
                          onChange={(e) =>
                            onChangeConfig((prev) => ({
                              ...prev,
                              modules: { ...prev.modules, [mod.key]: e.target.checked },
                            }))
                          }
                          className="w-4 h-4 rounded accent-black shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-black truncate">{mod.title}</p>
                          <p className="text-[11px] text-[#444748] truncate">{mod.desc}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#855230] shrink-0 tabular-nums">
                        {mod.priceLabel}
                      </span>
                    </label>
                  ))}
                </>
              )}

              {cat === 'desk' && (
                <>
                  {(
                    [
                      { key: 'cableManagement', title: t('studio.modCableTitle'), desc: t('studio.modCableDesc'), priceLabel: `+৳ ${formatNumber(2200)}` },
                      { key: 'led', title: t('studio.modLedTitle'), desc: t('studio.modLedDesc'), priceLabel: `+৳ ${formatNumber(1600)}` },
                      { key: 'premiumHandles', title: t('studio.modHandlesTitle'), desc: t('studio.modHandlesDesc'), priceLabel: `+৳ ${formatNumber(1200)}` },
                    ] as const
                  ).map((mod) => (
                    <label
                      key={mod.key}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#faf3e9] hover:bg-[#f4ede3] cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={Boolean(config.modules[mod.key])}
                          onChange={(e) =>
                            onChangeConfig((prev) => ({
                              ...prev,
                              modules: { ...prev.modules, [mod.key]: e.target.checked },
                            }))
                          }
                          className="w-4 h-4 rounded accent-black shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-black truncate">{mod.title}</p>
                          <p className="text-[11px] text-[#444748] truncate">{mod.desc}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#855230] shrink-0 tabular-nums">
                        {mod.priceLabel}
                      </span>
                    </label>
                  ))}
                </>
              )}

              {(cat === 'sideboard' || cat === 'cabinet' || cat === 'bookshelf') && (
                <>
                  {(
                    [
                      ...(cat === 'bookshelf'
                        ? [{ key: 'drawers' as const, title: t('studio.modDrawersTitle'), desc: t('studio.modDrawersDesc'), priceLabel: `+৳ ${formatNumber(2600)}` }]
                        : [{ key: 'premiumHandles' as const, title: t('studio.modHandlesTitle'), desc: t('studio.modHandlesDesc'), priceLabel: `+৳ ${formatNumber(1500)}` }]),
                      { key: 'led' as const, title: t('studio.modLedTitle'), desc: t('studio.modLedDesc'), priceLabel: `+৳ ${formatNumber(1700)}` },
                    ]
                  ).map((mod) => (
                    <label
                      key={mod.key}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#faf3e9] hover:bg-[#f4ede3] cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={Boolean(config.modules[mod.key])}
                          onChange={(e) =>
                            onChangeConfig((prev) => ({
                              ...prev,
                              modules: { ...prev.modules, [mod.key]: e.target.checked },
                            }))
                          }
                          className="w-4 h-4 rounded accent-black shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-black truncate">{mod.title}</p>
                          <p className="text-[11px] text-[#444748] truncate">{mod.desc}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#855230] shrink-0 tabular-nums">
                        {mod.priceLabel}
                      </span>
                    </label>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Matched Local Ateliers */}
          <div className="bg-[#faf3e9] rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between mb-2.5 font-mono text-[11px]">
              <span className="text-[#855230] uppercase font-semibold">
                {t('studio.ateliersTitle')}
              </span>
              <span className="text-[#444748]">{t('studio.ateliersLoc')}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 overflow-hidden shrink-0">
                {CRAFTSMEN_AVATARS.map((url, idx) => (
                  <SafeImage
                    key={idx}
                    src={url}
                    alt={t('studio.craftsmanAlt', { num: idx + 1 })}
                    className="inline-block h-10 w-10 rounded-full object-cover ring-2 ring-[#faf3e9]"
                  />
                ))}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-black truncate">
                  {t('studio.guildsReady')}
                </p>
                <p className="text-xs text-[#444748] truncate">
                  {t('studio.guildsStats')}
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Action Bar */}
          <div className="hidden lg:flex flex-col gap-2.5 pt-1">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleSave}
                className="flex-1 min-h-[46px] py-3 px-4 rounded-lg bg-[#eee7de] hover:bg-[#e8e1d8] text-black font-mono text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-[#855230]">
                  {savedNotice ? 'check' : 'bookmark_border'}
                </span>
                <span>
                  {savedNotice
                    ? t('studio.savedToOrders')
                    : t('studio.saveCode', { code: config.designCode })}
                </span>
              </button>
              <button
                type="button"
                onClick={onRequestQuotes}
                className="flex-[1.3] min-h-[46px] py-3 px-4 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-[#febb90]">
                  send
                </span>
                <span>{t('studio.requestQuotes')}</span>
              </button>
            </div>

            {!isMakerAccount && (
              <button
                type="button"
                onClick={() => onAddCustomToCart(pricing.total)}
                className="w-full min-h-[46px] py-3 px-4 rounded-lg bg-[#855230] hover:bg-[#693b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  shopping_bag
                </span>
                <span>
                  {t('studio.addToCart')} · ৳{formatNumber(pricing.total)}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Action Bar */}
      <aside className="lg:hidden fixed bottom-16 left-0 right-0 z-40 bg-[#fff8f1]/95 border-t border-[#e8e1d8] shadow-lg px-3 py-2.5">
        <div className="max-w-lg mx-auto flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="min-h-[44px] py-2 px-3 rounded-lg bg-[#eee7de] text-black font-mono text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[17px] text-[#855230]">
              {savedNotice ? 'check' : 'bookmark_border'}
            </span>
            <span>{savedNotice ? t('studio.savedShort') : config.designCode}</span>
          </button>
          {!isMakerAccount && (
            <button
              type="button"
              onClick={() => onAddCustomToCart(pricing.total)}
              className="flex-1 min-h-[44px] py-2 px-3 rounded-lg bg-[#855230] text-white font-mono text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer truncate"
            >
              <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
              <span className="truncate">{t('home.addToCart')}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onRequestQuotes}
            className="flex-1 min-h-[44px] py-2 px-3 rounded-lg bg-black text-white font-mono text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer truncate"
          >
            <span className="material-symbols-outlined text-[16px] text-[#febb90]">
              send
            </span>
            <span className="truncate">{t('studio.requestQuotes')}</span>
          </button>
        </div>
      </aside>

      {/* Change Room Modal */}
      {roomModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          onClick={() => setRoomModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t('studio.selectRoomTitle')}
        >
          <div
            className="w-full max-w-md bg-[#fff8f1] rounded-2xl p-5 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-black">
                {t('studio.selectRoomTitle')}
              </h3>
              <button
                type="button"
                onClick={() => setRoomModalOpen(false)}
                aria-label={t('common.close')}
                className="w-8 h-8 rounded-full bg-[#eee7de] flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>
            <div className="space-y-2">
              {ROOM_PRESETS.map((room) => {
                const isSelected = room.id === config.roomId;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => {
                      onChangeConfig((prev) => ({ ...prev, roomId: room.id }));
                      setRoomModalOpen(false);
                    }}
                    className={`w-full p-3 rounded-xl flex items-center justify-between text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-black text-white'
                        : 'bg-[#faf3e9] text-[#1e1b16] hover:bg-[#eee7de]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{pick(room.name)}</p>
                      <p
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#c4c7c7]' : 'text-[#444748]'
                        }`}
                      >
                        {formatNumber(room.widthCm)} ×{' '}
                        {formatNumber(room.depthCm)} {cmUnit} ·{' '}
                        {t('studio.doorSwing', {
                          cm: formatNumber(room.doorSwingCm),
                        })}
                      </p>
                    </div>
                    {isSelected && (
                      <span className="material-symbols-outlined text-[#febb90]">
                        check_circle
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
