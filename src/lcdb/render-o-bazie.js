/**
 * Widoki pomocnicze: dziennik (`#/co-nowego`, archiwum `#/co-nowego/archiwum/<n>` — ADR 0028)
 * oraz przewodnik czytelnika (`#/o-bazie`).
 */

import { escapeHtml } from './markdown.js';
import { dajDane, coNowegoCzas } from './data.js';
import {
  naglowekStrony, okruszki, stanPusty, legendaPoziomow, odmiana, nieZnalesc,
} from './render.js';

/** Dziennik z build-u: najnowsze wpisy i części archiwum (ADR 0028). */
function dziennik() {
  const d = dajDane().coNowegoDziennik;
  if (d) return d;
  // Zanim dociągnie się data/co-nowego.json — sam skrót z indeksu.
  return { najnowszeHtml: dajDane().coNowegoHtml || '', archiwum: [] };
}

function spisArchiwumHtml(archiwum, aktywna = null) {
  if (archiwum.length === 0) return '';
  return `<section class="boks dziennik-archiwum" id="archiwum">
    <h2>Archiwum dziennika</h2>
    <p class="meta">Starsze wpisy, od najnowszej części.</p>
    <ol class="lista-archiwum" reversed>
      ${[...archiwum].reverse().map((c) => `<li>
        ${c.numer === aktywna
    ? `<strong aria-current="page">Część ${c.numer}</strong>`
    : `<a href="#/co-nowego/archiwum/${c.numer}"><strong>Część ${c.numer}</strong></a>`}
        <span class="meta">${escapeHtml(c.zakres)} · ${c.liczba} ${odmiana(c.liczba, ['wpis', 'wpisy', 'wpisów'])}</span>
        <ul class="lista-archiwum-wpisy meta">${c.tytuly.map((tt) => `<li>${escapeHtml(tt)}</li>`).join('')}</ul>
      </li>`).join('\n      ')}
    </ol>
  </section>`;
}

export function renderCoNowego() {
  const d = dziennik();
  const czas = coNowegoCzas();

  const naglowek = naglowekStrony({
    tytul: 'Ostatnio opowiedziane',
    opis: 'Kolejne odsłony podróży dopisywane w miarę poznawania historii. Tu najnowsze wpisy, starsze w archiwum.',
    meta: czas ? `ostatni wpis: ${escapeHtml(czas)}` : '',
    sciezka: okruszki([{ etykieta: 'Ostatnio opowiedziane' }]),
  });

  if (!d.najnowszeHtml) {
    return `${naglowek}${stanPusty('Dziennik nie ma jeszcze żadnych wpisów.')}`;
  }

  return `${naglowek}<section class="boks dziennik-pelny">${d.najnowszeHtml}</section>${spisArchiwumHtml(d.archiwum)}`;
}

/** Jedna część archiwum dziennika: `#/co-nowego/archiwum/<numer>`. */
export function renderCoNowegoArchiwum(numer) {
  const d = dziennik();
  const czesc = d.archiwum.find((c) => c.numer === numer);
  if (!czesc) return nieZnalesc(`co-nowego/archiwum/${numer}`);
  const naglowek = naglowekStrony({
    tytul: `Ostatnio opowiedziane — część ${numer}`,
    opis: 'Archiwum dziennika: starsze odsłony podróży.',
    meta: `${escapeHtml(czesc.zakres)} · ${czesc.liczba} ${odmiana(czesc.liczba, ['wpis', 'wpisy', 'wpisów'])}`,
    sciezka: okruszki([
      { etykieta: 'Ostatnio opowiedziane', href: '#/co-nowego' },
      { etykieta: `Archiwum, część ${numer}` },
    ]),
  });
  const poprz = d.archiwum.find((c) => c.numer === numer - 1);
  const nast = d.archiwum.find((c) => c.numer === numer + 1);
  const nawigacja = `<nav class="podroz-nawigacja boks" aria-label="Części archiwum">
    ${poprz ? `<a href="#/co-nowego/archiwum/${poprz.numer}" rel="prev">← część ${poprz.numer} (starsza)</a>` : '<span></span>'}
    <a href="#/co-nowego">najnowsze wpisy</a>
    ${nast ? `<a href="#/co-nowego/archiwum/${nast.numer}" rel="next">część ${nast.numer} (nowsza) →</a>` : '<span></span>'}
  </nav>`;
  return `${naglowek}${nawigacja}<section class="boks dziennik-pelny">${czesc.html}</section>${nawigacja}`;
}

export function renderOBazie() {
  const naglowek = naglowekStrony({
    tytul: 'Jak czytać kronikę',
    opis: 'Zasady porządkujące ten dziennik podróży przez świat Limbus Company.',
    sciezka: okruszki([{ etykieta: 'Jak czytać kronikę' }]),
  });

  return `${naglowek}
${legendaPoziomow()}
<section class="boks">
  <h2>Granica opowiedzianej historii</h2>
  <p>Kronika nigdy nie wyprzedza wydarzeń. Każda postać, dzielnica, frakcja i literackie echo są opisane wyłącznie w takim kształcie, w jakim zdążyły się już odsłonić w poznanych scenach. Nawet znajomość pierwowzorów literackich służy tu jedynie oświetleniu motywów, które już wybrzmiały — nigdy zdradzaniu przyszłych zwrotów losu.</p>
</section>
<section class="boks">
  <h2>Interpretacje i ślad wcześniejszych odczytań</h2>
  <p>Tam, gdzie opowieść zostawia niedopowiedzenie, fioletowe warstwy formułują ostrożne przypuszczenia z podaną w procentach pewnością. Gdy późniejsze sceny obalą albo zawężą dawny wniosek, wcześniejsze brzmienie nie znika bez śladu — zostaje zachowane pod sekcją jako zwijana <em>Poprzednia wersja</em>, dzięki czemu widać, jak zmieniało się rozumienie historii.</p>
</section>
<section class="boks">
  <h2>Świat przed rachunkami</h2>
  <p>Karty postaci, światów lustrzanych, anomalii i E.G.O zatrzymują to, co należy do opowieści: biografie, rozmowy, obserwacje, symbolikę i prawa rządzące Miastem — z pominięciem czysto liczbowych przeliczników walki.</p>
</section>`;
}
