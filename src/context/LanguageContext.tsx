import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'en' | 'sw';

interface LanguageContextValue {
  language: Language;
  isSw: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: <T>(en: T, sw: T) => T;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LANG_STORAGE_KEY = 'palowi_lang_v1';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'sw') {
        return saved;
      }
    } catch {
      // Ignore storage read errors in restricted browsing modes
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'sw' : 'en'));
  };

  const t = <T,>(en: T, sw: T): T => (language === 'sw' ? sw : en);

  return (
    <LanguageContext.Provider
      value={{
        language,
        isSw: language === 'sw',
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
