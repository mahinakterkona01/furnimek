import bookshelfWalnutImg from '../assets/images/bookshelf_walnut_1795792944426.jpg';
import bedsideTableOakImg from '../assets/images/bedside_table_oak_1795792943666.jpg';
import caneWardrobeImg from '../assets/images/cane_wardrobe_teak_1795790688553.jpg';
import coffeeTableImg from '../assets/images/coffee_table_teak_1795790673719.jpg';
import conferenceTableImg from '../assets/images/conference_table_walnut_1795790687691.jpg';
import dressingTableImg from '../assets/images/dressing_table_oak_1795790673803.jpg';
import kitchenCabinetImg from '../assets/images/kitchen_cabinet_ash_1795790674661.jpg';
import loungeChairTeakImg from '../assets/images/lounge_chair_teak_1795792944493.jpg';
import lShapedSofaImg from '../assets/images/l_shaped_sofa_1795790672904.jpg';
import shoeRackImg from '../assets/images/shoe_rack_teak_1795790687138.jpg';
import storageCabinetTeakImg from '../assets/images/storage_cabinet_teak_1795792944345.jpg';
import tvCabinetWalnutImg from '../assets/images/tv_cabinet_walnut_1795792944503.jpg';
import { TranslationKey } from '../i18n/translations';
import {
  CatalogItem,
  CatalogSubCategory,
  FurnitureCategory,
  Language,
  LocalizedText,
  MakerProposal,
  MaterialId,
  MaterialOption,
  OrderRecord,
  ProductionStageId,
  ProductReview,
  QuoteRequest,
  RoomPreset,
  SavedBlueprint,
  StudioConfig,
  StudioModules,
  StudioPricingBreakdown,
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

const IMG_SOFA_LINEN =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAIUZeZzThRMIkXc4dq8HIdxREYJfOSeECzQDupC4HjKQ5HsymK5tfLNq2T-40Cx4yR8ovyTIjv9kFvv6R0cyUVBNCEGNlNpJlIkgN32dJRhdT5w_lRnGtqNv0jXMoxzt2jbsYJ7bzitvG6WMzWKKozW4tzj-Fj_SzsolzpB_2eZQz2tWYlx5s4xpZFxoU2iMYPR0-lOGsCbAHZoy7TVf0r10fZXDoxuhkjWKKhrDg3';
const IMG_BED_OAK =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBcBNodpDvgjX4YVrv6kBnSdFz9eWs20kmgIme_H_m5QGK3octH3M5cZ48aBHgqrWs6r8RPR6FU06W4kOKzGLO3LZFwucBdqASWJ5ncvMZi_JCjqMETgi8dOXI9ZW4c3j4pI7s-3eywCjmqNcPZgPfl71upNp4GybD1Hus1c5suXpLMFXMphMexgPcK58J06X-cy9Zsc6G2-dUgRprvO1b-k2d_GjUk84xBerfq7ocW';
const IMG_WARDROBE_TEAK =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCX5ny5zwT-DVDrjYthWIsm3w2MLeEuE_Ry7oqQ7i8aoUyn8AgSqw5-nY8PA54IFpNVweRxq-FqmHXjaco104OcDdG0l_-mtc0dRncEJ5nh2RfxtS-InZZK_JSUEeSv-CnGGOxhuc0Eld2KXhL1zfycFVPa1TK1HGsZKJxNGwm1t2X2rB5NEd22B32ijh5ka_gDTLscDGuqu7gMRshiqJ6S3idUSpo37CiLQ73wY-Xx';
const IMG_DINING_TEAK =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDtabD4nGSXmZV4ORmni9LMF9Gh3uxE2Ncm5fT2iS0-rre8CM5BXoHEIVkD58Xu7V0uTBKpcPali2Mt3gBJVplI9AsO0QHfMyfqZZS8DL-epjJNuQDr8XUyxE43GZSMh4CXZCHvM-kuUTh__sgi1DKl1MCY3ebLyHqfo6oytWTj3HspUR8qkgZTh6bpkzsDfi5IBQwzGQ6BY74Tsjis3hKBif3Cfo2qNj3flMJKa49L';
const IMG_DESK_WORKBENCH =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDq32C9cVwRpyGNdMl-682jHpEMAnIO_Mp3rfrBdWTpkNMFFxcGZFDQFbV-BHbmiO1zCj_ucEWtWD4vdScTy_vmSvhoY0t6HHzgJ-d1AViIs-3uaoOZ6YX-1yBkrZfDJB8Jst80hPBNe4TrkaRzUmy1snK1NiBW3I3-5VWguKPKkkNF_QZdH7lFNjnWjrK51Ti_pyVdKYBYbcg_mTl4_zPfpHbOmZ9L-GVgxemR4BLa';
const IMG_BOOKCASE_OAK =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAcHCdaiIar-eS10PnRD5uisumjIy5cbw6l9kCrsRgwm7vYzopRpubBY4T3mLWB9_v1RWANPo5336P3yhsb0PzMDPZDtUTyzIpM-bdu_HSEFoIhZE8p1MCFHYVrdbxcl0Tfsd7Mxg1z2sa0CoUBbzryMYDCTzl5hItlFaa5bRA1n_ZMrEAQ_dMBiTKIyFa2HTjT4hDVEJmmOXboJN_PAILQXSXxoCtclM4vt6y2Z9hw';
const IMG_BED_KYOTO =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBya_E3RvOAFeBhRuX1UrFtwtvn2SUFfJP4YBhDWD0HPNkGLrXl4n7gMlvAk0YxdVpHnvHvvQjZI_IQm_i8-pds7WG8Bk2FVOSdcREAWLJKt1Hd1A2A3_GBsQBmswTANsx-_x_WqrNUj4lWaKds4iZRB_2XpCtcLEX161OorzhorXTkBTL9ws-2B8jaJ9Dzgm-8LT-CJ5CAMtq6GwDRSwWIzXRGAJCz-tspRxLpRmY5';
const IMG_SOFA_BOUCLE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDoXq50xEu-6v6WOco_NX73unqOjX09oXsxr8-YmSWa7Jc2vzjmUYNBTOg8qizymuDQnTTMEdxVb6uRWSyrTfpPUnWWUelplIsFoCIjFjcHtuDKIN2X0Fy2hzJLSpkZ2wJJKaPsRxl4W1uerOcXfISgfxZGAlEriB_AOMWLIVsyxUBSTbdAQCIEOVPZLylI0t-ociJeHwk3RKvvsrwN0Dj-zT7Llmsujx7OgcllbivK';
const IMG_DINING_WALNUT =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDT3_fgDPairpnlXPDOYjManWigm1rXdKK4UtlMHjZr1qMpwOn2zR_Ln7BK1tUkl_cFKRRloOe787GiNuTcwwxs2bvIqnTmuJciMzX0BfXHtC_rBhXfYwr8bR2U2HeO7dMc2OPVCdBAllExD7KFVgrqxzjb95JPu9F8lSYlESk_lBe5OJ5m3h6IW6XBTlMaI9vFtoaaW_0Wf3QOgGlnTmEhN6XO7Kvgd_h4rlR_XOVM';
const IMG_DESK_ERGOCRAFT =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCVP_hKZ3EXaTwFRf1Ci2yKysoAUG84C4p4vvCsH1NUKELmioqSETRcdiD1y1h19Fvnud8NT8MUZGc3Bw7IbTO6rjzCDFovhtPSyUQOg4VDgjZJVcLuttsid_9XSEieldMKzrd3MbGQ_Lk8u8Qx1aSz-FMAl3h8O68fuVlgOFCk7Ibvzpa31f7salk4ralv-l7-qPDdxUII4eE1ar0e_SFQlbE0-cphgZ01M-1yf5XK';
const IMG_SIDEBOARD_FLUTED =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAFaKAj6zQgvQ5ZxO0Eo0E7XabnWkYmNoGdwP3_8Pbnqi-IQxc6KqZunRMHK7_4eC6EDUro_ZG_pK0HvuLzCeY-LdW2mA9bPkUE5VRh9dKWKFibD8LE3-5BhJE9HQ-OeclfnTwnyLN76NoX_gq8Tilf9vWbXLuRbEhnk5C7jU8LcgsRxe8uCV6PgjBH90q53lhBf7ZqT6Edb3IzvINRPC7TJ3EqlcO5WqAJPNdtKqMc';

const IMG_AVATAR_1 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC1xDLF9aKzWWuEtFYSqHJD2NOt85mz2gpaWNbd0D-BJqPFdP0jSn7ibgq0yiTs0s29gCSIpRIH3iLiOfzkUsfRYJT7nn1EQpSPwJ9ZEnp3NjDrAA5Gje8WpuZulc1LBkGTwgiYILyc670id5WKRnr0LjHuMOBV3_EqQ9gKZqDDc1Ap0PJCBbCLsVWhOe-IOPwkIM6FEmiPjN_3zeZqJOieivIeKQVIb05wzxbLZTn6';
const IMG_AVATAR_2 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCeMcGIv2Nu4oUncvy_lTH8rH_gE-TEq_wizsivxy-YH9oupcjIIMjXK0JtlH0FS0gayUUDc6K75He1obnOpjLvnCdbN4qj7zbOzdbGKrsMvWd2-wfkwAI7oqvKSdbr7rzOdomJLgyQjmkBYPM3tTIpZ2tLfKFlaTJxcKbvFAllpe6NVrVFMRayrEXEmSzmUeXnHty_QhF7G4CYDce4q6ABGJzdfMZN6iX3YHwjjppO';
const IMG_AVATAR_3 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBPcMHtedqxGVopfXPvp5i5TqdIp9ABrbA0HqzEKihjs56zSngDsHotjNb2gV6fIGt0UlPyNNpPtEX7DxFVN4gWENyYaFCK2YXPxCZYE_st5_-DKAuFzHtCHp8SeJW_smPkUJxXcFM2q9fRnDm11qWpQbJhlg95t_Xeio23TGdy4vFAdZYaebo3pgr45MsudHZPI-ZVGoe2tBBIoY44ohvlKUEkdHTZ6ZVA7ZKettvg';

export const IMAGE_PRESETS_FOR_MAKER: { id: string; label: LocalizedText; url: string }[] = [
  { id: 'wardrobe-teak', label: { en: 'Slatted Teak Wardrobe', bn: 'স্ল্যাটেড সেগুন ওয়ার্ডরোব' }, url: IMG_WARDROBE_TEAK },
  { id: 'cane-wardrobe', label: { en: 'Rattan Cane Wardrobe', bn: 'বেত ও সেগুন ওয়ার্ডরোব' }, url: caneWardrobeImg },
  { id: 'l-sofa', label: { en: 'L-Shaped Bouclé Sofa', bn: 'L-শেপ বুকলে সোফা' }, url: lShapedSofaImg },
  { id: 'bed-oak', label: { en: 'Oak Platform Bed', bn: 'ওক প্ল্যাটফর্ম খাট' }, url: IMG_BED_OAK },
  { id: 'dining-walnut', label: { en: 'Walnut Dining Table', bn: 'ওয়ালনাট ডাইনিং টেবিল' }, url: IMG_DINING_WALNUT },
  { id: 'coffee-table', label: { en: 'Teak Coffee Table', bn: 'সেগুন কফি টেবিল' }, url: coffeeTableImg },
  { id: 'lounge-chair', label: { en: 'Teak & Cane Lounge Chair', bn: 'সেগুন ও বেতের লাউঞ্জ চেয়ার' }, url: loungeChairTeakImg },
  { id: 'bedside-table', label: { en: 'Oak Bedside Nightstand', bn: 'ওক বেডসাইড টেবিল' }, url: bedsideTableOakImg },
  { id: 'tv-cabinet', label: { en: 'Walnut TV Console', bn: 'ওয়ালনাট টিভি ক্যাবিনেট' }, url: tvCabinetWalnutImg },
  { id: 'bookshelf-walnut', label: { en: 'Walnut Library Bookshelf', bn: 'ওয়ালনাট বুকশেলফ' }, url: bookshelfWalnutImg },
  { id: 'storage-cabinet', label: { en: 'Fluted Teak Storage Cabinet', bn: 'ফ্লুটেড সেগুন স্টোরেজ ক্যাবিনেট' }, url: storageCabinetTeakImg },
  { id: 'desk-oak', label: { en: 'Minimalist Oak Desk', bn: 'ওক অফিস ডেস্ক' }, url: IMG_DESK_ERGOCRAFT },
  { id: 'kitchen-cabinet', label: { en: 'Ash Kitchen Cabinet', bn: 'অ্যাশ কিচেন ক্যাবিনেট' }, url: kitchenCabinetImg },
  { id: 'bookshelf-oak', label: { en: 'Geometric Oak Bookshelf', bn: 'জ্যামিতিক ওক বুকশেলফ' }, url: IMG_BOOKCASE_OAK },
  { id: 'shoe-rack', label: { en: 'Teak Entryway Shoe Rack', bn: 'সেগুন জুতার র‍্যাক' }, url: shoeRackImg },
  { id: 'dressing-table', label: { en: 'Nordic Oak Vanity Table', bn: 'নর্ডিক ওক ড্রেসিং টেবিল' }, url: dressingTableImg },
  { id: 'conference-table', label: { en: 'Walnut Conference Table', bn: 'ওয়ালনাট কনফারেন্স টেবিল' }, url: conferenceTableImg },
];

export const PRODUCTION_STAGES: {
  id: ProductionStageId;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  icon: string;
}[] = [
  { id: 'order_confirmed', titleKey: 'pipeline.order_confirmed', descKey: 'pipeline.desc.order_confirmed', icon: 'receipt_long' },
  { id: 'design_review', titleKey: 'pipeline.design_review', descKey: 'pipeline.desc.design_review', icon: 'architecture' },
  { id: 'material_prep', titleKey: 'pipeline.material_prep', descKey: 'pipeline.desc.material_prep', icon: 'forest' },
  { id: 'cutting', titleKey: 'pipeline.cutting', descKey: 'pipeline.desc.cutting', icon: 'content_cut' },
  { id: 'assembly', titleKey: 'pipeline.assembly', descKey: 'pipeline.desc.assembly', icon: 'construction' },
  { id: 'finishing', titleKey: 'pipeline.finishing', descKey: 'pipeline.desc.finishing', icon: 'brush' },
  { id: 'quality_check', titleKey: 'pipeline.quality_check', descKey: 'pipeline.desc.quality_check', icon: 'verified' },
  { id: 'ready_for_delivery', titleKey: 'pipeline.ready_for_delivery', descKey: 'pipeline.desc.ready_for_delivery', icon: 'local_shipping' },
  { id: 'delivered', titleKey: 'pipeline.delivered', descKey: 'pipeline.desc.delivered', icon: 'home' },
];

export function getProductionStageIndex(stageId: ProductionStageId): number {
  const idx = PRODUCTION_STAGES.findIndex((s) => s.id === stageId);
  return idx === -1 ? 0 : idx;
}

export interface HeroShowcaseModel {
  category: FurnitureCategory;
  tabLabel: LocalizedText;
  name: LocalizedText;
  dims: LocalizedText;
  price: number;
  imageUrl: string;
  imageAlt: LocalizedText;
  defaultConfig: Partial<StudioConfig>;
}

export const HERO_SHOWCASE_MODELS: HeroShowcaseModel[] = [
  {
    category: 'sofa',
    tabLabel: { en: 'Sofa', bn: 'সোফা' },
    name: { en: 'Kobenhavn 3-Seater', bn: 'কোপেনহেগেন ৩-সিটার সোফা' },
    dims: { en: 'W 210 × D 88 × H 78 cm', bn: 'প্রস্থ ২১০ × গভীরতা ৮৮ × উচ্চতা ৭৮ সেমি' },
    price: 44500,
    imageUrl: IMG_SOFA_LINEN,
    imageAlt: {
      en: 'Scandinavian minimalist three seater sofa with organic linen fabric upholstery and tapered white oak legs',
      bn: 'অর্গানিক লিনেন কাপড় ও সাদা ওক কাঠের পায়াযুক্ত স্ক্যান্ডিনেভিয়ান মিনিমালিস্ট ৩-সিটার সোফা',
    },
    defaultConfig: {
      furnitureType: 'sofa',
      title: 'Kobenhavn 3-Seater Sofa',
      titleLocalized: { en: 'Kobenhavn 3-Seater Sofa', bn: 'কোপেনহেগেন ৩-সিটার সোফা' },
      width: 210,
      height: 78,
      depth: 88,
      materialId: 'oak',
      makerId: 'banani-living',
    },
  },
  {
    category: 'bed',
    tabLabel: { en: 'Bed', bn: 'খাট' },
    name: { en: 'Aarhus Platform Bed', bn: 'আরহাস প্ল্যাটফর্ম খাট' },
    dims: { en: 'W 180 × D 205 × H 90 cm', bn: 'প্রস্থ ১৮০ × গভীরতা ২০৫ × উচ্চতা ৯০ সেমি' },
    price: 52000,
    imageUrl: IMG_BED_OAK,
    imageAlt: {
      en: 'Nordic low profile platform bed frame made of solid oak with floating nightstands',
      bn: 'ফ্লোটিং সাইড টেবিলসহ সলিড ওক কাঠে তৈরি নর্ডিক লো-প্রোফাইল প্ল্যাটফর্ম খাট',
    },
    defaultConfig: {
      furnitureType: 'bed',
      title: 'Aarhus Platform Bed',
      titleLocalized: { en: 'Aarhus Platform Bed', bn: 'আরহাস প্ল্যাটফর্ম খাট' },
      width: 180,
      height: 90,
      depth: 205,
      materialId: 'oak',
      makerId: 'dhaka-woodcraft',
    },
  },
  {
    category: 'wardrobe',
    tabLabel: { en: 'Wardrobe', bn: 'ওয়ার্ডরোব' },
    name: { en: 'Nordic Sliding Wardrobe', bn: 'নর্ডিক স্লাইডিং ওয়ার্ডরোব' },
    dims: { en: 'W 180 × D 60 × H 210 cm', bn: 'প্রস্থ ১৮০ × গভীরতা ৬০ × উচ্চতা ২১০ সেমি' },
    price: 42000,
    imageUrl: IMG_WARDROBE_TEAK,
    imageAlt: {
      en: 'Modern built-in architectural wooden wardrobe with slatted doors in Burma teak',
      bn: 'বার্মা সেগুন কাঠের স্ল্যাটেড দরজাসহ আধুনিক নর্ডিক ওয়ার্ডরোব',
    },
    defaultConfig: {
      furnitureType: 'wardrobe',
      title: 'Nordic Sliding Wardrobe',
      titleLocalized: { en: 'Nordic Sliding Wardrobe', bn: 'নর্ডিক স্লাইডিং ওয়ার্ডরোব' },
      width: 180,
      height: 210,
      depth: 60,
      materialId: 'teak',
      makerId: 'dhaka-woodcraft',
    },
  },
  {
    category: 'table',
    tabLabel: { en: 'Dining Table', bn: 'ডাইনিং টেবিল' },
    name: { en: 'Fjord Dining Table', bn: 'ফিওর্ড ডাইনিং টেবিল' },
    dims: { en: 'W 180 × D 95 × H 76 cm', bn: 'প্রস্থ ১৮০ × গভীরতা ৯৫ × উচ্চতা ৭৬ সেমি' },
    price: 38500,
    imageUrl: IMG_DINING_TEAK,
    imageAlt: {
      en: 'Minimalist teak wooden dining table in a bright Scandinavian dining room',
      bn: 'আলোঝলমলে স্ক্যান্ডিনেভিয়ান ডাইনিং রুমে মিনিমালিস্ট সেগুন কাঠের ডাইনিং টেবিল',
    },
    defaultConfig: {
      furnitureType: 'table',
      title: 'Fjord Solid Dining Table',
      titleLocalized: { en: 'Fjord Solid Dining Table', bn: 'ফিওর্ড সলিড ডাইনিং টেবিল' },
      width: 180,
      height: 76,
      depth: 95,
      materialId: 'walnut',
      makerId: 'heritage-joinery',
    },
  },
  {
    category: 'desk',
    tabLabel: { en: 'Office Desk', bn: 'অফিস ডেস্ক' },
    name: { en: 'Studio Craft Workbench', bn: 'স্টুডিও ক্রাফট ওয়ার্কবেঞ্চ' },
    dims: { en: 'W 150 × D 70 × H 75 cm', bn: 'প্রস্থ ১৫০ × গভীরতা ৭০ × উচ্চতা ৭৫ সেমি' },
    price: 27500,
    imageUrl: IMG_DESK_WORKBENCH,
    imageAlt: {
      en: 'Architectural timber writing desk with solid brass drawer pulls',
      bn: 'সলিড পিতলের ড্রয়ার হ্যান্ডেলযুক্ত আর্কিটেকচারাল কাঠের রাইটিং ডেস্ক',
    },
    defaultConfig: {
      furnitureType: 'desk',
      title: 'Studio Craft Workbench',
      titleLocalized: { en: 'Studio Craft Workbench', bn: 'স্টুডিও ক্রাফট ওয়ার্কবেঞ্চ' },
      width: 150,
      height: 75,
      depth: 70,
      materialId: 'oak',
      makerId: 'craftnest-modular',
    },
  },
];

export const HOME_CATEGORIES: {
  id: string;
  title: LocalizedText;
  variations: LocalizedText;
  room: 'dining' | 'bedroom' | 'office' | 'living';
  imageUrl: string;
  imageAlt: LocalizedText;
}[] = [
  {
    id: 'dining',
    title: { en: 'Dining Tables', bn: 'ডাইনিং টেবিল' },
    variations: { en: '320 Variations', bn: '৩২০টি ভ্যারিয়েশন' },
    room: 'dining',
    imageUrl: IMG_DINING_TEAK,
    imageAlt: {
      en: 'Minimalist wooden dining table made of teak wood',
      bn: 'সেগুন কাঠে তৈরি মিনিমালিস্ট ডাইনিং টেবিল',
    },
  },
  {
    id: 'beds',
    title: { en: 'Platform Beds', bn: 'প্ল্যাটফর্ম খাট' },
    variations: { en: '190 Variations', bn: '১৯০টি ভ্যারিয়েশন' },
    room: 'bedroom',
    imageUrl: IMG_BED_OAK,
    imageAlt: {
      en: 'Scandinavian platform bed frame crafted from white oak',
      bn: 'সাদা ওক কাঠে তৈরি স্ক্যান্ডিনেভিয়ান প্ল্যাটফর্ম খাট',
    },
  },
  {
    id: 'desks',
    title: { en: 'Work Desks', bn: 'ওয়ার্ক ডেস্ক' },
    variations: { en: '410 Variations', bn: '৪১০টি ভ্যারিয়েশন' },
    room: 'office',
    imageUrl: IMG_DESK_WORKBENCH,
    imageAlt: {
      en: 'Modern ergonomic wooden executive desk with brass drawer pulls',
      bn: 'পিতলের ড্রয়ার হ্যান্ডেলসহ আধুনিক আর্গোনোমিক কাঠের ডেস্ক',
    },
  },
  {
    id: 'bookcases',
    title: { en: 'Bookcases & Storage', bn: 'বুকশেলফ ও ক্যাবিনেট' },
    variations: { en: '165 Variations', bn: '১৬৫টি ভ্যারিয়েশন' },
    room: 'living',
    imageUrl: IMG_BOOKCASE_OAK,
    imageAlt: {
      en: 'Modular minimalist wooden bookshelf with open geometric cubbies',
      bn: 'জ্যামিতিক খোলা তাকসহ মডিউলার মিনিমালিস্ট কাঠের বুকশেলফ',
    },
  },
];

export const MATERIAL_OPTIONS: MaterialOption[] = [
  {
    id: 'teak',
    name: { en: 'Natural Teak', bn: 'প্রাকৃতিক সেগুন' },
    shortName: { en: 'Teak Wood', bn: 'সেগুন কাঠ' },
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
    name: { en: 'Dark Walnut', bn: 'ডার্ক ওয়ালনাট' },
    shortName: { en: 'Dark Walnut', bn: 'ডার্ক ওয়ালনাট' },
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
    name: { en: 'White Oak', bn: 'সাদা ওক' },
    shortName: { en: 'White Oak', bn: 'সাদা ওক' },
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
    name: { en: 'Matte Obsidian', bn: 'ম্যাট অবসিডিয়ান' },
    shortName: { en: 'Matte Obsidian', bn: 'ম্যাট কালো' },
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
    name: { en: 'Nordic Forest', bn: 'নর্ডিক ফরেস্ট' },
    shortName: { en: 'Nordic Forest', bn: 'বনজ সবুজ' },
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
    name: { en: 'Cane Mesh', bn: 'বেতের বুনন' },
    shortName: { en: 'Cane Mesh', bn: 'বেতের মেশ' },
    hex: '#d4b886',
    secondaryHex: '#b8965d',
    priceDelta: 3500,
    roughness: 0.78,
    metalness: 0.02,
    grainContrast: 0.25,
    pattern: 'cane',
  },
];

export const MAKER_PROPOSALS: MakerProposal[] = [
  {
    id: 'dhaka-woodcraft',
    name: 'Dhaka Woodcraft Atelier',
    location: { en: 'Mirpur 10, Dhaka', bn: 'মিরপুর ১০, ঢাকা' },
    distanceLabel: { en: '4.2 km away', bn: '৪.২ কিমি দূরে' },
    badge: { en: 'MASTER', bn: 'মাস্টার' },
    badgeTone: 'tertiary',
    rating: 4.9,
    reviews: 142,
    leadDays: 12,
    experienceYears: 18,
    verifiedBadge: true,
    deliveryEstimate: { en: '10–14 Days · Dhaka & Nationwide', bn: '১০–১৪ দিন · ঢাকা ও সারাদেশ' },
    startingPrice: 24500,
    shortBio: {
      en: 'Family-run master joinery workshop in Mirpur 10 specializing in kiln-dried Burma teak wardrobes, platform beds, and heirloom dining furniture.',
      bn: 'মিরপুর ১০-এ অবস্থিত ১৮ বছরের অভিজ্ঞ ওয়ার্কশপ — কিলন-ড্রাইড বার্মা সেগুন ওয়ার্ডরোব, খাট ও ডাইনিং সেটে বিশেষজ্ঞ।',
    },
    specialties: [
      { en: 'Teak Wardrobes', bn: 'সেগুন ওয়ার্ডরোব' },
      { en: 'Platform Beds', bn: 'প্ল্যাটফর্ম খাট' },
      { en: 'Mortise Joinery', bn: 'মর্টিস জয়েন্ট' },
    ],
    portfolioUrls: [IMG_WARDROBE_TEAK, IMG_BED_OAK, IMG_DINING_TEAK],
    analytics: {
      totalSales: 38,
      ordersCount: 41,
      revenue: 1684000,
      popularProductId: 'wardrobe-teak',
      conversionRate: 8.4,
      inquiriesCount: 74,
      viewsCount: 2840,
      followersCount: 312,
      monthlySales: [
        { month: { en: 'Jun', bn: 'জুন' }, revenue: 210000, orders: 5 },
        { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 248000, orders: 6 },
        { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 265000, orders: 6 },
        { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 294000, orders: 7 },
        { month: { en: 'Oct', bn: 'অক্টো' }, revenue: 325000, orders: 8 },
        { month: { en: 'Nov', bn: 'নভে' }, revenue: 342000, orders: 9 },
      ],
    },
    trustTag: { en: 'Escrow Active', bn: 'এসক্রো সক্রিয়' },
    trustIcon: 'verified',
    materialsDesc: {
      en: 'Genuine Burma Teak Veneer + Häfele soft-close concealed hinges.',
      bn: 'খাঁটি বার্মা সেগুন ভিনিয়ার + Häfele সফট-ক্লোজ গোপন কব্জা।',
    },
    secondDescLabel: { en: 'Joinery:', bn: 'জয়েন্ট:' },
    secondDesc: {
      en: 'Traditional mortise & tenon internal chassis with polyurethane moisture seal.',
      bn: 'পলিউরেথেন আর্দ্রতা সিলসহ ঐতিহ্যবাহী মর্টিস ও টেনন অভ্যন্তরীণ কাঠামো।',
    },
    secondIcon: 'carpenter',
    baseQuote: 38500,
    avatarUrl: IMG_AVATAR_1,
    avatarAlt: {
      en: 'Master wood artisan inside Dhaka Woodcraft Atelier',
      bn: 'ঢাকা উডক্রাফট আতেলিয়ারে কর্মরত মাস্টার কাঠমিস্ত্রি',
    },
    matrixWood: { en: 'Burma Teak', bn: 'বার্মা সেগুন' },
    matrixHardware: { en: 'Hafele Soft', bn: 'Hafele সফট-ক্লোজ' },
  },
  {
    id: 'banani-living',
    name: 'Banani Living Craft',
    location: { en: 'Banani Road 11, Dhaka', bn: 'বনানী রোড ১১, ঢাকা' },
    distanceLabel: { en: '3.1 km away', bn: '৩.১ কিমি দূরে' },
    badge: { en: 'BESPOKE UPHOLSTERY', bn: 'কাস্টম আপহোলস্ট্রি' },
    badgeTone: 'tertiary',
    rating: 4.9,
    reviews: 87,
    leadDays: 11,
    experienceYears: 12,
    verifiedBadge: true,
    deliveryEstimate: { en: '9–12 Days · White-Glove Setup', bn: '৯–১২ দিন · হোম ইনস্টলেশন' },
    startingPrice: 21500,
    shortBio: {
      en: 'Boutique upholstery and Scandinavian living-room craft studio known for water-repellent Belgian bouclé sofas and sculpted oak lounge frames.',
      bn: 'বেলজিয়ান বুকলে সোফা ও স্ক্যান্ডিনেভিয়ান বসার ঘরের আসবাব তৈরির জন্য পরিচিত বনানীর বুটিক ওয়ার্কশপ।',
    },
    specialties: [
      { en: 'Modular Sofas', bn: 'মডিউলার সোফা' },
      { en: 'Coffee Tables', bn: 'কফি টেবিল' },
      { en: 'TV Consoles', bn: 'টিভি কনসোল' },
    ],
    portfolioUrls: [IMG_SOFA_BOUCLE, lShapedSofaImg, coffeeTableImg],
    analytics: {
      totalSales: 29,
      ordersCount: 32,
      revenue: 1492000,
      popularProductId: 'sofa-komorebi',
      conversionRate: 9.1,
      inquiriesCount: 62,
      viewsCount: 2390,
      followersCount: 278,
      monthlySales: [
        { month: { en: 'Jun', bn: 'জুন' }, revenue: 185000, orders: 4 },
        { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 212000, orders: 5 },
        { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 238000, orders: 5 },
        { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 274000, orders: 6 },
        { month: { en: 'Oct', bn: 'অক্টো' }, revenue: 288000, orders: 6 },
        { month: { en: 'Nov', bn: 'নভে' }, revenue: 295000, orders: 6 },
      ],
    },
    trustTag: { en: 'Belgian Fabric', bn: 'বেলজিয়ান কাপড়' },
    trustIcon: 'weekend',
    materialsDesc: {
      en: 'High-resilience HR foam core + stain-resistant bouclé & white oak legs.',
      bn: 'উচ্চ ঘনত্বের HR ফোম + দাগ-নিরোধক বুকলে ও সাদা ওক কাঠের পায়া।',
    },
    secondDescLabel: { en: 'Frame:', bn: 'ফ্রেম:' },
    secondDesc: {
      en: 'Seasoned Chittagong timber subframe guaranteed against sagging.',
      bn: 'বাঁকা না হওয়ার নিশ্চয়তাসহ সিজন্ড চট্টগ্রাম কাঠের ফ্রেম।',
    },
    secondIcon: 'chair',
    baseQuote: 41500,
    avatarUrl: CRAFTSMEN_AVATARS[0],
    avatarAlt: {
      en: 'Banani Living Craft upholstery specialist',
      bn: 'বনানী লিভিং ক্রাফটের সোফা কারিগর',
    },
    matrixWood: { en: 'White Oak', bn: 'সাদা ওক' },
    matrixHardware: { en: 'HR Latex', bn: 'HR ল্যাটেক্স' },
  },
  {
    id: 'heritage-joinery',
    name: 'Heritage Joinery & Co.',
    location: { en: 'Badda, Dhaka', bn: 'বাড্ডা, ঢাকা' },
    distanceLabel: { en: '8.6 km away', bn: '৮.৬ কিমি দূরে' },
    badge: { en: 'BEST VALUE', bn: 'সেরা সাশ্রয়ী' },
    badgeTone: 'secondary',
    rating: 4.8,
    reviews: 98,
    leadDays: 15,
    experienceYears: 22,
    verifiedBadge: true,
    deliveryEstimate: { en: '12–16 Days · Insured Transport', bn: '১২–১৬ দিন · নিরাপদ ডেলিভারি' },
    startingPrice: 19500,
    shortBio: {
      en: 'Over two decades of classic architectural dining tables, walnut conference desks, and solid mahogany storage cabinetry built with hand-rubbed oil finishes.',
      bn: '২২ বছরের ঐতিহ্যে হাতে ঘষা ন্যাচারাল অয়েল ফিনিশের ডাইনিং টেবিল, কনফারেন্স টেবিল ও ক্যাবিনেট তৈরি করে।',
    },
    specialties: [
      { en: 'Dining Tables', bn: 'ডাইনিং টেবিল' },
      { en: 'Conference Tables', bn: 'কনফারেন্স টেবিল' },
      { en: 'Sideboards', bn: 'সাইডবোর্ড' },
    ],
    portfolioUrls: [IMG_DINING_WALNUT, conferenceTableImg, IMG_SIDEBOARD_FLUTED],
    analytics: {
      totalSales: 34,
      ordersCount: 37,
      revenue: 1380000,
      popularProductId: 'table-aethel',
      conversionRate: 7.2,
      inquiriesCount: 58,
      viewsCount: 1960,
      followersCount: 224,
      monthlySales: [
        { month: { en: 'Jun', bn: 'জুন' }, revenue: 175000, orders: 5 },
        { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 196000, orders: 5 },
        { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 215000, orders: 6 },
        { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 245000, orders: 6 },
        { month: { en: 'Oct', bn: 'অক্টো' }, revenue: 268000, orders: 7 },
        { month: { en: 'Nov', bn: 'নভে' }, revenue: 281000, orders: 8 },
      ],
    },
    trustTag: { en: 'Kiln Dried', bn: 'কিলন ড্রাইড' },
    trustIcon: 'handyman',
    materialsDesc: {
      en: 'Solid Oak & Walnut top planks + seasoned local Mahogany internal skeleton.',
      bn: 'সলিড ওক ও ওয়ালনাট টপ + সিজন্ড দেশি মেহগনির অভ্যন্তরীণ কাঠামো।',
    },
    secondDescLabel: { en: 'Finish:', bn: 'ফিনিশ:' },
    secondDesc: {
      en: 'Natural linseed hand-rubbed oil, non-toxic satin sheen.',
      bn: 'প্রাকৃতিক তিসির তেল দিয়ে হাতে ঘষা পরিবেশবান্ধব সাটিন ফিনিশ।',
    },
    secondIcon: 'brush',
    baseQuote: 36200,
    avatarUrl: IMG_AVATAR_2,
    avatarAlt: {
      en: 'Traditional joinery team shaping timber joints in Badda Dhaka',
      bn: 'ঢাকার বাড্ডায় কাঠের জয়েন্ট তৈরিতে ব্যস্ত ঐতিহ্যবাহী কারিগর দল',
    },
    matrixWood: { en: 'Oak/Mahogany', bn: 'ওক/মেহগনি' },
    matrixHardware: { en: 'Standard Brass', bn: 'স্ট্যান্ডার্ড পিতল' },
  },
  {
    id: 'craftnest-modular',
    name: 'CraftNest Modular Labs',
    location: { en: 'GEC Circle, Chittagong', bn: 'জিইসি মোড়, চট্টগ্রাম' },
    distanceLabel: { en: 'Intercity Delivery', bn: 'আন্তঃজেলা ডেলিভারি' },
    badge: { en: 'FAST-TRACK', bn: 'দ্রুত ডেলিভারি' },
    badgeTone: 'neutral',
    rating: 5.0,
    reviews: 64,
    leadDays: 9,
    experienceYears: 9,
    verifiedBadge: true,
    deliveryEstimate: { en: '7–10 Days · Express Intercity', bn: '৭–১০ দিন · এক্সপ্রেস ডেলিভারি' },
    startingPrice: 22000,
    shortBio: {
      en: 'Chittagong precision CNC woodworking lab delivering flat-pack or pre-assembled office desks, modular kitchens, and geometric bookcases in 9 days.',
      bn: 'চট্টগ্রামের আধুনিক CNC ওয়ার্কশপ — মাত্র ৯ দিনে অফিস ডেস্ক, কিচেন ক্যাবিনেট ও মডিউলার বুকশেলফ সরবরাহ করে।',
    },
    specialties: [
      { en: 'Office Desks', bn: 'অফিস ডেস্ক' },
      { en: 'Kitchen Cabinets', bn: 'কিচেন ক্যাবিনেট' },
      { en: 'Bookshelves', bn: 'বুকশেলফ' },
    ],
    portfolioUrls: [IMG_DESK_ERGOCRAFT, kitchenCabinetImg, IMG_BOOKCASE_OAK],
    analytics: {
      totalSales: 27,
      ordersCount: 30,
      revenue: 1125000,
      popularProductId: 'desk-ergocraft',
      conversionRate: 8.9,
      inquiriesCount: 49,
      viewsCount: 1840,
      followersCount: 196,
      monthlySales: [
        { month: { en: 'Jun', bn: 'জুন' }, revenue: 145000, orders: 4 },
        { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 162000, orders: 4 },
        { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 188000, orders: 5 },
        { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 198000, orders: 5 },
        { month: { en: 'Oct', bn: 'অক্টো' }, revenue: 212000, orders: 6 },
        { month: { en: 'Nov', bn: 'নভে' }, revenue: 220000, orders: 6 },
      ],
    },
    trustTag: { en: '5-Yr Warranty', bn: '৫-বছর ওয়ারেন্টি' },
    trustIcon: 'security',
    materialsDesc: {
      en: '0.1mm CNC automated joinery, German Blum runners & moisture-sealed ash/teak.',
      bn: '০.১ মিমি CNC নির্ভুল জয়েন্ট, জার্মান Blum রানার ও আর্দ্রতা-রোধী অ্যাশ/সেগুন।',
    },
    secondDescLabel: { en: 'Warranty:', bn: 'ওয়ারেন্টি:' },
    secondDesc: {
      en: 'Complete 5-year anti-sag, anti-termite guarantee cert included.',
      bn: 'ঘুণপোকা-নিরোধক ও বাঁকা না হওয়ার ৫ বছরের লিখিত সনদসহ নিশ্চয়তা।',
    },
    secondIcon: 'verified',
    baseQuote: 41000,
    avatarUrl: IMG_AVATAR_3,
    avatarAlt: {
      en: 'Precision CNC woodworking lab in Chittagong',
      bn: 'চট্টগ্রামের প্রিসিশন CNC কাঠমিস্ত্রি ল্যাব',
    },
    matrixWood: { en: 'HDF Teak Veneer', bn: 'HDF সেগুন ভিনিয়ার' },
    matrixHardware: { en: 'Blum German', bn: 'Blum জার্মান' },
  },
  {
    id: 'uttara-timber',
    name: 'Uttara Timber Works',
    location: { en: 'Uttara Sector 7, Dhaka', bn: 'উত্তরা সেক্টর ৭, ঢাকা' },
    distanceLabel: { en: '9.4 km away', bn: '৯.৪ কিমি দূরে' },
    badge: { en: 'BEDROOM SPECIALIST', bn: 'বেডরুম বিশেষজ্ঞ' },
    badgeTone: 'secondary',
    rating: 4.8,
    reviews: 76,
    leadDays: 13,
    experienceYears: 14,
    verifiedBadge: true,
    deliveryEstimate: { en: '11–14 Days · Uttara & Dhaka', bn: '১১–১৪ দিন · উত্তরা ও ঢাকা' },
    startingPrice: 18500,
    shortBio: {
      en: 'Dedicated bedroom & entryway craftsmen building hydraulic storage beds, Nordic vanity dressing tables, and solid teak shoe cabinets.',
      bn: 'উত্তরার দক্ষ কারিগর দল — হাইড্রোলিক স্টোরেজ খাট, নর্ডিক ড্রেসিং টেবিল ও সেগুন কাঠের জুতার ক্যাবিনেটে পারদর্শী।',
    },
    specialties: [
      { en: 'Storage Beds', bn: 'স্টোরেজ খাট' },
      { en: 'Dressing Tables', bn: 'ড্রেসিং টেবিল' },
      { en: 'Entryway Racks', bn: 'এন্ট্রিওয়ে র‍্যাক' },
    ],
    portfolioUrls: [IMG_BED_KYOTO, dressingTableImg, shoeRackImg],
    analytics: {
      totalSales: 24,
      ordersCount: 25,
      revenue: 964000,
      popularProductId: 'bed-kyoto',
      conversionRate: 7.6,
      inquiriesCount: 41,
      viewsCount: 1520,
      followersCount: 164,
      monthlySales: [
        { month: { en: 'Jun', bn: 'জুন' }, revenue: 122000, orders: 3 },
        { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 138000, orders: 4 },
        { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 155000, orders: 4 },
        { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 170000, orders: 4 },
        { month: { en: 'Oct', bn: 'অক্টো' }, revenue: 184000, orders: 5 },
        { month: { en: 'Nov', bn: 'নভে' }, revenue: 195000, orders: 5 },
      ],
    },
    trustTag: { en: 'Gas-Lift Ready', bn: 'গ্যাস-লিফট স্টোরেজ' },
    trustIcon: 'bed',
    materialsDesc: {
      en: 'Seasoned Chittagong Teak & White Oak with heavy-duty hydraulic lift kits.',
      bn: 'হেভি-ডিউটি হাইড্রোলিক লিফটসহ সিজন্ড চট্টগ্রাম সেগুন ও সাদা ওক।',
    },
    secondDescLabel: { en: 'Detail:', bn: 'বৈশিষ্ট্য:' },
    secondDesc: {
      en: 'Child-safe rounded corners and silent felt-lined jewelry drawers.',
      bn: 'শিশু-বান্ধব গোলাকার কিনারা ও ভেলভেট লাইনিংযুক্ত ড্রয়ার।',
    },
    secondIcon: 'straighten',
    baseQuote: 37500,
    avatarUrl: CRAFTSMEN_AVATARS[1],
    avatarAlt: {
      en: 'Uttara Timber Works lead joiner',
      bn: 'উত্তরা টিম্বার ওয়ার্কসের প্রধান কারিগর',
    },
    matrixWood: { en: 'Chittagong Teak', bn: 'চট্টগ্রাম সেগুন' },
    matrixHardware: { en: 'Gas Hydraulic', bn: 'গ্যাস হাইড্রোলিক' },
  },
  {
    id: 'dhanmondi-cane',
    name: 'Dhanmondi Cane & Teak',
    location: { en: 'Dhanmondi 27, Dhaka', bn: 'ধানমন্ডি ২৭, ঢাকা' },
    distanceLabel: { en: '5.5 km away', bn: '৫.৫ কিমি দূরে' },
    badge: { en: 'RATTAN HERITAGE', bn: 'বেত ও সেগুন ঐতিহ্য' },
    badgeTone: 'tertiary',
    rating: 4.9,
    reviews: 91,
    leadDays: 14,
    experienceYears: 16,
    verifiedBadge: true,
    deliveryEstimate: { en: '12–15 Days · Hand-Woven', bn: '১২–১৫ দিন · হাতে বোনা বেত' },
    startingPrice: 23000,
    shortBio: {
      en: 'Blending Sylheti hand-woven rattan cane mesh with solid Burma teak framing for breathable tropical wardrobes, credenzas, and reading shelves.',
      bn: 'সিলেটি হাতে বোনা বেতের জালি ও সলিড বার্মা সেগুনের সমন্বয়ে বাতাস চলাচল উপযোগী ওয়ার্ডরোব ও বুকশেলফ তৈরি করে।',
    },
    specialties: [
      { en: 'Cane Wardrobes', bn: 'বেতের ওয়ার্ডরোব' },
      { en: 'Breathable Cabinets', bn: 'র‍্যাটান ক্যাবিনেট' },
      { en: 'Study Shelves', bn: 'স্টাডি শেলফ' },
    ],
    portfolioUrls: [caneWardrobeImg, IMG_SIDEBOARD_FLUTED, IMG_BOOKCASE_OAK],
    analytics: {
      totalSales: 31,
      ordersCount: 34,
      revenue: 1295000,
      popularProductId: 'wardrobe-cane-sylhet',
      conversionRate: 8.1,
      inquiriesCount: 53,
      viewsCount: 2110,
      followersCount: 245,
      monthlySales: [
        { month: { en: 'Jun', bn: 'জুন' }, revenue: 168000, orders: 4 },
        { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 190000, orders: 5 },
        { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 210000, orders: 5 },
        { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 230000, orders: 6 },
        { month: { en: 'Oct', bn: 'অক্টো' }, revenue: 245000, orders: 7 },
        { month: { en: 'Nov', bn: 'নভে' }, revenue: 252000, orders: 7 },
      ],
    },
    trustTag: { en: 'Sylheti Cane', bn: 'সিলেটি বেত' },
    trustIcon: 'eco',
    materialsDesc: {
      en: 'Treated anti-fungal Sylheti cane webbing framed in solid teak.',
      bn: 'অ্যান্টি-ফাঙ্গাল ট্রিটমেন্ট করা সিলেটি বেত ও সলিড সেগুন ফ্রেম।',
    },
    secondDescLabel: { en: 'Airflow:', bn: 'বায়ুচলাচল:' },
    secondDesc: {
      en: 'Naturally ventilated wardrobe doors ideal for humid monsoon wardrobes.',
      bn: 'বর্ষায় আর্দ্রতা রোধে প্রাকৃতিকভাবে বাতাস চলাচলকারী পাল্লা।',
    },
    secondIcon: 'air',
    baseQuote: 39800,
    avatarUrl: CRAFTSMEN_AVATARS[2],
    avatarAlt: {
      en: 'Artisan weaving cane mesh in Dhanmondi Dhaka',
      bn: 'ধানমন্ডিতে বেতের বুনন ও সেগুনের কাজ করছেন কারিগর',
    },
    matrixWood: { en: 'Teak + Cane', bn: 'সেগুন + বেত' },
    matrixHardware: { en: 'Solid Brass', bn: 'সলিড পিতল' },
  },
  {
    id: 'sylhet-cane',
    name: 'Sylhet Forest & Cane Studio',
    location: { en: 'Zindabazar, Sylhet', bn: 'জিন্দাবাজার, সিলেট' },
    distanceLabel: { en: 'Regional Delivery', bn: 'আঞ্চলিক ডেলিভারি' },
    badge: { en: 'CANE & TEAK', bn: 'বেত ও সেগুন' },
    badgeTone: 'tertiary',
    rating: 4.9,
    reviews: 54,
    leadDays: 13,
    experienceYears: 15,
    verifiedBadge: true,
    deliveryEstimate: { en: '11–14 Days · Sylhet & Dhaka', bn: '১১–১৪ দিন · সিলেট ও ঢাকা' },
    startingPrice: 19000,
    shortBio: {
      en: 'Master cane weavers and teak joiners in Sylhet crafting airy rattan lounge chairs, bedside tables, and veranda seating.',
      bn: 'সিলেটের ঐতিহ্যবাহী বেত ও সেগুন কারুশিল্প স্টুডিও — লাউঞ্জ চেয়ার, বেডসাইড টেবিল ও বেতের আসবাব তৈরি করে।',
    },
    specialties: [
      { en: 'Lounge Chairs', bn: 'লাউঞ্জ চেয়ার' },
      { en: 'Woven Cane Furniture', bn: 'বেতের আসবাব' },
      { en: 'Veranda Tables', bn: 'বারান্দার টেবিল' },
    ],
    portfolioUrls: [loungeChairTeakImg, caneWardrobeImg, coffeeTableImg],
    analytics: {
      totalSales: 21,
      ordersCount: 23,
      revenue: 842000,
      popularProductId: 'chair-sylhet-lounge',
      conversionRate: 8.3,
      inquiriesCount: 39,
      viewsCount: 1410,
      followersCount: 172,
      monthlySales: [
        { month: { en: 'Jun', bn: 'জুন' }, revenue: 112000, orders: 3 },
        { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 126000, orders: 3 },
        { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 139000, orders: 4 },
        { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 148000, orders: 4 },
        { month: 'Oct' as never, revenue: 156000, orders: 4 } as never,
        { month: { en: 'Nov', bn: 'নভে' }, revenue: 161000, orders: 5 },
      ].map((pt) =>
        typeof pt.month === 'string'
          ? { ...pt, month: { en: 'Oct', bn: 'অক্টো' } }
          : pt
      ),
    },
    trustTag: { en: 'Artisan Weave', bn: 'হাতে বোনা' },
    trustIcon: 'eco',
    materialsDesc: {
      en: 'Hand-harvested Sylheti malacca cane + kiln-seasoned Burma teak rails.',
      bn: 'সিলেটি মাল্লাক্কা বেত + কিলন-সিজন্ড বার্মা সেগুন কাঠ।',
    },
    secondDescLabel: { en: 'Finish:', bn: 'ফিনিশ:' },
    secondDesc: {
      en: 'Breathable beeswax & linseed coat built for humid tropical interiors.',
      bn: 'উপকূলীয় ও আর্দ্র আবহাওয়ার উপযোগী প্রাকৃতিক মৌমাছির মোম ফিনিশ।',
    },
    secondIcon: 'air',
    baseQuote: 36800,
    avatarUrl: IMG_AVATAR_2,
    avatarAlt: {
      en: 'Sylhet Forest & Cane Studio craftsman',
      bn: 'সিলেট ফরেস্ট ও কেন স্টুডিওর কারিগর',
    },
    matrixWood: { en: 'Teak + Malacca Cane', bn: 'সেগুন + বেত' },
    matrixHardware: { en: 'Brass Pinning', bn: 'পিতল পিনিং' },
  },
  {
    id: 'gulshan-brass',
    name: 'Gulshan Brass & Timber Atelier',
    location: { en: 'Gulshan 2, Dhaka', bn: 'গুলশান ২, ঢাকা' },
    distanceLabel: { en: '2.4 km away', bn: '২.৪ কিমি দূরে' },
    badge: { en: 'LUXURY WALNUT', bn: 'লাক্সারি ওয়ালনাট' },
    badgeTone: 'tertiary',
    rating: 4.9,
    reviews: 63,
    leadDays: 14,
    experienceYears: 11,
    verifiedBadge: true,
    deliveryEstimate: { en: '12–15 Days · White-Glove Care', bn: '১২–১৫ দিন · হোম সেটআপ' },
    startingPrice: 28000,
    shortBio: {
      en: 'Architectural luxury studio pairing solid American dark walnut and Burma teak with brushed solid brass accents for TV consoles and storage.',
      bn: 'গুলশান ২-এ অবস্থিত আধুনিক স্টুডিও — ডার্ক ওয়ালনাট, ব্রাশড পিতল ও প্রিমিয়াম টিভি ক্যাবিনেট নির্মাতা।',
    },
    specialties: [
      { en: 'TV Cabinets', bn: 'টিভি ক্যাবিনেট' },
      { en: 'Fluted Storage', bn: 'ফ্লুটেড স্টোরেজ' },
      { en: 'Lounge Chairs', bn: 'লাউঞ্জ চেয়ার' },
    ],
    portfolioUrls: [tvCabinetWalnutImg, storageCabinetTeakImg, IMG_DINING_WALNUT],
    analytics: {
      totalSales: 26,
      ordersCount: 28,
      revenue: 1580000,
      popularProductId: 'tv-gulshan-walnut',
      conversionRate: 8.7,
      inquiriesCount: 47,
      viewsCount: 1980,
      followersCount: 256,
      monthlySales: [
        { month: { en: 'Jun', bn: 'জুন' }, revenue: 195000, orders: 4 },
        { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 224000, orders: 4 },
        { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 254000, orders: 5 },
        { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 280000, orders: 5 },
        { month: { en: 'Oct', bn: 'অক্টো' }, revenue: 305000, orders: 5 },
        { month: { en: 'Nov', bn: 'নভে' }, revenue: 322000, orders: 5 },
      ],
    },
    trustTag: { en: 'Brass Hardware', bn: 'পিতল হার্ডওয়্যার' },
    trustIcon: 'workspace_premium',
    materialsDesc: {
      en: 'Book-matched Dark Walnut & Fluted Teak with brushed brass sled bases.',
      bn: 'বুক-ম্যাচড ডার্ক ওয়ালনাট, ফ্লুটেড সেগুন ও ব্রাশড পিতল বেস।',
    },
    secondDescLabel: { en: 'Finish:', bn: 'ফিনিশ:' },
    secondDesc: {
      en: 'UV-matte German urethane satin seal that resists glass rings & heat.',
      bn: 'জার্মান UV-ম্যাট সাটিন ফিনিশ যা দাগ ও তাপ প্রতিরোধ করে।',
    },
    secondIcon: 'verified',
    baseQuote: 43200,
    avatarUrl: CRAFTSMEN_AVATARS[1],
    avatarAlt: {
      en: 'Gulshan Brass & Timber Atelier furniture designer',
      bn: 'গুলশান ব্র্যাস ও টিম্বার আতেলিয়ারের ডিজাইনার',
    },
    matrixWood: { en: 'Dark Walnut', bn: 'ডার্ক ওয়ালনাট' },
    matrixHardware: { en: 'Brushed Brass', bn: 'ব্রাশড পিতল' },
  },
  {
    id: 'mirpur-comfort',
    name: 'Mirpur Comfort Loft',
    location: { en: 'Mirpur DOHS, Dhaka', bn: 'মিরপুর ডিওএইচএস, ঢাকা' },
    distanceLabel: { en: '6.1 km away', bn: '৬.১ কিমি দূরে' },
    badge: { en: 'COMPACT HOME', bn: 'স্মার্ট অ্যাপার্টমেন্ট' },
    badgeTone: 'secondary',
    rating: 4.8,
    reviews: 49,
    leadDays: 10,
    experienceYears: 10,
    verifiedBadge: true,
    deliveryEstimate: { en: '8–11 Days · Free Lift Fit Check', bn: '৮–১১ দিন · লিফট মাপ যাচাই' },
    startingPrice: 13500,
    shortBio: {
      en: 'Smart apartment furniture makers in Mirpur DOHS crafting bedside tables, L-shaped sectionals, and modular entryway storage cabinets.',
      bn: 'মিরপুর ডিওএইচএস-এ আধুনিক ফ্ল্যাটের উপযোগী বেডসাইড টেবিল, L-শেপ সোফা ও স্টোরেজ ক্যাবিনেট নির্মাতা।',
    },
    specialties: [
      { en: 'Bedside Tables', bn: 'বেডসাইড টেবিল' },
      { en: 'L-Shaped Sofas', bn: 'L-শেপ সোফা' },
      { en: 'Storage Cabinets', bn: 'স্টোরেজ ক্যাবিনেট' },
    ],
    portfolioUrls: [bedsideTableOakImg, lShapedSofaImg, storageCabinetTeakImg],
    analytics: {
      totalSales: 25,
      ordersCount: 27,
      revenue: 912000,
      popularProductId: 'bedside-mirpur-oak',
      conversionRate: 8.0,
      inquiriesCount: 44,
      viewsCount: 1640,
      followersCount: 185,
      monthlySales: [
        { month: { en: 'Jun', bn: 'জুন' }, revenue: 118000, orders: 4 },
        { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 136000, orders: 4 },
        { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 150000, orders: 4 },
        { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 162000, orders: 5 },
        { month: { en: 'Oct', bn: 'অক্টো' }, revenue: 170000, orders: 5 },
        { month: { en: 'Nov', bn: 'নভে' }, revenue: 176000, orders: 5 },
      ],
    },
    trustTag: { en: 'Flat-Fit Ready', bn: 'ফ্ল্যাট-ফিট প্রস্তুত' },
    trustIcon: 'apartment',
    materialsDesc: {
      en: 'White Oak, Burma Teak & breathable Belgian linen engineered for Dhaka apartments.',
      bn: 'সাদা ওক, বার্মা সেগুন ও বেলজিয়ান লিনেনে তৈরি অ্যাপার্টমেন্ট-উপযোগী আসবাব।',
    },
    secondDescLabel: { en: 'Fit QA:', bn: 'মাপ যাচাই:' },
    secondDesc: {
      en: 'Modular knock-down joinery built to navigate narrow apartment stairwells cleanly.',
      bn: 'সংকীর্ণ সিঁড়ি ও লিফট দিয়ে সহজে ওঠানোর উপযোগী মডিউলার জয়েন্ট।',
    },
    secondIcon: 'straighten',
    baseQuote: 37200,
    avatarUrl: CRAFTSMEN_AVATARS[2],
    avatarAlt: {
      en: 'Mirpur Comfort Loft carpenter checking dimensions',
      bn: 'মিরপুর কমফোর্ট লফটের কারিগর মাপ যাচাই করছেন',
    },
    matrixWood: { en: 'White Oak / Teak', bn: 'ওক / সেগুন' },
    matrixHardware: { en: 'Soft-Close Rail', bn: 'সফট-ক্লোজ রেল' },
  },
  {
    id: 'padma-heritage',
    name: 'Padma Heritage Woodworks',
    location: { en: 'Shaheb Bazar, Rajshahi', bn: 'সাহেব বাজার, রাজশাহী' },
    distanceLabel: { en: 'Nationwide Crate', bn: 'সারাদেশ ডেলিভারি' },
    badge: { en: 'SOLID TIMBER', bn: 'খাঁটি সলিড কাঠ' },
    badgeTone: 'neutral',
    rating: 4.9,
    reviews: 57,
    leadDays: 14,
    experienceYears: 20,
    verifiedBadge: true,
    deliveryEstimate: { en: '12–16 Days · Foam-Crated Express', bn: '১২–১৬ দিন · সুরক্ষিত কুরিয়ার' },
    startingPrice: 21000,
    shortBio: {
      en: 'Two decades of traditional Rajshahi woodwork — building floor-to-ceiling walnut bookshelves, heirloom dining tables, and teak storage units.',
      bn: '২০ বছরের অভিজ্ঞতায় রাজশাহীর কারিগর — সলিড ওয়ালনাট বুকশেলফ, ডাইনিং টেবিল ও সেগুন ক্যাবিনেট নির্মাতা।',
    },
    specialties: [
      { en: 'Bookshelves', bn: 'বুকশেলফ' },
      { en: 'Dining Tables', bn: 'ডাইনিং টেবিল' },
      { en: 'Kitchen Cabinets', bn: 'কিচেন ক্যাবিনেট' },
    ],
    portfolioUrls: [bookshelfWalnutImg, IMG_DINING_TEAK, kitchenCabinetImg],
    analytics: {
      totalSales: 22,
      ordersCount: 24,
      revenue: 874000,
      popularProductId: 'bookshelf-padma-walnut',
      conversionRate: 7.5,
      inquiriesCount: 36,
      viewsCount: 1380,
      followersCount: 149,
      monthlySales: [
        { month: { en: 'Jun', bn: 'জুন' }, revenue: 110000, orders: 3 },
        { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 128000, orders: 4 },
        { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 142000, orders: 4 },
        { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 155000, orders: 4 },
        { month: { en: 'Oct', bn: 'অক্টো' }, revenue: 164000, orders: 4 },
        { month: { en: 'Nov', bn: 'নভে' }, revenue: 175000, orders: 5 },
      ],
    },
    trustTag: { en: 'Kiln-Seasoned', bn: 'কিলন-সিজন্ড' },
    trustIcon: 'forest',
    materialsDesc: {
      en: 'Kiln-seasoned Dark Walnut, Teak & seasoned regional Mango-hardwood interiors.',
      bn: 'কিলন-ড্রাইড ডার্ক ওয়ালনাট ও খাঁটি বার্মা সেগুন কাঠ।',
    },
    secondDescLabel: { en: 'Packing:', bn: 'প্যাকিং:' },
    secondDesc: {
      en: 'Delivered nationwide inside corner-guarded wooden crates with 100% transit cover.',
      bn: 'সারাদেশে কাঠের সুরক্ষা ফ্রেমে ১০০% ড্যামেজ-সুরক্ষিত ডেলিভারি।',
    },
    secondIcon: 'local_shipping',
    baseQuote: 36500,
    avatarUrl: IMG_AVATAR_3,
    avatarAlt: {
      en: 'Padma Heritage Woodworks master craftsman',
      bn: 'পদ্মা হেরিটেজ উডওয়ার্কসের প্রধান কারিগর',
    },
    matrixWood: { en: 'Walnut / Teak', bn: 'ওয়ালনাট / সেগুন' },
    matrixHardware: { en: 'Brass Dowel', bn: 'পিতল ডাওয়েল' },
  },
];

// 34 distinct products across 10 sample workshops and all 15 furniture categories
export const CATALOG_ITEMS: CatalogItem[] = [
  // 1. Dhaka Woodcraft Atelier (4 products)
  {
    id: 'wardrobe-teak',
    makerId: 'dhaka-woodcraft',
    makerName: 'Dhaka Woodcraft Atelier',
    title: { en: 'Nordic Slatted Teak Wardrobe', bn: 'নর্ডিক স্ল্যাটেড সেগুন ওয়ার্ডরোব' },
    subtitle: {
      en: 'Louvered sliding doors with concealed brass mortise joinery and soft-close dampers.',
      bn: 'গোপন পিতলের মর্টিস জয়েন্ট ও সফট-ক্লোজ ড্যাম্পারসহ স্লাইডিং স্ল্যাটেড দরজা।',
    },
    room: 'bedroom',
    category: 'wardrobe',
    subCategory: 'wardrobe',
    materialName: { en: 'Burma Teak', bn: 'বার্মা সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: '3D Customizable', bn: '৩ডি কাস্টমাইজেবল' },
    dimsSummary: { en: 'W: 160–240 cm · D: 60 cm', bn: 'প্রস্থ: ১৬০–২৪০ সেমি · গভীরতা: ৬০ সেমি' },
    rating: 4.9,
    reviews: 42,
    leadDays: 14,
    specs: [{ en: 'Est. 14 Days', bn: '১৪ দিন' }, { en: 'Lifetime Joinery', bn: 'আজীবন জয়েন্ট' }],
    startingPrice: 42000,
    defaultDims: { width: 180, height: 210, depth: 60 },
    imageUrl: IMG_WARDROBE_TEAK,
    imageAlt: { en: 'Nordic slatted Burma teak wardrobe', bn: 'বার্মা সেগুন কাঠের স্ল্যাটেড ওয়ার্ডরোব' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['Width 120–240cm', '2–4 Doors', '4-Drawer Tier', 'PIR LED', 'Internal Mirror'],
  },
  {
    id: 'bed-aarhus',
    makerId: 'dhaka-woodcraft',
    makerName: 'Dhaka Woodcraft Atelier',
    title: { en: 'Aarhus Solid Oak Platform Bed', bn: 'আরহাস সলিড ওক প্ল্যাটফর্ম খাট' },
    subtitle: {
      en: 'Architectural king platform frame with cantilevered nightstands and optional hydraulic storage.',
      bn: 'ফ্লোটিং সাইড টেবিল ও ঐচ্ছিক হাইড্রোলিক স্টোরেজসহ আর্কিটেকচারাল কিং খাট।',
    },
    room: 'bedroom',
    category: 'bed',
    subCategory: 'bed',
    materialName: { en: 'White Oak', bn: 'সাদা ওক' },
    materialId: 'oak',
    badgeLeft: { en: '3D Ready', bn: '৩ডি প্রস্তুত' },
    dimsSummary: { en: 'W: 180 × D: 205 × H: 90 cm', bn: 'প্রস্থ: ১৮০ × গভীরতা: ২০৫ × উচ্চতা: ৯০ সেমি' },
    rating: 4.9,
    reviews: 34,
    leadDays: 12,
    specs: [{ en: 'Est. 12 Days', bn: '১২ দিন' }, { en: 'Floating Tables', bn: 'ফ্লোটিং টেবিল' }],
    startingPrice: 49500,
    defaultDims: { width: 180, height: 90, depth: 205 },
    imageUrl: IMG_BED_OAK,
    imageAlt: { en: 'Solid oak platform bed with floating nightstands', bn: 'সাদা ওক প্ল্যাটফর্ম খাট' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['Queen / King Size', 'Headboard Style', 'Hydraulic Lift Storage', 'Timber Finish'],
  },
  {
    id: 'table-fjord',
    makerId: 'dhaka-woodcraft',
    makerName: 'Dhaka Woodcraft Atelier',
    title: { en: 'Fjord 6-Seater Teak Dining Table', bn: 'ফিওর্ড ৬-সিটার সেগুন ডাইনিং টেবিল' },
    subtitle: {
      en: 'Clean bevelled solid teak tabletop paired with mortised Scandinavian leg rails.',
      bn: 'মসৃণ কোণাকৃতি সেগুন টপ ও মর্টিস জয়েন্টের স্ক্যান্ডিনেভিয়ান ডাইনিং টেবিল।',
    },
    room: 'dining',
    category: 'table',
    subCategory: 'dining_table',
    materialName: { en: 'Burma Teak', bn: 'বার্মা সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: '3D Ready', bn: '৩ডি প্রস্তুত' },
    dimsSummary: { en: 'W: 180 × D: 95 × H: 76 cm', bn: 'প্রস্থ: ১৮০ × গভীরতা: ৯৫ × উচ্চতা: ৭৬ সেমি' },
    rating: 4.8,
    reviews: 28,
    leadDays: 12,
    specs: [{ en: 'Est. 12 Days', bn: '১২ দিন' }, { en: '6–8 Seater', bn: '৬–৮ সিটার' }],
    startingPrice: 38500,
    defaultDims: { width: 180, height: 76, depth: 95 },
    imageUrl: IMG_DINING_TEAK,
    imageAlt: { en: 'Minimalist teak dining table in bright room', bn: 'সেগুন ডাইনিং টেবিল' },
    parametric3D: true,
    available: true,
    customizableOptions: ['4 to 10 Seats', 'Extendable Rail', 'Timber Stain'],
  },
  {
    id: 'cabinet-entryway-teak',
    makerId: 'dhaka-woodcraft',
    makerName: 'Dhaka Woodcraft Atelier',
    title: { en: 'Mirpur Louvered Shoe & Hall Cabinet', bn: 'মিরপুর লুভার্ড শু ও হল ক্যাবিনেট' },
    subtitle: {
      en: 'Ventilated slatted teak shoe cabinet with dual upper utility drawers and brass pulls.',
      bn: 'বাতাস চলাচল উপযোগী স্ল্যাটেড সেগুন জুতার ক্যাবিনেট ও ২টি ওপরের ড্রয়ার।',
    },
    room: 'living',
    category: 'cabinet',
    subCategory: 'shoe_rack',
    materialName: { en: 'Natural Teak', bn: 'প্রাকৃতিক সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: 'Shoe Rack 3D', bn: 'জুতার র‍্যাক ৩ডি' },
    dimsSummary: { en: 'W: 110 × H: 105 × D: 38 cm', bn: 'প্রস্থ: ১১০ × উচ্চতা: ১০৫ × গভীরতা: ৩৮ সেমি' },
    rating: 4.9,
    reviews: 19,
    leadDays: 9,
    specs: [{ en: 'Est. 9 Days', bn: '৯ দিন' }, { en: '18 Pairs Capacity', bn: '১৮ জোড়া ধারণক্ষমতা' }],
    startingPrice: 24500,
    defaultDims: { width: 110, height: 105, depth: 38 },
    imageUrl: shoeRackImg,
    imageAlt: { en: 'Louvered teak shoe cabinet in sunlit foyer', bn: 'সেগুন কাঠের শু ক্যাবিনেট' },
    parametric3D: true,
    available: true,
    customizableOptions: ['2–3 Doors', 'Adjustable Shelves', 'Brass Handles'],
  },

  // 2. Banani Living Craft (4 products)
  {
    id: 'sofa-komorebi',
    makerId: 'banani-living',
    makerName: 'Banani Living Craft',
    title: { en: 'Komorebi 3-Seater Bouclé Sofa', bn: 'কোমোরেবি ৩-সিটার বুকলে সোফা' },
    subtitle: {
      en: 'Organic curved silhouette upholstered in stain-resistant Belgian bouclé with walnut rail.',
      bn: 'ওয়ালনাট বেস রেল ও দাগ-নিরোধক বেলজিয়ান বুকলে কাপড়ে তৈরি বাঁকানো ৩-সিটার সোফা।',
    },
    room: 'living',
    category: 'sofa',
    subCategory: 'sofa',
    materialName: { en: 'Belgian Bouclé', bn: 'বেলজিয়ান বুকলে' },
    materialId: 'oak',
    badgeLeft: { en: 'Modular 3D', bn: 'মডিউলার ৩ডি' },
    dimsSummary: { en: 'W: 220 × D: 92 × H: 78 cm', bn: 'প্রস্থ: ২২০ × গভীরতা: ৯২ × উচ্চতা: ৭৮ সেমি' },
    rating: 4.9,
    reviews: 53,
    leadDays: 12,
    specs: [{ en: 'Est. 12 Days', bn: '১২ দিন' }, { en: 'Water-Repellent', bn: 'পানি-নিরোধক' }],
    startingPrice: 56000,
    defaultDims: { width: 220, height: 78, depth: 92 },
    imageUrl: IMG_SOFA_BOUCLE,
    imageAlt: { en: 'Organic curved bouclé 3-seater sofa', bn: 'বুকলে ৩-সিটার সোফা' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['2–4 Seater', 'Bouclé / Linen / Velvet', 'Leg Finish'],
  },
  {
    id: 'sofa-gulshan-l',
    makerId: 'banani-living',
    makerName: 'Banani Living Craft',
    title: { en: 'Gulshan L-Shaped Modular Lounger', bn: 'গুলশান L-শেপ মডিউলার সোফা' },
    subtitle: {
      en: 'Spacious reversible chaise sectional with feather-blend cushions and solid teak plinth.',
      bn: 'রিভার্সিবল চেইজ লাউঞ্জ ও সলিড সেগুন প্লিন্থসহ প্রশস্ত L-শেপ কর্নার সোফা।',
    },
    room: 'living',
    category: 'sofa',
    subCategory: 'l_sofa',
    materialName: { en: 'Organic Linen', bn: 'অর্গানিক লিনেন' },
    materialId: 'teak',
    badgeLeft: { en: 'L-Shape Chaise', bn: 'L-শেপ লাউঞ্জ' },
    dimsSummary: { en: 'W: 270 × D: 100 × H: 80 cm', bn: 'প্রস্থ: ২৭০ × গভীরতা: ১০০ × উচ্চতা: ৮০ সেমি' },
    rating: 4.9,
    reviews: 31,
    leadDays: 14,
    specs: [{ en: 'Est. 14 Days', bn: '১৪ দিন' }, { en: '4–5 Seater', bn: '৪–৫ সিটার' }],
    startingPrice: 74500,
    defaultDims: { width: 270, height: 80, depth: 100 },
    imageUrl: lShapedSofaImg,
    imageAlt: { en: 'L-shaped cream bouclé sectional sofa', bn: 'L-শেপ মডিউলার সোফা' },
    parametric3D: true,
    available: true,
    customizableOptions: ['Left/Right Chaise', 'Upholstery Fabric', 'Seat Depth'],
  },
  {
    id: 'sofa-kobenhavn-linen',
    makerId: 'banani-living',
    makerName: 'Banani Living Craft',
    title: { en: 'Kobenhavn Nordic Linen Sofa', bn: 'কোপেনহেগেন নর্ডিক লিনেন সোফা' },
    subtitle: {
      en: 'Tailored three-seater silhouette with removable washable linen covers and tapered oak legs.',
      bn: 'ধোয়াযোগ্য লিনেন কভার ও টেপার্ড ওক পায়াযুক্ত মার্জিত ৩-সিটার সোফা।',
    },
    room: 'living',
    category: 'sofa',
    subCategory: 'sofa',
    materialName: { en: 'White Oak', bn: 'সাদা ওক' },
    materialId: 'oak',
    badgeLeft: { en: '3D Ready', bn: '৩ডি প্রস্তুত' },
    dimsSummary: { en: 'W: 210 × D: 88 × H: 78 cm', bn: 'প্রস্থ: ২১০ × গভীরতা: ৮৮ × উচ্চতা: ৭৮ সেমি' },
    rating: 4.8,
    reviews: 27,
    leadDays: 10,
    specs: [{ en: 'Est. 10 Days', bn: '১০ দিন' }, { en: 'Washable Covers', bn: 'ধোয়াযোগ্য কভার' }],
    startingPrice: 44500,
    defaultDims: { width: 210, height: 78, depth: 88 },
    imageUrl: IMG_SOFA_LINEN,
    imageAlt: { en: 'Nordic minimalist linen sofa', bn: 'নর্ডিক লিনেন সোফা' },
    parametric3D: true,
    available: true,
    customizableOptions: ['2–3 Seats', 'Linen / Velvet', 'Tapered Oak Legs'],
  },
  {
    id: 'table-banani-coffee',
    makerId: 'banani-living',
    makerName: 'Banani Living Craft',
    title: { en: 'Banani Teak Slatted Coffee Table', bn: 'বনানী সেগুন স্ল্যাটেড কফি টেবিল' },
    subtitle: {
      en: 'Low architectural living room center table featuring a magazine shelf and rounded edges.',
      bn: 'ম্যাগাজিন শেলফ ও মসৃণ গোলাকার কিনারাযুক্ত সেগুন কাঠের কফি টেবিল।',
    },
    room: 'living',
    category: 'table',
    subCategory: 'coffee_table',
    materialName: { en: 'Burma Teak', bn: 'বার্মা সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: 'Coffee Table', bn: 'কফি টেবিল' },
    dimsSummary: { en: 'W: 125 × D: 68 × H: 42 cm', bn: 'প্রস্থ: ১২৫ × গভীরতা: ৬৮ × উচ্চতা: ৪২ সেমি' },
    rating: 4.9,
    reviews: 22,
    leadDays: 8,
    specs: [{ en: 'Est. 8 Days', bn: '৮ দিন' }, { en: 'Lower Magazine Deck', bn: 'নিচের তাক' }],
    startingPrice: 21500,
    defaultDims: { width: 125, height: 42, depth: 68 },
    imageUrl: coffeeTableImg,
    imageAlt: { en: 'Minimalist teak coffee table with lower slatted shelf', bn: 'সেগুন কফি টেবিল' },
    parametric3D: true,
    available: true,
    customizableOptions: ['Length 110–150cm', 'Teak / Walnut / Oak'],
  },

  // 3. Heritage Joinery & Co. (4 products)
  {
    id: 'table-aethel',
    makerId: 'heritage-joinery',
    makerName: 'Heritage Joinery & Co.',
    title: { en: 'Aethel Walnut Extendable Table', bn: 'এথেল ওয়ালনাট প্রসারণযোগ্য টেবিল' },
    subtitle: {
      en: 'Smooth aluminum butterfly extension rail with book-matched solid walnut tabletop.',
      bn: 'মসৃণ অ্যালুমিনিয়াম এক্সটেনশন রেল ও বুক-ম্যাচড ওয়ালনাট কাঠের ডাইনিং টেবিল।',
    },
    room: 'dining',
    category: 'table',
    subCategory: 'dining_table',
    materialName: { en: 'Solid Walnut', bn: 'সলিড ওয়ালনাট' },
    materialId: 'walnut',
    badgeLeft: { en: 'Extendable 3D', bn: 'এক্সটেন্ডেবল ৩ডি' },
    dimsSummary: { en: '6–8 Seater · 200 × 95 cm', bn: '৬–৮ সিটার · ২০০ × ৯৫ সেমি' },
    rating: 4.9,
    reviews: 39,
    leadDays: 16,
    specs: [{ en: 'Est. 16 Days', bn: '১৬ দিন' }, { en: 'Hand-Rubbed Oil', bn: 'হাতে ঘষা অয়েল' }],
    startingPrice: 48000,
    defaultDims: { width: 200, height: 76, depth: 95 },
    imageUrl: IMG_DINING_WALNUT,
    imageAlt: { en: 'Solid walnut extendable dining table', bn: 'ওয়ালনাট ডাইনিং টেবিল' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['6–10 Seater', 'Extension Rail', 'Chamfered Edge'],
  },
  {
    id: 'table-conference-walnut',
    makerId: 'heritage-joinery',
    makerName: 'Heritage Joinery & Co.',
    title: { en: 'Executive Walnut Conference Table', bn: 'এক্সিকিউটিভ ওয়ালনাট কনফারেন্স টেবিল' },
    subtitle: {
      en: 'Boardroom-grade solid timber table with recessed brass power grommets & cable hatch.',
      bn: 'গোপন কেবল হ্যাচ ও ব্রাশড পিতলের পাওয়ার সকেটসহ অফিস কনফারেন্স টেবিল।',
    },
    room: 'office',
    category: 'table',
    subCategory: 'dining_table',
    materialName: { en: 'Dark Walnut', bn: 'ডার্ক ওয়ালনাট' },
    materialId: 'walnut',
    badgeLeft: { en: 'Boardroom Spec', bn: 'বোর্ডরুম স্পেক' },
    dimsSummary: { en: 'W: 250 × D: 110 × H: 76 cm', bn: 'প্রস্থ: ২৫০ × গভীরতা: ১১০ × উচ্চতা: ৭৬ সেমি' },
    rating: 4.9,
    reviews: 18,
    leadDays: 15,
    specs: [{ en: 'Est. 15 Days', bn: '১৫ দিন' }, { en: '8–10 Seater', bn: '৮–১০ সিটার' }],
    startingPrice: 64000,
    defaultDims: { width: 250, height: 76, depth: 110 },
    imageUrl: conferenceTableImg,
    imageAlt: { en: 'Architectural walnut conference table with brass cable hatch', bn: 'ওয়ালনাট কনফারেন্স টেবিল' },
    parametric3D: true,
    available: true,
    customizableOptions: ['Power Grommets', '8–12 Seater Span', 'Timber Finish'],
  },
  {
    id: 'sideboard-archiform',
    makerId: 'heritage-joinery',
    makerName: 'Heritage Joinery & Co.',
    title: { en: 'ArchiForm Fluted TV Console', bn: 'আর্কিফর্ম ফ্লুটেড টিভি কনসোল' },
    subtitle: {
      en: 'Acoustic perforated back panel with bespoke fluted tamboured sliding doors.',
      bn: 'অ্যাকোস্টিক ব্যাক প্যানেল ও কাস্টম ফ্লুটেড স্লাইডিং দরজাসহ টিভি কনসোল।',
    },
    room: 'living',
    category: 'sideboard',
    subCategory: 'tv_cabinet',
    materialName: { en: 'Matte Obsidian', bn: 'ম্যাট অবসিডিয়ান' },
    materialId: 'black',
    badgeLeft: { en: 'TV Console', bn: 'টিভি কনসোল' },
    dimsSummary: { en: 'W: 185 × H: 68 × D: 45 cm', bn: 'প্রস্থ: ১৮৫ × উচ্চতা: ৬৮ × গভীরতা: ৪৫ সেমি' },
    rating: 4.9,
    reviews: 24,
    leadDays: 11,
    specs: [{ en: 'Est. 11 Days', bn: '১১ দিন' }, { en: 'Steel Sled Legs', bn: 'স্টিল স্লেড পায়া' }],
    startingPrice: 28500,
    defaultDims: { width: 185, height: 68, depth: 45 },
    imageUrl: IMG_SIDEBOARD_FLUTED,
    imageAlt: { en: 'Fluted console sideboard on blackened steel legs', bn: 'ফ্লুটেড টিভি কনসোল' },
    parametric3D: true,
    available: true,
    customizableOptions: ['Width 140–230cm', 'Internal Shelves', 'LED Backlight'],
  },
  {
    id: 'desk-badda-workbench',
    makerId: 'heritage-joinery',
    makerName: 'Heritage Joinery & Co.',
    title: { en: 'Atelier Architect Workbench Desk', bn: 'আতেলিয়ার আর্কিটেক্ট ওয়ার্কবেঞ্চ' },
    subtitle: {
      en: 'Hand-planed writing desk featuring dual solid brass drawer pulls and wide work surface.',
      bn: 'ডুয়েল পিতলের হাতলসহ প্রশস্ত ও মসৃণ আর্কিটেক্ট কাঠের ওয়ার্কিং ডেস্ক।',
    },
    room: 'office',
    category: 'desk',
    subCategory: 'office_desk',
    materialName: { en: 'Natural Teak', bn: 'প্রাকৃতিক সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: 'Best Value', bn: 'সেরা সাশ্রয়ী' },
    dimsSummary: { en: 'W: 150 × D: 70 × H: 75 cm', bn: 'প্রস্থ: ১৫০ × গভীরতা: ৭০ × উচ্চতা: ৭৫ সেমি' },
    rating: 4.8,
    reviews: 21,
    leadDays: 10,
    specs: [{ en: 'Est. 10 Days', bn: '১০ দিন' }, { en: 'Solid Brass Pulls', bn: 'পিতলের হাতল' }],
    startingPrice: 26500,
    defaultDims: { width: 150, height: 75, depth: 70 },
    imageUrl: IMG_DESK_WORKBENCH,
    imageAlt: { en: 'Architectural timber writing desk', bn: 'কাঠের ওয়ার্কিং ডেস্ক' },
    parametric3D: true,
    available: true,
    customizableOptions: ['1–3 Drawers', 'Cable Tray', 'Teak / Walnut'],
  },

  // 4. CraftNest Modular Labs (4 products)
  {
    id: 'desk-ergocraft',
    makerId: 'craftnest-modular',
    makerName: 'CraftNest Modular Labs',
    title: { en: 'ErgoCraft Oak Office Desk', bn: 'আর্গোক্রাফট ওক অফিস ডেস্ক' },
    subtitle: {
      en: 'Built-in magnetic timber cable trunking with flush dual AC grommets & CNC precision.',
      bn: 'ফ্লাশ ডুয়েল AC গ্রোমেট ও ম্যাগনেটিক কেবল চ্যানেলসহ আধুনিক অফিস ডেস্ক।',
    },
    room: 'office',
    category: 'desk',
    subCategory: 'office_desk',
    materialName: { en: 'White Oak', bn: 'সাদা ওক' },
    materialId: 'oak',
    badgeLeft: { en: 'Fast-Track 9d', bn: 'দ্রুত ৯ দিনে' },
    dimsSummary: { en: 'W: 150 × D: 70 × H: 75 cm', bn: 'প্রস্থ: ১৫০ × গভীরতা: ৭০ × উচ্চতা: ৭৫ সেমি' },
    rating: 5.0,
    reviews: 31,
    leadDays: 9,
    specs: [{ en: 'Est. 9 Days', bn: '৯ দিন' }, { en: 'Dual Monitor Ready', bn: 'ডুয়েল মনিটর' }],
    startingPrice: 29500,
    defaultDims: { width: 150, height: 75, depth: 70 },
    imageUrl: IMG_DESK_ERGOCRAFT,
    imageAlt: { en: 'Minimalist white oak office desk', bn: 'সাদা ওক অফিস ডেস্ক' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['Width 110–190cm', 'Cable Management', 'Under-Desk Drawers'],
  },
  {
    id: 'cabinet-kitchen-ash',
    makerId: 'craftnest-modular',
    makerName: 'CraftNest Modular Labs',
    title: { en: 'Chittagong Modular Kitchen Cabinet', bn: 'চট্টগ্রাম মডিউলার কিচেন ক্যাবিনেট' },
    subtitle: {
      en: 'Moisture-resistant ash cabinetry with German Blum soft-close hinges & fluted glass upper bay.',
      bn: 'জার্মান Blum সফট-ক্লোজ কব্জা ও ফ্লুটেড গ্লাস ডোরসহ মডিউলার কিচেন ক্যাবিনেট।',
    },
    room: 'dining',
    category: 'cabinet',
    subCategory: 'kitchen_cabinet',
    materialName: { en: 'White Oak', bn: 'সাদা ওক' },
    materialId: 'oak',
    badgeLeft: { en: 'Kitchen Cabinet', bn: 'কিচেন ক্যাবিনেট' },
    dimsSummary: { en: 'W: 160 × H: 200 × D: 55 cm', bn: 'প্রস্থ: ১৬০ × উচ্চতা: ২০০ × গভীরতা: ৫৫ সেমি' },
    rating: 4.9,
    reviews: 17,
    leadDays: 10,
    specs: [{ en: 'Est. 10 Days', bn: '১০ দিন' }, { en: 'Moisture Sealed', bn: 'আর্দ্রতা-রোধী' }],
    startingPrice: 54000,
    defaultDims: { width: 160, height: 200, depth: 55 },
    imageUrl: kitchenCabinetImg,
    imageAlt: { en: 'Modern minimalist ash kitchen storage cabinet', bn: 'আধুনিক অ্যাশ কিচেন ক্যাবিনেট' },
    parametric3D: true,
    available: true,
    customizableOptions: ['2–4 Doors', '2–4 Drawers', 'PIR LED Strip'],
  },
  {
    id: 'bookshelf-modulab',
    makerId: 'craftnest-modular',
    makerName: 'CraftNest Modular Labs',
    title: { en: 'Nordic Geometric Grid Bookshelf', bn: 'নর্ডিক জ্যামিতিক গ্রিড বুকশেলফ' },
    subtitle: {
      en: 'Open asymmetrical architectural cubbies crafted for books, vinyl, and ceramics.',
      bn: 'বই ও গৃহসজ্জার জন্য খোলা জ্যামিতিক তাকের আধুনিক বুকশেলফ।',
    },
    room: 'living',
    category: 'bookshelf',
    subCategory: 'bookshelf',
    materialName: { en: 'White Oak', bn: 'সাদা ওক' },
    materialId: 'oak',
    badgeLeft: { en: '3D Modular', bn: '৩ডি মডিউলার' },
    dimsSummary: { en: 'W: 140 × H: 185 × D: 36 cm', bn: 'প্রস্থ: ১৪০ × উচ্চতা: ১৮৫ × গভীরতা: ৩৬ সেমি' },
    rating: 4.9,
    reviews: 23,
    leadDays: 8,
    specs: [{ en: 'Est. 8 Days', bn: '৮ দিন' }, { en: 'Anti-Sag Planks', bn: 'মজবুত তাক' }],
    startingPrice: 24000,
    defaultDims: { width: 140, height: 185, depth: 36 },
    imageUrl: IMG_BOOKCASE_OAK,
    imageAlt: { en: 'Geometric minimalist wooden bookshelf', bn: 'জ্যামিতিক কাঠের বুকশেলফ' },
    parametric3D: true,
    available: true,
    customizableOptions: ['4–7 Shelves', 'LED Accent Strip', 'Lower Cabinet Doors'],
  },
  {
    id: 'sideboard-cnc-forest',
    makerId: 'craftnest-modular',
    makerName: 'CraftNest Modular Labs',
    title: { en: 'Matte Forest Executive Credenza', bn: 'ম্যাট ফরেস্ট অফিস ক্রেডেনজা' },
    subtitle: {
      en: 'Low architectural office storage unit with lockable drawers and concealed wire pass-through.',
      bn: 'লকযোগ্য ড্রয়ার ও গোপন কেবল পথসহ আধুনিক অফিস স্টোরেজ ক্রেডেনজা।',
    },
    room: 'office',
    category: 'cabinet',
    subCategory: 'storage_cabinet',
    materialName: { en: 'Nordic Forest', bn: 'নর্ডিক ফরেস্ট' },
    materialId: 'forest',
    badgeLeft: { en: '5-Yr Warranty', bn: '৫-বছর ওয়ারেন্টি' },
    dimsSummary: { en: 'W: 165 × H: 72 × D: 44 cm', bn: 'প্রস্থ: ১৬৫ × উচ্চতা: ৭২ × গভীরতা: ৪৪ সেমি' },
    rating: 4.8,
    reviews: 14,
    leadDays: 9,
    specs: [{ en: 'Est. 9 Days', bn: '৯ দিন' }, { en: 'Blum Soft-Close', bn: 'Blum সফট-ক্লোজ' }],
    startingPrice: 27000,
    defaultDims: { width: 165, height: 72, depth: 44 },
    imageUrl: IMG_SIDEBOARD_FLUTED,
    imageAlt: { en: 'Modern minimalist office storage sideboard', bn: 'অফিস স্টোরেজ ক্যাবিনেট' },
    parametric3D: true,
    available: true,
    customizableOptions: ['Drawers Count', 'LED Strip', 'Matte Finish'],
  },

  // 5. Uttara Timber Works (4 products)
  {
    id: 'bed-kyoto',
    makerId: 'uttara-timber',
    makerName: 'Uttara Timber Works',
    title: { en: 'Kyoto Minimalist Low Bed', bn: 'কিয়োটো মিনিমালিস্ট লো খাট' },
    subtitle: {
      en: 'Japandi solid oak platform bed with integrated floating nightstands and optional gas-lift deck.',
      bn: 'ফ্লোটিং সাইড টেবিল ও ঐচ্ছিক গ্যাস-লিফট স্টোরেজসহ জাপান্দি লো-প্রোফাইল খাট।',
    },
    room: 'bedroom',
    category: 'bed',
    subCategory: 'bed',
    materialName: { en: 'White Oak', bn: 'সাদা ওক' },
    materialId: 'oak',
    badgeLeft: { en: 'Hydraulic Option', bn: 'হাইড্রোলিক অপশন' },
    dimsSummary: { en: 'King · W: 180 × D: 205 cm', bn: 'কিং · প্রস্থ: ১৮০ × গভীরতা: ২০৫ সেমি' },
    rating: 4.9,
    reviews: 68,
    leadDays: 10,
    specs: [{ en: 'Est. 10 Days', bn: '১০ দিন' }, { en: 'Zero-Squeak Frame', bn: 'শব্দহীন ফ্রেম' }],
    startingPrice: 36500,
    defaultDims: { width: 180, height: 90, depth: 205 },
    imageUrl: IMG_BED_KYOTO,
    imageAlt: { en: 'Japandi low-profile platform bed with cantilevered nightstands', bn: 'জাপান্দি প্ল্যাটফর্ম খাট' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['Queen / King', 'Hydraulic Storage', 'Slatted / Upholstered Headboard'],
  },
  {
    id: 'desk-dressing-vanity',
    makerId: 'uttara-timber',
    makerName: 'Uttara Timber Works',
    title: { en: 'Nordic Oak Vanity & Dressing Table', bn: 'নর্ডিক ওক ড্রেসিং টেবিল' },
    subtitle: {
      en: 'Architectural arched mirror with velvet-lined cosmetic drawers and solid oak legs.',
      bn: 'খিলান আকৃতির আয়না ও ভেলভেট লাইনিংযুক্ত ড্রয়ারসহ আধুনিক ড্রেসিং টেবিল।',
    },
    room: 'bedroom',
    category: 'desk',
    subCategory: 'dressing_table',
    materialName: { en: 'White Oak', bn: 'সাদা ওক' },
    materialId: 'oak',
    badgeLeft: { en: 'Dressing Table', bn: 'ড্রেসিং টেবিল' },
    dimsSummary: { en: 'W: 115 × H: 145 × D: 48 cm', bn: 'প্রস্থ: ১১৫ × উচ্চতা: ১৪৫ × গভীরতা: ৪৮ সেমি' },
    rating: 4.9,
    reviews: 29,
    leadDays: 11,
    specs: [{ en: 'Est. 11 Days', bn: '১১ দিন' }, { en: 'Velvet Jewelry Tray', bn: 'ভেলভেট ট্রে' }],
    startingPrice: 28000,
    defaultDims: { width: 115, height: 78, depth: 48 },
    imageUrl: dressingTableImg,
    imageAlt: { en: 'Scandinavian white oak dressing table with arched mirror', bn: 'সাদা ওক ড্রেসিং টেবিল' },
    parametric3D: true,
    available: true,
    customizableOptions: ['2–4 Drawers', 'Backlit LED Mirror', 'Oak / Teak'],
  },
  {
    id: 'wardrobe-uttara-4door',
    makerId: 'uttara-timber',
    makerName: 'Uttara Timber Works',
    title: { en: 'Uttara 3-Bay Family Wardrobe', bn: 'উত্তরা ৩-বে ফ্যামিলি ওয়ার্ডরোব' },
    subtitle: {
      en: 'Tall floor-to-ceiling bedroom wardrobe with dual hanging bays and soft-close saree drawers.',
      bn: 'দ্বৈত হ্যাঙ্গিং সেকশন ও সফট-ক্লোজ শাড়ি ড্রয়ারসহ পূর্ণ উচ্চতার ওয়ার্ডরোব।',
    },
    room: 'bedroom',
    category: 'wardrobe',
    subCategory: 'wardrobe',
    materialName: { en: 'Dark Walnut', bn: 'ডার্ক ওয়ালনাট' },
    materialId: 'walnut',
    badgeLeft: { en: 'Deep Storage', bn: 'বড় স্টোরেজ' },
    dimsSummary: { en: 'W: 210 × H: 225 × D: 62 cm', bn: 'প্রস্থ: ২১০ × উচ্চতা: ২২৫ × গভীরতা: ৬২ সেমি' },
    rating: 4.8,
    reviews: 25,
    leadDays: 15,
    specs: [{ en: 'Est. 15 Days', bn: '১৫ দিন' }, { en: 'PIR Sensor LED', bn: 'PIR সেন্সর LED' }],
    startingPrice: 48500,
    defaultDims: { width: 210, height: 225, depth: 62 },
    imageUrl: IMG_WARDROBE_TEAK,
    imageAlt: { en: 'Large 3-bay walnut bedroom wardrobe', bn: '৩-বে ওয়ালনাট ওয়ার্ডরোব' },
    parametric3D: true,
    available: true,
    customizableOptions: ['3–4 Doors', '4–6 Drawers', 'Bronze Mirror', 'PIR LED'],
  },
  {
    id: 'cabinet-foyer-bench',
    makerId: 'uttara-timber',
    makerName: 'Uttara Timber Works',
    title: { en: 'Compact Foyer Bench & Shoe Rack', bn: 'ফয়ার বেঞ্চ ও জুতার ক্যাবিনেট' },
    subtitle: {
      en: 'Space-saving Dhaka apartment entryway unit combining slatted airflow with solid teak top.',
      bn: 'ছোট ফ্ল্যাটের প্রবেশপথের জন্য বসার সুবিধাসহ সেগুন কাঠের জুতার র‍্যাক।',
    },
    room: 'living',
    category: 'cabinet',
    subCategory: 'shoe_rack',
    materialName: { en: 'Burma Teak', bn: 'বার্মা সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: 'Apartment Fit', bn: 'অ্যাপার্টমেন্ট ফিট' },
    dimsSummary: { en: 'W: 100 × H: 60 × D: 36 cm', bn: 'প্রস্থ: ১০০ × উচ্চতা: ৬০ × গভীরতা: ৩৬ সেমি' },
    rating: 4.8,
    reviews: 16,
    leadDays: 8,
    specs: [{ en: 'Est. 8 Days', bn: '৮ দিন' }, { en: 'Compact Depth', bn: 'কম্প্যাক্ট মাপ' }],
    startingPrice: 18500,
    defaultDims: { width: 100, height: 60, depth: 36 },
    imageUrl: shoeRackImg,
    imageAlt: { en: 'Solid teak entryway shoe rack unit', bn: 'সেগুন কাঠের ফয়ার শু র‍্যাক' },
    parametric3D: true,
    available: true,
    customizableOptions: ['2–3 Doors', 'Shelves Count', 'Teak / Oak'],
  },

  // 6. Dhanmondi Cane & Teak (4 products)
  {
    id: 'wardrobe-cane-sylhet',
    makerId: 'dhanmondi-cane',
    makerName: 'Dhanmondi Cane & Teak',
    title: { en: 'Sylhet Woven Cane & Teak Wardrobe', bn: 'সিলেট বেত ও সেগুন ওয়ার্ডরোব' },
    subtitle: {
      en: 'Hand-woven natural rattan cane panels framed in seasoned Burma teak for monsoon breathability.',
      bn: 'বর্ষায় আর্দ্রতা রোধে সিজন্ড বার্মা সেগুন ফ্রেমে হাতে বোনা প্রাকৃতিক বেতের ওয়ার্ডরোব।',
    },
    room: 'bedroom',
    category: 'wardrobe',
    subCategory: 'wardrobe',
    materialName: { en: 'Cane Mesh', bn: 'বেতের বুনন' },
    materialId: 'cane',
    badgeLeft: { en: 'Artisan Rattan', bn: 'হাতে বোনা বেত' },
    dimsSummary: { en: 'W: 165 × H: 208 × D: 58 cm', bn: 'প্রস্থ: ১৬৫ × উচ্চতা: ২০৮ × গভীরতা: ৫৮ সেমি' },
    rating: 4.9,
    reviews: 37,
    leadDays: 14,
    specs: [{ en: 'Est. 14 Days', bn: '১৪ দিন' }, { en: 'Anti-Humidity Mesh', bn: 'আর্দ্রতা-নিরোধক' }],
    startingPrice: 46500,
    defaultDims: { width: 165, height: 208, depth: 58 },
    imageUrl: caneWardrobeImg,
    imageAlt: { en: 'Burma teak wardrobe with woven rattan cane door panels', bn: 'বেত ও সেগুনের ওয়ার্ডরোব' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['2–3 Doors', 'Inner Drawers', 'Cane / Solid Wood'],
  },
  {
    id: 'bookshelf-dhanmondi-library',
    makerId: 'dhanmondi-cane',
    makerName: 'Dhanmondi Cane & Teak',
    title: { en: 'Dhanmondi Literary Teak Bookcase', bn: 'ধানমন্ডি লিটারারি সেগুন বুকশেলফ' },
    subtitle: {
      en: 'Five-tier open study shelving with sturdy mortised vertical dividers in golden teak.',
      bn: 'পাঁচ স্তরের প্রশস্ত খোলা তাকসহ সলিড সেগুন কাঠের লাইব্রেরি বুকশেলফ।',
    },
    room: 'office',
    category: 'bookshelf',
    subCategory: 'bookshelf',
    materialName: { en: 'Natural Teak', bn: 'প্রাকৃতিক সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: '3D Ready', bn: '৩ডি প্রস্তুত' },
    dimsSummary: { en: 'W: 150 × H: 195 × D: 38 cm', bn: 'প্রস্থ: ১৫০ × উচ্চতা: ১৯৫ × গভীরতা: ৩৮ সেমি' },
    rating: 4.9,
    reviews: 26,
    leadDays: 12,
    specs: [{ en: 'Est. 12 Days', bn: '১২ দিন' }, { en: 'Heavy Book Load', bn: 'ভারী বইয়ের উপযোগী' }],
    startingPrice: 29000,
    defaultDims: { width: 150, height: 195, depth: 38 },
    imageUrl: IMG_BOOKCASE_OAK,
    imageAlt: { en: 'Architectural wooden bookshelf', bn: 'সেগুন কাঠের বুকশেলফ' },
    parametric3D: true,
    available: true,
    customizableOptions: ['4–7 Shelves', 'Warm LED Strip', 'Lower Drawers'],
  },
  {
    id: 'sideboard-cane-console',
    makerId: 'dhanmondi-cane',
    makerName: 'Dhanmondi Cane & Teak',
    title: { en: 'Heritage Cane & Teak Media Console', bn: 'হেরিটেজ বেত ও সেগুন টিভি কনসোল' },
    subtitle: {
      en: 'Breathable woven cane doors let Wi-Fi routers and remotes pass signals effortlessly.',
      bn: 'রিমোট ও ওয়াইফাই সিগন্যাল সহজে চলাচলের জন্য বেতের দরজাযুক্ত টিভি সাইডবোর্ড।',
    },
    room: 'living',
    category: 'sideboard',
    subCategory: 'tv_cabinet',
    materialName: { en: 'Cane Mesh', bn: 'বেতের বুনন' },
    materialId: 'cane',
    badgeLeft: { en: 'Signal Friendly', bn: 'সিগন্যাল-বান্ধব' },
    dimsSummary: { en: 'W: 180 × H: 66 × D: 44 cm', bn: 'প্রস্থ: ১৮০ × উচ্চতা: ৬৬ × গভীরতা: ৪৪ সেমি' },
    rating: 4.8,
    reviews: 19,
    leadDays: 12,
    specs: [{ en: 'Est. 12 Days', bn: '১২ দিন' }, { en: 'Solid Brass Pulls', bn: 'পিতলের হাতল' }],
    startingPrice: 31500,
    defaultDims: { width: 180, height: 66, depth: 44 },
    imageUrl: IMG_SIDEBOARD_FLUTED,
    imageAlt: { en: 'Cane and teak living room credenza', bn: 'বেত ও সেগুনের সাইডবোর্ড' },
    parametric3D: true,
    available: true,
    customizableOptions: ['2–4 Doors', 'Cable Routing', 'Cane / Matte Black'],
  },
  {
    id: 'table-monsoon-coffee',
    makerId: 'dhanmondi-cane',
    makerName: 'Dhanmondi Cane & Teak',
    title: { en: 'Sylhet Veranda Teak Tea Table', bn: 'সিলেট বারান্দা সেগুন টি-টেবিল' },
    subtitle: {
      en: 'Weather-sealed Burma teak tea table with cane weave lower deck for living rooms or balconies.',
      bn: 'বসার ঘর বা বারান্দার জন্য আবহাওয়া-সুরক্ষিত সেগুন কাঠ ও বেতের টি-টেবিল।',
    },
    room: 'living',
    category: 'table',
    subCategory: 'coffee_table',
    materialName: { en: 'Burma Teak', bn: 'বার্মা সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: 'Handcrafted', bn: 'হাতে তৈরি' },
    dimsSummary: { en: 'W: 120 × D: 65 × H: 44 cm', bn: 'প্রস্থ: ১২০ × গভীরতা: ৬৫ × উচ্চতা: ৪৪ সেমি' },
    rating: 4.9,
    reviews: 15,
    leadDays: 10,
    specs: [{ en: 'Est. 10 Days', bn: '১০ দিন' }, { en: 'Polyurethane Seal', bn: 'পানি-নিরোধী সিল' }],
    startingPrice: 23000,
    defaultDims: { width: 120, height: 44, depth: 65 },
    imageUrl: coffeeTableImg,
    imageAlt: { en: 'Handcrafted teak coffee table', bn: 'হাতে তৈরি সেগুন কফি টেবিল' },
    parametric3D: true,
    available: true,
    customizableOptions: ['Length 100–140cm', 'Teak / Cane Mesh'],
  },

  // 7. Sylhet Forest & Cane Studio (3 products)
  {
    id: 'chair-sylhet-lounge',
    makerId: 'sylhet-cane',
    makerName: 'Sylhet Forest & Cane Studio',
    title: { en: 'Sylhet Cane & Teak Lounge Chair', bn: 'সিলেট বেত ও সেগুন লাউঞ্জ চেয়ার' },
    subtitle: {
      en: 'Sculpted low-slung Burma teak reading chair with hand-woven rattan cane backrest and cream linen cushion.',
      bn: 'হাতে বোনা বেতের ব্যাকরেস্ট ও আরামদায়ক ক্রিম লিনেন কুশনসহ সলিড সেগুন কাঠের লাউঞ্জ চেয়ার।',
    },
    room: 'living',
    category: 'sofa',
    subCategory: 'lounge_chair',
    materialName: { en: 'Teak + Cane', bn: 'সেগুন ও বেত' },
    materialId: 'cane',
    badgeLeft: { en: 'Lounge Chair', bn: 'লাউঞ্জ চেয়ার' },
    dimsSummary: { en: 'W: 76 × D: 80 × H: 74 cm', bn: 'প্রস্থ: ৭৬ × গভীরতা: ৮০ × উচ্চতা: ৭৪ সেমি' },
    rating: 4.9,
    reviews: 28,
    leadDays: 10,
    specs: [{ en: 'Est. 10 Days', bn: '১০ দিন' }, { en: 'Hand-Woven Cane', bn: 'হাতে বোনা বেত' }],
    startingPrice: 19500,
    defaultDims: { width: 95, height: 74, depth: 82 },
    imageUrl: loungeChairTeakImg,
    imageAlt: { en: 'Scandinavian teak lounge chair with woven rattan cane backrest', bn: 'বেত ও সেগুনের লাউঞ্জ চেয়ার' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['Linen / Bouclé Cushion', 'Cane / Solid Teak', 'Armrest Width'],
  },
  {
    id: 'bed-sylhet-cane-queen',
    makerId: 'sylhet-cane',
    makerName: 'Sylhet Forest & Cane Studio',
    title: { en: 'Zindabazar Rattan Arch Queen Bed', bn: 'জিন্দাবাজার বেতের আর্চ কুইন খাট' },
    subtitle: {
      en: 'Breezy Sylheti cane headboard framed in golden Burma teak with rounded corner legs.',
      bn: 'সোনালি বার্মা সেগুন ফ্রেমে বোনা বেতের হেডবোর্ডসহ কুইন সাইজ খাট।',
    },
    room: 'bedroom',
    category: 'bed',
    subCategory: 'bed',
    materialName: { en: 'Cane Mesh', bn: 'বেতের বুনন' },
    materialId: 'cane',
    badgeLeft: { en: 'Natural Weave', bn: 'প্রাকৃতিক বুনন' },
    dimsSummary: { en: 'W: 165 × D: 205 × H: 96 cm', bn: 'প্রস্থ: ১৬৫ × গভীরতা: ২০৫ × উচ্চতা: ৯৬ সেমি' },
    rating: 4.9,
    reviews: 19,
    leadDays: 13,
    specs: [{ en: 'Est. 13 Days', bn: '১৩ দিন' }, { en: 'Anti-Moisture Seal', bn: 'আর্দ্রতা-রোধী' }],
    startingPrice: 44000,
    defaultDims: { width: 165, height: 96, depth: 205 },
    imageUrl: caneWardrobeImg,
    imageAlt: { en: 'Natural rattan cane and teak headboard frame', bn: 'বেত ও সেগুনের খাট' },
    parametric3D: true,
    available: true,
    customizableOptions: ['Queen / King', 'Hydraulic Storage', 'Teak / Oak'],
  },
  {
    id: 'table-sylhet-cafe-round',
    makerId: 'sylhet-cane',
    makerName: 'Sylhet Forest & Cane Studio',
    title: { en: 'Surma Teak & Cane Nesting Coffee Table', bn: 'সুরমা সেগুন ও বেতের কফি টেবিল' },
    subtitle: {
      en: 'Warm honey teak coffee table featuring an airy under-shelf woven from malacca cane.',
      bn: 'নিচের অংশে হাতে বোনা বেতের তাকসহ মধু-রঙা সেগুন কফি টেবিল।',
    },
    room: 'living',
    category: 'table',
    subCategory: 'coffee_table',
    materialName: { en: 'Burma Teak', bn: 'বার্মা সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: 'Coffee Table', bn: 'কফি টেবিল' },
    dimsSummary: { en: 'W: 115 × D: 62 × H: 43 cm', bn: 'প্রস্থ: ১১৫ × গভীরতা: ৬২ × উচ্চতা: ৪৩ সেমি' },
    rating: 4.8,
    reviews: 14,
    leadDays: 9,
    specs: [{ en: 'Est. 9 Days', bn: '৯ দিন' }, { en: 'Sylheti Cane Deck', bn: 'বেতের তাক' }],
    startingPrice: 19000,
    defaultDims: { width: 115, height: 43, depth: 62 },
    imageUrl: coffeeTableImg,
    imageAlt: { en: 'Solid teak coffee table in sunlit room', bn: 'সেগুন কফি টেবিল' },
    parametric3D: true,
    available: true,
    customizableOptions: ['Teak / Walnut', 'Cane Deck', 'Length 100–130cm'],
  },

  // 8. Gulshan Brass & Timber Atelier (3 products)
  {
    id: 'tv-gulshan-walnut',
    makerId: 'gulshan-brass',
    makerName: 'Gulshan Brass & Timber Atelier',
    title: { en: 'Gulshan Fluted Walnut TV Cabinet', bn: 'গুলশান ফ্লুটেড ওয়ালনাট টিভি ক্যাবিনেট' },
    subtitle: {
      en: 'Low-profile dark walnut media console with slatted acoustic bays, brass pulls, and hidden cable channels.',
      bn: 'স্ল্যাটেড ডোর, পিতলের হাতল ও গোপন কেবল পথসহ প্রিমিয়াম ডার্ক ওয়ালনাট টিভি ক্যাবিনেট।',
    },
    room: 'living',
    category: 'sideboard',
    subCategory: 'tv_cabinet',
    materialName: { en: 'Dark Walnut', bn: 'ডার্ক ওয়ালনাট' },
    materialId: 'walnut',
    badgeLeft: { en: 'TV Cabinet', bn: 'টিভি ক্যাবিনেট' },
    dimsSummary: { en: 'W: 200 × H: 58 × D: 44 cm', bn: 'প্রস্থ: ২০০ × উচ্চতা: ৫৮ × গভীরতা: ৪৪ সেমি' },
    rating: 4.9,
    reviews: 33,
    leadDays: 12,
    specs: [{ en: 'Est. 12 Days', bn: '১২ দিন' }, { en: '85" TV Span', bn: '৮৫ ইঞ্চি টিভি উপযোগী' }],
    startingPrice: 39500,
    defaultDims: { width: 200, height: 58, depth: 44 },
    imageUrl: tvCabinetWalnutImg,
    imageAlt: { en: 'Mid-century dark walnut slatted TV console cabinet', bn: 'ডার্ক ওয়ালনাট টিভি ক্যাবিনেট' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['Width 150–230cm', 'Warm LED Backlight', 'Brass Pulls'],
  },
  {
    id: 'storage-gulshan-credenza',
    makerId: 'gulshan-brass',
    makerName: 'Gulshan Brass & Timber Atelier',
    title: { en: 'Avenue Fluted Teak Storage Cabinet', bn: 'অ্যাভিনিউ ফ্লুটেড সেগুন স্টোরেজ ক্যাবিনেট' },
    subtitle: {
      en: 'Tall reeded-glass & fluted Burma teak showcase storage cabinet with interior warm LED lighting.',
      bn: 'রিডেড কাঁচ ও ফ্লুটেড বার্মা সেগুন কাঠের অভ্যন্তরীণ লাইটিংযুক্ত প্রিমিয়াম স্টোরেজ ক্যাবিনেট।',
    },
    room: 'dining',
    category: 'cabinet',
    subCategory: 'storage_cabinet',
    materialName: { en: 'Burma Teak', bn: 'বার্মা সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: 'Storage Cabinet', bn: 'স্টোরেজ ক্যাবিনেট' },
    dimsSummary: { en: 'W: 120 × H: 155 × D: 42 cm', bn: 'প্রস্থ: ১২০ × উচ্চতা: ১৫৫ × গভীরতা: ৪২ সেমি' },
    rating: 4.9,
    reviews: 22,
    leadDays: 14,
    specs: [{ en: 'Est. 14 Days', bn: '১৪ দিন' }, { en: 'Warm LED Interior', bn: 'ভেতরে উষ্ণ আলো' }],
    startingPrice: 46000,
    defaultDims: { width: 120, height: 155, depth: 42 },
    imageUrl: storageCabinetTeakImg,
    imageAlt: { en: 'Fluted teak storage credenza with arched glass doors', bn: 'ফ্লুটেড সেগুন স্টোরেজ ক্যাবিনেট' },
    parametric3D: true,
    available: true,
    customizableOptions: ['2–3 Doors', 'PIR Interior LED', 'Adjustable Shelves'],
  },
  {
    id: 'chair-gulshan-walnut-accent',
    makerId: 'gulshan-brass',
    makerName: 'Gulshan Brass & Timber Atelier',
    title: { en: 'Atelier Walnut & Linen Reading Chair', bn: 'আতেলিয়ার ওয়ালনাট ও লিনেন চেয়ার' },
    subtitle: {
      en: 'Wide architectural armchair in hand-oiled walnut with deep linen cushions for living corners.',
      bn: 'হাতে ফিনিশ করা ওয়ালনাট ও গভীর লিনেন কুশনের আধুনিক আর্মচেয়ার।',
    },
    room: 'living',
    category: 'sofa',
    subCategory: 'lounge_chair',
    materialName: { en: 'Dark Walnut', bn: 'ডার্ক ওয়ালনাট' },
    materialId: 'walnut',
    badgeLeft: { en: 'Lounge Chair', bn: 'লাউঞ্জ চেয়ার' },
    dimsSummary: { en: 'W: 82 × D: 84 × H: 76 cm', bn: 'প্রস্থ: ৮২ × গভীরতা: ৮৪ × উচ্চতা: ৭৬ সেমি' },
    rating: 4.8,
    reviews: 16,
    leadDays: 10,
    specs: [{ en: 'Est. 10 Days', bn: '১০ দিন' }, { en: 'Feather Blend', bn: 'নরম কুশন' }],
    startingPrice: 28000,
    defaultDims: { width: 95, height: 76, depth: 84 },
    imageUrl: loungeChairTeakImg,
    imageAlt: { en: 'Walnut and linen armchair in modern living space', bn: 'ওয়ালনাট ও লিনেন চেয়ার' },
    parametric3D: true,
    available: true,
    customizableOptions: ['Bouclé / Velvet / Linen', 'Walnut / Teak Frame'],
  },

  // 9. Mirpur Comfort Loft (2 products)
  {
    id: 'bedside-mirpur-oak',
    makerId: 'mirpur-comfort',
    makerName: 'Mirpur Comfort Loft',
    title: { en: 'DOHS White Oak Bedside Nightstand', bn: 'ডিওএইচএস সাদা ওক বেডসাইড টেবিল' },
    subtitle: {
      en: 'Compact solid oak bedside table with 2 silent soft-close drawers and brushed brass handles.',
      bn: 'নীরব সফট-ক্লোজ ২টি ড্রয়ার ও পিতলের হাতলসহ সাদা ওক কাঠের বেডসাইড টেবিল।',
    },
    room: 'bedroom',
    category: 'cabinet',
    subCategory: 'bedside_table',
    materialName: { en: 'White Oak', bn: 'সাদা ওক' },
    materialId: 'oak',
    badgeLeft: { en: 'Bedside Table', bn: 'বেডসাইড টেবিল' },
    dimsSummary: { en: 'W: 52 × H: 56 × D: 42 cm', bn: 'প্রস্থ: ৫২ × উচ্চতা: ৫৬ × গভীরতা: ৪২ সেমি' },
    rating: 4.9,
    reviews: 31,
    leadDays: 7,
    specs: [{ en: 'Est. 7 Days', bn: '৭ দিন' }, { en: 'Soft-Close Pair', bn: 'সফট-ক্লোজ ড্রয়ার' }],
    startingPrice: 13500,
    defaultDims: { width: 90, height: 60, depth: 42 },
    imageUrl: bedsideTableOakImg,
    imageAlt: { en: 'Minimalist solid white oak two-drawer bedside nightstand', bn: 'সাদা ওক বেডসাইড টেবিল' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['2–3 Drawers', 'Oak / Teak / Walnut', 'Cable Notch'],
  },
  {
    id: 'sofa-mirpur-sectional',
    makerId: 'mirpur-comfort',
    makerName: 'Mirpur Comfort Loft',
    title: { en: 'DOHS Compact L-Shaped Apartment Sofa', bn: 'ডিওএইচএস কম্প্যাক্ট L-শেপ সোফা' },
    subtitle: {
      en: 'Tailored L-shaped sectional sized for 1,200–1,600 sq ft Dhaka flats with removable slipcovers.',
      bn: 'ঢাকার মাঝারি ফ্ল্যাটের উপযোগী খোলা যায় এমন কভারসহ L-শেপ সোফা।',
    },
    room: 'living',
    category: 'sofa',
    subCategory: 'l_sofa',
    materialName: { en: 'Organic Linen', bn: 'অর্গানিক লিনেন' },
    materialId: 'oak',
    badgeLeft: { en: 'L-Shaped Sofa', bn: 'L-শেপ সোফা' },
    dimsSummary: { en: 'W: 245 × D: 95 × H: 78 cm', bn: 'প্রস্থ: ২৪৫ × গভীরতা: ৯৫ × উচ্চতা: ৭৮ সেমি' },
    rating: 4.8,
    reviews: 18,
    leadDays: 11,
    specs: [{ en: 'Est. 11 Days', bn: '১১ দিন' }, { en: 'Elevator Friendly', bn: 'লিফট-উপযোগী' }],
    startingPrice: 62500,
    defaultDims: { width: 245, height: 78, depth: 95 },
    imageUrl: lShapedSofaImg,
    imageAlt: { en: 'Compact cream L-shaped sectional sofa', bn: 'কম্প্যাক্ট L-শেপ সোফা' },
    parametric3D: true,
    available: true,
    customizableOptions: ['Left/Right Chaise', 'Linen / Bouclé', 'Seat Firmness'],
  },

  // 10. Padma Heritage Woodworks (2 products)
  {
    id: 'bookshelf-padma-walnut',
    makerId: 'padma-heritage',
    makerName: 'Padma Heritage Woodworks',
    title: { en: 'Padma Walnut Library Bookshelf', bn: 'পদ্মা ওয়ালনাট লাইব্রেরি বুকশেলফ' },
    subtitle: {
      en: 'Architectural floor-standing walnut bookcase pairing open gallery shelves with lower dual drawers.',
      bn: 'খোলা গ্যালারি শেলফ ও নিচের দিকে ২টি ড্রয়ারসহ সলিড ওয়ালনাট লাইব্রেরি বুকশেলফ।',
    },
    room: 'office',
    category: 'bookshelf',
    subCategory: 'bookshelf',
    materialName: { en: 'Dark Walnut', bn: 'ডার্ক ওয়ালনাট' },
    materialId: 'walnut',
    badgeLeft: { en: 'Bookshelf 3D', bn: 'বুকশেলফ ৩ডি' },
    dimsSummary: { en: 'W: 135 × H: 195 × D: 38 cm', bn: 'প্রস্থ: ১৩৫ × উচ্চতা: ১৯৫ × গভীরতা: ৩৮ সেমি' },
    rating: 4.9,
    reviews: 34,
    leadDays: 13,
    specs: [{ en: 'Est. 13 Days', bn: '১৩ দিন' }, { en: 'Lower Twin Drawers', bn: 'নিচে ড্রয়ার' }],
    startingPrice: 33500,
    defaultDims: { width: 135, height: 195, depth: 38 },
    imageUrl: bookshelfWalnutImg,
    imageAlt: { en: 'Solid walnut bookshelf with lower drawers', bn: 'ওয়ালনাট বুকশেলফ' },
    parametric3D: true,
    featured: true,
    available: true,
    customizableOptions: ['4–7 Shelves', 'Lower Drawers', 'Warm LED Accent'],
  },
  {
    id: 'cabinet-padma-pantry',
    makerId: 'padma-heritage',
    makerName: 'Padma Heritage Woodworks',
    title: { en: 'Rajshahi Teak Crockery & Kitchen Unit', bn: 'রাজশাহী সেগুন ক্রোকারি ও কিচেন ইউনিট' },
    subtitle: {
      en: 'Spacious dining pantry cabinet crafted with kiln-seasoned teak and soft-close spice drawers.',
      bn: 'কিলন-সিজন্ড সেগুন কাঠে তৈরি প্রশস্ত ক্রোকারি ও রান্নাঘরের স্টোরেজ ইউনিট।',
    },
    room: 'dining',
    category: 'cabinet',
    subCategory: 'kitchen_cabinet',
    materialName: { en: 'Burma Teak', bn: 'বার্মা সেগুন' },
    materialId: 'teak',
    badgeLeft: { en: 'Kitchen Unit', bn: 'কিচেন ইউনিট' },
    dimsSummary: { en: 'W: 150 × H: 195 × D: 50 cm', bn: 'প্রস্থ: ১৫০ × উচ্চতা: ১৯৫ × গভীরতা: ৫০ সেমি' },
    rating: 4.9,
    reviews: 23,
    leadDays: 14,
    specs: [{ en: 'Est. 14 Days', bn: '১৪ দিন' }, { en: 'Termite Treated', bn: 'ঘুণপোকা-সুরক্ষিত' }],
    startingPrice: 51000,
    defaultDims: { width: 150, height: 195, depth: 50 },
    imageUrl: kitchenCabinetImg,
    imageAlt: { en: 'Minimalist wooden kitchen pantry storage cabinet', bn: 'সেগুন কিচেন ক্যাবিনেট' },
    parametric3D: true,
    available: true,
    customizableOptions: ['3–4 Doors', 'Spice Drawers', 'Teak / Oak'],
  },
];

export const ROOM_PRESETS: RoomPreset[] = [
  { id: 'master-bedroom', name: { en: 'Master Bedroom', bn: 'মাস্টার বেডরুম' }, widthCm: 360, depthCm: 300, doorSwingCm: 85 },
  { id: 'compact-dhaka', name: { en: 'Compact Dhaka Flat', bn: 'কম্প্যাক্ট ঢাকা ফ্ল্যাট' }, widthCm: 270, depthCm: 240, doorSwingCm: 75 },
  { id: 'banani-living', name: { en: 'Banani Living Suite', bn: 'বনানী লিভিং স্যুট' }, widthCm: 480, depthCm: 380, doorSwingCm: 90 },
  { id: 'home-studio', name: { en: 'Study & Home Office', bn: 'স্টাডি ও হোম অফিস' }, widthCm: 310, depthCm: 260, doorSwingCm: 80 },
];

export const STUDIO_CATEGORY_PRESETS: {
  id: FurnitureCategory;
  label: LocalizedText;
  title: LocalizedText;
  wMin: number;
  wMax: number;
  hMin: number;
  hMax: number;
  dMin: number;
  dMax: number;
  defW: number;
  defH: number;
  defD: number;
}[] = [
  {
    id: 'wardrobe',
    label: { en: 'Wardrobe', bn: 'ওয়ার্ডরোব' },
    title: { en: 'Nordic Sliding Wardrobe', bn: 'নর্ডিক স্লাইডিং ওয়ার্ডরোব' },
    wMin: 120, wMax: 240, hMin: 180, hMax: 240, dMin: 50, dMax: 70, defW: 180, defH: 210, defD: 60,
  },
  {
    id: 'sofa',
    label: { en: 'Sofa', bn: 'সোফা' },
    title: { en: 'Kobenhavn 3-Seater Sofa', bn: 'কোপেনহেগেন ৩-সিটার সোফা' },
    wMin: 160, wMax: 290, hMin: 72, hMax: 92, dMin: 80, dMax: 110, defW: 210, defH: 78, defD: 88,
  },
  {
    id: 'bed',
    label: { en: 'Bed', bn: 'খাট' },
    title: { en: 'Kyoto Minimalist Low Bed', bn: 'কিয়োটো মিনিমালিস্ট লো খাট' },
    wMin: 140, wMax: 210, hMin: 75, hMax: 115, dMin: 190, dMax: 220, defW: 180, defH: 90, defD: 205,
  },
  {
    id: 'table',
    label: { en: 'Dining Table', bn: 'ডাইনিং টেবিল' },
    title: { en: 'Aethel Walnut Dining Table', bn: 'এথেল ওয়ালনাট ডাইনিং টেবিল' },
    wMin: 120, wMax: 260, hMin: 42, hMax: 80, dMin: 65, dMax: 115, defW: 180, defH: 76, defD: 95,
  },
  {
    id: 'desk',
    label: { en: 'Desk', bn: 'ডেস্ক' },
    title: { en: 'ErgoCraft Oak Office Desk', bn: 'আর্গোক্রাফট ওক অফিস ডেস্ক' },
    wMin: 110, wMax: 190, hMin: 70, hMax: 82, dMin: 50, dMax: 85, defW: 150, defH: 75, defD: 70,
  },
  {
    id: 'sideboard',
    label: { en: 'Sideboard', bn: 'সাইডবোর্ড' },
    title: { en: 'ArchiForm Fluted Sideboard', bn: 'আর্কিফর্ম ফ্লুটেড সাইডবোর্ড' },
    wMin: 140, wMax: 230, hMin: 48, hMax: 85, dMin: 38, dMax: 55, defW: 185, defH: 68, defD: 45,
  },
  {
    id: 'bookshelf',
    label: { en: 'Bookshelf', bn: 'বুকশেলফ' },
    title: { en: 'Nordic Geometric Bookshelf', bn: 'নর্ডিক জ্যামিতিক বুকশেলফ' },
    wMin: 90, wMax: 200, hMin: 120, hMax: 220, dMin: 30, dMax: 45, defW: 140, defH: 185, defD: 36,
  },
  {
    id: 'cabinet',
    label: { en: 'Cabinet', bn: 'ক্যাবিনেট' },
    title: { en: 'Modular Timber Cabinet', bn: 'মডিউলার কাঠের ক্যাবিনেট' },
    wMin: 90, wMax: 200, hMin: 60, hMax: 210, dMin: 35, dMax: 60, defW: 130, defH: 130, defD: 45,
  },
];

export const DEFAULT_STUDIO_MODULES: StudioModules = {
  hangingRod: true,
  drawers: true,
  led: true,
  mirror: false,
  doorsCount: 2,
  drawersCount: 4,
  shelvesCount: 5,
  seatingCount: 3,
  upholstery: 'boucle',
  headboardStyle: 'slatted',
  hydraulicStorage: false,
  extendableRail: true,
  cableManagement: true,
  chaiseModule: false,
  premiumHandles: false,
};

export const DEFAULT_STUDIO_CONFIG: StudioConfig = {
  designCode: 'FMK-82A1',
  furnitureType: 'wardrobe',
  title: 'Nordic Sliding Wardrobe',
  titleLocalized: { en: 'Nordic Sliding Wardrobe', bn: 'নর্ডিক স্লাইডিং ওয়ার্ডরোব' },
  width: 180,
  height: 210,
  depth: 60,
  materialId: 'teak',
  modules: DEFAULT_STUDIO_MODULES,
  budgetTarget: 42000,
  isOptimized: false,
  roomId: 'master-bedroom',
  doorsOpen: false,
  makerId: 'dhaka-woodcraft',
};

// Category-specific transparent 5-part dynamic pricing engine
export function calculateStudioPricing(config: StudioConfig): StudioPricingBreakdown {
  const mat = MATERIAL_OPTIONS.find((m) => m.id === config.materialId) || MATERIAL_OPTIONS[0];
  const m = config.modules;
  const cat = config.furnitureType;

  const baseFurnitureMap: Record<FurnitureCategory, number> = {
    wardrobe: 24000,
    bed: 26500,
    sofa: 31000,
    table: 22500,
    desk: 17500,
    sideboard: 18500,
    bookshelf: 16500,
    cabinet: 19500,
  };

  const refDims: Record<FurnitureCategory, { w: number; h: number; d: number }> = {
    wardrobe: { w: 180, h: 210, d: 60 },
    bed: { w: 180, h: 90, d: 205 },
    sofa: { w: 210, h: 78, d: 88 },
    table: { w: 180, h: 76, d: 95 },
    desk: { w: 150, h: 75, d: 70 },
    sideboard: { w: 185, h: 68, d: 45 },
    bookshelf: { w: 140, h: 185, d: 36 },
    cabinet: { w: 130, h: 130, d: 45 },
  };

  const baseFurniture = baseFurnitureMap[cat];
  const ref = refDims[cat];
  const volumeRatio = (config.width * config.height * config.depth) / (ref.w * ref.h * ref.d);
  const clampedDeltaRatio = Math.max(-0.22, Math.min(0.65, volumeRatio - 1));

  // Material scaling per category + optional budget optimization
  const matSurfaceMultiplier: Record<FurnitureCategory, number> = {
    wardrobe: 1.4,
    bed: 1.25,
    sofa: 0.9,
    table: 1.2,
    desk: 1.0,
    sideboard: 1.05,
    bookshelf: 1.15,
    cabinet: 1.1,
  };
  const rawMaterialCost = Math.round(((4500 + mat.priceDelta) * matSurfaceMultiplier[cat]) / 100) * 100;
  const materialCost = config.isOptimized ? Math.round((rawMaterialCost * 0.62) / 100) * 100 : rawMaterialCost;

  // Components cost strictly per furniture category
  let componentsCost = 0;
  let customizationCost = Math.max(0, Math.round((baseFurniture * clampedDeltaRatio * 0.72) / 100) * 100);
  let optionalFeaturesCost = 0;

  if (cat === 'wardrobe') {
    componentsCost += Math.max(2, m.doorsCount) * 2200;
    componentsCost += m.drawers ? Math.max(1, m.drawersCount) * 950 : 0;
    componentsCost += Math.max(2, m.shelvesCount) * 550;
    if (m.hangingRod) componentsCost += 1200;
    if (m.led) optionalFeaturesCost += 1800;
    if (m.mirror) optionalFeaturesCost += 2400;
    if (m.premiumHandles) optionalFeaturesCost += 1600;
  } else if (cat === 'bed') {
    const hbCost = m.headboardStyle === 'fluted' ? 4200 : m.headboardStyle === 'upholstered' ? 3600 : 2200;
    componentsCost += hbCost + 2800; // nightstands + slats
    if (m.hydraulicStorage) optionalFeaturesCost += 6800;
    if (m.led) optionalFeaturesCost += 1900;
  } else if (cat === 'sofa') {
    const uphCost = m.upholstery === 'velvet' ? 5400 : m.upholstery === 'boucle' ? 4800 : 3000;
    componentsCost += Math.max(2, m.seatingCount) * 3200 + uphCost;
    if (m.chaiseModule) optionalFeaturesCost += 11500;
  } else if (cat === 'table') {
    componentsCost += Math.max(4, m.seatingCount) * 900;
    if (m.extendableRail) optionalFeaturesCost += 4600;
    if (m.premiumHandles) optionalFeaturesCost += 1400;
  } else if (cat === 'desk') {
    componentsCost += (m.drawers ? Math.max(1, m.drawersCount) * 1100 : 800);
    if (m.cableManagement) optionalFeaturesCost += 2200;
    if (m.led) optionalFeaturesCost += 1600;
    if (m.premiumHandles) optionalFeaturesCost += 1200;
  } else if (cat === 'sideboard' || cat === 'cabinet') {
    componentsCost += Math.max(2, m.doorsCount) * 1900 + Math.max(2, m.shelvesCount) * 600;
    if (m.drawers) componentsCost += Math.max(1, m.drawersCount) * 900;
    if (m.led) optionalFeaturesCost += 1700;
    if (m.premiumHandles) optionalFeaturesCost += 1500;
  } else if (cat === 'bookshelf') {
    componentsCost += Math.max(3, m.shelvesCount) * 1150;
    if (m.drawers) componentsCost += 2600;
    if (m.led) optionalFeaturesCost += 1800;
  }

  if (config.isOptimized) {
    optionalFeaturesCost = Math.max(0, optionalFeaturesCost - 1400);
  }

  const total = baseFurniture + materialCost + componentsCost + customizationCost + optionalFeaturesCost;
  const unoptimizedTotal =
    baseFurniture +
    rawMaterialCost +
    componentsCost +
    customizationCost +
    (config.isOptimized ? optionalFeaturesCost + 1400 : optionalFeaturesCost);

  return {
    baseFurniture,
    materialCost,
    componentsCost,
    customizationCost,
    optionalFeaturesCost,
    total,
    savings: Math.max(3800, unoptimizedTotal - total),
  };
}

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ORD-2026-419',
    designCode: 'FMK-74C2',
    title: 'Fjord 6-Seater Teak Dining Table',
    titleLocalized: { en: 'Fjord 6-Seater Teak Dining Table', bn: 'ফিওর্ড ৬-সিটার সেগুন ডাইনিং টেবিল' },
    furnitureType: 'table',
    materialId: 'teak',
    makerId: 'dhaka-woodcraft',
    makerName: 'Dhaka Woodcraft Atelier',
    makerLocation: 'Mirpur 10, Dhaka',
    productId: 'table-fjord',
    customerId: 'demo-customer',
    customerName: 'Tanvir Ahmed',
    customerPhone: '+880 1712 345678',
    deliveryAddress: 'House 24, Road 11, Banani, Dhaka',
    deliveryCity: 'Dhaka',
    quantity: 1,
    unitPrice: 38500,
    totalAmount: 38500,
    leadDays: 12,
    createdAt: 'Nov 19, 2026',
    stageLabel: 'pipeline.assembly',
    productionStage: 'assembly',
    timeline: [
      { stage: 'order_confirmed', updatedAt: 'Nov 19, 2026', note: 'Order confirmed by Dhaka Woodcraft Atelier' },
      { stage: 'design_review', updatedAt: 'Nov 20, 2026', note: 'CAD joinery drawings verified' },
      { stage: 'material_prep', updatedAt: 'Nov 22, 2026', note: 'Burma teak moisture calibrated at 10.4%' },
      { stage: 'cutting', updatedAt: 'Nov 24, 2026', note: 'Tabletop planks & A-trestle rails cut' },
      { stage: 'assembly', updatedAt: 'Nov 26, 2026', note: 'Mortise joints clamped and drying' },
    ],
    dimsSummary: 'W 180 × D 95 × H 76 cm',
    materialName: 'Burma Teak',
    customizationSummary: '6-Seater · Extendable Rail',
    imageUrl: IMG_DINING_TEAK,
    milestones: [
      { id: 'm1', title: 'orders.m1InitTitle', percent: 30, amount: 11550, status: 'released', proofNote: 'orders.m1InitProof' },
      { id: 'm2', title: 'orders.m2InitTitle', percent: 40, amount: 15400, status: 'inspecting', proofNote: 'orders.m2InitProof' },
      { id: 'm3', title: 'orders.m3InitTitle', percent: 30, amount: 11550, status: 'locked', proofNote: 'orders.m3InitProof' },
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
    estimatedPrice: 43200,
    savedAt: 'common.savedToday',
    config: DEFAULT_STUDIO_CONFIG,
  },
];

export const INITIAL_QUOTE_REQUESTS: QuoteRequest[] = [
  {
    id: 'QT-9041',
    customerId: 'demo-customer',
    customerName: 'Nusrat Jahan',
    customerContact: '+880 1819 554210',
    makerId: 'dhaka-woodcraft',
    makerName: 'Dhaka Woodcraft Atelier',
    productId: 'wardrobe-teak',
    designCode: 'FMK-59B4',
    title: 'Nordic Slatted Teak Wardrobe',
    titleLocalized: { en: 'Nordic Slatted Teak Wardrobe', bn: 'নর্ডিক স্ল্যাটেড সেগুন ওয়ার্ডরোব' },
    dimsSummary: 'W 200 × H 220 × D 60 cm',
    materialName: 'Burma Teak',
    estimatedBudget: 46500,
    message: 'Need 3 sliding doors and full-length internal mirror for Dhanmondi apartment.',
    status: 'pending',
    createdAt: 'Nov 25, 2026',
  },
  {
    id: 'QT-9038',
    customerId: 'demo-customer',
    customerName: 'Farhan Kabir',
    customerContact: 'farhan@studio.bd',
    makerId: 'banani-living',
    makerName: 'Banani Living Craft',
    productId: 'sofa-gulshan-l',
    designCode: 'FMK-31C7',
    title: 'Gulshan L-Shaped Modular Lounger',
    titleLocalized: { en: 'Gulshan L-Shaped Modular Lounger', bn: 'গুলশান L-শেপ মডিউলার সোফা' },
    dimsSummary: 'W 260 × D 100 × H 80 cm',
    materialName: 'Belgian Bouclé',
    estimatedBudget: 72000,
    quotedPrice: 71500,
    message: 'Right-hand chaise facing balcony window in Gulshan 2.',
    makerReply: 'We can craft this in 12 days with stain-resistant Belgian bouclé and solid teak plinth.',
    status: 'quoted',
    createdAt: 'Nov 24, 2026',
  },
];

export const INITIAL_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    productId: 'wardrobe-teak',
    makerId: 'dhaka-woodcraft',
    customerName: 'Tanvir Ahmed',
    rating: 5,
    comment: 'Exact millimeter accuracy from the 3D Studio model. Smooth soft-close tracks and rich teak grain.',
    createdAt: 'Nov 14, 2026',
  },
  {
    id: 'rev-2',
    productId: 'sofa-komorebi',
    makerId: 'banani-living',
    customerName: 'Maliha Chowdhury',
    rating: 5,
    comment: 'Super comfortable cushion density and spilled coffee wiped clean off the bouclé fabric.',
    createdAt: 'Nov 10, 2026',
  },
  {
    id: 'rev-3',
    productId: 'table-aethel',
    makerId: 'heritage-joinery',
    customerName: 'Rezaul Karim',
    rating: 5,
    comment: 'The walnut extension rail glides effortlessly when we host family dinners.',
    createdAt: 'Nov 08, 2026',
  },
  {
    id: 'rev-4',
    productId: 'desk-ergocraft',
    makerId: 'craftnest-modular',
    customerName: 'Sadia Islam',
    rating: 5,
    comment: 'Delivered to Dhaka from Chittagong in 9 days! Zero visible wires thanks to the hidden tray.',
    createdAt: 'Nov 05, 2026',
  },
];

// Dynamic localization helpers
const TEXT_TRANSLATION_KEYS: Record<string, TranslationKey> = {
  'Stage 1 · Timber Sourcing & Moisture QA': 'orders.stage1Init',
  'Stage 2 · Framing & Joinery QA': 'orders.stage2Init',
  'Completed · All Milestones Released': 'orders.stageCompleted',
  'Timber Seasoning & Moisture Check (10.4%)': 'orders.m1InitTitle',
  'Verified by FurniMek Workshop QA · 3 timber core photos approved': 'orders.m1InitProof',
  'Mortise Joinery & Frame Assembly': 'orders.m2InitTitle',
  'Workshop uploaded 4 progress photos · Awaiting your release sign-off': 'orders.m2InitProof',
  'Hardwax Finish & Banani Delivery': 'orders.m3InitTitle',
  'Held securely in FurniMek Escrow until white-glove installation': 'orders.m3InitProof',
  'Timber Sourcing & Moisture Check': 'orders.m1BookTitle',
  'Escrow funded · Awaiting workshop timber moisture calibration photos': 'orders.m1BookProof',
  'Joinery & Frame Assembly': 'orders.m2BookTitle',
  'Unlocks automatically after Stage 1 sign-off': 'orders.m2BookProof',
  'Finishing & Doorstep Installation': 'orders.m3BookTitle',
  'Released strictly on final inspection pass': 'orders.m3BookProof',
  'Verified & released by client': 'orders.proofVerifiedByClient',
  'Active stage · Workshop uploading inspection photos': 'orders.proofActiveStage',
  'Saved today': 'common.savedToday',
  'Just now': 'common.justNow',
  Today: 'common.today',
};

export const CATALOG_SUBCATEGORY_LIST: CatalogSubCategory[] = [
  'wardrobe',
  'bed',
  'sofa',
  'l_sofa',
  'dining_table',
  'office_desk',
  'tv_cabinet',
  'bookshelf',
  'kitchen_cabinet',
  'shoe_rack',
  'dressing_table',
  'lounge_chair',
  'coffee_table',
  'bedside_table',
  'storage_cabinet',
];

export function getStudioPresetForCatalogItem(item: CatalogItem): Partial<StudioConfig> {
  const preset =
    STUDIO_CATEGORY_PRESETS.find((c) => c.id === item.category) ||
    STUDIO_CATEGORY_PRESETS[0];
  const w = Math.min(preset.wMax, Math.max(preset.wMin, item.defaultDims.width));
  const h = Math.min(preset.hMax, Math.max(preset.hMin, item.defaultDims.height));
  const d = Math.min(preset.dMax, Math.max(preset.dMin, item.defaultDims.depth));

  const modulesPatch: Partial<StudioModules> = {};
  if (item.subCategory === 'l_sofa') {
    modulesPatch.chaiseModule = true;
    modulesPatch.seatingCount = 4;
  } else if (item.subCategory === 'lounge_chair') {
    modulesPatch.chaiseModule = false;
    modulesPatch.seatingCount = 2;
  } else if (item.subCategory === 'dressing_table') {
    modulesPatch.mirror = true;
    modulesPatch.drawers = true;
  }

  return {
    designCode: `FMK-${item.id.slice(0, 3).toUpperCase()}8`,
    furnitureType: item.category,
    title: item.title.en,
    titleLocalized: item.title,
    width: w,
    height: h,
    depth: d,
    materialId: item.materialId,
    makerId: item.makerId,
    sourceProductId: item.id,
    modules: { ...DEFAULT_STUDIO_MODULES, ...modulesPatch },
  };
}

export function getMakerReviewStats(
  maker: MakerProposal,
  allReviews: ProductReview[]
): {
  rating: number;
  reviewCount: number;
  makerReviews: ProductReview[];
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
} {
  const makerReviews = allReviews.filter((r) => r.makerId === maker.id);
  const seededIds = new Set(INITIAL_REVIEWS.map((r) => r.id));
  const extraReviews = makerReviews.filter((r) => !seededIds.has(r.id));

  if (maker.isCustomMaker) {
    const count = makerReviews.length;
    const avg =
      count > 0
        ? makerReviews.reduce((acc, r) => acc + r.rating, 0) / count
        : 0;
    const dist: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    makerReviews.forEach((r) => {
      const k = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
      dist[k] += 1;
    });
    return { rating: avg, reviewCount: count, makerReviews, distribution: dist };
  }

  const totalCount = maker.reviews + extraReviews.length;
  const totalWeighted =
    maker.rating * maker.reviews +
    extraReviews.reduce((acc, r) => acc + r.rating, 0);
  const avg = totalCount > 0 ? totalWeighted / totalCount : maker.rating;

  const dist: Record<1 | 2 | 3 | 4 | 5, number> = {
    5: Math.round(maker.reviews * 0.88),
    4: Math.max(0, maker.reviews - Math.round(maker.reviews * 0.88)),
    3: 0,
    2: 0,
    1: 0,
  };
  extraReviews.forEach((r) => {
    const k = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
    dist[k] += 1;
  });

  return { rating: avg, reviewCount: totalCount, makerReviews, distribution: dist };
}

export function getProductReviewStats(
  product: CatalogItem,
  allReviews: ProductReview[]
): {
  rating: number;
  reviewCount: number;
  productReviews: ProductReview[];
} {
  const productReviews = allReviews.filter(
    (r) => r.productId === product.id || (!r.productId && r.makerId === product.makerId)
  );
  const seededIds = new Set(INITIAL_REVIEWS.map((r) => r.id));
  const extraProductReviews = productReviews.filter(
    (r) => !seededIds.has(r.id) && r.productId === product.id
  );
  const baseCount = product.createdByMaker ? 0 : product.reviews;
  const totalCount = baseCount + extraProductReviews.length;
  const avg =
    totalCount > 0
      ? (product.rating * baseCount +
          extraProductReviews.reduce((acc, r) => acc + r.rating, 0)) /
        totalCount
      : 0;
  return { rating: avg, reviewCount: totalCount, productReviews };
}

const KNOWN_TITLES: Record<string, LocalizedText> = {
  'Fjord 6-Seater Solid Gamari Dining Set': {
    en: 'Fjord 6-Seater Solid Gamari Dining Set',
    bn: 'ফিওর্ড ৬-সিটার সলিড গামারি ডাইনিং সেট',
  },
  'Kobenhavn 3-Seater Sofa': { en: 'Kobenhavn 3-Seater Sofa', bn: 'কোপেনহেগেন ৩-সিটার সোফা' },
  'Aarhus Platform Bed': { en: 'Aarhus Platform Bed', bn: 'আরহাস প্ল্যাটফর্ম খাট' },
  'Nordic Sliding Wardrobe': { en: 'Nordic Sliding Wardrobe', bn: 'নর্ডিক স্লাইডিং ওয়ার্ডরোব' },
  'Fjord Solid Dining Table': { en: 'Fjord Solid Dining Table', bn: 'ফিওর্ড সলিড ডাইনিং টেবিল' },
  'Studio Craft Workbench': { en: 'Studio Craft Workbench', bn: 'স্টুডিও ক্রাফট ওয়ার্কবেঞ্চ' },
  'Extracted Bouclé 3-Seater': { en: 'Extracted Bouclé 3-Seater', bn: 'বিশ্লেষিত বুকলে ৩-সিটার সোফা' },
  'Extracted Walnut Dining Table': { en: 'Extracted Walnut Dining Table', bn: 'বিশ্লেষিত ওয়ালনাট ডাইনিং টেবিল' },
  'Extracted Nordic Slatted Wardrobe': { en: 'Extracted Nordic Slatted Wardrobe', bn: 'বিশ্লেষিত নর্ডিক স্ল্যাটেড ওয়ার্ডরোব' },
};

const KNOWN_DATES: Record<string, LocalizedText> = {
  'Nov 19, 2026': { en: 'Nov 19, 2026', bn: '১৯ নভেম্বর, ২০২৬' },
  'Nov 25, 2026': { en: 'Nov 25, 2026', bn: '২৫ নভেম্বর, ২০২৬' },
  'Nov 24, 2026': { en: 'Nov 24, 2026', bn: '২৪ নভেম্বর, ২০২৬' },
  'Seasoned Chittagong Teak': { en: 'Seasoned Chittagong Teak', bn: 'সিজন্ড চট্টগ্রাম সেগুন' },
};

export function resolveFurnitureTitle(
  title: string,
  lang: Language,
  titleLocalized?: LocalizedText
): string {
  if (titleLocalized) return titleLocalized[lang] ?? titleLocalized.en;
  if (KNOWN_TITLES[title]) return KNOWN_TITLES[title][lang];
  const fromCatalog = CATALOG_ITEMS.find((c) => c.title.en === title || c.title.bn === title);
  if (fromCatalog) return fromCatalog.title[lang];
  const fromStudio = STUDIO_CATEGORY_PRESETS.find((s) => s.title.en === title || s.title.bn === title);
  if (fromStudio) return fromStudio.title[lang];
  return title;
}

export function resolveMaterialLabel(
  materialName: string,
  lang: Language,
  materialId?: MaterialId
): string {
  if (materialId) {
    const foundById = MATERIAL_OPTIONS.find((m) => m.id === materialId);
    if (foundById) return foundById.name[lang];
  }
  const foundByName = MATERIAL_OPTIONS.find(
    (m) => m.name.en === materialName || m.name.bn === materialName
  );
  if (foundByName) return foundByName.name[lang];
  if (KNOWN_DATES[materialName]) return KNOWN_DATES[materialName][lang];
  return materialName;
}

export function resolveDynamicText(
  value: string,
  lang: Language,
  t: (key: TranslationKey, params?: Record<string, string | number>) => string
): string {
  if (
    value.startsWith('orders.') ||
    value.startsWith('common.') ||
    value.startsWith('pipeline.')
  ) {
    return t(value as TranslationKey);
  }
  const mappedKey = TEXT_TRANSLATION_KEYS[value];
  if (mappedKey) return t(mappedKey);

  const stageMatch = value.match(/^Stage (\d+)\s*·\s*(.+)$/);
  if (stageMatch) {
    const stageNum = stageMatch[1];
    const subTitle = resolveDynamicText(stageMatch[2], lang, t);
    return t('orders.stageNumbered', { num: stageNum, title: subTitle });
  }

  if (KNOWN_DATES[value]) return KNOWN_DATES[value][lang];
  return value;
}

export function resolveMakerLocation(location: string, lang: Language): string {
  const matched = MAKER_PROPOSALS.find(
    (m) => m.location.en === location || m.location.bn === location
  );
  if (matched) return matched.location[lang];
  return location;
}

export function localizeDimsSummary(dims: string, lang: Language): string {
  if (lang === 'en') return dims;
  return dims
    .replace(/\bW\b/g, 'প্রস্থ')
    .replace(/\bD\b/g, 'গভীরতা')
    .replace(/\bH\b/g, 'উচ্চতা')
    .replace(/\bcm\b/g, 'সেমি');
}
