import {
  CatalogItem,
  FurnitureCategory,
  MakerProposal,
  MaterialOption,
  OrderRecord,
  RoomPreset,
  SavedBlueprint,
  StudioConfig,
} from '../types';

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCk_n95xOdoYdpQJfrriIT4iEWD-tgQ3qcwaT0rdhq7mYTuoLdNOui_jsayEESYpV3Sia9arVLlJiWo-De8G6o7JJqpxdT5KNx_iqlUKhym1HVlA5Y920r_LhlR7ya5N5H3oYRJt4yU4A9ocToMjO7E-Mp10_5DPAB9cB-4pZVDSSB4v6xhON9NX9tzUdO5hDLqaiHyNBArEfn8dVmprEzcqcsIPFZDn3KrNpnsoWup';

export const PROFILE_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDMpuEudKV6Idbl7pMNSLFXuswMVNeNvHpJ_9YMPtAnCY9VXQK8mpg2Awa7EbtFlKdKsd1t4eFQFKKnoaj3Z7jN5CvvGxDOvD18a1M1zQmTmEGVj5hrdxDDgXoYDomgwWbgjfoyd7GKyhkX_vOUsQ5YqplXA0rbAYmgho9eEr8gp3G0f-58YLQuPFbbFgOkmqJUUS9bT79lvWsMewKb8euIBBJxBwwMq8Fen5KCmwnO';

export const BLUEPRINT_THUMB_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDRPRvd56aAQt5a8_BWu0olG46BhwBGSMqzMutI92Av1MQn_bRo-CLpEqovFG94pj58URbj0euTU9xPa48Sv9O6OGHTPmDYwyGpRs5uoHo-BoitTfC5HvvMuFRNbEZZFtpIecutD-DGQT0AD0mY_0AZut8hkSpaK78VDasMLkluOl5sLdGcyx2a4YmPhXntefeqlLdkftpgESkUqO6aDuY43dB6tSEFnJ203mKwcgPn';

export const CRAFTSMEN_AVATARS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCe8zSIjH6a37-3OUtKQjsBTRz-Gc488PzvWE-S4OF0pDuX9Z2s5y0mAjgr2AsPmbsYEgW3TsIWhcky5tDqAB_UXos1_lKdsp05IYNvCcssMarH8cBBkmHtjrrG6E_sgj9D7ON0660nUcvDFWJppw_et0cpEEM3AwXgS7mUvhhWYgRoE6P_uqds3JyktGiSFkUA8VEKx10eF00dzCyLMkrZkrPCP4vfRawJuQ3X2jWi',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCJqvCjt8wAfpdQDwMHPIRzrIMRE29R4JF1KYYJ1VAHe-PfMzIQSaqpxo0hNlbq-rlfyRLri9HXICs89w76HLkQSKX-oBK0MEszzMzdZLD1Zmp7SFr8ejcMcf-rysBWFweD7VozRv78EGvAB5CsFdiiyhmuYBOl955Mn2cb6X6FKSU0J9vbff7uiw1IOMapdiwYGM6frgS0vLE_L5XMorY_9kNaAuiscMJ-9JoikBG1',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDtfCIQhp6su1HSP0oz4zV_hIi8_CT51IAWHIblub1JgE64BfZNqSHXexWeIibb_AK09gjvRmqgeHERP6UEwNL2hHxoSyeozMXhY_09dCpt20Yesa_MYC3TASdr9u1IlZABCN2knBORL7RLCPWSlj-GLwSsXjFz1peQJuH0VUtKAkrAiIpCq5joBQqoCaomSP7XTev5oz4kK34_AUr6jMmixWH_yftrD0TkKA_dcOPi',
];

export interface HeroShowcaseModel {
  category: FurnitureCategory;
  tabLabel: string;
  name: string;
  dims: string;
  price: number;
  imageUrl: string;
  imageAlt: string;
  defaultConfig: Partial<StudioConfig>;
}

