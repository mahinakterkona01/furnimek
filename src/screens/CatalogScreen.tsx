import React, { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { CATALOG_ITEMS } from '../data/furnimekData';
import { CatalogItem, RoomFilter, StudioConfig } from '../types';

interface CatalogScreenProps {
  initialRoom: RoomFilter;
  onCustomizeIn3D: (item: CatalogItem) => void;
  onLaunchCustomSpec: (partial: Partial<StudioConfig>) => void;
}

const ROOM_TABS: { id: RoomFilter; label: string }[] = [
  { id: 'all', label: 'All Rooms' },
  { id: 'living', label: 'Living' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'dining', label: 'Dining' },
  { id: 'office', label: 'Office' },
];

type MaterialFilter = 'all' | 'teak' | 'walnut' | 'oak' | 'under40k';

export const CatalogScreen: React.FC<CatalogScreenProps> = ({
  initialRoom,
  onCustomizeIn3D,
  onLaunchCustomSpec,
}) => {
  const [selectedRoom, setSelectedRoom] = useState<RoomFilter>(initialRoom);
  const [parametricOnly, setParametricOnly] = useState(false);
  const [materialFilter, setMaterialFilter] = useState<MaterialFilter>('all');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [scanDetectedType, setScanDetectedType] = useState<
    'wardrobe' | 'sofa' | 'table'
  >('wardrobe');

  const toggleFav = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredItems = CATALOG_ITEMS.filter((item) => {
    if (selectedRoom !== 'all' && item.room !== selectedRoom) return false;
    if (parametricOnly && !item.parametric3D) return false;
    if (materialFilter === 'teak' && item.materialId !== 'teak') return false;
    if (materialFilter === 'walnut' && item.materialId !== 'walnut') return false;
    if (materialFilter === 'oak' && item.materialId !== 'oak') return false;
    if (materialFilter === 'under40k' && item.startingPrice > 40000) return false;
    return true;
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const n = file.name.toLowerCase();
    if (n.includes('sofa') || n.includes('couch')) setScanDetectedType('sofa');
    else if (n.includes('table') || n.includes('dining')) setScanDetectedType('table');
    else setScanDetectedType('wardrobe');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-4 pb-12 space-y-6">
      {/* Top Banner: AI Photo to 3D Design */}
      <section className="relative overflow-hidden rounded-xl bg-[#eee7de] p-4 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono text-[#855230] font-semibold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[16px]">
                auto_awesome
              </span>
              <span>FurniMek AI Studio · Bespoke 3D Engine</span>
            </div>
            <h1 className="font-display text-xl sm:text-2xl text-[#1e1b16] font-bold tracking-tight [text-wrap:balance]">
              Turn an inspiration photo into a buildable 3D design
            </h1>
            <p className="text-xs sm:text-sm text-[#444748]">
              Upload any Pinterest or magazine image. Our engine extracts joinery,
              spec dimensions & matches a local verified master woodworker.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setUploadModalOpen(true)}
              className="min-h-[44px] px-4 py-2.5 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">
                add_photo_alternate
              </span>
              <span>Upload Photo · AI Analyze</span>
            </button>
            <button
              type="button"
              onClick={() => setUploadModalOpen(true)}
              aria-label="Camera Scan"
              className="min-w-[44px] min-h-[44px] rounded-lg bg-white hover:bg-[#faf3e9] text-[#1e1b16] flex items-center justify-center shadow-xs cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">
                photo_camera
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter Ribbon */}
      <section className="sticky top-16 z-30 bg-[#fff8f1]/95 py-3 border-b border-[#e8e1d8]/80 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <h2 className="font-display text-lg sm:text-xl text-[#1e1b16] font-bold">
              Atelier Catalog
            </h2>
            <span className="font-mono text-xs text-[#444748] tabular-nums">
              ({filteredItems.length} {filteredItems.length === 1 ? 'piece' : 'pieces'})
            </span>
          </div>

          <label className="flex items-center gap-2.5 cursor-pointer select-none bg-[#faf3e9] px-3 py-1.5 rounded-lg">
            <span className="text-[11px] uppercase tracking-wider text-[#855230] font-semibold">
              3D Parametric Only
            </span>
            <input
              type="checkbox"
              checked={parametricOnly}
              onChange={(e) => setParametricOnly(e.target.checked)}
              className="w-4 h-4 accent-black rounded cursor-pointer"
            />
          </label>
        </div>

        {/* Room Tabs + Material Filter Buttons */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {ROOM_TABS.map((tab) => {
              const active = selectedRoom === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedRoom(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-black text-white shadow-xs'
                      : 'bg-[#eee7de] text-[#1e1b16] hover:bg-[#e8e1d8]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(
              [
                { id: 'all', label: 'All Timber' },
                { id: 'teak', label: 'Burma Teak', dot: '#8C5835' },
                { id: 'walnut', label: 'Solid Walnut', dot: '#4A3B32' },
                { id: 'oak', label: 'White Oak', dot: '#cbb592' },
                { id: 'under40k', label: 'Under ৳40k' },
              ] as const
            ).map((chip) => {
              const active = materialFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setMaterialFilter(chip.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#855230] text-white'
                      : 'bg-[#f4ede3] text-[#444748] hover:bg-[#eee7de]'
                  }`}
                >
                  {'dot' in chip && chip.dot && (
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: chip.dot }}
                    />
                  )}
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive Product Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-[#faf3e9] rounded-xl p-10 text-center space-y-3">
          <span className="material-symbols-outlined text-[36px] text-[#855230]">
            chair
          </span>
          <p className="text-base font-semibold text-black">
            No catalog pieces match this filter combination
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedRoom('all');
              setParametricOnly(false);
              setMaterialFilter('all');
            }}
            className="px-4 py-2 rounded-lg bg-black text-white text-xs font-mono font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const isFav = !!favorites[item.id];
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between bg-white rounded-xl p-4 shadow-xs border border-[#e8e1d8]/60 hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#eee7de] mb-3.5 group">
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />

                    {/* Single clean top-left tag */}
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-black/85 text-white text-[11px] font-mono flex items-center gap-1 shadow-xs">
                      <span className="material-symbols-outlined text-[13px] text-[#ffdbc7]">
                        view_in_ar
                      </span>
                      <span>{item.badgeLeft}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFav(item.id)}
                      aria-label={`Favorite ${item.title}`}
                      className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-[#fff8f1]/90 flex items-center justify-center transition-colors shadow-xs cursor-pointer ${
                        isFav
                          ? 'text-[#ba1a1a]'
                          : 'text-[#1e1b16] hover:text-[#ba1a1a]'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={
                          isFav
                            ? { fontVariationSettings: "'FILL' 1" }
                            : undefined
                        }
                      >
                        favorite
                      </span>
                    </button>

                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#fff8f1]/95 shadow-xs text-xs font-mono">
                      <span className="flex items-center gap-1 text-[#1e1b16] truncate">
                        <span className="material-symbols-outlined text-[14px] text-[#855230]">
                          straighten
                        </span>
                        <span className="truncate">{item.dimsSummary}</span>
                      </span>
                      <span className="flex items-center gap-1 text-[#855230] font-semibold shrink-0 tabular-nums">
                        <span
                          className="material-symbols-outlined text-[13px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                        <span>
                          {item.rating.toFixed(1)} ({item.reviews})
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Clean Metadata Line (Zero Pill Spam) */}
                  <div className="text-xs font-mono text-[#855230] font-medium mb-1">
                    {item.materialName} · {item.specs.join(' · ')}
                  </div>

                  <h3 className="font-display text-lg text-[#1e1b16] font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#444748] mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                {/* Pricing & Primary CTA */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#f4ede3]">
                  <div>
                    <span className="text-[11px] font-semibold text-[#444748] uppercase tracking-wider block">
                      Starting from
                    </span>
                    <div className="font-display text-2xl text-black tracking-tight font-bold tabular-nums">
                      ৳{item.startingPrice.toLocaleString()}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onCustomizeIn3D(item)}
                    className="min-h-[44px] px-4 py-2 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold flex items-center gap-1.5 shadow-xs active:scale-95 transition-transform whitespace-nowrap cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px]">
                      view_in_ar
                    </span>
                    <span>Customize in 3D</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Dhaka Guild Trust Stamp */}
      <section className="flex items-center gap-3.5 p-4 sm:p-5 rounded-xl bg-[#faf3e9] shadow-xs">
        <div className="w-10 h-10 rounded-full bg-[#ffdbc7] flex items-center justify-center shrink-0 text-[#855230]">
          <span className="material-symbols-outlined text-[20px]">verified</span>
        </div>
        <div>
          <p className="text-sm sm:text-base text-[#1e1b16] font-semibold">
            100% Certified Master Guild Woodworkers
          </p>
          <p className="text-xs sm:text-sm text-[#444748]">
            All furniture pieces undergo 18-point humidity-tolerance and
            structural mortise inspection before delivery.
          </p>
        </div>
      </section>

      {/* AI Photo Upload Modal */}
      {uploadModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-4"
          onClick={() => setUploadModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo to 3D Spec"
        >
          <div
            className="w-full max-w-md bg-[#fff8f1] rounded-2xl p-6 shadow-2xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#855230] text-[22px]">
                  auto_awesome
                </span>
                <h3 className="font-display text-lg text-[#1e1b16] font-bold">
                  Photo to 3D Spec
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setUploadModalOpen(false)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-[#f4ede3] flex items-center justify-center text-[#444748] hover:text-black cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>

            <div className="border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center gap-2 bg-[#faf3e9] border-[#c4c7c7]">
              <span className="material-symbols-outlined text-[36px] text-[#855230]">
                cloud_upload
              </span>
              <p className="text-base font-semibold text-[#1e1b16]">
                {uploadedFileName
                  ? `Analyzed: ${uploadedFileName}`
                  : 'Select or drop reference photo'}
              </p>
              <p className="text-xs text-[#444748]">
                Supports Pinterest screenshots, room sketches, or architect PDFs
              </p>
              <label className="mt-2 min-h-[44px] px-4 py-2 rounded-lg bg-black text-white font-mono text-xs font-semibold cursor-pointer flex items-center">
                Select from device
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
            </div>

            <div className="bg-[#eee7de] p-3.5 rounded-lg space-y-2">
              <div className="flex items-center justify-between font-mono text-xs text-[#1e1b16]">
                <span>AI Dimensional Extraction</span>
                <span className="text-[#855230] font-semibold">Ready</span>
              </div>
              <p className="text-xs text-[#444748]">
                {uploadedFileName
                  ? `Extracted parametric ${scanDetectedType} chassis (Burma Teak · ±2mm tolerance).`
                  : 'Choose a photo or try an instant sample extraction below.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setUploadModalOpen(false);
                  onLaunchCustomSpec({
                    furnitureType: scanDetectedType,
                    title:
                      scanDetectedType === 'sofa'
                        ? 'Extracted Bouclé 3-Seater'
                        : scanDetectedType === 'table'
                          ? 'Extracted Walnut Dining Table'
                          : 'Extracted Nordic Slatted Wardrobe',
                    materialId: 'teak',
                  });
                }}
                className="w-full min-h-[42px] py-2 px-3 rounded-lg bg-[#855230] text-white font-mono text-xs font-semibold hover:bg-[#693b1b] transition-colors cursor-pointer"
              >
                Open Extracted CAD in 3D Studio →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
