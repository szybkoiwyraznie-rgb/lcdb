/**
 * Podróż postaci (ADR 0023, 0024, 0028).
 *
 * Na karcie postaci boks „Podróż” to spis rozdziałów: przy każdym zajawka, odsyłacz do podstrony
 * i zwinięta lista scen. Całą Podróż w jednym rozdziale czyta się na podstronie
 * `#/postac/<slug>/<slug-rozdziału>`, z nawigacją do sąsiednich rozdziałów i powrotem do karty.
 */

import { escapeHtml } from './markdown.js';
import { hrefDlaSlug, hrefListy, hrefPodrozy, HREF_GRZESZNICY } from './links.js';
import { dajDane, dajStrone, wystapieniaStrony, listaRozdzialow } from './data.js';
import {
  naglowekStrony, okruszki, ukladDwuKolumn, nieZnalesc, nazwaTypu, odmiana,
} from './render.js';
import { kolumnaBocznaEncji } from './render-encja.js';
import { czyGrzesznik } from './registry.js';
import { podzielPodroz, zajawkaPodrozy, liczbaAkapitow } from './podroz.js';

export function oznaczenieRozdzialu(r) {
  return r.oznaczenie ?? r.tytul;
}

/** Sceny z udziałem postaci, pogrupowane według rozdziałów. */
function scenyWgRozdzialow(slug) {
  const dane = dajDane();
  const wynik = new Map();
  for (const sc of wystapieniaStrony(slug)) {
    const roz = dane.strony[sc.epizod]?.rozdzial ?? null;
    if (!wynik.has(roz)) wynik.set(roz, []);
    wynik.get(roz).push(sc);
  }
  return wynik;
}

function listaScenHtml(sceny, { otwarta = false } = {}) {
  return `<details class="sceny-rozdzialu"${otwarta ? ' open' : ''}>
    <summary>Sceny z udziałem — ${sceny.length}</summary>
    <ol class="lista-scen-zrodlowa">
      ${sceny.map((sc) => `<li>
        <span class="scena-nr">${escapeHtml(sc.numer_sceny ?? String(sc.kolejnosc))}</span>
        <div>
          <a href="${hrefDlaSlug(sc.slug, 'scena')}"><strong>${escapeHtml(sc.tytul)}</strong></a>
          ${sc.streszczenie ? `<p class="meta">${escapeHtml(sc.streszczenie)}</p>` : ''}
        </div>
      </li>`).join('\n      ')}
    </ol>
  </details>`;
}

/** Etapy walk postaci wymienionych w zestawieniach; bez tworzenia osobnej karty przeciwnika. */
function listaEtapowWalkiHtml(starcia) {
  const strony = dajDane().strony;
  return `<details class="sceny-rozdzialu">
    <summary>Etapy walki — ${starcia.length}</summary>
    <ol class="lista-scen-zrodlowa">
      ${starcia.map((st) => {
        const epizod = st.epizod ? strony[st.epizod] : null;
        const nazwa = epizod
          ? `<a href="${hrefDlaSlug(epizod.slug, 'epizod')}"><strong>${escapeHtml(epizod.tytul)}</strong></a>`
          : `<strong>Etap ${escapeHtml(st.etap)}</strong>`;
        const ciosy = (st.ciosy ?? []).length > 0
          ? `<p class="meta">Ciosy: ${st.ciosy.map(escapeHtml).join(', ')}</p>`
          : '';
        return `<li>
          <span class="scena-nr">${escapeHtml(st.etap)}</span>
          <div>${nazwa}${ciosy}</div>
        </li>`;
      }).join('\n      ')}
    </ol>
  </details>`;
}

/** Rozdziały, w których postać ma Podróż, sceny albo starcia — w kolejności opowieści. */
export function rozdzialyPostaci(strona) {
  const boks = (strona.boksy ?? []).find((b) => b.tytul === 'Podróż');
  const { wstep, podsekcje } = podzielPodroz(boks?.html ?? '');
  const sceny = scenyWgRozdzialow(strona.slug);
  const wynik = [];
  for (const r of listaRozdzialow()) {
    const ozn = oznaczenieRozdzialu(r);
    const pod = podsekcje.find((p) => p.tytul === ozn) ?? null;
    const sc = sceny.get(r.slug) ?? [];
    const starcia = (strona.starcia ?? []).filter((st) => st.rozdzial === r.slug);
    if (!pod && sc.length === 0 && starcia.length === 0) continue;
    wynik.push({ rozdzial: r, oznaczenie: ozn, pod, sceny: sc, starcia });
  }
  return { wstep, rozdzialy: wynik };
}

