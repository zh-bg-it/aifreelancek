import test from 'node:test';
import assert from 'node:assert/strict';
import { GUIDES } from '../data/kitContent';
import { GUIDE_ARTICLES } from '../data/guideArticles';
import { GLOSSARY_TERMS, filterGlossaryTerms } from '../data/pagesContent';
import { buildPromptForStage, calculateFixedQuote, filterGuides, formatCurrency } from './kitLogic';
import { getPageTitle, normalizePath, resolveRoute } from './router';
import {
  ALL_STATIC_ROUTES,
  buildRobotsTxt,
  buildSitemapXml,
  getRouteSeo,
  injectRouteHead,
} from './seo';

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

test('every one of the 19 guides has full editorial article content and resolves cleanly via router', () => {
  assert.equal(GUIDES.length, 19);
  for (const guide of GUIDES) {
    assert.ok(GUIDE_ARTICLES[guide.id], `Missing full article for ${guide.id}`);
    assert.ok(GUIDE_ARTICLES[guide.id].prompts.length >= 1, `Missing prompts for ${guide.id}`);

    const withSlash = resolveRoute(guide.slug);
    assert.equal(withSlash.type, 'guide');
    if (withSlash.type === 'guide') {
      assert.equal(withSlash.guide.id, guide.id);
    }

    const withoutSlash = resolveRoute(guide.slug.replace(/\/$/, ''));
    assert.equal(withoutSlash.type, 'guide');
  }
});

test('router resolves glossary, about, legal pages, and safe fallback', () => {
  assert.equal(normalizePath('/AI-Glossary'), '/ai-glossary/');
  assert.equal(resolveRoute('/ai-glossary/').type, 'glossary');
  assert.equal(resolveRoute('/about').type, 'about');

  const disclosure = resolveRoute('/disclosure/');
  assert.equal(disclosure.type, 'legal');
  assert.match(getPageTitle(disclosure), /Affiliate Disclosure/);

  assert.equal(resolveRoute('/unknown-path-123').type, 'home');
});

test('filterGlossaryTerms searches terms and freelance examples accurately', () => {
  assert.equal(filterGlossaryTerms(GLOSSARY_TERMS, '').length, GLOSSARY_TERMS.length);
  const hall = filterGlossaryTerms(GLOSSARY_TERMS, 'hallucination');
  assert.equal(hall.length, 1);
  assert.equal(hall[0].term, 'Hallucination');
});

