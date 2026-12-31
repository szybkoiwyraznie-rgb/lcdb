/**
 * Punkt wejścia przeglądarki oraz czysty dyspozytor widoków dla testów i buildu.
 */

import { parsujHash } from './router.js';
import { zainicjujDane, zapewnijDaneWidoku } from './ladowanie.js';
import { MENU, menuZgrupowane, nieZnalesc, tytulStrony, nazwaTypu, stopkaHtml } from './render.js';
import { dajStrone } from './data.js';
import { escapeHtml } from './markdown.js';
import { renderHome } from './render-home.js';
import { renderChronologia } from './chronologia.js';
import { renderRozdzialy, renderRozdzial } from './render-rozdzial.js';
import { renderScena } from './render-scena.js';
import { renderEncja } from './render-encja.js';
import { renderGrzesznicy, renderGrzesznik, renderTozsamosc, renderEgo, pasekGrzesznika } from './render-grzesznicy.js';
import { renderPodrozRozdzialu, oznaczenieRozdzialu } from './render-podroz.js';
import { renderEtapyRozdzialu } from './render-etapy.js';
import { hrefPodrozy } from './links.js';
import { renderPostac } from './render-postac.js';
import { renderPrzeciwnik } from './render-przeciwnik.js';
import { czyGrzesznik, czyKartaPrzeciwnika } from './registry.js';
import { renderLista, renderHipotezy, renderTagi, renderTag } from './render-listy.js';
import { renderSzukaj } from './render-szukaj.js';
import { renderCoNowego, renderCoNowegoArchiwum, renderOBazie } from './render-o-bazie.js';

export function wyrenderujWidok(dopasowanie) {
  const { nazwa, parametry, zapytanie } = dopasowanie;
  switch (nazwa) {
    case 'home':
      tytulStrony('Początek');
      return renderHome();
    case 'grzesznicy':
      tytulStrony('Grzesznicy');
      return renderGrzesznicy();
    case 'chronologia':
      tytulStrony('Chronologia podróży');
      return renderChronologia();
    case 'rozdzialy':
      tytulStrony('Rozdziały');
      return renderRozdzialy();
    case 'rozdzial': {
      const r = dajStrone(parametry.slug);
      tytulStrony(r?.tytul ?? 'Rozdział');
      return renderRozdzial(parametry.slug);
    }
    case 'scena': {
      const sc = dajStrone(parametry.slug);
      tytulStrony(sc?.tytul ?? 'Scena');
      return renderScena(parametry.slug);
    }
    case 'encja': {
      const en = dajStrone(parametry.slug);
      tytulStrony(en?.tytul ?? nazwaTypu(parametry.typ));
      if (en && en.typ === parametry.typ && czyGrzesznik(en)) return renderGrzesznik(en);
      if (en && en.typ === 'postac' && parametry.typ === 'postac') return renderPostac(en);
      if (en && en.typ === 'tozsamosc' && parametry.typ === 'tozsamosc') return renderTozsamosc(en);
      if (en && en.typ === 'ego' && parametry.typ === 'ego') return renderEgo(en);
      if (en && czyKartaPrzeciwnika(en) && en.typ === parametry.typ) return renderPrzeciwnik(en);
      return renderEncja(parametry.typ, parametry.slug);
    }
    case 'rozdzial-etapy': {
      const r = dajStrone(parametry.slug);
      tytulStrony(r ? `Etapy: ${r.tytul}` : 'Etapy');
      return renderEtapyRozdzialu(parametry.slug);
    }
    case 'podroz': {
      // Podróż postaci w jednym rozdziale (ADR 0028).
      const en = dajStrone(parametry.slug);
      const r = dajStrone(parametry.rozdzial);
      tytulStrony(en && r ? `${en.tytul} — ${oznaczenieRozdzialu(r)}` : 'Podróż');
      const pasek = en && czyGrzesznik(en) ? pasekGrzesznika(en, { hrefStrony: hrefPodrozy(en.slug, parametry.rozdzial) }) : '';
      return en ? renderPodrozRozdzialu(en, parametry.rozdzial, { pasek }) : nieZnalesc(`postac/${parametry.slug}`);
    }
    case 'lista':
      tytulStrony(nazwaTypu(parametry.typ, true));
      return renderLista(parametry.typ, zapytanie);
    case 'hipotezy':
      tytulStrony('Interpretacje');
      return renderHipotezy(zapytanie);
    case 'tagi':
      tytulStrony('Motywy');
      return renderTagi();
    case 'tag':
      tytulStrony(`#${parametry.tag}`);
      return renderTag(parametry.tag);
    case 'szukaj':
      tytulStrony('Szukaj');
      return renderSzukaj(zapytanie);
    case 'co-nowego':
      tytulStrony('Ostatnio opowiedziane');
      return renderCoNowego();
    case 'co-nowego-archiwum':
      tytulStrony(`Ostatnio opowiedziane — archiwum, część ${parametry.numer}`);
      return renderCoNowegoArchiwum(parametry.numer);
    case 'o-bazie':
      tytulStrony('Jak czytać kronikę');
      return renderOBazie();
    default:
      tytulStrony('Nie znaleziono');
      return nieZnalesc(parametry?.sciezka ?? '');
  }
}

