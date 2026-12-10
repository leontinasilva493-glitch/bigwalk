import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '../../components/json-ld';
import { PrimarySources } from '../../components/primary-sources';
import { SiteFooter, SiteHeader } from '../../components/site';
import { site } from '../../lib/content.mjs';

const lastChecked = '2026-12-10';

const title = 'Big Walk Crossplay, Couch Co-op & Platforms Explained';
const description =
  'Does Big Walk have crossplay, couch co-op, or split-screen? Which platforms is it on? Cross-platform play, join codes, and platform availability - verified.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/multiplayer' },
  robots: { index: true, follow: true },
  openGraph: { url: '/multiplayer', title, description },
  twitter: { card: 'summary', title, description },
};

const platforms = [
  { platform: 'Windows PC', available: 'Yes', notes: `Steam version; full crossplay + v1.6.0 Echo Cancellation. Last checked: ${lastChecked}.` },
  { platform: 'Mac', available: 'Yes', notes: `Steam & Mac App Store (Apple 2026 Mac Game of the Year); full crossplay + v1.6.0 Echo Cancellation. Last checked: ${lastChecked}.` },
  { platform: 'PlayStation 5', available: 'Yes', notes: `PS5 version (launched on PS Plus Essential); online crossplay supported. Last checked: ${lastChecked}.` },
  { platform: 'Nintendo Switch 2', available: 'Yes', notes: `Switch 2 version; cross-platform play supported (original Switch is not supported). Last checked: ${lastChecked}.` },
  { platform: 'Original Switch', available: 'No', notes: `House House lists Nintendo Switch 2 only. Last checked: ${lastChecked}.` },
  { platform: 'Xbox', available: 'No', notes: `House House says no other platforms are planned. Last checked: ${lastChecked}.` },
];

const multiplayerFaqs = [
  {
    question: 'Is Big Walk crossplay across PS5, PC, Mac, and Nintendo Switch 2?',
    answer: 'Yes. Big Walk supports full online cross-platform play across Windows PC (Steam), Mac (Steam and Mac App Store), PlayStation 5, and Nintendo Switch 2. Make sure every player updates to v1.6.0 so the first two version numbers match, then share the session’s alphanumeric Join Code.',
  },
  {
    question: 'Can Big Walk be played split-screen or local couch co-op?',
    answer: 'No. Big Walk has no split-screen or shared-screen couch co-op mode because its puzzles rely on separate viewpoints and distance-based proximity voice chat. Players in the same home need separate devices in separate rooms (enable Echo Cancellation on Windows/Mac in v1.6.0 if voices bleed).',
  },
  {
    question: 'Why is my Big Walk Join Code using letters and numbers now?',
    answer: 'Official patch 1.6.0 updated Join Codes to an alphanumeric format (both letters and numbers) and improved networking error prompts. If a friend cannot join, verify that everyone is on version 1.6.x and entering the Session Password.',
  },
  {
    question: 'Does Big Walk have a Friend’s Pass or free guest pass?',
    answer: 'No. Unlike It Takes Two, Big Walk does not offer a Friend’s Pass — every player in your 2–12 player group must own a copy ($19.99 USD standard price on Steam, Mac App Store, PS5, or Switch 2). Groups looking for discounts can check Steam co-op bundles (such as Big Walk × PEAK), seasonal sales like the Steam Winter Sale (Dec 17, 2026 – Jan 4, 2027), or existing PS Plus Essential libraries from its debut month.',
  },
  {
    question: 'How do you fix Big Walk voice dropouts, Windows 11 freezes, or black screens?',
    answer: 'First update every player to v1.6.0 (which fixes the Windows Smart App Control crash). If everyone experiences voice dropouts or rubber-banding, have the host lower graphics settings or cap FPS — the official FAQ confirms low host framerate disrupts networking. On Windows 11, disable the conflicting inpoutx64.sys driver if the game freezes, and reinstall both x64 and x86 Microsoft Visual C++ Redistributables if loading into a session shows a black screen.',
  },
];

const sources = [
  { title: 'Big Walk FAQ', publisher: 'House House', url: 'https://bigwalk.game/faq/' },
  { title: 'Big Walk Version History (v1.6.0)', publisher: 'House House', url: 'https://bigwalk.game/history/' },
  { title: 'Does Big Walk have crossplay?', publisher: 'GamesRadar+', url: 'https://www.gamesradar.com/games/co-op/big-walk-crossplay-matchmaking/' },
  { title: 'Big Walk Platforms and Crossplay Explained', publisher: 'G2A News', url: 'https://www.g2a.com/news/features/big-walk-platforms-and-crossplay-explained/' },
  { title: 'Is Big Walk cross-play?', publisher: 'RadioTimes', url: 'https://www.radiotimes.com/technology/gaming/is-big-walk-cross-play-explained/' },
];

