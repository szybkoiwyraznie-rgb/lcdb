/**
 * Podział wyświetlania (ADR 0028): Podróż postaci na podstronach rozdziałów i dziennik z archiwum.
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  podzielPodroz, zajawkaPodrozy, liczbaAkapitow, podstronaPodrozy, DLUGOSC_ZAJAWKI,
} from '../src/lcdb/podroz.js';
import { podzielDziennik, ulozDziennik, zakresDat } from '../src/lcdb/dziennik.js';
import { parsujHash } from '../src/lcdb/router.js';
import { hrefKotwicy, hrefPodrozy } from '../src/lcdb/links.js';

const ETYKIETA = '<p class="poziom-nad-trescia"><span>opracowanie</span></p>';

test('podzielPodroz: wstęp i podsekcje według <h3>, treść bez nagłówka', () => {
  const { wstep, podsekcje } = podzielPodroz(`<p>Wstęp.</p><h3 id="x">Prolog</h3><p>A.</p><h3>Canto <em>I</em></h3>${ETYKIETA}<p>B.</p><p>C.</p>`);
  assert.equal(wstep, '<p>Wstęp.</p>');
  assert.deepEqual(podsekcje.map((p) => p.tytul), ['Prolog', 'Canto I']);
  assert.equal(podsekcje[0].tresc, '<p>A.</p>');
  assert.equal(liczbaAkapitow(podsekcje[1].tresc), 2, 'etykieta pochodzenia to nie akapit');
  assert.equal(podzielPodroz('<h3>Prolog</h3><p>A.</p>').wstep, '');
});

test('zajawkaPodrozy: pierwszy akapit treści, cięty na zdaniu albo słowie', () => {
  assert.equal(zajawkaPodrozy(`${ETYKIETA}<p>Krótko <a href="#">i</a> jasno.</p><p>Drugi.</p>`), 'Krótko i jasno.');
  const zdania = `${'Ala ma kota. '.repeat(40)}`;
  const z1 = zajawkaPodrozy(`<p>${zdania}</p>`);
  assert.ok(z1.length <= DLUGOSC_ZAJAWKI && z1.endsWith('kota.'), 'koniec na kropce zdania');
  const z2 = zajawkaPodrozy(`<p>${'słowo '.repeat(100)}</p>`);
  assert.ok(z2.endsWith('słowo…') && z2.length <= DLUGOSC_ZAJAWKI + 1, 'bez zdania: na słowie, z wielokropkiem');
});

test('podstronaPodrozy: tylko postać, tylko ## Podróż i znane ### rozdziału', () => {
  const r = new Map([['Prolog', 'prolog-selva-oscura'], ['Canto I', 'canto-i-nieprzynalezny']]);
  assert.equal(podstronaPodrozy('postac', 'Podróż', 'Canto I', r), 'canto-i-nieprzynalezny');
  assert.equal(podstronaPodrozy('postac', 'Podróż', null, r), null);
  assert.equal(podstronaPodrozy('postac', 'Portret', 'Canto I', r), null);
  assert.equal(podstronaPodrozy('frakcja', 'Podróż', 'Canto I', r), null);
  assert.equal(podstronaPodrozy('postac', 'Podróż', 'Canto IX', r), null);
});

test('trasy i odsyłacze podstron', () => {
  assert.equal(hrefPodrozy('gregor', 'canto-i-nieprzynalezny'), '#/postac/gregor/canto-i-nieprzynalezny');
  assert.equal(hrefKotwicy('gregor', 'postac', 'hip-1', 'canto-i-nieprzynalezny'), '#/postac/gregor/canto-i-nieprzynalezny#hip-1');
  assert.equal(hrefKotwicy('gregor', 'postac', 'hip-1'), '#/postac/gregor#hip-1');
  const a = parsujHash('#/co-nowego/archiwum/2');
  assert.deepEqual([a.nazwa, a.parametry.numer], ['co-nowego-archiwum', 2]);
  assert.equal(parsujHash('#/co-nowego/archiwum/x').nazwa, '404');
});

function dziennik(n) {
  // Najnowszy na górze, jak w content/co-nowego.md.
  const wpisy = Array.from({ length: n }, (_, i) => n - i)
    .map((k) => `## 2026-11-${String(k).padStart(2, '0')} — Wpis ${k}\n\nTreść ${k}.\n`);
  return `Wstęp dziennika.\n\n${wpisy.join('\n')}`;
}

test('podzielDziennik: wstęp, wpisy z datą i tytułem; ### nie zaczyna wpisu', () => {
  const { wstep, wpisy } = podzielDziennik(`${dziennik(3)}\n### Podtytuł\n`);
  assert.match(wstep, /Wstęp dziennika/);
  assert.equal(wpisy.length, 3);
  assert.deepEqual([wpisy[0].data, wpisy[0].tytul], ['2026-11-03', 'Wpis 3']);
  assert.match(wpisy[2].md, /### Podtytuł/);
});

test('ulozDziennik: 5 najnowszych, archiwum po 8 od najstarszego, numery pełnych części stałe', () => {
  const { wpisy } = podzielDziennik(dziennik(22));
  const u = ulozDziennik(wpisy);
  assert.deepEqual(u.najnowsze.map((w) => w.tytul), ['Wpis 22', 'Wpis 21', 'Wpis 20', 'Wpis 19', 'Wpis 18']);
  assert.deepEqual(u.archiwum.map((c) => c.wpisy.length), [8, 8, 1]);
  assert.equal(u.archiwum[0].wpisy.at(-1).tytul, 'Wpis 1', 'część 1 zaczyna się od pierwszego wpisu');
  assert.equal(u.archiwum[0].wpisy[0].tytul, 'Wpis 8', 'w części najnowszy na górze');
  assert.equal(zakresDat(u.archiwum[0].wpisy), '2026-11-01 – 2026-11-08');
  // Nowy wpis nie przenumerowuje pełnych części.
  const po = ulozDziennik(podzielDziennik(dziennik(23)).wpisy);
  assert.deepEqual(po.archiwum[0].wpisy.map((w) => w.tytul), u.archiwum[0].wpisy.map((w) => w.tytul));
  assert.deepEqual(po.archiwum.map((c) => c.wpisy.length), [8, 8, 2]);
  assert.deepEqual(ulozDziennik(podzielDziennik(dziennik(4)).wpisy).archiwum, []);
});
