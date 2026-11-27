import React, { useEffect, useState } from 'react';
import { resolveFurnitureTitle, resolveMaterialLabel } from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import { AppTab, CartItem, DeliveryInfo, UserSession } from '../types';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  session: UserSession;
  initialStep?: 'cart' | 'checkout';
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onRequireAuth: (mode: 'signin' | 'signup') => void;
  onPlaceOrder: (delivery: DeliveryInfo) => string[];
  onNavigate: (tab: AppTab) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  session,
  initialStep = 'cart',
  onClose,
  onUpdateQty,
  onRemoveItem,
  onRequireAuth,
  onPlaceOrder,
  onNavigate,
}) => {
  const { lang, t, formatNumber } = useI18n();
  const [step, setStep] = useState<'cart' | 'auth_gate' | 'checkout' | 'confirmed'>('cart');
  const [fullName, setFullName] = useState(session.name && !session.isGuest ? session.name : '');
  const [phone, setPhone] = useState(session.phoneOrEmail || '');
  const [city, setCity] = useState(session.city || 'Dhaka');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errorKey, setErrorKey] = useState<'cart.errMissingFields' | null>(null);
  const [createdOrderIds, setCreatedOrderIds] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep === 'checkout' && session.signedIn && session.role === 'customer' ? 'checkout' : 'cart');
      setErrorKey(null);
      if (session.signedIn && !session.isGuest) {
        setFullName((prev) => prev || session.name);
        setPhone((prev) => prev || session.phoneOrEmail);
      }
    }
  }, [isOpen, initialStep, session]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutClick = () => {
    if (!session.signedIn || session.role === 'guest') {
      setStep('auth_gate');
      return;
    }
    if (session.role === 'maker') {
      setStep('auth_gate');
      return;
    }
    setStep('checkout');
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      setErrorKey('cart.errMissingFields');
      return;
    }
    setErrorKey(null);
    const ids = onPlaceOrder({
      fullName: fullName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      notes: notes.trim(),
    });
    setCreatedOrderIds(ids);
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t('cart.title', { count: formatNumber(totalCount) })}
    >
      <div
        className="w-full max-w-md bg-[#fff8f1] h-full shadow-2xl flex flex-col border-l border-[#e8e1d8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-[#faf3e9] border-b border-[#e8e1d8] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#855230] text-[22px]">
              shopping_bag
            </span>
            <h2 className="font-display text-lg font-bold text-black">
              {t('cart.title', { count: formatNumber(totalCount) })}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="w-9 h-9 rounded-full bg-[#eee7de] flex items-center justify-center text-[#1e1b16] hover:bg-[#e8e1d8] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {step === 'confirmed' ? (
            <div className="bg-white rounded-2xl p-6 text-center space-y-4 border border-[#adcebd]">
              <div className="w-14 h-14 rounded-full bg-[#c8ead8] text-[#012116] mx-auto flex items-center justify-center">
                <span className="material-symbols-outlined text-[30px]">check_circle</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-black">
                {t('cart.confirmedTitle')}
              </h3>
              <p className="text-sm text-[#444748]">
                {t('cart.confirmedDesc', { orderId: createdOrderIds.join(', ') })}
              </p>
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('orders');
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
                >
                  {t('cart.trackOrdersBtn')}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#eee7de] text-[#1e1b16] font-mono text-xs font-semibold cursor-pointer"
                >
                  {t('cart.continueShopping')}
                </button>
              </div>
            </div>
          ) : step === 'auth_gate' ? (
            <div className="bg-white rounded-2xl p-6 space-y-4 border border-[#e8e1d8] shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#ffdbc7] text-[#855230] flex items-center justify-center">
                <span className="material-symbols-outlined text-[26px]">lock_person</span>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-bold text-black">
                  {t('cart.signInTitle')}
                </h3>
                <p className="text-sm text-[#444748] leading-relaxed">
                  {session.role === 'maker'
                    ? t('cart.makerAccountNotice')
                    : t('cart.signInDesc')}
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequireAuth('signin');
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
                >
                  {t('cart.signInBtn')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequireAuth('signup');
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-[#855230] hover:bg-[#693b1b] text-white font-mono text-xs font-semibold cursor-pointer"
                >
                  {t('cart.createAccountBtn')}
                </button>
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="w-full py-2 px-4 rounded-xl bg-[#faf3e9] text-[#444748] font-mono text-xs font-semibold cursor-pointer"
                >
                  {t('cart.backToCart')}
                </button>
              </div>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-black">
                  {t('cart.checkoutTitle')}
                </h3>
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="font-mono text-xs text-[#855230] font-semibold hover:underline cursor-pointer"
                >
                  {t('cart.backToCart')}
                </button>
              </div>

              {errorKey && (
                <div className="p-3 rounded-lg bg-[#ffdad6] text-[#93000a] text-xs font-medium">
                  {t(errorKey)}
                </div>
              )}

              <div className="space-y-1">
                <label className="block font-mono text-[11px] font-semibold uppercase text-[#444748]">
                  {t('cart.deliveryName')}
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2.5 text-sm text-[#1e1b16] focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-mono text-[11px] font-semibold uppercase text-[#444748]">
                    {t('cart.deliveryPhone')}
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1712 345678"
                    className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2.5 text-sm text-[#1e1b16] focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-mono text-[11px] font-semibold uppercase text-[#444748]">
                    {t('cart.deliveryCity')}
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Banani, Dhaka"
                    className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2.5 text-sm text-[#1e1b16] focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-mono text-[11px] font-semibold uppercase text-[#444748]">
                  {t('cart.deliveryAddress')}
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House 18, Road 7, Apt 4B"
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2.5 text-sm text-[#1e1b16] focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-mono text-[11px] font-semibold uppercase text-[#444748]">
                  {t('cart.deliveryNotes')}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm text-[#1e1b16] focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center space-y-3 border border-[#e8e1d8]">
              <span className="material-symbols-outlined text-[40px] text-[#855230]">
                shopping_bag
              </span>
              <h3 className="font-display text-lg font-bold text-black">
                {t('cart.emptyTitle')}
              </h3>
              <p className="text-xs text-[#444748] leading-relaxed">
                {t('cart.emptyDesc')}
              </p>
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('catalog');
                  }}
                  className="px-4 py-2 rounded-lg bg-black text-white font-mono text-xs font-semibold cursor-pointer"
                >
                  {t('cart.browseCatalogBtn')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('3d-studio');
                  }}
                  className="px-4 py-2 rounded-lg bg-[#eee7de] text-black font-mono text-xs font-semibold cursor-pointer"
                >
                  {t('cart.openStudioBtn')}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => {
                const title = resolveFurnitureTitle(
                  item.title,
                  lang,
                  item.titleLocalized
                );
                const matLabel = resolveMaterialLabel(
                  item.materialName,
                  lang,
                  item.materialId
                );

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-3 border border-[#e8e1d8] flex gap-3"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#eee7de] shrink-0">
                      <SafeImage
                        src={item.imageUrl}
                        alt={title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-bold text-black truncate">
                            {title}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={t('cart.remove')}
                            className="text-[#747878] hover:text-[#ba1a1a] cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[17px]">
                              delete
                            </span>
                          </button>
                        </div>
                        <p className="text-[11px] text-[#444748] truncate">
                          {item.makerName} · {matLabel}
                        </p>
                        <p className="font-mono text-[11px] text-[#855230] tabular-nums">
                          {formatNumber(item.width)}×{formatNumber(item.height)}×{formatNumber(item.depth)} {t('common.cm')}
                          {item.isCustom3D ? ` · ${t('cart.custom3dTag')}` : ''}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-1.5 bg-[#faf3e9] rounded-lg px-1.5 py-0.5 border border-[#e8e1d8]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="w-6 h-6 flex items-center justify-center text-black hover:bg-[#eee7de] rounded cursor-pointer font-bold"
                          >
                            -
                          </button>
                          <span className="font-mono text-xs font-semibold px-1 tabular-nums">
                            {formatNumber(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="w-6 h-6 flex items-center justify-center text-black hover:bg-[#eee7de] rounded cursor-pointer font-bold"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-mono text-sm font-bold text-black tabular-nums">
                          ৳ {formatNumber(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {items.length > 0 && (step === 'cart' || step === 'checkout') && (
          <div className="p-4 bg-[#faf3e9] border-t border-[#e8e1d8] space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#444748]">
                <span>{t('cart.subtotal')}</span>
                <span className="font-mono font-semibold text-black tabular-nums">
                  ৳ {formatNumber(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#444748]">
                <span>{t('cart.whiteGlove')}</span>
                <span className="font-mono text-[#2f4d40] font-semibold">
                  {t('cart.included')}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-black pt-1.5 border-t border-[#e8e1d8]">
                <span>{t('cart.total')}</span>
                <span className="font-display text-lg tabular-nums">
                  ৳ {formatNumber(subtotal)}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={handleCheckoutClick}
                className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span>{t('cart.checkoutBtn')}</span>
                <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-[#855230] hover:bg-[#693b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>{t('cart.confirmOrderBtn')}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
