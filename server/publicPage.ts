import type { RequestHandler } from 'express';
import { languageForCountry } from '../shared/visitorLanguage.js';

/** Country affects presentation only; never use this header for authorization. */
export function createPublicPageHandler(template: string): RequestHandler {
  if (!/<html\b[^>]*>/i.test(template)) throw new Error('Public page template has no html element.');
  return (request, response) => {
    const candidate = request.get('CF-IPCountry')?.trim().toUpperCase() ?? '';
    const country = /^[A-Z]{2}$/.test(candidate) ? candidate : '';
    const language = languageForCountry(country);
    const html = template.replace(/<html\b[^>]*>/i, (tag) => {
      const attributes = tag.slice(5, -1).replace(/\s(?:lang|dir|data-visitor-country)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
      return `<html${attributes} lang="${language}" dir="${language === 'ar' ? 'rtl' : 'ltr'}" data-visitor-country="${country}">`;
    });
    // Every visitor must receive their own country hint, never another visitor's cached HTML.
    response.setHeader('Cache-Control', 'private, no-store');
    response.vary('CF-IPCountry');
    response.type('html').send(html);
  };
}
