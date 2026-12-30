/**
 * Widok chronologii opowieści (`#/chronologia`).
 *
 * Rozdziały (Prolog, Pieśni, Interludia, Krótkie opowieści) mieszczą sceny w porządku,
 * w jakim wybrzmiały (ADR 0045: epizodu nie ma — scena leży bezpośrednio w rozdziale).
 */

import { escapeHtml } from './markdown.js';
import { hrefDlaSlug } from './links.js';
import {
  listaRozdzialow, scenyRozdzialu, wszystkieSceny, ostatniaScena, dajDane,
} from './data.js';
import { naglowekStrony, okruszki, stanPusty, odmiana } from './render.js';

export function renderChronologia() {
  const rozdzialy = listaRozdzialow();
  const sceny = wszystkieSceny();
  const ostatnia = ostatniaScena();
  const dane = dajDane();

  const metaCzesci = [
    `${rozdzialy.length} ${odmiana(rozdzialy.length, ['rozdział', 'rozdziały', 'rozdziałów'])}`,
    `${sceny.length} ${odmiana(sceny.length, ['scena', 'sceny', 'scen'])}`,
    ostatnia ? `ostatnie wydarzenie: <a href="${hrefDlaSlug(ostatnia.slug, 'scena')}">${escapeHtml(ostatnia.tytul)}</a>` : '',
  ].filter(Boolean).join(' · ');

  const naglowek = naglowekStrony({
    tytul: 'Chronologia podróży',
    opis: 'Droga przez Miasto ułożona dokładnie tak, jak odsłaniały się kolejne wydarzenia.',
    meta: metaCzesci,
    sciezka: okruszki([{ etykieta: 'Chronologia' }]),
  });

  if (rozdzialy.length === 0) {
    return `${naglowek}${stanPusty('Podróż jeszcze się nie zaczęła.', 'Pierwsze wydarzenia pojawią się wraz z otwarciem opowieści.')}`;
  }

  const drzewo = rozdzialy.map((r, idxR) => {
    const sceneRozdzialu = scenyRozdzialu(r.slug);
    const otwartyR = idxR === rozdzialy.length - 1 ? ' open' : '';
    const oznaczenie = r.oznaczenie ? `<span class="rozdzial-oznaczenie">${escapeHtml(r.oznaczenie)}</span> ` : '';
    const czasAkcji = r.czas_akcji ? ` · <span class="mono">${escapeHtml(r.czas_akcji)}</span>` : '';
    const dzielnice = (r.dzielnice ?? [])
      .map((d) => dane.strony[d]?.tytul)
      .filter(Boolean)
      .map(escapeHtml)
      .join(', ');

    const listaScen = sceneRozdzialu.length > 0
      ? `<ol class="chrono-sceny">
          ${sceneRozdzialu.map((sc) => {
            const czyOstatnia = ostatnia && sc.slug === ostatnia.slug;
            return `<li class="chrono-scena${czyOstatnia ? ' chrono-ostatnia' : ''}">
              <span class="scena-nr">${escapeHtml(sc.numer_sceny ?? String(sc.kolejnosc))}</span>
              <div class="chrono-scena-cialo">
                <a class="chrono-scena-tytul" href="${hrefDlaSlug(sc.slug, 'scena')}">${escapeHtml(sc.tytul)}</a>
                ${czyOstatnia ? '<span class="znaczek-granica">dotąd opowiedziane</span>' : ''}
                ${sc.streszczenie ? `<p class="chrono-scena-opis">${escapeHtml(sc.streszczenie)}</p>` : ''}
              </div>
            </li>`;
          }).join('\n          ')}
        </ol>`
      : '<p class="pusto">W tym rozdziale nie wybrzmiała jeszcze żadna scena.</p>';

    return `<details class="chrono-rozdzial boks"${otwartyR}>
      <summary>
        <span class="chrono-rozdzial-naglowek">${oznaczenie}<strong>${escapeHtml(r.tytul)}</strong></span>
        <span class="meta">${dzielnice ? `${dzielnice} · ` : ''}${sceneRozdzialu.length} ${odmiana(sceneRozdzialu.length, ['scena', 'sceny', 'scen'])}${czasAkcji} · <a href="${hrefDlaSlug(r.slug, 'rozdzial')}">karta rozdziału</a></span>
      </summary>
      ${r.streszczenie ? `<p class="chrono-rozdzial-opis">${escapeHtml(r.streszczenie)}</p>` : ''}
      <div class="chrono-sceny-rozdzialu">${listaScen}</div>
    </details>`;
  }).join('\n');

  return `${naglowek}\n<div class="chrono-drzewo">${drzewo}</div>`;
}
