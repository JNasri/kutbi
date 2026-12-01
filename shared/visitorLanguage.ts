export const languagePreferenceKey = 'alkutbi-language';

export function languageForCountry(country: string | undefined): 'ar' | 'en' {
  return country?.trim().toUpperCase() === 'SA' ? 'ar' : 'en';
}
