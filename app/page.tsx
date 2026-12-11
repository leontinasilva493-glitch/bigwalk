import type { Metadata } from 'next';
import Link from 'next/link';
import { ClueFinder } from '../components/clue-finder';
import { CategoryCard, PuzzleCard } from '../components/guides';
import { JsonLd } from '../components/json-ld';
import { SectionHeading, SiteFooter, SiteHeader } from '../components/site';
import {
  guides,
  homepageDemandGuideSlugs,
  homepageDirectoryStats,
  homepageFeaturedGuideSlugs,
  site,
} from '../lib/content.mjs';
import { WalkerStack } from '../components/game-elements';

export const metadata: Metadata = {
  title: 'Big Walk Walkthrough — Hints & Puzzle Guides (2026)',
  description:
    'Stuck in Big Walk? Browse spoiler-free puzzle hints and detailed solutions by tower, item, or location, with clear route context and links to their sources.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Big Walk Walkthrough — Hints & Puzzle Guides (2026)',
    description:
      'Stuck in Big Walk? Browse spoiler-free puzzle hints and detailed solutions by tower, item, or location, with clear route context and links to their sources.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Big Walk Walkthrough — Hints & Puzzle Guides (2026)',
    description:
      'Stuck in Big Walk? Browse spoiler-free puzzle hints and detailed solutions by tower, item, or location, with clear route context and links to their sources.',
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: site.url,
  description:
    'A spoiler-conscious directory of Big Walk puzzle hints, detailed solutions, linked sources, and route context.',
};

function GuideIcon({ type }: { type: 'tower' | 'area' | 'item' | 'achievement' }) {
  const paths = {
    tower: <><path d="M7 21h10M8.5 21 10 7h4l1.5 14M9.5 12h5M8 7h8l-4-4-4 4Z" /></>,
    area: <><path d="M12 21s6-5.1 6-11a6 6 0 1 0-12 0c0 5.9 6 11 6 11Z" /><circle cx="12" cy="10" r="2" /></>,
    item: <><path d="M5 7.5 12 4l7 3.5v9L12 20l-7-3.5v-9Z" /><path d="m5 7.5 7 4 7-4M12 11.5V20" /></>,
    achievement: <><path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H4c0 3 1.8 5 4.6 5M16 6h4c0 3-1.8 5-4.6 5M12 13v5M8 21h8M9 18h6" /></>,
  };

  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>;
}

const demandSlugSet = new Set<string>(homepageDemandGuideSlugs);
const puzzleGuides = guides.filter((guide) => guide.kind === 'puzzle' && guide.indexable && !demandSlugSet.has(guide.slug));
const walkthroughGuides = guides.filter((guide) => guide.kind === 'walkthrough' && guide.indexable && !demandSlugSet.has(guide.slug));
const visualCueGuides = guides.filter((guide) => guide.kind === 'puzzle' && guide.indexable && guide.slug !== 'puzzles/peg-puzzle');
const finderItems = [
  ...guides
    .filter((guide) => guide.indexable)
    .map((guide) => ({
      slug: guide.slug,
      h1: guide.h1,
      area: guide.area,
      tower: guide.tower,
      kind: guide.kind,
      keywords: [
        guide.h1,
        guide.title,
        guide.area,
        guide.tower,
        ...(guide.aliases ?? []),
        ...(guide.visualCues ?? []),
        ...(guide.nearbyLandmarks ?? []),
      ].join(' ').toLowerCase(),
    })),
  {
    slug: 'items',
    h1: 'Big Walk All Items, Wearable Gear & Tool Locations',
    area: '8 Walkie-Talkies, Belts, Backpacks & GPS',
    tower: 'Island Gear',
    kind: 'items',
    keywords:
      'all items gear tools walkie talkie walkie-talkie belt hip bag hands free backpack big pack big help megaphone flashlight lantern flare gun gps compass whiteboard bell',
  },
  {
    slug: 'multiplayer#save-file-transfer',
    h1: 'PC & Mac Save File Location & Host Save Transfer (.sav)',
    area: 'Continue Without Original Host & Playtime',
    tower: 'Multiplayer & Saves',
    kind: 'saves',
    keywords:
      'save file location transfer save continue without host appdata locallow sav savesync backup save how long to beat playtime hours',
  },
];
const directoryStats = homepageDirectoryStats();
const featuredGuides = homepageFeaturedGuideSlugs
  .map((slug) => guides.find((guide) => guide.slug === slug))
  .filter((guide): guide is (typeof guides)[number] => Boolean(guide));
const demandGuides = homepageDemandGuideSlugs
  .map((slug) => guides.find((guide) => guide.slug === slug))
  .filter((guide): guide is (typeof guides)[number] => Boolean(guide));

