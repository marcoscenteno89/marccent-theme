import { test } from 'node:test';
import assert from 'node:assert/strict';
import { phoneDigits, contactHref } from '../../core/contact.js';

test('phoneDigits: keeps the digits and a leading +, drops everything else', () => {
  assert.equal(phoneDigits('(208) 555-0100'), '2085550100');
  assert.equal(phoneDigits('+1 (208) 555-0100'), '+12085550100');
  assert.equal(phoneDigits('+ 1-208'), '+1208');
  assert.equal(phoneDigits('ext. 12'), '12');
  assert.equal(phoneDigits(''), '');
});

test('contactHref: phone href becomes tel: plus digits', () => {
  assert.equal(contactHref('tel:(208) 555-0100'), 'tel:2085550100');
  assert.equal(contactHref('tel:+12085550100'), 'tel:+12085550100');
  assert.equal(contactHref('tel: +1 208 555 0100 '), 'tel:+12085550100');
});

test('contactHref: email href becomes mailto: plus the trimmed address', () => {
  assert.equal(contactHref('mailto: hello@example.com '), 'mailto:hello@example.com');
  assert.equal(contactHref('mailto:hello@example.com'), 'mailto:hello@example.com');
});

test('contactHref: any other href gives undefined', () => {
  assert.equal(contactHref('/contact'), undefined);
  assert.equal(contactHref('https://example.com'), undefined);
  assert.equal(contactHref(''), undefined);
});
