import { useCallback, useEffect, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CartDrawer } from './components/CartDrawer';
import { Header } from './components/Header';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchModal } from './components/SearchModal';
import { SignInToContinueModal } from './components/SignInToContinueModal';
import {
  BLUEPRINT_THUMB_URL,
  CATALOG_ITEMS,
  DEFAULT_STUDIO_CONFIG,
  getStudioPresetForCatalogItem,
  INITIAL_ORDERS,
  INITIAL_QUOTE_REQUESTS,
  INITIAL_REVIEWS,
  INITIAL_SAVED_BLUEPRINTS,
  MAKER_PROPOSALS,
  MATERIAL_OPTIONS,
  PRODUCTION_STAGES,
} from './data/furnimekData';
import { useI18n } from './i18n/LanguageContext';
import { TranslationKey } from './i18n/translations';
import { CatalogScreen } from './screens/CatalogScreen';
import { HomeScreen } from './screens/HomeScreen';
import { MakerDashboardScreen } from './screens/MakerDashboardScreen';
import { MakersScreen } from './screens/MakersScreen';
import { OrdersScreen } from './screens/OrdersScreen';
import { SignInScreen } from './screens/SignInScreen';
import { Studio3DScreen } from './screens/Studio3DScreen';
import {
  AppTab,
  CartItem,
  CatalogItem,
  DeliveryInfo,
  MakerProposal,
  OrderRecord,
  ProductionStageId,
  ProductReview,
  QuoteRequest,
  RoomFilter,
  SavedBlueprint,
  StudioConfig,
  UserSession,
} from './types';
import {
  changeAccountPassword,
  loadRegisteredAccounts,
  updateRegisteredAccount,
  verifyAndDeleteAccount,
} from './utils/authStore';
import {
  generateQrToken,
  getMakerQrToken,
  parseMakerRouteFromLocation,
} from './utils/qrProfile';

interface ToastState {
  key: TranslationKey;
  params?: Record<string, string | number>;
}

const GUEST_SESSION: UserSession = {
  signedIn: false,
  userId: 'guest',
  name: 'Guest Designer',
  isGuest: true,
  phoneOrEmail: '',
  role: 'guest',
  avatarUrl: '',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // ignore storage errors
  }
  return fallback;
}

function hydrateMakers(): MakerProposal[] {
  const stored = readStorage<MakerProposal[] | null>('furnimek_makers_v1', null);
  const rawList =
    !stored || !Array.isArray(stored) || stored.length === 0
      ? MAKER_PROPOSALS
      : (() => {
          const existingIds = new Set(stored.map((m) => m.id));
          const missingSeeded = MAKER_PROPOSALS.filter((m) => !existingIds.has(m.id));
          return [...stored, ...missingSeeded];
        })();

  return rawList.map((m) => ({
    ...m,
    qrToken: getMakerQrToken(m),
    analytics: {
      ...m.analytics,
      qrScans: m.analytics.qrScans ?? 0,
      qrVisits: m.analytics.qrVisits ?? 0,
    },
  }));
}

function hydrateInitialSession(): { session: UserSession; remembered: boolean } {
  const tryValidate = (raw: string | null): UserSession | null => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as UserSession;
      if (
        !parsed ||
        !parsed.signedIn ||
        parsed.isGuest ||
        (parsed.role !== 'customer' && parsed.role !== 'maker') ||
        !parsed.userId
      ) {
        return null;
      }
      if (!parsed.isDemoAccount) {
        const accounts = loadRegisteredAccounts();
        if (!accounts.some((a) => a.userId === parsed.userId)) {
          return null;
        }
      }
      return parsed;
    } catch {
      return null;
    }
  };

  try {
    const fromLocal = tryValidate(localStorage.getItem('furnimek_session_v1'));
    if (fromLocal) return { session: fromLocal, remembered: true };
    const fromSession = tryValidate(sessionStorage.getItem('furnimek_session_v1'));
    if (fromSession) return { session: fromSession, remembered: false };
  } catch {
    // ignore storage errors
  }
  return { session: GUEST_SESSION, remembered: true };
}

function hydrateProducts(): CatalogItem[] {
  const stored = readStorage<CatalogItem[] | null>('furnimek_products_v1', null);
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    return CATALOG_ITEMS;
  }
  const seedById = new Map(CATALOG_ITEMS.map((c) => [c.id, c]));
  const normalizedStored = stored.map((item) => {
    const seed = seedById.get(item.id);
    if (seed && !item.subCategory && seed.subCategory) {
      return { ...item, subCategory: seed.subCategory };
    }
    return item;
  });
  const existingIds = new Set(normalizedStored.map((p) => p.id));
  const missingSeeded = CATALOG_ITEMS.filter((c) => !existingIds.has(c.id));
  return [...normalizedStored, ...missingSeeded];
}

