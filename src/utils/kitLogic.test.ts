import test from 'node:test';
import assert from 'node:assert/strict';
import { GUIDES } from '../data/kitContent';
import { buildPromptForStage, calculateFixedQuote, filterGuides, formatCurrency } from './kitLogic';

test('buildPromptForStage interpolates job summary and extra detail across stages', () => {
  const proposal = buildPromptForStage('proposal', 'B2B fintech landing page rewrite', 'Low trial conversion');
  assert.match(proposal, /B2B fintech landing page rewrite/);
  assert.match(proposal, /CLIENT DETAIL TO REFERENCE: Low trial conversion/);
  assert.match(proposal, /Maximum 40 words total/);

  const pricing = buildPromptForStage('pricing', '4 technical case studies');
  assert.match(pricing, /fixed-fee package quote/);
  assert.match(pricing, /4 technical case studies/);
  assert.doesNotMatch(pricing, /CLIENT DETAIL TO REFERENCE/);
});

test('buildPromptForStage falls back cleanly when job input is blank', () => {
  const emptyResult = buildPromptForStage('discovery', '   ');
  assert.match(emptyResult, /\[paste your job post or brief here\]/);
});

test('filterGuides filters accurately by category and case-insensitive search query', () => {
  assert.equal(filterGuides(GUIDES, 'All', '').length, 19);

  const pricingGuides = filterGuides(GUIDES, 'Price it', '');
  assert.equal(pricingGuides.length, 3);
  assert.ok(pricingGuides.every((g) => g.category === 'Price it'));

  const negotiationSearch = filterGuides(GUIDES, 'Price it', 'negotiation');
  assert.equal(negotiationSearch.length, 1);
  assert.equal(negotiationSearch[0].id, 'negotiation-scripts');

  const noMatch = filterGuides(GUIDES, 'All', 'xyznonexistentterm');
  assert.equal(noMatch.length, 0);
});

test('calculateFixedQuote computes clean $25-rounded package, 50% deposit, and safe bounds', () => {
  const result = calculateFixedQuote({
    targetMonthlyIncome: 5000,
    billableHoursPerWeek: 20,
    projectHours: 12,
    bufferPercent: 25,
  });

  // 20 * 4.2 = 84 billable hrs/mo -> ceil(5000/84) = $60/hr -> base = 720 -> *1.25 = 900
  assert.equal(result.effectiveHourlyRate, 60);
  assert.equal(result.baseCost, 720);
  assert.equal(result.recommendedPackage, 900);
  assert.equal(result.depositAmount, 450);
  assert.ok(result.deliveryDays >= 3);
  assert.match(result.quoteParagraph, /\$900/);
  assert.match(result.quoteParagraph, /\$450/);
});

test('calculateFixedQuote clamps invalid or extreme inputs safely', () => {
  const result = calculateFixedQuote({
    targetMonthlyIncome: -100,
    billableHoursPerWeek: 0,
    projectHours: 0,
    bufferPercent: -20,
  });

  assert.ok(result.recommendedPackage >= 100);
  assert.equal(formatCurrency(result.recommendedPackage), `$${result.recommendedPackage}`);
});
