#!/usr/bin/env node
/**
 * Raport długości stron (ADR 0027): `npm run dlugosc [-- --wszystko]`.
 *
 * Wypisuje strony, sekcje i podsekcje, które zajmują co najmniej połowę progu uwagi,
 * od najbliższych limitu. Z `--wszystko` wypisuje każdy pomiar.
 * Kod wyjścia: 0 — w normie albo tylko uwagi; 1 — któryś limit przekroczony.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zbudujDane } from './build.mjs';
import { naStrony, liczba, ZNAKI_NA_STRONE } from '../src/lcdb/dlugosc.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const wszystko = process.argv.includes('--wszystko');

const wynik = zbudujDane({ root: ROOT });
const wiersze = wynik.dlugosci
  .map((w) => ({ ...w, ulamek: w.znaki / w.prog.limit }))
  .filter((w) => wszystko || w.znaki >= w.prog.uwaga / 2)
  .sort((a, b) => b.ulamek - a.ulamek);

const ZNAK = { limit: '✗', uwaga: '⚠', ok: '·' };

console.log(`Długość stron (ADR 0027) — znaki widocznego tekstu; 1 str. = ${liczba(ZNAKI_NA_STRONE)} znaków.`);
console.log(`Pokazano ${wiersze.length} z ${wynik.dlugosci.length} pomiarów${wszystko ? '' : ' (od połowy progu uwagi; wszystkie: --wszystko)'}.\n`);
for (const w of wiersze) {
  const proc = Math.round(w.ulamek * 100);
  const stron = `${naStrony(w.znaki)} str.`.padStart(10);
  console.log(`${ZNAK[w.stan]} ${String(proc).padStart(3)}% limitu ${stron}  ${w.klucz} [${w.poziom}]${w.prog.wyjatek ? ' (wyjątek)' : ''}`);
}
const ile = (s) => wynik.dlugosci.filter((w) => w.stan === s).length;
console.log(`\nPrzekroczone limity: ${ile('limit')} · uwagi: ${ile('uwaga')}`);
if (ile('limit') > 0) {
  console.log('Limit zatrzymuje build. Zaproponuj właścicielowi podział, nie skracaj treści pod próg.');
  process.exit(1);
}
