#!/usr/bin/env node
/**
 * Kontrola dosłowności bloków `:::zapis` i pokrycia archiwum `rozgrywka/zapisy/`.
 *
 * Uruchomienie: `npm run zapis` lub `node tools/sprawdz-zapis.mjs [slug-sceny]`
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { wczytajStrony, wczytajZapisy } from './content-loader.mjs';
import {
  sprawdzHistorieTozsamosci, sprawdzKartyEgo, sprawdzWiernoscSceny, sprawdzWiernoscCytatow, tekstyCytatow, wytnijBlokiZapisu, niepokryteWierszeZapisu, niepokryteWierszeKart, rodzajArchiwum,
  brakujaceNazwyPrzeciwnikow, rozbierzPrzeciwnikow, etapZNazwyArchiwum, brakujaceNazwyTozsamosci, rozbierzTozsamosci,
} from '../src/lcdb/registry.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const filtr = process.argv[2];
const zapisy = wczytajZapisy({ root: ROOT });

if (zapisy.size === 0) {
  console.log('rozgrywka/zapisy/ jest pusta — nie ma z czym porównywać.');
  process.exit(0);
}

const wszystkie = wczytajStrony({ root: ROOT });
const strony = wszystkie.filter((s) => s.typ === 'scena');
const karty = wszystkie.filter((s) => s.typ !== 'scena' && !s.problem);
const wybrane = filtr ? strony.filter((s) => s.slug === filtr) : strony;
let problemow = 0;

for (const s of wybrane) {
  const sciezka = s.zapis ? `rozgrywka/zapisy/${path.basename(s.zapis)}` : null;
  const tekst = sciezka ? zapisy.get(sciezka) ?? null : null;
  const p = sprawdzWiernoscSceny(s, tekst);
  if (p.length > 0) {
    problemow += p.length;
    for (const x of p) console.log(`✗ ${x}`);
  } else {
    console.log(`✓ ${s.slug} — ${wytnijBlokiZapisu(s.body).length} blok(ów) zapisu, dosłowne`);
  }
}

// Cytaty :::zapis na kartach encji muszą być dosłowne względem któregoś archiwum (ADR 0017).
if (!filtr) {
  const historie = sprawdzHistorieTozsamosci(zapisy, karty);
  problemow += historie.length;
  for (const x of historie) console.log(`✗ ${x}`);
  if (!historie.length) console.log('✓ Historie Tożsamości na właściwych kartach (ADR 0038)');
  const bledyEgo = sprawdzKartyEgo(zapisy, karty);
  problemow += bledyEgo.length;
  for (const x of bledyEgo) console.log(`✗ ${x}`);
  if (!bledyEgo.length) console.log('✓ E.G.O — nazwy i kwestie na właściwych kartach (ADR 0041)');
  let cytatow = 0;
  for (const k of karty) {
    const p = sprawdzWiernoscCytatow(k, tekstyCytatow(zapisy));
    cytatow += wytnijBlokiZapisu(k.body).length;
    if (p.length > 0) {
      problemow += p.length;
      for (const x of p) console.log(`✗ ${x}`);
    }
  }
  console.log(`✓ karty encji — ${cytatow} cytat(ów) :::zapis sprawdzonych względem archiwów`);
}

const blokiKart = karty.flatMap((k) => wytnijBlokiZapisu(k.body));

// Pokrycie archiwum liczone wierszami (czytanki LC mają ciągi kwestii bez pustych linii — ADR 0009).
const blokiWgZapisu = new Map();
for (const s of strony) {
  if (!s.zapis) continue;
  const klucz = `rozgrywka/zapisy/${path.basename(s.zapis)}`;
  if (!blokiWgZapisu.has(klucz)) blokiWgZapisu.set(klucz, []);
  blokiWgZapisu.get(klucz).push(...wytnijBlokiZapisu(s.body));
}

for (const [sciezka, tekst] of zapisy) {
  const rodzaj = rodzajArchiwum(sciezka);
  if (rodzaj === 'ego') continue; // Kontrola całego katalogu powyżej, niezależnie od scen.
  if (rodzaj === 'wskazowki') {
    console.log(`✓ ${sciezka} — archiwum wskazówek, poza pokryciem scen (ADR 0016)`);
    continue;
  }
  if (rodzaj === 'przeciwnicy') {
    const brak = brakujaceNazwyPrzeciwnikow(tekst, wszystkie.filter((k) => !k.problem).map((k) => k.body));
    const numery = rozbierzPrzeciwnikow(tekst).map((e) => e.numer ?? etapZNazwyArchiwum(sciezka));
    if (!numery.length || numery.some((n) => !n)) {
      problemow += 1;
      console.log(`✗ ${sciezka}: nie rozpoznano etapu zestawienia przeciwników`);
      continue;
    }
    const etapy = numery.join(', ');
    if (brak.length > 0) {
      problemow += brak.length;
      console.log(`\n✗ ${sciezka}: ${brak.length} nazw(y) przeciwników bez wzmianki na żadnej karcie (ADR 0019):`);
      for (const n of brak) console.log(`  · ${n}`);
    } else {
      console.log(`✓ ${sciezka} — zestawienie przeciwników (etapy ${etapy}), każda nazwa pada na którejś karcie (ADR 0019)`);
    }
    continue;
  }
  if (rodzaj === 'tozsamosc') {
    const wiersze = niepokryteWierszeKart(sciezka, tekst, blokiKart);
    const nazwy = brakujaceNazwyTozsamosci(tekst, wszystkie.filter((k) => !k.problem).map((k) => k.body));
    const kto = rozbierzTozsamosci(tekst).map((t) => `${t.nazwa} — ${t.grzesznik}`).join('; ');
    if (wiersze.length + nazwy.length > 0) {
      problemow += wiersze.length + nazwy.length;
      console.log(`\n✗ ${sciezka} (${kto}): ${wiersze.length} wiersz(y) opisu lub kwestii bez dosłownego cytatu, ${nazwy.length} nazw(y) bez wzmianki na karcie (ADR 0022):`);
      for (const w of [...wiersze, ...nazwy].slice(0, 12)) console.log(`  · ${w.slice(0, 110)}${w.length > 110 ? '…' : ''}`);
    } else {
      console.log(`✓ ${sciezka} — Tożsamość ${kto}: opis i kwestie zacytowane, nazwy na kartach (ADR 0022)`);
    }
    continue;
  }
  if (rodzaj === 'akta' || rodzaj === 'piosenka' || rodzaj === 'notatki' || rodzaj === 'encyklopedia') {
    const brak = niepokryteWierszeKart(sciezka, tekst, blokiKart);
    const [co, adr] = { akta: ['akt', 'ADR 0017'], piosenka: ['piosenki', 'ADR 0018'], notatki: ['notatek', 'ADR 0021'], encyklopedia: ['encyklopedii', 'ADR 0032'] }[rodzaj];
    if (brak.length > 0) {
      problemow += brak.length;
      console.log(`\n✗ ${sciezka}: ${brak.length} wiersz(y) ${co} bez dosłownego cytatu na żadnej karcie (${adr}):`);
      for (const w of brak.slice(0, 10)) console.log(`  · ${w.slice(0, 110)}${w.length > 110 ? '…' : ''}`);
    } else {
      console.log(`✓ ${sciezka} — każdy wiersz ${co} jest zacytowany na którejś karcie (${adr})`);
    }
    continue;
  }
  const pominiete = niepokryteWierszeZapisu(tekst, blokiWgZapisu.get(sciezka) ?? []);
  if (pominiete.length > 0) {
    console.log(`\n${sciezka}: ${pominiete.length} wiersz(y) archiwum poza scenami:`);
    for (const w of pominiete.slice(0, 10)) console.log(`  · ${w.slice(0, 110)}${w.length > 110 ? '…' : ''}`);
    if (pominiete.length > 10) console.log(`  … i ${pominiete.length - 10} więcej`);
  } else {
    console.log(`✓ ${sciezka} — każdy wiersz archiwum należy do którejś sceny`);
  }
}

process.exit(problemow > 0 ? 1 : 0);
