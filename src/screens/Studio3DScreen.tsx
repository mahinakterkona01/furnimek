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
} from '../data/furnimekData';
import { FurnitureCategory, MaterialId, StudioConfig } from '../types';

interface Studio3DScreenProps {
  config: StudioConfig;
  onChangeConfig: (updater: (prev: StudioConfig) => StudioConfig) => void;
  onSaveBlueprint: (estimatedPrice: number) => void;
  onRequestQuotes: () => void;
}

const CATEGORY_PRESETS: {
  id: FurnitureCategory;
  label: string;
  title: string;
  wMin: number;
  wMax: number;
  hMin: number;
  hMax: number;
  dMin: number;
  dMax: number;
  defW: number;
  defH: number;
  defD: number;
}[] = [
  {
    id: 'wardrobe',
    label: 'Wardrobe',
    title: 'Nordic Sliding Wardrobe',
    wMin: 120,
    wMax: 240,
    hMin: 180,
    hMax: 240,
    dMin: 50,
    dMax: 70,
    defW: 180,
    defH: 210,
    defD: 60,
  },
  {
    id: 'sofa',
    label: 'Sofa',
    title: 'Kobenhavn 3-Seater Sofa',
    wMin: 170,
    wMax: 280,
    hMin: 72,
    hMax: 92,
    dMin: 80,
    dMax: 105,
    defW: 210,
    defH: 78,
    defD: 88,
  },
  {
    id: 'bed',
    label: 'Bed',
    title: 'Kyoto Minimalist Low Bed',
    wMin: 140,
    wMax: 210,
    hMin: 75,
    hMax: 115,
    dMin: 190,
    dMax: 220,
    defW: 180,
    defH: 90,
    defD: 205,
  },
  {
    id: 'table',
    label: 'Dining Table',
    title: 'Aethel Walnut Dining Table',
    wMin: 140,
    wMax: 260,
    hMin: 72,
    hMax: 80,
    dMin: 80,
    dMax: 115,
    defW: 180,
    defH: 76,
    defD: 95,
  },
  {
    id: 'desk',
    label: 'Desk',
    title: 'ErgoCraft Oak Office Desk',
    wMin: 110,
    wMax: 190,
    hMin: 70,
    hMax: 82,
    dMin: 60,
    dMax: 85,
    defW: 150,
    defH: 75,
    defD: 70,
  },
  {
    id: 'sideboard',
    label: 'Sideboard',
    title: 'ArchiForm Fluted Sideboard',
    wMin: 140,
    wMax: 230,
    hMin: 48,
    hMax: 85,
    dMin: 38,
    dMax: 55,
    defW: 185,
    defH: 68,
    defD: 45,
  },
];

