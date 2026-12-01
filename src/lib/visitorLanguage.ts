import { languageForCountry, languagePreferenceKey } from '../../shared/visitorLanguage';
import type { Language } from '../siteContent';

export function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(languagePreferenceKey);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch { /* Country default still works when browser storage is unavailable. */ }
  return languageForCountry(document.documentElement.dataset.visitorCountry);
}

export function rememberLanguage(language: Language) {
  try { localStorage.setItem(languagePreferenceKey, language); }
  catch { /* A manual choice still applies for the current visit. */ }
}
