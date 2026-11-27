import React, { useEffect, useState } from 'react';
import { CATALOG_ITEMS, MAKER_PROPOSALS } from '../data/furnimekData';
import { AppTab, CatalogItem } from '../types';
import { SafeImage } from './SafeImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCatalogItem: (item: CatalogItem) => void;
  onNavigate: (tab: AppTab) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectCatalogItem,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedItems = CATALOG_ITEMS.filter(
    (item) =>
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.materialName.toLowerCase().includes(q) ||
      item.room.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q)
  );
  const matchedMakers = MAKER_PROPOSALS.filter(
    (m) =>
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.location.toLowerCase().includes(q) ||
      m.materialsDesc.toLowerCase().includes(q)
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex items-start justify-center p-4 pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search FurniMek"
    >
      <div
        className="w-full max-w-xl bg-[#fff8f1] rounded-2xl shadow-2xl overflow-hidden border border-[#e8e1d8]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 bg-[#faf3e9] border-b border-[#e8e1d8] flex items-center gap-3">
          <span className="material-symbols-outlined text-[#855230] text-[22px]">
            search
          </span>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search teak wardrobe, bouclé sofa, Mirpur maker..."
            className="flex-1 bg-transparent text-sm md:text-base text-[#1e1b16] placeholder:text-[#747878] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Search"
            className="w-9 h-9 rounded-lg bg-[#eee7de] text-[#1e1b16] flex items-center justify-center hover:bg-[#e8e1d8] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#444748]">
                Custom 3D Pieces ({matchedItems.length})
              </span>
              <button
                type="button"
                onClick={() => {
                  onNavigate('catalog');
                  onClose();
                }}
                className="text-xs font-medium text-[#855230] hover:underline cursor-pointer"
              >
                Browse full catalog →
              </button>
            </div>
            {matchedItems.length === 0 ? (
              <p className="text-sm text-[#444748] py-3">
                No furniture designs match “{query}”.
              </p>
            ) : (
              <div className="space-y-2">
                {matchedItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectCatalogItem(item);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-white hover:bg-[#faf3e9] transition-colors text-left shadow-xs cursor-pointer"
                  >
                    <div className="w-14 h-12 rounded-lg overflow-hidden bg-[#eee7de] shrink-0">
                      <SafeImage
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#1e1b16] truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#444748] truncate">
                        {item.materialName} · {item.dimsSummary}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-sm font-bold text-black tabular-nums">
                        ৳{item.startingPrice.toLocaleString()}
                      </span>
                      <span className="block text-[11px] text-[#855230] font-medium">
                        Customize 3D
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#444748] mb-2">
              Verified Guild Makers ({matchedMakers.length})
            </span>
            <div className="space-y-2">
              {matchedMakers.map((maker) => (
                <button
                  key={maker.id}
                  type="button"
                  onClick={() => {
                    onNavigate('makers');
                    onClose();
                  }}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-[#faf3e9] hover:bg-[#eee7de] transition-colors text-left cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#e8e1d8] shrink-0">
                    <SafeImage
                      src={maker.avatarUrl}
                      alt={maker.avatarAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1e1b16] truncate">
                      {maker.name}
                    </p>
                    <p className="text-xs text-[#444748] truncate">
                      {maker.location} · {maker.leadDays} days lead time
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#855230] tabular-nums shrink-0">
                    ★ {maker.rating.toFixed(1)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