test('the 4 upgraded money pages meet editorial QA rules (sections, table, 3 FAQs, live links, zero banned prose)', () => {
  const moneyPageIds = ['unpaid-invoices', 'proposal-prompts', 'pricing-quote', 'contract-scope'];
  const bannedProsePatterns = [
    /\bdelve\b/i,
    /\bunlock\b/i,
    /\bleverage\b/i,
    /\belevate\b/i,
    /\brobust\b/i,
    /\blandscape\b/i,
    /\bgame-changer\b/i,
    /in today['’]s fast-paced/i,
    /at the end of the day/i,
    /\bin conclusion\b/i,
    /\[\[EVIDENCE/i,
    /\[\[VERIFY/i,
  ];

  for (const id of moneyPageIds) {
    const article = GUIDE_ARTICLES[id];
    assert.ok(article, `Money page missing: ${id}`);
    assert.ok((article.sections?.length ?? 0) >= 2, `${id} should have >= 2 editorial H2 sections`);
    assert.ok(
      (article.referenceTable?.rows.length ?? 0) >= 3,
      `${id} should include a 3+ row operational reference table`
    );
    assert.equal(article.faqs?.length, 3, `${id} must have exactly 3 focused FAQs`);
    assert.ok(
      (article.relatedGuides?.length ?? 0) >= 2 && (article.relatedGuides?.length ?? 0) <= 4,
      `${id} must have 2–4 contextual internal links`
    );

    for (const rel of article.relatedGuides ?? []) {
      const route = resolveRoute(rel.slug);
      assert.equal(route.type, 'guide', `Related link ${rel.slug} on ${id} must resolve to a live guide`);
    }

    const hasStructuredPrompt = article.prompts.some(
      (p) =>
        p.prompt.includes('Role:') &&
        p.prompt.includes('Input:') &&
        p.prompt.includes('Output:') &&
        p.prompt.includes('Constraints:')
    );
    assert.ok(hasStructuredPrompt, `${id} must include at least one Role/Input/Output/Constraints prompt`);

    const editorialProse = [
      article.contextHeading,
      ...article.contextParagraphs,
      ...(article.sections ?? []).flatMap((s) => [
        s.heading,
        ...s.paragraphs,
        ...(s.bullets ?? []).map((b) => `${b.lead} ${b.text}`),
      ]),
      ...(article.faqs ?? []).flatMap((f) => [f.question, f.answer]),
      ...article.fieldChecklist,
    ].join('\n');

    assert.ok(
      !article.contextParagraphs[0].startsWith('Most freelancers'),
      `${id} must not open with "Most freelancers"`
    );

    for (const pattern of bannedProsePatterns) {
      assert.doesNotMatch(
        editorialProse,
        pattern,
        `${id} editorial prose matched banned pattern ${pattern}`
      );
    }
  }
});

test('SEO metadata, JSON-LD, sitemap.xml, robots.txt, and HTML injection work across all 25 routes', () => {
  assert.equal(ALL_STATIC_ROUTES.length, 25);
  assert.equal(new Set(ALL_STATIC_ROUTES).size, 25);

  const seenTitles = new Set<string>();
  for (const path of ALL_STATIC_ROUTES) {
    const seo = getRouteSeo(resolveRoute(path));
    assert.ok(seo.title.length >= 20, `Title too short for ${path}`);
    assert.ok(
      seo.description.length >= 60 && seo.description.length <= 165,
      `Description length out of bounds (${seo.description.length}) for ${path}`
    );
    assert.equal(seo.canonicalUrl, `https://aifreelancekit.com${path}`);
    assert.ok(!seenTitles.has(seo.title), `Duplicate title "${seo.title}" on ${path}`);
    seenTitles.add(seo.title);
  }

  const unpaidSeo = getRouteSeo(resolveRoute('/ai-prompts-for-unpaid-invoices/'));
  assert.equal(unpaidSeo.ogType, 'article');
  const graph = unpaidSeo.jsonLd['@graph'] as Array<Record<string, unknown>>;
  assert.ok(graph.some((node) => node['@type'] === 'Article'));
  assert.ok(graph.some((node) => node['@type'] === 'BreadcrumbList'));
  assert.ok(graph.some((node) => node['@type'] === 'FAQPage'));

  const template =
    '<!doctype html><html><head><!--SEO_HEAD_START--><title>Old</title><!--SEO_HEAD_END--></head><body><div id="root"></div></body></html>';
  const rendered = injectRouteHead(template, unpaidSeo, '<main><h1>Unpaid Invoices</h1></main>');
  assert.match(rendered, /<link rel="canonical" href="https:\/\/aifreelancekit\.com\/ai-prompts-for-unpaid-invoices\/" \/>/);
  assert.match(rendered, /<script id="route-jsonld" type="application\/ld\+json">/);
  assert.match(rendered, /<div id="root"><main><h1>Unpaid Invoices<\/h1><\/main><\/div>/);

  const sitemap = buildSitemapXml();
  assert.match(sitemap, /<loc>https:\/\/aifreelancekit\.com\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/aifreelancekit\.com\/ai-prompts-for-unpaid-invoices\/<\/loc>/);
  assert.equal((sitemap.match(/<url>/g) ?? []).length, 25);

  const robots = buildRobotsTxt();
  assert.match(robots, /Sitemap: https:\/\/aifreelancekit\.com\/sitemap\.xml/);
});