export default function App() {
  const { t, pick, formatNumber } = useI18n();

  const [makers, setMakers] = useState<MakerProposal[]>(hydrateMakers);
  const initialRouteRef = useRef<{ makerId: string | null; isQrVisit: boolean } | null>(null);
  if (!initialRouteRef.current) {
    const parsedRoute = parseMakerRouteFromLocation();
    const validMakerId =
      parsedRoute.makerId && makers.some((m) => m.id === parsedRoute.makerId)
        ? parsedRoute.makerId
        : null;
    initialRouteRef.current = {
      makerId: validMakerId,
      isQrVisit: Boolean(validMakerId && parsedRoute.isQrVisit),
    };
  }
  const initialQrRecordedRef = useRef(false);

  const [activeTab, setActiveTab] = useState<AppTab>(() =>
    initialRouteRef.current?.makerId ? 'makers' : 'home'
  );
  const [catalogRoomFilter, setCatalogRoomFilter] = useState<RoomFilter>('all');
  const [searchOpen, setSearchOpen] = useState(false);

  // Marketplace & Auth Navigation Helpers
  const [cartOpen, setCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<'cart' | 'checkout'>('cart');
  const [openCartAfterAuth, setOpenCartAfterAuth] = useState(false);
  const [authPromptOpen, setAuthPromptOpen] = useState(false);
  const [pendingReturnMakerId, setPendingReturnMakerId] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authRoleChoice, setAuthRoleChoice] = useState<'customer' | 'maker' | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<CatalogItem | null>(null);
  const [selectedMakerId, setSelectedMakerId] = useState<string | null>(
    () => initialRouteRef.current?.makerId || null
  );
  const [isQrArrival, setIsQrArrival] = useState<boolean>(
    () => Boolean(initialRouteRef.current?.isQrVisit)
  );
  const [makersMode, setMakersMode] = useState<'directory' | 'quotes'>('directory');

  const [studioConfig, setStudioConfig] = useState<StudioConfig>(DEFAULT_STUDIO_CONFIG);

  // Guest by default on first visit (never appears falsely logged in)
  const initialSessionRef = useRef<{ session: UserSession; remembered: boolean } | null>(null);
  if (!initialSessionRef.current) {
    initialSessionRef.current = hydrateInitialSession();
  }
  const [session, setSession] = useState<UserSession>(
    () => initialSessionRef.current!.session
  );
  const [rememberSession, setRememberSession] = useState<boolean>(
    () => initialSessionRef.current!.remembered
  );

  const [products, setProducts] = useState<CatalogItem[]>(hydrateProducts);

  const [cartsByUser, setCartsByUser] = useState<Record<string, CartItem[]>>(() =>
    readStorage('furnimek_user_carts_v1', {})
  );

  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage('furnimek_orders_v1', INITIAL_ORDERS)
  );

  const [savedBlueprintsByUser, setSavedBlueprintsByUser] = useState<
    Record<string, SavedBlueprint[]>
  >(() =>
    readStorage('furnimek_user_blueprints_v1', {
      'demo-customer': INITIAL_SAVED_BLUEPRINTS,
    })
  );

  const [savedProductsByUser, setSavedProductsByUser] = useState<
    Record<string, string[]>
  >(() =>
    readStorage('furnimek_user_saved_v1', {
      'demo-customer': ['wardrobe-teak', 'sofa-komorebi'],
    })
  );

  const [followedMakersByUser, setFollowedMakersByUser] = useState<
    Record<string, string[]>
  >(() =>
    readStorage('furnimek_user_follows_v1', {
      'demo-customer': ['dhaka-woodcraft'],
    })
  );

  const [quoteRequests, setQuoteRequests] = useState<QuoteRequest[]>(() =>
    readStorage('furnimek_quotes_v1', INITIAL_QUOTE_REQUESTS)
  );

  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    readStorage('furnimek_reviews_v1', INITIAL_REVIEWS)
  );

  const currentUserKey = session.signedIn ? session.userId : 'guest';
  const cart = cartsByUser[currentUserKey] || [];
  const setCart = useCallback(
    (updater: CartItem[] | ((prev: CartItem[]) => CartItem[])) => {
      setCartsByUser((prev) => {
        const current = prev[currentUserKey] || [];
        const next = typeof updater === 'function' ? updater(current) : updater;
        return {
          ...prev,
          [currentUserKey]: next,
        };
      });
    },
    [currentUserKey]
  );
  const savedBlueprints = savedBlueprintsByUser[currentUserKey] || [];
  const savedProductIds = savedProductsByUser[currentUserKey] || [];
  const followedMakerIds = followedMakersByUser[currentUserKey] || [];

  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) => {
      setToast({ key, params });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Persist state slices safely
  useEffect(() => {
    try {
      if (session.signedIn && !session.isGuest) {
        const serialized = JSON.stringify(session);
        if (rememberSession) {
          localStorage.setItem('furnimek_session_v1', serialized);
          sessionStorage.removeItem('furnimek_session_v1');
        } else {
          sessionStorage.setItem('furnimek_session_v1', serialized);
          localStorage.removeItem('furnimek_session_v1');
        }
      } else {
        localStorage.removeItem('furnimek_session_v1');
        sessionStorage.removeItem('furnimek_session_v1');
      }
    } catch {
      // ignore
    }
  }, [rememberSession, session]);

  useEffect(() => {
    try {
      localStorage.setItem('furnimek_makers_v1', JSON.stringify(makers));
    } catch {
      // ignore
    }
  }, [makers]);

  useEffect(() => {
    try {
      localStorage.setItem('furnimek_products_v1', JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('furnimek_user_carts_v1', JSON.stringify(cartsByUser));
    } catch {
      // ignore
    }
  }, [cartsByUser]);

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
        'furnimek_user_blueprints_v1',
        JSON.stringify(savedBlueprintsByUser)
      );
    } catch {
      // ignore
    }
  }, [savedBlueprintsByUser]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'furnimek_user_saved_v1',
        JSON.stringify(savedProductsByUser)
      );
    } catch {
      // ignore
    }
  }, [savedProductsByUser]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'furnimek_user_follows_v1',
        JSON.stringify(followedMakersByUser)
      );
    } catch {
      // ignore
    }
  }, [followedMakersByUser]);

  useEffect(() => {
    try {
      localStorage.setItem('furnimek_quotes_v1', JSON.stringify(quoteRequests));
    } catch {
      // ignore
    }
  }, [quoteRequests]);

  useEffect(() => {
    try {
      localStorage.setItem('furnimek_reviews_v1', JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  const isMakerAccount = session.signedIn && session.role === 'maker';

  const recordQrScanVisit = useCallback((makerId: string) => {
    setMakers((prev) =>
      prev.map((m) =>
        m.id === makerId
          ? {
              ...m,
              analytics: {
                ...m.analytics,
                qrScans: (m.analytics.qrScans ?? 0) + 1,
                qrVisits: (m.analytics.qrVisits ?? 0) + 1,
                viewsCount: m.analytics.viewsCount + 1,
              },
            }
          : m
      )
    );
  }, []);

  useEffect(() => {
    if (initialQrRecordedRef.current) return;
    if (initialRouteRef.current?.isQrVisit && initialRouteRef.current.makerId) {
      initialQrRecordedRef.current = true;
      recordQrScanVisit(initialRouteRef.current.makerId);
    }
  }, [recordQrScanVisit]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseMakerRouteFromLocation();
      if (parsed.makerId && makers.some((m) => m.id === parsed.makerId)) {
        setSelectedMakerId(parsed.makerId);
        setMakersMode('directory');
        setActiveTab('makers');
        setIsQrArrival(parsed.isQrVisit);
        if (parsed.isQrVisit) {
          recordQrScanVisit(parsed.makerId);
        }
      } else {
        setSelectedMakerId(null);
        setIsQrArrival(false);
        if (window.location.pathname.startsWith('/maker/')) {
          setActiveTab('makers');
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [makers, recordQrScanVisit]);

  const syncBrowserUrl = useCallback((pathOrUrl: string) => {
    try {
      window.history.pushState({}, '', pathOrUrl);
    } catch {
      // ignore history errors in sandboxed iframes
    }
  }, []);

  const navigateTo = useCallback(
    (tab: AppTab) => {
      if (tab === 'makers') {
        setSelectedMakerId(null);
        setIsQrArrival(false);
        setMakersMode('directory');
        syncBrowserUrl('/');
      } else if (window.location.pathname.startsWith('/maker/')) {
        syncBrowserUrl('/');
      }
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [syncBrowserUrl]
  );

  const handleOpenAuth = useCallback((mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setAuthRoleChoice(null);
    setActiveTab('signin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRequireAuthPrompt = useCallback((makerId?: string) => {
    if (makerId) setPendingReturnMakerId(makerId);
    setAuthPromptOpen(true);
  }, []);

  const handleSignOutAll = useCallback(
    (redirectHome = true) => {
      try {
        localStorage.removeItem('furnimek_session_v1');
        sessionStorage.removeItem('furnimek_session_v1');
      } catch {
        // ignore
      }
      setCartsByUser((prev) => {
        const next = { ...prev };
        delete next.guest;
        return next;
      });
      setSession(GUEST_SESSION);
      setOpenCartAfterAuth(false);
      setAuthPromptOpen(false);
      setPendingReturnMakerId(null);
      setCartOpen(false);
      showToast('toast.signedOut');
      if (redirectHome) {
        navigateTo('home');
      }
    },
    [navigateTo, showToast]
  );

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
      const preset = getStudioPresetForCatalogItem(item);
      setStudioConfig((prev) => ({
        ...prev,
        ...preset,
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
        materialName: mat.name.en,
        estimatedPrice,
        savedAt: 'common.justNow',
        config: { ...studioConfig },
      };
      setSavedBlueprintsByUser((prev) => {
        const currentList = prev[currentUserKey] || [];
        const filtered = currentList.filter(
          (b) => b.designCode !== studioConfig.designCode
        );
        return {
          ...prev,
          [currentUserKey]: [entry, ...filtered],
        };
      });
      showToast('toast.savedBlueprint', { code: studioConfig.designCode });
    },
    [currentUserKey, studioConfig, showToast]
  );

  const handleAddProductToCart = useCallback(
    (item: CatalogItem) => {
      if (isMakerAccount) {
        showToast('auth.cannotCheckoutAsMaker');
        return;
      }
      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (c) => c.productId === item.id && !c.isCustom3D
        );
        if (existingIdx !== -1) {
          return prev.map((c, idx) =>
            idx === existingIdx ? { ...c, quantity: c.quantity + 1 } : c
          );
        }
        const newEntry: CartItem = {
          id: `cart-${item.id}-${Date.now()}`,
          productId: item.id,
          makerId: item.makerId,
          makerName: item.makerName,
          title: item.title.en,
          titleLocalized: item.title,
          category: item.category,
          materialId: item.materialId,
          materialName: item.materialName.en,
          width: item.defaultDims.width,
          height: item.defaultDims.height,
          depth: item.defaultDims.depth,
          unitPrice: item.startingPrice,
          quantity: 1,
          imageUrl: item.imageUrl,
        };
        return [...prev, newEntry];
      });
      showToast('toast.addedToCart', { title: pick(item.title) });
    },
    [isMakerAccount, pick, showToast]
  );

  const handleAddCustomToCart = useCallback(
    (pricingTotal: number) => {
      if (isMakerAccount) {
        showToast('auth.cannotCheckoutAsMaker');
        return;
      }
      const mat =
        MATERIAL_OPTIONS.find((m) => m.id === studioConfig.materialId) ||
        MATERIAL_OPTIONS[0];
      const assignedMaker =
        makers.find((m) => m.id === studioConfig.makerId) || makers[0];
      const matchedCatalog = products.find(
        (p) =>
          p.id === studioConfig.sourceProductId ||
          p.category === studioConfig.furnitureType
      );
      const newEntry: CartItem = {
        id: `cart-3d-${studioConfig.designCode}-${Date.now()}`,
        productId: studioConfig.sourceProductId,
        makerId: assignedMaker.id,
        makerName: assignedMaker.name,
        title: studioConfig.title,
        titleLocalized: studioConfig.titleLocalized,
        category: studioConfig.furnitureType,
        materialId: studioConfig.materialId,
        materialName: mat.name.en,
        width: studioConfig.width,
        height: studioConfig.height,
        depth: studioConfig.depth,
        unitPrice: pricingTotal,
        quantity: 1,
        imageUrl: matchedCatalog?.imageUrl || BLUEPRINT_THUMB_URL,
        isCustom3D: true,
        studioConfig: { ...studioConfig },
      };
      setCart((prev) => [...prev, newEntry]);
      showToast('toast.addedToCart', { title: studioConfig.title });
      setCartInitialStep('cart');
      setCartOpen(true);
    },
    [isMakerAccount, makers, products, showToast, studioConfig]
  );

  const handlePlaceOrderFromCart = useCallback(
    (delivery: DeliveryInfo): string[] => {
      const createdIds: string[] = [];
      const newOrders: OrderRecord[] = cart.map((item, idx) => {
        const makerObj = makers.find((m) => m.id === item.makerId) || makers[0];
        const totalAmt = item.unitPrice * item.quantity;
        const m1 = Math.round(totalAmt * 0.3);
        const m2 = Math.round(totalAmt * 0.4);
        const m3 = totalAmt - m1 - m2;
        const orderId = `ORD-2026-${Math.floor(500 + Math.random() * 490 + idx)}`;
        createdIds.push(orderId);

        return {
          id: orderId,
          designCode:
            item.studioConfig?.designCode ||
            `FMK-${Math.floor(100 + Math.random() * 899)}`,
          title: item.title,
          titleLocalized: item.titleLocalized,
          furnitureType: item.category,
          materialId: item.materialId,
          makerId: makerObj.id,
          makerName: makerObj.name,
          makerLocation: pick(makerObj.location),
          productId: item.productId,
          customerId: session.userId,
          customerName: delivery.fullName,
          customerPhone: delivery.phone,
          deliveryAddress: `${delivery.address}, ${delivery.city}`,
          deliveryCity: delivery.city,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalAmount: totalAmt,
          leadDays: makerObj.leadDays,
          createdAt: 'common.today',
          stageLabel: 'pipeline.order_confirmed',
          productionStage: 'order_confirmed',
          timeline: [
            {
              stage: 'order_confirmed',
              updatedAt: 'Today',
              note: delivery.notes || 'Customer order placed via FurniMek Marketplace',
            },
          ],
          dimsSummary: `W ${item.width} × H ${item.height} × D ${item.depth} cm`,
          materialName: item.materialName,
          customizationSummary: item.isCustom3D ? 'Custom 3D Studio Spec' : undefined,
          imageUrl: item.imageUrl,
          milestones: [
            {
              id: 'm1',
              title: 'orders.m1BookTitle',
              percent: 30,
              amount: m1,
              status: 'inspecting',
              proofNote: 'orders.m1BookProof',
            },
            {
              id: 'm2',
              title: 'orders.m2BookTitle',
              percent: 40,
              amount: m2,
              status: 'locked',
              proofNote: 'orders.m2BookProof',
            },
            {
              id: 'm3',
              title: 'orders.m3BookTitle',
              percent: 30,
              amount: m3,
              status: 'locked',
              proofNote: 'orders.m3BookProof',
            },
          ],
        };
      });

      setOrders((prev) => [...newOrders, ...prev]);
      setCart([]);
      showToast('toast.orderConfirmed', { id: createdIds[0] || '' });
      return createdIds;
    },
    [cart, makers, pick, session.userId, showToast]
  );

  const handleRequestQuotes = useCallback(() => {
    setSelectedMakerId(null);
    setMakersMode('quotes');
    setActiveTab('makers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('toast.briefDispatched', { code: studioConfig.designCode });
  }, [studioConfig.designCode, showToast]);

  const handleBookMaker = useCallback(
    (maker: MakerProposal, quoteAmount: number) => {
      if (!session.signedIn || session.role === 'guest') {
        setOpenCartAfterAuth(false);
        handleRequireAuthPrompt(maker.id);
        return;
      }
      if (session.role === 'maker') {
        showToast('auth.cannotCheckoutAsMaker');
        return;
      }
      const mat =
        MATERIAL_OPTIONS.find((m) => m.id === studioConfig.materialId) ||
        MATERIAL_OPTIONS[0];
      const matchedCatalog = products.find(
        (c) => c.category === studioConfig.furnitureType
      );
      const m1 = Math.round(quoteAmount * 0.3);
      const m2 = Math.round(quoteAmount * 0.4);
      const m3 = quoteAmount - m1 - m2;

      const newOrder: OrderRecord = {
        id: `ORD-2026-${Math.floor(500 + Math.random() * 499)}`,
        designCode: studioConfig.designCode,
        title: studioConfig.title,
        titleLocalized: studioConfig.titleLocalized,
        furnitureType: studioConfig.furnitureType,
        materialId: studioConfig.materialId,
        makerId: maker.id,
        makerName: maker.name,
        makerLocation: pick(maker.location),
        customerId: session.userId,
        customerName: session.name,
        customerPhone: session.phoneOrEmail || '+880 1712 345678',
        deliveryAddress: session.city || 'Dhaka, Bangladesh',
        deliveryCity: session.city || 'Dhaka',
        quantity: 1,
        unitPrice: quoteAmount,
        totalAmount: quoteAmount,
        leadDays: maker.leadDays,
        createdAt: 'common.today',
        stageLabel: 'pipeline.order_confirmed',
        productionStage: 'order_confirmed',
        timeline: [
          {
            stage: 'order_confirmed',
            updatedAt: 'Today',
            note: '3D Studio custom order booked with maker',
          },
        ],
        dimsSummary: `W ${studioConfig.width} × D ${studioConfig.depth} × H ${studioConfig.height} cm`,
        materialName: mat.name.en,
        customizationSummary: 'Custom 3D Build',
        imageUrl: matchedCatalog?.imageUrl || BLUEPRINT_THUMB_URL,
        milestones: [
          {
            id: 'm1',
            title: 'orders.m1BookTitle',
            percent: 30,
            amount: m1,
            status: 'inspecting',
            proofNote: 'orders.m1BookProof',
          },
          {
            id: 'm2',
            title: 'orders.m2BookTitle',
            percent: 40,
            amount: m2,
            status: 'locked',
            proofNote: 'orders.m2BookProof',
          },
          {
            id: 'm3',
            title: 'orders.m3BookTitle',
            percent: 30,
            amount: m3,
            status: 'locked',
            proofNote: 'orders.m3BookProof',
          },
        ],
      };

      setOrders((prev) => [newOrder, ...prev]);
      showToast('toast.lockedInMaker', {
        maker: maker.name,
        amount: formatNumber(quoteAmount),
      });
      navigateTo('orders');
    },
    [
      formatNumber,
      handleRequireAuthPrompt,
      navigateTo,
      pick,
      products,
      session,
      showToast,
      studioConfig,
    ]
  );

  const handleUpdateOrderStage = useCallback(
    (orderId: string, stage: ProductionStageId) => {
      const stInfo = PRODUCTION_STAGES.find((s) => s.id === stage);
      setOrders((prev) =>
        prev.map((order) => {
          if (order.id !== orderId) return order;
          return {
            ...order,
            productionStage: stage,
            stageLabel: stInfo?.titleKey || 'pipeline.order_confirmed',
            timeline: [
              ...order.timeline,
              {
                stage,
                updatedAt: 'Just now',
                note: `Workshop advanced stage to ${stage}`,
              },
            ],
          };
        })
      );
      if (stInfo) {
        showToast('toast.stageUpdated', { stage: t(stInfo.titleKey) });
      }
    },
    [showToast, t]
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
                proofNote: 'orders.proofVerifiedByClient',
              };
            }
            if (unlockNext && ms.status === 'locked') {
              unlockNext = false;
              return {
                ...ms,
                status: 'inspecting' as const,
                proofNote: 'orders.proofActiveStage',
              };
            }
            return ms;
          });

          const activeIdx = nextMilestones.findIndex((m) => m.status === 'inspecting');
          const stageLabel =
            activeIdx === -1
              ? 'orders.stageCompleted'
              : `Stage ${activeIdx + 1} · ${nextMilestones[activeIdx].title}`;

          return {
            ...order,
            stageLabel,
            milestones: nextMilestones,
          };
        })
      );
      showToast('toast.milestoneApproved');
    },
    [showToast]
  );

  const handleConfirmOrderDelivery = useCallback(
    (orderId: string) => {
      setOrders((prev) =>
        prev.map((order) => {
          if (order.id !== orderId) return order;
          return {
            ...order,
            productionStage: 'delivered',
            stageLabel: 'pipeline.delivered',
            milestones: order.milestones.map((ms) => ({
              ...ms,
              status: 'released',
              proofNote: 'orders.proofVerifiedByClient',
            })),
            timeline: [
              ...order.timeline,
              {
                stage: 'delivered',
                updatedAt: 'Just now',
                note: 'Customer confirmed final delivery received',
              },
            ],
          };
        })
      );
      showToast('toast.deliveryConfirmed');
    },
    [showToast]
  );

  const handleToggleSaveProduct = useCallback(
    (productId: string) => {
      setSavedProductsByUser((prev) => {
        const currentList = prev[currentUserKey] || [];
        const exists = currentList.includes(productId);
        showToast(exists ? 'catalog.unsavedToast' : 'catalog.savedToast');
        return {
          ...prev,
          [currentUserKey]: exists
            ? currentList.filter((id) => id !== productId)
            : [...currentList, productId],
        };
      });
    },
    [currentUserKey, showToast]
  );

  const handleToggleFollowMaker = useCallback(
    (makerId: string) => {
      if (!session.signedIn || session.role === 'guest') {
        handleRequireAuthPrompt(makerId);
        return;
      }
      const m = makers.find((mk) => mk.id === makerId);
      setFollowedMakersByUser((prev) => {
        const currentList = prev[currentUserKey] || [];
        const exists = currentList.includes(makerId);
        if (m) {
          showToast(exists ? 'toast.unfollowedMaker' : 'toast.followedMaker', {
            name: m.name,
          });
        }
        return {
          ...prev,
          [currentUserKey]: exists
            ? currentList.filter((id) => id !== makerId)
            : [...currentList, makerId],
        };
      });
    },
    [
      currentUserKey,
      handleRequireAuthPrompt,
      makers,
      session.role,
      session.signedIn,
      showToast,
    ]
  );

  const handleViewMakerProfile = useCallback(
    (makerId: string, viaQr = false) => {
      const target = makers.find((m) => m.id === makerId);
      setSelectedMakerId(makerId);
      setMakersMode('directory');
      setActiveTab('makers');
      setIsQrArrival(viaQr);
      if (viaQr) {
        recordQrScanVisit(makerId);
        const token = target ? getMakerQrToken(target) : undefined;
        syncBrowserUrl(`/maker/${encodeURIComponent(makerId)}?qr=${encodeURIComponent(token || '')}`);
      } else {
        syncBrowserUrl(`/maker/${encodeURIComponent(makerId)}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [makers, recordQrScanVisit, syncBrowserUrl]
  );

  const handleSelectMakerFromScreen = useCallback(
    (id: string | null) => {
      setSelectedMakerId(id);
      setIsQrArrival(false);
      if (id) {
        syncBrowserUrl(`/maker/${encodeURIComponent(id)}`);
      } else {
        syncBrowserUrl('/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [syncBrowserUrl]
  );

  const handleRegenerateMakerQr = useCallback(
    (makerId: string) => {
      const freshToken = generateQrToken();
      const regeneratedAt = new Date().toISOString();
      setMakers((prev) =>
        prev.map((m) =>
          m.id === makerId
            ? { ...m, qrToken: freshToken, qrRegeneratedAt: regeneratedAt }
            : m
        )
      );
      showToast('qr.regenSuccessToast');
    },
    [showToast]
  );

  const handleSubmitQuoteFromProduct = useCallback(
    (product: CatalogItem, message: string) => {
      if (!session.signedIn || session.role === 'guest') {
        handleRequireAuthPrompt(product.makerId);
        return;
      }
      const newQuote: QuoteRequest = {
        id: `QT-${Math.floor(1000 + Math.random() * 8999)}`,
        customerId: session.userId,
        customerName: session.name,
        customerContact: session.phoneOrEmail || '+880 1700 000000',
        makerId: product.makerId,
        makerName: product.makerName,
        productId: product.id,
        designCode: `FMK-${product.id.slice(0, 3).toUpperCase()}8`,
        title: product.title.en,
        titleLocalized: product.title,
        dimsSummary: product.dimsSummary.en,
        materialName: product.materialName.en,
        estimatedBudget: product.startingPrice,
        message,
        status: 'pending',
        createdAt: 'common.today',
      };
      setQuoteRequests((prev) => [newQuote, ...prev]);
      showToast('toast.quoteSent', { maker: product.makerName });
    },
    [handleRequireAuthPrompt, session, showToast]
  );

  const handleSubmitQuoteFromMaker = useCallback(
    (maker: MakerProposal, message: string) => {
      if (!session.signedIn || session.role === 'guest') {
        handleRequireAuthPrompt(maker.id);
        return;
      }
      const newQuote: QuoteRequest = {
        id: `QT-${Math.floor(1000 + Math.random() * 8999)}`,
        customerId: session.userId,
        customerName: session.name,
        customerContact: session.phoneOrEmail || '+880 1700 000000',
        makerId: maker.id,
        makerName: maker.name,
        designCode: studioConfig.designCode,
        title: studioConfig.title,
        titleLocalized: studioConfig.titleLocalized,
        dimsSummary: `W ${studioConfig.width} × H ${studioConfig.height} × D ${studioConfig.depth} cm`,
        materialName: studioConfig.materialId,
        estimatedBudget: maker.startingPrice,
        message,
        status: 'pending',
        createdAt: 'common.today',
      };
      setQuoteRequests((prev) => [newQuote, ...prev]);
      showToast('toast.quoteSent', { maker: maker.name });
    },
    [handleRequireAuthPrompt, session, showToast, studioConfig]
  );

  const handleSaveMakerProduct = useCallback(
    (product: CatalogItem, isEdit: boolean) => {
      setProducts((prev) => {
        if (isEdit) {
          return prev.map((p) => (p.id === product.id ? product : p));
        }
        return [product, ...prev];
      });
      showToast('toast.productSaved', { title: pick(product.title) });
    },
    [pick, showToast]
  );

  const handleToggleProductFlag = useCallback(
    (productId: string, flag: 'available' | 'featured') => {
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== productId) return p;
          const current = flag === 'available' ? p.available !== false : Boolean(p.featured);
          return { ...p, [flag]: !current };
        })
      );
    },
    []
  );

  const handleReplyQuote = useCallback(
    (quoteId: string, quotedPrice: number, reply: string) => {
      setQuoteRequests((prev) =>
        prev.map((q) =>
          q.id === quoteId
            ? { ...q, quotedPrice, makerReply: reply, status: 'quoted' }
            : q
        )
      );
      showToast('toast.quoteReplied');
    },
    [showToast]
  );

  const handleAcceptQuoteToCart = useCallback(
    (q: QuoteRequest) => {
      const matched = products.find((p) => p.id === q.productId);
      const price = q.quotedPrice || q.estimatedBudget;
      const newEntry: CartItem = {
        id: `cart-quote-${q.id}-${Date.now()}`,
        productId: q.productId,
        makerId: q.makerId,
        makerName: q.makerName,
        title: q.title,
        titleLocalized: q.titleLocalized,
        category: matched?.category || 'wardrobe',
        materialId: matched?.materialId || 'teak',
        materialName: q.materialName,
        width: matched?.defaultDims.width || 180,
        height: matched?.defaultDims.height || 200,
        depth: matched?.defaultDims.depth || 60,
        unitPrice: price,
        quantity: 1,
        imageUrl: matched?.imageUrl || BLUEPRINT_THUMB_URL,
      };
      setCart((prev) => [...prev, newEntry]);
      setCartInitialStep('cart');
      setCartOpen(true);
    },
    [products]
  );

  const handleSubmitReview = useCallback(
    (order: OrderRecord, rating: number, comment: string) => {
      const newRev: ProductReview = {
        id: `rev-${Date.now()}`,
        productId: order.productId,
        makerId: order.makerId,
        customerId: session.userId,
        customerName: session.name,
        rating,
        comment,
        createdAt: 'Today',
        orderId: order.id,
        verifiedPurchase: true,
      };
      setReviews((prev) => [newRev, ...prev]);
      showToast('toast.reviewAdded');
    },
    [session.name, session.userId, showToast]
  );

  const handleUpdateReview = useCallback(
    (reviewId: string, rating: number, comment: string) => {
      setReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId
            ? {
                ...r,
                rating,
                comment,
                updatedAt: 'Today',
              }
            : r
        )
      );
      showToast('toast.reviewUpdated');
    },
    [showToast]
  );

  const handleUpdateAccountProfile = useCallback(
    (updates: {
      name?: string;
      phoneOrEmail?: string;
      city?: string;
      avatarUrl?: string;
    }): { ok: boolean; errorKey?: TranslationKey } => {
      if (!session.signedIn) return { ok: false };
      if (!session.isDemoAccount) {
        const res = updateRegisteredAccount(session.userId, {
          ...updates,
          workshopName: session.role === 'maker' ? updates.name : undefined,
        });
        if (!res.ok) return res;
      }

      setSession((prev) => ({
        ...prev,
        name: updates.name !== undefined ? updates.name : prev.name,
        phoneOrEmail:
          updates.phoneOrEmail !== undefined ? updates.phoneOrEmail : prev.phoneOrEmail,
        city: updates.city !== undefined ? updates.city : prev.city,
        workshopLocation:
          prev.role === 'maker' && updates.city !== undefined
            ? updates.city
            : prev.workshopLocation,
        avatarUrl: updates.avatarUrl !== undefined ? updates.avatarUrl : prev.avatarUrl,
      }));

      if (session.role === 'maker' && session.makerId) {
        setMakers((prev) =>
          prev.map((m) => {
            if (m.id !== session.makerId) return m;
            return {
              ...m,
              name: updates.name !== undefined ? updates.name : m.name,
              avatarUrl: updates.avatarUrl !== undefined ? updates.avatarUrl : m.avatarUrl,
              location:
                updates.city !== undefined
                  ? { en: updates.city, bn: updates.city }
                  : m.location,
            };
          })
        );
      }

      showToast('toast.profileUpdated');
      return { ok: true };
    },
    [session.isDemoAccount, session.makerId, session.role, session.signedIn, session.userId, showToast]
  );

  const handleChangeAccountPassword = useCallback(
    async (
      currentPassword: string,
      newPassword: string,
      confirmPassword: string
    ): Promise<{ ok: boolean; errorKey?: TranslationKey }> => {
      const res = await changeAccountPassword({
        userId: session.userId,
        currentPassword,
        newPassword,
        confirmPassword,
      });
      if (res.ok) {
        showToast('toast.passwordUpdated');
      }
      return res;
    },
    [session.userId, showToast]
  );

  const handleDeleteAccount = useCallback(
    async (
      currentPassword: string,
      confirmPassword: string
    ): Promise<{ ok: boolean; errorKey?: TranslationKey }> => {
      const res = await verifyAndDeleteAccount({
        userId: session.userId,
        currentPassword,
        confirmPassword,
      });
      if (!res.ok) return res;

      const deletedId = session.userId;
      setSavedBlueprintsByUser((prev) => {
        const next = { ...prev };
        delete next[deletedId];
        return next;
      });
      setSavedProductsByUser((prev) => {
        const next = { ...prev };
        delete next[deletedId];
        return next;
      });
      setFollowedMakersByUser((prev) => {
        const next = { ...prev };
        delete next[deletedId];
        return next;
      });
      setOrders((prev) => prev.filter((o) => o.customerId !== deletedId));
      setQuoteRequests((prev) => prev.filter((q) => q.customerId !== deletedId));

      if (session.role === 'maker' && session.makerId) {
        const deletedMakerId = session.makerId;
        setMakers((prev) =>
          prev.filter((m) => !(m.id === deletedMakerId && m.isCustomMaker))
        );
        setProducts((prev) => prev.filter((p) => p.makerId !== deletedMakerId));
      }

      setSession(GUEST_SESSION);
      setOpenCartAfterAuth(false);
      setActiveTab('home');
      showToast('toast.accountDeleted');
      return { ok: true };
    },
    [session.makerId, session.role, session.userId, showToast]
  );

  const handleQuickLoadBlueprint = useCallback(
    (code: string) => {
      const found = savedBlueprints.find((b) => b.designCode === code);
      setStudioConfig(found ? found.config : DEFAULT_STUDIO_CONFIG);
      showToast('toast.loadedBlueprint', { code });
      navigateTo('3d-studio');
    },
    [savedBlueprints, navigateTo, showToast]
  );

  const activeMaker =
    makers.find((m) => m.id === session.makerId) || makers[0];

  const customerOrders =
    session.signedIn && session.role === 'customer'
      ? orders.filter((o) => o.customerId === session.userId)
      : [];
  const customerQuotes =
    session.signedIn && session.role === 'customer'
      ? quoteRequests.filter((q) => q.customerId === session.userId)
      : [];

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#fff8f1] text-[#1e1b16]">
      <Header
        activeTab={activeTab}
        onNavigate={navigateTo}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => {
          setCartInitialStep('cart');
          setCartOpen(true);
        }}
        onOpenAuth={handleOpenAuth}
        onSignOut={() => {
          handleSignOutAll(
            activeTab === 'maker-dashboard' || activeTab === 'orders'
          );
        }}
        cartCount={cartCount}
        session={session}
      />

      <main
        className={`flex-1 pb-20 md:pb-10 ${
          isMakerAccount && activeTab !== 'maker-dashboard' && activeTab !== 'signin'
            ? 'pt-24'
            : 'pt-16'
        }`}
      >
        {activeTab === 'home' && (
          <HomeScreen
            products={products}
            makers={makers}
            reviews={reviews}
            followedMakerIds={followedMakerIds}
            isMakerAccount={isMakerAccount}
            onNavigate={navigateTo}
            onOpenInStudio={handleOpenInStudio}
            onExploreCategory={(room) => {
              setCatalogRoomFilter(room);
              navigateTo('catalog');
            }}
            onViewProduct={(item) => setSelectedProduct(item)}
            onCustomizeProduct={handleCustomizeCatalogItem}
            onAddToCart={handleAddProductToCart}
            onViewMakerProfile={handleViewMakerProfile}
            onToggleFollowMaker={handleToggleFollowMaker}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogScreen
            key={catalogRoomFilter}
            initialRoom={catalogRoomFilter}
            products={products}
            makers={makers}
            reviews={reviews}
            savedProductIds={savedProductIds}
            isMakerAccount={isMakerAccount}
            onToggleSaveProduct={handleToggleSaveProduct}
            onViewProduct={(item) => setSelectedProduct(item)}
            onAddToCart={handleAddProductToCart}
            onViewMakerProfile={handleViewMakerProfile}
            onCustomizeIn3D={handleCustomizeCatalogItem}
            onLaunchCustomSpec={handleOpenInStudio}
          />
        )}

        {activeTab === '3d-studio' && (
          <Studio3DScreen
            config={studioConfig}
            isMakerAccount={isMakerAccount}
            onChangeConfig={setStudioConfig}
            onSaveBlueprint={handleSaveBlueprint}
            onAddCustomToCart={handleAddCustomToCart}
            onRequestQuotes={handleRequestQuotes}
          />
        )}

        {activeTab === 'makers' && (
          <MakersScreen
            makers={makers}
            products={products}
            reviews={reviews}
            config={studioConfig}
            followedMakerIds={followedMakerIds}
            selectedMakerId={selectedMakerId}
            initialMode={makersMode}
            isMakerAccount={isMakerAccount}
            isGuest={!session.signedIn || session.role === 'guest'}
            isQrArrival={isQrArrival}
            onSelectMakerProfile={handleSelectMakerFromScreen}
            onToggleFollowMaker={handleToggleFollowMaker}
            onViewProduct={(item) => setSelectedProduct(item)}
            onCustomizeProduct={handleCustomizeCatalogItem}
            onAddToCart={handleAddProductToCart}
            onBookMaker={handleBookMaker}
            onSubmitQuoteRequest={handleSubmitQuoteFromMaker}
            onRequireAuthPrompt={handleRequireAuthPrompt}
            onPreviewQrScan={(makerId) => handleViewMakerProfile(makerId, true)}
            onCopyQrLink={() => showToast('toast.qrCopied')}
            onNavigate={navigateTo}
          />
        )}

        {activeTab === 'orders' && (
          <OrdersScreen
            session={session}
            orders={customerOrders}
            savedBlueprints={savedBlueprints}
            products={products}
            makers={makers}
            savedProductIds={savedProductIds}
            followedMakerIds={followedMakerIds}
            quoteRequests={customerQuotes}
            reviews={reviews}
            onApproveMilestone={handleApproveMilestone}
            onConfirmDelivery={handleConfirmOrderDelivery}
            onLoadBlueprint={(cfg) => {
              setStudioConfig(cfg);
              navigateTo('3d-studio');
            }}
            onViewProduct={(item) => setSelectedProduct(item)}
            onAddToCart={handleAddProductToCart}
            onToggleSaveProduct={handleToggleSaveProduct}
            onViewMakerProfile={handleViewMakerProfile}
            onToggleFollowMaker={handleToggleFollowMaker}
            onAcceptQuote={handleAcceptQuoteToCart}
            onSubmitReview={handleSubmitReview}
            onUpdateReview={handleUpdateReview}
            onUpdateProfile={handleUpdateAccountProfile}
            onChangePassword={handleChangeAccountPassword}
            onDeleteAccount={handleDeleteAccount}
            onOpenAuth={handleOpenAuth}
            onSignOut={() => handleSignOutAll(true)}
            onNavigate={navigateTo}
          />
        )}

        {activeTab === 'maker-dashboard' && isMakerAccount && (
          <MakerDashboardScreen
            session={session}
            maker={activeMaker}
            makerProducts={products.filter((p) => p.makerId === activeMaker.id)}
            allOrders={orders}
            quoteRequests={quoteRequests}
            reviews={reviews}
            onUpdateOrderStage={handleUpdateOrderStage}
            onApproveMilestone={handleApproveMilestone}
            onSaveProduct={handleSaveMakerProduct}
            onToggleProductFlag={handleToggleProductFlag}
            onReplyQuote={handleReplyQuote}
            onUpdateMakerProfile={(updates) => {
              setMakers((prev) =>
                prev.map((m) => (m.id === activeMaker.id ? { ...m, ...updates } : m))
              );
            }}
            onUpdateAccountProfile={handleUpdateAccountProfile}
            onChangePassword={handleChangeAccountPassword}
            onDeleteAccount={handleDeleteAccount}
            onViewMarketplace={() => navigateTo('home')}
            onRegenerateQr={handleRegenerateMakerQr}
            onPreviewPublicProfile={(makerId) => handleViewMakerProfile(makerId, true)}
            onCopyQrLink={() => showToast('toast.qrCopied')}
            onSignOut={() => handleSignOutAll(true)}
          />
        )}

        {activeTab === 'signin' && (
          <SignInScreen
            session={session}
            makers={makers}
            initialMode={authMode}
            initialRoleChoice={authRoleChoice}
            pendingCheckoutRedirect={openCartAfterAuth}
            onSignIn={(next, newMakerProfile, remember = true) => {
              if (newMakerProfile) {
                setMakers((prev) => [newMakerProfile, ...prev]);
              }
              if (openCartAfterAuth && next.role === 'customer') {
                setCartsByUser((prev) => {
                  const guestCart = prev.guest || [];
                  const targetCart = prev[next.userId] || [];
                  const merged = guestCart.length > 0 ? [...targetCart, ...guestCart] : targetCart;
                  const nextMap = { ...prev, [next.userId]: merged };
                  delete nextMap.guest;
                  return nextMap;
                });
              }
              setRememberSession(remember);
              setSession(next);
              showToast('toast.welcome', { name: next.name });

              if (next.role === 'maker') {
                setOpenCartAfterAuth(false);
                setPendingReturnMakerId(null);
                navigateTo('maker-dashboard');
              } else if (openCartAfterAuth) {
                setOpenCartAfterAuth(false);
                setPendingReturnMakerId(null);
                navigateTo('home');
                setCartInitialStep('checkout');
                setCartOpen(true);
              } else if (pendingReturnMakerId) {
                const returnId = pendingReturnMakerId;
                setPendingReturnMakerId(null);
                handleViewMakerProfile(returnId, false);
              } else {
                navigateTo('orders');
              }
            }}
            onSignOut={() => handleSignOutAll(false)}
            onQuickLoadBlueprint={handleQuickLoadBlueprint}
            onNavigate={navigateTo}
          />
        )}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-[#e8e1d8] bg-[#faf3e9]/60">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between text-xs text-[#444748]">
          <span>{t('footer.copyright')}</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigateTo('catalog')}
              className="hover:text-black cursor-pointer"
            >
              {t('footer.catalog')}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('3d-studio')}
              className="hover:text-black cursor-pointer"
            >
              {t('footer.studio')}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('makers')}
              className="hover:text-black cursor-pointer"
            >
              {t('footer.guildMakers')}
            </button>
            <button
              type="button"
              onClick={() =>
                session.signedIn
                  ? navigateTo(session.role === 'maker' ? 'maker-dashboard' : 'orders')
                  : handleOpenAuth('signin')
              }
              className="hover:text-black cursor-pointer"
            >
              {session.signedIn
                ? session.role === 'maker'
                  ? t('nav.makerStudio')
                  : t('nav.dashboard')
                : t('footer.accessPortal')}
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
            aria-label={t('footer.openStudioAria')}
            className="flex items-center gap-2 px-4 py-3 rounded-full bg-black text-white shadow-xl active:scale-95 transition-transform cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px] text-[#ffdbc7]">
              token
            </span>
            <span className="text-xs font-semibold tracking-wide">
              {t('nav.studio')}
            </span>
          </button>
        </div>
      )}

      <BottomNav
        activeTab={activeTab}
        onNavigate={navigateTo}
        orderCount={
          session.role === 'maker'
            ? orders.filter((o) => o.makerId === activeMaker.id).length
            : customerOrders.length
        }
        role={session.role}
        signedIn={session.signedIn}
      />

      <SearchModal
        isOpen={searchOpen}
        products={products}
        makers={makers}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(item) => setSelectedProduct(item)}
        onSelectMaker={handleViewMakerProfile}
        onNavigate={navigateTo}
      />

      <ProductDetailModal
        product={selectedProduct}
        allProducts={products}
        makers={makers}
        reviews={reviews}
        isSaved={selectedProduct ? savedProductIds.includes(selectedProduct.id) : false}
        isMakerAccount={isMakerAccount}
        isGuest={!session.signedIn || session.role === 'guest'}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(item) => setSelectedProduct(item)}
        onCustomizeIn3D={handleCustomizeCatalogItem}
        onAddToCart={(item) => {
          handleAddProductToCart(item);
        }}
        onToggleSave={handleToggleSaveProduct}
        onViewMakerProfile={handleViewMakerProfile}
        onSubmitQuoteRequest={handleSubmitQuoteFromProduct}
        onRequireAuthPrompt={(makerId) => {
          setSelectedProduct(null);
          handleRequireAuthPrompt(makerId);
        }}
      />

      <SignInToContinueModal
        isOpen={authPromptOpen}
        onClose={() => setAuthPromptOpen(false)}
        onSignIn={() => {
          setAuthPromptOpen(false);
          setOpenCartAfterAuth(false);
          setAuthMode('signin');
          setAuthRoleChoice('customer');
          setActiveTab('signin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onCreateAccount={() => {
          setAuthPromptOpen(false);
          setOpenCartAfterAuth(false);
          setAuthMode('signup');
          setAuthRoleChoice('customer');
          setActiveTab('signin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        session={session}
        initialStep={cartInitialStep}
        onClose={() => setCartOpen(false)}
        onUpdateQty={(itemId, delta) => {
          setCart((prev) =>
            prev
              .map((c) =>
                c.id === itemId ? { ...c, quantity: c.quantity + delta } : c
              )
              .filter((c) => c.quantity > 0)
          );
        }}
        onRemoveItem={(itemId) => {
          setCart((prev) => prev.filter((c) => c.id !== itemId));
        }}
        onRequireAuth={(mode) => {
          setOpenCartAfterAuth(true);
          setAuthMode(mode);
          setAuthRoleChoice(mode === 'signup' ? 'customer' : null);
          setActiveTab('signin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onPlaceOrder={handlePlaceOrderFromCart}
        onNavigate={navigateTo}
      />

      {/* Notification Toast */}
      {toast && (
        <div
          role="status"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#33302a] text-[#f7f0e6] px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs sm:text-sm font-medium max-w-[90vw]"
        >
          <span className="material-symbols-outlined text-[#c8ead8] text-[19px] shrink-0">
            check_circle
          </span>
          <span className="truncate">{t(toast.key, toast.params)}</span>
        </div>
      )}
    </div>
  );
}
