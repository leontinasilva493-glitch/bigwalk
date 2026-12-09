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

  // Official v1.6.0 multiplayer additions & split-screen H2
  assert.match(multiplayerPage, /Echo Cancellation/i);
  assert.match(multiplayerPage, /Split-Screen or Local Couch Co-op/i);
  assert.match(multiplayerPage, /2026 Mac Game of the Year/i);

  // Total indexable guides count unchanged (no thin page inflation)
  assert.equal(guides.filter((entry) => entry.indexable).length, 15);
});
