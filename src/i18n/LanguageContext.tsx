import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Language, LocalizedText } from '../types';
import { TranslationKey, translations } from './translations';

const LANG_STORAGE_KEY = 'furnimek_lang_v1';

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  pick: (value: LocalizedText | string) => string;
  formatNumber: (num: number) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'bn' || stored === 'en') {
      return stored;
    }
  } catch {
    // ignore storage access issues
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>(readInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'bn' : 'en'));
  }, []);

  const formatNumber = useCallback(
    (num: number): string => {
      return num.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US');
    },
    [lang]
  );

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>): string => {
      const dict = translations[lang] ?? translations.en;
      let text: string = dict[key] ?? translations.en[key] ?? key;
      if (params) {
        Object.entries(params).forEach(([k, val]) => {
          text = text.replace(new RegExp(`{{\\s*${k}\\s*}}`, 'g'), String(val));
        });
      }
      return text;
    },
    [lang]
  );

  const pick = useCallback(
    (value: LocalizedText | string): string => {
      if (typeof value === 'string') return value;
      return value[lang] ?? value.en;
    },
    [lang]
  );

  const contextValue = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      t,
      pick,
      formatNumber,
    }),
    [lang, setLang, toggleLang, t, pick, formatNumber]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useI18n(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useI18n must be used within a LanguageProvider');
  }
  return ctx;
}
