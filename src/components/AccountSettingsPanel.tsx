import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import { TranslationKey } from '../i18n/translations';
import { UserSession } from '../types';
import { compressImageFile, getUserInitials } from '../utils/authStore';
import { SafeImage } from './SafeImage';

interface AccountSettingsPanelProps {
  session: UserSession;
  onUpdateProfile: (updates: {
    name?: string;
    phoneOrEmail?: string;
    city?: string;
    avatarUrl?: string;
  }) => { ok: boolean; errorKey?: TranslationKey };
  onChangePassword: (
    currentPassword: string,
    newPassword: string,
    confirmPassword: string
  ) => Promise<{ ok: boolean; errorKey?: TranslationKey }>;
  onDeleteAccount: (
    currentPassword: string,
    confirmPassword: string
  ) => Promise<{ ok: boolean; errorKey?: TranslationKey }>;
  onSignOut: () => void;
}

export const AccountSettingsPanel: React.FC<AccountSettingsPanelProps> = ({
  session,
  onUpdateProfile,
  onChangePassword,
  onDeleteAccount,
  onSignOut,
}) => {
  const { t } = useI18n();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Profile fields
  const [name, setName] = useState(session.name);
  const [contact, setContact] = useState(session.phoneOrEmail);
  const [city, setCity] = useState(session.city || session.workshopLocation || 'Dhaka');
  const [profileMsg, setProfileMsg] = useState<{
    type: 'error' | 'success';
    key: TranslationKey;
  } | null>(null);

  // Live preview before saving photo
  const [pendingAvatarUrl, setPendingAvatarUrl] = useState<string | null>(null);

  // Password change fields
  const [currPass, setCurrPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmNewPass, setConfirmNewPass] = useState('');
  const [passMsg, setPassMsg] = useState<{
    type: 'error' | 'success';
    key: TranslationKey;
  } | null>(null);
  const [passBusy, setPassBusy] = useState(false);

  // Safe Delete Modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [delPass1, setDelPass1] = useState('');
  const [delPass2, setDelPass2] = useState('');
  const [delError, setDelError] = useState<TranslationKey | null>(null);
  const [delBusy, setDelBusy] = useState(false);

  useEffect(() => {
    setName(session.name);
    setContact(session.phoneOrEmail);
    setCity(session.city || session.workshopLocation || 'Dhaka');
  }, [session.name, session.phoneOrEmail, session.city, session.workshopLocation]);

  const activePhotoUrl = pendingAvatarUrl ?? session.avatarUrl;
  const hasSavedPhoto = Boolean(session.avatarUrl && session.avatarUrl.trim());
  const isDemo = Boolean(session.isDemoAccount);

  const handlePhotoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 384, 0.84);
      setPendingAvatarUrl(compressed);
      setProfileMsg(null);
    } catch {
      // ignore invalid file
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSavePhoto = () => {
    if (!pendingAvatarUrl) return;
    const res = onUpdateProfile({ avatarUrl: pendingAvatarUrl });
    if (res.ok) {
      setPendingAvatarUrl(null);
      setProfileMsg({ type: 'success', key: 'toast.profileUpdated' });
    } else if (res.errorKey) {
      setProfileMsg({ type: 'error', key: res.errorKey });
    }
  };

  const handleDeletePhoto = () => {
    setPendingAvatarUrl(null);
    const res = onUpdateProfile({ avatarUrl: '' });
    if (res.ok) {
      setProfileMsg({ type: 'success', key: 'toast.profileUpdated' });
    }
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg(null);
    if (!name.trim()) {
      setProfileMsg({ type: 'error', key: 'auth.errMissingName' });
      return;
    }
    const res = onUpdateProfile({
      name: name.trim(),
      phoneOrEmail: contact.trim(),
      city: city.trim() || 'Dhaka',
    });
    if (res.ok) {
      setProfileMsg({ type: 'success', key: 'toast.profileUpdated' });
    } else if (res.errorKey) {
      setProfileMsg({ type: 'error', key: res.errorKey });
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassMsg(null);
    setPassBusy(true);
    const res = await onChangePassword(currPass, newPass, confirmNewPass);
    setPassBusy(false);
    if (res.ok) {
      setCurrPass('');
      setNewPass('');
      setConfirmNewPass('');
      setPassMsg({ type: 'success', key: 'toast.passwordUpdated' });
    } else if (res.errorKey) {
      setPassMsg({ type: 'error', key: res.errorKey });
    }
  };

  const handleConfirmDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    setDelError(null);
    if (isDemo) {
      setDelError('settings.errDemoDeleteUnsupported');
      return;
    }
    setDelBusy(true);
    const res = await onDeleteAccount(delPass1, delPass2);
    setDelBusy(false);
    if (!res.ok) {
      setDelError(res.errorKey || 'settings.errIncorrectCurrentPassword');
      return;
    }
    setDeleteModalOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Identity & Profile Picture Card */}
      <div className="bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-black">
            {t('settings.title')}
          </h2>
          <span
            className={`px-2.5 py-0.5 rounded font-mono text-[10px] font-bold uppercase ${
              session.role === 'maker'
                ? 'bg-[#ffdbc7] text-[#693b1b]'
                : 'bg-[#c8ead8] text-[#012116]'
            }`}
          >
            {session.role === 'maker'
              ? t('settings.accountTypeBadgeMaker')
              : t('settings.accountTypeBadgeCustomer')}
          </span>
        </div>

        {/* Avatar + Live Preview */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-3.5 rounded-xl bg-[#faf3e9] border border-[#e8e1d8]">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-[#855230] text-white flex items-center justify-center shrink-0 border-2 border-white shadow-xs">
            {activePhotoUrl ? (
              <SafeImage
                src={activePhotoUrl}
                alt={session.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-display text-xl font-bold tracking-wider">
                {getUserInitials(session.name)}
              </span>
            )}
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            <div>
              <p className="text-xs font-mono font-bold text-[#855230] uppercase">
                {t('settings.profilePicTitle')}
              </p>
              <p className="font-display text-base font-bold text-black truncate">
                {session.name}
              </p>
              <p className="font-mono text-xs text-[#444748] truncate">
                {session.phoneOrEmail} · {session.city || session.workshopLocation || 'Dhaka'}
              </p>
            </div>

            {pendingAvatarUrl ? (
              <div className="space-y-2 pt-1">
                <p className="text-xs font-medium text-[#855230]">
                  {t('settings.photoPreviewHint')}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSavePhoto}
                    className="px-3.5 py-1.5 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
                  >
                    {t('settings.savePhotoBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingAvatarUrl(null)}
                    className="px-3 py-1.5 rounded-lg bg-[#eee7de] text-[#1e1b16] font-mono text-xs font-semibold cursor-pointer"
                  >
                    {t('settings.cancelPhotoBtn')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <label className="px-3 py-1.5 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px]">
                    photo_camera
                  </span>
                  <span>
                    {hasSavedPhoto
                      ? t('settings.changePhotoBtn')
                      : t('settings.addPhotoBtn')}
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handlePhotoFileChange}
                  />
                </label>

                {hasSavedPhoto && (
                  <button
                    type="button"
                    onClick={handleDeletePhoto}
                    className="px-3 py-1.5 rounded-lg bg-[#ffdad6] hover:bg-[#ffc6bf] text-[#93000a] font-mono text-xs font-semibold cursor-pointer"
                  >
                    {t('settings.deletePhotoBtn')}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Edit Profile Info Form */}
        <form onSubmit={handleProfileSave} className="space-y-3">
          <p className="font-mono text-xs font-bold text-[#444748] uppercase">
            {t('settings.editProfileTitle')}
          </p>

          {profileMsg && (
            <div
              role="alert"
              className={`p-2.5 rounded-lg text-xs font-medium flex items-center gap-2 ${
                profileMsg.type === 'error'
                  ? 'bg-[#ffdad6] text-[#93000a]'
                  : 'bg-[#c8ead8] text-[#012116]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {profileMsg.type === 'error' ? 'error' : 'check_circle'}
              </span>
              <span>{t(profileMsg.key)}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                {t('settings.memberName')}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2 text-xs text-black focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                {t('settings.memberEmailPhone')}
              </label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2 text-xs text-black focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                {t('settings.memberCity')}
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2 text-xs text-black focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
            >
              {t('settings.saveProfileBtn')}
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="px-4 py-2 rounded-xl bg-[#eee7de] hover:bg-[#e8e1d8] text-black font-mono text-xs font-semibold cursor-pointer"
            >
              {t('auth.signOut')}
            </button>
          </div>
        </form>
      </div>

      {/* Change Password Card */}
      <div className="bg-white rounded-2xl p-5 border border-[#e8e1d8] space-y-3">
        <h3 className="font-display text-base font-bold text-black">
          {t('settings.changePasswordTitle')}
        </h3>

        {isDemo ? (
          <p className="p-3 rounded-xl bg-[#faf3e9] border border-[#e8e1d8] text-xs text-[#444748]">
            {t('settings.demoSecurityNote')}
          </p>
        ) : (
          <form onSubmit={handlePasswordSubmit} className="space-y-3">
            {passMsg && (
              <div
                role="alert"
                className={`p-2.5 rounded-lg text-xs font-medium flex items-center gap-2 ${
                  passMsg.type === 'error'
                    ? 'bg-[#ffdad6] text-[#93000a]'
                    : 'bg-[#c8ead8] text-[#012116]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {passMsg.type === 'error' ? 'error' : 'check_circle'}
                </span>
                <span>{t(passMsg.key)}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                  {t('settings.currentPasswordLabel')}
                </label>
                <input
                  type="password"
                  value={currPass}
                  onChange={(e) => setCurrPass(e.target.value)}
                  className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2 text-xs text-black focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                  {t('settings.newPasswordLabel')}
                </label>
                <input
                  type="password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2 text-xs text-black focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                  {t('settings.confirmNewPasswordLabel')}
                </label>
                <input
                  type="password"
                  value={confirmNewPass}
                  onChange={(e) => setConfirmNewPass(e.target.value)}
                  className="w-full rounded-lg bg-[#faf3e9] border border-[#e8e1d8] px-3 py-2 text-xs text-black focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={passBusy}
              className="px-4 py-2 rounded-xl bg-[#855230] hover:bg-[#693b1b] text-white font-mono text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              {t('settings.updatePasswordBtn')}
            </button>
          </form>
        )}
      </div>

      {/* Danger Zone: Safe Delete Account */}
      <div className="bg-[#fff8f1] rounded-2xl p-5 border border-[#ffdad6] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-display text-base font-bold text-[#93000a]">
              {t('settings.dangerZoneTitle')}
            </h3>
            <p className="text-xs text-[#444748] leading-relaxed">
              {t('settings.dangerZoneDesc')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setDelPass1('');
              setDelPass2('');
              setDelError(null);
              setDeleteModalOpen(true);
            }}
            className="px-4 py-2.5 rounded-xl bg-[#93000a] hover:bg-[#720006] text-white font-mono text-xs font-semibold shrink-0 cursor-pointer"
          >
            {t('settings.openDeleteModalBtn')}
          </button>
        </div>
      </div>

      {/* Safe Delete Account Confirmation Modal */}
      {deleteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          onClick={() => setDeleteModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleConfirmDelete}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#fff8f1] rounded-2xl p-5 sm:p-6 shadow-2xl border border-[#e8e1d8] space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#ffdad6] text-[#93000a] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    warning
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-black">
                  {t('deleteAcc.modalTitle')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#eee7de] flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <p className="text-xs text-[#444748] leading-relaxed">
              {t('deleteAcc.warningText')}
            </p>

            {delError && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-[#ffdad6] text-[#93000a] text-xs font-medium flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[17px] shrink-0">
                  error
                </span>
                <span>{t(delError)}</span>
              </div>
            )}

            {!isDemo && (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                    {t('deleteAcc.currentPasswordLabel')}
                  </label>
                  <input
                    type="password"
                    required
                    value={delPass1}
                    onChange={(e) => setDelPass1(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#93000a]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-semibold text-[#444748]">
                    {t('deleteAcc.confirmPasswordLabel')}
                  </label>
                  <input
                    type="password"
                    required
                    value={delPass2}
                    onChange={(e) => setDelPass2(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg bg-white border border-[#e8e1d8] px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#93000a]"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#eee7de] text-black font-mono text-xs font-semibold cursor-pointer"
              >
                {t('deleteAcc.cancelBtn')}
              </button>
              <button
                type="submit"
                disabled={delBusy}
                className="px-4 py-2 rounded-xl bg-[#93000a] hover:bg-[#720006] text-white font-mono text-xs font-semibold cursor-pointer disabled:opacity-60"
              >
                {t('deleteAcc.confirmBtn')}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
