'use client';

import { useLocale } from '@/shared/context/LocaleContext';
import { type Locale, LOCALE_NAMES } from '@/shared/i18n';

export const LanguageSwitcher = () => {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
      {(['es', 'en'] as Locale[]).map((lang) => (
        <button
          key={lang}
          onClick={() => setLocale(lang)}
          className={`
            px-3 py-1.5 text-sm font-medium rounded-md transition-all cursor-pointer
            ${
              locale === lang
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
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
