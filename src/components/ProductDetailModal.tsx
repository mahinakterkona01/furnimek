import React, { useEffect, useState } from 'react';
import { getMakerReviewStats, getProductReviewStats } from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import { CatalogItem, MakerProposal, ProductReview } from '../types';
import { getUserInitials } from '../utils/authStore';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: CatalogItem | null;
  allProducts: CatalogItem[];
  makers: MakerProposal[];
  reviews: ProductReview[];
  isSaved: boolean;
  isMakerAccount: boolean;
  isGuest?: boolean;
  onClose: () => void;
  onSelectProduct: (item: CatalogItem) => void;
  onCustomizeIn3D: (item: CatalogItem) => void;
  onAddToCart: (item: CatalogItem) => void;
  onToggleSave: (productId: string) => void;
  onViewMakerProfile: (makerId: string) => void;
  onSubmitQuoteRequest: (product: CatalogItem, message: string) => void;
  onRequireAuthPrompt?: (makerId?: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  allProducts,
  makers,
  reviews,
  isSaved,
  isMakerAccount,
  isGuest = false,
  onClose,
  onSelectProduct,
  onCustomizeIn3D,
  onAddToCart,
  onToggleSave,
  onViewMakerProfile,
  onSubmitQuoteRequest,
  onRequireAuthPrompt,
}) => {
  const { t, pick, formatNumber } = useI18n();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteMessage, setQuoteMessage] = useState('');

  useEffect(() => {
    setQuoteOpen(false);
    setQuoteMessage('');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const maker = makers.find((m) => m.id === product.makerId);
  const prodStats = getProductReviewStats(product, reviews);
  const makerStats = maker ? getMakerReviewStats(maker, reviews) : null;
  const productReviews = prodStats.productReviews;
  const recommended = allProducts
    .filter((p) => p.id !== product.id && p.available !== false)
    .sort((a, b) => {
      const aScore = (a.category === product.category ? 2 : 0) + (a.room === product.room ? 1 : 0);
      const bScore = (b.category === product.category ? 2 : 0) + (b.room === product.room ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 3);

  const handleSendQuote = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitQuoteRequest(
      product,
      quoteMessage.trim() || `Custom sizing request for ${product.title.en}`
    );
    setQuoteOpen(false);
    setQuoteMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 flex items-end sm:items-center justify-center sm:p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={pick(product.title)}
    >
      <div
        className="w-full max-w-4xl bg-[#fff8f1] rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto border border-[#e8e1d8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 bg-[#fff8f1]/95 px-5 py-3.5 border-b border-[#e8e1d8] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs uppercase font-semibold text-[#855230] truncate">
              {pick(product.materialName)} · {pick(product.badgeLeft)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(product.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                isSaved
                  ? 'bg-[#ffdad6] text-[#93000a]'
                  : 'bg-[#eee7de] text-[#1e1b16] hover:bg-[#e8e1d8]'
              }`}
            >
              <span
                className="material-symbols-outlined text-[16px]"
                style={isSaved ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                favorite
              </span>
              <span>{isSaved ? t('product.savedDesign') : t('product.saveDesign')}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('common.close')}
              className="w-9 h-9 rounded-full bg-[#eee7de] flex items-center justify-center text-[#1e1b16] hover:bg-[#e8e1d8] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Main Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-6 space-y-3">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#eee7de]">
                <SafeImage
                  src={product.imageUrl}
                  alt={pick(product.imageAlt)}
                  fallbackTitle={pick(product.title)}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Maker Attribution Card */}
              {maker && (
                <div className="p-3.5 rounded-xl bg-[#faf3e9] border border-[#e8e1d8] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-lg overflow-hidden bg-[#eee7de] shrink-0 flex items-center justify-center">
                      {maker.avatarUrl ? (
                        <SafeImage
                          src={maker.avatarUrl}
                          alt={maker.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-display text-sm font-bold text-[#855230]">
                          {getUserInitials(maker.name)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase text-[#855230] font-semibold block">
                        {t('product.craftedBy')}
                      </span>
                      <p className="text-sm font-bold text-black truncate">{maker.name}</p>
                      <p className="text-xs text-[#444748] truncate">
                        {pick(maker.location)} · ★{' '}
                        {(makerStats ? makerStats.rating : maker.rating).toFixed(1)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewMakerProfile(maker.id);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#eee7de] text-xs font-mono font-semibold text-black border border-[#e8e1d8] shrink-0 cursor-pointer"
                  >
                    {t('product.viewMakerProfile')}
                  </button>
                </div>
              )}
            </div>

            <div className="md:col-span-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-black leading-tight">
                  {pick(product.title)}
                </h2>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                  <span className="flex items-center gap-1 text-[#855230] font-bold">
                    <span
                      className="material-symbols-outlined text-[15px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    {prodStats.rating.toFixed(1)} ({formatNumber(prodStats.reviewCount)})
                  </span>
                  <span className="text-[#c4c7c7]">|</span>
                  <span className="text-[#1e1b16]">
                    {t('product.deliveryTime')}: {formatNumber(product.leadDays)} {t('common.days')}
                  </span>
                </div>

                <div className="pt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#444748] block">
                    {t('catalog.startingFrom')}
                  </span>
                  <span className="font-display text-3xl font-bold text-black tabular-nums">
                    ৳ {formatNumber(product.startingPrice)}
                  </span>
                </div>

                <p className="text-sm text-[#444748] leading-relaxed">
                  {pick(product.subtitle)}
                </p>

                {/* Dimensions & Specs */}
                <div className="p-3.5 rounded-xl bg-white border border-[#e8e1d8] space-y-2">
                  <p className="font-mono text-[11px] uppercase font-semibold text-[#855230]">
                    {t('product.specsHeading')}
                  </p>
                  <p className="font-mono text-xs text-black font-semibold tabular-nums">
                    {t('studio.dimW')} {formatNumber(product.defaultDims.width)} ×{' '}
                    {t('studio.dimH')} {formatNumber(product.defaultDims.height)} ×{' '}
                    {t('studio.dimD')} {formatNumber(product.defaultDims.depth)} {t('common.cm')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {product.specs.map((sp, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-[#faf3e9] text-[11px] font-mono text-[#1e1b16]"
                      >
                        {pick(sp)}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Customizable Options */}
                {product.customizableOptions && product.customizableOptions.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                      {t('product.customizableOptionsHeading')}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {product.customizableOptions.map((opt) => (
                        <span
                          key={opt}
                          className="px-2.5 py-1 rounded-md bg-[#eee7de] text-xs font-medium text-[#1e1b16]"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onCustomizeIn3D(product);
                    }}
                    className="min-h-[46px] px-4 py-2.5 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#ffdbc7]">
                      view_in_ar
                    </span>
                    <span>{t('catalog.customizeIn3d')}</span>
                  </button>

                  {!isMakerAccount && (
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(product);
                      }}
                      className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#855230] hover:bg-[#693b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        shopping_bag
                      </span>
                      <span>{t('product.addToCart')}</span>
                    </button>
                  )}
                </div>

                {!isMakerAccount && (
                  <button
                    type="button"
                    onClick={() => {
                      if (isGuest && onRequireAuthPrompt) {
                        onRequireAuthPrompt(product.makerId);
                        return;
                      }
                      setQuoteOpen((v) => !v);
                    }}
                    className="w-full min-h-[40px] px-4 py-2 rounded-xl bg-[#faf3e9] hover:bg-[#eee7de] text-[#1e1b16] font-mono text-xs font-semibold border border-[#e8e1d8] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px] text-[#855230]">
                      request_quote
                    </span>
                    <span>{t('product.requestQuote')}</span>
                  </button>
                )}

                {quoteOpen && (
                  <form
                    onSubmit={handleSendQuote}
                    className="p-3.5 rounded-xl bg-[#faf3e9] border border-[#e8e1d8] space-y-2.5"
                  >
                    <p className="text-xs font-bold text-black">
                      {t('product.quoteFormTitle', { maker: product.makerName })}
                    </p>
                    <textarea
                      rows={2}
                      value={quoteMessage}
                      onChange={(e) => setQuoteMessage(e.target.value)}
                      placeholder={t('product.quoteMsgPlaceholder')}
                      className="w-full rounded-lg bg-white border border-[#e8e1d8] p-2.5 text-xs text-[#1e1b16] focus:outline-none focus:ring-1 focus:ring-black"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-black text-white font-mono text-xs font-semibold cursor-pointer"
                    >
                      {t('product.quoteSendBtn')}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="pt-4 border-t border-[#e8e1d8] space-y-3">
            <h3 className="font-display text-lg font-bold text-black">
              {t('product.reviewsHeading', { count: formatNumber(productReviews.length) })}
            </h3>
            {productReviews.length === 0 ? (
              <p className="text-xs text-[#444748] bg-[#faf3e9] rounded-xl p-4">
                {t('product.noReviews')}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {productReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-3.5 rounded-xl bg-white border border-[#e8e1d8] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-black">{rev.customerName}</span>
                        {(rev.verifiedPurchase || rev.orderId) && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#c8ead8] text-[#012116] font-mono text-[10px] font-semibold">
                            <span className="material-symbols-outlined text-[11px]">
                              verified
                            </span>
                            {t('customerDash.verifiedPurchaseBadge')}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[#855230] font-bold shrink-0">
                        ★ {rev.rating.toFixed(1)} · {rev.createdAt}
                      </span>
                    </div>
                    <p className="text-xs text-[#444748] leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recommended Products */}
          {recommended.length > 0 && (
            <div className="pt-4 border-t border-[#e8e1d8] space-y-3">
              <h3 className="font-display text-lg font-bold text-black">
                {t('product.recommendedHeading')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {recommended.map((rec) => (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => onSelectProduct(rec)}
                    className="p-2.5 rounded-xl bg-white hover:bg-[#faf3e9] border border-[#e8e1d8] text-left transition-colors flex flex-col gap-2 cursor-pointer"
                  >
                    <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#eee7de]">
                      <SafeImage
                        src={rec.imageUrl}
                        alt={pick(rec.imageAlt)}
                        fallbackTitle={pick(rec.title)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-black truncate">{pick(rec.title)}</p>
                      <p className="text-[11px] text-[#444748] truncate">{rec.makerName}</p>
                      <p className="font-mono text-xs font-bold text-[#855230] mt-0.5 tabular-nums">
                        ৳ {formatNumber(rec.startingPrice)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
