import React, { useMemo, useState } from 'react';
import { AccountSettingsPanel } from '../components/AccountSettingsPanel';
import { MakerQrCard } from '../components/MakerQrCard';
import { ProductionPipeline } from '../components/ProductionPipeline';
import { SafeImage } from '../components/SafeImage';
import {
  CATALOG_SUBCATEGORY_LIST,
  getMakerReviewStats,
  getProductReviewStats,
  IMAGE_PRESETS_FOR_MAKER,
  MATERIAL_OPTIONS,
  PRODUCTION_STAGES,
  resolveFurnitureTitle,
} from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import { TranslationKey } from '../i18n/translations';
import {
  CatalogItem,
  CatalogSubCategory,
  FurnitureCategory,
  MakerProposal,
  MaterialId,
  OrderRecord,
  ProductionStageId,
  ProductReview,
  QuoteRequest,
  RoomFilter,
  UserSession,
} from '../types';
import { compressImageFile, getUserInitials } from '../utils/authStore';

interface MakerDashboardScreenProps {
  session: UserSession;
  maker: MakerProposal;
  makerProducts: CatalogItem[];
  allOrders: OrderRecord[];
  quoteRequests: QuoteRequest[];
  reviews: ProductReview[];
  onUpdateOrderStage: (orderId: string, stage: ProductionStageId) => void;
  onApproveMilestone: (orderId: string, milestoneId: string) => void;
  onSaveProduct: (product: CatalogItem, isEdit: boolean) => void;
  onToggleProductFlag: (productId: string, flag: 'available' | 'featured') => void;
  onReplyQuote: (quoteId: string, quotedPrice: number, reply: string) => void;
  onUpdateMakerProfile: (updates: Partial<MakerProposal>) => void;
  onUpdateAccountProfile: (updates: {
    name?: string;
    phoneOrEmail?: string;
    city?: string;
    avatarUrl?: string;
  }) => { ok: boolean; errorKey?: TranslationKey };
  onChangePassword: (
    currentPassword: string,
    newPassword: string,
    confirmPassword: string
  ) => Promise<{ ok: boolean; errorKey?: TranslationKey }>;
  onDeleteAccount: (
    currentPassword: string,
    confirmPassword: string
  ) => Promise<{ ok: boolean; errorKey?: TranslationKey }>;
  onViewMarketplace: () => void;
  onRegenerateQr: (makerId: string) => void;
  onPreviewPublicProfile: (makerId: string) => void;
  onCopyQrLink?: () => void;
  onSignOut: () => void;
}

type MakerTabId =
  | 'overview'
  | 'orders'
  | 'products'
  | 'quotes'
  | 'production'
  | 'customers'
  | 'analytics'
  | 'messages'
  | 'qrcode'
  | 'profile';

