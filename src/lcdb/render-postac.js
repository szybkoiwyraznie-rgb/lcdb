/**
 * Strona postaci spoza dwunastki Grzeszników (ADR 0024): Dante, Vergilius, Charon, Yuri,
 * Pantera, Lew, Wilk i każda następna postać.
 *
 * Szkielet jak u Grzesznika (ADR 0023): Portret → W skrócie (metryka) → Podróż (podsekcja
 * na rozdział, pod każdą zwinięta lista scen) → Relacje → W notatkach Dantego → Imię.
 * Kolejność i dozwolone sekcje pilnuje brama `sprawdzSzkieletPostaci` w rejestrze.
 */

import { escapeHtml } from './markdown.js';
import { hrefDlaSlug, hrefListy } from './links.js';
import {
  naglowekStrony, okruszki, ukladDwuKolumn, nazwaTypu, nazwaRodzaju, historiaInterpretacjiHtml,
} from './render.js';
import { kolumnaBocznaEncji, metrykaEncji } from './render-encja.js';
import { podrozHtml } from './render-grzesznicy.js';
import { generatorIdBoksow, spisBoksowHtml } from './spis-boksow.js';

/** Strona postaci o stałym szkielecie (ADR 0024). */
export function renderPostac(strona) {
  const href = hrefDlaSlug(strona.slug, 'postac');
  const naglowek = naglowekStrony({
    tytul: strona.tytul,
    meta: [
      escapeHtml(strona.rola ? nazwaRodzaju(strona.rola) : nazwaTypu('postac')),
      strona.tytul_kr ? `<span lang="ko">${escapeHtml(strona.tytul_kr)}</span>` : '',
      strona.tytul_en ? escapeHtml(strona.tytul_en) : '',
    ].filter(Boolean).join(' · '),
    sciezka: okruszki([
      { etykieta: nazwaTypu('postac', true), href: hrefListy('postac') },
      { etykieta: strona.tytul },
    ]),
  });

  const boksyKarty = new Map((strona.boksy ?? []).map((b) => [b.tytul, b]));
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
  if (boksyKarty.has('Portret')) czesci.push(sekcja('Portret', boksyKarty.get('Portret').html, { klasa: 'boks-portret' }));
  const metryka = metrykaEncji(strona);
  if (metryka) czesci.push(sekcja('W skrócie', metryka, { historia: false }));
  czesci.push(sekcja('Podróż', podrozHtml(strona, boksyKarty.get('Podróż')), { klasa: 'boks-podroz' }));
  for (const tytul of ['Relacje', 'W notatkach Dantego', 'Imię']) {
    if (boksyKarty.has(tytul)) czesci.push(sekcja(tytul, boksyKarty.get(tytul).html));
  }

  const boczna = kolumnaBocznaEncji(strona, spisBoksowHtml(spis, href));
  return `${naglowek}${ukladDwuKolumn(czesci.join('\n'), boczna)}`;
}
