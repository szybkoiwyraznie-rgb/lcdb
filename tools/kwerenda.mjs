#!/usr/bin/env node
/**
 * Kwerenda powiązań po dostawie (ADR 0033).
 *
 * Uruchomienie:
 *   npm run kwerenda -- --od <commit>              # lista „do sprawdzenia” od zmian między <commit> a stanem roboczym
 *   npm run kwerenda -- --od <a> --do <b>          # zakres a..b
 *   npm run kwerenda -- --zmienione slug1,slug2    # zmiany podane z palca
 *   npm run kwerenda -- --od <commit> --zapisz docs/audits/RRRR-MM-DD-kwerenda-<temat>.md
 *   npm run kwerenda -- --sprawdz docs/audits/<plik>.md   # DONE: czy wszystkie węzły mają werdykt
 *
 * Zasięg: jeden krok od każdej zmienionej karty, po powiązaniach deklaratywnych (pola-relacji
 * i wikilinki z hipotez), w stronę „o czym karta deklaruje, że jest”. Węzły strukturalne
 * (rozdział, epizod, wątek) wymagają sprawdzenia same, ale nie rozszerzają zasięgu. Gdy przegląd
 * stwierdzi, że dostawa zmienia kolejny węzeł, sesja edytuje go i ponawia kwerendę od nowego
 * commitu — ta kaskada pogłębia sieć dopiero tam, gdzie zmiana faktycznie zaszła (ADR 0033).
 * `--glebokosc N` rozszerza zasięg swobodnie (na decyzję właściciela).
 *
 * Wyjście 0: lista wygenerowana / audyt kompletny. Wyjście 1: brak zmian do sprawdzenia
 * albo audyt niekompletny (zostają niezamknięte pola `- [ ]` albo węzeł bez werdyktu).
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { wczytajStrony } from './content-loader.mjs';
import { kwerendaPowiazan, GLEBOKOSC_KWERENDY } from '../src/lcdb/kwerenda.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const argumenty = process.argv.slice(2);
const opcja = (nazwa) => {
  const i = argumenty.indexOf(nazwa);
  return i >= 0 ? argumenty[i + 1] : undefined;
};
const maFlaga = (nazwa) => argumenty.includes(nazwa);

function zmienionePliki(od, doZakresu) {
  const zakres = doZakresu ? `${od}..${doZakresu}` : od;
  const wyjscie = execFileSync('git', ['diff', '--name-only', '--diff-filter=ACMR', zakres, '--', 'content/'], {
    cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
  });
  const slugi = new Set();
  for (const linia of wyjscie.split('\n')) {
    const m = linia.trim().match(/^content\/[\p{L}\p{N}_-]+\/([\p{L}\p{N}._-]+\.md)$/u);
    if (!m || m[1] === 'README.md') continue;
    slugi.add(m[1].replace(/\.md$/, ''));
  }
  return [...slugi];
}

function werdyktyZAudytu(plik) {
  const tekst = fs.readFileSync(plik, 'utf8');
  const pozycje = [...tekst.matchAll(/^- \[( |x|X)\] `([\p{L}\p{N}-]+)`/gmu)];
  return {
    zamkniete: pozycje.filter((m) => m[1].toLowerCase() === 'x').map((m) => m[2]),
    otwarte: pozycje.filter((m) => m[1] === ' ').map((m) => m[2]),
    wszystkie: pozycje.map((m) => m[2]),
  };
}

/** Slugi zmienionych kart z nagłówka audytu (`Zakres zmian: … zmienione karty: \`a\`, \`b\` …`). */
function zmienioneZAudytu(plik) {
  const tekst = fs.readFileSync(plik, 'utf8');
  const linia = tekst.split('\n').find((l) => l.includes('Zakres zmian:') && l.includes('zmienione karty:'));
  const m = linia?.match(/zmienione karty: (.+?) ·/) ?? linia?.match(/zmienione karty: (.+)$/);
  return [...(m?.[1] ?? '').matchAll(/`([a-z0-9-]+)`/g)].map((x) => x[1]);
}

