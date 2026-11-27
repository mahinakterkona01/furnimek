import React from 'react';
import { COPY } from '../data/furnimekData';
import { AppTab, Language } from '../types';

interface BottomNavProps {
  activeTab: AppTab;
  onNavigate: (tab: AppTab) => void;
  lang: Language;
  orderCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onNavigate,
  lang,
  orderCount,
}) => {
  const t = COPY[lang];

  const items: { id: AppTab; label: string; icon: string; isCenter?: boolean }[] = [
    { id: 'home', label: t.navHome, icon: 'cottage' },
    { id: 'catalog', label: t.navCatalog, icon: 'chair' },
    { id: '3d-studio', label: t.navStudio, icon: 'view_in_ar', isCenter: true },
    { id: 'makers', label: t.navMakers, icon: 'carpenter' },
    { id: 'orders', label: t.navOrders, icon: 'inventory_2' },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe bg-[#fff8f1]/95 border-t border-[#e8e1d8]/80 shadow-[0_-2px_12px_rgba(26,26,26,0.04)]"
    >
      <div className="flex justify-around items-center h-16 px-1 max-w-lg mx-auto">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          if (item.isCenter) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] px-1 transition-colors cursor-pointer ${
                  isActive ? 'text-[#855230] font-semibold' : 'text-[#444748] hover:text-black'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center mb-0.5 shadow-[0_2px_8px_rgba(0,0,0,0.16)] transition-transform active:scale-95 ${
                    isActive ? 'bg-[#855230] text-white' : 'bg-black text-[#fff8f1]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {item.icon}
                  </span>
                </div>
                <span className="text-[10px] tracking-normal whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] px-1 transition-colors cursor-pointer ${
                isActive ? 'text-[#855230] font-semibold' : 'text-[#444748] hover:text-black'
              }`}
            >
              <span
                className="material-symbols-outlined text-[22px] transition-transform active:scale-95"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              {item.id === 'orders' && orderCount > 0 && (
                <span className="absolute top-1.5 right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#855230] text-white text-[10px] font-mono font-semibold flex items-center justify-center tabular-nums">
                  {orderCount}
                </span>
              )}
              <span className="text-[10px] tracking-normal whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