const categories = [
  { label: 'Tower', description: 'Browse available tower hints.', count: `${directoryStats.puzzleEntries} puzzle entries`, icon: <GuideIcon type="tower" />, href: '/puzzles#directory-by-tower' },
  { label: 'Area', description: 'Browse route walkthroughs by landmark.', count: `${directoryStats.walkthroughEntries} routes`, icon: <GuideIcon type="area" />, href: '/walkthrough' },
  { label: 'Item', description: 'Browse visible objects and clues.', count: `${directoryStats.visualEntries} visual entries`, icon: <GuideIcon type="item" />, href: '/puzzles#visual-finder' },
  { label: 'Achievement', description: 'Browse the trophy list and linked references.', count: `${directoryStats.achievements} trophies`, icon: <GuideIcon type="achievement" />, href: '/achievements' },
];

const quickAnswers = [
  {
    label: 'Music Chair & Amphitheater',
    question: 'How do you solve the Music Chair, Amphitheater & Interrogation puzzles?',
    answer: 'For 6-microphone Sound Check (interrogation room), identify each loudest directional stand once; at the Amphitheater chair, tune your handheld radio to the headset song and hold the front button.',
    href: '/puzzles/green-chair-headphones',
  },
  {
    label: 'Black Tower Vision & Orb',
    question: 'What is the Big Walk Vision at the Black Tower and Black Orb?',
    answer: 'The one-player freeze and eye-change at Black Tower is an intentional vision clue, not a crash. Finish six rewards for the Black Key, open the western Wall, then enter the giant Black Sphere.',
    href: '/walkthrough/black-tower',
  },
  {
    label: 'Silver / White Key',
    question: 'Where does the Silver Key go in Big Walk?',
    answer: 'After filling all 15 slots (8 red + 7 purple) in the green completion building, carry the Silver / White Key to the split black sphere near spawn for Big Game.',
    href: '/walkthrough/true-ending',
  },
  {
    label: 'Crossplay & v1.6.0 Codes',
    question: 'Can I play with friends on other platforms?',
    answer: 'Yes. PS5, Steam PC, Mac App Store (2026 Mac Game of the Year), and Switch 2 crossplay together using v1.6.0 alphanumeric Join Codes.',
    href: '/multiplayer',
  },
  {
    label: 'Trophies',
    question: 'How many trophies are in Big Walk?',
    answer: '13 total on PS5: 1 Platinum, 10 Gold, and 2 Silver. Steam tracks the 12 non-Platinum objectives on the same host save.',
    href: '/achievements',
  },
  {
    label: 'Platforms',
    question: 'Is Big Walk on Xbox or Switch?',
    answer: 'It is on PS5, PC, Mac, and Nintendo Switch 2. It is not available on Xbox or the original Switch.',
    href: '/multiplayer',
  },
  {
    label: 'Interactive map',
    question: 'Where is the tower, peg landmark, or item we missed?',
    answer: 'Search and filter the spoiler-controlled island map (updated for v1.6.0 landmark colors), then track completion locally.',
    href: '/map',
  },
  {
    label: '36 Pegs / Aqueduct',
    question: 'How many pegs are in the Colored Pegboard (Aqueduct) puzzle?',
    answer: 'Collect 36 pegs (9 red, 9 yellow, 9 green, 9 blue) across high beams, outer aqueduct walls, rocks, and bushes before rearranging.',
    href: '/puzzles/colored-pegboard',
  },
];

const homepageFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: quickAnswers.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};
export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={homepageFaqJsonLd} />
      <SiteHeader />
      <main>
        <section className="home-hero" aria-labelledby="home-title">
          <div className="page-shell home-hero__inner">
            <WalkerStack />
            <p className="eyebrow">A FIELD GUIDE FOR CURIOUS WALKERS</p>
            <h1 id="home-title">Big Walk Walkthrough: Hints &amp; Puzzle Guides</h1>
            <p className="home-hero__lede">
              Browse spoiler-free hints by tower, item, or location. Detailed solutions include clear route
              checkpoints and links to the official pages, guide articles, or player discussions they use.
            </p>
            <ClueFinder items={finderItems} />
            <div className="home-path-actions" aria-label="Choose a guide path">
              <Link className="home-path-action" href="/puzzles">
                <span>Need a solution?</span>
                <strong>Find a puzzle <span aria-hidden="true">→</span></strong>
              </Link>
              <Link className="home-path-action" href="/walkthrough">
                <span>Need the next unlock?</span>
                <strong>Browse routes <span aria-hidden="true">→</span></strong>
              </Link>
              <Link className="home-path-action" href="/map">
                <span>Need a landmark?</span>
                <strong>Open the map <span aria-hidden="true">→</span></strong>
              </Link>
            </div>
            <div className="popular-links" aria-label="Featured guide links">
              <span>Featured:</span>
              {featuredGuides.map((guide) => (
                <Link href={`/${guide.slug}`} key={guide.slug}>
                  {guide.area}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="quick-answers page-shell" aria-labelledby="quick-answers-title">
          <SectionHeading kicker="QUICK ANSWERS" title="Current high-intent questions" />
          <div className="quick-answer-grid">
            {quickAnswers.map((item) => (
              <Link className="quick-answer-card" href={item.href} key={item.label}>
                <span>{item.label}</span>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="discovery-section page-shell" aria-labelledby="browse-title">
          <SectionHeading kicker="FIND YOUR WAY" title="Browse the directory" />
          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard key={category.label} {...category} />
            ))}
          </div>
        </section>

        <section className="discovery-section page-shell" aria-labelledby="puzzles-title">
          <SectionHeading kicker="PUZZLE GUIDES" title="Browse available hints" />
          <div className="puzzle-list">
            {puzzleGuides.map((guide) => (
              <PuzzleCard guide={guide} key={guide.slug} />
            ))}
          </div>
          <Link className="text-link" href="/puzzles">
            Browse the full puzzle directory
            <span aria-hidden="true"> →</span>
          </Link>
        </section>

        <section className="discovery-section page-shell" aria-labelledby="routes-title">
          <SectionHeading kicker="UNLOCK ROUTES" title="Browse available walkthroughs" />
          <div className="puzzle-list">
            {walkthroughGuides.map((guide) => <PuzzleCard guide={guide} key={guide.slug} />)}
          </div>
          <Link className="text-link" href="/walkthrough">
            Browse walkthroughs
            <span aria-hidden="true"> →</span>
          </Link>
        </section>

        <section className="discovery-section page-shell" aria-labelledby="demand-guides-title">
          <SectionHeading kicker="POPULAR LATE-GAME HELP" title="Black Tower, true ending, and peg puzzles" />
          <p className="section-intro">
            Jump directly to the dedicated late-game routes for the Black Tower vision, 100% Silver / White Key checklist,
            36-piece circular pegboard, and peninsula clue console.
          </p>
          <div className="puzzle-list">
            {demandGuides.map((guide) => <PuzzleCard guide={guide} key={guide.slug} />)}
          </div>
        </section>

        <section className="discovery-section discovery-section--tint" aria-labelledby="visual-finder-title">
          <div className="page-shell">
            <SectionHeading kicker="VISUAL FINDER" title="Start with what you can see" />
            <p className="section-intro">Match the object, sound, symbol, or coordinates on your screen to jump straight to the matching puzzle guide.</p>
            <div className="visual-cue-grid">
              {visualCueGuides.map((guide) => (
                <Link className="visual-cue-card" href={`/${guide.slug}`} key={guide.slug}>
                  <span>LOOK FOR</span>
                  <strong>{guide.visualCues.join(' + ')}</strong>
                  <small>Also called: {guide.aliases.join(', ')}</small>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="home-reference" aria-labelledby="directory-guide-title">
          <div className="page-shell home-reference__inner">
            <SectionHeading kicker="PLAY WITH CONTEXT" title="How to use this Big Walk directory" />
            <div className="home-reference__intro">
              <p>
                Big Walk is built around the conversations a group has while exploring. A useful guide should help you
                get unstuck without turning the whole island into a checklist. Start with the visible clue your group
                has, use the closest tower, area, item, or achievement entry, and open the linked sources when a
                detail can vary by version or world size. Reports that disagree stay clearly labelled until the route is confirmed.
              </p>
            </div>
            <div className="home-reference__grid">
              <article>
                <h3>1. First walk, gear &amp; co-op saves</h3>
                <p>
                  Choose a dependable host in the <Link href="/beginner-guide">Big Walk Beginner Guide</Link>,
                  check v1.6.0 Join Codes or <Link href="/multiplayer#save-file-transfer">PC/Mac host save transfer</Link> on <Link href="/multiplayer">Crossplay &amp; Platforms</Link>,
                  grab hands-free Belts &amp; Walkie-Talkies in <Link href="/items">All Items &amp; Gear</Link>,
                  then clear the <Link href="/walkthrough/crosswalk">Crosswalk drawbridge route</Link>.
                </p>
              </article>
              <article>
                <h3>2. Four colour towers &amp; transport</h3>
                <p>
                  Compare unlock order in the <Link href="/walkthrough">Walkthrough Route Center</Link> or <Link href="/map">Interactive Island Map</Link>:
                  open the <Link href="/walkthrough/red-tower-map-room">Red Tower Map Room</Link>, <Link href="/walkthrough/blue-tower-train">Blue Tower Train</Link> (and nearby <Link href="/puzzles/turnstile-pattern-house">Turnstile Pattern House</Link>),{' '}
                  <Link href="/walkthrough/green-tower-chairlift">Green Tower Chairlift</Link>, and <Link href="/walkthrough/yellow-tower-tunnels">Yellow Tower Tunnels</Link> (home to the <Link href="/walkthrough/secret-room-big-makeover">Big Makeover Salon &amp; Secret Rave Room</Link>).
                </p>
              </article>
              <article>
                <h3>3. Post-game 100% &amp; Purple Challenges</h3>
                <p>
                  After <Link href="/walkthrough/black-tower">Black Tower</Link> and the <Link href="/puzzles/black-sphere">Black Sphere finale</Link>,
                  clear <Link href="/puzzles/purple-challenges">All 7 Purple Challenges</Link>, combine 15 rewards for the{' '}
                  <Link href="/walkthrough/true-ending">True Ending White Key</Link>, and finish all <Link href="/achievements">13 Trophies &amp; Achievements</Link>.
                </p>
              </article>
            </div>
            <Link className="text-link" href="/puzzles">
              Browse all verified puzzle solutions
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