/** Wnętrze boksu „Podróż” na karcie postaci: spis rozdziałów z zajawkami. */
export function podrozHtml(strona) {
  const { wstep, rozdzialy } = rozdzialyPostaci(strona);
  const czesci = rozdzialy.map(({ rozdzial: r, oznaczenie, pod, sceny, starcia }) => {
    const href = hrefPodrozy(strona.slug, r.slug);
    const akapity = pod ? liczbaAkapitow(pod.tresc) : 0;
    const zajawka = pod ? zajawkaPodrozy(pod.tresc) : '';
    return `<div class="podroz-rozdzial">
      <h3>${pod ? `<a href="${href}">${escapeHtml(oznaczenie)}</a>` : escapeHtml(oznaczenie)}</h3>
      <p class="meta podroz-rozdzial-tytul"><a href="${hrefDlaSlug(r.slug, 'rozdzial')}">${escapeHtml(r.tytul)}</a></p>
      ${zajawka ? `<p class="podroz-zajawka">${escapeHtml(zajawka)}</p>` : ''}
      ${pod ? `<p class="podroz-dalej"><a href="${href}">Cała Podróż: ${escapeHtml(oznaczenie)} →</a> <span class="meta">${akapity} ${odmiana(akapity, ['akapit', 'akapity', 'akapitów'])}</span></p>` : ''}
      ${starcia.length > 0 ? listaEtapowWalkiHtml(starcia) : ''}
      ${sceny.length > 0 ? listaScenHtml(sceny) : ''}
    </div>`;
  });
  return `${wstep ?? ''}${czesci.join('\n')}`;
}

/**
 * Podstrona Podróży w jednym rozdziale.
 * @param {object} strona karta postaci (z ciałem)
 * @param {string} slugRozdzialu
 * @param {{pasek?: string}} opcje pasek Grzesznika składa wywołujący (render-grzesznicy)
 */
export function renderPodrozRozdzialu(strona, slugRozdzialu, { pasek = '' } = {}) {
  const r = dajStrone(slugRozdzialu);
  if (!strona || strona.typ !== 'postac' || !r || r.typ !== 'rozdzial') {
    return nieZnalesc(`postac/${strona?.slug ?? ''}/${slugRozdzialu}`);
  }
  const { rozdzialy } = rozdzialyPostaci(strona);
  const i = rozdzialy.findIndex((x) => x.rozdzial.slug === r.slug);
  if (i < 0) return nieZnalesc(`postac/${strona.slug}/${slugRozdzialu}`);
  const biezacy = rozdzialy[i];
  const hrefKarty = hrefDlaSlug(strona.slug, 'postac');
  const grzesznik = czyGrzesznik(strona);

  const naglowek = naglowekStrony({
    tytul: `${strona.tytul} — ${biezacy.oznaczenie}`,
    meta: `Podróż · <a href="${hrefDlaSlug(r.slug, 'rozdzial')}">${escapeHtml(r.tytul)}</a>`,
    sciezka: okruszki([
      grzesznik
        ? { etykieta: 'Grzesznicy', href: HREF_GRZESZNICY }
        : { etykieta: nazwaTypu('postac', true), href: hrefListy('postac') },
      { etykieta: strona.tytul, href: hrefKarty },
      { etykieta: `Podróż: ${biezacy.oznaczenie}` },
    ]),
  });

  const zPodroza = rozdzialy.filter((x) => x.pod);
  const j = zPodroza.indexOf(biezacy);
  const poprz = j > 0 ? zPodroza[j - 1] : null;
  const nast = j >= 0 && j < zPodroza.length - 1 ? zPodroza[j + 1] : null;
  const nawigacja = `<nav class="podroz-nawigacja boks" aria-label="Rozdziały Podróży">
    ${poprz ? `<a href="${hrefPodrozy(strona.slug, poprz.rozdzial.slug)}" rel="prev">← ${escapeHtml(poprz.oznaczenie)}</a>` : '<span></span>'}
    <a href="${hrefKarty}#boks-podroz">cała karta: ${escapeHtml(strona.tytul)}</a>
    ${nast ? `<a href="${hrefPodrozy(strona.slug, nast.rozdzial.slug)}" rel="next">${escapeHtml(nast.oznaczenie)} →</a>` : '<span></span>'}
  </nav>`;

  const tresc = biezacy.pod
    ? biezacy.pod.tresc
    : `<p class="meta">Opowieść nie dopisała jeszcze Podróży w tym rozdziale. Poniżej sceny z udziałem postaci.</p>`;
  const boks = `<section class="boks boks-podroz" id="podroz">
    <h2>Podróż — ${escapeHtml(biezacy.oznaczenie)}</h2>
    ${tresc}
    ${biezacy.starcia.length > 0 ? listaEtapowWalkiHtml(biezacy.starcia) : ''}
    ${biezacy.sceny.length > 0 ? listaScenHtml(biezacy.sceny, { otwarta: !biezacy.pod }) : ''}
  </section>`;

  return `${naglowek}${ukladDwuKolumn(`${pasek}${boks}${nawigacja}`, kolumnaBocznaEncji(strona, ''))}`;
}
