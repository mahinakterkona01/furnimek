import React from 'react';
import { BRAND_LOGO_URL, COPY, PROFILE_AVATAR_URL } from '../data/furnimekData';
import { AppTab, Language, UserRole, UserSession } from '../types';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeTab: AppTab;
  onNavigate: (tab: AppTab) => void;
  lang: Language;
  onToggleLang: () => void;
  role: UserRole;
  onToggleRole: () => void;
  onOpenSearch: () => void;
  session: UserSession;
}

const TAB_LABELS: Record<AppTab, string> = {
  home: 'Home',
  catalog: 'Catalog',
  '3d-studio': '3D Studio',
  makers: 'Makers',
  orders: 'Orders',
  signin: 'Portal',
};

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onNavigate,
  lang,
  onToggleLang,
  role,
  onToggleRole,
  onOpenSearch,
  session,
}) => {
  const t = COPY[lang];

  const desktopLinks: { id: AppTab; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'catalog', label: t.navCatalog },
    { id: '3d-studio', label: t.navStudio },
    { id: 'makers', label: t.navMakers },
    { id: 'orders', label: t.navOrders },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fff8f1]/95 border-b border-[#e8e1d8]/70 shadow-[0_1px_8px_rgba(0,0,0,0.03)] pt-safe">
      <div className="max-w-7xl mx-auto h-16 px-4 md:px-6 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black cursor-pointer shrink-0"
        >
          <SafeImage
            src={BRAND_LOGO_URL}
            alt="FurniMek Logo"
            className="h-8 w-8 rounded-lg object-contain shrink-0"
          />
          <div className="flex flex-col min-w-0">
            <span className="font-display text-lg md:text-xl text-black tracking-tight font-bold whitespace-nowrap leading-tight">
              FurniMek
            </span>
            <span className="md:hidden text-[10px] font-semibold text-[#855230] uppercase tracking-widest whitespace-nowrap leading-tight">
              {TAB_LABELS[activeTab]}
            </span>
          </div>
        </button>

        {/* Desktop Center Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium"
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
        <div className="flex items-center gap-1.5 md:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle Language"
            className="min-h-[40px] px-2 flex items-center justify-center font-mono text-xs text-[#444748] hover:text-black transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className={lang === 'en' ? 'text-black font-semibold' : ''}>
              EN
            </span>
            <span className="text-[#c4c7c7] mx-1">|</span>
            <span className={lang === 'bn' ? 'text-black font-semibold' : ''}>
              বাংলা
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search Furniture & Makers"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#444748] hover:text-black hover:bg-[#eee7de] transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>

          <button
            type="button"
            onClick={onToggleRole}
            aria-label="Switch Client or Maker Role"
            className="min-h-[40px] px-2.5 py-1.5 flex items-center gap-1 rounded-lg bg-[#eee7de] text-black hover:bg-[#e8e1d8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px] text-[#855230]">
              swap_horiz
            </span>
            <span className="font-mono text-xs font-medium">
              {role === 'client' ? 'Client' : 'Maker'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('signin')}
            aria-label={session.signedIn ? 'Account Portal' : 'Sign In'}
            title={session.signedIn ? `Signed in as ${session.name}` : 'Sign In / Access Portal'}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full cursor-pointer shrink-0 relative"
          >
            <SafeImage
              src={session.avatarUrl || PROFILE_AVATAR_URL}
              alt="Account Profile"
              className={`w-8 h-8 rounded-full object-cover ring-2 transition-all ${
                activeTab === 'signin'
                  ? 'ring-black'
                  : session.signedIn
                    ? 'ring-[#855230]/50'
                    : 'ring-[#c4c7c7]'
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
};
