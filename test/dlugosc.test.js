/**
 * Strażnik długości stron (ADR 0027): pomiar widocznego tekstu, progi uwagi i limitu, wyjątki.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PROGI, WYJATKI, KLUCZ_DZIENNIKA, tekstWidoczny, podzielNaPodsekcje, zmierzStrone, zmierzDziennik,
  progiPomiaru, ocenDlugosci, liczba,
} from '../src/lcdb/dlugosc.js';
import { zbudujDane } from '../tools/build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const akapit = (n) => `<p>${'a'.repeat(n)}</p>`;
const ETYKIETA = '<p class="poziom-nad-trescia"><span class="pochodzenie-etykieta pochodzenie-opracowanie">opracowanie</span></p>';

test('widoczny tekst: bez znaczników, etykiet pochodzenia i nadmiaru spacji; encja liczy się jako jeden znak', () => {
  assert.equal(tekstWidoczny(`${ETYKIETA}\n<p>Ala  <a href="#/postac/x">ma</a>\n kota &quot;Mruczka&quot;</p>`), 'Ala ma kota _Mruczka_');
  assert.equal(tekstWidoczny(''), '');
});

test('podsekcje: podział boksu po <h3>, wstęp bez tytułu, puste kawałki pomijane', () => {
  const pod = podzielNaPodsekcje(`<p>wstęp</p><h3>Prolog</h3>${akapit(3)}<h3 id="c1">Canto <em>I</em></h3>${akapit(5)}`);
  assert.deepEqual(pod.map((p) => p.tytul), [null, 'Prolog', 'Canto I']);
  assert.deepEqual(podzielNaPodsekcje('<h3>Prolog</h3><p>x</p>').map((p) => p.tytul), ['Prolog']);
});

test('pomiary strony: strona = suma sekcji, sekcje i podsekcje z kluczem „slug › Sekcja › Podsekcja”', () => {
  const pomiary = zmierzStrone({
    slug: 'g-corp', typ: 'frakcja',
    czesci: [
      { tytul: 'Opis', html: `${ETYKIETA}${akapit(100)}` },
      { tytul: 'Wojna', html: `<h3>Początek</h3>${akapit(40)}<h3>Front</h3>${akapit(60)}` },
    ],
  });
  const wg = Object.fromEntries(pomiary.map((p) => [p.klucz, p]));
  assert.equal(wg['g-corp'].poziom, 'strona');
  assert.equal(wg['g-corp › Opis'].znaki, 100, 'etykieta „opracowanie” nie wlicza się do długości');
  assert.equal(wg['g-corp › Wojna › Front'].poziom, 'podsekcja');
  assert.equal(wg['g-corp › Wojna › Front'].znaki, 'Front '.length + 60);
  assert.equal(wg['g-corp'].znaki, wg['g-corp › Opis'].znaki + wg['g-corp › Wojna'].znaki);
});

test('Podróż postaci mierzymy jak się ją czyta: rozdział to podstrona, na karcie tylko zajawki (ADR 0028)', () => {
  const dlugi = `<p>${'Zdanie. '.repeat(100)}</p>`;
  const pomiary = zmierzStrone({
    slug: 'gregor', typ: 'postac',
    czesci: [
      { tytul: 'Portret', html: akapit(100) },
      { tytul: 'Podróż', html: `<h3>Prolog</h3>${akapit(40)}<h3>Canto I</h3>${dlugi}${akapit(500)}` },
    ],
  });
  const wg = Object.fromEntries(pomiary.map((p) => [p.klucz, p]));
  assert.equal(wg['gregor › Podróż › Canto I'].poziom, 'strona');
  assert.equal(wg['gregor › Podróż › Canto I'].typ, 'podroz');
  assert.ok(wg['gregor › Podróż › Canto I'].znaki > 1000);
  assert.ok(wg['gregor › Podróż'].znaki < 500, 'na karcie zostają tytuły rozdziałów i krótkie zajawki');
  assert.equal(wg.gregor.znaki, wg['gregor › Portret'].znaki + wg['gregor › Podróż'].znaki);
  assert.equal(progiPomiaru(wg['gregor › Podróż › Canto I']).limit, PROGI.podroz.limit);
});

test('progi: rodzaj strony decyduje o progu całości, sekcje i podsekcje mają wspólne progi', () => {
  assert.equal(progiPomiaru({ poziom: 'strona', typ: 'postac' }).limit, PROGI.strona.limit);
  assert.equal(progiPomiaru({ poziom: 'strona', typ: 'scena' }).limit, PROGI.scena.limit);
  assert.equal(progiPomiaru({ poziom: 'strona', typ: 'dziennik' }).limit, PROGI.dziennik.limit);
  assert.equal(progiPomiaru({ poziom: 'podsekcja', typ: 'scena' }).uwaga, PROGI.podsekcja.uwaga);
  for (const [nazwa, p] of Object.entries(PROGI)) assert.ok(p.uwaga < p.limit, `${nazwa}: uwaga musi być niższa niż limit`);
});

test('ocena: poniżej progu cisza, powyżej uwagi ostrzeżenie, powyżej limitu błąd buildu', () => {
  const progi = { ...PROGI, podsekcja: { uwaga: 10, limit: 20 } };
  const p = (znaki) => ({ klucz: `x › Podróż › Canto ${znaki}`, slug: 'x', typ: 'postac', poziom: 'podsekcja', znaki });
  const wynik = ocenDlugosci([p(10), p(11), p(20), p(21)], { progi, wyjatki: {} });
  assert.deepEqual(wynik.wyniki.map((w) => w.stan), ['ok', 'uwaga', 'uwaga', 'limit']);
  assert.equal(wynik.uwagi.length, 2);
  assert.equal(wynik.przekroczenia.length, 1);
  assert.match(wynik.przekroczenia[0], /x › Podróż › Canto 21 \[podsekcja\].*zaproponuj właścicielowi podział \(ADR 0027\)/);
});

test('wyjątek z decyzji właściciela podnosi próg tylko dla wskazanego klucza', () => {
  const wyjatki = { 'x › Podróż': { limit: 50, powod: 'test', decyzja: 'polecenie właściciela, 2026-12-01' } };
  const pomiary = [
    { klucz: 'x › Podróż', slug: 'x', typ: 'postac', poziom: 'sekcja', znaki: 40 },
    { klucz: 'y › Podróż', slug: 'y', typ: 'postac', poziom: 'sekcja', znaki: 40 },
  ];
  const progi = { ...PROGI, sekcja: { uwaga: 10, limit: 20 } };
  const { wyniki } = ocenDlugosci(pomiary, { progi, wyjatki });
  assert.deepEqual(wyniki.map((w) => w.stan), ['ok', 'limit'], 'bez „uwaga” w wyjątku próg uwagi równa się limitowi');
  assert.equal(wyniki[0].prog.wyjatek.decyzja, 'polecenie właściciela, 2026-12-01');
});

test('rejestr wyjątków: każdy ma powód i decyzję właściciela, a jego limit jest wyższy niż zwykły', () => {
  for (const [klucz, w] of Object.entries(WYJATKI)) {
    assert.ok(w.powod && w.decyzja, `${klucz}: wyjątek bez powodu albo decyzji`);
    const poziom = klucz === KLUCZ_DZIENNIKA ? 'strona' : ['strona', 'sekcja', 'podsekcja'][klucz.split(' › ').length - 1];
    const zwykly = progiPomiaru({ klucz, poziom, typ: klucz === KLUCZ_DZIENNIKA ? 'dziennik' : 'postac' }, { wyjatki: {} });
    assert.ok(w.limit > zwykly.limit, `${klucz}: wyjątek nie podnosi limitu, więc jest zbędny`);
  }
});

test('komunikat podaje znaki z odstępem co trzy cyfry i strony znormalizowane', () => {
  assert.equal(liczba(8548), '8 548');
  assert.equal(liczba(22922), '22 922');
  assert.equal(liczba(950), '950');
  const [d, a1] = zmierzDziennik({ najnowszeHtml: `<h2>Wpis</h2>${akapit(1800)}`, archiwum: [{ numer: 1, html: akapit(30) }] });
  assert.equal(d.klucz, KLUCZ_DZIENNIKA);
  assert.equal(d.znaki, 'Wpis '.length + 1800);
  assert.equal(a1.klucz, `${KLUCZ_DZIENNIKA} › Archiwum 1`);
  assert.equal(a1.znaki, 30);
});

test('build mierzy każdą kartę i dziennik; żaden limit nie jest dziś przekroczony, a uwagi trafiają do ostrzeżeń', () => {
  const wynik = zbudujDane({ root: ROOT });
  const strony = wynik.dlugosci.filter((w) => w.poziom === 'strona');
  const podstrony = strony.filter((w) => w.typ === 'podroz').length;
  const dziennik = strony.filter((w) => w.typ === 'dziennik').length;
  assert.equal(dziennik, 1 + wynik.coNowegoDziennik.archiwum.length, 'strona dziennika i każda część archiwum');
  assert.equal(strony.length - podstrony - dziennik, Object.keys(wynik.indeks.strony).length, 'każda karta');
  assert.ok(podstrony > 0, 'podstrony Podróży są mierzone osobno');
  assert.equal(wynik.dlugosci.filter((w) => w.stan === 'limit').length, 0);
  assert.equal(wynik.ostrzezenia.length, wynik.dlugosci.filter((w) => w.stan === 'uwaga').length);
  const gregor = wynik.dlugosci.find((w) => w.klucz === 'gregor › Podróż › Canto I');
  assert.ok(gregor && gregor.typ === 'podroz' && gregor.znaki > 0, 'Podróż Gregora w Canto I to podstrona');
});