export const HERO_SHOWCASE_MODELS: HeroShowcaseModel[] = [
  {
    category: 'sofa',
    tabLabel: 'Sofa',
    name: 'Kobenhavn 3-Seater',
    dims: 'W 210 × D 88 × H 78 cm',
    price: 44500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIUZeZzThRMIkXc4dq8HIdxREYJfOSeECzQDupC4HjKQ5HsymK5tfLNq2T-40Cx4yR8ovyTIjv9kFvv6R0cyUVBNCEGNlNpJlIkgN32dJRhdT5w_lRnGtqNv0jXMoxzt2jbsYJ7bzitvG6WMzWKKozW4tzj-Fj_SzsolzpB_2eZQz2tWYlx5s4xpZFxoU2iMYPR0-lOGsCbAHZoy7TVf0r10fZXDoxuhkjWKKhrDg3',
    imageAlt:
      'Scandinavian minimalist three seater sofa with organic linen fabric upholstery and tapered white oak legs',
    defaultConfig: {
      furnitureType: 'sofa',
      title: 'Kobenhavn 3-Seater Sofa',
      width: 210,
      height: 78,
      depth: 88,
      materialId: 'oak',
    },
  },
  {
    category: 'bed',
    tabLabel: 'Bed',
    name: 'Aarhus Platform Bed',
    dims: 'W 180 × D 205 × H 90 cm',
    price: 52000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcBNodpDvgjX4YVrv6kBnSdFz9eWs20kmgIme_H_m5QGK3octH3M5cZ48aBHgqrWs6r8RPR6FU06W4kOKzGLO3LZFwucBdqASWJ5ncvMZi_JCjqMETgi8dOXI9ZW4c3j4pI7s-3eywCjmqNcPZgPfl71upNp4GybD1Hus1c5suXpLMFXMphMexgPcK58J06X-cy9Zsc6G2-dUgRprvO1b-k2d_GjUk84xBerfq7ocW',
    imageAlt: 'Nordic low profile platform bed frame made of solid oak with floating nightstands',
    defaultConfig: {
      furnitureType: 'bed',
      title: 'Aarhus Platform Bed',
      width: 180,
      height: 90,
      depth: 205,
      materialId: 'oak',
    },
  },
  {
    category: 'wardrobe',
    tabLabel: 'Wardrobe',
    name: 'Nordic Sliding Wardrobe',
    dims: 'W 180 × D 60 × H 210 cm',
    price: 38500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCX5ny5zwT-DVDrjYthWIsm3w2MLeEuE_Ry7oqQ7i8aoUyn8AgSqw5-nY8PA54IFpNVweRxq-FqmHXjaco104OcDdG0l_-mtc0dRncEJ5nh2RfxtS-InZZK_JSUEeSv-CnGGOxhuc0Eld2KXhL1zfycFVPa1TK1HGsZKJxNGwm1t2X2rB5NEd22B32ijh5ka_gDTLscDGuqu7gMRshiqJ6S3idUSpo37CiLQ73wY-Xx',
    imageAlt: 'Modern built-in architectural wooden wardrobe with slatted doors in Burma teak',
    defaultConfig: {
      furnitureType: 'wardrobe',
      title: 'Nordic Sliding Wardrobe',
      width: 180,
      height: 210,
      depth: 60,
      materialId: 'teak',
    },
  },
  {
    category: 'table',
    tabLabel: 'Dining Table',
    name: 'Fjord Dining Table',
    dims: 'W 180 × D 95 × H 76 cm',
    price: 32000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtabD4nGSXmZV4ORmni9LMF9Gh3uxE2Ncm5fT2iS0-rre8CM5BXoHEIVkD58Xu7V0uTBKpcPali2Mt3gBJVplI9AsO0QHfMyfqZZS8DL-epjJNuQDr8XUyxE43GZSMh4CXZCHvM-kuUTh__sgi1DKl1MCY3ebLyHqfo6oytWTj3HspUR8qkgZTh6bpkzsDfi5IBQwzGQ6BY74Tsjis3hKBif3Cfo2qNj3flMJKa49L',
    imageAlt: 'Minimalist teak wooden dining table in a bright Scandinavian dining room',
    defaultConfig: {
      furnitureType: 'table',
      title: 'Fjord Solid Dining Table',
      width: 180,
      height: 76,
      depth: 95,
      materialId: 'walnut',
    },
  },
  {
    category: 'desk',
    tabLabel: 'Office Desk',
    name: 'Studio Craft Workbench',
    dims: 'W 150 × D 70 × H 75 cm',
    price: 27500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDq32C9cVwRpyGNdMl-682jHpEMAnIO_Mp3rfrBdWTpkNMFFxcGZFDQFbV-BHbmiO1zCj_ucEWtWD4vdScTy_vmSvhoY0t6HHzgJ-d1AViIs-3uaoOZ6YX-1yBkrZfDJB8Jst80hPBNe4TrkaRzUmy1snK1NiBW3I3-5VWguKPKkkNF_QZdH7lFNjnWjrK51Ti_pyVdKYBYbcg_mTl4_zPfpHbOmZ9L-GVgxemR4BLa',
    imageAlt: 'Architectural timber writing desk with solid brass drawer pulls',
    defaultConfig: {
      furnitureType: 'desk',
      title: 'Studio Craft Workbench',
      width: 150,
      height: 75,
      depth: 70,
      materialId: 'oak',
    },
  },
];

