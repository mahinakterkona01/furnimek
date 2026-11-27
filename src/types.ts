export type AppTab =
  | 'home'
  | 'catalog'
  | '3d-studio'
  | 'makers'
  | 'orders'
  | 'maker-dashboard'
  | 'signin';

export type Language = 'en' | 'bn';

export interface LocalizedText {
  en: string;
  bn: string;
}

export type UserRole = 'guest' | 'customer' | 'maker';

export type FurnitureCategory =
  | 'wardrobe'
  | 'sofa'
  | 'bed'
  | 'table'
  | 'desk'
  | 'sideboard'
  | 'bookshelf'
  | 'cabinet';

export type CatalogSubCategory =
  | 'wardrobe'
  | 'bed'
  | 'sofa'
  | 'l_sofa'
  | 'dining_table'
  | 'office_desk'
  | 'tv_cabinet'
  | 'bookshelf'
  | 'kitchen_cabinet'
  | 'shoe_rack'
  | 'dressing_table'
  | 'lounge_chair'
  | 'coffee_table'
  | 'bedside_table'
  | 'storage_cabinet';

export type MaterialId = 'teak' | 'walnut' | 'oak' | 'black' | 'forest' | 'cane';

export type RoomFilter = 'all' | 'living' | 'bedroom' | 'dining' | 'office';

export type ProductionStageId =
  | 'order_confirmed'
  | 'design_review'
  | 'material_prep'
  | 'cutting'
  | 'assembly'
  | 'finishing'
  | 'quality_check'
  | 'ready_for_delivery'
  | 'delivered';

export interface StudioModules {
  hangingRod: boolean;
  drawers: boolean;
  led: boolean;
  mirror: boolean;
  doorsCount: number;
  drawersCount: number;
  shelvesCount: number;
  seatingCount: number;
  upholstery: 'boucle' | 'linen' | 'velvet';
  headboardStyle: 'slatted' | 'upholstered' | 'fluted';
  hydraulicStorage: boolean;
  extendableRail: boolean;
  cableManagement: boolean;
  chaiseModule: boolean;
  premiumHandles: boolean;
}

export interface StudioConfig {
  designCode: string;
  furnitureType: FurnitureCategory;
  title: string;
  titleLocalized?: LocalizedText;
  width: number;
  height: number;
  depth: number;
  materialId: MaterialId;
  modules: StudioModules;
  budgetTarget: number;
  isOptimized: boolean;
  roomId: string;
  doorsOpen: boolean;
  makerId?: string;
  sourceProductId?: string;
}

export interface StudioPricingBreakdown {
  baseFurniture: number;
  materialCost: number;
  componentsCost: number;
  customizationCost: number;
  optionalFeaturesCost: number;
  total: number;
  savings: number;
}

export interface MaterialOption {
  id: MaterialId;
  name: LocalizedText;
  shortName: LocalizedText;
  hex: string;
  secondaryHex: string;
  priceDelta: number;
  roughness: number;
  metalness: number;
  grainContrast: number;
  pattern: 'wood' | 'matte' | 'cane';
}

export interface CatalogItem {
  id: string;
  makerId: string;
  makerName: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  room: Exclude<RoomFilter, 'all'>;
  category: FurnitureCategory;
  subCategory?: CatalogSubCategory;
  materialName: LocalizedText;
  materialId: MaterialId;
  badgeLeft: LocalizedText;
  dimsSummary: LocalizedText;
  rating: number;
  reviews: number;
  leadDays: number;
  specs: LocalizedText[];
  startingPrice: number;
  defaultDims: { width: number; height: number; depth: number };
  imageUrl: string;
  imageAlt: LocalizedText;
  parametric3D: boolean;
  featured?: boolean;
  available?: boolean;
  customizableOptions?: string[];
  createdByMaker?: boolean;
}

export interface RoomPreset {
  id: string;
  name: LocalizedText;
  widthCm: number;
  depthCm: number;
  doorSwingCm: number;
}

export interface MakerMonthlyPoint {
  month: LocalizedText;
  revenue: number;
  orders: number;
}

export interface MakerAnalytics {
  totalSales: number;
  ordersCount: number;
  revenue: number;
  popularProductId: string;
  conversionRate: number;
  inquiriesCount: number;
  viewsCount: number;
  followersCount: number;
  qrScans?: number;
  qrVisits?: number;
  monthlySales: MakerMonthlyPoint[];
}

