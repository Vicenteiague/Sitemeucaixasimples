import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  formatBRL,
  formatTransactionAmount,
  clampPercentage,
} from './format';
import {
  APP_URL,
  FEATURES,
  BENEFITS,
  STEPS,
  FAQ_ITEMS,
  HERO_MOCKUP_DATA,
  DAILY_MOCKUP_DATA,
  LEGAL_DOCS,
} from '../data/landingContent';

test('buildWhatsAppUrl strips non-digits and encodes message', () => {
  const url = buildWhatsAppUrl('(67) 99317-4612', 'Olá! Quero saber mais.');
  assert.equal(
    url,
    'https://wa.me/5567993174612?text=Ol%C3%A1!%20Quero%20saber%20mais.'.replace(
      '5567993174612',
      '67993174612'
    )
  );
  const fullUrl = buildWhatsAppUrl('5567993174612', 'Olá! Quero saber mais sobre o Meu Caixa Simples.');
  assert.ok(fullUrl.startsWith('https://wa.me/5567993174612?text='));
  assert.ok(fullUrl.includes('Meu%20Caixa%20Simples'));
});

test('formatBRL formats positive and negative BRL amounts cleanly', () => {
  assert.equal(formatBRL(4820, false), 'R$\u00a04.820');
  assert.equal(formatBRL(240, true), 'R$\u00a0240,00');
  assert.equal(formatBRL(-89.9, true), '− R$\u00a089,90');
});

test('formatTransactionAmount prefixes signs accurately', () => {
  assert.equal(formatTransactionAmount(240), '+ R$\u00a0240,00');
  assert.equal(formatTransactionAmount(-89.9), '− R$\u00a089,90');
  assert.equal(formatTransactionAmount(0), 'R$\u00a00,00');
});

test('clampPercentage bounds values between 0 and 100', () => {
  assert.equal(clampPercentage(68.4), 68);
  assert.equal(clampPercentage(-12), 0);
  assert.equal(clampPercentage(140), 100);
  assert.equal(clampPercentage(Number.NaN), 0);
});

test('landing page content matches all required sections from source HTML', () => {
  assert.equal(APP_URL, 'https://caixasimples20.vercel.app/');
  assert.equal(FEATURES.length, 6);
  assert.equal(BENEFITS.length, 5);
  assert.equal(STEPS.length, 3);
  assert.equal(FAQ_ITEMS.length, 5);
  assert.equal(HERO_MOCKUP_DATA.profitValue, HERO_MOCKUP_DATA.salesValue - HERO_MOCKUP_DATA.expensesValue);
  assert.equal(DAILY_MOCKUP_DATA.goalPercent, 68);
  assert.ok(LEGAL_DOCS.termos.paragraphs.length > 0);
  assert.ok(LEGAL_DOCS.privacidade.paragraphs.length > 0);
});
