/**
 * Testy pokrycia tras routera, menu głównego, kafli strony głównej, filtrów i wyszukiwarki.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { zbudujDane } from '../tools/build.mjs';
import { parsujHash } from '../src/lcdb/router.js';
import { wyrenderujWidok } from '../src/lcdb/main.js';
import { MENU } from '../src/lcdb/render.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function zaladuj() {
  const wynik = zbudujDane({ root: ROOT });
  const dane = structuredClone(wynik.indeks);
  for (const [slug, s] of Object.entries(dane.strony)) {
    Object.assign(s, wynik.cialaStron[slug] ?? {});
    s.tekst = wynik.tekstyStron[slug] ?? '';
  }
  dane.coNowegoPelneHtml = wynik.coNowegoPelneHtml;
  globalThis.LCDB_DATA = dane;
}

test('każda pozycja MENU oraz każdy kafel strony głównej prowadzi do żywego widoku', () => {
  zaladuj();
  for (const poz of MENU) {
    const dop = parsujHash(poz.href);
    assert.notEqual(dop.nazwa, '404', `pozycja menu ${poz.href} daje 404`);
    const html = wyrenderujWidok(dop);
    assert.match(html, /<h1/, `widok ${poz.href} ma główny nagłówek h1`);
  }

  const homeHtml = wyrenderujWidok(parsujHash('#/'));
  const kafle = [...homeHtml.matchAll(/class="kafel[^"]*"\s+href="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(kafle.length, 14, '10 działów opowieści + Grzesznicy (ADR 0023) + Przeciwnicy i Anomalie (ADR 0026) + Interpretacje');
  assert.ok(kafle.includes('#/przeciwnicy') && kafle.includes('#/anomalie'), 'kafle Przeciwników i Anomalii na stronie głównej (ADR 0026)');
  for (const href of kafle) {
    const dop = parsujHash(href);
    assert.notEqual(dop.nazwa, '404');
    assert.ok(wyrenderujWidok(dop).length > 50);
  }
});

test('filtry list, wyszukiwarka oraz nieznana ścieżka 404 działają przewidywalnie', () => {
  zaladuj();
  const postacieHtml = wyrenderujWidok(parsujHash('#/postacie?rola=protagonista'));
  assert.match(postacieHtml, />Dante</);
  assert.doesNotMatch(postacieHtml, />Faust</);

  const szukajHtml = wyrenderujWidok(parsujHash('#/szukaj?q=gwiazd%C4%85'));
  assert.match(szukajHtml, /wynik/);

  const brak = parsujHash('#/nie-istnieje/wcale');
  assert.equal(brak.nazwa, '404');
  assert.match(wyrenderujWidok(brak), /Nie ma takiej karty/);
});

test('strona postaci spoza dwunastki ma szkielet Portret → W skrócie → Podróż według rozdziałów (ADR 0024)', () => {
  zaladuj();
  const html = wyrenderujWidok(parsujHash('#/postac/vergilius'));
  const h2 = [...html.matchAll(/<h2>([^<]*)<\/h2>/g)].map((m) => m[1]);
  assert.deepEqual(h2.slice(0, 3), ['Portret', 'W skrócie', 'Podróż']);
  assert.match(html, /<h3[^>]*>Prolog<\/h3>[\s\S]*<h3[^>]*>Canto I<\/h3>/);
  assert.match(html, /Sceny z udziałem — \d+/);
  assert.doesNotMatch(html, /<h2>W opowieści<\/h2>/);
});
