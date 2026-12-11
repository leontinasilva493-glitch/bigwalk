import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '../../components/json-ld';
import { PrimarySources } from '../../components/primary-sources';
import { SiteFooter, SiteHeader } from '../../components/site';
import { site } from '../../lib/content.mjs';
import {
  islandItems,
  itemFaqs,
  itemsPageMeta,
  itemSources,
  walkieTalkieZones,
} from '../../lib/items-content.mjs';

export const metadata: Metadata = {
  title: { absolute: itemsPageMeta.title },
  description: itemsPageMeta.description,
  alternates: { canonical: '/items' },
  robots: { index: true, follow: true },
  openGraph: {
    url: '/items',
    title: itemsPageMeta.title,
    description: itemsPageMeta.description,
  },
  twitter: {
    card: 'summary',
    title: itemsPageMeta.title,
    description: itemsPageMeta.description,
  },
};

export default function ItemsPage() {
  const url = `${site.url}/items`;
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: itemsPageMeta.h1,
    description: itemsPageMeta.description,
    url,
    dateModified: itemsPageMeta.updated,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: islandItems.length,
      itemListElement: islandItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        description: item.coOpUse,
        url: `${url}#item-${item.id}`,
      })),
    },
  };
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: itemsPageMeta.h1,
    description: itemsPageMeta.description,
    datePublished: '2026-12-10',
    dateModified: itemsPageMeta.updated,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: site.name, url: site.url },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
      { '@type': 'ListItem', position: 2, name: 'Items & Gear', item: url },
    ],
  };
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: itemFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <>
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={faqJsonLd} />
      <SiteHeader active="items" />
      <main className="guide-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">Items &amp; Gear</li>
          </ol>
        </nav>

        <article className="guide-article">
          <header id="guide-top" className="guide-hero">
            <p className="guide-kicker">ISLAND GEAR · WEARABLES · COMMUNICATION TOOLS</p>
            <h1>{itemsPageMeta.h1}</h1>
            <p className="guide-description">{itemsPageMeta.description}</p>
            <p className="guide-meta">8 min read · Updated {itemsPageMeta.updated} · Checked against Big Walk v1.6.0</p>
          </header>

          <nav id="guide-start" className="guide-toc" aria-label="On this page">
            <p>On this page</p>
            <a href="#carry-rules-heading">Carry rules</a>
            <a href="#all-items-heading">All items table</a>
            <a href="#hands-free-heading">Hands-free Belt trick</a>
            <a href="#walkie-zones-heading">8 Walkie-Talkie zones</a>
            <a href="#recovery-heading">Lost item recovery</a>
            <a href="#faq-heading">FAQ</a>
            <a href="#items-sources-heading">Sources</a>
          </nav>

          <section id="carry-rules" className="route-overview" aria-labelledby="carry-rules-heading">
            <p className="hint-block__kicker">QUICK ANSWER &amp; INVENTORY RULES</p>
            <h2 id="carry-rules-heading">How carrying, Backpacks, and Belts work in Big Walk</h2>
            <p>
              Big Walk has no floating inventory menu: by default, each walker can hold <strong>only one active item in their hands</strong> at a time. To carry puzzle gourds, oversized tower keys, or heavy balls without losing long-range radio contact, visit any <strong>blue circular wearable-equipment building</strong> and have a teammate place a <strong>Backpack</strong> (<code>Big Pack</code> trophy) and a <strong>Belt / Hip Bag</strong> (<code>Big Help</code> trophy) onto your character.
            </p>
            <ul className="compact-facts">
              <li><strong>Hands-free radio secret:</strong> A teammate can clip an active Walkie-Talkie onto your Belt so you keep full-island voice/text comms with both hands free.</li>
              <li><strong>Turnstile warning:</strong> Walking through revolving turnstiles strips carried handheld items — park spare tools outside before entering.</li>
              <li><strong>v1.5.1–1.6.0 updates:</strong> Megaphones project voices farther, stowed Whiteboards no longer break shadows, and dynamic flashlight/lantern shaders are stabilized.</li>
            </ul>
          </section>

          <section id="all-items" className="guide-section" aria-labelledby="all-items-heading">
            <p className="hint-block__kicker">COMPLETE GEAR REFERENCE</p>
            <h2 id="all-items-heading">Every Big Walk Item, Wearable &amp; Co-op Tool</h2>
            <p>
              Use this directory to check where each tool spawns, how it interacts with the single-hand carry limit, and which official v1.5.1 or v1.6.0 behaviour applies.
            </p>
            <div className="route-recovery__table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th>Item / Gear</th>
                    <th>Slot Rule</th>
                    <th>Where to Find It</th>
                    <th>Co-op Use &amp; v1.6.0 Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {islandItems.map((item) => (
                    <tr key={item.id} id={`item-${item.id}`}>
                      <th scope="row">
                        {item.name}
                        <br />
                        <span className="evidence-label">{item.category}</span>
                      </th>
                      <td>{item.slotRule}</td>
                      <td>{item.whereToFind}</td>
                      <td>
                        {item.coOpUse} <strong>Patch note:</strong> {item.patchNote}{' '}
                        <Link href={item.relatedHref}>{item.relatedLabel} →</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="route-recovery__mobile-list">
              {islandItems.map((item) => (
                <details className="route-recovery__mobile-card" key={item.id}>
                  <summary>{item.name}</summary>
                  <p><strong>Category:</strong> {item.category} · {item.slotRule}</p>
                  <p><strong>Where to find:</strong> {item.whereToFind}</p>
                  <p><strong>Co-op use:</strong> {item.coOpUse}</p>
                  <p><strong>v1.6.0 note:</strong> {item.patchNote}</p>
                  <p><Link href={item.relatedHref}>{item.relatedLabel} →</Link></p>
                </details>
              ))}
            </div>
          </section>

          <section id="hands-free" className="verification-panel" aria-labelledby="hands-free-heading">
            <p className="hint-block__kicker">BEST CO-OP GEAR COMBO</p>
            <h2 id="hands-free-heading">How to set up hands-free Walkie-Talkies + pop Big Pack &amp; Big Help</h2>
            <p>
              You cannot equip wearable items onto your own walker. Complete this 60-second partner setup before splitting across the island for <Link href="/puzzles/peg-puzzle">Forget-Me-Not pegs</Link> or <Link href="/puzzles/4166-1899-coordinates">4166, 1899 coordinates</Link>:
            </p>
            <ol className="solution-steps">
              <li>
                <span>01</span>
                <div>
                  <h3>Enter a blue circular wearable-equipment building together</h3>
                  <p>Look for the round blue utility structures near the Opening Beach hub, central trail crossroads, or directly opposite the Yellow Tower rockface tunnel gate.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Equip each other’s Backpack and Belt</h3>
                  <p>Pick up a Backpack and place it onto your teammate’s back (unlocks <strong>Big Pack</strong>), then pick up a Belt / Hip Bag and attach it to their hip (unlocks <strong>Big Help</strong>). Have your partner repeat both steps on you.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Take a matched pair from any Walkie-Talkie dock</h3>
                  <p>Pull both transceivers from the same charging stand so your units share an active channel, and test voice or text transmission while standing a few steps apart.</p>
                </div>
              </li>
              <li>
                <span>04</span>
                <div>
                  <h3>Mount the switched-on Walkie-Talkie onto your partner’s Belt</h3>
                  <p>Have your teammate clip your active Walkie-Talkie onto your Belt slot. You can now haul two-handed puzzle pieces, shape oversized tower keys, or push the <Link href="/puzzles/heavy-ball">Heavy Ball</Link> while speaking across unlimited distance.</p>
                </div>
              </li>
            </ol>
          </section>

          <section id="walkie-zones" className="guide-section" aria-labelledby="walkie-zones-heading">
            <p className="hint-block__kicker">REGIONAL GEAR SPAWNS</p>
            <h2 id="walkie-zones-heading">Walkie-Talkie Docks &amp; Blue Wearable Buildings by Island Sector</h2>
            <p>
              Player mapping tracks <strong>8 paired Walkie-Talkie stations</strong> across five major sectors. Match your nearest tower or transport hub below, or track visited stations on the <Link href="/map">Interactive Island Map</Link>:
            </p>
            <div className="route-recovery__table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th>Island Sector</th>
                    <th>Visible Landmarks</th>
                    <th>Gear &amp; Utility Spawns</th>
                  </tr>
                </thead>
                <tbody>
                  {walkieTalkieZones.map((entry) => (
                    <tr key={entry.zone}>
                      <th scope="row">{entry.zone}</th>
                      <td>{entry.landmarks}</td>
                      <td>
                        {entry.gearFound} <Link href={entry.href}>{entry.linkLabel} →</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="route-recovery__mobile-list">
              {walkieTalkieZones.map((entry) => (
                <details className="route-recovery__mobile-card" key={entry.zone}>
                  <summary>{entry.zone}</summary>
                  <p><strong>Landmarks:</strong> {entry.landmarks}</p>
                  <p><strong>Gear spawns:</strong> {entry.gearFound}</p>
                  <p><Link href={entry.href}>{entry.linkLabel} →</Link></p>
                </details>
              ))}
            </div>
          </section>

          <section id="recovery" className="answer-first-recovery" aria-labelledby="recovery-heading">
            <p className="hint-block__kicker">RECOVER LOST OR CLIPPED GEAR</p>
            <h2 id="recovery-heading">If a tool or puzzle prop disappears</h2>
            <div className="route-recovery__table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Problem</th>
                    <th>What to do in v1.6.0</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Handheld item vanished entering a building</th>
                    <td>Check outside the revolving turnstile entrance. Turnstile puzzle buildings (such as <Link href="/puzzles/turnstile-pattern-house">Turnstile Pattern House</Link>) automatically strip carried handheld gear so rooms must be solved via Belt-clipped radios, windows, and callouts.</td>
                  </tr>
                  <tr>
                    <th scope="row">A drawn peg, sign, or gourd wedged under a deck or rock</th>
                    <td>Crouch and use First Person Arm Movement (added in patch <code>1.6.0</code>) to angle your reach. If physics lodged an essential prop completely out of bounds, have the host reload the saved session so loose items reset.</td>
                  </tr>
                  <tr>
                    <th scope="row">A teammate disconnected while holding a key or peg</th>
                    <td>Update every player to <code>v1.6.0</code>. Patch <code>1.5.1</code> fixed disconnected players dropping drawn dowel pegs on the wrong side of walls; inspect the source challenge room, both sides of the wall, and Lost &amp; Found.</td>
                  </tr>
                  <tr>
                    <th scope="row">Voice sounds echoed or faint over Walkie-Talkies</th>
                    <td>Open Audio Settings: use the separate category volume sliders (<code>v1.5.1</code>) to raise voice volume over ambience, and turn on <strong>Echo Cancellation</strong> (<code>v1.6.0</code> on Windows/Mac) if nearby speakers bleed into mics.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="faq" className="route-overview" aria-labelledby="faq-heading">
            <p className="hint-block__kicker">FREQUENTLY ASKED QUESTIONS</p>
            <h2 id="faq-heading">Big Walk Items, Walkie-Talkies &amp; Wearable Gear FAQ</h2>
            {itemFaqs.map((faq) => (
              <div key={faq.question} style={{ marginBottom: '1rem' }}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </section>

          <section className="related-guides" aria-labelledby="items-related-heading">
            <h2 id="items-related-heading">Related guides</h2>
            <ul>
              <li><Link href="/map">Interactive Island Map: track towers, transport &amp; puzzle landmarks</Link></li>
              <li><Link href="/puzzles/peg-puzzle">Forget-Me-Not Peg Puzzle: cross-island clue carrying strategy</Link></li>
              <li><Link href="/walkthrough/red-tower-map-room">Red Tower Map Room: unlock the Portable Map &amp; Compass</Link></li>
              <li><Link href="/walkthrough/radio-channels">All 7 Radio Channels: handheld music radio frequencies</Link></li>
              <li><Link href="/puzzles/turnstile-pattern-house">Turnstile Pattern House: park handheld tools &amp; solve the symbol relay</Link></li>
              <li><Link href="/walkthrough/secret-room-big-makeover">Secret Room (Rave Room) &amp; Big Makeover: underground tunnel salon route</Link></li>
              <li><Link href="/achievements">Trophy &amp; Achievement Guide: Big Pack, Big Help &amp; Platinum roadmap</Link></li>
              <li><Link href="/multiplayer#save-file-transfer">Multiplayer &amp; Save Transfer: continue without the original PC host</Link></li>
            </ul>
          </section>

          <PrimarySources sources={[...itemSources]} headingId="items-sources-heading" />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