function aktywnyKluczMenu(dopasowanie) {
  const { nazwa, parametry } = dopasowanie;
  if (nazwa === 'chronologia' || nazwa === 'scena') return 'chronologia';
  if (nazwa === 'rozdzialy' || nazwa === 'rozdzial' || nazwa === 'rozdzial-etapy') return 'rozdzial';
  if (nazwa === 'hipotezy') return 'hipotezy';
  if (nazwa === 'tagi') return 'tagi';
  if (nazwa === 'grzesznicy') return 'grzesznicy';
  if ((nazwa === 'lista' || nazwa === 'encja') && parametry.typ === 'tozsamosc') return 'grzesznicy';
  if ((nazwa === 'encja' || nazwa === 'podroz') && (parametry.typ ?? 'postac') === 'postac' && czyGrzesznik(dajStrone(parametry.slug))) return 'grzesznicy';
  if (nazwa === 'podroz') return 'postac';
  if (nazwa === 'lista' || nazwa === 'encja') return parametry.typ;
  return '';
}

function nawigacjaHtml(aktywny) {
  return `<div class="pasek-gorny-wewn">
    <a class="marka" href="#/">
      <span class="marka-znak" aria-hidden="true">◈</span>
      <span class="marka-tekst">Limbus Company <small>kronika opowieści</small></span>
    </a>
    <nav class="menu-glowne" aria-label="Główne działy">
      ${menuZgrupowane().map(({ grupa, pozycje }) => {
        const aktywnaGrupa = pozycje.some((m) => m.klucz === aktywny);
        // Grupa z aktywną stroną dostaje wyróżnienie, a jej pierwsza pozycja — podkreślenie.
        return `<div class="menu-grupa${aktywnaGrupa ? ' aktywna' : ''}">
        <button type="button" class="menu-grupa-przycisk" aria-expanded="false" aria-haspopup="true">${escapeHtml(grupa)}<span class="menu-strzalka" aria-hidden="true">▾</span></button>
        <div class="menu-rozwijane" role="menu">
          ${pozycje.map((m) => `<a role="menuitem" href="${m.href}" class="${m.klucz === aktywny ? 'aktywny' : ''}">${escapeHtml(m.etykieta)}</a>`).join('')}
        </div>
      </div>`;
      }).join('')}
    </nav>
    <div class="pasek-akcje">
      <a class="przycisk-ikona" href="#/szukaj" title="Szukaj w kronice" aria-label="Szukaj w kronice">⌕</a>
      <button type="button" class="przycisk-ikona" data-przelacznik-motywu title="Przełącz motyw jasny / ciemny" aria-label="Przełącz motyw">◐</button>
    </div>
  </div>`;
}

function zastosujMotyw(motyw) {
  const d = globalThis.document;
  if (!d) return;
  d.documentElement.dataset.theme = motyw;
  try { globalThis.localStorage?.setItem('lcdb-motyw', motyw); } catch { /* brak storage */ }
}

function przewinDoKotwicy(kotwica) {
  const d = globalThis.document;
  if (!d) return;
  if (!kotwica) {
    globalThis.scrollTo?.(0, 0);
    return;
  }
  const el = d.getElementById(kotwica);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.add('podswietlony-cel');
    setTimeout(() => el.classList.remove('podswietlony-cel'), 1800);
  }
}