export const HOME_CATEGORIES = [
  {
    id: 'dining',
    title: 'Dining Tables',
    variations: '320 Variations',
    room: 'dining' as const,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtabD4nGSXmZV4ORmni9LMF9Gh3uxE2Ncm5fT2iS0-rre8CM5BXoHEIVkD58Xu7V0uTBKpcPali2Mt3gBJVplI9AsO0QHfMyfqZZS8DL-epjJNuQDr8XUyxE43GZSMh4CXZCHvM-kuUTh__sgi1DKl1MCY3ebLyHqfo6oytWTj3HspUR8qkgZTh6bpkzsDfi5IBQwzGQ6BY74Tsjis3hKBif3Cfo2qNj3flMJKa49L',
    imageAlt: 'Minimalist wooden dining table made of teak wood',
  },
  {
    id: 'beds',
    title: 'Platform Beds',
    variations: '190 Variations',
    room: 'bedroom' as const,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcBNodpDvgjX4YVrv6kBnSdFz9eWs20kmgIme_H_m5QGK3octH3M5cZ48aBHgqrWs6r8RPR6FU06W4kOKzGLO3LZFwucBdqASWJ5ncvMZi_JCjqMETgi8dOXI9ZW4c3j4pI7s-3eywCjmqNcPZgPfl71upNp4GybD1Hus1c5suXpLMFXMphMexgPcK58J06X-cy9Zsc6G2-dUgRprvO1b-k2d_GjUk84xBerfq7ocW',
    imageAlt: 'Scandinavian platform bed frame crafted from white oak',
  },
  {
    id: 'desks',
    title: 'Work Desks',
    variations: '410 Variations',
    room: 'office' as const,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDq32C9cVwRpyGNdMl-682jHpEMAnIO_Mp3rfrBdWTpkNMFFxcGZFDQFbV-BHbmiO1zCj_ucEWtWD4vdScTy_vmSvhoY0t6HHzgJ-d1AViIs-3uaoOZ6YX-1yBkrZfDJB8Jst80hPBNe4TrkaRzUmy1snK1NiBW3I3-5VWguKPKkkNF_QZdH7lFNjnWjrK51Ti_pyVdKYBYbcg_mTl4_zPfpHbOmZ9L-GVgxemR4BLa',
    imageAlt: 'Modern ergonomic wooden executive desk with brass drawer pulls',
  },
  {
    id: 'bookcases',
    title: 'Bookcases',
    variations: '115 Variations',
    room: 'living' as const,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAcHCdaiIar-eS10PnRD5uisumjIy5cbw6l9kCrsRgwm7vYzopRpubBY4T3mLWB9_v1RWANPo5336P3yhsb0PzMDPZDtUTyzIpM-bdu_HSEFoIhZE8p1MCFHYVrdbxcl0Tfsd7Mxg1z2sa0CoUBbzryMYDCTzl5hItlFaa5bRA1n_ZMrEAQ_dMBiTKIyFa2HTjT4hDVEJmmOXboJN_PAILQXSXxoCtclM4vt6y2Z9hw',
    imageAlt: 'Modular minimalist wooden bookshelf with open geometric cubbies',
  },
];