export interface MakerProposal {
  id: string;
  name: string;
  location: LocalizedText;
  distanceLabel: LocalizedText;
  badge: LocalizedText;
  badgeTone: 'tertiary' | 'secondary' | 'neutral';
  rating: number;
  reviews: number;
  leadDays: number;
  experienceYears: number;
  verifiedBadge: boolean;
  deliveryEstimate: LocalizedText;
  startingPrice: number;
  shortBio: LocalizedText;
  specialties: LocalizedText[];
  portfolioUrls: string[];
  analytics: MakerAnalytics;
  trustTag: LocalizedText;
  trustIcon: string;
  materialsDesc: LocalizedText;
  secondDescLabel: LocalizedText;
  secondDesc: LocalizedText;
  secondIcon: string;
  baseQuote: number;
  avatarUrl: string;
  avatarAlt: LocalizedText;
  matrixWood: LocalizedText;
  matrixHardware: LocalizedText;
  isCustomMaker?: boolean;
  qrToken?: string;
  qrRegeneratedAt?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'maker' | 'user' | 'system';
  text: string;
  time: string;
  attachment?: string;
}

export interface EscrowMilestone {
  id: string;
  title: string;
  percent: number;
  amount: number;
  status: 'released' | 'inspecting' | 'locked';
  proofNote: string;
}

export interface ProductionTimelineEntry {
  stage: ProductionStageId;
  updatedAt: string;
  note: string;
}

export interface DeliveryInfo {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  notes?: string;
}

export interface OrderRecord {
  id: string;
  designCode: string;
  title: string;
  titleLocalized?: LocalizedText;
  furnitureType?: FurnitureCategory;
  materialId?: MaterialId;
  makerId: string;
  makerName: string;
  makerLocation: string;
  productId?: string;
  customerId?: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryCity?: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  leadDays: number;
  createdAt: string;
  stageLabel: string;
  productionStage: ProductionStageId;
  timeline: ProductionTimelineEntry[];
  dimsSummary: string;
  materialName: string;
  customizationSummary?: string;
  imageUrl: string;
  milestones: EscrowMilestone[];
}

export interface SavedBlueprint {
  designCode: string;
  title: string;
  furnitureType: FurnitureCategory;
  dimsSummary: string;
  materialName: string;
  estimatedPrice: number;
  savedAt: string;
  config: StudioConfig;
}

export interface CartItem {
  id: string;
  productId?: string;
  makerId: string;
  makerName: string;
  title: string;
  titleLocalized?: LocalizedText;
  category: FurnitureCategory;
  materialId: MaterialId;
  materialName: string;
  width: number;
  height: number;
  depth: number;
  unitPrice: number;
  quantity: number;
  imageUrl: string;
  isCustom3D?: boolean;
  studioConfig?: StudioConfig;
  customizationSummary?: string;
}

export interface QuoteRequest {
  id: string;
  customerId: string;
  customerName: string;
  customerContact: string;
  makerId: string;
  makerName: string;
  productId?: string;
  designCode: string;
  title: string;
  titleLocalized?: LocalizedText;
  dimsSummary: string;
  materialName: string;
  estimatedBudget: number;
  quotedPrice?: number;
  message: string;
  makerReply?: string;
  status: 'pending' | 'quoted' | 'accepted';
  createdAt: string;
}

export interface ProductReview {
  id: string;
  productId?: string;
  makerId: string;
  customerId?: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt?: string;
  orderId?: string;
  verifiedPurchase?: boolean;
}

export interface UserSession {
  signedIn: boolean;
  userId: string;
  name: string;
  isGuest: boolean;
  phoneOrEmail: string;
  role: UserRole;
  avatarUrl: string;
  makerId?: string;
  city?: string;
  workshopLocation?: string;
  isDemoAccount?: boolean;
}

export interface RegisteredUserRecord {
  userId: string;
  role: 'customer' | 'maker';
  name: string;
  workshopName?: string;
  phoneOrEmail: string;
  city: string;
  avatarUrl: string;
  makerId?: string;
  passwordSalt: string;
  passwordHash: string;
  createdAt: string;
}
