/**
 * Dział Grzeszników (ADR 0023): galeria dwunastki (`#/grzesznicy`), strona Grzesznika
 * o stałym szkielecie (`#/postac/:slug` z rolą `grzesznik`) i strona Tożsamości (`#/tozsamosc/:slug`).
 *
 * Szkielet strony Grzesznika: Portret → Akta → Tożsamości → Podróż (spis rozdziałów z zajawkami,
 * całość rozdziału na podstronie — ADR 0028) → Relacje → Pierwowzór. Kolejność i dozwolone sekcje pilnuje
 * brama `sprawdzSzkieletGrzesznika` w rejestrze; tutaj tylko je układamy.
 */

import { escapeHtml } from './markdown.js';
import { hrefDlaSlug, hrefListy, HREF_GRZESZNICY } from './links.js';
import {
  dajStrone, wystapieniaStrony, listaGrzesznikow, tozsamosciGrzesznika, egoGrzesznika,
} from './data.js';
import {
  naglowekStrony, okruszki, stanPusty, ukladDwuKolumn, odmiana, historiaInterpretacjiHtml,
} from './render.js';
import { kolumnaBocznaEncji, metrykaEncji } from './render-encja.js';
import { generatorIdBoksow } from './spis-boksow.js';
import { podrozHtml } from './render-podroz.js';

/**
 * Tożsamość nie ma numeru porządkowego: liczebnik z katalogu gier jest daną meta (LESSONS 2.14,
 * właściciel 2026-12-07), a `kolejnosc` służy tylko porządkowaniu listy.
 */
export const ETYKIETA_TOZSAMOSCI = 'Tożsamość';
export const ETYKIETA_EGO = 'E.G.O';

/** Galeria Grzeszników w kolejności numerów: pierwowzór i Tożsamości przy każdym. */
export function renderGrzesznicy() {
  const grzesznicy = listaGrzesznikow();
  const naglowek = naglowekStrony({
    tytul: 'Grzesznicy',
    opis: 'Dwanaścioro, z którymi Kierownik przemierza Piekło — w kolejności, w jakiej przedstawiają ich akta. Przy każdym: literacki pierwowzór i Tożsamości, które dotąd przybrał.',
    meta: `${grzesznicy.length} ${odmiana(grzesznicy.length, ['Grzesznik', 'Grzesznicy', 'Grzeszników'])}`,
    sciezka: okruszki([{ etykieta: 'Grzesznicy' }]),
  });
  if (grzesznicy.length === 0) {
    return `${naglowek}${stanPusty('Żaden Grzesznik nie pojawił się jeszcze w opowieści.')}`;
  }
  const karty = `<ul class="galeria-grzesznikow">
    ${grzesznicy.map((g) => {
      const tozs = tozsamosciGrzesznika(g.slug);
      const sceny = wystapieniaStrony(g.slug).length;
      return `<li class="karta-grzesznika boks">
        <span class="grzesznik-nr" aria-label="Grzesznik nr ${escapeHtml(String(g.numer_grzesznika ?? ''))}">${escapeHtml(String(g.numer_grzesznika ?? '—'))}</span>
        <div class="karta-grzesznika-tresc">
          <a class="karta-tytul" href="${hrefDlaSlug(g.slug, 'postac')}">${escapeHtml(g.tytul)}</a>
          ${g.pierwowzor ? `<p class="meta grzesznik-pierwowzor">${escapeHtml(g.pierwowzor)}</p>` : ''}
          ${g.streszczenie ? `<p class="karta-opis">${escapeHtml(g.streszczenie)}</p>` : ''}
          <ul class="chipy grzesznik-tozsamosci">
            ${tozs.map((t) => `<li><a class="chip chip-tozsamosc" href="${hrefDlaSlug(t.slug, 'tozsamosc')}">${escapeHtml(t.tytul)}</a></li>`).join('')}
          </ul>
          <p class="meta">${sceny} ${odmiana(sceny, ['scena', 'sceny', 'scen'])}${tozs.length > 0 ? ` · ${tozs.length} ${odmiana(tozs.length, ['Tożsamość', 'Tożsamości', 'Tożsamości'])}` : ''}</p>
        </div>
      </li>`;
    }).join('\n    ')}
  </ul>`;
  return `${naglowek}${karty}`;
}

