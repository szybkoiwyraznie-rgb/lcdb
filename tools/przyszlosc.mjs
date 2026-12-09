#!/usr/bin/env node
/**
 * Archiwum przyszłości (ADR 0034): spis wpisów, które wyprzedzają opowieść, i kontrola,
 * czy żaden z nich nie wyciekł do kart kroniki.
 *
 * Uruchomienie:
 *   npm run przyszlosc                 # spis wpisów (wpis / hasło / stan / warunek)
 *   npm run przyszlosc -- --sprawdz    # bramka: każdy wiersz wpisu w stanie „czeka”
 *                                      # nie może stać w treści żadnej karty w content/
 *
 * Wpisy leżą w `rozgrywka/przyszlosc/NNN-<slug>.md`, poza drzewem, z którego buduje się strona.
 * Wypuszczenie wpisu to zdarzenie fabuły (ADR 0034 p. 7), nie techniczne.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from '../src/lcdb/frontmatter.js';
import { wczytajStrony } from './content-loader.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KATALOG = path.join(ROOT, 'rozgrywka', 'przyszlosc');
const sprawdz = process.argv.slice(2).includes('--sprawdz');

/** Wpisy archiwum przyszłości: `[{ plik, wpis, haslo, stan, warunek, wiersze }]`. */
export function wczytajPrzyszlosc({ root = ROOT } = {}) {
  const katalog = path.join(root, 'rozgrywka', 'przyszlosc');
  if (!fs.existsSync(katalog)) return [];
  return fs.readdirSync(katalog)
    .filter((n) => n.endsWith('.md') && n !== 'README.md')
    .sort()
    .map((nazwa) => {
      const plik = path.join(katalog, nazwa);
      const { data, body } = parseFrontmatter(fs.readFileSync(plik, 'utf8'));
      // Sekcja `## Zapis` biegnie do `## Notatka` (albo do końca pliku) — dosłowny wpis
      // trzyma własne nagłówki `##`/`###`, więc nie dzielimy ciała po nagłówkach.
      const pelne = String(body);
      const od = pelne.indexOf('## Zapis');
      const doK = pelne.indexOf('\n## Notatka');
      const sekcja = od < 0 ? '' : pelne.slice(od + '## Zapis'.length, doK < 0 ? pelne.length : doK);
      const wiersze = sekcja.split('\n')
        .map((w) => w.trim())
        .filter((w) => w !== '' && !w.startsWith('#') && !/^:::|^\{\{/.test(w));
      return {
        plik: `rozgrywka/przyszlosc/${nazwa}`,
        wpis: data?.wpis ?? null,
        haslo: data?.haslo ?? '',
        stan: data?.stan ?? 'czeka',
        warunek: data?.warunek ?? '',
        zrodlo: data?.zrodlo ?? '',
        karta: data?.karta ?? null,
        wiersze,
      };
    });
}

/** Wiersze czekających wpisów, które padają w treści kart `content/`. */
export function wyciekiPrzyszlosci(wpisy, strony) {
  const tresci = strony.map((s) => ({ slug: s.slug, tekst: String(s.body ?? '') }));
  const wycieki = [];
  for (const w of wpisy) {
    if (w.stan !== 'czeka') continue;
    for (const wiersz of w.wiersze) {
      for (const k of tresci) {
        if (k.tekst.includes(wiersz)) wycieki.push({ wpis: w.plik, haslo: w.haslo, karta: k.slug, wiersz });
      }
    }
  }
  return wycieki;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const wpisy = wczytajPrzyszlosc();
  if (wpisy.length === 0) {
    console.log('Archiwum przyszłości jest puste (ADR 0034).');
    process.exit(0);
  }
  const szer = (s, n) => String(s ?? '').padEnd(n).slice(0, n);
  console.log('Archiwum przyszłości (ADR 0034) — wpisy wyprzedzające opowieść:\n');
  console.log(`${szer('wpis', 5)} ${szer('hasło', 18)} ${szer('stan', 12)} warunek`);
  for (const w of wpisy) {
    console.log(`${szer(w.wpis, 5)} ${szer(w.haslo, 18)} ${szer(w.stan, 12)} ${w.warunek}`);
  }
  if (!sprawdz) {
    const czeka = wpisy.filter((w) => w.stan === 'czeka');
    console.log(`\nCzeka: ${czeka.length} · wypuszczone: ${wpisy.length - czeka.length}.`);
    console.log('Spis czytamy na starcie sesji i po każdej nowej scenie — wypuszczamy tylko wtedy, gdy opowieść dowiodła warunku.');
    process.exit(0);
  }
  const wycieki = wyciekiPrzyszlosci(wpisy, wczytajStrony({ root: ROOT }));
  if (wycieki.length > 0) {
    console.log(`\n✗ ${wycieki.length} wiersz(y) czekających wpisów padają w kartach kroniki (ADR 0034 p. 5):`);
    for (const w of wycieki.slice(0, 20)) console.log(`  · ${w.wpis} → ${w.karta}: ${w.wiersz.slice(0, 100)}`);
    process.exit(1);
  }
  console.log('\n✓ żaden czekający wpis nie pada w kartach kroniki (ADR 0034 p. 5)');
}
