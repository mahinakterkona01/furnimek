import React, { useState } from 'react';
import { AccountSettingsPanel } from '../components/AccountSettingsPanel';
import { ProductionPipeline } from '../components/ProductionPipeline';
import { SafeImage } from '../components/SafeImage';
import {
  getMakerReviewStats,
  localizeDimsSummary,
  resolveDynamicText,
  resolveFurnitureTitle,
  resolveMakerLocation,
  resolveMaterialLabel,
} from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import { TranslationKey } from '../i18n/translations';
import {
  AppTab,
  CatalogItem,
  MakerProposal,
  OrderRecord,
  ProductReview,
  QuoteRequest,
  SavedBlueprint,
  StudioConfig,
  UserSession,
} from '../types';

interface OrdersScreenProps {
  session: UserSession;
  orders: OrderRecord[];
  savedBlueprints: SavedBlueprint[];
  products: CatalogItem[];
  makers: MakerProposal[];
  savedProductIds: string[];
  followedMakerIds: string[];
  quoteRequests: QuoteRequest[];
  reviews: ProductReview[];
  onApproveMilestone: (orderId: string, milestoneId: string) => void;
  onConfirmDelivery: (orderId: string) => void;
  onLoadBlueprint: (config: StudioConfig) => void;
  onViewProduct: (item: CatalogItem) => void;
  onAddToCart: (item: CatalogItem) => void;
  onToggleSaveProduct: (productId: string) => void;
  onViewMakerProfile: (makerId: string) => void;
  onToggleFollowMaker: (makerId: string) => void;
  onAcceptQuote: (quote: QuoteRequest) => void;
  onSubmitReview: (order: OrderRecord, rating: number, comment: string) => void;
  onUpdateReview: (reviewId: string, rating: number, comment: string) => void;
  onUpdateProfile: (updates: {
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
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onSignOut: () => void;
  onNavigate: (tab: AppTab) => void;
}

type CustomerTabId =
  | 'orders'
  | 'designs'
  | 'saved'
  | 'following'
  | 'quotes'
  | 'profile';

export const OrdersScreen: React.FC<OrdersScreenProps> = ({
  session,
  orders,
  savedBlueprints,
  products,
  makers,
  savedProductIds,
  followedMakerIds,
  quoteRequests,
  reviews,
  onApproveMilestone,
  onConfirmDelivery,
  onLoadBlueprint,
  onViewProduct,
  onAddToCart,
  onToggleSaveProduct,
  onViewMakerProfile,
  onToggleFollowMaker,
  onAcceptQuote,
  onSubmitReview,
  onUpdateReview,
  onUpdateProfile,
  onChangePassword,
  onDeleteAccount,
  onOpenAuth,
  onSignOut,
  onNavigate,
}) => {
  const { lang, t, pick, formatNumber } = useI18n();
  const [activeTab, setActiveTab] = useState<CustomerTabId>('orders');
  const [reviewModalOrder, setReviewModalOrder] = useState<OrderRecord | null>(null);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const isGuest = !session.signedIn || session.role === 'guest';

  const savedProducts = products.filter((p) => savedProductIds.includes(p.id));
  const followedMakers = makers.filter((m) => followedMakerIds.includes(m.id));
  const customerReviews = reviews.filter(
    (r) =>
      r.customerId === session.userId ||
      (session.userId === 'demo-customer' && !r.customerId && r.id === 'rev-1')
  );

  // Guest fallback screen with instant Sign In / Create Account options + local drafts
  if (isGuest) {
    return (
      <div className="max-w-5xl mx-auto px-4 md:px-6 pt-6 pb-14 space-y-8">
        <section className="bg-[#faf3e9] rounded-2xl p-6 sm:p-8 border border-[#e8e1d8] space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#ffdbc7] text-[#855230] flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]">person_outline</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-black">
            {t('customerDash.guestTitle')}
          </h1>
          <p className="text-sm text-[#444748] max-w-2xl leading-relaxed">
            {t('customerDash.guestDesc')}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenAuth('signin')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
            >
              {t('cart.signInBtn')}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#855230] hover:bg-[#693b1b] text-white font-mono text-xs font-semibold cursor-pointer"
            >
              {t('cart.createAccountBtn')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('3d-studio')}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#eee7de] hover:bg-[#e8e1d8] text-black font-mono text-xs font-semibold cursor-pointer"
            >
              {t('orders.newDesign')}
            </button>
          </div>
        </section>

        {/* Local Saved Blueprints accessible to guest */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-black">
            {t('orders.savedBlueprintsTitle', {
              count: formatNumber(savedBlueprints.length),
            })}
          </h2>
          {savedBlueprints.length === 0 ? (
            <div className="bg-[#faf3e9] rounded-xl p-8 text-center text-sm text-[#444748]">
              {t('orders.emptyBlueprints')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedBlueprints.map((bp) => (
                <div
                  key={bp.designCode}
                  className="bg-white rounded-xl p-4 border border-[#e8e1d8] shadow-xs flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[#855230] font-semibold">
                        #{bp.designCode}
                      </span>
                      <span className="text-[#444748]">
                        {resolveDynamicText(bp.savedAt, lang, t)}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-black mt-1">
                      {resolveFurnitureTitle(
                        bp.title,
                        lang,
                        bp.config?.titleLocalized
                      )}
                    </h3>
                    <p className="font-mono text-xs text-[#444748] mt-1 tabular-nums">
                      {localizeDimsSummary(bp.dimsSummary, lang)} ·{' '}
                      {resolveMaterialLabel(
                        bp.materialName,
                        lang,
                        bp.config?.materialId
                      )}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#f4ede3]">
                    <span className="font-display text-lg font-bold text-black tabular-nums">
                      ৳{formatNumber(bp.estimatedPrice)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onLoadBlueprint(bp.config)}
                      className="px-3 py-1.5 rounded-lg bg-black text-white font-mono text-xs font-semibold cursor-pointer"
                    >
                      {t('orders.open3d')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  const tabs: { id: CustomerTabId; label: string; count?: number; icon: string }[] = [
    { id: 'orders', label: t('customerDash.tabOrders'), count: orders.length, icon: 'local_shipping' },
    { id: 'designs', label: t('customerDash.tabDesigns'), count: savedBlueprints.length, icon: 'view_in_ar' },
    { id: 'saved', label: t('customerDash.tabSaved'), count: savedProducts.length, icon: 'favorite' },
    { id: 'following', label: t('customerDash.tabFollowing'), count: followedMakers.length, icon: 'storefront' },
    { id: 'quotes', label: t('customerDash.tabQuotes'), count: quoteRequests.length, icon: 'request_quote' },
    { id: 'profile', label: t('customerDash.tabProfile'), icon: 'person' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 pb-14 space-y-6">
      {/* Header Banner */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#faf3e9] rounded-2xl p-5 border border-[#e8e1d8]">
        <div>
          <span className="font-mono text-xs text-[#855230] uppercase font-semibold tracking-wider">
            {t('orders.clientEyebrow')}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl text-black font-bold tracking-tight mt-0.5">
            {t('customerDash.title')}
          </h1>
          <p className="text-xs sm:text-sm text-[#444748] mt-1">
            {t('customerDash.subtitle')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('3d-studio')}
          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">view_in_ar</span>
          <span>{t('orders.newDesign')}</span>
        </button>
      </section>

      {/* Dashboard Tab Bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl font-mono text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-black text-white shadow-xs'
                  : 'bg-[#eee7de] text-[#444748] hover:text-black'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={`px-1.5 py-0.2 rounded text-[10px] tabular-nums ${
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

      {/* TAB 1: ORDERS & 9-STAGE TRACKING */}
      {activeTab === 'orders' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-black">
              {t('orders.activeEscrowOrders', {
                count: formatNumber(orders.length),
              })}
            </h2>
            <span className="font-mono text-xs text-[#855230] font-semibold">
              {t('orders.milestoneShield')}
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="bg-[#faf3e9] rounded-xl p-8 text-center text-sm text-[#444748]">
              {t('orders.emptyOrders')}
            </div>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => {
                const releasedSum = order.milestones
                  .filter((m) => m.status === 'released')
                  .reduce((acc, m) => acc + m.amount, 0);
                const orderTitle = resolveFurnitureTitle(
                  order.title,
                  lang,
                  order.titleLocalized
                );
                const orderLocation = resolveMakerLocation(
                  order.makerLocation,
                  lang
                );
                const orderMaterial = resolveMaterialLabel(
                  order.materialName,
                  lang,
                  order.materialId
                );
                const existingReview = reviews.find((r) => r.orderId === order.id);
                const isDelivered =
                  order.productionStage === 'delivered' ||
                  order.milestones.every((m) => m.status === 'released');
                const canConfirmDelivery =
                  !isDelivered &&
                  (order.productionStage === 'ready_for_delivery' ||
                    order.milestones.filter((m) => m.status === 'released').length >= 2);

                return (
                  <article
                    key={order.id}
                    className="bg-white rounded-2xl p-5 shadow-xs border border-[#e8e1d8] space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#eee7de] shrink-0">
                          <SafeImage
                            src={order.imageUrl}
                            alt={orderTitle}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs text-[#855230] font-bold">
                              {order.id} · #{order.designCode}
                            </span>
                            <span className="font-mono text-[11px] bg-[#faf3e9] px-2 py-0.5 rounded text-[#1e1b16]">
                              {t('customerDash.qtyLabel', {
                                qty: formatNumber(order.quantity || 1),
                              })}
                            </span>
                            <span className="font-mono text-xs text-[#444748]">
                              {resolveDynamicText(order.createdAt, lang, t)}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-bold text-black mt-0.5">
                            {orderTitle}
                          </h3>
                          <p className="text-xs text-[#444748]">
                            <button
                              type="button"
                              onClick={() => onViewMakerProfile(order.makerId)}
                              className="font-semibold text-[#855230] hover:underline cursor-pointer"
                            >
                              {order.makerName}
                            </button>{' '}
                            ({orderLocation}) · {orderMaterial}
                          </p>
                          <p className="font-mono text-xs text-[#1e1b16] mt-1 tabular-nums">
                            {localizeDimsSummary(order.dimsSummary, lang)} ·{' '}
                            {t('orders.leadDays', {
                              days: formatNumber(order.leadDays),
                            })}
                          </p>
                          <p className="text-[11px] text-[#444748] mt-1">
                            {t('customerDash.deliveryTo', {
                              name: order.customerName,
                              address: order.deliveryAddress,
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-end justify-between gap-2 shrink-0">
                        <div className="text-right">
                          <span className="text-[11px] font-mono text-[#444748] block">
                            {t('orders.totalEscrow')}
                          </span>
                          <span className="font-display text-2xl font-bold text-black tabular-nums">
                            ৳ {formatNumber(order.totalAmount)}
                          </span>
                        </div>

                        {canConfirmDelivery && (
                          <button
                            type="button"
                            onClick={() => onConfirmDelivery(order.id)}
                            className="px-3 py-1.5 rounded-lg bg-[#2f4d40] hover:bg-[#012116] text-white font-mono text-xs font-semibold cursor-pointer"
                          >
                            ✓ {t('customerDash.confirmDeliveryBtn')}
                          </button>
                        )}

                        {isDelivered ? (
                          existingReview ? (
                            <div className="flex items-center gap-1.5">
                              <span className="px-2.5 py-1 rounded-lg bg-[#c8ead8] text-[#012116] font-mono text-[11px] font-semibold">
                                ✓ {t('customerDash.reviewedTag')}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setReviewModalOrder(order);
                                  setEditingReviewId(existingReview.id);
                                  setReviewRating(existingReview.rating);
                                  setReviewComment(existingReview.comment);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-[#eee7de] hover:bg-[#e8e1d8] text-black font-mono text-[11px] font-semibold cursor-pointer"
                              >
                                {t('customerDash.editReview')}
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setReviewModalOrder(order);
                                setEditingReviewId(null);
                                setReviewRating(5);
                                setReviewComment('');
                              }}
                              className="px-3 py-1.5 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
                            >
                              ★ {t('customerDash.leaveReview')}
                            </button>
                          )
                        ) : (
                          <span className="px-2.5 py-1 rounded-lg bg-[#faf3e9] border border-[#e8e1d8] text-[#747878] font-mono text-[10px]">
                            {t('customerDash.reviewNeedsDelivery')}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* 9-Stage Production Pipeline (Customer Read-Only Live Progress) */}
                    <ProductionPipeline
                      currentStage={order.productionStage}
                      editable={false}
                    />

                    {/* Escrow Financial Strip & Milestones */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
                      {order.milestones.map((ms) => (
                        <div
                          key={ms.id}
                          className="p-3 rounded-xl bg-[#f4ede3]/70 flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-start gap-2">
                            <span
                              className={`material-symbols-outlined text-[17px] shrink-0 mt-0.5 ${
                                ms.status === 'released'
                                  ? 'text-[#2f4d40]'
                                  : ms.status === 'inspecting'
                                    ? 'text-[#855230]'
                                    : 'text-[#747878]'
                              }`}
                            >
                              {ms.status === 'released'
                                ? 'check_circle'
                                : ms.status === 'inspecting'
                                  ? 'fact_check'
                                  : 'lock'}
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-black">
                                {resolveDynamicText(ms.title, lang, t)} ({formatNumber(ms.percent)}%)
                              </p>
                              <p className="text-[11px] text-[#444748]">
                                {resolveDynamicText(ms.proofNote, lang, t)}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-1">
                            <span className="font-mono text-xs font-bold text-black tabular-nums">
                              ৳{formatNumber(ms.amount)}
                            </span>
                            {ms.status === 'inspecting' ? (
                              <button
                                type="button"
                                onClick={() => onApproveMilestone(order.id, ms.id)}
                                className="px-2.5 py-1 rounded-md bg-black text-white font-mono text-[11px] font-semibold cursor-pointer"
                              >
                                {t('orders.approveRelease')}
                              </button>
                            ) : (
                              <span
                                className={`font-mono text-[11px] font-semibold uppercase ${
                                  ms.status === 'released'
                                    ? 'text-[#2f4d40]'
                                    : 'text-[#747878]'
                                }`}
                              >
                                {ms.status === 'released'
                                  ? `${t('orders.statusReleased')} (৳${formatNumber(releasedSum)})`
                                  : t('orders.statusLocked')}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: MY 3D DESIGNS */}
      {activeTab === 'designs' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-black">
              {t('orders.savedBlueprintsTitle', {
                count: formatNumber(savedBlueprints.length),
              })}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('3d-studio')}
              className="font-mono text-xs text-[#855230] font-semibold hover:underline cursor-pointer"
            >
              {t('orders.newDesign')} →
            </button>
          </div>
          {savedBlueprints.length === 0 ? (
            <div className="bg-[#faf3e9] rounded-xl p-8 text-center text-sm text-[#444748]">
              {t('orders.emptyBlueprints')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedBlueprints.map((bp) => (
                <div
                  key={bp.designCode}
                  className="bg-white rounded-xl p-4 border border-[#e8e1d8] shadow-xs flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[#855230] font-semibold">
                        #{bp.designCode}
                      </span>
                      <span className="text-[#444748]">
                        {resolveDynamicText(bp.savedAt, lang, t)}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-black mt-1">
                      {resolveFurnitureTitle(
                        bp.title,
                        lang,
                        bp.config?.titleLocalized
                      )}
                    </h3>
                    <p className="font-mono text-xs text-[#444748] mt-1 tabular-nums">
                      {localizeDimsSummary(bp.dimsSummary, lang)} ·{' '}
                      {resolveMaterialLabel(
                        bp.materialName,
                        lang,
                        bp.config?.materialId
                      )}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#f4ede3]">
                    <span className="font-display text-lg font-bold text-black tabular-nums">
                      ৳{formatNumber(bp.estimatedPrice)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onLoadBlueprint(bp.config)}
                        className="px-3 py-1.5 rounded-lg bg-[#eee7de] text-black font-mono text-xs font-semibold cursor-pointer"
                      >
                        {t('orders.open3d')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onLoadBlueprint(bp.config);
                          onNavigate('makers');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-black text-white font-mono text-xs font-semibold cursor-pointer"
                      >
                        {t('orders.getQuotes')}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: SAVED PRODUCTS */}
      {activeTab === 'saved' && (
        <section className="space-y-4">
          {savedProducts.length === 0 ? (
            <div className="bg-[#faf3e9] rounded-xl p-8 text-center text-sm text-[#444748]">
              {t('customerDash.emptySaved')}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {savedProducts.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-xl border border-[#e8e1d8] overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <div
                    onClick={() => onViewProduct(item)}
                    className="cursor-pointer"
                  >
                    <div className="aspect-[4/3] bg-[#eee7de] overflow-hidden">
                      <SafeImage
                        src={item.imageUrl}
                        alt={pick(item.imageAlt)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3.5 space-y-1">
                      <p className="text-[11px] font-mono text-[#855230]">
                        {item.makerName}
                      </p>
                      <h3 className="text-sm font-bold text-black line-clamp-1">
                        {pick(item.title)}
                      </h3>
                      <p className="font-display text-base font-bold text-black tabular-nums">
                        ৳ {formatNumber(item.startingPrice)}
                      </p>
                    </div>
                  </div>
                  <div className="p-3.5 pt-0 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="flex-1 py-2 rounded-lg bg-black text-white font-mono text-xs font-semibold cursor-pointer"
                    >
                      {t('home.addToCart')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSaveProduct(item.id)}
                      className="px-2.5 py-2 rounded-lg bg-[#ffdad6] text-[#93000a] cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        delete
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: FOLLOWING MAKERS */}
      {activeTab === 'following' && (
        <section className="space-y-5">
          {followedMakers.length === 0 ? (
            <div className="bg-[#faf3e9] rounded-xl p-8 text-center text-sm text-[#444748]">
              {t('customerDash.emptyFollowing')}
            </div>
          ) : (
            followedMakers.map((maker) => {
              const mProducts = products
                .filter((p) => p.makerId === maker.id && p.available !== false)
                .slice(0, 4);
              const makerStats = getMakerReviewStats(maker, reviews);
              return (
                <div
                  key={maker.id}
                  className="bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#eee7de]">
                        <SafeImage
                          src={maker.avatarUrl}
                          alt={maker.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-black">
                          {maker.name}
                        </h3>
                        <p className="text-xs text-[#444748]">
                          {pick(maker.location)} · ★ {makerStats.rating.toFixed(1)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleFollowMaker(maker.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#eee7de] text-black font-mono text-xs font-semibold cursor-pointer"
                      >
                        {t('makers.following')}
                      </button>
                      <button
                        type="button"
                        onClick={() => onViewMakerProfile(maker.id)}
                        className="px-3 py-1.5 rounded-lg bg-black text-white font-mono text-xs font-semibold cursor-pointer"
                      >
                        {t('makers.viewProfile')}
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {mProducts.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onViewProduct(p)}
                        className="p-2 rounded-xl bg-[#faf3e9] hover:bg-[#eee7de] text-left transition-colors cursor-pointer"
                      >
                        <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#eee7de] mb-1.5">
                          <SafeImage
                            src={p.imageUrl}
                            alt={pick(p.title)}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="text-xs font-bold text-black truncate">
                          {pick(p.title)}
                        </p>
                        <p className="font-mono text-xs text-[#855230] font-semibold tabular-nums">
                          ৳ {formatNumber(p.startingPrice)}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </section>
      )}

      {/* TAB 5: QUOTES & MESSAGES */}
      {activeTab === 'quotes' && (
        <section className="space-y-3">
          {quoteRequests.length === 0 ? (
            <div className="bg-[#faf3e9] rounded-xl p-8 text-center text-sm text-[#444748]">
              {t('customerDash.emptyQuotes')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quoteRequests.map((q) => (
                <div
                  key={q.id}
                  className="bg-white rounded-xl p-4 border border-[#e8e1d8] space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#855230] font-bold">
                      {q.id} · #{q.designCode}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-semibold ${
                        q.status === 'quoted' || q.status === 'accepted'
                          ? 'bg-[#c8ead8] text-[#012116]'
                          : 'bg-[#ffdbc7] text-[#855230]'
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
                      {q.makerName} · {localizeDimsSummary(q.dimsSummary, lang)}
                    </p>
                  </div>
                  <p className="text-xs text-[#1e1b16] bg-[#faf3e9] p-2.5 rounded-lg">
                    “{q.message}”
                  </p>
                  {q.makerReply && (
                    <div className="p-2.5 rounded-lg bg-[#c8ead8]/40 border border-[#adcebd] space-y-1">
                      <p className="text-xs text-[#012116] font-medium">
                        {q.makerName}: “{q.makerReply}”
                      </p>
                      {q.quotedPrice && (
                        <div className="flex items-center justify-between pt-1">
                          <span className="font-mono text-sm font-bold text-black tabular-nums">
                            ৳ {formatNumber(q.quotedPrice)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAcceptQuote(q)}
                            className="px-3 py-1.5 rounded-lg bg-black text-white font-mono text-xs font-semibold cursor-pointer"
                          >
                            {t('home.addToCart')}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 6: ACCOUNT SETTINGS & VERIFIED REVIEWS */}
      {activeTab === 'profile' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <AccountSettingsPanel
              session={session}
              onUpdateProfile={onUpdateProfile}
              onChangePassword={onChangePassword}
              onDeleteAccount={onDeleteAccount}
              onSignOut={onSignOut}
            />
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-3">
            <h3 className="font-display text-lg font-bold text-black">
              {t('makers.reviewsTitle')} ({formatNumber(customerReviews.length)})
            </h3>
            {customerReviews.length === 0 ? (
              <p className="text-xs text-[#444748] bg-[#faf3e9] rounded-xl p-4">
                {t('customerDash.noReviewsYet')}
              </p>
            ) : (
              <div className="space-y-2.5">
                {customerReviews.map((r) => (
                  <div key={r.id} className="p-3.5 rounded-xl bg-[#faf3e9] space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="font-bold text-black">{r.customerName}</span>
                      <span className="text-[#855230] font-semibold">★ {r.rating.toFixed(1)}</span>
                    </div>
                    <p className="text-xs text-[#444748] leading-relaxed">{r.comment}</p>
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#2f4d40]">
                      <span>✓ {t('customerDash.verifiedPurchaseBadge')}</span>
                      <span>{r.createdAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Write / Edit Review Modal */}
      {reviewModalOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          onClick={() => {
            setReviewModalOrder(null);
            setEditingReviewId(null);
          }}
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!reviewComment.trim()) return;
              if (editingReviewId) {
                onUpdateReview(editingReviewId, reviewRating, reviewComment.trim());
              } else {
                onSubmitReview(reviewModalOrder, reviewRating, reviewComment.trim());
              }
              setReviewModalOrder(null);
              setEditingReviewId(null);
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#fff8f1] rounded-2xl p-5 shadow-2xl space-y-4 border border-[#e8e1d8]"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-black">
                {t('customerDash.reviewModalTitle', {
                  title: resolveFurnitureTitle(
                    reviewModalOrder.title,
                    lang,
                    reviewModalOrder.titleLocalized
                  ),
                })}
              </h3>
              <button
                type="button"
                onClick={() => setReviewModalOrder(null)}
                className="w-8 h-8 rounded-full bg-[#eee7de] flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-xs font-semibold text-[#444748] block">
                {t('customerDash.reviewRating')}
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className={`w-9 h-9 rounded-lg font-mono text-sm font-bold cursor-pointer ${
                      reviewRating >= star
                        ? 'bg-[#855230] text-white'
                        : 'bg-[#eee7de] text-[#444748]'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={3}
              required
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder={t('customerDash.reviewCommentPlaceholder')}
              className="w-full rounded-xl bg-white border border-[#e8e1d8] p-3 text-sm text-[#1e1b16] focus:outline-none focus:ring-2 focus:ring-black"
            />

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-black text-white font-mono text-xs font-semibold cursor-pointer"
            >
              {t('customerDash.submitReview')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
