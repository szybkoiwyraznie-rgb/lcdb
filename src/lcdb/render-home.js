/**
 * Strona główna kroniki (`#/`).
 */

import { escapeHtml, badgePewnosci } from './markdown.js';
import { hrefDlaSlug, hrefListy, hrefKotwicy } from './links.js';
import {
  dajDane, listaRozdzialow, wszystkieSceny, ostatniaScena, wszystkieHipotezy, sortujHipotezyLifo,
} from './data.js';
import { MENU, odmiana } from './render.js';

export function renderHome() {
  const dane = dajDane();
  const st = dane.statystyki ?? {};
  const ostatnia = ostatniaScena();
  const sceny = wszystkieSceny().slice(-5).reverse();
  const rozdzialy = listaRozdzialow();
  // Otwarte interpretacje LIFO — ten sam porządek co podstrona „Interpretacje” (data.js).
  const hipotezy = sortujHipotezyLifo(wszystkieHipotezy()).slice(0, 5);

  const granicaHtml = ostatnia
    ? `<div class="hero-granica"><span>Dotąd opowiedziane: <a href="${hrefDlaSlug(ostatnia.slug, 'scena')}"><strong>${escapeHtml(ostatnia.tytul)}</strong></a></span><a href="#/chronologia">cała chronologia →</a></div>`
    : '';

  const hero = `<section class="hero">
  <p class="hero-nadtytul">Dziennik podróży przez Miasto</p>
  <h1>Limbus Company — kronika opowieści</h1>
  <p class="hero-opis">Świat poznawany scena po scenie: postacie, nici fabularne, dzielnice Miasta oraz literackie echa, które zdążyły już wybrzmieć — bez zaglądania za zasłonę tego, co dopiero nadejdzie.</p>
  ${granicaHtml}
  <form class="hero-szukaj" data-szukaj-form action="#/szukaj">
    <label class="ukryty-etykieta" for="hero-q">Szukaj w kronice</label>
    <input id="hero-q" name="q" type="search" placeholder="Szukaj imienia, miejsca, motywu lub cytatu…" autocomplete="off">
    <button type="submit">Szukaj</button>
  </form>
</section>`;

  // Kafle i górna belka biorą ten sam zestaw linków z MENU — na stronie głównej nie ma belki,
  // więc kafle muszą pokryć wszystkie działy. Liczba przy kaflu to pozycje w dziale.
  const liczbaDla = (typ) => {
    if (typ === 'hipotezy') return wszystkieHipotezy().length;
    if (typ === 'tagi') return Object.keys(dane.tagi ?? {}).length;
    // Chronologia to widok całej osi czasu, nie dział z własnymi kartami — liczy opowiedziane sceny.
    if (typ === 'chronologia') return st.scena ?? 0;
    if (typ === 'grzesznicy') return st.grzesznik ?? 0;
    // Grzesznicy mają własny dział (ADR 0023), więc kafel postaci liczy pozostałych.
    if (typ === 'postac') return (st.postac ?? 0) - (st.grzesznik ?? 0);
    return st[typ] ?? 0;
  };
  const kafle = `<section class="sekcja-home" aria-label="Działy kroniki">
  <div class="siatka-kafli">
    ${MENU.map(({ href, etykieta, typ, opis }) => `<a class="kafel kafel-${typ}" href="${href}">
        <span class="kafel-liczba">${liczbaDla(typ)}</span>
        <strong class="kafel-tytul">${escapeHtml(etykieta)}</strong>
        <span class="kafel-opis">${escapeHtml(opis)}</span>
      </a>`).join('\n    ')}
  </div>
</section>`;

  const coNowego = dane.coNowegoHtml
    ? `<section class="boks home-dziennik">
      <div class="boks-naglowek-wiersz">
        <h2>Ostatnio opowiedziane</h2>
        <a class="meta" href="#/co-nowego">pełny dziennik →</a>
      </div>
      <div class="dziennik-skrot">${dane.coNowegoHtml}</div>
    </section>`
    : '';

  const ostatnieScenyHtml = sceny.length > 0
    ? `<section class="boks">
      <div class="boks-naglowek-wiersz">
        <h2>Ostatnie wydarzenia</h2>
        <a class="meta" href="#/sceny">wszystkie sceny →</a>
      </div>
      <ol class="lista-scen-zrodlowa">
        ${sceny.map((s) => `<li>
          <span class="scena-nr">${escapeHtml(s.numer_sceny ?? String(s.kolejnosc))}</span>
          <div>
            <a href="${hrefDlaSlug(s.slug, 'scena')}"><strong>${escapeHtml(s.tytul)}</strong></a>
            ${s.streszczenie ? `<p class="meta">${escapeHtml(s.streszczenie)}</p>` : ''}
          </div>
        </li>`).join('\n        ')}
      </ol>
    </section>`
    : '';

  const rozdzialyHtml = rozdzialy.length > 0
    ? `<section class="boks">
      <div class="boks-naglowek-wiersz">
        <h2>Rozdziały podróży</h2>
        <a class="meta" href="#/rozdzialy">wszystkie (${rozdzialy.length}) →</a>
      </div>
      <ol class="lista-prosta">
        ${rozdzialy.map((r) => `<li>
          <a href="${hrefDlaSlug(r.slug, 'rozdzial')}">
            ${r.oznaczenie ? `<span class="rozdzial-oznaczenie">${escapeHtml(r.oznaczenie)}</span> ` : ''}<strong>${escapeHtml(r.tytul)}</strong>
          </a>
          ${r.czas_akcji ? `<span class="meta"> · ${escapeHtml(r.czas_akcji)}</span>` : ''}
        </li>`).join('\n        ')}
      </ol>
    </section>`
    : '';

  const hipotezyHtml = hipotezy.length > 0
    ? `<section class="boks">
      <div class="boks-naglowek-wiersz">
        <h2>Otwarte interpretacje</h2>
        <a class="meta" href="#/hipotezy">wszystkie →</a>
      </div>
      <ul class="lista-prosta">
        ${hipotezy.map((h) => `<li>
          <a href="${hrefKotwicy(h.slug, h.typ, h.kotwica, h.podstrona)}">${escapeHtml(h.pytanie || h.sekcja)}</a>
          <span class="meta"> · ${escapeHtml(h.tytulStrony)}</span>
          ${badgePewnosci(h.pewnosc)}
        </li>`).join('\n        ')}
      </ul>
    </section>`
    : '';

  return `${hero}
${kafle}
<div class="siatka-home-dol">
  <div class="home-kolumna">${coNowego}${ostatnieScenyHtml}</div>
  <div class="home-kolumna">${rozdzialyHtml}${hipotezyHtml}</div>
</div>`;
}
