'use client';

import { useLocale } from '@/shared/context/LocaleContext';
import { type Locale, LOCALE_NAMES } from '@/shared/i18n';

export const LanguageSwitcher = () => {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
      {(['es', 'en'] as Locale[]).map((lang) => (
        <button
          key={lang}
          onClick={() => setLocale(lang)}
          className={`
            px-3 py-1.5 text-sm font-medium rounded-md transition-all
            ${
              locale === lang
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }
          `}
          aria-label={`Switch to ${LOCALE_NAMES[lang]}`}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
};
