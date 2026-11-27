import React from 'react';
import { BRAND_LOGO_URL } from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import { TranslationKey } from '../i18n/translations';
import { AppTab, UserSession } from '../types';
import { getUserInitials } from '../utils/authStore';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeTab: AppTab;
  onNavigate: (tab: AppTab) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onSignOut: () => void;
  cartCount: number;
  session: UserSession;
}

const TAB_LABEL_KEYS: Record<AppTab, TranslationKey> = {
  home: 'nav.home',
  catalog: 'nav.catalog',
  '3d-studio': 'nav.studio',
  makers: 'nav.makers',
  orders: 'nav.dashboard',
  'maker-dashboard': 'nav.makerStudio',
  signin: 'nav.signin',
};

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onNavigate,
  onOpenSearch,
  onOpenCart,
  onOpenAuth,
  onSignOut,
  cartCount,
  session,
}) => {
  const { lang, setLang, t, formatNumber } = useI18n();

  const isGuest = !session.signedIn || session.role === 'guest';
  const isMaker = session.signedIn && session.role === 'maker';
  const isCustomer = session.signedIn && session.role === 'customer';

  const desktopLinks: { id: AppTab; label: string }[] = [
    { id: 'home', label: t('nav.home') },
    { id: 'catalog', label: t('nav.catalog') },
    { id: '3d-studio', label: t('nav.studio') },
    { id: 'makers', label: t('nav.makers') },
    ...(isCustomer ? [{ id: 'orders' as AppTab, label: t('nav.dashboard') }] : []),
    ...(isMaker ? [{ id: 'maker-dashboard' as AppTab, label: t('nav.makerStudio') }] : []),
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fff8f1]/95 border-b border-[#e8e1d8]/70 shadow-[0_1px_8px_rgba(0,0,0,0.03)] pt-safe">
      <div className="max-w-7xl mx-auto h-16 px-3 sm:px-4 md:px-6 flex items-center justify-between gap-2 md:gap-6">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black cursor-pointer shrink-0"
        >
          <SafeImage
            src={BRAND_LOGO_URL}
            alt={t('header.logoAlt')}
            className="h-8 w-8 rounded-lg object-contain shrink-0"
          />
          <div className="flex flex-col min-w-0">
            <span className="font-display text-lg md:text-xl text-black tracking-tight font-bold whitespace-nowrap leading-tight">
              FurniMek
            </span>
            <span className="md:hidden text-[10px] font-semibold text-[#855230] uppercase tracking-widest whitespace-nowrap leading-tight">
              {t(TAB_LABEL_KEYS[activeTab])}
            </span>
          </div>
        </button>

        {/* Desktop Center Navigation */}
        <nav
          aria-label={t('nav.primaryAria')}
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium"
        >
          {desktopLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-black font-semibold border-[#855230]'
                    : 'text-[#444748] border-transparent hover:text-black'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls Zone */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Search */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t('header.searchAria')}
            className="min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center rounded-lg text-[#444748] hover:text-black hover:bg-[#eee7de] transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t('header.toggleLangAria')}
            className="min-h-[36px] px-1 flex items-center justify-center font-mono text-xs text-[#444748] whitespace-nowrap shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-1 py-1 rounded transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'text-black font-bold underline underline-offset-4 decoration-[#855230]'
                  : 'hover:text-black'
              }`}
            >
              EN
            </button>
            <span className="text-[#c4c7c7] mx-0.5" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setLang('bn')}
              aria-pressed={lang === 'bn'}
              className={`px-1 py-1 rounded transition-colors cursor-pointer ${
                lang === 'bn'
                  ? 'text-black font-bold underline underline-offset-4 decoration-[#855230]'
                  : 'hover:text-black'
              }`}
            >
              বাংলা
            </button>
          </div>

          {/* Cart Button (for Guests & Customers) */}
          {!isMaker && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={t('header.cartAria')}
              className="relative min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center rounded-lg text-[#444748] hover:text-black hover:bg-[#eee7de] transition-colors cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#855230] text-white text-[10px] font-mono font-bold flex items-center justify-center tabular-nums">
                  {formatNumber(cartCount)}
                </span>
              )}
            </button>
          )}

          {/* Guest Explicit Auth CTAs (No fake signed-in user!) */}
          {isGuest && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenAuth('signin')}
                className="px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold text-[#1e1b16] hover:bg-[#eee7de] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t('header.signIn')}
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="px-2.5 sm:px-3.5 py-1.5 min-h-[36px] rounded-lg bg-black hover:bg-[#1c1b1b] text-white text-xs font-semibold transition-colors whitespace-nowrap shadow-xs cursor-pointer"
              >
                {t('header.getStarted')}
              </button>
            </div>
          )}

          {/* Authenticated Customer Controls */}
          {isCustomer && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('orders')}
                title={t('header.signedInAs', { name: session.name })}
                className="flex items-center gap-1.5 px-2 py-1 min-h-[36px] rounded-full bg-[#faf3e9] hover:bg-[#eee7de] border border-[#e8e1d8] transition-colors cursor-pointer"
              >
                {session.avatarUrl ? (
                  <SafeImage
                    src={session.avatarUrl}
                    alt={t('header.accountProfileAlt')}
                    className="w-6 h-6 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <span className="w-6 h-6 rounded-full bg-[#855230] text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    {getUserInitials(session.name)}
                  </span>
                )}
                <span className="hidden lg:inline text-xs font-semibold text-black max-w-[100px] truncate">
                  {session.name}
                </span>
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="px-2.5 py-1.5 min-h-[36px] rounded-lg bg-[#eee7de] hover:bg-[#e8e1d8] text-xs font-semibold text-[#1e1b16] whitespace-nowrap cursor-pointer"
              >
                {t('header.signOut')}
              </button>
            </div>
          )}

          {/* Authenticated Maker Controls + View Marketplace Preview */}
          {isMaker && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onNavigate(activeTab === 'maker-dashboard' ? 'home' : 'maker-dashboard')
                }
                className="px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-lg bg-[#855230] hover:bg-[#693b1b] text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap cursor-pointer shadow-xs"
              >
                <span className="material-symbols-outlined text-[15px]">
                  {activeTab === 'maker-dashboard' ? 'storefront' : 'dashboard'}
                </span>
                <span>
                  {activeTab === 'maker-dashboard'
                    ? t('header.viewMarketplace')
                    : t('header.backToMakerStudio')}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('maker-dashboard')}
                title={t('header.signedInAs', { name: session.name })}
                className="hidden sm:flex items-center gap-1.5 px-2 py-1 min-h-[36px] rounded-full bg-[#faf3e9] border border-[#e8e1d8] cursor-pointer"
              >
                {session.avatarUrl ? (
                  <SafeImage
                    src={session.avatarUrl}
                    alt={t('header.accountProfileAlt')}
                    className="w-6 h-6 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <span className="w-6 h-6 rounded-full bg-[#855230] text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    {getUserInitials(session.name)}
                  </span>
                )}
                <span className="hidden lg:inline text-xs font-semibold text-black max-w-[110px] truncate">
                  {session.name}
                </span>
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="px-2 py-1.5 min-h-[36px] rounded-lg bg-[#eee7de] hover:bg-[#e8e1d8] text-xs font-semibold text-[#1e1b16] whitespace-nowrap cursor-pointer"
              >
                {t('header.signOut')}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Subtle banner when Maker previews customer-facing marketplace */}
      {isMaker && activeTab !== 'maker-dashboard' && activeTab !== 'signin' && (
        <div className="bg-[#eee7de] border-t border-[#e8e1d8] px-4 py-1.5 text-center flex flex-wrap items-center justify-center gap-3 text-xs">
          <span className="text-[#1e1b16] font-medium">
            {t('header.makerPreviewBanner')}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('maker-dashboard')}
            className="font-mono font-bold text-[#855230] hover:underline cursor-pointer"
          >
            {t('header.backToMakerStudio')} →
          </button>
        </div>
      )}
    </header>
  );
};
