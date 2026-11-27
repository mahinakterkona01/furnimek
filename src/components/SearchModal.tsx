import React, { useEffect, useState } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import { AppTab, CatalogItem, MakerProposal } from '../types';
import { SafeImage } from './SafeImage';

interface SearchModalProps {
  isOpen: boolean;
  products: CatalogItem[];
  makers: MakerProposal[];
  onClose: () => void;
  onSelectProduct: (item: CatalogItem) => void;
  onSelectMaker: (makerId: string) => void;
  onNavigate: (tab: AppTab) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  products,
  makers,
  onClose,
  onSelectProduct,
  onSelectMaker,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const { t, pick, formatNumber } = useI18n();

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
  const matchedItems = products
    .filter((item) => item.available !== false)
    .filter(
      (item) =>
        !q ||
        item.title.en.toLowerCase().includes(q) ||
        item.title.bn.toLowerCase().includes(q) ||
        item.materialName.en.toLowerCase().includes(q) ||
        item.materialName.bn.toLowerCase().includes(q) ||
        item.makerName.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.room.toLowerCase().includes(q) ||
        item.subtitle.en.toLowerCase().includes(q) ||
        item.subtitle.bn.toLowerCase().includes(q)
    );

  const matchedMakers = makers.filter(
    (m) =>
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.location.en.toLowerCase().includes(q) ||
      m.location.bn.toLowerCase().includes(q) ||
      m.materialsDesc.en.toLowerCase().includes(q) ||
      m.materialsDesc.bn.toLowerCase().includes(q) ||
      m.specialties.some(
        (sp) => sp.en.toLowerCase().includes(q) || sp.bn.toLowerCase().includes(q)
      )
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex items-start justify-center p-4 pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t('search.dialogAria')}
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
            placeholder={t('search.placeholder')}
            className="flex-1 bg-transparent text-sm md:text-base text-[#1e1b16] placeholder:text-[#747878] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t('search.closeAria')}
            className="w-9 h-9 rounded-lg bg-[#eee7de] text-[#1e1b16] flex items-center justify-center hover:bg-[#e8e1d8] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#444748]">
                {t('search.customPieces', { count: formatNumber(matchedItems.length) })}
              </span>
              <button
                type="button"
                onClick={() => {
                  onNavigate('catalog');
                  onClose();
                }}
                className="text-xs font-medium text-[#855230] hover:underline cursor-pointer"
              >
                {t('search.browseCatalog')}
              </button>
            </div>
            {matchedItems.length === 0 ? (
              <p className="text-sm text-[#444748] py-3">
                {t('search.noMatch', { query })}
              </p>
            ) : (
              <div className="space-y-2">
                {matchedItems.slice(0, 8).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(item);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-white hover:bg-[#faf3e9] transition-colors text-left shadow-xs cursor-pointer"
                  >
                    <div className="w-14 h-12 rounded-lg overflow-hidden bg-[#eee7de] shrink-0">
                      <SafeImage
                        src={item.imageUrl}
                        alt={pick(item.imageAlt)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#1e1b16] truncate">
                        {pick(item.title)}
                      </p>
                      <p className="text-xs text-[#444748] truncate">
                        {item.makerName} · {pick(item.materialName)}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-sm font-bold text-black tabular-nums">
                        ৳{formatNumber(item.startingPrice)}
                      </span>
                      <span className="block text-[11px] text-[#855230] font-medium">
                        {t('product.viewDetails')}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#444748] mb-2">
              {t('search.verifiedMakers', { count: formatNumber(matchedMakers.length) })}
            </span>
            {matchedMakers.length === 0 ? (
              <p className="text-sm text-[#444748] py-2">
                {t('search.noMakersMatch', { query })}
              </p>
            ) : (
              <div className="space-y-2">
                {matchedMakers.map((maker) => (
                  <button
                    key={maker.id}
                    type="button"
                    onClick={() => {
                      onSelectMaker(maker.id);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-[#faf3e9] hover:bg-[#eee7de] transition-colors text-left cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#e8e1d8] shrink-0">
                      <SafeImage
                        src={maker.avatarUrl}
                        alt={pick(maker.avatarAlt)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#1e1b16] truncate">
                        {maker.name}
                      </p>
                      <p className="text-xs text-[#444748] truncate">
                        {pick(maker.location)} ·{' '}
                        {t('search.leadTime', { days: formatNumber(maker.leadDays) })}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#855230] tabular-nums shrink-0">
                      ★ {maker.rating.toFixed(1)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
