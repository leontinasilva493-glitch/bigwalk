import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { guideBySlug, guides, site } from '../lib/content.mjs';
import { currentVersion, updates } from '../lib/updates-content.mjs';

const root = new URL('../', import.meta.url);

async function sourceFor(path) {
  return readFile(new URL(path, root), 'utf8');
}

test('A-Class guard: TDH and canonical slugs on clicked and indexed pages remain 100% locked', async () => {
  const [homePage, puzzlesPage, multiplayerPage, mapPage] = await Promise.all([
    sourceFor('app/page.tsx'),
    sourceFor('app/puzzles/page.tsx'),
    sourceFor('app/multiplayer/page.tsx'),
    sourceFor('app/map/page.tsx'),
  ]);

  // 1. Homepage (35 clicks in 28d)
  assert.match(homePage, /title:\s*'Big Walk Walkthrough — Hints & Puzzle Guides \(2026\)'/);
  assert.match(homePage, /<h1 id="home-title">Big Walk Walkthrough: Hints &amp; Puzzle Guides<\/h1>/);

  // 2. Puzzles directory (12 clicks in 28d)
  assert.equal(site.puzzleDirectory.title, 'Big Walk Puzzle Guide: Hints, Locations & Solutions');
  assert.match(puzzlesPage, /<h1>\{puzzleDirectorySeo\.h1\}<\/h1>|<h1[^>]*>\{puzzleDirectorySeo\.h1\}<\/h1>/);

  // 3. Forget-Me-Not Peg Puzzle (146 clicks in 28d)
  const pegGuide = guideBySlug('puzzles/peg-puzzle');
  assert.equal(pegGuide.title, 'Big Walk Forget-Me-Not Puzzle: Peg Locations & Solution');
  assert.equal(pegGuide.h1, 'Big Walk Forget-Me-Not Puzzle: Peg Locations and Solution');
  assert.equal(
    pegGuide.description,
    'Identify the Big Walk Forget-Me-Not peg puzzle, record its sound, gesture, symbol, and dot clues, and plan the cross-island return route without assuming a fixed answer.',
  );

  // 4. Multiplayer page (newly indexed Nov 28, zero TDH touch in A-Class)
  assert.match(multiplayerPage, /const title = 'Big Walk Crossplay, Couch Co-op & Platforms Explained';/);
  assert.match(multiplayerPage, /<h1>Big Walk Multiplayer: Crossplay, Platforms & Co-op<\/h1>/);

  // 5. Map page (zero TDH touch in A-Class)
  assert.match(mapPage, /const title = 'Big Walk Interactive Map — Towers, Puzzles & Checklist';/);
  assert.match(mapPage, /<h1>Big Walk Interactive Map<\/h1>/);
});

test('Forget-Me-Not guide adds 5-row peg locations table and v1.6.0 recovery without breaking Google Sitelink IDs', async () => {
  const pegGuide = guideBySlug('puzzles/peg-puzzle');
  const guidesComponent = await sourceFor('components/guides.tsx');

  assert.equal(pegGuide.gameVersion, '1.6.0');
  assert.ok(pegGuide.aliases.includes('forget me not puzzle locations'));
  assert.equal(pegGuide.answerFirstMvp.pegLocationsRows.length, 5);
  assert.match(pegGuide.answerFirstMvp.patchRecoveryNote, /1\.5\.1|1\.6\.0/);
  assert.ok(pegGuide.faqs.length >= 3);

  for (const sitelinkId of [
    'quick-answer-heading',
    'console-location-heading',
    'missing-peg-heading',
    'solution-heading',
    'peg-locations-heading',
  ]) {
    assert.ok(guidesComponent.includes(sitelinkId), `expected anchor id ${sitelinkId} in components/guides.tsx`);
  }
});