const sprawdz = opcja('--sprawdz');
if (sprawdz) {
  if (!fs.existsSync(sprawdz)) {
    console.error(`✗ brak pliku audytu ${sprawdz}`);
    process.exit(1);
  }
  const { zamkniete, otwarte, wszystkie } = werdyktyZAudytu(sprawdz);
  console.log(`Audyt ${sprawdz}: ${zamkniete.length} zamkniętych, ${otwarte.length} otwartych.`);
  for (const slug of otwarte.slice(0, 20)) console.log(`  · do sprawdzenia: ${slug}`);
  // Punkt stały (ADR 0033): domknięcie sieci od zapisanego zakresu zmian musi mieć checkbox na
  // każdym węźle. Nowe powiązania w treści (albo zmiany dopisane po audycie) widać od razu.
  const zmienione = zmienioneZAudytu(sprawdz);
  if (zmienione.length > 0) {
    const zamkniecie = kwerendaPowiazan(wczytajStrony({ root: ROOT }), zmienione, { glebokosc: Number(opcja('--glebokosc') ?? GLEBOKOSC_KWERENDY) });
    const brakujace = zamkniecie.filter((w) => !wszystkie.includes(w.slug)).map((w) => w.slug);
    if (brakujace.length > 0) {
      console.log(`\n✗ sieć urosła od zapisu audytu: ${brakujace.length} węzł(y) bez checkboxa:`);
      for (const slug of brakujace.slice(0, 20)) console.log(`  · ${slug}`);
      console.log('Ponów `npm run kwerenda -- --od <commit> --zapisz ' + sprawdz + '` i nadaj werdykty (ADR 0033).');
      process.exit(1);
    }
    const nadmiarowe = wszystkie.filter((s) => !zamkniecie.some((w) => w.slug === s));
    if (nadmiarowe.length > 0) console.log(`(informacyjnie: ${nadmiarowe.length} checkbox(ów) poza bieżącym domknięciem sieci — zostają jako nadgorliwe)`);
  }
  if (otwarte.length > 0) {
    console.log(`✗ kwerenda niekompletna — DONE dopiero po werdykcie na każdym węźle (ADR 0033).`);
    process.exit(1);
  }
  console.log('✓ kwerenda kompletna — wszystkie węzły mają werdykt, sieć pokryta w całości (punkt stały, DONE).');
  process.exit(0);
}

const od = opcja('--od') ?? 'HEAD~1';
const doZakresu = opcja('--do');
const glebokosc = Number(opcja('--glebokosc') ?? GLEBOKOSC_KWERENDY);
const zmienioneArg = opcja('--zmienione');
const zmienione = zmienioneArg
  ? zmienioneArg.split(',').map((s) => s.trim()).filter(Boolean)
  : zmienionePliki(od, doZakresu);

if (zmienione.length === 0) {
  console.log(`Brak zmienionych kart w content/ (${doZakresu ? `${od}..${doZakresu}` : `od ${od}`}) — nie ma czego sprawdzać.`);
  process.exit(0);
}

const wpisy = kwerendaPowiazan(wczytajStrony({ root: ROOT }), zmienione, { glebokosc });
const zmienioneWPrzeciwienstwie = wpisy.filter((w) => w.zmieniona).length;
const zHipotezami = wpisy.filter((w) => w.hipotezy.length > 0).length;
console.log(`Kwerenda powiązań (ADR 0033): ${zmienione.length} zmienion(a/y), głębokość ${glebokosc}, ${wpisy.length} węzł(y) do sprawdzenia (${zHipotezami} z hipotezami).\n`);

