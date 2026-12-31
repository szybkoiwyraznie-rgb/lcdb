/**
 * Strona przeciwnika i Anomalii (ADR 0026): `#/przeciwnik/:slug`, `#/anomalia/:slug`.
 *
 * Szkielet: Opis → W skrócie (metryka i nazwy ciosów z zestawień) → Ciosy → Starcia
 * (podsekcja na rozdział, pod każdą lista etapów z zestawień) → Nazwa.
 * Kolejność i dozwolone sekcje pilnuje brama `sprawdzSzkieletPrzeciwnika` w rejestrze,
 * a listę etapów (`strona.starcia`) wylicza build z archiwów `…-przeciwnicy.md`.
 */

import { escapeHtml } from './markdown.js';
import { hrefDlaSlug, hrefListy } from './links.js';
import { dajDane, listaRozdzialow } from './data.js';
import {
  naglowekStrony, okruszki, ukladDwuKolumn, nazwaTypu, historiaInterpretacjiHtml, odmiana,
} from './render.js';
import { kolumnaBocznaEncji, metrykaEncji } from './render-encja.js';
import { generatorIdBoksow, spisBoksowHtml } from './spis-boksow.js';

/** Nazwy ciosów ze wszystkich starć, bez powtórzeń, w kolejności pierwszego użycia. */
export function ciosyPrzeciwnika(strona) {
  const ciosy = [];
  for (const st of strona.starcia ?? []) for (const c of st.ciosy ?? []) if (!ciosy.includes(c)) ciosy.push(c);
  return ciosy;
}

function etykietaEtapu(st) {
  const rozdzial = st.rozdzial ? dajDane().strony[st.rozdzial] : null;
  const nazwa = rozdzial ? `<a href="${hrefDlaSlug(rozdzial.slug, 'rozdzial')}"><strong>${escapeHtml(rozdzial.tytul)}</strong></a>` : '';
  return `<span class="scena-nr">${escapeHtml(st.etap)}</span>
          <div>
            ${nazwa || `<strong>Etap ${escapeHtml(st.etap)}</strong>`}
            ${(st.ciosy ?? []).length > 0 ? `<p class="meta">Ciosy: ${st.ciosy.map(escapeHtml).join(', ')}</p>` : ''}
          </div>`;
}

function listaEtapowHtml(starcia) {
  return `<details class="sceny-rozdzialu">
    <summary>Etapy z zestawień — ${starcia.length}</summary>
    <ol class="lista-scen-zrodlowa">
      ${starcia.map((st) => `<li>${etykietaEtapu(st)}</li>`).join('\n      ')}
    </ol>
  </details>`;
}

/** Tnie HTML boksu na część wstępną i podsekcje według nagłówków `<h3>`. */
function podzielNaPodsekcje(html) {
  const czesci = String(html ?? '').split(/(?=<h3[\s>])/);
  const wstep = czesci[0]?.startsWith('<h3') ? '' : czesci.shift();
  return {
    wstep,
    podsekcje: czesci.map((c) => {
      const m = c.match(/^<h3[^>]*>([\s\S]*?)<\/h3>/);
      return { tytul: m ? m[1].replace(/<[^>]+>/g, '').trim() : '', html: c };
    }),
  };
}

/** Boks „Starcia”: opowieść według rozdziałów, pod każdym rozdziałem etapy z zestawień. */
export function starciaHtml(strona, boks) {
  const { wstep, podsekcje } = podzielNaPodsekcje(boks?.html ?? '');
  const czesci = [];
  for (const r of listaRozdzialow()) {
    const ozn = r.oznaczenie ?? r.tytul;
    const pod = podsekcje.find((p) => p.tytul === ozn);
    const starcia = (strona.starcia ?? []).filter((st) => st.rozdzial === r.slug);
    if (!pod && starcia.length === 0) continue;
    czesci.push(`<div class="podroz-rozdzial">
      ${pod ? pod.html : `<h3>${escapeHtml(ozn)}</h3>`}
      <p class="meta podroz-rozdzial-tytul"><a href="${hrefDlaSlug(r.slug, 'rozdzial')}">${escapeHtml(r.tytul)}</a></p>
      ${starcia.length > 0 ? listaEtapowHtml(starcia) : ''}
    </div>`);
  }
  return `${wstep ?? ''}${czesci.join('\n')}`;
}

