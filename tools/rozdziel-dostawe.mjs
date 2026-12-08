#!/usr/bin/env node
/**
 * Rozdział dostawy mieszanej na archiwa `rozgrywka/zapisy/` (ADR 0020).
 *
 * Uruchomienie:
 *   npm run dostawa -- /tmp/lc/LC_3_5.txt                 # plan: sekcje, rodzaje, proponowane nazwy
 *   npm run dostawa -- /tmp/lc/LC_3_5.txt --zapisz        # zapis archiwów (nigdy nie nadpisuje)
 * Opcje:
 *   --rozdzial <slug>   rozdział do nazw archiwów (domyślnie: z nagłówka fabuły „# Limbus Company — <rozdział>”,
 *                       a bez niego — rozdział ostatniej rozegranej sceny)
 *   --data RRRR-MM-DD   data w nazwach (domyślnie: dziś, UTC)
 *   --etap N-M          etap dostawy bez żadnego nagłówka etapu (domyślnie: etap ostatniej rozegranej sceny)
 *
 * Nazwa pliku dostawy nie ma znaczenia — rodzaj każdej sekcji rozpoznaje się po treści.
 * Sekcja nierozpoznana zatrzymuje zapis: nowy rodzaj materiału wymaga decyzji (nowe ADR).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rozdzielDostawe, proponowanaNazwaArchiwum, rozdzialDostawy, etapyBezFabuli, etapySekcji } from '../src/lcdb/dostawa.js';
import { wczytajStrony, wczytajZapisy, wczytajPostep } from './content-loader.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ZAPISY = path.join(ROOT, 'rozgrywka', 'zapisy');

const argumenty = process.argv.slice(2);
const opcja = (nazwa) => {
  const i = argumenty.indexOf(nazwa);
  return i >= 0 ? argumenty[i + 1] : undefined;
};
const zapisz = argumenty.includes('--zapisz');
const plik = argumenty.find((a, i) => !a.startsWith('--') && !['--rozdzial', '--data', '--etap'].includes(argumenty[i - 1]));

if (!plik || !fs.existsSync(plik)) {
  console.error('Użycie: npm run dostawa -- <plik dostawy> [--rozdzial <slug>] [--data RRRR-MM-DD] [--etap N-M] [--zapisz]');
  process.exit(1);
}

function domyslnyRozdzial() {
  const postep = wczytajPostep({ root: ROOT });
  const strony = wczytajStrony({ root: ROOT });
  const scena = strony.find((s) => s.typ === 'scena' && s.slug === postep?.ostatnia_scena);
  const epizod = strony.find((s) => s.typ === 'epizod' && s.slug === scena?.epizod);
  return epizod?.rozdzial ?? 'rozdzial';
}

const data = opcja('--data') ?? new Date().toISOString().slice(0, 10);
const istniejace = wczytajZapisy({ root: ROOT });
const nastepnyNumer = 1 + Math.max(0, ...[...istniejace.keys()]
  .map((k) => Number(path.basename(k).match(/^\d{4}-\d{2}-\d{2}-(\d{3})-/)?.[1] ?? 0)));

// Dostawa bez nagłówka etapu (LC_1_11b) to dalszy ciąg misji ostatniej rozegranej sceny.
function domyslnyEtap() {
  const postep = wczytajPostep({ root: ROOT });
  const scena = wczytajStrony({ root: ROOT }).find((s) => s.typ === 'scena' && s.slug === postep?.ostatnia_scena);
  return String(scena?.numer_sceny ?? '').replace(/[a-z]$/, '') || null;
}

const sekcje = rozdzielDostawe(fs.readFileSync(plik, 'utf8'), { etapDomyslny: opcja('--etap') ?? domyslnyEtap() });
const rozdzial = opcja('--rozdzial') ?? rozdzialDostawy(sekcje) ?? domyslnyRozdzial();
console.log(`Dostawa ${path.basename(plik)}: ${sekcje.length} sekcj(e/i), rozdział „${rozdzial}”, data ${data}\n`);

let numer = nastepnyNumer;
let nieznanych = 0;
const doZapisu = [];
for (const s of sekcje) {
  const juz = [...istniejace].find(([, t]) => t.trimEnd() === s.tekst.trimEnd());
  const etapy = s.etapy.length > 0 ? ` · etapy ${s.etapy.join(', ')}` : '';
  console.log(`[${s.rodzaj}] wiersze ${s.od}–${s.do}${etapy}`);
  console.log(`   ${s.naglowek.slice(0, 100)}`);
  if (s.rodzaj === 'nieznany') {
    nieznanych += 1;
    console.log('   ✗ nierozpoznany rodzaj — zatrzymaj się i zdecyduj (nowy rodzaj = nowe ADR, ADR 0020)\n');
    continue;
  }
  if (juz) {
    console.log(`   = już zarchiwizowane jako ${juz[0]} — pomijam\n`);
    continue;
  }
  const nazwa = proponowanaNazwaArchiwum(s, { data, numer, rozdzial });
  numer += 1;
  doZapisu.push({ nazwa, tekst: s.tekst });
  console.log(`   → rozgrywka/zapisy/${nazwa}\n`);
}

// Deployment bez fabuły to etap bez fabuły (ADR 0037): wypisz deklaracje do frontmattera,
// żeby nie trzeba było ich zgadywać ani odkładać etapu do archiwum przyszłości.
const stronyBiezace = wczytajStrony({ root: ROOT });
// Etapy już obsłużone: zarchiwizowane zestawienia przeciwników (nie tylko te z tej dostawy).
const etapyZestawienia = [...istniejace]
  .filter(([k]) => k.endsWith('-przeciwnicy.md'))
  .flatMap(([, t]) => etapySekcji(t));
const bezFabuli = etapyBezFabuli(sekcje, stronyBiezace, { rozdzial, etapyZestawienia });
if (bezFabuli.length > 0) {
  const wgEpizodu = new Map();
  for (const w of bezFabuli) {
    if (!wgEpizodu.has(w.epizod)) wgEpizodu.set(w.epizod, []);
    wgEpizodu.get(w.epizod).push(w.etap);
  }
  console.log('Zestawienie obejmuje etapy bez fabuły w tej dostawie — nie czekaj na scenę (ADR 0037):');
  for (const [epizod, etapy] of wgEpizodu) {
    console.log(`   ✓ etapy ${etapy.join(', ')} → dopisz do etapy_bez_fabuly epizodu „${epizod ?? '?'}”`);
    console.log('     treść zestawienia jest w pełni używalna: karty przeciwników, ## Przeciwnicy epizodu, wzmianki na kartach frakcji');
  }
  console.log('');
}

if (nieznanych > 0) {
  console.log(`✗ ${nieznanych} sekcj(a/e) bez rozpoznanego rodzaju — nic nie zapisano.`);
  process.exit(2);
}
if (!zapisz) {
  console.log(doZapisu.length > 0 ? 'Plan gotowy. Zapis: dodaj --zapisz.' : 'Nic nowego do zapisania.');
  process.exit(0);
}
for (const { nazwa, tekst } of doZapisu) {
  const cel = path.join(ZAPISY, nazwa);
  if (fs.existsSync(cel)) {
    console.error(`✗ ${nazwa} już istnieje — archiwa są nietykalne, przerwano.`);
    process.exit(1);
  }
}
for (const { nazwa, tekst } of doZapisu) {
  fs.writeFileSync(path.join(ZAPISY, nazwa), tekst);
  console.log(`✓ zapisano rozgrywka/zapisy/${nazwa}`);
}
