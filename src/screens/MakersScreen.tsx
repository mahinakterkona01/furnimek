import React, { useEffect, useMemo, useState } from 'react';
import { MakerQrCard } from '../components/MakerQrCard';
import { SafeImage } from '../components/SafeImage';
import {
  BLUEPRINT_THUMB_URL,
  calculateStudioPricing,
  getMakerReviewStats,
  getProductReviewStats,
  MATERIAL_OPTIONS,
  resolveDynamicText,
  resolveFurnitureTitle,
} from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import {
  AppTab,
  CatalogItem,
  ChatMessage,
  MakerProposal,
  ProductReview,
  StudioConfig,
} from '../types';
import { getUserInitials } from '../utils/authStore';

interface MakersScreenProps {
  makers: MakerProposal[];
  products: CatalogItem[];
  reviews: ProductReview[];
  config: StudioConfig;
  followedMakerIds: string[];
  selectedMakerId: string | null;
  initialMode?: 'directory' | 'quotes';
  isMakerAccount: boolean;
  isGuest?: boolean;
  isQrArrival?: boolean;
  onSelectMakerProfile: (id: string | null) => void;
  onToggleFollowMaker: (makerId: string) => void;
  onViewProduct: (item: CatalogItem) => void;
  onCustomizeProduct: (item: CatalogItem) => void;
  onAddToCart: (item: CatalogItem) => void;
  onBookMaker: (maker: MakerProposal, quoteAmount: number) => void;
  onSubmitQuoteRequest: (maker: MakerProposal, message: string) => void;
  onRequireAuthPrompt?: (makerId?: string) => void;
  onPreviewQrScan?: (makerId: string) => void;
  onCopyQrLink?: () => void;
  onNavigate: (tab: AppTab) => void;
}

type SortFilter = 'all' | 'top_rated' | 'fastest' | 'best_value';

