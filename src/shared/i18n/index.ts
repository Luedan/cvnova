import { es } from './translations/es';
import { en } from './translations/en';

export type Locale = 'es' | 'en';

// Usamos typeof es como base para la estructura
export type TranslationKeys = typeof es;

// Tipo más permisivo que acepta traducciones con diferentes valores literales
type TranslationRecord = {
  [K in keyof TranslationKeys]: TranslationKeys[K] extends object
    ? Record<string, string | object>
    : TranslationKeys[K];
};

export const translations: Record<Locale, TranslationRecord> = {
  es,
  en,
};

export const DEFAULT_LOCALE: Locale = 'es';

export const SUPPORTED_LOCALES: Locale[] = ['es', 'en'] as const;

export const LOCALE_NAMES: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
} as const;
