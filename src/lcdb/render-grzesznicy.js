/**
 * Dział Grzeszników (ADR 0023): galeria dwunastki (`#/grzesznicy`), strona Grzesznika
 * o stałym szkielecie (`#/postac/:slug` z rolą `grzesznik`) i strona Tożsamości (`#/tozsamosc/:slug`).
 *
 * Szkielet strony Grzesznika: Portret → Akta → Tożsamości → Podróż (podsekcja na rozdział,
 * pod każdą zwinięta lista scen) → Relacje → Pierwowzór. Kolejność i dozwolone sekcje pilnuje
 * brama `sprawdzSzkieletGrzesznika` w rejestrze; tutaj tylko je układamy.
 */

import { escapeHtml } from './markdown.js';
import { hrefDlaSlug, HREF_GRZESZNICY } from './links.js';
import {
  dajDane, dajStrone, wystapieniaStrony, listaGrzesznikow, tozsamosciGrzesznika, listaRozdzialow,
} from './data.js';
import {
  naglowekStrony, okruszki, stanPusty, ukladDwuKolumn, odmiana, historiaInterpretacjiHtml,
} from './render.js';
import { kolumnaBocznaEncji, metrykaEncji } from './render-encja.js';
import { generatorIdBoksow } from './spis-boksow.js';

const LICZEBNIKI = ['Pierwsza', 'Druga', 'Trzecia', 'Czwarta', 'Piąta', 'Szósta', 'Siódma', 'Ósma', 'Dziewiąta', 'Dziesiąta',
  'Jedenasta', 'Dwunasta', 'Trzynasta', 'Czternasta', 'Piętnasta', 'Szesnasta', 'Siedemnasta', 'Osiemnasta', 'Dziewiętnasta', 'Dwudziesta'];

/** „Pierwsza Tożsamość”, „Druga Tożsamość”… (poza słownikiem — „Tożsamość nr N”). */
export function ktoraTozsamosc(kolejnosc) {
  const l = LICZEBNIKI[(kolejnosc ?? 0) - 1];
  return l ? `${l} Tożsamość` : `Tożsamość nr ${kolejnosc}`;
}

function oznaczenieRozdzialu(r) {
  return r.oznaczenie ?? r.tytul;
}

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
function pasekGrzesznika(g, { sekcje = [], hrefStrony, aktywnaTozsamosc = null } = {}) {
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
    ${sasiedzi}
  </nav>`;
}

/** Zwinięte listy scen z udziałem postaci, pogrupowane według rozdziałów. */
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

function listaScenHtml(sceny) {
  return `<details class="sceny-rozdzialu">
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

/** Tnie HTML boksu „Podróż” na części według nagłówków `<h3>`. */
function podzielPodroz(html) {
  const czesci = String(html ?? '').split(/(?=<h3[\s>])/);
  const wstep = czesci[0]?.startsWith('<h3') ? '' : czesci.shift();
  return {
    wstep,
    podsekcje: czesci.map((c) => {
      const m = c.match(/^<h3[^>]*>([\s\S]*?)<\/h3>/);
      const tytul = m ? m[1].replace(/<[^>]+>/g, '').trim() : '';
      return { tytul, html: c };
    }),
  };
}

export function podrozHtml(strona, boks) {
  const { wstep, podsekcje } = podzielPodroz(boks?.html ?? '');
  const sceny = scenyWgRozdzialow(strona.slug);
  const rozdzialy = listaRozdzialow();
  const czesci = [];
  for (const r of rozdzialy) {
    const ozn = oznaczenieRozdzialu(r);
    const pod = podsekcje.find((p) => p.tytul === ozn);
    const sc = sceny.get(r.slug) ?? [];
    if (!pod && sc.length === 0) continue;
    const naglowekRoz = pod ? pod.html : `<h3>${escapeHtml(ozn)}</h3>`;
    czesci.push(`<div class="podroz-rozdzial">
      ${naglowekRoz}
      <p class="meta podroz-rozdzial-tytul"><a href="${hrefDlaSlug(r.slug, 'rozdzial')}">${escapeHtml(r.tytul)}</a></p>
      ${sc.length > 0 ? listaScenHtml(sc) : ''}
    </div>`);
  }
  return `${wstep ?? ''}${czesci.join('\n')}`;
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
        <span class="meta">${escapeHtml(ktoraTozsamosc(t.kolejnosc))}</span>
        <a class="karta-tytul" href="${hrefDlaSlug(t.slug, 'tozsamosc')}">${escapeHtml(t.tytul)}</a>
        ${t.streszczenie ? `<p class="karta-opis">${escapeHtml(t.streszczenie)}</p>` : ''}
      </li>`).join('\n      ')}
    </ul>`, { historia: false }));
  }

  czesci.push(boks('Podróż', podrozHtml(strona, boksy.get('Podróż')), { klasa: 'boks-podroz' }));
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
      escapeHtml(ktoraTozsamosc(strona.kolejnosc)),
      g ? `<a href="${hrefDlaSlug(g.slug, 'postac')}">${escapeHtml(g.tytul)}</a>` : '',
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

export { HREF_GRZESZNICY };
