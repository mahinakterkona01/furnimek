import React, { useEffect } from 'react';
import { useI18n } from '../i18n/LanguageContext';

interface SignInToContinueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignIn: () => void;
  onCreateAccount: () => void;
}

export const SignInToContinueModal: React.FC<SignInToContinueModalProps> = ({
  isOpen,
  onClose,
  onSignIn,
  onCreateAccount,
}) => {
  const { t } = useI18n();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t('auth.signInToContinueTitle')}
    >
      <div
        className="w-full max-w-md bg-[#fff8f1] rounded-2xl p-6 border border-[#e8e1d8] shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#ffdbc7] text-[#855230] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[26px]">lock_person</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="w-8 h-8 rounded-full bg-[#eee7de] flex items-center justify-center text-[#444748] hover:text-black cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold text-black">
            {t('auth.signInToContinueTitle')}
          </h2>
          <p className="text-sm text-[#444748] leading-relaxed">
            {t('auth.signInToContinueDesc')}
          </p>
        </div>

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={onSignIn}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
          >
            {t('cart.signInBtn')}
          </button>
          <button
            type="button"
            onClick={onCreateAccount}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#855230] hover:bg-[#693b1b] text-white font-mono text-xs font-semibold cursor-pointer"
          >
            {t('cart.createAccountBtn')}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[40px] px-4 py-2 rounded-xl bg-[#eee7de] hover:bg-[#e8e1d8] text-[#1e1b16] font-mono text-xs font-semibold cursor-pointer"
          >
            {t('auth.continueBrowsingBtn')}
          </button>
        </div>
      </div>
    </div>
  );
};
