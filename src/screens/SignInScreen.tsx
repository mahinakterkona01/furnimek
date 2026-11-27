import React, { useEffect, useState } from 'react';
import { IMAGE_PRESETS_FOR_MAKER, PROFILE_AVATAR_URL } from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import { TranslationKey } from '../i18n/translations';
import { AppTab, MakerProposal, UserSession } from '../types';
import {
  authenticateAccount,
  isValidBdPhoneOrEmail,
  registerAccount,
  toUserSession,
} from '../utils/authStore';
import { generateQrToken } from '../utils/qrProfile';

interface SignInScreenProps {
  session: UserSession;
  makers: MakerProposal[];
  initialMode?: 'signin' | 'signup';
  initialRoleChoice?: 'customer' | 'maker' | null;
  pendingCheckoutRedirect?: boolean;
  onSignIn: (
    nextSession: UserSession,
    newMakerProfile?: MakerProposal,
    rememberDevice?: boolean
  ) => void;
  onSignOut: () => void;
  onQuickLoadBlueprint: (code: string) => void;
  onNavigate: (tab: AppTab) => void;
}

type AuthMode = 'signin' | 'signup';
type AuthRoleChoice = 'customer' | 'maker';

interface AuthFeedbackState {
  type: 'error' | 'success';
  key: TranslationKey;
  params?: Record<string, string | number>;
}

