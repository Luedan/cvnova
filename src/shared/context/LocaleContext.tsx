'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import { type Locale, DEFAULT_LOCALE, translations, type TranslationKeys } from '@/shared/i18n';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationKeys;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const STORAGE_KEY = 'cvapp-locale';

// Función auxiliar para obtener el locale guardado
const getSavedLocale = (): Locale => {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  
  try {
    const savedLocale = localStorage.getItem(STORAGE_KEY) as Locale;
    if (savedLocale && (savedLocale === 'es' || savedLocale === 'en')) {
      return savedLocale;
    }
  } catch (error) {
    console.error('Error loading locale from localStorage:', error);
  }
  return DEFAULT_LOCALE;
};

export const LocaleProvider = ({ children }: { children: React.ReactNode }) => {
  // Inicializar con el locale guardado directamente
  const [locale, setLocaleState] = useState<Locale>(getSavedLocale);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
    } catch (error) {
      console.error('Error saving locale to localStorage:', error);
    }
  }, []);

  const value: LocaleContextValue = {
    locale,
    setLocale,
    t: translations[locale] as TranslationKeys,
  };

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider');
  }
  return context;
};
