import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '../../components/json-ld';
import { MapExplorer } from '../../components/map-explorer';
import { PrimarySources } from '../../components/primary-sources';
import { SiteFooter, SiteHeader } from '../../components/site';
import { site } from '../../lib/content.mjs';
import { mapCategories, mapPoints, mapSources } from '../../lib/map-content.mjs';

const title = 'Big Walk Interactive Map — Towers, Puzzles & Checklist';
const description = 'Use a searchable Big Walk schematic map to filter towers, puzzles, transport, items, and ending locations, open guides with linked sources, and track completion locally.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/map' },
  robots: { index: true, follow: true },
  openGraph: { url: '/map', title, description },
  twitter: { card: 'summary', title, description },
};

export default function MapPage() {
  const url = `${site.url}/map`;
  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url,
    dateModified: '2026-12-09',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: mapPoints.length,
      itemListElement: mapPoints.map((point, index) => ({ '@type': 'ListItem', position: index + 1, name: point.name, item: `${site.url}${point.href}` })),
    },
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
      { '@type': 'ListItem', position: 2, name: 'Map', item: url },
    ],
  };

  return (
    <>
      <JsonLd data={collection} />
      <JsonLd data={breadcrumb} />
      <SiteHeader active="map" />
      <main className="map-page">
        <nav className="breadcrumbs page-shell" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li aria-current="page">Interactive Map</li></ol></nav>
        <header className="map-hero page-shell">
          <p className="guide-kicker">TOWERS · PUZZLES · TRANSPORT · CHECKLIST</p>
          <h1>Big Walk Interactive Map</h1>
          <p>{description}</p>
          <div className="map-hero__notice"><strong>Spoiler-first choice:</strong> ending markers are hidden by default. This is an original schematic guide map, not the in-game terrain image and not a pixel-accurate replacement for getting lost with friends.</div>
        </header>

        <div className="page-shell"><MapExplorer points={mapPoints} categories={mapCategories} /></div>

        <section className="map-notes page-shell" aria-labelledby="map-room-markers-heading">
          <div>
            <p className="hint-block__kicker">READ THE IN-GAME MAP (v1.6.0 UPDATED)</p>
            <h2 id="map-room-markers-heading">Map Room markers &amp; Forget-Me-Not peg landmarks</h2>
            <p>Current player reports say a small blue flag marks a completed puzzle, while a tilted marker without the flag can mean the reward was collected but not yet deposited (note: patch <code>1.6.0</code> also corrected two landmarks that previously displayed wrong colors on the in-game map). Looking specifically for cross-island Forget-Me-Not pegs? Jump straight to the <Link href="/puzzles/peg-puzzle#peg-locations">Forget-Me-Not Peg Locations &amp; Island Landmark Table</Link>.</p>
          </div>
          <div>
            <p className="hint-block__kicker">WHEN TO USE THIS MAP</p>
            <h2>Keep first-session discovery intact</h2>
            <p>Community feedback repeatedly recommends natural exploration for a first walk (patch <code>1.6.0</code> even aligns the night-sky stars accurately to the real-life Southern Hemisphere sky for compass-free night orientation). The map is most useful when a group is backtracking, missing one object, planning a short session, or auditing 100% completion.</p>
          </div>
        </section>

        <PrimarySources sources={mapSources} headingId="map-primary-sources-heading" className="guide-sources page-shell" />
      </main>
      <SiteFooter />
    </>
  );
}
