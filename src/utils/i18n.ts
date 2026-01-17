import { getLocale } from '@umijs/max';

/**
 * Get the current language code (e.g., 'en', 'es', 'gu')
 */
export const getCurrentLanguage = (): string => {
  const locale = getLocale();
  return locale.split('-')[0];
};

/**
 * Get the current full locale (e.g., 'en-US', 'es-ES', 'gu-IN')
 */
export const getCurrentLocale = (): string => {
  return getLocale();
};

/**
 * Check if current locale is RTL (Right-to-Left)
 */
export const isRTL = (): boolean => {
  const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
  return rtlLanguages.includes(getCurrentLanguage());
};

/**
 * Get direction for CSS (ltr or rtl)
 */
export const getDirection = (): 'ltr' | 'rtl' => {
  return isRTL() ? 'rtl' : 'ltr';
};

/**
 * Available languages configuration
 */
export const AVAILABLE_LANGUAGES = [
  {
    key: 'en-US',
    label: 'English',
    flag: '🇺🇸',
    name: 'English',
    nativeName: 'English',
  },
  {
    key: 'es-ES',
    label: 'Español',
    flag: '🇪🇸',
    name: 'Spanish',
    nativeName: 'Español',
  },
  {
    key: 'gu-IN',
    label: 'ગુજરાતી',
    flag: '🇮🇳',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
  },
] as const;

/**
 * Get language info by locale key
 */
export const getLanguageInfo = (locale: string) => {
  return AVAILABLE_LANGUAGES.find((lang) => lang.key === locale);
};

/**
 * Format date according to current locale
 */
export const formatDate = (
  date: Date | string,
  options?: Intl.DateTimeFormatOptions,
): string => {
  const locale = getCurrentLocale();
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  };

  return dateObj.toLocaleDateString(locale, defaultOptions);
};

/**
 * Format number according to current locale
 */
export const formatNumber = (
  number: number,
  options?: Intl.NumberFormatOptions,
): string => {
  const locale = getCurrentLocale();
  return number.toLocaleString(locale, options);
};

/**
 * Format currency according to current locale
 */
export const formatCurrency = (amount: number, currency = 'USD'): string => {
  const locale = getCurrentLocale();
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
};