/** Pasek Grzesznika: skróty sekcji, jego Tożsamości, poprzedni i następny Grzesznik. */
export function pasekGrzesznika(g, { sekcje = [], hrefStrony, aktywnaTozsamosc = null, aktywneEgo = null } = {}) {
  const lista = listaGrzesznikow();
  const i = lista.findIndex((x) => x.slug === g.slug);
  const poprz = i > 0 ? lista[i - 1] : lista.at(-1);
  const nast = i >= 0 && i < lista.length - 1 ? lista[i + 1] : lista[0];
  const tozs = tozsamosciGrzesznika(g.slug);
  const skroty = sekcje.length > 0
    ? `<ol class="pasek-grzesznika-sekcje">${sekcje.map((s) => `<li><a href="${escapeHtml(hrefStrony)}#${escapeHtml(s.id)}" data-cel="${escapeHtml(s.id)}">${escapeHtml(s.tytul)}</a></li>`).join('')}</ol>`
    : `<a class="pasek-grzesznika-powrot" href="${hrefDlaSlug(g.slug, 'postac')}">← ${escapeHtml(g.tytul)}</a>`;
  const tozsHtml = tozs.length > 0
    ? `<div class="pasek-grzesznika-tozsamosci"><span class="filtr-etykieta">Tożsamości:</span> ${tozs.map((t) => (t.slug === aktywnaTozsamosc
      ? `<span class="chip chip-tozsamosc aktywny" aria-current="page">${escapeHtml(t.tytul)}</span>`
      : `<a class="chip chip-tozsamosc" href="${hrefDlaSlug(t.slug, 'tozsamosc')}">${escapeHtml(t.tytul)}</a>`)).join(' ')}</div>`
    : '';
  const ega = egoGrzesznika(g.slug);
  const egoHtml = ega.length > 0
    ? `<div class="pasek-grzesznika-tozsamosci"><span class="filtr-etykieta">E.G.O:</span> ${ega.map((t) => (t.slug === aktywneEgo
      ? `<span class="chip chip-tozsamosc aktywny" aria-current="page">${escapeHtml(t.tytul)}</span>`
      : `<a class="chip chip-tozsamosc" href="${hrefDlaSlug(t.slug, 'ego')}">${escapeHtml(t.tytul)}</a>`)).join(' ')}</div>`
    : '';
  const sasiedzi = lista.length > 1
    ? `<div class="pasek-grzesznika-sasiedzi">
        <a href="${hrefDlaSlug(poprz.slug, 'postac')}" rel="prev">← ${escapeHtml(poprz.tytul)}</a>
        <a href="${HREF_GRZESZNICY}">wszyscy Grzesznicy</a>
        <a href="${hrefDlaSlug(nast.slug, 'postac')}" rel="next">${escapeHtml(nast.tytul)} →</a>
      </div>`
    : '';
  return `<nav class="pasek-grzesznika boks" aria-label="Nawigacja Grzesznika">
    ${skroty}
    ${tozsHtml}
    ${egoHtml}
    ${sasiedzi}
  </nav>`;
}

/** Strona Grzesznika o stałym szkielecie (ADR 0023). */
export function renderGrzesznik(strona) {
  const href = hrefDlaSlug(strona.slug, 'postac');
  const naglowek = naglowekStrony({
    tytul: strona.tytul,
    meta: [
      `Grzesznik nr ${escapeHtml(String(strona.numer_grzesznika ?? '—'))}`,
      strona.tytul_kr ? `<span lang="ko">${escapeHtml(strona.tytul_kr)}</span>` : '',
      strona.tytul_en ? escapeHtml(strona.tytul_en) : '',
    ].filter(Boolean).join(' · '),
    sciezka: okruszki([
      { etykieta: 'Grzesznicy', href: HREF_GRZESZNICY },
      { etykieta: strona.tytul },
    ]),
  });

  const boksy = new Map((strona.boksy ?? []).map((b) => [b.tytul, b]));
  const dajId = generatorIdBoksow();
  const sekcje = [];
  const boks = (tytul, wnetrze, { klasa = '', historia = true } = {}) => {
    const id = dajId(tytul);
    sekcje.push({ id, tytul });
    return `<section class="boks${klasa ? ` ${klasa}` : ''}" id="${escapeHtml(id)}">
      <h2>${escapeHtml(tytul)}</h2>
      ${wnetrze}
      ${historia ? historiaInterpretacjiHtml(strona, tytul) : ''}
    </section>`;
  };

  const czesci = [];
  if (boksy.has('Portret')) czesci.push(boks('Portret', boksy.get('Portret').html, { klasa: 'boks-portret' }));

  const akta = boksy.get('Akta Grzesznika');
  czesci.push(boks('Akta', `${metrykaEncji(strona)}${akta ? `${akta.html}${historiaInterpretacjiHtml(strona, 'Akta Grzesznika')}` : ''}`, { historia: false }));

  const tozs = tozsamosciGrzesznika(strona.slug);
  if (tozs.length > 0) {
    czesci.push(boks('Tożsamości', `<ul class="galeria-tozsamosci">
      ${tozs.map((t) => `<li class="karta-tozsamosci">
        <a class="karta-tytul" href="${hrefDlaSlug(t.slug, 'tozsamosc')}">${escapeHtml(t.tytul)}</a>
        ${t.streszczenie ? `<p class="karta-opis">${escapeHtml(t.streszczenie)}</p>` : ''}
      </li>`).join('\n      ')}
    </ul>`, { historia: false }));
  }

  const ega = egoGrzesznika(strona.slug);
  if (ega.length > 0) {
    czesci.push(boks('E.G.O', `<ul class="galeria-tozsamosci">
      ${ega.map((t) => `<li class="karta-tozsamosci">
        <a class="karta-tytul" href="${hrefDlaSlug(t.slug, 'ego')}">${escapeHtml(t.tytul)}</a>
        <span class="chip">Typ: ${escapeHtml(t.typ_ego)}</span>
        ${t.streszczenie ? `<p class="karta-opis">${escapeHtml(t.streszczenie)}</p>` : ''}
      </li>`).join('\n      ')}
    </ul>`, { historia: false }));
  }

  czesci.push(boks('Podróż', podrozHtml(strona), { klasa: 'boks-podroz' }));
  if (boksy.has('Relacje')) czesci.push(boks('Relacje', boksy.get('Relacje').html));
  if (boksy.has('Pierwowzór')) czesci.push(boks('Pierwowzór', boksy.get('Pierwowzór').html));

  const pasek = pasekGrzesznika(strona, { sekcje, hrefStrony: href });
  const boczna = kolumnaBocznaEncji(strona, '');
  return `${naglowek}${ukladDwuKolumn(`${pasek}${czesci.join('\n')}`, boczna)}`;
}

