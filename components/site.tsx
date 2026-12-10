import Link from 'next/link';
import type { ReactNode } from 'react';
import { LanternWalker } from './game-elements';

const navigation = [
  { href: '/puzzles', label: 'Puzzles', key: 'puzzles' },
  { href: '/walkthrough', label: 'Walkthroughs', key: 'walkthrough' },
  { href: '/map', label: 'Map', key: 'map' },
  { href: '/achievements', label: 'Achievements', key: 'achievements' },
  { href: '/multiplayer', label: 'Multiplayer', key: 'multiplayer' },
] as const;

const secondaryNavigation = [
  { href: '/items', label: 'Items & Gear', key: 'items' },
  { href: '/puzzles/peg-puzzle', label: 'Forget-Me-Not Puzzle', key: 'forget-me-not' },
  { href: '/puzzles/green-chair-headphones', label: 'Music Chair & Headphones', key: 'music-chair' },
  { href: '/walkthrough/true-ending', label: 'True Ending & Silver Key', key: 'true-ending' },
  { href: '/walkthrough/radio-channels', label: 'All Radio Channels', key: 'radio-channels' },
  { href: '/puzzles/purple-challenges', label: 'Purple Challenges', key: 'purple-challenges' },
  { href: '/beginner-guide', label: 'Beginner Guide', key: 'beginner' },
] as const;

type NavigationKey = (typeof navigation)[number]['key'] | (typeof secondaryNavigation)[number]['key'];

function MountainMark() {
  return (
    <svg aria-hidden="true" className="site-mark" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 22 7.2-11.6 4.2 6.3 3.3-5.5L25 22" />
      <path d="M3 22h22" />
    </svg>
  );
}

function NavigationLinks({ active, items = navigation }: { active?: NavigationKey; items?: typeof navigation | typeof secondaryNavigation }) {
  return items.map((item) => (
    <Link href={item.href} key={item.key} aria-current={active === item.key ? 'page' : undefined}>
      {item.label}
    </Link>
  ));
}

export function SiteHeader({ active }: { active?: NavigationKey }) {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary navigation">
        <Link className="site-brand" href="/">
          <MountainMark />
          <span>Big Walk Walkthrough</span>
        </Link>
        <div className="site-nav-links">
          <NavigationLinks active={active} />
          <details className="site-nav-more">
            <summary aria-label="More guides">More</summary>
            <div className="site-nav-more-panel"><NavigationLinks active={active} items={secondaryNavigation} /></div>
          </details>
        </div>
        <details className="mobile-nav">
          <summary aria-label="Open navigation"><span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" /></summary>
          <div className="mobile-nav-panel">
            <NavigationLinks active={active} />
            <NavigationLinks active={active} items={secondaryNavigation} />
          </div>
        </details>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="site-footer__brand">Big Walk Walkthrough</p>
        <p>Independent fan guide - not affiliated with the developers.</p>
      </div>
      <div className="site-footer__links">
        <Link href="/puzzles">Puzzles</Link>
        <Link href="/walkthrough">Walkthroughs</Link>
        <Link href="/map">Map</Link>
        <Link href="/items">Items &amp; Gear</Link>
        <Link href="/achievements">Achievements</Link>
        <Link href="/multiplayer">Multiplayer</Link>
        <Link href="/beginner-guide">Beginner Guide</Link>
        <Link href="/puzzles/peg-puzzle">Forget-Me-Not</Link>
        <Link href="/puzzles/green-chair-headphones">Music Chair</Link>
        <Link href="/walkthrough/true-ending">True Ending</Link>
        <Link href="/walkthrough/radio-channels">Radio Channels</Link>
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/terms">Terms of Use</Link>
        <Link href="/contact">Contact</Link>
      </div>
      <p className="site-footer__official">
        Official game information: <a href="https://bigwalk.game/" target="_blank" rel="noreferrer">Big Walk by House House</a>.
      </p>
      <LanternWalker />
    </footer>
  );
}

export function SectionHeading({ kicker, title }: { kicker?: string; title: ReactNode }) {
  return <div className="section-heading">{kicker ? <p className="section-eyebrow">{kicker}</p> : null}<h2>{title}</h2></div>;
}