test('emerging GSC query aliases, v1.6.0 official patch facts, and FAQPage JSON-LD are wired across routes', async () => {
  assert.equal(currentVersion.version, '1.6.0');
  assert.ok(updates.some((entry) => entry.version === '1.5.1'));

  const expectedAliases = [
    ['puzzles/green-chair-headphones', 'microphone puzzle'],
    ['puzzles/colored-pegboard', 'big walk aqueduct puzzle'],
    ['puzzles/colored-pegboard', 'big walk pin board puzzle'],
    ['puzzles/heavy-ball', 'big walk big ball'],
    ['puzzles/blue-platform-four-piece', 'big walk blue sound puzzle'],
    ['puzzles/black-sphere', 'big walk orb'],
    ['walkthrough/black-tower', 'black tower puzzles'],
  ];

  for (const [slug, alias] of expectedAliases) {
    const guide = guideBySlug(slug);
    assert.ok(guide, `missing guide ${slug}`);
    assert.ok(guide.aliases.includes(alias), `expected ${slug} aliases to include "${alias}"`);
    assert.ok(Array.isArray(guide.faqs) && guide.faqs.length >= 2, `expected ${slug} to expose at least 2 FAQs`);
  }

  const [homePage, puzzlesPage, multiplayerPage, puzzleDetail, walkthroughDetail] = await Promise.all([
    sourceFor('app/page.tsx'),
    sourceFor('app/puzzles/page.tsx'),
    sourceFor('app/multiplayer/page.tsx'),
    sourceFor('app/puzzles/[...slug]/page.tsx'),
    sourceFor('app/walkthrough/[...slug]/page.tsx'),
  ]);

  // Directory by tower appears above explanatory sections on /puzzles
  assert.ok(
    puzzlesPage.indexOf('id="directory-by-tower"') < puzzlesPage.indexOf('id="help-level-heading"'),
    'expected #directory-by-tower above #help-level-heading on /puzzles',
  );

  // FAQPage JSON-LD on homepage, multiplayer, and detail templates
  for (const [label, source] of [
    ['app/page.tsx', homePage],
    ['app/multiplayer/page.tsx', multiplayerPage],
    ['app/puzzles/[...slug]/page.tsx', puzzleDetail],
    ['app/walkthrough/[...slug]/page.tsx', walkthroughDetail],
  ]) {
    assert.match(source, /'@type':\s*'FAQPage'/, `expected FAQPage JSON-LD in ${label}`);
  }

  // Official v1.6.0 multiplayer additions, split-screen H2, Friend's Pass & 2026 awards
  assert.match(multiplayerPage, /Echo Cancellation/i);
  assert.match(multiplayerPage, /Split-Screen or Local Couch Co-op/i);
  assert.match(multiplayerPage, /2026 Mac Game of the Year/i);
  assert.match(multiplayerPage, /Golden Joystick/i);
  assert.match(multiplayerPage, /The Game Awards 2026/i);
  assert.match(multiplayerPage, /No Friend&apos;s Pass exists|Friend’s Pass/i);
  assert.match(multiplayerPage, /\$19\.99 USD/);
  assert.match(multiplayerPage, /inpoutx64\.sys/);

  // Every indexable guide record now tracks current gameVersion 1.6.0
  for (const guide of guides.filter((entry) => entry.indexable)) {
    assert.equal(guide.gameVersion, '1.6.0', `expected ${guide.slug} gameVersion to be 1.6.0`);
  }

  // GuideToc links to #peg-locations-heading and #faq-heading; Achievements & Contact & llms.txt are synced
  const [guidesComponent, achievementsPage, contactPage, llmsRoute] = await Promise.all([
    sourceFor('components/guides.tsx'),
    sourceFor('app/achievements/page.tsx'),
    sourceFor('app/contact/page.tsx'),
    sourceFor('app/llms.txt/route.ts'),
  ]);
  assert.match(guidesComponent, /href="#peg-locations-heading"/);
  assert.match(guidesComponent, /href="#faq-heading"/);
  assert.match(achievementsPage, /const lastChecked = '2026-12-11';/);
  assert.match(achievementsPage, /'@type':\s*'FAQPage'/);
  assert.match(contactPage, /v1\.6\.0/);
  assert.match(llmsRoute, /Official Game Facts, Pricing & 2026 Awards Snapshot/);
  assert.match(llmsRoute, /Golden Joystick Awards 2026/);

  // Total indexable guides count (15 core + 2 Batch 2 approved demand guides)
  assert.equal(guides.filter((entry) => entry.indexable).length, 17);
});