async function uruchomPrzegladarke() {
  const d = globalThis.document;
  if (!d) return;

  let zapisanyMotyw = null;
  try { zapisanyMotyw = globalThis.localStorage?.getItem('lcdb-motyw'); } catch { /* ignore */ }
  const preferujeCiemny = globalThis.matchMedia?.('(prefers-color-scheme: dark)')?.matches;
  zastosujMotyw(zapisanyMotyw || (preferujeCiemny ? 'dark' : 'light'));

  const naglowekEl = d.getElementById('naglowek-witryny');
  const glownyEl = d.getElementById('tresc-glowna');
  const stopkaEl = d.getElementById('stopka-witryny');

  await zainicjujDane();
  if (stopkaEl) stopkaEl.innerHTML = stopkaHtml();

  let numerNawigacji = 0;

  async function odswiez() {
    const biezacy = ++numerNawigacji;
    const dopasowanie = parsujHash(globalThis.location.hash);
    // Na stronie głównej nawigację zastępują kafle działów, więc belka jest ukryta —
    // jeden zestaw linków w jednym miejscu, bez dublowania. Na podstronach jest tylko belka.
    const naStronieGlownej = dopasowanie.nazwa === 'home';
    if (naglowekEl) {
      naglowekEl.hidden = naStronieGlownej;
      naglowekEl.innerHTML = naStronieGlownej ? '' : nawigacjaHtml(aktywnyKluczMenu(dopasowanie));
    }
    // Rozwijane grupy menu: klik otwiera, klik obok zamyka. Bez JavaScriptu CSS pokazuje
    // listę po najechaniu i po fokusie klawiatury (patrz style.css), więc menu działa też
    // bez tego kodu — a nasłuchy są delegowane RAZ, na dokumencie, nie przy każdej nawigacji:
    // dopinane w odswiez() rosłyby z każdym przejściem i po kilku kliknięciach zjadały pamięć.
    // Przełącznik motywu bywa w belce (podstrony) albo w stopce (strona główna bez belki).
    for (const przycisk of d.querySelectorAll('[data-przelacznik-motywu]')) {
      przycisk.addEventListener('click', () => {
        const nastepny = d.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        zastosujMotyw(nastepny);
      });
    }
    try {
      await zapewnijDaneWidoku(dopasowanie);
      if (biezacy !== numerNawigacji) return;
      if (glownyEl) glownyEl.innerHTML = wyrenderujWidok(dopasowanie);
      przewinDoKotwicy(dopasowanie.kotwica);
    } catch (err) {
      if (biezacy !== numerNawigacji) return;
      if (glownyEl) {
        const zDysku = globalThis.location?.protocol === 'file:';
        const podpowiedz = zDysku
          ? 'Ta wersja kroniki dociąga karty osobno i wymaga serwera HTTP. Do czytania z dysku służy wersja jednoplikowa.'
          : 'Karty dociągają się osobno z katalogu data/ obok strony — sprawdź, czy został skopiowany razem z nią.';
        glownyEl.innerHTML = `<div class="stan-pusty"><p>Nie udało się wczytać tej karty.</p><p>${escapeHtml(podpowiedz)}</p><p class="meta">${escapeHtml(err?.message ?? String(err))}</p></div>`;
      }
    }
  }

  d.addEventListener('submit', (ev) => {
    const form = ev.target?.closest?.('[data-szukaj-form]');
    if (!form) return;
    ev.preventDefault();
    const pole = form.querySelector('input[name="q"]');
    const q = String(pole?.value ?? '').trim();
    globalThis.location.hash = q ? `#/szukaj?q=${encodeURIComponent(q)}` : '#/szukaj';
  });

  d.addEventListener('click', (ev) => {
    const skok = ev.target?.closest?.('[data-cel]');
    if (!skok) return;
    const celId = skok.getAttribute('data-cel');
    const href = skok.getAttribute('href') ?? '';
    const biezacaSciezka = globalThis.location.hash.split('#').slice(0, 2).join('#');
    if (celId && href.startsWith(biezacaSciezka)) {
      const el = d.getElementById(celId);
      if (el) {
        ev.preventDefault();
        globalThis.history?.replaceState?.(null, '', href);
        przewinDoKotwicy(celId);
      }
    }
  });

  // Delegacja zdarzeń menu — raz na dokument, poza pętlą odświeżania.
  const zamknijGrupe = (grupa, { naStale = false } = {}) => {
    grupa.classList.remove('otwarta');
    grupa.querySelector('.menu-grupa-przycisk')?.setAttribute('aria-expanded', 'false');
    // `zamknieta` blokuje samo-otwieranie kursorem, dopóki kursor nie opuści grupy.
    if (naStale) grupa.classList.add('zamknieta');
  };
  const zamknijWszystkie = (opcje) => {
    for (const grupa of d.querySelectorAll('.menu-grupa.otwarta')) zamknijGrupe(grupa, opcje);
  };

  d.addEventListener('click', (ev) => {
    const przycisk = ev.target?.closest?.('.menu-grupa-przycisk');
    const grupa = przycisk?.closest?.('.menu-grupa');
    if (grupa) {
      ev.stopPropagation();
      const otwarta = grupa.classList.contains('otwarta');
      zamknijWszystkie();
      if (otwarta) {
        // Klik w przycisk otwartej grupy zamyka ją na stałe, mimo że kursor wciąż nad nią stoi.
        zamknijGrupe(grupa, { naStale: true });
      } else {
        grupa.classList.remove('zamknieta');
        grupa.classList.add('otwarta');
        przycisk.setAttribute('aria-expanded', 'true');
      }
      return;
    }
    // Klik poza menu zamyka otwarte grupy (klik w samą listę nie zamyka).
    if (!ev.target?.closest?.('.menu-rozwijane')) zamknijWszystkie();
  });

  // Po opuszczeniu grupy zdejmujemy blokadę, żeby najechanie znowu otwierało panel.
  // mouseout bąbelkuje (w odróżnieniu od mouseleave), więc jedna delegacja wystarczy
  // i nie rośnie z każdą nawigacją.
  d.addEventListener('mouseout', (ev) => {
    const grupa = ev.target?.closest?.('.menu-grupa');
    if (!grupa) return;
    if (grupa.contains(ev.relatedTarget)) return;
    grupa.classList.remove('zamknieta');
  });

  d.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape') return;
    zamknijWszystkie({ naStale: true });
  });

  globalThis.addEventListener('hashchange', odswiez);
  await odswiez();
}

if (typeof globalThis.document !== 'undefined') {
  uruchomPrzegladarke();
}
