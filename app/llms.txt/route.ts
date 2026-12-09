import { guides, site, siteSections } from '../../lib/content.mjs';
import { currentVersion } from '../../lib/updates-content.mjs';

export const dynamic = 'force-static';

export async function GET() {
  const indexablePuzzles = guides.filter((g) => g.kind === 'puzzle' && g.indexable);
  const indexableWalkthroughs = guides.filter((g) => g.kind === 'walkthrough' && g.indexable);
  const indexableHubs = siteSections.filter((s) => s.indexable);

  const lines = [
    `# ${site.name}`,
    '',
    `> Independent spoiler-aware puzzle solutions, co-op tower walkthroughs, interactive landmark map, and co-op mechanics for Big Walk by House House and Panic (Windows PC, Mac via Steam & Mac App Store, PS5, Nintendo Switch 2; latest tracked version ${currentVersion.version}, checked ${currentVersion.checkedAt}).`,
    '',
    '## Official Game Facts, Pricing & 2026 Awards Snapshot',
    `- Release Date & Developer: Released August 4, 2026; developed by House House (Untitled Goose Game) and published by Panic.`,
    `- Platforms & Crossplay: Windows PC (Steam), Mac (Steam & Mac App Store), PlayStation 5, and Nintendo Switch 2 with full 2–12 player online crossplay via alphanumeric v${currentVersion.version} Join Codes + Session Passwords (not on Xbox or original Switch; no single-player or split-screen mode).`,
    `- Pricing & Friend's Pass: $19.99 USD standard base price; no Friend's Pass or guest pass (each player needs a copy; debuted on PS Plus monthly lineup on PS5; Steam offers co-op bundles such as Big Walk × PEAK and seasonal discounts including the Steam Winter Sale Dec 17, 2026 – Jan 4, 2027).`,
    `- Latest Patch Highlights (v1.6.0 / v1.5.1): Alphanumeric Join Codes, Windows/Mac Echo Cancellation, First Person Arm Movement, two corrected in-game map landmark colors, stronger backup-save recovery, separate audio category volume sliders, longer megaphone reach, and fixes for disconnected-player pegs and pre-1.4.9 challenge resets.`,
    `- 2026 Major Awards: Winner of Apple App Store Awards 2026 Mac Game of the Year; Winner of Golden Joystick Awards 2026 Critics' Choice Award; nominated in 4 categories at The Game Awards 2026 (Best Multiplayer, Best Independent Game, Best Family Game, Games for Impact).`,
    '',
    '## Core Hubs & Tools',
    `- [Big Walk Walkthrough Home](${site.url}/): Quick puzzle finder by visual clue, tower, item, or coordinates.`,
    `- [Interactive Map & Completion Checklist](${site.url}/map): Searchable island map for towers, puzzles, radio stations, and 100% completion tracking.`,
    `- [All Big Walk Puzzles Directory](${site.url}/puzzles): Visual clue directory and Map Room marker legend.`,
    ...indexableHubs.map((hub) => `- [${hub.h1}](${site.url}/${hub.slug}): ${hub.description}`),
    '',
    '## Puzzle Solutions',
    ...indexablePuzzles.map((g) => `- [${g.h1}](${site.url}/${g.slug}): ${g.description}`),
    '',
    '## Tower Routes & Endgame Walkthroughs',
    ...indexableWalkthroughs.map((g) => `- [${g.h1}](${site.url}/${g.slug}): ${g.description}`),
    '',
    '## Policies & Contact',
    `- [Privacy Policy](${site.url}/privacy)`,
    `- [Terms of Use](${site.url}/terms)`,
    `- [Contact & Corrections](${site.url}/contact)`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