export const SignInScreen: React.FC<SignInScreenProps> = ({
  session,
  makers,
  initialMode = 'signin',
  initialRoleChoice = null,
  pendingCheckoutRedirect = false,
  onSignIn,
  onSignOut,
  onQuickLoadBlueprint,
  onNavigate,
}) => {
  const { t, toggleLang } = useI18n();
  const [authMode, setAuthMode] = useState<AuthMode>(initialMode);
  const [selectedRole, setSelectedRole] = useState<AuthRoleChoice | null>(
    initialMode === 'signup' ? initialRoleChoice : initialRoleChoice || 'customer'
  );
  const [fullName, setFullName] = useState('');
  const [workshopName, setWorkshopName] = useState('');
  const [cityLocation, setCityLocation] = useState('Dhaka');
  const [specialtiesInput, setSpecialtiesInput] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<AuthFeedbackState | null>(null);

  useEffect(() => {
    setAuthMode(initialMode);
    if (initialMode === 'signup') {
      setSelectedRole(initialRoleChoice);
    } else {
      setSelectedRole(initialRoleChoice || 'customer');
    }
    setFeedback(null);
  }, [initialMode, initialRoleChoice]);

  const effectiveRole: AuthRoleChoice = selectedRole || 'customer';

  const handleQuickDemoCustomer = () => {
    onSignIn(
      {
        signedIn: true,
        userId: 'demo-customer',
        isGuest: false,
        name: 'Tanvir Ahmed',
        phoneOrEmail: '+880 1712 345678',
        role: 'customer',
        city: 'Banani, Dhaka',
        avatarUrl: PROFILE_AVATAR_URL,
        isDemoAccount: true,
      },
      undefined,
      rememberDevice
    );
  };

  const handleQuickDemoMaker = (makerId: string) => {
    const m = makers.find((mk) => mk.id === makerId) || makers[0];
    onSignIn(
      {
        signedIn: true,
        userId: `user-${m.id}`,
        isGuest: false,
        name: m.name,
        phoneOrEmail: '+880 1711 908070',
        role: 'maker',
        makerId: m.id,
        workshopLocation: m.location.en,
        city: m.location.en,
        avatarUrl: m.avatarUrl,
        isDemoAccount: true,
      },
      undefined,
      rememberDevice
    );
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (authMode === 'signup') {
      if (!fullName.trim()) {
        setFeedback({ type: 'error', key: 'auth.errMissingName' });
        return;
      }
      if (effectiveRole === 'maker' && !workshopName.trim()) {
        setFeedback({ type: 'error', key: 'auth.errMissingWorkshop' });
        return;
      }
    }

    if (!identifier.trim()) {
      setFeedback({ type: 'error', key: 'auth.errMissingIdentifier' });
      return;
    }

    if (!isValidBdPhoneOrEmail(identifier)) {
      setFeedback({ type: 'error', key: 'auth.errInvalidIdentifier' });
      return;
    }

    if (!password) {
      setFeedback({ type: 'error', key: 'auth.errMissingPassword' });
      return;
    }

    if (password.length < 6) {
      setFeedback({ type: 'error', key: 'auth.errShortPassword' });
      return;
    }

    setSubmitting(true);
    try {
      if (authMode === 'signup') {
        const res = await registerAccount({
          role: effectiveRole,
          name: fullName.trim(),
          workshopName: effectiveRole === 'maker' ? workshopName.trim() : undefined,
          phoneOrEmail: identifier.trim(),
          city: cityLocation.trim() || 'Dhaka',
          password,
          avatarUrl: '',
        });

        if (res.ok === false) {
          setFeedback({ type: 'error', key: res.errorKey });
          return;
        }

        let createdMaker: MakerProposal | undefined;
        if (effectiveRole === 'maker' && res.record.makerId) {
          const wsName = res.record.workshopName || fullName.trim();
          const loc = res.record.city || 'Dhaka';
          const specs = specialtiesInput
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
          createdMaker = {
            id: res.record.makerId,
            name: wsName,
            location: { en: loc, bn: loc },
            distanceLabel: { en: 'Verified Workshop', bn: 'যাচাইকৃত ওয়ার্কশপ' },
            badge: { en: 'NEW WORKSHOP', bn: 'নতুন ওয়ার্কশপ' },
            badgeTone: 'secondary',
            rating: 0,
            reviews: 0,
            leadDays: 12,
            experienceYears: 1,
            verifiedBadge: true,
            deliveryEstimate: { en: '10–14 Days · Bangladesh', bn: '১০–১৪ দিন · সারাদেশ' },
            startingPrice: 22000,
            shortBio: {
              en: `${wsName} crafting custom solid timber furniture in ${loc}.`,
              bn: `${loc}-এ কাস্টম কাঠের আসবাব তৈরিকারী ${wsName}।`,
            },
            specialties:
              specs.length > 0
                ? specs.map((s) => ({ en: s, bn: s }))
                : [{ en: 'Custom Timber', bn: 'কাস্টম কাঠ' }],
            portfolioUrls: [
              IMAGE_PRESETS_FOR_MAKER[0].url,
              IMAGE_PRESETS_FOR_MAKER[1].url,
              IMAGE_PRESETS_FOR_MAKER[2].url,
            ],
            analytics: {
              totalSales: 0,
              ordersCount: 0,
              revenue: 0,
              popularProductId: '',
              conversionRate: 0,
              inquiriesCount: 0,
              viewsCount: 0,
              followersCount: 0,
              qrScans: 0,
              qrVisits: 0,
              monthlySales: [
                { month: { en: 'Jun', bn: 'জুন' }, revenue: 0, orders: 0 },
                { month: { en: 'Jul', bn: 'জুলাই' }, revenue: 0, orders: 0 },
                { month: { en: 'Aug', bn: 'আগস্ট' }, revenue: 0, orders: 0 },
                { month: { en: 'Sep', bn: 'সেপ্টে' }, revenue: 0, orders: 0 },
                { month: { en: 'Oct', bn: 'অক্টো' }, revenue: 0, orders: 0 },
                { month: { en: 'Nov', bn: 'নভে' }, revenue: 0, orders: 0 },
              ],
            },
            trustTag: { en: 'Escrow Active', bn: 'এসক্রো সক্রিয়' },
            trustIcon: 'verified',
            materialsDesc: {
              en: 'Seasoned Burma Teak & White Oak custom joinery.',
              bn: 'সিজন্ড বার্মা সেগুন ও সাদা ওক কাঠের নিখুঁত কাজ।',
            },
            secondDescLabel: { en: 'Craft:', bn: 'নির্মাণ:' },
            secondDesc: {
              en: 'Hand-fitted mortise joinery with moisture QA.',
              bn: 'আর্দ্রতা পরীক্ষাসহ মর্টিস ও টেনন জয়েন্ট।',
            },
            secondIcon: 'carpenter',
            baseQuote: 38500,
            avatarUrl: '',
            avatarAlt: { en: wsName, bn: wsName },
            matrixWood: { en: 'Burma Teak', bn: 'বার্মা সেগুন' },
            matrixHardware: { en: 'Soft-Close', bn: 'সফট-ক্লোজ' },
            isCustomMaker: true,
            qrToken: generateQrToken(),
          };
        }

        const nextSession = toUserSession(res.record);
        setFeedback({
          type: 'success',
          key: 'auth.registeredVia',
          params: {
            method: t(
              effectiveRole === 'maker' ? 'auth.methodWorkshop' : 'auth.methodCustomer'
            ),
          },
        });
        setForgotOpen(false);
        onSignIn(nextSession, createdMaker, rememberDevice);
      } else {
        const res = await authenticateAccount({
          identifier: identifier.trim(),
          password,
          expectedRole: effectiveRole,
        });

        if (res.ok === false) {
          setFeedback({ type: 'error', key: res.errorKey });
          return;
        }

        const nextSession = toUserSession(res.record);
        setFeedback({
          type: 'success',
          key: 'auth.signedInVia',
          params: {
            method: t(
              effectiveRole === 'maker' ? 'auth.methodWorkshop' : 'auth.methodCustomer'
            ),
          },
        });
        setForgotOpen(false);
        onSignIn(nextSession, undefined, rememberDevice);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotSubmit = () => {
    if (!identifier.trim() || !isValidBdPhoneOrEmail(identifier)) {
      setFeedback({ type: 'error', key: 'auth.errResetTarget' });
      return;
    }
    setFeedback({
      type: 'success',
      key: 'auth.resetSent',
      params: { target: identifier.trim() },
    });
    setForgotOpen(false);
  };

  const showRoleSelectionCards = authMode === 'signup' && selectedRole === null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-14 space-y-5">
      {/* Eyebrow & Trust Tag */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-[#855230] font-semibold uppercase tracking-wider">
          <span className="material-symbols-outlined text-[15px]">
            verified_user
          </span>
          <span>{t('auth.eyebrow')}</span>
        </div>
        <span className="font-mono text-xs text-[#444748]">
          {t('auth.liveBadge')}
        </span>
      </div>

      {pendingCheckoutRedirect && !session.signedIn && (
        <div className="p-3.5 rounded-xl bg-[#ffdbc7]/65 border border-[#855230]/30 flex items-center gap-2.5 text-xs font-semibold text-[#693b1b]">
          <span className="material-symbols-outlined text-[19px]">shopping_bag</span>
          <span>{t('auth.continueGuestCheckout')}</span>
        </div>
      )}

      {/* Welcome Banner */}
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl text-black tracking-tight font-bold">
          {session.signedIn
            ? t('auth.welcomeSignedIn', { name: session.name })
            : authMode === 'signup'
              ? t('auth.chooseTitle')
              : t('auth.welcomeDefault')}
        </h1>
        <p className="text-sm text-[#444748]">
          {authMode === 'signup' && !session.signedIn
            ? t('auth.chooseSubtitle')
            : t('auth.welcomeSub')}
        </p>
      </div>

      {/* Active Session Banner if signed in */}
      {session.signedIn && (
        <div className="p-4 rounded-xl bg-[#c8ead8]/55 border border-[#adcebd] flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#012116] truncate">
              {session.role === 'maker'
                ? t('auth.activeSessionMaker')
                : t('auth.activeSessionClient')}
            </p>
            <p className="font-mono text-xs text-[#2f4d40] truncate">
              {session.phoneOrEmail}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onNavigate(session.role === 'maker' ? 'maker-dashboard' : 'orders')
              }
              className="px-3 py-1.5 rounded-lg bg-[#012116] text-white font-mono text-xs font-semibold cursor-pointer"
            >
              {session.role === 'maker'
                ? t('nav.makerStudio')
                : t('nav.dashboard')}
            </button>
            <button
              type="button"
              onClick={() => {
                setFeedback(null);
                onSignOut();
              }}
              className="px-3 py-1.5 rounded-lg bg-white text-[#1e1b16] font-mono text-xs font-semibold hover:bg-[#eee7de] cursor-pointer"
            >
              {t('auth.signOut')}
            </button>
          </div>
        </div>
      )}

      {/* Language Switch Hint Strip */}
      <div className="flex items-center justify-between p-3 bg-[#faf3e9] rounded-lg shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined text-[18px] text-[#855230] shrink-0">
            translate
          </span>
          <span className="text-xs sm:text-sm text-[#1e1b16] truncate">
            {t('auth.langPrompt')}
          </span>
        </div>
        <button
          type="button"
          onClick={toggleLang}
          className="shrink-0 px-3 py-1.5 bg-[#e8e1d8] hover:bg-[#e0d9d0] text-black rounded font-mono text-xs font-semibold transition-colors cursor-pointer"
        >
          {t('auth.langSwitchBtn')}
        </button>
      </div>

      {/* Sign In / Create Account Mode Switcher */}
      <div className="grid grid-cols-2 gap-1 p-1 bg-[#faf3e9] rounded-xl border border-[#e8e1d8]">
        <button
          type="button"
          onClick={() => {
            setAuthMode('signin');
            setSelectedRole((r) => r || 'customer');
            setFeedback(null);
            setForgotOpen(false);
          }}
          className={`py-2.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
            authMode === 'signin'
              ? 'bg-black text-white shadow-xs'
              : 'text-[#444748] hover:text-black'
          }`}
        >
          {t('auth.modeSignIn')}
        </button>
        <button
          type="button"
          onClick={() => {
            setAuthMode('signup');
            setSelectedRole(null);
            setFeedback(null);
            setForgotOpen(false);
          }}
          className={`py-2.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
            authMode === 'signup'
              ? 'bg-black text-white shadow-xs'
              : 'text-[#444748] hover:text-black'
          }`}
        >
          {t('auth.modeSignUp')}
        </button>
      </div>

      {/* STEP 1 OF SIGN UP: Explicit Account Type Picker ("I'm a Customer" vs "I'm a Furniture Maker") */}
      {showRoleSelectionCards ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Customer Card */}
          <button
            type="button"
            onClick={() => setSelectedRole('customer')}
            className="text-left bg-white hover:bg-[#faf3e9] p-5 rounded-2xl border-2 border-[#e8e1d8] hover:border-black transition-all flex flex-col justify-between gap-4 cursor-pointer shadow-xs"
          >
            <div className="space-y-2.5">
              <div className="w-11 h-11 rounded-xl bg-[#ffdbc7] text-[#855230] flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">chair</span>
              </div>
              <h2 className="font-display text-xl font-bold text-black">
                {t('auth.customerCardTitle')}
              </h2>
              <p className="text-xs text-[#444748] leading-relaxed">
                {t('auth.customerCardDesc')}
              </p>
              <ul className="space-y-1.5 pt-1 text-xs text-[#1e1b16]">
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-[#2f4d40]">
                    check_circle
                  </span>
                  <span>{t('auth.customerCap1')}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-[#2f4d40]">
                    check_circle
                  </span>
                  <span>{t('auth.customerCap2')}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-[#2f4d40]">
                    check_circle
                  </span>
                  <span>{t('auth.customerCap3')}</span>
                </li>
              </ul>
            </div>
            <span className="w-full py-2.5 px-3 rounded-xl bg-black text-white font-mono text-xs font-semibold text-center">
              {t('auth.submitClientSignUp')} →
            </span>
          </button>

          {/* Furniture Maker Card */}
          <button
            type="button"
            onClick={() => setSelectedRole('maker')}
            className="text-left bg-white hover:bg-[#faf3e9] p-5 rounded-2xl border-2 border-[#e8e1d8] hover:border-[#855230] transition-all flex flex-col justify-between gap-4 cursor-pointer shadow-xs"
          >
            <div className="space-y-2.5">
              <div className="w-11 h-11 rounded-xl bg-[#c8ead8] text-[#012116] flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">
                  handyman
                </span>
              </div>
              <h2 className="font-display text-xl font-bold text-black">
                {t('auth.makerCardTitle')}
              </h2>
              <p className="text-xs text-[#444748] leading-relaxed">
                {t('auth.makerCardDesc')}
              </p>
              <ul className="space-y-1.5 pt-1 text-xs text-[#1e1b16]">
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-[#855230]">
                    check_circle
                  </span>
                  <span>{t('auth.makerCap1')}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-[#855230]">
                    check_circle
                  </span>
                  <span>{t('auth.makerCap2')}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-[#855230]">
                    check_circle
                  </span>
                  <span>{t('auth.makerCap3')}</span>
                </li>
              </ul>
            </div>
            <span className="w-full py-2.5 px-3 rounded-xl bg-[#855230] text-white font-mono text-xs font-semibold text-center">
              {t('auth.submitMakerSignUp')} →
            </span>
          </button>
        </div>
      ) : (
        /* SIGN IN OR ROLE-SELECTED REGISTRATION FORM */
        <div className="bg-white p-5 rounded-xl shadow-xs border border-[#e8e1d8]/70 space-y-4">
          {authMode === 'signin' ? (
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#faf3e9] rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('customer');
                  setFeedback(null);
                }}
                className={`py-2 px-3 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                  effectiveRole === 'customer'
                    ? 'bg-black text-white'
                    : 'text-[#444748] hover:text-black'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">person</span>
                <span>{t('auth.roleCustomer')}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('maker');
                  setFeedback(null);
                }}
                className={`py-2 px-3 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                  effectiveRole === 'maker'
                    ? 'bg-[#855230] text-white'
                    : 'text-[#444748] hover:text-black'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">handyman</span>
                <span>{t('auth.roleMaker')}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#faf3e9] border border-[#e8e1d8]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[19px] text-[#855230]">
                  {effectiveRole === 'maker' ? 'handyman' : 'chair'}
                </span>
                <span className="text-xs font-bold text-black">
                  {effectiveRole === 'maker'
                    ? t('auth.makerCardTitle')
                    : t('auth.customerCardTitle')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRole(null)}
                className="font-mono text-xs text-[#855230] font-semibold hover:underline cursor-pointer"
              >
                {t('auth.changeAccountType')}
              </button>
            </div>
          )}

          {/* Inline Validation / Status Message */}
          {feedback && (
            <div
              role="alert"
              className={`p-3 rounded-lg flex items-center gap-2 text-xs font-medium ${
                feedback.type === 'error'
                  ? 'bg-[#ffdad6] text-[#93000a]'
                  : 'bg-[#c8ead8] text-[#012116]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px] shrink-0">
                {feedback.type === 'error' ? 'error' : 'check_circle'}
              </span>
              <span>{t(feedback.key, feedback.params)}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleFormSubmit} noValidate>
            {authMode === 'signup' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="fullname-input"
                  className="block font-mono text-[11px] font-semibold text-[#444748] uppercase tracking-wider"
                >
                  {t('auth.fullNameLabel')}
                </label>
                <input
                  id="fullname-input"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t('auth.fullNamePlaceholder')}
                  className="w-full bg-[#faf3e9] focus:bg-white focus:ring-2 focus:ring-black rounded-lg px-3 py-2.5 text-sm text-[#1e1b16] placeholder:text-[#747878] focus:outline-none transition-all"
                />
              </div>
            )}

            {authMode === 'signup' && effectiveRole === 'maker' && (
              <>
                <div className="space-y-1.5">
                  <label
                    htmlFor="workshop-input"
                    className="block font-mono text-[11px] font-semibold text-[#444748] uppercase tracking-wider"
                  >
                    {t('auth.workshopNameLabel')}
                  </label>
                  <input
                    id="workshop-input"
                    type="text"
                    value={workshopName}
                    onChange={(e) => setWorkshopName(e.target.value)}
                    placeholder={t('auth.workshopNamePlaceholder')}
                    className="w-full bg-[#faf3e9] focus:bg-white focus:ring-2 focus:ring-black rounded-lg px-3 py-2.5 text-sm text-[#1e1b16] placeholder:text-[#747878] focus:outline-none transition-all"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[11px] font-semibold text-[#444748] uppercase tracking-wider">
                      {t('auth.cityLabel')}
                    </label>
                    <input
                      type="text"
                      value={cityLocation}
                      onChange={(e) => setCityLocation(e.target.value)}
                      placeholder={t('auth.cityPlaceholder')}
                      className="w-full bg-[#faf3e9] focus:bg-white focus:ring-2 focus:ring-black rounded-lg px-3 py-2.5 text-sm text-[#1e1b16]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[11px] font-semibold text-[#444748] uppercase tracking-wider">
                      {t('auth.specialtyLabel')}
                    </label>
                    <input
                      type="text"
                      value={specialtiesInput}
                      onChange={(e) => setSpecialtiesInput(e.target.value)}
                      placeholder={t('auth.specialtyPlaceholder')}
                      className="w-full bg-[#faf3e9] focus:bg-white focus:ring-2 focus:ring-black rounded-lg px-3 py-2.5 text-sm text-[#1e1b16]"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="identifier-input"
                className="block font-mono text-[11px] font-semibold text-[#444748] uppercase tracking-wider"
              >
                {t('auth.identifierLabel')}
              </label>
              <div className="flex items-center bg-[#faf3e9] rounded-lg focus-within:bg-white focus-within:ring-2 focus-within:ring-black transition-all overflow-hidden">
                <div className="flex items-center gap-1 pl-3 pr-2.5 py-2.5 bg-[#f4ede3] font-mono text-xs shrink-0">
                  <span className="font-bold text-[#855230]">BD</span>
                  <span className="text-[#1e1b16] font-semibold">+880</span>
                </div>
                <input
                  id="identifier-input"
                  type="text"
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={t('auth.identifierPlaceholder')}
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-[#1e1b16] placeholder:text-[#747878] focus:outline-none"
                />
              </div>
            </div>

            {forgotOpen ? (
              <div className="p-3.5 rounded-lg bg-[#faf3e9] border border-[#e8e1d8] space-y-3">
                <div>
                  <p className="text-xs font-bold text-black">
                    {t('auth.forgotTitle')}
                  </p>
                  <p className="text-xs text-[#444748] mt-0.5">
                    {t('auth.forgotDesc')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleForgotSubmit}
                    className="px-3.5 py-2 rounded-lg bg-black text-white font-mono text-xs font-semibold cursor-pointer"
                  >
                    {t('auth.forgotSendBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setForgotOpen(false)}
                    className="px-3 py-2 rounded-lg bg-[#eee7de] text-[#1e1b16] font-mono text-xs font-semibold cursor-pointer"
                  >
                    {t('auth.forgotCancel')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password-input"
                    className="font-mono text-[11px] font-semibold text-[#444748] uppercase tracking-wider"
                  >
                    {t('auth.passwordLabel')}
                  </label>
                  {authMode === 'signin' && (
                    <button
                      type="button"
                      onClick={() => {
                        setForgotOpen(true);
                        setFeedback(null);
                      }}
                      className="font-mono text-xs text-[#855230] hover:underline cursor-pointer"
                    >
                      {t('auth.forgotPassword')}
                    </button>
                  )}
                </div>
                <div className="relative flex items-center bg-[#faf3e9] rounded-lg focus-within:bg-white focus-within:ring-2 focus-within:ring-black transition-all">
                  <input
                    id="password-input"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={
                      authMode === 'signup' ? 'new-password' : 'current-password'
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-transparent px-3 py-2.5 pr-10 text-sm text-[#1e1b16] placeholder:text-[#747878] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={t('auth.togglePasswordAria')}
                    className="absolute right-2.5 p-1 text-[#444748] hover:text-black cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[19px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>
            )}

            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberDevice}
                onChange={(e) => setRememberDevice(e.target.checked)}
                className="w-4 h-4 rounded accent-black cursor-pointer"
              />
              <span className="text-xs text-[#1e1b16]">
                {t('auth.rememberDevice')}
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[46px] py-3 px-4 bg-black hover:bg-[#1c1b1b] text-white rounded-lg font-display text-sm font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
            >
              <span>
                {authMode === 'signup'
                  ? effectiveRole === 'customer'
                    ? t('auth.submitClientSignUp')
                    : t('auth.submitMakerSignUp')
                  : effectiveRole === 'customer'
                    ? t('auth.submitClientSignIn')
                    : t('auth.submitMakerSignIn')}
              </span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </form>
        </div>
      )}

      {/* Instant Judge / Demo Quick Access (One-Click Demo Logins) */}
      <div className="bg-[#faf3e9] p-4 rounded-xl border border-[#e8e1d8] space-y-2.5">
        <div className="space-y-0.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#855230]">
            {t('auth.demoQuickTitle')}
          </p>
          <p className="text-[11px] text-[#444748]">
            {t('auth.demoSectionSub')}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleQuickDemoCustomer}
            className="py-2 px-3 rounded-lg bg-white hover:bg-[#eee7de] border border-[#e8e1d8] font-mono text-xs font-semibold text-black cursor-pointer"
          >
            {t('auth.demoCustomerBtn')}
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemoMaker('dhaka-woodcraft')}
            className="py-2 px-3 rounded-lg bg-white hover:bg-[#eee7de] border border-[#e8e1d8] font-mono text-xs font-semibold text-[#855230] cursor-pointer"
          >
            {t('auth.demoMakerBtn')}
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemoMaker('banani-living')}
            className="py-2 px-3 rounded-lg bg-white hover:bg-[#eee7de] border border-[#e8e1d8] font-mono text-xs font-semibold text-[#2f4d40] cursor-pointer"
          >
            {t('auth.demoMaker2Btn')}
          </button>
        </div>
      </div>

      {/* Active Blueprint Fast Recovery */}
      <div className="p-3.5 bg-[#febb90]/30 rounded-xl flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined text-[18px] text-[#855230] shrink-0">
            draw
          </span>
          <p className="text-xs text-[#794827] truncate">
            {t('auth.sharedCodePrefix')}{' '}
            <span className="font-mono font-bold text-black">#FMK-82A1</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => onQuickLoadBlueprint('FMK-82A1')}
          className="shrink-0 font-mono text-xs font-bold text-[#855230] hover:underline cursor-pointer"
        >
          {t('auth.quickLoad')}
        </button>
      </div>
    </div>
  );
};