/** Strona jednej Tożsamości: opis, słowa, a nad nimi pasek jej Grzesznika. */
export function renderTozsamosc(strona) {
  const g = dajStrone(strona.grzesznik);
  const href = hrefDlaSlug(strona.slug, 'tozsamosc');
  const naglowek = naglowekStrony({
    tytul: strona.tytul,
    meta: [
      ETYKIETA_TOZSAMOSCI,
      g ? `<a href="${hrefDlaSlug(g.slug, 'postac')}">${escapeHtml(g.tytul)}</a>` : '',
      strona.przypisanie ? escapeHtml(strona.przypisanie) : '',
      ...(strona.tagi_karty ?? []).map((tag) => `<a class="chip chip-tag" href="${hrefListy(strona.typ)}?tagi_karty=${encodeURIComponent(tag)}">${escapeHtml(tag)}</a>`),
    ].filter(Boolean).join(' · '),
    sciezka: okruszki([
      { etykieta: 'Grzesznicy', href: HREF_GRZESZNICY },
      ...(g ? [{ etykieta: g.tytul, href: hrefDlaSlug(g.slug, 'postac') }] : []),
      { etykieta: strona.tytul },
    ]),
  });
  const dajId = generatorIdBoksow();
  const boksyHtml = (strona.boksy ?? []).map((b) => {
    const id = b.tytul ? dajId(b.tytul) : null;
    return `<section class="boks"${id ? ` id="${escapeHtml(id)}"` : ''}>
      ${b.tytul ? `<h2>${escapeHtml(b.tytul)}</h2>` : ''}
      ${b.html}
      ${b.tytul ? historiaInterpretacjiHtml(strona, b.tytul) : ''}
    </section>`;
  }).join('\n');
  const pasek = g ? pasekGrzesznika(g, { hrefStrony: href, aktywnaTozsamosc: strona.slug }) : '';
  return `${naglowek}${ukladDwuKolumn(`${pasek}${boksyHtml}`, kolumnaBocznaEncji(strona, ''))}`;
}

/** Strona jednego E.G.O: opis i kwestie, nad nimi pasek jego Grzesznika. */
export function renderEgo(strona) {
  const g = dajStrone(strona.grzesznik);
  const href = hrefDlaSlug(strona.slug, 'ego');
  const naglowek = naglowekStrony({
    tytul: strona.tytul,
    meta: [
      ETYKIETA_EGO,
      `Typ: <a href="${hrefListy('ego')}?typ_ego=${encodeURIComponent(strona.typ_ego)}">${escapeHtml(strona.typ_ego)}</a>`,
      g ? `<a href="${hrefDlaSlug(g.slug, 'postac')}">${escapeHtml(g.tytul)}</a>` : '',
      strona.przypisanie ? escapeHtml(strona.przypisanie) : '',
      ...(strona.tagi_karty ?? []).map((tag) => `<a class="chip chip-tag" href="${hrefListy(strona.typ)}?tagi_karty=${encodeURIComponent(tag)}">${escapeHtml(tag)}</a>`),
    ].filter(Boolean).join(' · '),
    sciezka: okruszki([
      { etykieta: 'E.G.O', href: hrefListy('ego') },
      ...(g ? [{ etykieta: g.tytul, href: hrefDlaSlug(g.slug, 'postac') }] : []),
      { etykieta: strona.tytul },
    ]),
  });
  const dajId = generatorIdBoksow();
  const boksyHtml = (strona.boksy ?? []).map((b) => {
    const id = b.tytul ? dajId(b.tytul) : null;
    return `<section class="boks"${id ? ` id="${escapeHtml(id)}"` : ''}>
      ${b.tytul ? `<h2>${escapeHtml(b.tytul)}</h2>` : ''}
      ${b.html}
      ${b.tytul ? historiaInterpretacjiHtml(strona, b.tytul) : ''}
    </section>`;
  }).join('\n');
  const pasek = g ? pasekGrzesznika(g, { hrefStrony: href, aktywneEgo: strona.slug }) : '';
  return `${naglowek}${ukladDwuKolumn(`${pasek}${boksyHtml}`, kolumnaBocznaEncji(strona, ''))}`;
}

export { HREF_GRZESZNICY };