export const MATERIAL_OPTIONS: MaterialOption[] = [
  {
    id: 'teak',
    name: 'Natural Teak',
    shortName: 'Teak Wood',
    hex: '#855230',
    secondaryHex: '#a76c44',
    priceDelta: 0,
    roughness: 0.56,
    metalness: 0.04,
    grainContrast: 0.22,
    pattern: 'wood',
  },
  {
    id: 'walnut',
    name: 'Dark Walnut',
    shortName: 'Dark Walnut',
    hex: '#4a3022',
    secondaryHex: '#634230',
    priceDelta: 2400,
    roughness: 0.48,
    metalness: 0.05,
    grainContrast: 0.28,
    pattern: 'wood',
  },
  {
    id: 'oak',
    name: 'White Oak',
    shortName: 'White Oak',
    hex: '#cbb592',
    secondaryHex: '#dcc8a8',
    priceDelta: 1200,
    roughness: 0.62,
    metalness: 0.02,
    grainContrast: 0.16,
    pattern: 'wood',
  },
  {
    id: 'black',
    name: 'Matte Obsidian',
    shortName: 'Matte Obsidian',
    hex: '#222120',
    secondaryHex: '#33312f',
    priceDelta: 800,
    roughness: 0.72,
    metalness: 0.1,
    grainContrast: 0.06,
    pattern: 'matte',
  },
  {
    id: 'forest',
    name: 'Nordic Forest',
    shortName: 'Nordic Forest',
    hex: '#2d4b3e',
    secondaryHex: '#3d6152',
    priceDelta: 1800,
    roughness: 0.66,
    metalness: 0.04,
    grainContrast: 0.08,
    pattern: 'matte',
  },
  {
    id: 'cane',
    name: 'Cane Mesh',
    shortName: 'Cane Mesh',
    hex: '#d4b886',
    secondaryHex: '#b8965d',
    priceDelta: 3500,
    roughness: 0.78,
    metalness: 0.02,
    grainContrast: 0.25,
    pattern: 'cane',
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'wardrobe-teak',
    title: 'Nordic Slatted Teak Wardrobe',
    subtitle: 'Louvered sliding doors with concealed brass mortise joinery.',
    room: 'bedroom',
    category: 'wardrobe',
    materialName: 'Burma Teak',
    materialId: 'teak',
    badgeLeft: 'Customizable 3D',
    dimsSummary: 'W: 160–240 cm · D: 60 cm',
    rating: 4.9,
    reviews: 42,
    leadDays: 14,
    specs: ['Est. 14 Days', 'Dhaka Artisan Hub', 'Lifetime Joinery Warranty'],
    startingPrice: 42000,
    defaultDims: { width: 180, height: 210, depth: 60 },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCX5ny5zwT-DVDrjYthWIsm3w2MLeEuE_Ry7oqQ7i8aoUyn8AgSqw5-nY8PA54IFpNVweRxq-FqmHXjaco104OcDdG0l_-mtc0dRncEJ5nh2RfxtS-InZZK_JSUEeSv-CnGGOxhuc0Eld2KXhL1zfycFVPa1TK1HGsZKJxNGwm1t2X2rB5NEd22B32ijh5ka_gDTLscDGuqu7gMRshiqJ6S3idUSpo37CiLQ73wY-Xx',
    imageAlt:
      'Minimalist modern Scandinavian wardrobe crafted from Burma teak with vertical slatted doors',
    parametric3D: true,
  },
  {
    id: 'bed-kyoto',
    title: 'Kyoto Minimalist Low Bed',
    subtitle: 'Includes dual floating nightstands with concealed cable runs.',
    room: 'bedroom',
    category: 'bed',
    materialName: 'Solid White Oak',
    materialId: 'oak',
    badgeLeft: '3D Ready',
    dimsSummary: 'King / Queen · Low 18 cm deck',
    rating: 4.9,
    reviews: 68,
    leadDays: 10,
    specs: ['Est. 10 Days', 'Zero-Hardware Joinery'],
    startingPrice: 34500,
    defaultDims: { width: 180, height: 90, depth: 205 },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBya_E3RvOAFeBhRuX1UrFtwtvn2SUFfJP4YBhDWD0HPNkGLrXl4n7gMlvAk0YxdVpHnvHvvQjZI_IQm_i8-pds7WG8Bk2FVOSdcREAWLJKt1Hd1A2A3_GBsQBmswTANsx-_x_WqrNUj4lWaKds4iZRB_2XpCtcLEX161OorzhorXTkBTL9ws-2B8jaJ9Dzgm-8LT-CJ5CAMtq6GwDRSwWIzXRGAJCz-tspRxLpRmY5',
    imageAlt:
      'Japandi low-profile platform bed with integrated floating cantilevered nightstands in white oak',
    parametric3D: true,
  },
  {
    id: 'sofa-komorebi',
    title: 'Komorebi 3-Seater Bouclé Sofa',
    subtitle: 'Modular arm & chaise configurations with high-density ergonomic latex foam.',
    room: 'living',
    category: 'sofa',
    materialName: 'Belgian Bouclé',
    materialId: 'oak',
    badgeLeft: 'Modular Config',
    dimsSummary: 'Length: 210–300 cm modular',
    rating: 4.9,
    reviews: 53,
    leadDays: 12,
    specs: ['Est. 12 Days', 'Water-repellent Bouclé'],
    startingPrice: 56000,
    defaultDims: { width: 220, height: 78, depth: 92 },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDoXq50xEu-6v6WOco_NX73unqOjX09oXsxr8-YmSWa7Jc2vzjmUYNBTOg8qizymuDQnTTMEdxVb6uRWSyrTfpPUnWWUelplIsFoCIjFjcHtuDKIN2X0Fy2hzJLSpkZ2wJJKaPsRxl4W1uerOcXfISgfxZGAlEriB_AOMWLIVsyxUBSTbdAQCIEOVPZLylI0t-ociJeHwk3RKvvsrwN0Dj-zT7Llmsujx7OgcllbivK',
    imageAlt:
      'Organic curved 3-seater modular sofa upholstered in ivory bouclé textile with walnut base rail',
    parametric3D: true,
  },
  {
    id: 'table-aethel',
    title: 'Aethel Walnut Extendable Table',
    subtitle: 'Smooth butter-glide aluminum extension rail with book-matched timber grain.',
    room: 'dining',
    category: 'table',
    materialName: 'Solid Walnut',
    materialId: 'walnut',
    badgeLeft: 'Extendable Gear',
    dimsSummary: '6 to 8 Seater (180–260 cm)',
    rating: 4.9,
    reviews: 39,
    leadDays: 16,
    specs: ['Est. 16 Days', 'Hand-rubbed Hardwax Finish'],
    startingPrice: 48000,
    defaultDims: { width: 200, height: 76, depth: 95 },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDT3_fgDPairpnlXPDOYjManWigm1rXdKK4UtlMHjZr1qMpwOn2zR_Ln7BK1tUkl_cFKRRloOe787GiNuTcwwxs2bvIqnTmuJciMzX0BfXHtC_rBhXfYwr8bR2U2HeO7dMc2OPVCdBAllExD7KFVgrqxzjb95JPu9F8lSYlESk_lBe5OJ5m3h6IW6XBTlMaI9vFtoaaW_0Wf3QOgGlnTmEhN6XO7Kvgd_h4rlR_XOVM',
    imageAlt:
      'Architectural solid walnut extendable dining table with chamfered edge and cross trestle base',
    parametric3D: true,
  },
  {
    id: 'desk-ergocraft',
    title: 'ErgoCraft Oak Office Desk',
    subtitle: 'Built-in magnetic timber cable trunking with flush dual AC grommets.',
    room: 'office',
    category: 'desk',
    materialName: 'Solid Oak',
    materialId: 'oak',
    badgeLeft: 'Smart Dims',
    dimsSummary: 'W: 120–180 cm · D: 70 cm',
    rating: 4.9,
    reviews: 31,
    leadDays: 8,
    specs: ['Est. 8 Days', 'Dual Monitor Ready'],
    startingPrice: 29500,
    defaultDims: { width: 150, height: 75, depth: 70 },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCVP_hKZ3EXaTwFRf1Ci2yKysoAUG84C4p4vvCsH1NUKELmioqSETRcdiD1y1h19Fvnud8NT8MUZGc3Bw7IbTO6rjzCDFovhtPSyUQOg4VDgjZJVcLuttsid_9XSEieldMKzrd3MbGQ_Lk8u8Qx1aSz-FMAl3h8O68fuVlgOFCk7Ibvzpa31f7salk4ralv-l7-qPDdxUII4eE1ar0e_SFQlbE0-cphgZ01M-1yf5XK',
    imageAlt:
      'Ergonomic minimalist executive desk in matte natural white oak with concealed cable channel',
    parametric3D: true,
  },
  {
    id: 'sideboard-archiform',
    title: 'ArchiForm Fluted Sideboard / Console',
    subtitle: 'Acoustic perforated back panel with bespoke fluted tamboured door options.',
    room: 'living',
    category: 'sideboard',
    materialName: 'Smoked Ash',
    materialId: 'black',
    badgeLeft: 'Custom Doors',
    dimsSummary: 'W: 180–220 cm · H: 50 cm',
    rating: 4.9,
    reviews: 24,
    leadDays: 11,
    specs: ['Est. 11 Days', 'Blackened Steel Sled'],
    startingPrice: 24000,
    defaultDims: { width: 185, height: 68, depth: 45 },
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAFaKAj6zQgvQ5ZxO0Eo0E7XabnWkYmNoGdwP3_8Pbnqi-IQxc6KqZunRMHK7_4eC6EDUro_ZG_pK0HvuLzCeY-LdW2mA9bPkUE5VRh9dKWKFibD8LE3-5BhJE9HQ-OeclfnTwnyLN76NoX_gq8Tilf9vWbXLuRbEhnk5C7jU8LcgsRxe8uCV6PgjBH90q53lhBf7ZqT6Edb3IzvINRPC7TJ3EqlcO5WqAJPNdtKqMc',
    imageAlt:
      'Contemporary low TV console credenza with fluted tamboured sliding slats and steel sled base',
    parametric3D: false,
  },
];

