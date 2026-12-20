import test from 'node:test';
import assert from 'node:assert/strict';
import {
  touchFromUrl,
  isMeaningfulTouch,
  encodeTouch,
  decodeTouch,
  readCookie,
  deriveChannel,
  resolveAttribution,
  attributionRows,
} from './leadAttribution.mjs';

const NOW = new Date('2026-12-20T10:00:00Z');

test('Google Ads click is recognised from gclid', () => {
  const t = touchFromUrl(
    'https://www.urbancode.in/study-abroad?gad_source=1&gclid=abc123#destinations',
    'https://www.google.com/',
    NOW
  );
  assert.equal(t.lp, '/study-abroad?gad_source=1&gclid=abc123');
  assert.equal(t.click_type, 'gclid');
  assert.equal(t.click_id, 'abc123');
  assert.equal(deriveChannel(t), 'Google Ads');
});

test('organic search, AI assistants, social, referral and direct', () => {
  const ch = (url, ref) => deriveChannel(touchFromUrl(url, ref, NOW));
  assert.equal(ch('https://www.urbancode.in/java-training-in-chennai', 'https://www.google.co.in/'), 'Google organic search');
  assert.equal(ch('https://www.urbancode.in/x', 'https://www.bing.com/search?q=x'), 'Bing organic search');
  assert.equal(ch('https://www.urbancode.in/python-full-stack-training-in-chennai?utm_source=chatgpt.com', ''), 'AI assistant (ChatGPT)');
  assert.equal(ch('https://www.urbancode.in/x', 'https://www.perplexity.ai/'), 'AI assistant (Perplexity)');
  assert.equal(ch('https://www.urbancode.in/x', 'https://l.instagram.com/'), 'Social (Instagram)');
  assert.equal(ch('https://www.urbancode.in/x?fbclid=1', 'https://m.facebook.com/'), 'Facebook');
  assert.equal(ch('https://www.urbancode.in/x', 'https://www.justdial.com/'), 'Referral (justdial.com)');
  assert.equal(ch('https://www.urbancode.in/x', ''), 'Direct');
  assert.equal(ch('https://www.urbancode.in/x', 'https://www.urbancode.in/courses'), 'Direct');
  assert.equal(ch('https://www.urbancode.in/x?utm_source=google&utm_medium=cpc', ''), 'Google Ads');
  assert.equal(ch('https://www.urbancode.in/x?utm_source=facebook&utm_medium=paid_social', ''), 'Meta Ads');
  assert.equal(ch('https://www.urbancode.in/x?utm_source=newsletter&utm_medium=email', ''), 'Email (Newsletter)');
  assert.equal(ch('https://www.urbancode.in/x?utm_source=whatsapp', ''), 'Campaign (Whatsapp)');
  assert.equal(deriveChannel(null), 'Not captured');
});

test('internal referrer is not a meaningful touch', () => {
  assert.equal(isMeaningfulTouch(touchFromUrl('https://www.urbancode.in/a', 'https://urbancode.in/b', NOW)), false);
  assert.equal(isMeaningfulTouch(touchFromUrl('https://www.urbancode.in/a?utm_source=x', '', NOW)), true);
});

test('cookie round trip drops unknown keys and bad click types', () => {
  const t = touchFromUrl('https://www.urbancode.in/a?utm_source=x&gclid=g', '', NOW);
  const header = `foo=1; uc_attr=${encodeTouch(t)}; bar=2`;
  assert.deepEqual(decodeTouch(readCookie(header, 'uc_attr')), t);
  const evil = encodeURIComponent(JSON.stringify({ lp: '/a', click_type: 'evil', click_id: 'x', other: 'y' }));
  assert.deepEqual(decodeTouch(evil), { lp: '/a' });
  assert.equal(decodeTouch('%7Bnot-json'), null);
  assert.equal(decodeTouch(''), null);
});

test('resolveAttribution prefers cookie and falls back to submit page', () => {
  const t = touchFromUrl('https://www.urbancode.in/landing', 'https://www.google.com/', NOW);
  const fromCookie = resolveAttribution({
    cookieHeader: `uc_attr=${encodeTouch(t)}`,
    sourcePage: 'https://www.urbancode.in/contact-us?gclid=zzz',
  });
  assert.equal(fromCookie.channel, 'Google organic search');
  assert.equal(fromCookie.landing_page, '/landing');
  assert.equal(fromCookie.basis, 'cookie');

  const fromPage = resolveAttribution({
    cookieHeader: '',
    sourcePage: 'https://www.urbancode.in/contact-us?gclid=zzz',
  });
  assert.equal(fromPage.channel, 'Google Ads');
  assert.equal(fromPage.basis, 'submit-page');

  const none = resolveAttribution({ cookieHeader: '', sourcePage: 'Not captured' });
  assert.equal(none.channel, 'Not captured');
  assert.equal(none.basis, 'none');
});

test('attributionRows lists only present values', () => {
  const rows = attributionRows({ channel: 'Google Ads', landing_page: '/a', utm_source: 'google', utm_medium: 'cpc' });
  assert.deepEqual(rows.map((r) => r.label), ['Came from', 'Landing page', 'Campaign (UTM)']);
  assert.equal(rows[2].value, 'google / cpc');
});