export const MakersScreen: React.FC<MakersScreenProps> = ({
  makers,
  products,
  reviews,
  config,
  followedMakerIds,
  selectedMakerId,
  initialMode = 'directory',
  isMakerAccount,
  isGuest = false,
  isQrArrival = false,
  onSelectMakerProfile,
  onToggleFollowMaker,
  onViewProduct,
  onCustomizeProduct,
  onAddToCart,
  onBookMaker,
  onSubmitQuoteRequest,
  onRequireAuthPrompt,
  onPreviewQrScan,
  onCopyQrLink,
  onNavigate,
}) => {
  const { lang, t, pick, formatNumber } = useI18n();
  const [mode, setMode] = useState<'directory' | 'quotes'>(initialMode);
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [specialtyFilter, setSpecialtyFilter] = useState<string>('all');
  const [quoteModalMaker, setQuoteModalMaker] = useState<MakerProposal | null>(null);
  const [quoteNote, setQuoteNote] = useState('');
  const [qrModalMaker, setQrModalMaker] = useState<MakerProposal | null>(null);

  const [blueprintOpen, setBlueprintOpen] = useState(true);
  const [matrixOpen, setMatrixOpen] = useState(true);
  const [sortBy, setSortBy] = useState<SortFilter>('all');

  const [chatMaker, setChatMaker] = useState<{
    maker: MakerProposal;
    quote: number;
  } | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [chatThreads, setChatThreads] = useState<Record<string, ChatMessage[]>>({});

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const pricing = useMemo(() => calculateStudioPricing(config), [config]);
  const selectedMat =
    MATERIAL_OPTIONS.find((m) => m.id === config.materialId) || MATERIAL_OPTIONS[0];
  const resolvedTitle = resolveFurnitureTitle(
    config.title,
    lang,
    config.titleLocalized
  );
  const resolvedMatName = pick(selectedMat.name);

  // Cities & specialties extracted cleanly
  const cityOptions = useMemo(() => {
    const cities = new Set<string>();
    makers.forEach((m) => {
      const loc = m.location.en;
      if (loc.toLowerCase().includes('chittagong')) cities.add('Chittagong');
      else if (loc.toLowerCase().includes('dhaka')) cities.add('Dhaka');
      else cities.add(loc);
    });
    return Array.from(cities);
  }, [makers]);

  const specialtyOptions = useMemo(() => {
    const specs = new Set<string>();
    makers.forEach((m) => m.specialties.forEach((s) => specs.add(s.en)));
    return Array.from(specs).slice(0, 8);
  }, [makers]);

  const filteredDirectoryMakers = useMemo(() => {
    return makers.filter((m) => {
      if (cityFilter !== 'all') {
        const loc = m.location.en.toLowerCase();
        if (!loc.includes(cityFilter.toLowerCase())) return false;
      }
      if (specialtyFilter !== 'all') {
        if (!m.specialties.some((s) => s.en === specialtyFilter)) return false;
      }
      return true;
    });
  }, [makers, cityFilter, specialtyFilter]);

  const proposalsWithQuotes = useMemo(() => {
    const baseRatio = pricing.total / 38500;
    const targetMakers = makers.slice(0, 3);
    const list = targetMakers.map((maker) => {
      const mStats = getMakerReviewStats(maker, reviews);
      return {
        maker,
        quote: Math.round((maker.baseQuote * baseRatio) / 100) * 100,
        liveRating: mStats.rating,
        liveReviewCount: mStats.reviewCount,
      };
    });

    if (sortBy === 'top_rated') {
      return [...list].sort((a, b) => b.liveRating - a.liveRating);
    }
    if (sortBy === 'fastest') {
      return [...list].sort((a, b) => a.maker.leadDays - b.maker.leadDays);
    }
    if (sortBy === 'best_value') {
      return [...list].sort((a, b) => a.quote - b.quote);
    }
    return list;
  }, [makers, pricing.total, reviews, sortBy]);

  const selectedMaker = selectedMakerId
    ? makers.find((m) => m.id === selectedMakerId) || null
    : null;

  const getThread = (maker: MakerProposal): ChatMessage[] => {
    const defaultMsgs: ChatMessage[] = [
      {
        id: 'm1',
        sender: 'maker',
        text: t('chat.initMakerMsg', {
          code: config.designCode,
          title: resolvedTitle,
          material: resolvedMatName,
        }),
        time: lang === 'bn' ? 'সকাল ১০:৪২' : '10:42 AM',
      },
      {
        id: 'u1',
        sender: 'user',
        text: t('chat.initUserMsg', { material: resolvedMatName }),
        time: lang === 'bn' ? 'সকাল ১০:৪৫' : '10:45 AM',
        attachment: 'spec-shelf-markup-v2.dwg',
      },
    ];
    if (chatThreads[maker.id]) {
      return [...defaultMsgs, ...chatThreads[maker.id]];
    }
    return defaultMsgs;
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMaker || !chatInput.trim()) return;
    const makerId = chatMaker.maker.id;
    const text = chatInput.trim();

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      time: 'Just now',
    };

    setChatThreads((prev) => ({
      ...prev,
      [makerId]: [...(prev[makerId] || []), userMsg],
    }));
    setChatInput('');

    const replyText = t('chat.autoReply', {
      note: text,
      code: config.designCode,
    });

    window.setTimeout(() => {
      setChatThreads((prev) => ({
        ...prev,
        [makerId]: [
          ...(prev[makerId] || []),
          {
            id: `m-${Date.now()}`,
            sender: 'maker',
            text: replyText,
            time: 'Just now',
          },
        ],
      }));
    }, 650);
  };

  const openChatForMaker = (maker: MakerProposal, quote: number) => {
    if (isGuest && onRequireAuthPrompt) {
      onRequireAuthPrompt(maker.id);
      return;
    }
    setChatMaker({ maker, quote });
  };

  const openQuoteModalForMaker = (maker: MakerProposal) => {
    if (isGuest && onRequireAuthPrompt) {
      onRequireAuthPrompt(maker.id);
      return;
    }
    setQuoteModalMaker(maker);
  };

  const selectedMakerData = selectedMaker
    ? {
        isFollowing: followedMakerIds.includes(selectedMaker.id),
        makerProducts: products.filter(
          (p) => p.makerId === selectedMaker.id && p.available !== false
        ),
        makerStats: getMakerReviewStats(selectedMaker, reviews),
      }
    : null;

  return (
    <>
      {selectedMaker && selectedMakerData ? (
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 pb-14 space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onSelectMakerProfile(null)}
              className="font-mono text-xs font-semibold text-[#855230] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{t('makers.backToDirectory')}</span>
            </button>

            {isQrArrival && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c8ead8] text-[#012116] font-mono text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[15px]">
                  qr_code_scanner
                </span>
                <span>{t('qr.scanLandingBanner')}</span>
              </span>
            )}
          </div>

          {/* Workshop Header Profile Card */}
          <section className="bg-white rounded-2xl p-5 sm:p-6 border border-[#e8e1d8] shadow-xs space-y-5">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#eee7de] shrink-0 flex items-center justify-center">
                {selectedMaker.avatarUrl ? (
                  <SafeImage
                    src={selectedMaker.avatarUrl}
                    alt={pick(selectedMaker.avatarAlt)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-display text-2xl font-bold text-[#855230]">
                    {getUserInitials(selectedMaker.name)}
                  </span>
                )}
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-black">
                    {selectedMaker.name}
                  </h1>
                  {selectedMaker.verifiedBadge && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#c8ead8] text-[#012116] font-mono text-[10px] font-bold uppercase">
                      <span className="material-symbols-outlined text-[13px]">verified</span>
                      {t('makers.verifiedLabel')}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#444748]">
                  {pick(selectedMaker.location)} ·{' '}
                  {t('makers.yearsExp', {
                    years: formatNumber(selectedMaker.experienceYears),
                  })}{' '}
                  · {pick(selectedMaker.deliveryEstimate)}
                </p>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-black pt-0.5 tabular-nums">
                  <span className="flex items-center gap-1 font-bold text-[#855230]">
                    <span
                      className="material-symbols-outlined text-[15px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    {selectedMakerData.makerStats.rating.toFixed(1)} (
                    {formatNumber(selectedMakerData.makerStats.reviewCount)})
                  </span>
                  <span className="text-[#c4c7c7]">|</span>
                  <span>
                    {t('makers.followersLabel', {
                      count: formatNumber(
                        selectedMaker.analytics.followersCount +
                          (selectedMakerData.isFollowing ? 1 : 0)
                      ),
                    })}
                  </span>
                  <span className="text-[#c4c7c7]">|</span>
                  <span>
                    {t('makers.startingFrom', {
                      price: formatNumber(selectedMaker.startingPrice),
                    })}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {!isMakerAccount && (
                <>
                  <button
                    type="button"
                    onClick={() => onToggleFollowMaker(selectedMaker.id)}
                    className={`min-h-[42px] px-4 py-2 rounded-xl font-mono text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                      selectedMakerData.isFollowing
                        ? 'bg-[#c8ead8] text-[#012116]'
                        : 'bg-[#eee7de] hover:bg-[#e8e1d8] text-black'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[17px]">
                      {selectedMakerData.isFollowing ? 'check' : 'person_add'}
                    </span>
                    <span>
                      {selectedMakerData.isFollowing
                        ? t('makers.following')
                        : t('makers.follow')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openChatForMaker(selectedMaker, selectedMaker.startingPrice)
                    }
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#faf3e9] hover:bg-[#eee7de] border border-[#e8e1d8] text-black font-mono text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-[#855230]">
                      chat
                    </span>
                    <span>{t('makers.messageBtn')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuoteModalForMaker(selectedMaker)}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[17px] text-[#ffdbc7]">
                      request_quote
                    </span>
                    <span>{t('makers.requestQuoteBtn')}</span>
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setQrModalMaker(selectedMaker)}
                className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#eee7de] hover:bg-[#e8e1d8] text-[#1e1b16] font-mono text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[17px] text-[#855230]">
                  qr_code_2
                </span>
                <span>{t('qr.openQrModalBtn')}</span>
              </button>
            </div>
          </div>

          <p className="text-sm text-[#1e1b16] leading-relaxed">
            {pick(selectedMaker.shortBio)}
          </p>

          <div className="flex flex-wrap gap-2">
            {selectedMaker.specialties.map((sp, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-lg bg-[#faf3e9] border border-[#e8e1d8] font-mono text-xs text-[#855230] font-medium"
              >
                {pick(sp)}
              </span>
            ))}
          </div>
        </section>

        {/* Portfolio Gallery */}
        {selectedMaker.portfolioUrls.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-black">
              {t('makers.portfolioTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {selectedMaker.portfolioUrls.map((url, idx) => (
                <div
                  key={idx}
                  className="aspect-[4/3] rounded-xl overflow-hidden bg-[#eee7de] border border-[#e8e1d8]"
                >
                  <SafeImage
                    src={url}
                    alt={`${selectedMaker.name} portfolio ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Maker Products */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-black">
            {t('makers.productsTitle', {
              name: selectedMaker.name,
              count: formatNumber(selectedMakerData.makerProducts.length),
            })}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {selectedMakerData.makerProducts.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-xl border border-[#e8e1d8] overflow-hidden shadow-xs flex flex-col justify-between"
              >
                <div
                  onClick={() => onViewProduct(item)}
                  className="cursor-pointer group"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#eee7de]">
                    <SafeImage
                      src={item.imageUrl}
                      alt={pick(item.imageAlt)}
                      fallbackTitle={pick(item.title)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5 space-y-1">
                    <span className="font-mono text-[10px] uppercase text-[#855230] font-semibold">
                      {pick(item.materialName)}
                    </span>
                    <h3 className="text-sm font-bold text-black line-clamp-1">
                      {pick(item.title)}
                    </h3>
                    <p className="text-xs text-[#444748] line-clamp-2">
                      {pick(item.subtitle)}
                    </p>
                  </div>
                </div>
                <div className="px-3.5 pb-3.5 pt-2 border-t border-[#f4ede3] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold text-black tabular-nums">
                      ৳ {formatNumber(item.startingPrice)}
                    </span>
                    <span className="font-mono text-[11px] text-[#444748]">
                      ★ {getProductReviewStats(item, reviews).rating.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onCustomizeProduct(item)}
                      className="flex-1 py-1.5 px-2 rounded-lg bg-[#eee7de] hover:bg-[#e8e1d8] text-black font-mono text-[11px] font-semibold cursor-pointer"
                    >
                      {t('home.customizeBtn')}
                    </button>
                    {!isMakerAccount && (
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="flex-1 py-1.5 px-2 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-[11px] font-semibold cursor-pointer"
                      >
                        {t('home.addToCart')}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Maker Reviews + Rating Distribution */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-black">
            {t('makers.reviewsTitle')}
          </h2>

          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e8e1d8] grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-4 text-center md:text-left md:border-r md:border-[#f4ede3] md:pr-5">
              <div className="font-display text-4xl font-bold text-black tabular-nums">
                {selectedMakerData.makerStats.rating.toFixed(1)}
              </div>
              <p className="text-xs font-mono text-[#855230] font-semibold mt-0.5 tabular-nums">
                {t('product.reviewsHeading', {
                  count: formatNumber(selectedMakerData.makerStats.reviewCount),
                })}
              </p>
            </div>
            <div className="md:col-span-8 space-y-1.5">
              <p className="font-mono text-[10px] uppercase text-[#444748] font-semibold">
                {t('customerDash.ratingBreakdown')}
              </p>
              {([5, 4, 3, 2, 1] as const).map((star) => {
                const count = selectedMakerData.makerStats.distribution[star] || 0;
                const pct =
                  selectedMakerData.makerStats.reviewCount > 0
                    ? Math.round(
                        (count / selectedMakerData.makerStats.reviewCount) * 100
                      )
                    : 0;
                return (
                  <div key={star} className="flex items-center gap-2 text-xs font-mono">
                    <span className="w-8 text-[#1e1b16] font-semibold">
                      {formatNumber(star)}★
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-[#faf3e9] overflow-hidden">
                      <div
                        className="h-full bg-[#855230] rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-[#444748] tabular-nums">
                      {formatNumber(count)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {selectedMakerData.makerStats.makerReviews.length === 0 ? (
            <div className="bg-[#faf3e9] rounded-xl p-6 text-center space-y-1">
              <p className="text-sm font-bold text-black">
                {t('makerDash.emptyReviewsTitle')}
              </p>
              <p className="text-xs text-[#444748]">{t('makerDash.emptyReviewsDesc')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedMakerData.makerStats.makerReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white rounded-xl p-4 border border-[#e8e1d8] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-black">{rev.customerName}</span>
                      {(rev.verifiedPurchase || rev.orderId) && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#c8ead8] text-[#012116] font-mono text-[10px] font-semibold">
                          <span className="material-symbols-outlined text-[11px]">
                            verified
                          </span>
                          {t('customerDash.verifiedPurchaseBadge')}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[#855230] font-semibold shrink-0">
                      ★ {rev.rating.toFixed(1)} · {rev.createdAt}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#444748] leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Inline Request Quote Modal */}
        {quoteModalMaker && (
          <div
            className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
            onClick={() => setQuoteModalMaker(null)}
            role="dialog"
            aria-modal="true"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSubmitQuoteRequest(
                  quoteModalMaker,
                  quoteNote.trim() ||
                    `Custom workshop inquiry for ${quoteModalMaker.name}`
                );
                setQuoteNote('');
                setQuoteModalMaker(null);
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#fff8f1] rounded-2xl p-5 shadow-2xl space-y-3 border border-[#e8e1d8]"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-black">
                  {t('product.quoteFormTitle', { maker: quoteModalMaker.name })}
                </h3>
                <button
                  type="button"
                  onClick={() => setQuoteModalMaker(null)}
                  className="w-8 h-8 rounded-full bg-[#eee7de] flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
              <textarea
                rows={3}
                value={quoteNote}
                onChange={(e) => setQuoteNote(e.target.value)}
                placeholder={t('product.quoteMsgPlaceholder')}
                className="w-full rounded-xl bg-white border border-[#e8e1d8] p-3 text-sm text-[#1e1b16] focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
              >
                {t('product.quoteSendBtn')}
              </button>
            </form>
          </div>
        )}
      </div>
      ) : (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-4 pb-12 space-y-6">
      {/* Sub-mode Switcher: Makers Directory vs 3D Quotes Comparison */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#eee7de] gap-1">
          <button
            type="button"
            onClick={() => setMode('directory')}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
              mode === 'directory'
                ? 'bg-black text-white shadow-xs'
                : 'text-[#444748] hover:text-black'
            }`}
          >
            {t('makers.modeDirectory', { count: formatNumber(makers.length) })}
          </button>
          <button
            type="button"
            onClick={() => setMode('quotes')}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
              mode === 'quotes'
                ? 'bg-black text-white shadow-xs'
                : 'text-[#444748] hover:text-black'
            }`}
          >
            {t('makers.modeQuotes')} (#{config.designCode})
          </button>
        </div>

        <span className="font-mono text-xs text-[#444748]">
          {t('makers.guildsRegion')}
        </span>
      </div>

      {/* ==================== MAKERS DIRECTORY VIEW ==================== */}
      {mode === 'directory' ? (
        <div className="space-y-6">
          <section className="bg-[#faf3e9] rounded-2xl p-5 sm:p-6 border border-[#e8e1d8] space-y-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-black">
                {t('makers.directoryTitle')}
              </h1>
              <p className="text-xs sm:text-sm text-[#444748] mt-1">
                {t('makers.directorySubtitle')}
              </p>
            </div>

            {/* City & Specialty Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCityFilter('all')}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold cursor-pointer ${
                  cityFilter === 'all'
                    ? 'bg-black text-white'
                    : 'bg-white text-[#444748] hover:text-black'
                }`}
              >
                {t('makers.allCities')}
              </button>
              {cityOptions.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCityFilter(c)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold cursor-pointer ${
                    cityFilter === c
                      ? 'bg-black text-white'
                      : 'bg-white text-[#444748] hover:text-black'
                  }`}
                >
                  {c}
                </button>
              ))}

              <span className="text-[#c4c7c7] px-1">|</span>

              <select
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
                aria-label={t('makers.allSpecialties')}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#e8e1d8] font-mono text-xs text-black cursor-pointer focus:outline-none"
              >
                <option value="all">{t('makers.allSpecialties')}</option>
                {specialtyOptions.map((sp) => (
                  <option key={sp} value={sp}>
                    {sp}
                  </option>
                ))}
              </select>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDirectoryMakers.map((maker) => {
              const isFollowing = followedMakerIds.includes(maker.id);
              const productCount = products.filter(
                (p) => p.makerId === maker.id && p.available !== false
              ).length;
              const followersDisplay =
                maker.analytics.followersCount + (isFollowing ? 1 : 0);
              const mStats = getMakerReviewStats(maker, reviews);

              return (
                <article
                  key={maker.id}
                  className="bg-white rounded-xl p-5 border border-[#e8e1d8] shadow-xs flex flex-col justify-between gap-4 hover:border-[#855230]/40 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        onClick={() => onSelectMakerProfile(maker.id)}
                        className="flex items-center gap-3 min-w-0 cursor-pointer"
                      >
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
                          <h2 className="text-base font-bold text-black truncate hover:text-[#855230] transition-colors">
                            {maker.name}
                          </h2>
                          <p className="text-xs text-[#444748] truncate">
                            {pick(maker.location)}
                          </p>
                        </div>
                      </div>

                      {!isMakerAccount && (
                        <button
                          type="button"
                          onClick={() => onToggleFollowMaker(maker.id)}
                          className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold cursor-pointer shrink-0 transition-colors ${
                            isFollowing
                              ? 'bg-[#c8ead8] text-[#012116]'
                              : 'bg-[#eee7de] hover:bg-[#e8e1d8] text-black'
                          }`}
                        >
                          {isFollowing ? t('makers.following') : t('makers.follow')}
                        </button>
                      )}
                    </div>

                    <p className="text-xs text-[#444748] leading-relaxed line-clamp-2">
                      {pick(maker.shortBio)}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {maker.specialties.map((sp, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-[#faf3e9] font-mono text-[10px] text-[#855230] font-medium"
                        >
                          {pick(sp)}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between py-2 px-3 bg-[#faf3e9] rounded-lg font-mono text-xs tabular-nums">
                      <span className="font-bold text-black flex items-center gap-1">
                        <span
                          className="material-symbols-outlined text-[14px] text-[#855230]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                        {mStats.rating.toFixed(1)} ({formatNumber(mStats.reviewCount)})
                      </span>
                      <span className="text-[#444748]">
                        {t('makers.yearsExp', {
                          years: formatNumber(maker.experienceYears),
                        })}
                      </span>
                      <span className="text-[#444748]">
                        {t('makers.followersLabel', {
                          count: formatNumber(followersDisplay),
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#f4ede3] flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono text-[#855230] font-bold block">
                        {t('makers.startingFrom', {
                          price: formatNumber(maker.startingPrice),
                        })}
                      </span>
                      <span className="text-[11px] text-[#444748]">
                        {formatNumber(productCount)} {t('catalog.piecePlural')} ·{' '}
                        {formatNumber(maker.leadDays)} {t('common.days')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectMakerProfile(maker.id)}
                      className="min-h-[38px] px-3.5 py-2 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer shrink-0"
                    >
                      {t('makers.viewProfile')}
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      ) : (
        /* ==================== 3D STUDIO QUOTES COMPARISON VIEW ==================== */
        <>
          {/* Architectural Project Spec Bar */}
          <section className="p-4 sm:p-5 rounded-xl bg-[#faf3e9] shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-1.5 font-mono text-xs text-[#855230] uppercase font-semibold tracking-wider">
                <span className="material-symbols-outlined text-[16px]">tune</span>
                <span>{t('makers.blueprintLabel')}</span>
              </div>
              <span className="font-mono text-xs font-semibold text-black tabular-nums">
                {t('makers.activeProposals')}
              </span>
            </div>

            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h1 className="font-display text-2xl sm:text-3xl text-[#1e1b16] font-bold tracking-tight">
                  {t('makers.title')}
                </h1>
                <p className="text-xs sm:text-sm text-[#444748] mt-0.5 tabular-nums">
                  {t('makers.designWord')}{' '}
                  <span className="font-mono text-black font-semibold">
                    #{config.designCode}
                  </span>{' '}
                  · {resolvedTitle} ({formatNumber(config.width * 10)} ×{' '}
                  {formatNumber(config.height * 10)} ×{' '}
                  {formatNumber(config.depth * 10)} {t('common.mm')})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBlueprintOpen((o) => !o)}
                aria-label={t('makers.toggleBlueprintAria')}
                className="shrink-0 p-2 rounded-lg bg-[#e8e1d8] text-black hover:bg-[#e0d9d0] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">
                  architecture
                </span>
              </button>
            </div>

            {blueprintOpen && (
              <div className="mt-3 p-3 rounded-xl bg-[#fff8f1] shadow-xs flex items-center gap-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#eee7de]">
                  <SafeImage
                    src={BLUEPRINT_THUMB_URL}
                    alt={t('makers.blueprintAlt')}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-black truncate">
                    {resolvedTitle}
                  </p>
                  <p className="font-mono text-xs text-[#444748] mt-0.5 truncate">
                    {resolvedMatName} ·{' '}
                    {config.modules.drawers
                      ? t('makers.drawerTier')
                      : t('makers.standardBay')}{' '}
                    ·{' '}
                    {config.modules.led ? t('makers.pirLed') : t('makers.matteWax')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('3d-studio')}
                  aria-label={t('makers.open3dAria')}
                  className="px-3 py-2 rounded-lg bg-[#f4ede3] hover:bg-[#eee7de] text-[#855230] font-mono text-xs font-semibold flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    3d_rotation
                  </span>
                  <span className="hidden sm:inline">{t('makers.edit3d')}</span>
                </button>
              </div>
            )}
          </section>

          {/* Escrow Trust Guarantee Ribbon */}
          <section className="p-4 rounded-xl bg-white shadow-xs border border-[#e8e1d8]/70 flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#c8ead8] flex items-center justify-center shrink-0 text-[#012116]">
              <span
                className="material-symbols-outlined text-[22px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified_user
              </span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base text-black font-semibold">
                  {t('makers.escrowTitle')}
                </h2>
                <span className="font-mono text-[10px] font-bold text-[#855230] uppercase">
                  {t('makers.lockedProtection')}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#444748] mt-0.5">
                {t('makers.escrowDesc')}
              </p>
            </div>
          </section>

          {/* Filter & Sort Strip */}
          <section className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'all', labelKey: 'makers.sortAll' },
                  { id: 'top_rated', labelKey: 'makers.sortTopRated' },
                  { id: 'fastest', labelKey: 'makers.sortFastest' },
                  { id: 'best_value', labelKey: 'makers.sortBestValue' },
                ] as const
              ).map((tab) => {
                const active = sortBy === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSortBy(tab.id)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-black text-white shadow-xs'
                        : 'bg-[#eee7de] text-[#444748] hover:text-black'
                    }`}
                  >
                    {t(tab.labelKey)}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Maker Comparison Cards Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {proposalsWithQuotes.map(({ maker, quote, liveRating, liveReviewCount }, idx) => (
              <article
                key={maker.id}
                className={`p-5 rounded-xl bg-white flex flex-col justify-between gap-4 border ${
                  idx === 0
                    ? 'shadow-md border-[#855230]/35'
                    : 'shadow-xs border-[#e8e1d8]/70'
                }`}
              >
                <div className="space-y-3.5">
                  {/* Top Row */}
                  <div className="flex items-start justify-between gap-2">
                    <div
                      onClick={() => onSelectMakerProfile(maker.id)}
                      className="flex items-center gap-3 min-w-0 cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-[#eee7de] flex items-center justify-center">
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
                        <h3 className="text-base text-black font-bold truncate hover:text-[#855230]">
                          {maker.name}
                        </h3>
                        <p className="text-xs text-[#444748] truncate">
                          {pick(maker.location)} ·{' '}
                          <span className="font-mono text-black font-medium">
                            {pick(maker.distanceLabel)}
                          </span>
                        </p>
                      </div>
                    </div>

                    <span
                      className={`font-mono text-[10px] font-bold uppercase shrink-0 ${
                        maker.badgeTone === 'tertiary'
                          ? 'text-[#012116]'
                          : maker.badgeTone === 'secondary'
                            ? 'text-[#855230]'
                            : 'text-[#444748]'
                      }`}
                    >
                      {pick(maker.badge)}
                    </span>
                  </div>

                  {/* Ratings & Fast Stats */}
                  <div className="flex items-center justify-between py-2 px-3 bg-[#faf3e9] rounded-lg font-mono text-xs tabular-nums">
                    <span className="flex items-center gap-1 font-bold text-black">
                      <span
                        className="material-symbols-outlined text-[15px] text-[#855230]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      {liveRating.toFixed(1)}
                      <span className="font-normal text-[#444748]">
                        ({formatNumber(liveReviewCount)})
                      </span>
                    </span>
                    <span className="text-[#c4c7c7]">|</span>
                    <span className="flex items-center gap-1 font-semibold text-black">
                      <span className="material-symbols-outlined text-[15px] text-[#855230]">
                        schedule
                      </span>
                      {formatNumber(maker.leadDays)} {t('common.days')}
                    </span>
                    <span className="text-[#c4c7c7]">|</span>
                    <span className="text-[#444748]">{pick(maker.trustTag)}</span>
                  </div>

                  {/* Specs Breakdown */}
                  <div className="space-y-2 text-xs sm:text-sm text-[#1e1b16]">
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-[16px] text-[#855230] mt-0.5 shrink-0">
                        inventory_2
                      </span>
                      <p className="leading-snug">
                        <strong>{t('makers.materialsLabel')}</strong>{' '}
                        {pick(maker.materialsDesc)}
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-[16px] text-[#855230] mt-0.5 shrink-0">
                        {maker.secondIcon}
                      </span>
                      <p className="leading-snug">
                        <strong>{pick(maker.secondDescLabel)}</strong>{' '}
                        {pick(maker.secondDesc)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Price & Actions */}
                <div className="pt-3 border-t border-[#f4ede3] flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono text-[#444748] uppercase tracking-wider block">
                      {t('makers.estimatedQuote')}
                    </span>
                    <span className="font-display text-2xl text-black font-bold tabular-nums">
                      ৳{formatNumber(quote)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openChatForMaker(maker, quote)}
                      className="min-h-[42px] px-3 py-2 rounded-lg bg-[#eee7de] text-black hover:bg-[#e8e1d8] transition-colors flex items-center gap-1 text-xs font-semibold cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[17px]">
                        chat
                      </span>
                      <span>{t('makers.chat')}</span>
                    </button>
                    {!isMakerAccount && (
                      <button
                        type="button"
                        onClick={() => onBookMaker(maker, quote)}
                        className="min-h-[42px] px-3.5 py-2 rounded-lg bg-black hover:bg-[#1c1b1b] text-white transition-all flex items-center gap-1 text-xs font-semibold shadow-xs active:scale-95 cursor-pointer"
                      >
                        <span>
                          {idx === 0
                            ? t('makers.bookMaker')
                            : t('makers.selectMaker')}
                        </span>
                        {idx === 0 && (
                          <span className="material-symbols-outlined text-[15px]">
                            arrow_forward
                          </span>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Interactive Side-by-Side Parameter Matrix */}
          <section className="p-4 sm:p-5 rounded-xl bg-[#f4ede3] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#855230] text-[20px]">
                  table_chart
                </span>
                <h2 className="text-base font-semibold text-black">
                  {t('makers.matrixTitle')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMatrixOpen((m) => !m)}
                className="font-mono text-xs text-[#855230] font-semibold hover:underline cursor-pointer"
              >
                {matrixOpen ? t('makers.collapseSpecs') : t('makers.compareSpecs')}
              </button>
            </div>

            {matrixOpen && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs font-mono">
                <div className="p-3 rounded-lg bg-white flex items-center justify-between gap-2">
                  <span className="text-[#444748]">{t('makers.coreWood')}</span>
                  <span className="text-right text-black font-semibold">
                    {makers
                      .slice(0, 3)
                      .map((m) => pick(m.matrixWood))
                      .join(' | ')}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-white flex items-center justify-between gap-2 tabular-nums">
                  <span className="text-[#444748]">{t('makers.leadDaysLabel')}</span>
                  <span className="text-right text-black font-semibold">
                    {makers
                      .slice(0, 3)
                      .map((m) => `${formatNumber(m.leadDays)} ${t('common.days')}`)
                      .join(' | ')}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-white flex items-center justify-between gap-2">
                  <span className="text-[#444748]">{t('makers.hardwareLabel')}</span>
                  <span className="text-right text-black font-semibold">
                    {makers
                      .slice(0, 3)
                      .map((m) => pick(m.matrixHardware))
                      .join(' | ')}
                  </span>
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </div>
      )}

      {/* Live Consultation & Markup Drawer */}
      {chatMaker && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex flex-col justify-end sm:items-center sm:justify-center sm:p-4"
          onClick={() => setChatMaker(null)}
          role="dialog"
          aria-modal="true"
          aria-label={t('chat.dialogAria', { name: chatMaker.maker.name })}
        >
          <div
            className="bg-[#fff8f1] rounded-t-2xl sm:rounded-2xl max-h-[82vh] w-full sm:max-w-lg flex flex-col shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 bg-[#faf3e9] border-b border-[#e8e1d8] flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#855230] text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {chatMaker.maker.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-black truncate">
                    {chatMaker.maker.name}
                  </h3>
                  <p className="font-mono text-[11px] text-[#444748] tabular-nums truncate">
                    #{config.designCode} {resolvedTitle} ·{' '}
                    <span className="font-bold text-black">
                      ৳{formatNumber(chatMaker.quote)}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatMaker(null)}
                aria-label={t('chat.closeAria')}
                className="w-8 h-8 rounded-full bg-[#eee7de] flex items-center justify-center text-[#444748] hover:text-black cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>

            {/* Blueprint Markup Ribbon */}
            <div className="px-4 py-2 bg-[#eee7de] flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="material-symbols-outlined text-[16px] text-[#855230]">
                  draw
                </span>
                <span className="font-mono text-[11px] font-semibold text-black truncate">
                  {t('chat.attachedReq')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setChatMaker(null);
                  onNavigate('3d-studio');
                }}
                className="font-mono text-[11px] text-[#855230] font-bold hover:underline shrink-0 cursor-pointer"
              >
                {t('chat.view3d')}
              </button>
            </div>

            {/* Chat Stream */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 min-h-[240px]">
              <div className="p-2 rounded-lg bg-[#faf3e9] text-center">
                <p className="font-mono text-[10px] text-[#444748] uppercase tracking-wider">
                  {t('chat.escrowPending')}
                </p>
              </div>

              {getThread(chatMaker.maker).map((msg) => (
                <div
                  key={msg.id}
                  className={`flex max-w-[85%] ${
                    msg.sender === 'user' ? 'self-end' : 'self-start'
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl flex flex-col gap-1.5 shadow-xs text-xs sm:text-sm ${
                      msg.sender === 'user'
                        ? 'bg-black text-white rounded-tr-none'
                        : 'bg-[#e8e1d8] text-[#1e1b16] rounded-tl-none'
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    {msg.attachment && (
                      <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-[#1c1b1b] text-[#c8c6c5] text-[11px] font-mono">
                        <span className="material-symbols-outlined text-[14px]">
                          attachment
                        </span>
                        <span className="truncate">{msg.attachment}</span>
                      </div>
                    )}
                    <span
                      className={`font-mono text-[10px] self-end ${
                        msg.sender === 'user'
                          ? 'text-[#c8c6c5]'
                          : 'text-[#444748]'
                      }`}
                    >
                      {resolveDynamicText(msg.time, lang, t)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Footer */}
            <form
              onSubmit={handleSendChat}
              className="p-4 bg-[#faf3e9] border-t border-[#e8e1d8] space-y-2.5"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={t('chat.placeholder')}
                  className="flex-1 h-10 px-3 rounded-lg bg-white text-[#1e1b16] placeholder:text-[#747878] text-sm focus:outline-none focus:ring-1 focus:ring-black shadow-xs"
                />
                <button
                  type="submit"
                  aria-label={t('chat.sendAria')}
                  className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center hover:bg-[#1c1b1b] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    send
                  </span>
                </button>
              </div>
              {!isMakerAccount && (
                <div className="flex items-center justify-between text-[11px] font-mono text-[#444748]">
                  <span>{t('chat.annexNote')}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const m = chatMaker.maker;
                      const q = chatMaker.quote;
                      setChatMaker(null);
                      onBookMaker(m, q);
                    }}
                    className="text-[#855230] font-bold hover:underline cursor-pointer"
                  >
                    {t('chat.proceedEscrow')}
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Public Maker QR Card Modal */}
      {qrModalMaker && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setQrModalMaker(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${qrModalMaker.name} ${t('qr.openQrModalBtn')}`}
        >
          <div
            className="w-full max-w-4xl bg-[#fff8f1] rounded-2xl p-5 sm:p-6 border border-[#e8e1d8] shadow-2xl max-h-[92vh] overflow-y-auto space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-[#855230]">
                  qr_code_2
                </span>
                <h2 className="font-display text-xl font-bold text-black">
                  {qrModalMaker.name} · {t('qr.openQrModalBtn')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setQrModalMaker(null)}
                aria-label={t('common.close')}
                className="w-9 h-9 rounded-full bg-[#eee7de] hover:bg-[#e8e1d8] flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <MakerQrCard
              maker={qrModalMaker}
              canRegenerate={false}
              onPreviewScan={(makerId) => {
                setQrModalMaker(null);
                onPreviewQrScan?.(makerId);
              }}
              onCopySuccess={onCopyQrLink}
            />
          </div>
        </div>
      )}
    </>
  );
};
