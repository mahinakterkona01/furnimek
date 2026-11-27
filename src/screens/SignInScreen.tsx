import React, { useState } from 'react';
import { PROFILE_AVATAR_URL } from '../data/furnimekData';
import { AppTab, Language, UserRole, UserSession } from '../types';

interface SignInScreenProps {
  lang: Language;
  onToggleLang: () => void;
  session: UserSession;
  onSignIn: (nextSession: UserSession) => void;
  onSignOut: () => void;
  onQuickLoadBlueprint: (code: string) => void;
  onNavigate: (tab: AppTab) => void;
}

export const SignInScreen: React.FC<SignInScreenProps> = ({
  lang,
  onToggleLang,
  session,
  onSignIn,
  onSignOut,
  onQuickLoadBlueprint,
  onNavigate,
}) => {
  const [roleTab, setRoleTab] = useState<UserRole>(session.role);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [authFeedback, setAuthFeedback] = useState<string | null>(null);

  const completeLogin = (methodLabel: string) => {
    const cleanId = identifier.trim() || '+880 1712 345678';
    const displayName =
      roleTab === 'maker'
        ? 'Master Kabir Atelier'
        : cleanId.includes('@')
          ? cleanId.split('@')[0]
          : 'Tanvir Ahmed';

    onSignIn({
      signedIn: true,
      name: displayName,
      phoneOrEmail: cleanId,
      role: roleTab,
      avatarUrl: PROFILE_AVATAR_URL,
    });
    setAuthFeedback(`Signed in via ${methodLabel}`);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    completeLogin(roleTab === 'maker' ? 'Workshop Guild Portal' : 'FurniMek ID');
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6 pb-14 space-y-5">
      {/* Eyebrow & Trust Tag */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-[#855230] font-semibold uppercase tracking-wider">
          <span className="material-symbols-outlined text-[15px]">
            verified_user
          </span>
          <span>Escrow Protected · 256-Bit SSL</span>
        </div>
        <span className="font-mono text-xs text-[#444748]">Dhaka Live</span>
      </div>

      {/* Welcome Banner */}
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl text-black tracking-tight font-bold">
          {session.signedIn
            ? `Welcome back, ${session.name}`
            : 'Welcome back to FurniMek'}
        </h1>
        <p className="text-sm text-[#444748]">
          Access your 3D custom designs, active workshop progress, and certified
          artisan quotes.
        </p>
      </div>

      {/* Active Session Banner if signed in */}
      {session.signedIn && (
        <div className="p-4 rounded-xl bg-[#c8ead8]/55 border border-[#adcebd] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#012116] truncate">
              Active Session ·{' '}
              {session.role === 'maker' ? 'Artisan / Maker' : 'Customer'}
            </p>
            <p className="font-mono text-xs text-[#2f4d40] truncate">
              {session.phoneOrEmail}
              {authFeedback ? ` · ${authFeedback}` : ''}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('orders')}
              className="px-3 py-1.5 rounded-lg bg-[#012116] text-white font-mono text-xs font-semibold cursor-pointer"
            >
              View Orders
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="px-3 py-1.5 rounded-lg bg-white text-[#1e1b16] font-mono text-xs font-semibold hover:bg-[#eee7de] cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Dual Language Hint Strip */}
      <div className="flex items-center justify-between p-3 bg-[#faf3e9] rounded-lg shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined text-[18px] text-[#855230] shrink-0">
            translate
          </span>
          <span className="text-xs sm:text-sm text-[#1e1b16] truncate">
            {lang === 'en'
              ? 'বাংলা ভাষায় লগইন করতে চান?'
              : 'Prefer the English interface?'}
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleLang}
          className="shrink-0 px-3 py-1.5 bg-[#e8e1d8] hover:bg-[#e0d9d0] text-black rounded font-mono text-xs font-semibold transition-colors cursor-pointer"
        >
          {lang === 'en' ? 'বাংলা সংস্করণ' : 'English Version'}
        </button>
      </div>

      {/* Dual-Role Persona Switcher */}
      <div className="bg-[#faf3e9] p-1.5 rounded-xl space-y-2">
        <div
          className="grid grid-cols-2 gap-1 p-0.5 bg-[#f4ede3] rounded-lg"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={roleTab === 'client'}
            onClick={() => setRoleTab('client')}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              roleTab === 'client'
                ? 'bg-black text-white shadow-xs'
                : 'text-[#444748] hover:text-black'
            }`}
          >
            <span className="material-symbols-outlined text-[17px]">person</span>
            <span>Customer</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={roleTab === 'maker'}
            onClick={() => setRoleTab('maker')}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              roleTab === 'maker'
                ? 'bg-black text-white shadow-xs'
                : 'text-[#444748] hover:text-black'
            }`}
          >
            <span className="material-symbols-outlined text-[17px]">
              handyman
            </span>
            <span>Artisan / Maker</span>
          </button>
        </div>

        {/* Contextual Role Perks */}
        <div className="p-3 bg-white rounded-lg flex items-start gap-2.5">
          <span className="material-symbols-outlined text-[20px] text-[#855230] mt-0.5 shrink-0">
            {roleTab === 'client' ? 'view_in_ar' : 'precision_manufacturing'}
          </span>
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs font-semibold text-black">
              {roleTab === 'client'
                ? 'Customer Workspace'
                : 'Verified Workshop Guild Portal'}
            </p>
            <p className="text-xs text-[#444748]">
              {roleTab === 'client'
                ? 'Manage your 3D parametric furniture drafts, escrow deposit milestones, and live workshop carpentry photo feeds.'
                : 'Access workshop Kanban dispatch, CAD specs, incoming client custom quote requests, and bKash/Bank escrow balances.'}
            </p>
          </div>
        </div>
      </div>

      {/* Primary Sign In Form */}
      <div className="bg-white p-5 rounded-xl shadow-xs border border-[#e8e1d8]/70 space-y-4">
        <form className="space-y-4" onSubmit={handleFormSubmit}>
          <div className="space-y-1.5">
            <label
              htmlFor="identifier-input"
              className="block font-mono text-[11px] font-semibold text-[#444748] uppercase tracking-wider"
            >
              Phone Number or Email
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
                placeholder="1712 345678 or name@studio.com"
                className="w-full bg-transparent px-3 py-2.5 text-sm text-[#1e1b16] placeholder:text-[#747878] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password-input"
                className="font-mono text-[11px] font-semibold text-[#444748] uppercase tracking-wider"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() =>
                  setAuthFeedback('OTP reset sent to your registered BD mobile.')
                }
                className="font-mono text-xs text-[#855230] hover:underline cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative flex items-center bg-[#faf3e9] rounded-lg focus-within:bg-white focus-within:ring-2 focus-within:ring-black transition-all">
              <input
                id="password-input"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-transparent px-3 py-2.5 pr-10 text-sm text-[#1e1b16] placeholder:text-[#747878] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label="Toggle password visibility"
                className="absolute right-2.5 p-1 text-[#444748] hover:text-black cursor-pointer"
              >
                <span className="material-symbols-outlined text-[19px]">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberDevice}
              onChange={(e) => setRememberDevice(e.target.checked)}
              className="w-4 h-4 rounded accent-black cursor-pointer"
            />
            <span className="text-xs text-[#1e1b16]">
              Remember this device for 30 days
            </span>
          </label>

          <button
            type="submit"
            className="w-full min-h-[46px] py-3 px-4 bg-black hover:bg-[#1c1b1b] text-white rounded-lg font-display text-sm font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-all cursor-pointer"
          >
            <span>
              {roleTab === 'client'
                ? 'Sign In as Customer'
                : 'Sign In to Workshop Portal'}
            </span>
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </button>
        </form>

        {/* Alternate Logins */}
        <div className="space-y-3 pt-1">
          <div className="relative flex items-center justify-center">
            <div className="w-full h-px bg-[#eee7de]" />
            <span className="relative px-3 bg-white font-mono text-[11px] text-[#444748] uppercase tracking-wider">
              Or continue with
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => completeLogin('Google Workspace')}
              className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#faf3e9] hover:bg-[#f4ede3] rounded-lg transition-colors text-sm font-medium text-[#1e1b16] cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
                  fill="#4285F4"
                />
                <path
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                  fill="#34A853"
                />
                <path
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  fill="#EA4335"
                />
              </svg>
              <span>Google</span>
            </button>

            <button
              type="button"
              onClick={() => completeLogin('Apple ID')}
              className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#faf3e9] hover:bg-[#f4ede3] rounded-lg transition-colors text-sm font-medium text-[#1e1b16] cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 170 170">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.05-7.6-7.85-11.73-14.39-6.08-9.59-10.74-20.19-13.98-31.8-3.24-11.61-4.86-22.61-4.86-33 0-14.78 3.73-26.79 11.2-36.03 7.47-9.24 16.74-13.96 27.81-14.17 4.58 0 9.77 1.25 15.57 3.75 5.8 2.5 9.74 3.75 11.81 3.75 1.9 0 5.88-1.25 11.94-3.75 6.06-2.5 11.13-3.64 15.2-3.43 12.35.63 22.07 4.97 29.17 13.01-10.89 6.64-16.22 15.75-16 27.32.22 9.07 3.63 16.73 10.22 22.98 6.59 6.25 14.48 9.78 23.66 10.59-2.22 6.74-4.88 13.38-7.98 19.92zM119.22 33.15c0-7.39 2.65-14.36 7.95-20.91 5.3-6.55 11.89-10.77 19.78-12.66.21 1.27.32 2.43.32 3.49 0 7.29-2.79 14.28-8.38 20.97-5.59 6.69-12.16 10.66-19.72 11.91-.42-1.06-.63-2.12-.63-3.18z" />
              </svg>
              <span>Apple ID</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => completeLogin('bKash SMS OTP')}
            className="w-full py-2.5 px-3 bg-[#faf3e9] hover:bg-[#f4ede3] text-[#1e1b16] rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#855230]">
              sms
            </span>
            <span>Instant OTP Login (bKash / SMS linked)</span>
          </button>
        </div>
      </div>

      {/* Trust & Escrow Assurance Banner */}
      <div className="p-3.5 bg-[#faf3e9] rounded-xl flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-[#855230]/10 flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[20px] text-[#855230]">
            shield_lock
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-black">
            Dhaka Artisan Guild Guarantee
          </p>
          <p className="text-[11px] text-[#444748]">
            Every deposit is held in monitored escrow until woodwork joinery
            passes QA inspection.
          </p>
        </div>
      </div>

      {/* Registration Pathways */}
      <div className="bg-white p-4 rounded-xl space-y-2.5 shadow-xs border border-[#e8e1d8]/70">
        <p className="font-mono text-[11px] text-[#444748] uppercase tracking-wider font-semibold">
          New to FurniMek?
        </p>
        <button
          type="button"
          onClick={() => {
            setRoleTab('client');
            onNavigate('3d-studio');
          }}
          className="flex items-center justify-between w-full p-2.5 bg-[#faf3e9] hover:bg-[#f4ede3] rounded-lg text-black transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2 text-xs font-semibold">
            <span className="material-symbols-outlined text-[18px] text-[#855230]">
              chair
            </span>
            <span>Create Customer Account</span>
          </span>
          <span className="font-mono text-xs text-[#855230] font-semibold">
            Free 3D Studio →
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setRoleTab('maker');
            completeLogin('Guild Maker Onboarding');
          }}
          className="flex items-center justify-between w-full p-2.5 bg-[#f4ede3] hover:bg-[#eee7de] rounded-lg text-black transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2 text-xs font-semibold">
            <span className="material-symbols-outlined text-[18px] text-[#855230]">
              carpenter
            </span>
            <span>Are you a master woodworker?</span>
          </span>
          <span className="font-mono text-xs text-[#855230] font-semibold">
            Apply as Guild Maker →
          </span>
        </button>
      </div>

      {/* Active Blueprint Fast Recovery */}
      <div className="p-3.5 bg-[#febb90]/30 rounded-xl flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined text-[18px] text-[#855230] shrink-0">
            draw
          </span>
          <p className="text-xs text-[#794827] truncate">
            Have a shared code?{' '}
            <span className="font-mono font-bold text-black">#FMK-82A1</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => onQuickLoadBlueprint('FMK-82A1')}
          className="shrink-0 font-mono text-xs font-bold text-[#855230] hover:underline cursor-pointer"
        >
          Quick Load →
        </button>
      </div>
    </div>
  );
};
