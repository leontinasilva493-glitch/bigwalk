export const currentVersion = Object.freeze({
  version: '1.6.0',
  checkedAt: '2026-12-09',
  pagePublishedAt: '2026-08-25',
  officialUrl: 'https://bigwalk.game/history/',
  faqUrl: 'https://bigwalk.game/faq/',
  summary: 'The newest official entry is 1.6.0, introducing alphanumeric Join Codes, Windows/Mac Echo Cancellation, First Person Arm Movement, map landmark color fixes, and stronger backup-save recovery.',
  directAnswer: 'As checked on December 9, 2026, House House lists Big Walk 1.6.0 as the newest official version. The official history does not publish a release date for 1.6.0 or 1.5.1, so no exact calendar day is invented here. Version 1.6.0 updates Join Codes to use both letters and numbers, adds Echo Cancellation on Windows and Mac, and fixes two map landmark colors plus backup-save fallback.',
  conditions: [
    'Version 1.6.0 updates Join Codes to combine letters and numbers and adds Echo Cancellation (Windows + Mac) plus First Person Arm Movement.',
    'Version 1.5.1 fixes disconnected-player dowels/pegs clipping behind walls and pre-1.4.9 saves resetting completed challenges.',
    'The official FAQ says the first two version numbers must match, so 1.5.x and 1.6.x players cannot join one another until everyone updates to 1.6.0.',
  ],
});

export const updates = Object.freeze([
  {
    version: '1.6.0',
    releaseDate: null,
    label: 'Alphanumeric Join Codes, Echo Cancellation, and map fixes',
    official: true,
    changes: [
      'Join Codes now use both letters and numbers.',
      'Fixes rare networking connection issues, improves error/warning messages, and fixes a Windows Smart App Control crash.',
      'Adds First Person Arm Movement, Windows/Mac Echo Cancellation, and fallback button prompt glyphs for unrecognized gamepads.',
      'Fixes two landmarks that had incorrect colors on the in-game map and orients night-sky stars accurately to the Southern Hemisphere sky.',
      'Fixes a closed-door red indicator light not illuminating and fixes a misaligned collider on a challenge-skipping button panel.',
      'Makes corrupted saves fall back to backup saves in more cases on Windows and Mac, and closes a Lost & Found server-restart skip.',
    ],
    playerImpact: 'Every player in a crossplay group must update to 1.6.x so the first two version numbers match and alphanumeric Join Codes work.',
  },
  {
    version: '1.5.1',
    releaseDate: null,
    label: 'Audio sliders, older-save challenge fix, and dowel wall-clip fix',
    official: true,
    changes: [
      'Adds separate volume sliders for individual audio categories and extends the reach of the voice-amplifying megaphone.',
      'Fixes pre-1.4.9 saves where a completed challenge could reset itself and block completion.',
      'Fixes a disconnecting player causing a drawn dowel/peg item to end up on the wrong side of a wall.',
      'Clarifies slow-connection vs unstable-connection warnings, fixes confetti launchers not firing, and fixes CJK font rendering limits.',
    ],
    playerImpact: 'Crucial for 100% completion and peg-retrieval puzzles if a player disconnected while holding a clue peg.',
  },
  {
    version: '1.5.0',
    releaseDate: null,
    label: 'Missing tree collision',
    official: true,
    changes: [
      'Fixes one patch of trees that was missing collision.',
    ],
    playerImpact: 'Update before comparing collision behavior around tree patches. The official note lists no new island, puzzle, or progression content.',
  },
  {
    version: '1.4.10',
    releaseDate: '2026-08-21',
    label: 'Connection and voice stability',
    official: true,
    changes: [
      'Improves network connection and stability.',
      'Fixes a server that could stop responding after a player disconnects.',
      'Adds more specific network failure messages and host/join warnings.',
      'Makes player voices less likely to cut out or stop working.',
      'Adjusts locator-item audio and fixes the start of the flare-item sound effect.',
    ],
    playerImpact: 'Install this version before diagnosing repeat disconnects or voice dropouts. Copy any new warning or exact error message before contacting support.',
  },
  {
    version: '1.4.9',
    releaseDate: '2026-08-20',
    label: 'Passwords, display settings, and save protection',
    official: true,
    changes: [
      'Requires a Session Password when starting a game.',
      'Adds Invert Look X, Frame Rate Limit, and half-rate Vsync options.',
      'Enables Vsync by default and improves save-data protection.',
      'Fixes repeated-completion, wall clipping, turnstile, collider, and carried-player disconnect cases.',
    ],
    playerImpact: 'A host who cannot start a session should set a password first. Groups returning to an older save should update before repeating a challenge that appeared completed.',
  },
  {
    version: '1.4.8',
    releaseDate: '2026-08-07',
    label: 'Quiet voice normalization',
    official: true,
    changes: [
      'Fixes loading failures caused by gamepads with unusual names.',
      'Normalizes voice input so unusually quiet microphones sound closer to the intended level.',
    ],
    playerImpact: 'This patch raises quiet input; it does not remove Big Walk’s intentional distance-based voice falloff.',
  },
  {
    version: '1.4.7',
    releaseDate: '2026-08-04',
    label: 'Launch connection fixes',
    official: true,
    changes: [
      'Improves connection and moderation warnings.',
      'Improves host stability and the friends-game browser.',
      'Fixes very short passwords when an on-screen keyboard is used.',
    ],
    playerImpact: 'This is historical launch context. Update to 1.6.0 instead of treating 1.4.7 workarounds as current.',
  },
]);

export const updateSources = Object.freeze([
  { title: 'Big Walk Version History', publisher: 'House House and Panic', url: 'https://bigwalk.game/history/', purpose: 'Official changelog and current version order through 1.6.0.' },
  { title: 'Big Walk FAQ', publisher: 'House House and Panic', url: 'https://bigwalk.game/faq/', purpose: 'Official version compatibility, hosting, connection, audio, and support checks.' },
  { title: 'Version 1.4.8 — Fixes for quiet voices', publisher: 'House House on Steam', url: 'https://store.steampowered.com/news/app/1478500/view/689765153413005645', purpose: 'Official dated announcement for the first post-release voice patch.' },
]);