export const ROOM_PRESETS: RoomPreset[] = [
  { id: 'master-bedroom', name: 'Master Bedroom', widthCm: 360, depthCm: 300, doorSwingCm: 85 },
  { id: 'compact-dhaka', name: 'Compact Dhaka Flat', widthCm: 270, depthCm: 240, doorSwingCm: 75 },
  { id: 'banani-living', name: 'Banani Living Suite', widthCm: 480, depthCm: 380, doorSwingCm: 90 },
  { id: 'home-studio', name: 'Study & Home Office', widthCm: 310, depthCm: 260, doorSwingCm: 80 },
];

export const DEFAULT_STUDIO_CONFIG: StudioConfig = {
  designCode: 'FMK-82A1',
  furnitureType: 'wardrobe',
  title: 'Nordic Sliding Wardrobe',
  width: 180,
  height: 210,
  depth: 60,
  materialId: 'teak',
  modules: {
    hangingRod: true,
    drawers: true,
    led: true,
    mirror: false,
  },
  budgetTarget: 35000,
  isOptimized: false,
  roomId: 'master-bedroom',
  doorsOpen: false,
};

export function calculateStudioPricing(config: StudioConfig) {
  const baseMap: Record<FurnitureCategory, number> = {
    wardrobe: 26500,
    sofa: 37500,
    bed: 29500,
    table: 28000,
    desk: 22500,
    sideboard: 20500,
  };

  const refDims: Record<FurnitureCategory, { w: number; h: number; d: number }> = {
    wardrobe: { w: 180, h: 210, d: 60 },
    sofa: { w: 210, h: 78, d: 88 },
    bed: { w: 180, h: 90, d: 205 },
    table: { w: 180, h: 76, d: 95 },
    desk: { w: 150, h: 75, d: 70 },
    sideboard: { w: 185, h: 68, d: 45 },
  };

  const ref = refDims[config.furnitureType];
  const volumeRatio =
    (config.width * config.height * config.depth) / (ref.w * ref.h * ref.d);
  const clampedRatio = Math.max(0.75, Math.min(1.55, volumeRatio));

  const mat = MATERIAL_OPTIONS.find((m) => m.id === config.materialId) || MATERIAL_OPTIONS[0];

  const coreCost = Math.round((18200 * (baseMap[config.furnitureType] / 26500) * clampedRatio) / 100) * 100;
  const finishCost = Math.round(((8500 + mat.priceDelta) * (config.isOptimized ? 0.62 : 1)) / 100) * 100;
  const hardwareBase =
    (config.modules.drawers ? 3200 : 0) +
    (config.modules.led ? 1800 : 0) +
    (config.modules.mirror ? 2100 : 0) +
    4800;
  const hardwareCost = Math.round((hardwareBase - (config.isOptimized ? 1400 : 0)) / 100) * 100;
  const craftCost = 7000;

  const total = coreCost + finishCost + hardwareCost + craftCost;
  const unoptimizedTotal =
    coreCost +
    Math.round((8500 + mat.priceDelta) / 100) * 100 +
    hardwareBase +
    craftCost;

  return {
    coreCost,
    finishCost,
    hardwareCost,
    craftCost,
    total,
    savings: Math.max(4600, unoptimizedTotal - total),
  };
}