function metrykaPrzeciwnika(strona) {
  const pola = [];
  const starcia = strona.starcia ?? [];
  const pierwsze = starcia[0];
  const rozdzial = pierwsze?.rozdzial ? dajDane().strony[pierwsze.rozdzial] : null;
  if (rozdzial) pola.push(['Pierwsze starcie', `<a href="${hrefDlaSlug(rozdzial.slug, 'rozdzial')}">${escapeHtml(rozdzial.tytul)}</a> (etap ${escapeHtml(pierwsze.etap)})`]);
  if (starcia.length > 0) pola.push(['Walczy w', `${starcia.length} ${odmiana(starcia.length, ['etapie', 'etapach', 'etapach'])}`]);
  const ciosy = ciosyPrzeciwnika(strona);
  if (ciosy.length > 0) pola.push(['Ciosy', ciosy.map(escapeHtml).join(', ')]);
  const wiersze = pola.map(([e, w]) => `<div class="metryka-wiersz"><dt>${e}</dt><dd>${w}</dd></div>`).join('\n    ');
  const ogolna = metrykaEncji(strona);
  if (!wiersze) return ogolna;
  return ogolna
    ? ogolna.replace(/<\/dl>\s*$/, `  ${wiersze}\n  </dl>`)
    : `<dl class="metryka">\n    ${wiersze}\n  </dl>`;
}

/** Strona przeciwnika albo Anomalii o stałym szkielecie (ADR 0026). */
export function renderPrzeciwnik(strona) {
  const href = hrefDlaSlug(strona.slug, strona.typ);
  const naglowek = naglowekStrony({
    tytul: strona.tytul,
    meta: [
      escapeHtml(nazwaTypu(strona.typ)),
      strona.tytul_kr ? `<span lang="ko">${escapeHtml(strona.tytul_kr)}</span>` : '',
      strona.tytul_en ? escapeHtml(strona.tytul_en) : '',
    ].filter(Boolean).join(' · '),
    sciezka: okruszki([
      { etykieta: nazwaTypu(strona.typ, true), href: hrefListy(strona.typ) },
      { etykieta: strona.tytul },
    ]),
  });

  const boksy = new Map((strona.boksy ?? []).map((b) => [b.tytul, b]));
  const dajId = generatorIdBoksow();
  const spis = [];
  const sekcja = (tytul, wnetrze, { klasa = '', historia = true } = {}) => {
    const id = dajId(tytul);
    spis.push({ id, tytul });
    return `<section class="boks${klasa ? ` ${klasa}` : ''}" id="${escapeHtml(id)}">
      <h2>${escapeHtml(tytul)}</h2>
      ${wnetrze}
      ${historia ? historiaInterpretacjiHtml(strona, tytul) : ''}
    </section>`;
  };

  const czesci = [];
  if (boksy.has('Opis')) czesci.push(sekcja('Opis', boksy.get('Opis').html, { klasa: 'boks-portret' }));
  const metryka = metrykaPrzeciwnika(strona);
  if (metryka) czesci.push(sekcja('W skrócie', metryka, { historia: false }));
  if (boksy.has('Ciosy')) czesci.push(sekcja('Ciosy', boksy.get('Ciosy').html));
  if (boksy.has('Starcia')) czesci.push(sekcja('Starcia', starciaHtml(strona, boksy.get('Starcia')), { klasa: 'boks-podroz' }));
  if (boksy.has('W Światach Lustrzanych')) czesci.push(sekcja('W Światach Lustrzanych', boksy.get('W Światach Lustrzanych').html));
  if (boksy.has('Nazwa')) czesci.push(sekcja('Nazwa', boksy.get('Nazwa').html));

  const boczna = kolumnaBocznaEncji(strona, spisBoksowHtml(spis, href));
  return `${naglowek}${ukladDwuKolumn(czesci.join('\n'), boczna)}`;
}
