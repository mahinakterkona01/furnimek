import { useCallback, useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import {
  BLUEPRINT_THUMB_URL,
  CATALOG_ITEMS,
  DEFAULT_STUDIO_CONFIG,
  INITIAL_ORDERS,
  INITIAL_SAVED_BLUEPRINTS,
  MATERIAL_OPTIONS,
  PROFILE_AVATAR_URL,
} from './data/furnimekData';
import { CatalogScreen } from './screens/CatalogScreen';
import { HomeScreen } from './screens/HomeScreen';
import { MakersScreen } from './screens/MakersScreen';
import { OrdersScreen } from './screens/OrdersScreen';
import { SignInScreen } from './screens/SignInScreen';
import { Studio3DScreen } from './screens/Studio3DScreen';
import {
  AppTab,
  CatalogItem,
  Language,
  MakerProposal,
  OrderRecord,
  RoomFilter,
  SavedBlueprint,
  StudioConfig,
  UserSession,
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [lang, setLang] = useState<Language>('en');
  const [catalogRoomFilter, setCatalogRoomFilter] = useState<RoomFilter>('all');
  const [searchOpen, setSearchOpen] = useState(false);

  const [studioConfig, setStudioConfig] = useState<StudioConfig>(
    DEFAULT_STUDIO_CONFIG
  );

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem('furnimek_orders_v1');
      if (raw) return JSON.parse(raw) as OrderRecord[];
    } catch {
      // ignore storage errors
    }
    return INITIAL_ORDERS;
  });

  const [savedBlueprints, setSavedBlueprints] = useState<SavedBlueprint[]>(
    () => {
      try {
        const raw = localStorage.getItem('furnimek_blueprints_v1');
        if (raw) return JSON.parse(raw) as SavedBlueprint[];
      } catch {
        // ignore storage errors
      }
      return INITIAL_SAVED_BLUEPRINTS;
    }
  );

  const [session, setSession] = useState<UserSession>({
    signedIn: false,
    name: 'Guest Designer',
    phoneOrEmail: '',
    role: 'client',
    avatarUrl: PROFILE_AVATAR_URL,
  });

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 3500);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    try {
      localStorage.setItem('furnimek_orders_v1', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'furnimek_blueprints_v1',
        JSON.stringify(savedBlueprints)
      );
    } catch {
      // ignore
    }
  }, [savedBlueprints]);

  const navigateTo = useCallback((tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenInStudio = useCallback(
    (partial: Partial<StudioConfig>) => {
      setStudioConfig((prev) => ({
        ...prev,
        ...partial,
        designCode:
          partial.designCode ||
          `FMK-${Math.floor(10 + Math.random() * 89)}A${Math.floor(1 + Math.random() * 9)}`,
        doorsOpen: false,
      }));
      navigateTo('3d-studio');
    },
    [navigateTo]
  );

  const handleCustomizeCatalogItem = useCallback(
    (item: CatalogItem) => {
      setStudioConfig((prev) => ({
        ...prev,
        designCode: `FMK-${item.id.slice(0, 3).toUpperCase()}8`,
        furnitureType: item.category,
        title: item.title,
        width: item.defaultDims.width,
        height: item.defaultDims.height,
        depth: item.defaultDims.depth,
        materialId: item.materialId,
        doorsOpen: false,
      }));
      navigateTo('3d-studio');
    },
    [navigateTo]
  );

  const handleSaveBlueprint = useCallback(
    (estimatedPrice: number) => {
      const mat =
        MATERIAL_OPTIONS.find((m) => m.id === studioConfig.materialId) ||
        MATERIAL_OPTIONS[0];
      const entry: SavedBlueprint = {
        designCode: studioConfig.designCode,
        title: studioConfig.title,
        furnitureType: studioConfig.furnitureType,
        dimsSummary: `${studioConfig.width} × ${studioConfig.height} × ${studioConfig.depth} cm`,
        materialName: mat.name,
        estimatedPrice,
        savedAt: 'Just now',
        config: { ...studioConfig },
      };
      setSavedBlueprints((prev) => {
        const filtered = prev.filter(
          (b) => b.designCode !== studioConfig.designCode
        );
        return [entry, ...filtered];
      });
      showToast(`Saved blueprint #${studioConfig.designCode} to Orders`);
    },
    [studioConfig, showToast]
  );

  const handleRequestQuotes = useCallback(() => {
    showToast(
      `Brief #${studioConfig.designCode} dispatched to 3 verified Dhaka & Ctg guilds`
    );
    navigateTo('makers');
  }, [studioConfig.designCode, navigateTo, showToast]);

  const handleBookMaker = useCallback(
    (maker: MakerProposal, quoteAmount: number) => {
      const mat =
        MATERIAL_OPTIONS.find((m) => m.id === studioConfig.materialId) ||
        MATERIAL_OPTIONS[0];
      const matchedCatalog = CATALOG_ITEMS.find(
        (c) => c.category === studioConfig.furnitureType
      );
      const m1 = Math.round(quoteAmount * 0.3);
      const m2 = Math.round(quoteAmount * 0.4);
      const m3 = quoteAmount - m1 - m2;

      const newOrder: OrderRecord = {
        id: `ORD-2026-${Math.floor(500 + Math.random() * 499)}`,
        designCode: studioConfig.designCode,
        title: studioConfig.title,
        makerName: maker.name,
        makerLocation: maker.location,
        totalAmount: quoteAmount,
        leadDays: maker.leadDays,
        createdAt: 'Today',
        stageLabel: 'Stage 1 · Timber Sourcing & Moisture QA',
        dimsSummary: `W ${studioConfig.width} × D ${studioConfig.depth} × H ${studioConfig.height} cm`,
        materialName: mat.name,
        imageUrl: matchedCatalog?.imageUrl || BLUEPRINT_THUMB_URL,
        milestones: [
          {
            id: 'm1',
            title: 'Timber Sourcing & Moisture Check',
            percent: 30,
            amount: m1,
            status: 'inspecting',
            proofNote:
              'Escrow funded · Awaiting workshop timber moisture calibration photos',
          },
          {
            id: 'm2',
            title: 'Joinery & Frame Assembly',
            percent: 40,
            amount: m2,
            status: 'locked',
            proofNote: 'Unlocks automatically after Stage 1 sign-off',
          },
          {
            id: 'm3',
            title: 'Finishing & Doorstep Installation',
            percent: 30,
            amount: m3,
            status: 'locked',
            proofNote: 'Released strictly on final inspection pass',
          },
        ],
      };

      setOrders((prev) => [newOrder, ...prev]);
      showToast(
        `Locked in with ${maker.name} (৳${quoteAmount.toLocaleString()}). Escrow schedule created!`
      );
      navigateTo('orders');
    },
    [studioConfig, navigateTo, showToast]
  );

  const handleApproveMilestone = useCallback(
    (orderId: string, milestoneId: string) => {
      setOrders((prev) =>
        prev.map((order) => {
          if (order.id !== orderId) return order;
          let unlockNext = false;
          const nextMilestones = order.milestones.map((ms) => {
            if (ms.id === milestoneId && ms.status === 'inspecting') {
              unlockNext = true;
              return {
                ...ms,
                status: 'released' as const,
                proofNote: 'Verified & released by client',
              };
            }
            if (unlockNext && ms.status === 'locked') {
              unlockNext = false;
              return {
                ...ms,
                status: 'inspecting' as const,
                proofNote: 'Active stage · Workshop uploading inspection photos',
              };
            }
            return ms;
          });

          const activeIdx = nextMilestones.findIndex(
            (m) => m.status === 'inspecting'
          );
          const stageLabel =
            activeIdx === -1
              ? 'Completed · All Milestones Released'
              : `Stage ${activeIdx + 1} · ${nextMilestones[activeIdx].title}`;

          return {
            ...order,
            stageLabel,
            milestones: nextMilestones,
          };
        })
      );
      showToast('Escrow milestone approved and released to workshop');
    },
    [showToast]
  );

  const handleToggleRole = useCallback(() => {
    setSession((prev) => {
      const nextRole = prev.role === 'client' ? 'maker' : 'client';
      showToast(
        nextRole === 'maker'
          ? 'Switched to Artisan / Maker Portal view'
          : 'Switched to Client Designer view'
      );
      return { ...prev, role: nextRole };
    });
  }, [showToast]);

  const handleQuickLoadBlueprint = useCallback(
    (code: string) => {
      const found = savedBlueprints.find((b) => b.designCode === code);
      if (found) {
        setStudioConfig(found.config);
      } else {
        setStudioConfig(DEFAULT_STUDIO_CONFIG);
      }
      showToast(`Loaded parametric blueprint #${code}`);
      navigateTo('3d-studio');
    },
    [savedBlueprints, navigateTo, showToast]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#fff8f1] text-[#1e1b16]">
      <Header
        activeTab={activeTab}
        onNavigate={navigateTo}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'bn' : 'en'))}
        role={session.role}
        onToggleRole={handleToggleRole}
        onOpenSearch={() => setSearchOpen(true)}
        session={session}
      />

      <main className="flex-1 pt-16 pb-20 md:pb-10">
        {activeTab === 'home' && (
          <HomeScreen
            lang={lang}
            onNavigate={navigateTo}
            onOpenInStudio={handleOpenInStudio}
            onExploreCategory={(room) => {
              setCatalogRoomFilter(room);
              navigateTo('catalog');
            }}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogScreen
            key={catalogRoomFilter}
            initialRoom={catalogRoomFilter}
            onCustomizeIn3D={handleCustomizeCatalogItem}
            onLaunchCustomSpec={handleOpenInStudio}
          />
        )}

        {activeTab === '3d-studio' && (
          <Studio3DScreen
            config={studioConfig}
            onChangeConfig={setStudioConfig}
            onSaveBlueprint={handleSaveBlueprint}
            onRequestQuotes={handleRequestQuotes}
          />
        )}

        {activeTab === 'makers' && (
          <MakersScreen
            config={studioConfig}
            onNavigate={navigateTo}
            onBookMaker={handleBookMaker}
          />
        )}

        {activeTab === 'orders' && (
          <OrdersScreen
            role={session.role}
            orders={orders}
            savedBlueprints={savedBlueprints}
            onApproveMilestone={handleApproveMilestone}
            onLoadBlueprint={(cfg) => {
              setStudioConfig(cfg);
              navigateTo('3d-studio');
            }}
            onNavigate={navigateTo}
          />
        )}

        {activeTab === 'signin' && (
          <SignInScreen
            lang={lang}
            onToggleLang={() => setLang((l) => (l === 'en' ? 'bn' : 'en'))}
            session={session}
            onSignIn={(next) => {
              setSession(next);
              showToast(`Welcome, ${next.name}`);
            }}
            onSignOut={() => {
              setSession((prev) => ({
                ...prev,
                signedIn: false,
                name: 'Guest Designer',
                phoneOrEmail: '',
              }));
              showToast('Signed out');
            }}
            onQuickLoadBlueprint={handleQuickLoadBlueprint}
            onNavigate={navigateTo}
          />
        )}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-[#e8e1d8] bg-[#faf3e9]/60">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between text-xs text-[#444748]">
          <span>
            © 2026 FurniMek · Dhaka & Chittagong Artisan Woodworking Guild
          </span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigateTo('catalog')}
              className="hover:text-black cursor-pointer"
            >
              Catalog
            </button>
            <button
              type="button"
              onClick={() => navigateTo('3d-studio')}
              className="hover:text-black cursor-pointer"
            >
              3D Studio
            </button>
            <button
              type="button"
              onClick={() => navigateTo('makers')}
              className="hover:text-black cursor-pointer"
            >
              Guild Makers
            </button>
            <button
              type="button"
              onClick={() => navigateTo('signin')}
              className="hover:text-black cursor-pointer"
            >
              Access Portal
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Floating 3D Studio Quick Trigger on Home */}
      {activeTab === 'home' && (
        <div className="md:hidden fixed bottom-20 right-4 z-40">
          <button
            type="button"
            onClick={() => navigateTo('3d-studio')}
            aria-label="Open 3D Studio Customizer"
            className="flex items-center gap-2 px-4 py-3 rounded-full bg-black text-white shadow-xl active:scale-95 transition-transform cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px] text-[#ffdbc7]">
              token
            </span>
            <span className="text-xs font-semibold tracking-wide">
              3D Studio
            </span>
          </button>
        </div>
      )}

      <BottomNav
        activeTab={activeTab}
        onNavigate={navigateTo}
        lang={lang}
        orderCount={orders.length}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectCatalogItem={handleCustomizeCatalogItem}
        onNavigate={navigateTo}
      />

      {/* Notification Toast */}
      {toastMsg && (
        <div
          role="status"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#33302a] text-[#f7f0e6] px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs sm:text-sm font-medium max-w-[90vw]"
        >
          <span className="material-symbols-outlined text-[#c8ead8] text-[19px] shrink-0">
            check_circle
          </span>
          <span className="truncate">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
