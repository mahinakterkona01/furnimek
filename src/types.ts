export type AppTab = 'home' | 'catalog' | '3d-studio' | 'makers' | 'orders' | 'signin';

export type Language = 'en' | 'bn';

export type UserRole = 'client' | 'maker';

export type FurnitureCategory =
  | 'wardrobe'
  | 'sofa'
  | 'bed'
  | 'table'
  | 'desk'
  | 'sideboard';

export type MaterialId = 'teak' | 'walnut' | 'oak' | 'black' | 'forest' | 'cane';

export type RoomFilter = 'all' | 'living' | 'bedroom' | 'dining' | 'office';

export interface StudioModules {
  hangingRod: boolean;
  drawers: boolean;
  led: boolean;
  mirror: boolean;
}

export interface StudioConfig {
  designCode: string;
  furnitureType: FurnitureCategory;
  title: string;
  width: number;
  height: number;
  depth: number;
  materialId: MaterialId;
  modules: StudioModules;
  budgetTarget: number;
  isOptimized: boolean;
  roomId: string;
  doorsOpen: boolean;
}

export interface MaterialOption {
  id: MaterialId;
  name: string;
  shortName: string;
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
  title: string;
  subtitle: string;
  room: Exclude<RoomFilter, 'all'>;
  category: FurnitureCategory;
  materialName: string;
  materialId: MaterialId;
  badgeLeft: string;
  dimsSummary: string;
  rating: number;
  reviews: number;
  leadDays: number;
  specs: string[];
  startingPrice: number;
  defaultDims: { width: number; height: number; depth: number };
  imageUrl: string;
  imageAlt: string;
  parametric3D: boolean;
}

export interface RoomPreset {
  id: string;
  name: string;
  widthCm: number;
  depthCm: number;
  doorSwingCm: number;
}

export interface MakerProposal {
  id: string;
  name: string;
  location: string;
  distanceLabel: string;
  badge: string;
  badgeTone: 'tertiary' | 'secondary' | 'neutral';
  rating: number;
  reviews: number;
  leadDays: number;
  trustTag: string;
  trustIcon: string;
  materialsDesc: string;
  secondDescLabel: string;
  secondDesc: string;
  secondIcon: string;
  baseQuote: number;
  avatarUrl: string;
  avatarAlt: string;
  matrixWood: string;
  matrixHardware: string;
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

export interface OrderRecord {
  id: string;
  designCode: string;
  title: string;
  makerName: string;
  makerLocation: string;
  totalAmount: number;
  leadDays: number;
  createdAt: string;
  stageLabel: string;
  dimsSummary: string;
  materialName: string;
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

export interface UserSession {
  signedIn: boolean;
  name: string;
  phoneOrEmail: string;
  role: UserRole;
  avatarUrl: string;
}
