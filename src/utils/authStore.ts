import { TranslationKey } from '../i18n/translations';
import { RegisteredUserRecord, UserSession } from '../types';

export const ACCOUNTS_STORAGE_KEY = 'furnimek_accounts_v1';

const RESERVED_DEMO_IDENTIFIERS = new Set([
  'tanvir@furnimek.bd',
  '8801712345678',
  '8801711908070',
  'dhaka-woodcraft@furnimek.bd',
  'banani-living@furnimek.bd',
]);

export function normalizeIdentifier(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.includes('@')) {
    return trimmed.toLowerCase();
  }
  const digits = trimmed.replace(/[\s\-+()]/g, '');
  if (digits.startsWith('880')) return digits;
  if (digits.startsWith('0')) return `880${digits.slice(1)}`;
  if (/^1[3-9]\d{8}$/.test(digits)) return `880${digits}`;
  return digits.toLowerCase();
}

export function isValidBdPhoneOrEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.includes('@')) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  }
  const digits = trimmed.replace(/[\s\-+()]/g, '');
  return /^(?:880)?0?1[3-9]\d{8}$/.test(digits);
}

function generateSaltHex(bytes = 16): string {
  const arr = new Uint8Array(bytes);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashPasswordWithSalt(password: string, salt: string): Promise<string> {
  const payload = `${salt}:${password}:furnimek_auth_v1`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(payload);
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Deterministic fallback hash only if WebCrypto subtle is unavailable
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < payload.length; i++) {
    const ch = payload.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193);
    h2 = Math.imul(h2 ^ ch, 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

export async function verifyPasswordHash(
  password: string,
  salt: string,
  expectedHash: string
): Promise<boolean> {
  const computed = await hashPasswordWithSalt(password, salt);
  return computed === expectedHash;
}

export function loadRegisteredAccounts(): RegisteredUserRecord[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRegisteredAccounts(records: RegisteredUserRecord[]): void {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // ignore storage limits
  }
}

export function toUserSession(record: RegisteredUserRecord): UserSession {
  return {
    signedIn: true,
    userId: record.userId,
    name: record.role === 'maker' ? record.workshopName || record.name : record.name,
    isGuest: false,
    phoneOrEmail: record.phoneOrEmail,
    role: record.role,
    avatarUrl: record.avatarUrl || '',
    makerId: record.makerId,
    city: record.city,
    workshopLocation: record.role === 'maker' ? record.city : undefined,
    isDemoAccount: false,
  };
}

export async function registerAccount(params: {
  role: 'customer' | 'maker';
  name: string;
  workshopName?: string;
  phoneOrEmail: string;
  city: string;
  password: string;
  avatarUrl?: string;
}): Promise<
  | { ok: true; record: RegisteredUserRecord }
  | { ok: false; errorKey: TranslationKey }
> {
  const norm = normalizeIdentifier(params.phoneOrEmail);
  if (!norm || !isValidBdPhoneOrEmail(params.phoneOrEmail)) {
    return { ok: false, errorKey: 'auth.errInvalidIdentifier' };
  }
  if (!params.password || params.password.length < 6) {
    return { ok: false, errorKey: 'auth.errShortPassword' };
  }

  const existing = loadRegisteredAccounts();
  if (
    RESERVED_DEMO_IDENTIFIERS.has(norm) ||
    existing.some((u) => normalizeIdentifier(u.phoneOrEmail) === norm)
  ) {
    return { ok: false, errorKey: 'auth.errDuplicateAccount' };
  }

  const salt = generateSaltHex(16);
  const hash = await hashPasswordWithSalt(params.password, salt);
  const stamp = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 7);
  const userId = `fm_u_${stamp}_${rand}`;
  const makerId = params.role === 'maker' ? `maker_${stamp}_${rand}` : undefined;

  const record: RegisteredUserRecord = {
    userId,
    role: params.role,
    name: params.name.trim(),
    workshopName: params.role === 'maker' ? (params.workshopName || params.name).trim() : undefined,
    phoneOrEmail: params.phoneOrEmail.trim(),
    city: params.city.trim() || 'Dhaka',
    avatarUrl: params.avatarUrl || '',
    makerId,
    passwordSalt: salt,
    passwordHash: hash,
    createdAt: new Date().toISOString(),
  };

  saveRegisteredAccounts([record, ...existing]);
  return { ok: true, record };
}

export async function authenticateAccount(params: {
  identifier: string;
  password: string;
  expectedRole: 'customer' | 'maker';
}): Promise<
  | { ok: true; record: RegisteredUserRecord }
  | { ok: false; errorKey: TranslationKey }
> {
  const norm = normalizeIdentifier(params.identifier);
  if (!norm) {
    return { ok: false, errorKey: 'auth.errMissingIdentifier' };
  }
  const accounts = loadRegisteredAccounts();
  const matched = accounts.find((u) => normalizeIdentifier(u.phoneOrEmail) === norm);
  if (!matched) {
    return { ok: false, errorKey: 'auth.errAccountNotFound' };
  }
  if (matched.role !== params.expectedRole) {
    return { ok: false, errorKey: 'auth.errRoleMismatch' };
  }
  const validPass = await verifyPasswordHash(
    params.password,
    matched.passwordSalt,
    matched.passwordHash
  );
  if (!validPass) {
    return { ok: false, errorKey: 'auth.errWrongPassword' };
  }
  return { ok: true, record: matched };
}

export function updateRegisteredAccount(
  userId: string,
  updates: {
    name?: string;
    workshopName?: string;
    phoneOrEmail?: string;
    city?: string;
    avatarUrl?: string;
  }
): { ok: true; record?: RegisteredUserRecord } | { ok: false; errorKey: TranslationKey } {
  const accounts = loadRegisteredAccounts();
  const idx = accounts.findIndex((u) => u.userId === userId);
  if (idx === -1) {
    return { ok: true };
  }

  if (updates.phoneOrEmail !== undefined) {
    const nextNorm = normalizeIdentifier(updates.phoneOrEmail);
    if (!nextNorm || !isValidBdPhoneOrEmail(updates.phoneOrEmail)) {
      return { ok: false, errorKey: 'auth.errInvalidIdentifier' };
    }
    const collision = accounts.some(
      (u, i) => i !== idx && normalizeIdentifier(u.phoneOrEmail) === nextNorm
    );
    if (collision || RESERVED_DEMO_IDENTIFIERS.has(nextNorm)) {
      return { ok: false, errorKey: 'auth.errDuplicateAccount' };
    }
  }

  const nextRecord: RegisteredUserRecord = {
    ...accounts[idx],
    ...updates,
    name: updates.name !== undefined ? updates.name.trim() || accounts[idx].name : accounts[idx].name,
    city: updates.city !== undefined ? updates.city.trim() || accounts[idx].city : accounts[idx].city,
  };
  accounts[idx] = nextRecord;
  saveRegisteredAccounts(accounts);
  return { ok: true, record: nextRecord };
}

export async function changeAccountPassword(params: {
  userId: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): Promise<{ ok: true } | { ok: false; errorKey: TranslationKey }> {
  if (!params.currentPassword) {
    return { ok: false, errorKey: 'settings.errCurrentPasswordRequired' };
  }
  if (!params.newPassword || params.newPassword.length < 6) {
    return { ok: false, errorKey: 'auth.errShortPassword' };
  }
  if (params.newPassword !== params.confirmPassword) {
    return { ok: false, errorKey: 'settings.errPasswordMismatch' };
  }

  const accounts = loadRegisteredAccounts();
  const idx = accounts.findIndex((u) => u.userId === params.userId);
  if (idx === -1) {
    return { ok: false, errorKey: 'settings.errDemoPasswordUnsupported' };
  }

  const ok = await verifyPasswordHash(
    params.currentPassword,
    accounts[idx].passwordSalt,
    accounts[idx].passwordHash
  );
  if (!ok) {
    return { ok: false, errorKey: 'settings.errIncorrectCurrentPassword' };
  }

  const nextSalt = generateSaltHex(16);
  const nextHash = await hashPasswordWithSalt(params.newPassword, nextSalt);
  accounts[idx] = {
    ...accounts[idx],
    passwordSalt: nextSalt,
    passwordHash: nextHash,
  };
  saveRegisteredAccounts(accounts);
  return { ok: true };
}

export async function verifyAndDeleteAccount(params: {
  userId: string;
  currentPassword: string;
  confirmPassword: string;
}): Promise<{ ok: true } | { ok: false; errorKey: TranslationKey }> {
  if (!params.currentPassword || !params.confirmPassword) {
    return { ok: false, errorKey: 'settings.errCurrentPasswordRequired' };
  }
  if (params.currentPassword !== params.confirmPassword) {
    return { ok: false, errorKey: 'settings.errPasswordMismatch' };
  }

  const accounts = loadRegisteredAccounts();
  const target = accounts.find((u) => u.userId === params.userId);
  if (!target) {
    return { ok: false, errorKey: 'settings.errDemoDeleteUnsupported' };
  }

  const ok = await verifyPasswordHash(
    params.currentPassword,
    target.passwordSalt,
    target.passwordHash
  );
  if (!ok) {
    return { ok: false, errorKey: 'settings.errIncorrectCurrentPassword' };
  }

  const remaining = accounts.filter((u) => u.userId !== params.userId);
  saveRegisteredAccounts(remaining);
  return { ok: true };
}

export function compressImageFile(
  file: File,
  maxDim = 512,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) {
        reject(new Error('Empty image data'));
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const scale = Math.min(1, maxDim / Math.max(w, h, 1));
        const targetW = Math.max(1, Math.round(w * scale));
        const targetH = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function getUserInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'FM';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
