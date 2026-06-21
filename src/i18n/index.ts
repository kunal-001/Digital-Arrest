import en from './en';
import hi from './hi';
import pa from './pa';
import bn from './bn';
import mr from './mr';
import ta from './ta';
import te from './te';
import gu from './gu';
import kn from './kn';
import ml from './ml';
import type { Translations } from './en';
import type { Language } from '@/types';

export type { Translations } from './en';
export type { Language } from '@/types';

const translations: Record<string, Translations> = {
  en, hi, pa, bn, mr, ta, te, gu, kn, ml,
};

export const SUPPORTED_LANGUAGES: Language[] = ['en', 'hi', 'pa', 'bn', 'mr', 'ta', 'te', 'gu', 'kn', 'ml'];

export const INDIAN_LANGUAGES: Language[] = ['hi', 'pa', 'bn', 'mr', 'ta', 'te', 'gu', 'kn', 'ml'];

export function isIndianLanguage(lang: string): boolean {
  return INDIAN_LANGUAGES.includes(lang as Language);
}

export function getTranslation(lang: Language): Translations {
  return translations[lang] || en;
}

export function t(key: string, lang: Language): string {
  const keys = key.split('.');
  let value: unknown = translations[lang] || en;
  for (const k of keys) {
    if (value && typeof value === 'object' && k in (value as Record<string, unknown>)) {
      value = (value as Record<string, unknown>)[k];
    } else {
      return key;
    }
  }
  return typeof value === 'string' ? value : key;
}
