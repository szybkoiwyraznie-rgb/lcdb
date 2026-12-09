/**
 * Brama archiwum przyszłości (ADR 0034): wpis, który wyprzedza opowieść, leży poza bazą
 * i nie może wyciec do kart kroniki, dopóki nie zostanie wypuszczony.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { wczytajPrzyszlosc, wyciekiPrzyszlosci } from '../tools/przyszlosc.mjs';
import { wczytajStrony } from '../tools/content-loader.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('każdy wpis archiwum przyszłości ma komplet pól i dosłowny zapis', () => {
  const wpisy = wczytajPrzyszlosc({ root: ROOT });
  for (const w of wpisy) {
    assert.ok(Number.isInteger(w.wpis), `${w.plik}: brak całkowitego „wpis”`);
    assert.ok(w.haslo.length > 0, `${w.plik}: brak „haslo”`);
    assert.ok(['czeka', 'wypuszczone'].includes(w.stan), `${w.plik}: „stan” poza czeka/wypuszczone`);
    assert.ok(w.wiersze.length > 0, `${w.plik}: sekcja ## Zapis bez treści`);
    if (w.stan === 'czeka') assert.ok(w.warunek.length > 0, `${w.plik}: czekający wpis wymaga „warunek”`);
    if (w.stan === 'wypuszczone') {
      assert.ok(w.karta, `${w.plik}: wypuszczony wpis wymaga „karta”`);
      assert.ok(fs.existsSync(path.join(ROOT, 'content')), 'brak drzewa content/');
    }
  }
  const numery = wpisy.map((w) => w.wpis);
  assert.deepEqual(numery, [...numery].sort((a, b) => a - b), 'wpisy muszą stać w kolejności numerów');
});

test('czekający wpis nie pada w żadnej karcie kroniki (ADR 0034 p. 5)', () => {
  const wpisy = wczytajPrzyszlosc({ root: ROOT });
  const wycieki = wyciekiPrzyszlosci(wpisy, wczytajStrony({ root: ROOT }));
  assert.deepEqual(wycieki, [], `wiersze wpisów z przyszłości wciągnięte do kart: ${wycieki.map((w) => `${w.wpis} → ${w.karta}`).join(', ')}`);
});

test('archiwum przyszłości leży poza drzewem, z którego buduje się strona', () => {
  assert.ok(fs.existsSync(path.join(ROOT, 'rozgrywka', 'przyszlosc', 'README.md')), 'brak rozgrywka/przyszlosc/README.md');
  const katalogi = fs.readdirSync(path.join(ROOT, 'content'));
  assert.ok(!katalogi.includes('przyszlosc'), 'archiwum przyszłości nie może leżeć w content/');
  const loader = fs.readFileSync(path.join(ROOT, 'tools', 'content-loader.mjs'), 'utf8');
  assert.ok(!/przyszlosc/.test(loader), 'content-loader nie może wczytywać archiwum przyszłości');
});
