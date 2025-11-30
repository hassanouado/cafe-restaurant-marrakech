import 'server-only';
import type { Locale } from '@/i18n-config';

const dictionaries = {
    fr: () => import('./fr.json').then((module) => module.default),
    en: () => import('./en.json').then((module) => module.default),
    ar: () => import('./ar.json').then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => dictionaries[locale]();