const wiersze = [];
for (const w of wpisy) {
  const skad = w.zmieniona ? 'zmiana' : `↳ ${w.sciezka.join(' → ')}`;
  const etykieta = `- [ ] \`${w.slug}\` — ${w.typ}, dystans ${w.dystans} (${skad})`;
  const hipotezy = w.hipotezy.map((h) => `    - hipoteza pewnosc=${h.pewnosc}${h.pytanie ? `: „${h.pytanie}”` : ` (${h.sekcja})`}${h.pewnosc > 0 ? '' : ''}`);
  const interp = w.ostatnia_interpretacja ? `    - ostatnia interpretacje: ${w.ostatnia_interpretacja}` : '';
  // ADR 0036: karta deklaruje relację polem, ale nie mówi o niej w treści — przegląd musi
  // zobaczyć konkretne slugi, inaczej werdykt „bez zmian” przechodzi obok brakującego akapitu.
  const czlonkowie = w.brakujacyCzlonkowie?.length
    ? [`    - **brak wzmianki o członkach frakcji (${w.brakujacyCzlonkowie.length}):** ${w.brakujacyCzlonkowie.map((c) => `\`${c.slug}\``).join(', ')}`]
    : [];
  const powiazania = w.brakujacePowiazania?.length
    ? [`    - **brak wzmianki o powiązaniach z pól (${w.brakujacePowiazania.length}):** ${w.brakujacePowiazania.map((p) => `\`${p.pole}:${p.slug}\``).join(', ')}`]
    : [];
  wiersze.push([etykieta, ...hipotezy, interp, ...czlonkowie, ...powiazania].filter(Boolean).join('\n'));
}
const raport = wiersze.join('\n\n');
console.log(raport);

const zapisz = opcja('--zapisz');
if (zapisz) {
  const dzis = new Date().toISOString().slice(0, 10);
  const plik = zapisz === '' ? path.join(ROOT, 'docs/audits', `${dzis}-kwerenda.md`) : (path.isAbsolute(zapisz) ? zapisz : path.join(ROOT, zapisz));
  fs.mkdirSync(path.dirname(plik), { recursive: true });
  const naglowek = [
    `# Kwerenda powiązań po dostawie (${dzis})`,
    '',
    `Zakres zmian: \`${doZakresu ? `${od}..${doZakresu}` : `od ${od}`}\` · zmienione karty: ${zmienione.map((s) => `\`${s}\``).join(', ')} · głębokość: ${glebokosc} (ADR 0033).`,
    '',
    'Werdykt na **każdym** węźle wypełnia znamiona DONE dostawy. Węzły z hipotezami wymagają jawnej decyzji:',
    'aktualizacja (z `interpretacje:` wg ADR 0007) albo „bez zmian — dostawa nic nie zmienia w tym temacie”.',
    '',
    raport,
    '',
  ].join('\n');
  if (fs.existsSync(plik)) {
    // Tryb scalania (punkt stały, ADR 0033): istniejące węzły z werdyktami zostają nietknięte,
    // dopisujemy tylko bloki NOWYCH węzłów; nagłówek dostaje bieżący zakres zmian.
    const stary = fs.readFileSync(plik, 'utf8');
    const istniejace = new Set([...stary.matchAll(/^- \[(?: |x|X)\] `([a-z0-9-]+)`/gm)].map((m) => m[1]));
    const noweBloki = wiersze.filter((_, i) => !istniejace.has(wpisy[i].slug));
    const liniaZakresu = stary.split('\n').findIndex((l) => l.includes('Zakres zmian:'));
    const nowyZakres = `Zakres zmian: \`${doZakresu ? `${od}..${doZakresu}` : `od ${od}`}\` · zmienione karty: ${zmienione.map((s) => `\`${s}\``).join(', ')} · głębokość: ${glebokosc} (ADR 0033).`;
    const zlepek = liniaZakresu >= 0
      ? stary.split('\n').map((l, i) => (i === liniaZakresu ? nowyZakres : l)).join('\n').trimEnd() + '\n\n' + noweBloki.join('\n\n') + '\n'
      : naglowek;
    fs.writeFileSync(plik, zlepek);
    console.log(`\n✓ audyt zaktualizowany: ${path.relative(ROOT, plik)} — dopisano ${noweBloki.length} now(ych/y) węzł(y), zachowano ${istniejace.size} checkbox(ów) z werdyktami.`);
  } else {
    fs.writeFileSync(plik, naglowek);
    console.log(`\n✓ szkielet audytu: ${path.relative(ROOT, plik)}`);
  }
}