export default function MultiplayerPage() {
  const url = `${site.url}/multiplayer`;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Big Walk Multiplayer: Crossplay, Platforms & Co-op',
    description,
    dateModified: lastChecked,
    mainEntityOfPage: url,
    publisher: { '@type': 'Organization', name: site.name },
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
      { '@type': 'ListItem', position: 2, name: 'Multiplayer', item: url },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: multiplayerFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={breadcrumb} />
      <JsonLd data={faqJsonLd} />
      <SiteHeader active="multiplayer" />
      <main className="guide-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol><li><Link href="/">Home</Link></li><li aria-current="page">Multiplayer</li></ol>
        </nav>
        <article className="guide-article">
          <section className="guide-hero">
            <p className="guide-kicker">MULTIPLAYER GUIDE</p>
            <h1>Big Walk Multiplayer: Crossplay, Platforms & Co-op</h1>
            <p className="guide-description">{description}</p>
            <p className="guide-meta">Official FAQ / cross-platform play / couch co-op / Xbox and Switch status / Last checked: {lastChecked}</p>
          </section>

          <section className="route-overview" aria-labelledby="compatibility-table">
            <p className="hint-block__kicker">Quick compatibility table</p>
            <h2 id="compatibility-table">Where Big Walk is available</h2>
            <div className="table-wrap">
              <table className="guide-table">
                <thead><tr><th>Platform</th><th>Available?</th><th>Notes</th></tr></thead>
                <tbody>
                  {platforms.map((row) => (
                    <tr key={row.platform}>
                      <th scope="row">{row.platform}</th>
                      <td>{row.available}</td>
                      <td>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="guide-section" aria-labelledby="crossplay">
            <h2 id="crossplay">Does Big Walk Support Crossplay on PS5, PC, Mac &amp; Switch 2?</h2>
            <p>
              Yes. The official FAQ confirms cross-platform play across Windows PC (Steam), Mac (Steam and Mac App Store),
              PlayStation 5, and Nintendo Switch 2 in the same online session. Following its August 4, 2026 launch, Big Walk
              won Apple&apos;s <strong>2026 Mac Game of the Year</strong> and the <strong>Golden Joystick 2026 Critics&apos; Choice Award</strong>,
              and earned four nominations at <strong>The Game Awards 2026</strong> (<em>Best Multiplayer</em>, <em>Best Independent Game</em>,
              <em>Best Family Game</em>, and <em>Games for Impact</em>).
            </p>
            <ul className="check-list">
              <li>PS5 to PC &amp; Mac (Steam / Mac App Store): supported.</li>
              <li>PS5 to Nintendo Switch 2: supported.</li>
              <li>PC &amp; Mac to Nintendo Switch 2: supported.</li>
              <li><strong>v1.6.0 Join Codes:</strong> Cross-platform invites now use an alphanumeric Join Code (letters + numbers) plus a Session Password, and every player&apos;s first two version numbers must match (<code>1.6.x</code>).</li>
            </ul>
          </section>

          <section className="guide-section" aria-labelledby="friends-pass-pricing">
            <h2 id="friends-pass-pricing">Does Big Walk Have a Friend&apos;s Pass, Co-op Bundles, or Deals?</h2>
            <p>
              <strong>No Friend&apos;s Pass exists:</strong> every player in your 2–12 person session needs their own copy of
              Big Walk on PC, Mac, PS5, or Switch 2 (there is no guest-pass invite like <em>It Takes Two</em>, and there are
              zero in-game microtransactions or battle passes).
            </p>
            <ul className="check-list">
              <li><strong>Standard Base Price:</strong> $19.99 USD across Steam, Mac App Store, PlayStation Store, and Nintendo eShop.</li>
              <li><strong>Steam Co-op Bundles &amp; Seasonal Sales:</strong> Steam buyers can stack discounts via multi-game co-op bundles (such as the <em>Big Walk × PEAK</em> bundle and award-nominee bundles) or watch major seasonal events like the <strong>Steam Winter Sale (December 17, 2026 – January 4, 2027)</strong>.</li>
              <li><strong>PlayStation Plus Status:</strong> Big Walk debuted in the August 2026 PS Plus monthly games lineup on PS5 — players who claimed it during that window keep full crossplay access while subscribed.</li>
            </ul>
          </section>

          <section className="guide-section" aria-labelledby="couch-coop">
            <h2 id="couch-coop">Can Big Walk Be Played Split-Screen or Local Couch Co-op?</h2>
            <p>
              No shared-screen, split-screen, or single-device local couch co-op mode exists. Big Walk is built around
              separate screens and in-game proximity voice communication. If two players live in the same home, play on
              separate devices in separate rooms — and enable the <strong>Echo Cancellation</strong> setting added for
              Windows and Mac in patch <code>1.6.0</code> if room audio bleeds into microphones.
            </p>
          </section>

          <section className="guide-section" aria-labelledby="xbox">
            <h2 id="xbox">Is Big Walk on Xbox?</h2>
            <p>
              No. The current official status is that Big Walk is available on Windows, Mac, PS5, and Nintendo Switch 2,
              with no other platforms planned. No speculative Xbox release date is published here.
            </p>
          </section>

          <section className="guide-section" aria-labelledby="switch">
            <h2 id="switch">Switch vs Switch 2</h2>
            <p>
              Nintendo Switch 2 is listed as a supported platform. The original Nintendo Switch is not listed by House
              House, and current platform summaries treat it as unavailable.
            </p>
          </section>

          <section className="guide-section" aria-labelledby="players">
            <h2 id="players">Player Count, Matchmaking &amp; How to Find Players (LFG)</h2>
            <p>
              Big Walk is for organized online groups (2–12 players), with host worlds scaled to 2-player, 3-player, or
              4+ minimum regular attendance. Because there is no public matchmaking queue, players find groups through
              the official Big Walk Discord, Steam Discussions, or the pinned <code>r/BigWalk</code> LFG thread, then
              share a private Join Code only after confirming everyone is on the same game version.
            </p>
            <figure className="guide-locator">
              <Image
                src="/images/editorial/big-walk-find-players-lfg-guide.webp"
                width={1536}
                height={1024}
                alt="Editorial field illustration of Big Walk co-op walkers coordinating an online group session"
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <figcaption>
                <span>Match your host world size (2-player, 3-player, or 4+) to regular group attendance before sharing a v1.6.0 alphanumeric Join Code.</span>
              </figcaption>
            </figure>
          </section>

          <section className="guide-section" aria-labelledby="hosting">
            <h2 id="hosting">Hosting &amp; Saves (v1.6.0 Backup Protection)</h2>
            <p>
              The host keeps the save and world progress. When the group continues, that same host must launch the saved
              world again and share the new alphanumeric Join Code; official sources do not support transferring a host
              save to another player, though patch <code>1.6.0</code> automatically falls back to backup saves on Windows
              and Mac in more corrupted-file cases.
            </p>
          </section>

          <section className="guide-section" aria-labelledby="troubleshooting">
            <h2 id="troubleshooting">Official v1.6.0 PC &amp; Network Troubleshooting</h2>
            <ul className="check-list">
              <li><strong>Host Low FPS Causes Group Voice Dropouts:</strong> The official House House FAQ notes that if the host runs at a low graphics framerate, every connected player can suffer erratic movement and voice cutouts. Have the host lower quality settings, enable Frame Rate Limit / half-rate Vsync, or switch hosting on a new walk to a faster machine.</li>
              <li><strong>Windows Smart App Control Crash:</strong> Fixed in official patch <code>1.6.0</code> — update via Steam before launching.</li>
              <li><strong>Windows 11 <code>inpoutx64.sys</code> Freezes or Stutter:</strong> Official FAQ advisory confirms an August 2026 Windows 11 update causes freezes or crashes when the legacy <code>inpoutx64.sys</code> driver is active; disable that driver if affected.</li>
              <li><strong>Black Screen Loading Into a Session (Windows):</strong> After verifying GPU drivers, reinstall both the latest <code>x64</code> and <code>x86</code> Microsoft Visual C++ Redistributable packages as instructed by the official FAQ.</li>
            </ul>
          </section>

          <section className="route-overview" aria-labelledby="multiplayer-faq">
            <p className="hint-block__kicker">FREQUENTLY ASKED QUESTIONS</p>
            <h2 id="multiplayer-faq">Crossplay, split-screen &amp; v1.6.0 Join Code FAQ</h2>
            {multiplayerFaqs.map((faq) => (
              <div key={faq.question} style={{ marginBottom: '1rem' }}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </section>

          <section className="related-guides" aria-labelledby="multiplayer-related">
            <h2 id="multiplayer-related">Related guides</h2>
            <ul>
              <li><Link href="/beginner-guide">Beginner guide: host setup &amp; world size</Link></li>
              <li><Link href="/walkthrough/crosswalk">Crosswalk opening route</Link></li>
              <li><Link href="/walkthrough">Walkthrough route center: Red, Blue, Green &amp; Yellow Towers</Link></li>
              <li><Link href="/map">Interactive island map &amp; landmark checklist</Link></li>
              <li><Link href="/puzzles">All puzzle solutions &amp; hints</Link></li>
              <li><Link href="/puzzles/purple-challenges">All 7 post-game Purple Challenges</Link></li>
              <li><Link href="/achievements">Trophy &amp; achievement checklist</Link></li>
            </ul>
          </section>
          <PrimarySources sources={sources} headingId="multiplayer-primary-sources-heading" />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