export const MAKER_PROPOSALS: MakerProposal[] = [
  {
    id: 'artisan-woodcraft',
    name: 'Artisan Woodcraft Studio',
    location: 'Mirpur 10, Dhaka',
    distanceLabel: '4.2 km away',
    badge: 'MASTER',
    badgeTone: 'tertiary',
    rating: 4.9,
    reviews: 142,
    leadDays: 12,
    trustTag: 'Escrow Active',
    trustIcon: 'verified',
    materialsDesc: 'Genuine Burma Teak Veneer + Häfele soft-close concealed hinges.',
    secondDescLabel: 'Joinery:',
    secondDesc: 'Traditional mortise & tenon internal chassis with polyurethane moisture seal.',
    secondIcon: 'carpenter',
    baseQuote: 38500,
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC1xDLF9aKzWWuEtFYSqHJD2NOt85mz2gpaWNbd0D-BJqPFdP0jSn7ibgq0yiTs0s29gCSIpRIH3iLiOfzkUsfRYJT7nn1EQpSPwJ9ZEnp3NjDrAA5Gje8WpuZulc1LBkGTwgiYILyc670id5WKRnr0LjHuMOBV3_EqQ9gKZqDDc1Ap0PJCBbCLsVWhOe-IOPwkIM6FEmiPjN_3zeZqJOieivIeKQVIb05wzxbLZTn6',
    avatarAlt: 'Master wood artisan inside woodworking atelier in Dhaka',
    matrixWood: 'Burma Teak',
    matrixHardware: 'Hafele Soft',
  },
  {
    id: 'heritage-joinery',
    name: 'Heritage Joinery & Co.',
    location: 'Badda, Dhaka',
    distanceLabel: '8.6 km away',
    badge: 'BEST VALUE',
    badgeTone: 'secondary',
    rating: 4.8,
    reviews: 98,
    leadDays: 15,
    trustTag: 'Kiln Dried',
    trustIcon: 'handyman',
    materialsDesc: 'Solid Oak front doors + seasoned local Mahogany internal skeleton.',
    secondDescLabel: 'Finish:',
    secondDesc: 'Natural linseed hand-rubbed oil, non-toxic satin sheen.',
    secondIcon: 'brush',
    baseQuote: 36200,
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCeMcGIv2Nu4oUncvy_lTH8rH_gE-TEq_wizsivxy-YH9oupcjIIMjXK0JtlH0FS0gayUUDc6K75He1obnOpjLvnCdbN4qj7zbOzdbGKrsMvWd2-wfkwAI7oqvKSdbr7rzOdomJLgyQjmkBYPM3tTIpZ2tLfKFlaTJxcKbvFAllpe6NVrVFMRayrEXEmSzmUeXnHty_QhF7G4CYDce4q6ABGJzdfMZN6iX3YHwjjppO',
    avatarAlt: 'Traditional joinery team shaping timber joints in Badda Dhaka',
    matrixWood: 'Oak/Mahogany',
    matrixHardware: 'Standard Brass',
  },
  {
    id: 'craftnest-modular',
    name: 'CraftNest Modular Labs',
    location: 'GEC Circle, Chittagong',
    distanceLabel: 'Intercity Delivery',
    badge: 'FAST-TRACK',
    badgeTone: 'neutral',
    rating: 5.0,
    reviews: 64,
    leadDays: 9,
    trustTag: '5-Yr Warranty',
    trustIcon: 'security',
    materialsDesc: '0.1mm CNC automated joinery, modular flat-pack or pre-assembled choice.',
    secondDescLabel: 'Warranty:',
    secondDesc: 'Complete 5-year anti-sag, anti-termite guarantee cert included.',
    secondIcon: 'verified',
    baseQuote: 41000,
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBPcMHtedqxGVopfXPvp5i5TqdIp9ABrbA0HqzEKihjs56zSngDsHotjNb2gV6fIGt0UlPyNNpPtEX7DxFVN4gWENyYaFCK2YXPxCZYE_st5_-DKAuFzHtCHp8SeJW_smPkUJxXcFM2q9fRnDm11qWpQbJhlg95t_Xeio23TGdy4vFAdZYaebo3pgr45MsudHZPI-ZVGoe2tBBIoY44ohvlKUEkdHTZ6ZVA7ZKettvg',
    avatarAlt: 'Precision CNC woodworking lab in Chittagong',
    matrixWood: 'HDF Teak Veneer',
    matrixHardware: 'Blum German',
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ORD-2026-419',
    designCode: 'FMK-74C2',
    title: 'Fjord 6-Seater Solid Gamari Dining Set',
    makerName: 'Artisan Woodcraft Studio',
    makerLocation: 'Mirpur 10, Dhaka',
    totalAmount: 58000,
    leadDays: 14,
    createdAt: 'Nov 19, 2026',
    stageLabel: 'Stage 2 · Framing & Joinery QA',
    dimsSummary: 'W 180 × D 95 × H 76 cm',
    materialName: 'Seasoned Chittagong Teak',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtabD4nGSXmZV4ORmni9LMF9Gh3uxE2Ncm5fT2iS0-rre8CM5BXoHEIVkD58Xu7V0uTBKpcPali2Mt3gBJVplI9AsO0QHfMyfqZZS8DL-epjJNuQDr8XUyxE43GZSMh4CXZCHvM-kuUTh__sgi1DKl1MCY3ebLyHqfo6oytWTj3HspUR8qkgZTh6bpkzsDfi5IBQwzGQ6BY74Tsjis3hKBif3Cfo2qNj3flMJKa49L',
    milestones: [
      {
        id: 'm1',
        title: 'Timber Seasoning & Moisture Check (10.4%)',
        percent: 30,
        amount: 17400,
        status: 'released',
        proofNote: 'Verified by Dhaka Guild Inspector · 3 timber core photos approved',
      },
      {
        id: 'm2',
        title: 'Mortise Joinery & Frame Assembly',
        percent: 40,
        amount: 23200,
        status: 'inspecting',
        proofNote: 'Workshop uploaded 4 progress photos · Awaiting your release sign-off',
      },
      {
        id: 'm3',
        title: 'Hardwax Finish & Banani Delivery',
        percent: 30,
        amount: 17400,
        status: 'locked',
        proofNote: 'Held securely in FurniMek Escrow until white-glove installation',
      },
    ],
  },
];