export const Studio3DScreen: React.FC<Studio3DScreenProps> = ({
  config,
  onChangeConfig,
  onSaveBlueprint,
  onRequestQuotes,
}) => {
  const [arRoomMode, setArRoomMode] = useState(false);
  const [showGuides, setShowGuides] = useState(true);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('iso');
  const [turntableActive, setTurntableActive] = useState(false);
  const [zoomTrigger, setZoomTrigger] = useState<{
    delta: number;
    seq: number;
  } | null>(null);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const bounds =
    CATEGORY_PRESETS.find((c) => c.id === config.furnitureType) ||
    CATEGORY_PRESETS[0];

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
  const storageRatio = config.modules.drawers && config.modules.hangingRod ? 94 : 84;
  const durabilityScore =
    config.materialId === 'teak' || config.materialId === 'walnut' ? 98 : 93;
  const overallScore = Math.round(
    (spaceEfficiency + storageRatio + durabilityScore) / 3
  );

  const handleCategorySwitch = (catId: FurnitureCategory) => {
    const preset = CATEGORY_PRESETS.find((p) => p.id === catId);
    if (!preset) return;
    onChangeConfig((prev) => ({
      ...prev,
      furnitureType: catId,
      title: preset.title,
      width: preset.defW,
      height: preset.defH,
      depth: preset.defD,
      doorsOpen: false,
    }));
  };

  const handleSave = () => {
    onSaveBlueprint(pricing.total);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-4 pb-24 lg:pb-12">
      {/* Top Meta HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold text-[#1e1b16] bg-[#f4ede3] px-2.5 py-1 rounded-md">
            {config.designCode} · Parametric CAD
          </span>
          {/* Furniture Model Switcher */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {CATEGORY_PRESETS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySwitch(cat.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  config.furnitureType === cat.id
                    ? 'bg-black text-white'
                    : 'bg-[#eee7de] text-[#444748] hover:text-black'
                }`}
              >
                {cat.label}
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
          <span>{arRoomMode ? 'Studio Void' : 'AR Room View'}</span>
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

            {/* Bottom Controls Overlay (solid-alpha, zero backdrop-blur over WebGL) */}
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
                      {preset}
                    </button>
                  )
                )}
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
                  {config.doorsOpen ? 'Close' : 'Inspect'}
                </button>
              </div>

              {/* Utility Icons */}
              <div className="flex items-center gap-1 bg-[#fff8f1]/95 rounded-full px-1.5 py-1 shadow-sm border border-[#e8e1d8]">
                <button
                  type="button"
                  onClick={() => setShowGuides((g) => !g)}
                  title="Toggle Dimensions"
                  aria-label="Toggle Dimensions"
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
                  title="Zoom In"
                  aria-label="Zoom In"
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
                  title="Zoom Out"
                  aria-label="Zoom Out"
                  className="w-7 h-7 flex items-center justify-center rounded-full text-[#444748] hover:bg-[#eee7de] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[17px]">
                    remove
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setTurntableActive((t) => !t)}
                  title="360 Turntable"
                  aria-label="Toggle 360 Turntable"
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

          {/* Live Dynamic Price Card & Interactive Breakdown */}
          <div className="bg-white rounded-xl p-4 sm:p-5 shadow-xs border border-[#e8e1d8]/70">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-[#855230] uppercase font-semibold tracking-wider">
                    Live Parametric Quote
                  </span>
                  <span className="text-[10px] font-mono text-[#012116] bg-[#c8ead8] px-1.5 py-0.5 rounded font-semibold">
                    Verified Rates
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="font-display text-3xl text-black tracking-tight font-bold tabular-nums">
                    ৳ {pricing.total.toLocaleString()}
                  </span>
                  <span className="font-mono text-xs text-[#444748]">BDT</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBreakdownOpen((b) => !b)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-[#f4ede3] text-[#1e1b16] font-mono text-xs font-medium hover:bg-[#eee7de] transition-colors cursor-pointer"
              >
                <span>Breakdown</span>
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
                  <span>Structural Timber Core (Grade A)</span>
                  <span className="font-mono font-semibold text-[#1e1b16] tabular-nums">
                    ৳ {pricing.coreCost.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#444748]">
                  <span>
                    {selectedMat.name} Facing{' '}
                    {config.isOptimized ? '(Warm Matte Swap)' : ''}
                  </span>
                  <span className="font-mono font-semibold text-[#1e1b16] tabular-nums">
                    ৳ {pricing.finishCost.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#444748]">
                  <span>Soft-Close Hardware & Internal Add-ons</span>
                  <span className="font-mono font-semibold text-[#1e1b16] tabular-nums">
                    ৳ {pricing.hardwareCost.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#444748]">
                  <span>Artisan Craftsmanship & 10-Point QC</span>
                  <span className="font-mono font-semibold text-[#1e1b16] tabular-nums">
                    ৳ {pricing.craftCost.toLocaleString()}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#e8e1d8] flex items-center justify-between font-mono text-[11px] text-[#444748]">
                  <span>
                    * Includes Dhaka metropolitan doorstep white-glove assembly
                  </span>
                  <span className="text-[#855230] font-semibold">Bespoke</span>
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
                    Atelier Quality & Ergonomics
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
                      {overallScore}
                    </span>
                    <span className="font-mono text-[9px] text-[#444748]">
                      / 100
                    </span>
                  </div>
                </div>

                <div className="flex-1 space-y-2">
                  <div>
                    <div className="flex justify-between font-mono text-[11px] text-[#444748] mb-0.5">
                      <span>Space Efficiency</span>
                      <span className="font-semibold text-black tabular-nums">
                        {spaceEfficiency}%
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
                      <span>Storage Ratio</span>
                      <span className="font-semibold text-black tabular-nums">
                        {storageRatio}%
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
                      <span>Material Durability</span>
                      <span className="font-semibold text-black tabular-nums">
                        {durabilityScore}%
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
                      Room Fit Checker
                    </h4>
                    <span className="font-mono text-[11px] text-[#444748] truncate block tabular-nums">
                      {selectedRoom.name} ({selectedRoom.widthCm} ×{' '}
                      {selectedRoom.depthCm} cm)
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRoomModalOpen(true)}
                  className="font-mono text-xs text-[#855230] uppercase font-semibold hover:underline shrink-0 cursor-pointer"
                >
                  Change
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
                    Fits with {clearanceCm}cm clearance
                  </p>
                  <p className="text-[11px] text-[#444748] truncate">
                    {fitsComfortably
                      ? 'Generous pathway for swing doors & access.'
                      : 'Tight walkway — consider reducing depth by 5–10 cm.'}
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
                    Budget Auto-Optimizer
                  </h3>
                  <p className="text-xs text-[#444748]">
                    Smart material alternatives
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
                  ? `+৳${budgetDiff.toLocaleString()} Over`
                  : `৳${Math.abs(budgetDiff).toLocaleString()} Under`}
              </span>
            </div>

            <div className="mt-3 bg-white rounded-lg p-3">
              <div className="flex justify-between items-center font-mono text-xs mb-1.5">
                <span className="text-[#444748]">Target Budget:</span>
                <span className="font-bold text-black tabular-nums">
                  ৳ {config.budgetTarget.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={24000}
                max={70000}
                step={500}
                value={config.budgetTarget}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    budgetTarget: Number(e.target.value),
                  }))
                }
                aria-label="Target Budget"
                className="w-full h-1.5 bg-[#eee7de] rounded-lg appearance-none cursor-pointer accent-[#855230]"
              />
              <div className="flex justify-between text-[10px] text-[#747878] font-mono mt-1 tabular-nums">
                <span>৳ 24,000</span>
                <span>Target: ৳{Math.round(config.budgetTarget / 1000)}k</span>
                <span>৳ 70,000</span>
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
                  ? `Optimization Active (Saved ৳${pricing.savings.toLocaleString()})`
                  : `Optimize My Design (Save ৳${pricing.savings.toLocaleString()})`}
              </span>
            </button>

            {config.isOptimized && (
              <div className="mt-2.5 p-2.5 rounded-lg bg-white text-xs space-y-1">
                <div className="flex items-center justify-between font-semibold text-black">
                  <span>Applied Smart Swaps</span>
                  <span className="font-mono text-[#2f4d40] tabular-nums">
                    ৳ {pricing.total.toLocaleString()} New Total
                  </span>
                </div>
                <div className="flex justify-between text-[#444748]">
                  <span>· Warm Matte Engineered Veneer</span>
                  <span className="font-mono text-[#855230]">-38% finish</span>
                </div>
                <div className="flex justify-between text-[#444748]">
                  <span>· Precision Soft-Close Standard Hinges</span>
                  <span className="font-mono text-[#855230]">-৳ 1,400</span>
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
                  Millimeter Dimensions
                </h3>
              </div>
              <span className="font-mono text-[10px] text-[#747878] uppercase">
                Custom Scaling
              </span>
            </div>

            {/* Width */}
            <div className="space-y-1">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-[#1e1b16]">Width (Span)</span>
                <span className="font-bold text-[#855230] tabular-nums">
                  {config.width} cm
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
                aria-label="Width in cm"
                className="w-full h-1.5 bg-[#eee7de] rounded-lg appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[11px] text-[#747878] font-mono tabular-nums">
                <span>{bounds.wMin} cm (Compact)</span>
                <span>{bounds.wMax} cm (Grand)</span>
              </div>
            </div>

            {/* Height */}
            <div className="space-y-1">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-[#1e1b16]">Height</span>
                <span className="font-bold text-[#855230] tabular-nums">
                  {config.height} cm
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
                aria-label="Height in cm"
                className="w-full h-1.5 bg-[#eee7de] rounded-lg appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[11px] text-[#747878] font-mono tabular-nums">
                <span>{bounds.hMin} cm (Low)</span>
                <span>{bounds.hMax} cm (Tall)</span>
              </div>
            </div>

            {/* Depth */}
            <div className="space-y-1">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-[#1e1b16]">Depth</span>
                <span className="font-bold text-[#855230] tabular-nums">
                  {config.depth} cm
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
                aria-label="Depth in cm"
                className="w-full h-1.5 bg-[#eee7de] rounded-lg appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[11px] text-[#747878] font-mono tabular-nums">
                <span>{bounds.dMin} cm (Standard)</span>
                <span>{bounds.dMax} cm (Deep)</span>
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
                  Surface Texture & Finish
                </h3>
              </div>
              <span className="font-mono text-xs text-[#855230] font-medium">
                {selectedMat.name}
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
                      {mat.shortName}
                    </span>
                    <span className="font-mono text-[10px] text-[#855230] tabular-nums">
                      {mat.priceDelta === 0
                        ? 'Default'
                        : `+৳${mat.priceDelta.toLocaleString()}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Internal Modules */}
          <div className="bg-white rounded-xl p-4 shadow-xs border border-[#e8e1d8]/70 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#855230] text-[18px]">
                  shelves
                </span>
                <h3 className="text-sm font-semibold text-black">
                  Internal Modules
                </h3>
              </div>
              <span className="font-mono text-[10px] text-[#747878] uppercase">
                Mix & Match
              </span>
            </div>

            <div className="space-y-2">
              {[
                {
                  key: 'hangingRod' as const,
                  title: 'Double Hanging Rod System',
                  desc: 'Dual powder-coated steel racks for long garments',
                  priceLabel: 'Included',
                },
                {
                  key: 'drawers' as const,
                  title: '4-Drawer Tier with Velvet Lining',
                  desc: 'Concealed under-mount soft-closing runners',
                  priceLabel: '+৳ 3,200',
                },
                {
                  key: 'led' as const,
                  title: 'Smart PIR LED Recessed Sensor',
                  desc: 'Warm 2700K lighting with automatic door trigger',
                  priceLabel: '+৳ 1,800',
                },
                {
                  key: 'mirror' as const,
                  title: 'Full-Length Internal Bronze Mirror',
                  desc: 'Integrated into inner cabinet wing panel',
                  priceLabel: '+৳ 2,100',
                },
              ].map((mod) => (
                <label
                  key={mod.key}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#faf3e9] hover:bg-[#f4ede3] cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={config.modules[mod.key]}
                      onChange={(e) =>
                        onChangeConfig((prev) => ({
                          ...prev,
                          modules: {
                            ...prev.modules,
                            [mod.key]: e.target.checked,
                          },
                          doorsOpen: true,
                        }))
                      }
                      className="w-4 h-4 rounded accent-black shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-black truncate">
                        {mod.title}
                      </p>
                      <p className="text-[11px] text-[#444748] truncate">
                        {mod.desc}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#855230] shrink-0 tabular-nums">
                    {mod.priceLabel}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Matched Local Ateliers */}
          <div className="bg-[#faf3e9] rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between mb-2.5 font-mono text-[11px]">
              <span className="text-[#855230] uppercase font-semibold">
                Matched Local Ateliers
              </span>
              <span className="text-[#444748]">Tejgaon & Mirpur Guilds</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 overflow-hidden shrink-0">
                {CRAFTSMEN_AVATARS.map((url, idx) => (
                  <SafeImage
                    key={idx}
                    src={url}
                    alt={`Master craftsman ${idx + 1}`}
                    className="inline-block h-10 w-10 rounded-full object-cover ring-2 ring-[#faf3e9]"
                  />
                ))}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-black truncate">
                  3 Guild Craftsmen Ready
                </p>
                <p className="text-xs text-[#444748] truncate">
                  Avg response: 18 mins · 4.9★ rating
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Action Bar */}
          <div className="hidden lg:flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 min-h-[46px] py-3 px-4 rounded-lg bg-[#eee7de] hover:bg-[#e8e1d8] text-black font-mono text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-[#855230]">
                {savedNotice ? 'check' : 'bookmark_border'}
              </span>
              <span>
                {savedNotice ? 'Saved to Orders' : `Save ${config.designCode}`}
              </span>
            </button>
            <button
              type="button"
              onClick={onRequestQuotes}
              className="flex-[1.4] min-h-[46px] py-3 px-4 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-[#febb90]">
                send
              </span>
              <span>Request 3 Quotes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Action Bar */}
      <aside className="lg:hidden fixed bottom-16 left-0 right-0 z-40 bg-[#fff8f1]/95 border-t border-[#e8e1d8] shadow-lg px-4 py-2.5">
        <div className="max-w-lg mx-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 min-h-[44px] py-2.5 px-3 rounded-lg bg-[#eee7de] text-black font-mono text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px] text-[#855230]">
              {savedNotice ? 'check' : 'bookmark_border'}
            </span>
            <span className="truncate">
              {savedNotice ? 'Saved!' : `Save ${config.designCode}`}
            </span>
          </button>
          <button
            type="button"
            onClick={onRequestQuotes}
            className="flex-[1.4] min-h-[44px] py-2.5 px-3 rounded-lg bg-black text-white font-mono text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px] text-[#febb90]">
              send
            </span>
            <span className="truncate">Request 3 Quotes</span>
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
          aria-label="Select Room Dimensions"
        >
          <div
            className="w-full max-w-md bg-[#fff8f1] rounded-2xl p-5 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-black">
                Select Room Clearance Profile
              </h3>
              <button
                type="button"
                onClick={() => setRoomModalOpen(false)}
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
                      <p className="text-sm font-semibold">{room.name}</p>
                      <p
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#c4c7c7]' : 'text-[#444748]'
                        }`}
                      >
                        {room.widthCm} × {room.depthCm} cm · Door swing{' '}
                        {room.doorSwingCm} cm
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