test('A-Class indexing & crawl-flow boost: SSR map directory, peg-puzzle contextual links, fresh lastmod, and non-HTML X-Robots-Tag', async () => {
  const { siteSections } = await import('../lib/content.mjs');
  const { buildSitemapEntries } = await import('../lib/sitemap-content.mjs');
  const { mapPoints } = await import('../lib/map-content.mjs');
  const [nextConfig, homePage, mapPage] = await Promise.all([
    sourceFor('next.config.mjs'),
    sourceFor('app/page.tsx'),
    sourceFor('app/map/page.tsx'),
  ]);

  // 1. All 26 sitemap entries carry December 2026 revised lastmod (zero stale 2026-08 dates)
  const sitemapEntries = buildSitemapEntries({ guides, siteSections });
  assert.equal(sitemapEntries.length, 26);
  for (const entry of sitemapEntries) {
    assert.match(entry.lastModified, /^2026-12-/, `expected December 2026 lastModified on ${entry.path}, got ${entry.lastModified}`);
  }

  // 2. Non-HTML icon/manifest assets carry X-Robots-Tag: noindex
  assert.match(nextConfig, /X-Robots-Tag/);
  assert.match(nextConfig, /\/manifest\.webmanifest/);

  // 3. Map page exposes SSR landmark directory covering all 25 points + hub links
  assert.equal(mapPoints.length, 25);
  assert.match(mapPage, /id="island-directory-heading"/);
  assert.match(mapPage, /href="\/puzzles\/purple-challenges"/);

  // 4. Homepage <main> links directly to /beginner-guide and /puzzles/purple-challenges
  assert.match(homePage, /href="\/beginner-guide"/);
  assert.match(homePage, /href="\/puzzles\/purple-challenges"/);

  // 5. Forget-Me-Not #peg-locations links contextually to unindexed sibling guides
  const pegGuide = guideBySlug('puzzles/peg-puzzle');
  const pegRowHrefs = pegGuide.answerFirstMvp.pegLocationsRows.flatMap((row) => (row.relatedLinks ?? []).map((l) => l.href));
  assert.ok(pegRowHrefs.length >= 10);
  assert.ok(pegRowHrefs.includes('/puzzles/green-chair-headphones'));
  assert.ok(pegRowHrefs.includes('/puzzles/purple-challenges'));

  // 6. Every indexable guide now exposes FAQPage data (>= 2 FAQs)
  for (const guide of guides.filter((entry) => entry.indexable)) {
    assert.ok(Array.isArray(guide.faqs) && guide.faqs.length >= 2, `expected FAQs on ${guide.slug}`);
  }
});

test('Batch 1 expansion: /items hub and /multiplayer PC/Mac save transfer + playtime sections pass all SEO contracts', async () => {
  const { islandItems, itemFaqs, itemsPageMeta } = await import('../lib/items-content.mjs');
  const [itemsPage, multiplayerPage, achievementsPage, clueFinder] = await Promise.all([
    sourceFor('app/items/page.tsx'),
    sourceFor('app/multiplayer/page.tsx'),
    sourceFor('app/achievements/page.tsx'),
    sourceFor('components/clue-finder.tsx'),
  ]);

  assert.equal(itemsPageMeta.slug, 'items');
  assert.ok(islandItems.length >= 10);
  assert.ok(itemFaqs.length >= 5);
  assert.match(itemsPage, /canonical:\s*'\/items'/);
  assert.match(itemsPage, /'@type':\s*'CollectionPage'/);
  assert.match(itemsPage, /'@type':\s*'FAQPage'/);
  assert.match(itemsPage, /id="hands-free-heading"/);

  assert.match(multiplayerPage, /id="save-file-transfer"/);
  assert.match(multiplayerPage, /AppData\\LocalLow\\House House\\Big Walk\\user_data\\save_games/);
  assert.match(multiplayerPage, /id="how-long-to-beat"/);

  assert.match(achievementsPage, /Big Pack[\s\S]*related:\s*'\/items'/);
  assert.match(achievementsPage, /Big Help[\s\S]*related:\s*'\/items'/);
  assert.match(clueFinder, /Walkie-Talkies & Belt/);
  assert.match(clueFinder, /Transfer Host Save/);
});

test('Batch 2 expansion: /walkthrough/secret-room-big-makeover and /puzzles/turnstile-pattern-house pass all SEO contracts', async () => {
  const makeover = guideBySlug('walkthrough/secret-room-big-makeover');
  const turnstile = guideBySlug('puzzles/turnstile-pattern-house');
  const [achievementsPage, homePage, itemsPage, clueFinder] = await Promise.all([
    sourceFor('app/achievements/page.tsx'),
    sourceFor('app/page.tsx'),
    sourceFor('app/items/page.tsx'),
    sourceFor('components/clue-finder.tsx'),
  ]);

  assert.ok(makeover && makeover.indexable);
  assert.equal(makeover.kind, 'walkthrough');
  assert.ok(makeover.description.length <= 155);
  assert.ok(makeover.aliases.includes('big shiny'));
  assert.ok(makeover.aliases.includes('big walk rave room'));
  assert.ok(makeover.faqs.length >= 4);

  assert.ok(turnstile && turnstile.indexable);
  assert.equal(turnstile.kind, 'puzzle');
  assert.ok(turnstile.description.length <= 155);
  assert.ok(turnstile.aliases.includes('turnstile house'));
  assert.ok(turnstile.faqs.length >= 4);

  assert.match(achievementsPage, /Big Makeover[\s\S]*related:\s*'\/walkthrough\/secret-room-big-makeover'/);
  assert.match(homePage, /href="\/walkthrough\/secret-room-big-makeover"/);
  assert.match(homePage, /href="\/puzzles\/turnstile-pattern-house"/);
  assert.match(itemsPage, /href="\/puzzles\/turnstile-pattern-house"/);
  assert.match(itemsPage, /href="\/walkthrough\/secret-room-big-makeover"/);
  assert.match(clueFinder, /Big Makeover \/ Rave Room/);
  assert.match(clueFinder, /Turnstile House/);
});