export const INITIAL_SAVED_BLUEPRINTS: SavedBlueprint[] = [
  {
    designCode: 'FMK-82A1',
    title: 'Nordic Sliding Wardrobe',
    furnitureType: 'wardrobe',
    dimsSummary: '180 × 210 × 60 cm',
    materialName: 'Natural Teak',
    estimatedPrice: 38500,
    savedAt: 'Saved today',
    config: DEFAULT_STUDIO_CONFIG,
  },
];

export const COPY = {
  en: {
    navHome: 'Home',
    navCatalog: 'Catalog',
    navStudio: '3D Studio',
    navMakers: 'Makers',
    navOrders: 'Orders',
    heroTitle: 'Furniture that starts with your idea.',
    heroDesc:
      'Design it your way. See it in 3D. Get it crafted by verified furniture makers across Bangladesh.',
    startDesigning: 'Start Designing',
    exploreCats: 'Explore (14+)',
    escrowSafe: '100% Escrow Safe',
    aiArchitect: 'AI Furniture Architect',
    openInStudio: 'Open in 3D Studio',
    compareMakers: 'Compare Makers',
    saveConfig: 'Save',
    requestQuotes: 'Request 3 Quotes',
  },
  bn: {
    navHome: 'হোম',
    navCatalog: 'ক্যাটালগ',
    navStudio: '৩ডি স্টুডিও',
    navMakers: 'কারিগর',
    navOrders: 'অর্ডার',
    heroTitle: 'আপনার ভাবনা থেকেই শুরু হোক আসবাবের নকশা।',
    heroDesc:
      'নিজের মতো ডিজাইন করুন, ৩ডি-তে দেখুন এবং বাংলাদেশের যাচাইকৃত কারিগরদের দিয়ে তৈরি করিয়ে নিন।',
    startDesigning: 'ডিজাইন শুরু করুন',
    exploreCats: 'ক্যাটাগরি (১৪+)',
    escrowSafe: '১০০% এসক্রো সুরক্ষা',
    aiArchitect: 'এআই ফার্নিচার আর্কিটেক্ট',
    openInStudio: '৩ডি স্টুডিওতে দেখুন',
    compareMakers: 'কারিগর তুলনা করুন',
    saveConfig: 'সেভ করুন',
    requestQuotes: '৩টি কোটেশন নিন',
  },
} as const;
