import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import { createPublicPageHandler } from './publicPage.js';

test('country defaults reach root and deep links without sharing cached HTML', async () => {
  const app = express();
  app.get(/.*/, createPublicPageHandler('<!doctype html><html lang="ar" dir="rtl" data-theme="light" data-visitor-country="old"><body>Test</body></html>'));
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  try {
    for (const [country, language] of [['SA', 'ar'], ['DE', 'en'], ['US', 'en'], ['', 'en'], ['XX', 'en'], ['T1', 'en'], ['sa', 'ar'], ['SA" onclick="test', 'en']] as const) {
      for (const route of ['/', '/index.html', '/journal/test']) {
        const response = await fetch(base + route, { headers: country ? { 'CF-IPCountry': country } : {} });
        const html = await response.text();
        assert.equal(response.status, 200);
        assert.equal(response.headers.get('cache-control'), 'private, no-store');
        assert.equal(response.headers.get('vary'), 'CF-IPCountry');
        assert.match(html, new RegExp(`lang="${language}" dir="${language === 'ar' ? 'rtl' : 'ltr'}"`));
        assert.match(html, /data-theme="light"/);
        assert.doesNotMatch(html, /onclick/);
        assert.equal((html.match(/\slang=/g) ?? []).length, 1);
      }
    }
  } finally { await new Promise<void>((resolve) => server.close(() => resolve())); }
});