export const MakerDashboardScreen: React.FC<MakerDashboardScreenProps> = ({
  session,
  maker,
  makerProducts,
  allOrders,
  quoteRequests,
  reviews,
  onUpdateOrderStage,
  onApproveMilestone,
  onSaveProduct,
  onToggleProductFlag,
  onReplyQuote,
  onUpdateMakerProfile,
  onUpdateAccountProfile,
  onChangePassword,
  onDeleteAccount,
  onViewMarketplace,
  onRegenerateQr,
  onPreviewPublicProfile,
  onCopyQrLink,
  onSignOut,
}) => {
  const { lang, t, pick, formatNumber } = useI18n();
  const [activeTab, setActiveTab] = useState<MakerTabId>('overview');

  // Product Add/Edit Modal State
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [formTitleEn, setFormTitleEn] = useState('');
  const [formTitleBn, setFormTitleBn] = useState('');
  const [formCategory, setFormCategory] = useState<FurnitureCategory>('wardrobe');
  const [formSubCategory, setFormSubCategory] = useState<CatalogSubCategory>('wardrobe');
  const [formRoom, setFormRoom] = useState<Exclude<RoomFilter, 'all'>>('bedroom');
  const [formMaterialId, setFormMaterialId] = useState<MaterialId>('teak');
  const [formPrice, setFormPrice] = useState('35000');
  const [formLeadDays, setFormLeadDays] = useState('12');
  const [formWidth, setFormWidth] = useState('180');
  const [formHeight, setFormHeight] = useState('210');
  const [formDepth, setFormDepth] = useState('60');
  const [formDesc, setFormDesc] = useState('');
  const [formImageUrl, setFormImageUrl] = useState(IMAGE_PRESETS_FOR_MAKER[0].url);
  const [formCustomOpts, setFormCustomOpts] = useState('Width Scaling, Timber Finish');

  // Quote reply local drafts
  const [quotePrices, setQuotePrices] = useState<Record<string, string>>({});
  const [quoteNotes, setQuoteNotes] = useState<Record<string, string>>({});

  // Profile editor state
  const [profName, setProfName] = useState(maker.name);
  const [profLocation, setProfLocation] = useState(maker.location.en);
  const [profBio, setProfBio] = useState(maker.shortBio.en);
  const [profLeadDays, setProfLeadDays] = useState(String(maker.leadDays));
  const [profExpYears, setProfExpYears] = useState(String(maker.experienceYears));
  const [profileSavedNotice, setProfileSavedNotice] = useState(false);

  const makerOrders = useMemo(
    () => allOrders.filter((o) => o.makerId === maker.id),
    [allOrders, maker.id]
  );

  const makerQuotes = useMemo(
    () => quoteRequests.filter((q) => q.makerId === maker.id),
    [quoteRequests, maker.id]
  );

  const makerReviews = useMemo(
    () => reviews.filter((r) => r.makerId === maker.id),
    [reviews, maker.id]
  );

  // Aggregate unique customers from orders & quotes
  const uniqueCustomers = useMemo(() => {
    const map = new Map<
      string,
      { name: string; contact: string; city: string; ordersCount: number; totalSpent: number }
    >();
    makerOrders.forEach((o) => {
      const key = o.customerPhone || o.customerName;
      const existing = map.get(key);
      if (existing) {
        existing.ordersCount += 1;
        existing.totalSpent += o.totalAmount;
      } else {
        map.set(key, {
          name: o.customerName,
          contact: o.customerPhone,
          city: o.deliveryCity || o.deliveryAddress,
          ordersCount: 1,
          totalSpent: o.totalAmount,
        });
      }
    });
    makerQuotes.forEach((q) => {
      const key = q.customerContact || q.customerName;
      if (!map.has(key)) {
        map.set(key, {
          name: q.customerName,
          contact: q.customerContact,
          city: 'Dhaka',
          ordersCount: 0,
          totalSpent: 0,
        });
      }
    });
    return Array.from(map.values());
  }, [makerOrders, makerQuotes]);

  const liveOrdersRevenue = makerOrders.reduce((s, o) => s + o.totalAmount, 0);
  const totalRevenue = maker.analytics.revenue + liveOrdersRevenue;
  const totalOrdersCount = maker.analytics.ordersCount + makerOrders.length;
  const inProductionCount = makerOrders.filter(
    (o) => o.productionStage !== 'delivered'
  ).length;
  const popularProduct =
    makerProducts.find((p) => p.id === maker.analytics.popularProductId) ||
    makerProducts[0];
  const isZeroActivity =
    totalRevenue === 0 &&
    totalOrdersCount === 0 &&
    maker.analytics.viewsCount === 0 &&
    makerQuotes.length === 0;

  const makerReviewStats = useMemo(
    () => getMakerReviewStats(maker, reviews),
    [maker, reviews]
  );

  const openAddProduct = () => {
    setEditingProductId(null);
    setFormTitleEn('');
    setFormTitleBn('');
    setFormCategory('wardrobe');
    setFormSubCategory('wardrobe');
    setFormRoom('bedroom');
    setFormMaterialId('teak');
    setFormPrice('35000');
    setFormLeadDays(String(maker.leadDays));
    setFormWidth('180');
    setFormHeight('210');
    setFormDepth('60');
    setFormDesc('');
    setFormImageUrl(IMAGE_PRESETS_FOR_MAKER[0].url);
    setFormCustomOpts('Width Scaling, Timber Finish');
    setProductModalOpen(true);
  };

  const openEditProduct = (item: CatalogItem) => {
    setEditingProductId(item.id);
    setFormTitleEn(item.title.en);
    setFormTitleBn(item.title.bn);
    setFormCategory(item.category);
    setFormSubCategory(item.subCategory || 'wardrobe');
    setFormRoom(item.room);
    setFormMaterialId(item.materialId);
    setFormPrice(String(item.startingPrice));
    setFormLeadDays(String(item.leadDays));
    setFormWidth(String(item.defaultDims.width));
    setFormHeight(String(item.defaultDims.height));
    setFormDepth(String(item.defaultDims.depth));
    setFormDesc(item.subtitle.en);
    setFormImageUrl(item.imageUrl);
    setFormCustomOpts((item.customizableOptions || []).join(', '));
    setProductModalOpen(true);
  };

  const handleImageUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 800, 0.84);
      setFormImageUrl(compressed);
    } catch {
      // ignore invalid file
    }
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitleEn.trim()) return;
    const mat =
      MATERIAL_OPTIONS.find((m) => m.id === formMaterialId) || MATERIAL_OPTIONS[0];
    const w = Math.max(40, Number(formWidth) || 160);
    const h = Math.max(40, Number(formHeight) || 90);
    const d = Math.max(30, Number(formDepth) || 60);
    const price = Math.max(5000, Number(formPrice) || 25000);
    const lead = Math.max(3, Number(formLeadDays) || 12);

    const existing = editingProductId
      ? makerProducts.find((p) => p.id === editingProductId)
      : undefined;

    const saved: CatalogItem = {
      id: editingProductId || `custom-${Date.now()}`,
      makerId: maker.id,
      makerName: maker.name,
      title: {
        en: formTitleEn.trim(),
        bn: formTitleBn.trim() || formTitleEn.trim(),
      },
      subtitle: {
        en:
          formDesc.trim() ||
          `Handcrafted ${mat.name.en} custom furniture piece built by ${maker.name}.`,
        bn:
          formDesc.trim() ||
          `${maker.name} দ্বারা নির্মিত ${mat.name.bn} কাস্টম আসবাব।`,
      },
      room: formRoom,
      category: formCategory,
      subCategory: formSubCategory,
      materialName: mat.name,
      materialId: mat.id,
      badgeLeft: { en: 'Workshop Direct', bn: 'ওয়ার্কশপ ডাইরেক্ট' },
      dimsSummary: {
        en: `W: ${w} × H: ${h} × D: ${d} cm`,
        bn: `প্রস্থ: ${w} × উচ্চতা: ${h} × গভীরতা: ${d} সেমি`,
      },
      rating: existing?.rating ?? 0,
      reviews: existing?.reviews ?? 0,
      leadDays: lead,
      specs: [
        { en: `Est. ${lead} Days`, bn: `${lead} দিন` },
        { en: mat.name.en, bn: mat.name.bn },
      ],
      startingPrice: price,
      defaultDims: { width: w, height: h, depth: d },
      imageUrl: formImageUrl,
      imageAlt: { en: formTitleEn.trim(), bn: formTitleBn.trim() || formTitleEn.trim() },
      parametric3D: true,
      featured: existing?.featured ?? true,
      available: existing?.available ?? true,
      customizableOptions: formCustomOpts
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      createdByMaker: true,
    };

    onSaveProduct(saved, Boolean(editingProductId));
    setProductModalOpen(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateMakerProfile({
      name: profName.trim() || maker.name,
      location: { en: profLocation.trim() || maker.location.en, bn: profLocation.trim() || maker.location.bn },
      shortBio: { en: profBio.trim() || maker.shortBio.en, bn: profBio.trim() || maker.shortBio.bn },
      leadDays: Math.max(3, Number(profLeadDays) || maker.leadDays),
      experienceYears: Math.max(1, Number(profExpYears) || maker.experienceYears),
    });
    setProfileSavedNotice(true);
    window.setTimeout(() => setProfileSavedNotice(false), 2000);
  };

  const tabs: { id: MakerTabId; label: string; count?: number; icon: string }[] = [
    { id: 'overview', label: t('makerDash.tabOverview'), icon: 'dashboard' },
    { id: 'orders', label: t('makerDash.tabOrders'), count: makerOrders.length, icon: 'receipt_long' },
    { id: 'products', label: t('makerDash.tabProducts'), count: makerProducts.length, icon: 'inventory_2' },
    { id: 'quotes', label: t('makerDash.tabQuotes'), count: makerQuotes.length, icon: 'request_quote' },
    { id: 'production', label: t('makerDash.tabProduction'), count: inProductionCount, icon: 'precision_manufacturing' },
    { id: 'customers', label: t('makerDash.tabCustomers'), count: uniqueCustomers.length, icon: 'groups' },
    { id: 'analytics', label: t('makerDash.tabAnalytics'), icon: 'bar_chart' },
    { id: 'messages', label: t('makerDash.tabMessages'), count: makerQuotes.length, icon: 'chat' },
    { id: 'qrcode', label: t('makerDash.tabQrCode'), icon: 'qr_code_2' },
    { id: 'profile', label: t('makerDash.tabProfile'), icon: 'storefront' },
  ];

  const maxMonthlyRevenue = Math.max(
    1,
    ...maker.analytics.monthlySales.map((m) => m.revenue)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 pb-14 space-y-6">
      {/* Top Workshop Workspace Header */}
      <section className="bg-[#faf3e9] rounded-2xl p-5 sm:p-6 border border-[#e8e1d8] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#855230] text-white flex items-center justify-center shrink-0 border border-[#e8e1d8]">
            {maker.avatarUrl ? (
              <SafeImage
                src={maker.avatarUrl}
                alt={maker.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-display text-xl font-bold">
                {getUserInitials(maker.name)}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#c8ead8] text-[#012116] font-mono text-[10px] font-bold uppercase">
                {t('makerDash.verifiedStudio')}
              </span>
              <span className="font-mono text-xs text-[#855230] font-semibold">
                {pick(maker.location)}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-black truncate mt-0.5">
              {maker.name}
            </h1>
            <p className="text-xs text-[#444748] truncate">
              {session.name} · {t('makerDash.title')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onViewMarketplace}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white hover:bg-[#eee7de] border border-[#e8e1d8] text-black font-mono text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px] text-[#855230]">
              storefront
            </span>
            <span>{t('header.viewMarketplace')}</span>
          </button>
          <button
            type="button"
            onClick={openAddProduct}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <span className="material-symbols-outlined text-[17px] text-[#ffdbc7]">
              add_circle
            </span>
            <span>{t('makerDash.addProductBtn')}</span>
          </button>
        </div>
      </section>

      {/* Workspace Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 rounded-xl font-mono text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-black text-white shadow-xs'
                  : 'bg-[#eee7de] text-[#444748] hover:text-black'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={`px-1.5 rounded text-[10px] tabular-nums ${
                    active ? 'bg-white/20 text-white' : 'bg-white text-black'
                  }`}
                >
                  {formatNumber(tab.count)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ==================== TAB: OVERVIEW ==================== */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {isZeroActivity ? (
            <div className="p-4 rounded-xl bg-[#faf3e9] border border-[#e8e1d8] flex items-start gap-3">
              <span className="material-symbols-outlined text-[20px] text-[#855230] shrink-0 mt-0.5">
                rocket_launch
              </span>
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-black">
                  {t('makerDash.emptyAnalyticsTitle')}
                </p>
                <p className="text-xs text-[#444748]">
                  {t('makerDash.emptyAnalyticsDesc')}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-[#faf3e9] border border-[#e8e1d8] flex items-center gap-2 text-xs text-[#444748]">
              <span className="material-symbols-outlined text-[17px] text-[#855230]">
                info
              </span>
              <span>{t('makerDash.sampleAnalyticsNotice')}</span>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {[
              { label: t('makerDash.kpiRevenue'), val: `৳${formatNumber(totalRevenue)}` },
              { label: t('makerDash.kpiOrders'), val: formatNumber(totalOrdersCount) },
              { label: t('makerDash.kpiActiveProd'), val: formatNumber(inProductionCount) },
              { label: t('makerDash.kpiFollowers'), val: formatNumber(maker.analytics.followersCount) },
              { label: t('makerDash.kpiViews'), val: formatNumber(maker.analytics.viewsCount) },
              { label: t('makerDash.kpiConversion'), val: `${maker.analytics.conversionRate}%` },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white rounded-xl p-4 border border-[#e8e1d8] shadow-xs space-y-1"
              >
                <span className="font-mono text-[10px] uppercase text-[#444748] block">
                  {kpi.label}
                </span>
                <span className="font-display text-xl font-bold text-black tabular-nums block">
                  {kpi.val}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Incoming Orders + Pending Quotes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-black">
                  {t('makerDash.incomingOrdersTitle', {
                    count: formatNumber(makerOrders.length),
                  })}
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="font-mono text-xs text-[#855230] font-semibold hover:underline cursor-pointer"
                >
                  {t('home.viewAll')}
                </button>
              </div>
              {makerOrders.length === 0 ? (
                <p className="text-xs text-[#444748] bg-[#faf3e9] p-4 rounded-xl">
                  {t('makerDash.noOrdersYet')}
                </p>
              ) : (
                <div className="space-y-3">
                  {makerOrders.slice(0, 3).map((ord) => (
                    <div
                      key={ord.id}
                      className="p-3.5 rounded-xl bg-[#faf3e9] space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-mono text-xs text-[#855230] font-bold">
                            {ord.id} · {ord.customerName}
                          </p>
                          <h3 className="text-sm font-bold text-black truncate">
                            {resolveFurnitureTitle(
                              ord.title,
                              lang,
                              ord.titleLocalized
                            )}
                          </h3>
                        </div>
                        <span className="font-mono text-sm font-bold text-black tabular-nums shrink-0">
                          ৳ {formatNumber(ord.totalAmount)}
                        </span>
                      </div>
                      <ProductionPipeline
                        currentStage={ord.productionStage}
                        editable={true}
                        compact={true}
                        onChangeStage={(next) => onUpdateOrderStage(ord.id, next)}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-black">
                  {t('makerDash.tabQuotes')} ({formatNumber(makerQuotes.length)})
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('quotes')}
                  className="font-mono text-xs text-[#855230] font-semibold hover:underline cursor-pointer"
                >
                  {t('home.viewAll')}
                </button>
              </div>
              {makerQuotes.length === 0 ? (
                <p className="text-xs text-[#444748] bg-[#faf3e9] p-4 rounded-xl">
                  {t('customerDash.emptyQuotes')}
                </p>
              ) : (
                <div className="space-y-2.5">
                  {makerQuotes.slice(0, 3).map((q) => (
                    <div key={q.id} className="p-3 rounded-xl bg-[#faf3e9] space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="font-bold text-black">{q.customerName}</span>
                        <span className="text-[#855230] font-semibold">
                          {q.status === 'pending'
                            ? t('makerDash.statusPending')
                            : t('makerDash.statusQuoted')}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-black">
                        {resolveFurnitureTitle(q.title, lang, q.titleLocalized)}
                      </p>
                      <p className="text-[11px] text-[#444748] line-clamp-2">
                        {q.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB: ORDERS & PRODUCTION ==================== */}
      {(activeTab === 'orders' || activeTab === 'production') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-black">
              {t('makerDash.incomingOrdersTitle', {
                count: formatNumber(makerOrders.length),
              })}
            </h2>
          </div>

          {makerOrders.length === 0 ? (
            <div className="bg-[#faf3e9] rounded-xl p-8 text-center text-sm text-[#444748]">
              {t('makerDash.noOrdersYet')}
            </div>
          ) : (
            <div className="space-y-5">
              {makerOrders.map((order) => (
                <article
                  key={order.id}
                  className="bg-white rounded-2xl p-5 border border-[#e8e1d8] shadow-xs space-y-4"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#eee7de] shrink-0">
                        <SafeImage
                          src={order.imageUrl}
                          alt={order.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                          <span className="text-[#855230] font-bold">
                            {order.id} · #{order.designCode}
                          </span>
                          <span className="bg-[#faf3e9] px-2 py-0.5 rounded text-black">
                            {t('customerDash.qtyLabel', {
                              qty: formatNumber(order.quantity || 1),
                            })}
                          </span>
                          <span className="text-[#444748]">{order.createdAt}</span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-black">
                          {resolveFurnitureTitle(
                            order.title,
                            lang,
                            order.titleLocalized
                          )}
                        </h3>
                        <p className="text-xs text-[#444748]">
                          {order.dimsSummary} · {order.materialName}
                          {order.customizationSummary
                            ? ` · ${order.customizationSummary}`
                            : ''}
                        </p>
                        <p className="text-xs font-medium text-[#1e1b16]">
                          <strong>{t('makerDash.customerInfo')}:</strong>{' '}
                          {order.customerName} ({order.customerPhone}) ·{' '}
                          {order.deliveryAddress}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-2 shrink-0">
                      <span className="font-display text-2xl font-bold text-black tabular-nums">
                        ৳ {formatNumber(order.totalAmount)}
                      </span>
                      <div className="flex items-center gap-2">
                        <label className="font-mono text-[11px] text-[#444748]">
                          {t('pipeline.updateStageLabel')}:
                        </label>
                        <select
                          value={order.productionStage}
                          onChange={(e) =>
                            onUpdateOrderStage(
                              order.id,
                              e.target.value as ProductionStageId
                            )
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-[#faf3e9] border border-[#e8e1d8] font-mono text-xs font-semibold text-black cursor-pointer"
                        >
                          {PRODUCTION_STAGES.map((st) => (
                            <option key={st.id} value={st.id}>
                              {t(st.titleKey)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Interactive 9-Stage Pipeline */}
                  <ProductionPipeline
                    currentStage={order.productionStage}
                    editable={true}
                    onChangeStage={(stage) => onUpdateOrderStage(order.id, stage)}
                  />

                  {/* Escrow Milestones QA Action */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {order.milestones.map((ms) => (
                      <div
                        key={ms.id}
                        className="p-3 rounded-xl bg-[#faf3e9] flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-black truncate">
                            {ms.title.startsWith('orders.') ? t(ms.title as never) : ms.title}
                          </p>
                          <p className="font-mono text-[11px] text-[#444748]">
                            ৳{formatNumber(ms.amount)} ({formatNumber(ms.percent)}%)
                          </p>
                        </div>
                        {ms.status === 'inspecting' ? (
                          <button
                            type="button"
                            onClick={() => onApproveMilestone(order.id, ms.id)}
                            className="px-2.5 py-1 rounded-md bg-black text-white font-mono text-[10px] font-semibold shrink-0 cursor-pointer"
                          >
                            {t('orders.logQaProof')}
                          </button>
                        ) : (
                          <span className="font-mono text-[10px] font-bold uppercase text-[#2f4d40]">
                            {ms.status === 'released'
                              ? t('orders.statusReleased')
                              : t('orders.statusLocked')}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB: PRODUCTS ==================== */}
      {activeTab === 'products' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-black">
              {t('makerDash.tabProducts')} ({formatNumber(makerProducts.length)})
            </h2>
            <button
              type="button"
              onClick={openAddProduct}
              className="px-4 py-2 rounded-xl bg-black text-white font-mono text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">add</span>
              <span>{t('makerDash.addProductBtn')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {makerProducts.map((item) => {
              const isAvail = item.available !== false;
              const isFeat = Boolean(item.featured);
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-xl border border-[#e8e1d8] overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#eee7de] relative overflow-hidden">
                      <SafeImage
                        src={item.imageUrl}
                        alt={pick(item.title)}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-2 left-2 px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                          isAvail
                            ? 'bg-[#c8ead8] text-[#012116]'
                            : 'bg-[#ffdad6] text-[#93000a]'
                        }`}
                      >
                        {isAvail ? t('makerDash.toggleAvail') : t('catalog.unavailable')}
                      </span>
                    </div>
                    <div className="p-3.5 space-y-1">
                      <span className="font-mono text-[10px] uppercase text-[#855230] font-semibold">
                        {item.category} · {pick(item.materialName)}
                      </span>
                      <h3 className="text-sm font-bold text-black line-clamp-1">
                        {pick(item.title)}
                      </h3>
                      <p className="font-display text-lg font-bold text-black tabular-nums">
                        ৳ {formatNumber(item.startingPrice)}
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 pt-2 border-t border-[#f4ede3] flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditProduct(item)}
                      className="flex-1 py-1.5 px-2.5 rounded-lg bg-black text-white font-mono text-[11px] font-semibold cursor-pointer"
                    >
                      {t('makerDash.editProductBtn')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleProductFlag(item.id, 'available')}
                      className={`py-1.5 px-2 rounded-lg font-mono text-[10px] font-semibold cursor-pointer ${
                        isAvail
                          ? 'bg-[#c8ead8]/60 text-[#012116]'
                          : 'bg-[#eee7de] text-[#444748]'
                      }`}
                    >
                      {t('makerDash.toggleAvail')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleProductFlag(item.id, 'featured')}
                      className={`py-1.5 px-2 rounded-lg font-mono text-[10px] font-semibold cursor-pointer ${
                        isFeat
                          ? 'bg-[#ffdbc7] text-[#855230]'
                          : 'bg-[#eee7de] text-[#444748]'
                      }`}
                    >
                      ★
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ==================== TAB: QUOTE REQUESTS & MESSAGES ==================== */}
      {(activeTab === 'quotes' || activeTab === 'messages') && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-black">
            {t('makerDash.tabQuotes')} ({formatNumber(makerQuotes.length)})
          </h2>
          {makerQuotes.length === 0 ? (
            <div className="bg-[#faf3e9] rounded-xl p-8 text-center text-sm text-[#444748]">
              {t('customerDash.emptyQuotes')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {makerQuotes.map((q) => (
                <div
                  key={q.id}
                  className="bg-white rounded-2xl p-4 border border-[#e8e1d8] space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-[#855230]">
                      {q.id} · #{q.designCode}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-semibold ${
                        q.status === 'pending'
                          ? 'bg-[#ffdbc7] text-[#855230]'
                          : 'bg-[#c8ead8] text-[#012116]'
                      }`}
                    >
                      {q.status === 'pending'
                        ? t('makerDash.statusPending')
                        : t('makerDash.statusQuoted')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-black">
                      {resolveFurnitureTitle(q.title, lang, q.titleLocalized)}
                    </h3>
                    <p className="text-xs text-[#444748]">
                      {q.customerName} ({q.customerContact}) · {q.dimsSummary}
                    </p>
                  </div>
                  <p className="text-xs text-[#1e1b16] bg-[#faf3e9] p-3 rounded-lg">
                    “{q.message}”
                  </p>
                  {q.makerReply ? (
                    <div className="p-3 rounded-lg bg-[#c8ead8]/50 border border-[#adcebd] text-xs space-y-1">
                      <p className="font-semibold text-[#012116]">{q.makerReply}</p>
                      {q.quotedPrice && (
                        <p className="font-mono font-bold text-black">
                          ৳ {formatNumber(q.quotedPrice)}
                        </p>
                      )}
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const priceVal = Number(quotePrices[q.id] || q.estimatedBudget);
                        const replyVal =
                          (quoteNotes[q.id] || '').trim() ||
                          `Confirmed build timeline: ${maker.leadDays} days in ${q.materialName}.`;
                        onReplyQuote(q.id, priceVal, replyVal);
                      }}
                      className="space-y-2 pt-2 border-t border-[#f4ede3]"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="number"
                          value={quotePrices[q.id] ?? String(q.estimatedBudget)}
                          onChange={(e) =>
                            setQuotePrices((prev) => ({
                              ...prev,
                              [q.id]: e.target.value,
                            }))
                          }
                          placeholder={t('makerDash.quotedPriceLabel')}
                          className="rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2 text-xs font-mono"
                        />
                        <input
                          type="text"
                          value={quoteNotes[q.id] || ''}
                          onChange={(e) =>
                            setQuoteNotes((prev) => ({
                              ...prev,
                              [q.id]: e.target.value,
                            }))
                          }
                          placeholder={t('makerDash.quoteReplyLabel')}
                          className="rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2 text-xs"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2 px-3 rounded-lg bg-black text-white font-mono text-xs font-semibold cursor-pointer"
                      >
                        {t('makerDash.sendQuoteReplyBtn')}
                      </button>
                    </form>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB: CUSTOMERS ==================== */}
      {activeTab === 'customers' && (
        <section className="bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-4">
          <h2 className="font-display text-xl font-bold text-black">
            {t('makerDash.tabCustomers')} ({formatNumber(uniqueCustomers.length)})
          </h2>
          {uniqueCustomers.length === 0 ? (
            <div className="bg-[#faf3e9] rounded-xl p-8 text-center text-sm text-[#444748]">
              {t('makerDash.noCustomersYet')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {uniqueCustomers.map((c, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#faf3e9] border border-[#e8e1d8] space-y-1.5"
                >
                  <p className="font-display text-base font-bold text-black">{c.name}</p>
                  <p className="font-mono text-xs text-[#444748]">{c.contact}</p>
                  <p className="text-xs text-[#444748]">{c.city}</p>
                  <div className="pt-2 border-t border-[#e8e1d8] flex justify-between font-mono text-xs font-bold text-[#855230]">
                    <span>
                      {formatNumber(c.ordersCount)} {t('makerDash.tabOrders')}
                    </span>
                    <span>৳ {formatNumber(c.totalSpent)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB: ANALYTICS ==================== */}
      {activeTab === 'analytics' && (
        <section className="space-y-5">
          {isZeroActivity ? (
            <div className="p-5 rounded-xl bg-[#faf3e9] border border-[#e8e1d8] flex items-start gap-3">
              <span className="material-symbols-outlined text-[22px] text-[#855230] shrink-0">
                insights
              </span>
              <div className="space-y-1">
                <h3 className="font-display text-base font-bold text-black">
                  {t('makerDash.emptyAnalyticsTitle')}
                </h3>
                <p className="text-xs text-[#444748]">
                  {t('makerDash.emptyAnalyticsDesc')}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-[#faf3e9] border border-[#e8e1d8] flex items-center gap-2 text-xs text-[#444748]">
              <span className="material-symbols-outlined text-[17px] text-[#855230]">
                insights
              </span>
              <span>{t('makerDash.sampleAnalyticsNotice')}</span>
            </div>
          )}

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4 border border-[#e8e1d8]">
              <span className="font-mono text-[10px] uppercase text-[#444748]">
                {t('makerDash.kpiRevenue')}
              </span>
              <p className="font-display text-2xl font-bold text-black mt-1 tabular-nums">
                ৳ {formatNumber(totalRevenue)}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[#e8e1d8]">
              <span className="font-mono text-[10px] uppercase text-[#444748]">
                {t('makerDash.kpiInquiries')}
              </span>
              <p className="font-display text-2xl font-bold text-black mt-1 tabular-nums">
                {formatNumber(maker.analytics.inquiriesCount + makerQuotes.length)}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[#e8e1d8]">
              <span className="font-mono text-[10px] uppercase text-[#444748]">
                {t('makerDash.kpiConversion')}
              </span>
              <p className="font-display text-2xl font-bold text-[#2f4d40] mt-1 tabular-nums">
                {maker.analytics.conversionRate}%
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[#e8e1d8]">
              <span className="font-mono text-[10px] uppercase text-[#444748]">
                {t('makerDash.kpiQrScans')}
              </span>
              <p className="font-display text-2xl font-bold text-black mt-1 tabular-nums">
                {formatNumber(maker.analytics.qrScans ?? 0)}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[#e8e1d8]">
              <span className="font-mono text-[10px] uppercase text-[#444748]">
                {t('makerDash.kpiQrVisits')}
              </span>
              <p className="font-display text-2xl font-bold text-[#855230] mt-1 tabular-nums">
                {formatNumber(maker.analytics.qrVisits ?? 0)}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[#e8e1d8]">
              <span className="font-mono text-[10px] uppercase text-[#444748]">
                {t('makerDash.kpiPopular')}
              </span>
              <p className="text-sm font-bold text-black mt-1 line-clamp-2">
                {popularProduct ? pick(popularProduct.title) : '—'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Monthly Sales Bar Chart */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-4">
              <h3 className="font-display text-lg font-bold text-black">
                {t('makerDash.salesChartTitle')}
              </h3>
              <div className="grid grid-cols-6 gap-3 items-end h-48 pt-4">
                {maker.analytics.monthlySales.map((pt, i) => {
                  const pct =
                    pt.revenue === 0
                      ? 0
                      : Math.max(12, Math.round((pt.revenue / maxMonthlyRevenue) * 100));
                  return (
                    <div
                      key={i}
                      className="flex flex-col items-center justify-end h-full gap-1.5"
                    >
                      <span className="font-mono text-[10px] text-[#444748] tabular-nums">
                        {pt.revenue === 0
                          ? '৳0'
                          : `${formatNumber(Math.round(pt.revenue / 1000))}k`}
                      </span>
                      <div className="w-full max-w-[44px] bg-[#faf3e9] rounded-t-lg h-32 flex items-end overflow-hidden">
                        <div
                          className="w-full bg-[#855230] rounded-t-lg transition-all duration-500"
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-black">
                        {pick(pt.month)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top Products */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-3">
              <h3 className="font-display text-lg font-bold text-black">
                {t('makerDash.topProductsTitle')}
              </h3>
              {makerProducts.length === 0 ? (
                <p className="text-xs text-[#444748] bg-[#faf3e9] rounded-xl p-4">
                  {t('makerDash.emptyAnalyticsDesc')}
                </p>
              ) : (
                <div className="space-y-2.5">
                  {makerProducts.slice(0, 4).map((p) => {
                    const stats = getProductReviewStats(p, reviews);
                    return (
                      <div
                        key={p.id}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#faf3e9]"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <SafeImage
                            src={p.imageUrl}
                            alt={pick(p.title)}
                            className="w-11 h-11 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-black truncate">
                              {pick(p.title)}
                            </p>
                            <p className="font-mono text-[11px] text-[#444748]">
                              ★ {stats.rating.toFixed(1)} · {formatNumber(stats.reviewCount)}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-bold text-[#855230] shrink-0 tabular-nums">
                          ৳{formatNumber(p.startingPrice)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ==================== TAB: MY QR CODE ==================== */}
      {activeTab === 'qrcode' && (
        <section className="space-y-5">
          <MakerQrCard
            maker={maker}
            canRegenerate={true}
            onRegenerateQr={onRegenerateQr}
            onPreviewScan={(makerId) => onPreviewPublicProfile(makerId)}
            onCopySuccess={onCopyQrLink}
          />
        </section>
      )}

      {/* ==================== TAB: WORKSHOP PROFILE & ACCOUNT SETTINGS ==================== */}
      {activeTab === 'profile' && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <form
              onSubmit={handleSaveProfile}
              className="lg:col-span-6 bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-4"
            >
              <h2 className="font-display text-xl font-bold text-black">
                {t('makerDash.tabProfile')}
              </h2>

              {profileSavedNotice && (
                <div className="p-3 rounded-lg bg-[#c8ead8] text-[#012116] text-xs font-semibold">
                  {t('makerDash.profileSaved')}
                </div>
              )}

              <div className="space-y-1">
                <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                  {t('auth.workshopNameLabel')}
                </label>
                <input
                  type="text"
                  value={profName}
                  onChange={(e) => setProfName(e.target.value)}
                  className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                    {t('auth.cityLabel')}
                  </label>
                  <input
                    type="text"
                    value={profLocation}
                    onChange={(e) => setProfLocation(e.target.value)}
                    className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                    {t('makerDash.fieldLeadDays')}
                  </label>
                  <input
                    type="number"
                    value={profLeadDays}
                    onChange={(e) => setProfLeadDays(e.target.value)}
                    className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                    {t('makers.yearsExp', { years: '' }).trim()}
                  </label>
                  <input
                    type="number"
                    value={profExpYears}
                    onChange={(e) => setProfExpYears(e.target.value)}
                    className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                  {t('makerDash.bioLabel')}
                </label>
                <textarea
                  rows={3}
                  value={profBio}
                  onChange={(e) => setProfBio(e.target.value)}
                  className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-black text-white font-mono text-xs font-semibold cursor-pointer"
              >
                {t('makerDash.saveProfileBtn')}
              </button>
            </form>

            {/* Verified Workshop Ratings & Reviews Overview */}
            <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-black">
                  {t('makerDash.reviewsOverview')}
                </h3>
                <span className="font-mono text-sm font-bold text-[#855230] tabular-nums">
                  ★ {makerReviewStats.rating.toFixed(1)} ({formatNumber(makerReviewStats.reviewCount)})
                </span>
              </div>

              {/* ★5–1 Rating Distribution */}
              <div className="p-3.5 rounded-xl bg-[#faf3e9] space-y-1.5">
                <p className="font-mono text-[10px] uppercase font-bold text-[#444748] mb-1">
                  {t('customerDash.ratingBreakdown')}
                </p>
                {([5, 4, 3, 2, 1] as const).map((stars) => {
                  const cnt = makerReviewStats.distribution[stars] || 0;
                  const totalDist = Math.max(1, makerReviewStats.reviewCount);
                  const widthPct = Math.round((cnt / totalDist) * 100);
                  return (
                    <div key={stars} className="flex items-center gap-2 text-xs font-mono">
                      <span className="w-12 text-[#1e1b16] shrink-0">
                        {formatNumber(stars)} ★
                      </span>
                      <div className="flex-1 h-2 bg-[#eee7de] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#855230] rounded-full transition-all"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-[#444748] tabular-nums">
                        {formatNumber(cnt)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {makerReviews.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#faf3e9] border border-[#e8e1d8] space-y-1">
                  <p className="text-xs font-bold text-black">
                    {t('makerDash.emptyReviewsTitle')}
                  </p>
                  <p className="text-xs text-[#444748]">
                    {t('makerDash.emptyReviewsDesc')}
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {makerReviews.map((rev) => (
                    <div key={rev.id} className="p-3 rounded-xl bg-[#faf3e9] space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="font-bold text-black">{rev.customerName}</span>
                        <span className="text-[#855230]">★ {rev.rating.toFixed(1)}</span>
                      </div>
                      <p className="text-xs text-[#444748]">{rev.comment}</p>
                      <div className="flex justify-between text-[10px] font-mono text-[#2f4d40]">
                        <span>✓ {t('customerDash.verifiedPurchaseBadge')}</span>
                        <span>{rev.createdAt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <AccountSettingsPanel
            session={session}
            onUpdateProfile={onUpdateAccountProfile}
            onChangePassword={onChangePassword}
            onDeleteAccount={onDeleteAccount}
            onSignOut={onSignOut}
          />
        </section>
      )}

      {/* ==================== ADD / EDIT PRODUCT MODAL ==================== */}
      {productModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setProductModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleProductSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#fff8f1] rounded-2xl p-5 sm:p-6 shadow-2xl border border-[#e8e1d8] max-h-[90vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-black">
                {editingProductId
                  ? t('makerDash.productFormTitleEdit')
                  : t('makerDash.productFormTitleAdd')}
              </h3>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#eee7de] flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                  {t('makerDash.fieldTitleEn')}
                </label>
                <input
                  type="text"
                  required
                  value={formTitleEn}
                  onChange={(e) => setFormTitleEn(e.target.value)}
                  placeholder="e.g., Mirpur Teak Bookshelf"
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                  {t('makerDash.fieldTitleBn')}
                </label>
                <input
                  type="text"
                  value={formTitleBn}
                  onChange={(e) => setFormTitleBn(e.target.value)}
                  placeholder="যেমন: মিরপুর সেগুন বুকশেলফ"
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                  {t('makerDash.fieldCategory')}
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as FurnitureCategory)}
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm"
                >
                  <option value="wardrobe">{t('catalog.catWardrobe')}</option>
                  <option value="bed">{t('catalog.catBed')}</option>
                  <option value="sofa">{t('catalog.catSofa')}</option>
                  <option value="table">{t('catalog.catTable')}</option>
                  <option value="desk">{t('catalog.catDesk')}</option>
                  <option value="sideboard">{t('catalog.catSideboard')}</option>
                  <option value="bookshelf">{t('catalog.catBookshelf')}</option>
                  <option value="cabinet">{t('catalog.catCabinet')}</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                  {t('makerDash.fieldSubCategory')}
                </label>
                <select
                  value={formSubCategory}
                  onChange={(e) => setFormSubCategory(e.target.value as CatalogSubCategory)}
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm"
                >
                  {CATALOG_SUBCATEGORY_LIST.map((sc) => (
                    <option key={sc} value={sc}>
                      {t(`catalog.sub_${sc}` as TranslationKey)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                  {t('makerDash.fieldRoom')}
                </label>
                <select
                  value={formRoom}
                  onChange={(e) =>
                    setFormRoom(e.target.value as Exclude<RoomFilter, 'all'>)
                  }
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm"
                >
                  <option value="bedroom">{t('catalog.roomBedroom')}</option>
                  <option value="living">{t('catalog.roomLiving')}</option>
                  <option value="dining">{t('catalog.roomDining')}</option>
                  <option value="office">{t('catalog.roomOffice')}</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                  {t('makerDash.fieldMaterial')}
                </label>
                <select
                  value={formMaterialId}
                  onChange={(e) => setFormMaterialId(e.target.value as MaterialId)}
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm"
                >
                  {MATERIAL_OPTIONS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {pick(m.name)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="col-span-2 sm:col-span-1 space-y-1">
                <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                  {t('makerDash.fieldPrice')}
                </label>
                <input
                  type="number"
                  required
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-2.5 py-2 text-sm font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                  {t('makerDash.fieldLeadDays')}
                </label>
                <input
                  type="number"
                  value={formLeadDays}
                  onChange={(e) => setFormLeadDays(e.target.value)}
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-2.5 py-2 text-sm font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                  {t('studio.dimW')} ({t('common.cm')})
                </label>
                <input
                  type="number"
                  value={formWidth}
                  onChange={(e) => setFormWidth(e.target.value)}
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-2.5 py-2 text-sm font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                  {t('studio.dimH')} ({t('common.cm')})
                </label>
                <input
                  type="number"
                  value={formHeight}
                  onChange={(e) => setFormHeight(e.target.value)}
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-2.5 py-2 text-sm font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                  {t('studio.dimD')} ({t('common.cm')})
                </label>
                <input
                  type="number"
                  value={formDepth}
                  onChange={(e) => setFormDepth(e.target.value)}
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-2.5 py-2 text-sm font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                {t('makerDash.fieldDescEn')}
              </label>
              <textarea
                rows={2}
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                {t('makerDash.fieldCustomOptions')}
              </label>
              <input
                type="text"
                value={formCustomOpts}
                onChange={(e) => setFormCustomOpts(e.target.value)}
                className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm"
              />
            </div>

            {/* Image Preset Selector + Upload */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="font-mono text-[11px] uppercase font-semibold text-[#444748]">
                  {t('makerDash.fieldImagePreset')}
                </label>
                <label className="px-3 py-1 rounded-lg bg-[#eee7de] text-black font-mono text-[11px] font-semibold cursor-pointer">
                  {t('makerDash.fieldUploadImage')}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleImageUpload(e.target.files?.[0])}
                  />
                </label>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-44 overflow-y-auto pr-1">
                {IMAGE_PRESETS_FOR_MAKER.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setFormImageUrl(preset.url)}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 cursor-pointer ${
                      formImageUrl === preset.url
                        ? 'border-[#855230]'
                        : 'border-transparent'
                    }`}
                  >
                    <SafeImage
                      src={preset.url}
                      alt={pick(preset.label)}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
            >
              {t('makerDash.saveProductBtn')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
