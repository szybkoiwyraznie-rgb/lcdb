/**
 * Brama języka kroniki (ADR 0012).
 *
 * Widoczna treść kroniki opowiada o świecie przedstawionym i opowieści. Brama łapie tylko
 * terminy, które nie mają w opowieści innego znaczenia niż techniczne albo mechaniczne:
 * angielskie nazwy narzędzi („markdown”, „frontmatter”, „commit”), żargon gacha („gacha”,
 * „uptie”, „threadspin”) i rachunki walki z zestawień („HP”, „sloty akcji”, „moc bazowa”).
 *
 * Zwykłych polskich słów (np. „właściciel”, „baza”, „plik”, „moneta”, „gracz”) brama nie
 * zakazuje — mogą paść w setkach kontekstów, także w słowach postaci (ADR 0012 p. 4).
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { zbudujDane } from '../tools/build.mjs';
import { parsujHash } from '../src/lcdb/router.js';
import { wyrenderujWidok } from '../src/lcdb/main.js';
import { hrefDlaSlug, hrefListy, hrefPodrozy } from '../src/lcdb/links.js';
import { rozdzialyPostaci } from '../src/lcdb/render-podroz.js';
import { TYPY_STRON } from '../src/lcdb/registry.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Zakazane wyrażenia w widocznej treści czytelniczej (poza dosłownymi cytatami `:::zapis`).
 * Tylko terminy techniczne i mechaniczne, nigdy zwykłe słowa języka polskiego.
 */
export const ZAKAZANE_WZORCE = [
  // Terminy techniczne silnika i Gita (angielskie, bez znaczenia w opowieści)
  { re: /\b(?:frontmatter|markdown|wikilink|commit|pull request)\b/i, powod: 'zakaz terminów technicznych silnika' },
  // Język gry jako programu i mechaniki gacha
  { re: /\b(?:gameplay|tutorial)\b/i, powod: 'zakaz słownictwa interfejsu gry' },
  { re: /\b(?:gacha|uptie|threadspin|lunacy)\b/i, powod: 'zakaz żargonu mechaniki gacha i ulepszeń' },
  { re: /\bskill\s*[123]\b/i, powod: 'zakaz opisywania umiejętności językiem slotów walki' },
  // Parametry walki z zestawień przeciwników (ADR 0013 p. 3, ADR 0019): z zestawień bierzemy tylko nazwy.
  // „Pociski HP” to nazwa własna Osobliwości K Corp. ze sceny (Vergilius: „Osobliwością K Corp. są pociski HP”) —
  // wolno ją cytować, bo mówi świat, a nie tabela walki. Sam „HP” jako parametr zostaje zakazany.
  // Archiwum 256: „Podaję ampułkę HP.” to dosłowny komunikat drona, nie liczba punktów.
  { re: /(?<!Podaję ampułkę )(?<!Pocisk(?:i|ów|ami|ach|om) )(?<!pocisk(?:i|ów|ami|ach|om) )\b(?:HP|SP)\b/, powod: 'zakaz parametrów walki (punkty zdrowia, poczytalność)' },
  { re: /\bslot(?:y|ów|ach|ami)? akcji\b/i, powod: 'zakaz parametrów walki' },
  { re: /\bmoc(?:y)? (?:bazow\w*|monet\w*)\b/i, powod: 'zakaz rachunków walki (moce, monety)' },
  { re: /\bpr(?:ó|o)g(?:i|ów)? oszołomienia\b/i, powod: 'zakaz parametrów walki' },
  { re: /\bfal(?:a|i|ę|ą)\s+\d/i, powod: 'zakaz mówienia o falach przeciwników' },
  { re: /\bodpornoś(?:ć|ci)\s*[×x]/i, powod: 'zakaz mnożników obrażeń' },
  // Opisy ciosów przeciwników (ADR 0019 p. 7): kolor grzechu nic nie wnosi (wskazówka właściciela 2026-12-03)
  { re: /(?<![\p{L}\p{N}])w kolorze (?:Żądzy|Gniewu|Pychy|Obżarstwa|Lenistwa|Zazdrości|Przygnębienia|Smutku)(?![\p{L}\p{N}])/u, powod: 'zakaz wymieniania kolorów grzechów w opisach ciosów' },
  { re: /(?<![\p{L}\p{N}])grzech(?:u)? (?:Żądzy|Gniewu|Pychy|Obżarstwa|Lenistwa|Zazdrości|Przygnębienia|Smutku|Gniew|Pycha|Obżarstwo|Lenistwo|Zazdrość|Przygnębienie|Smutek)(?![\p{L}\p{N}])/u, powod: 'zakaz fabularnego tłumaczenia grzechów w opisach ciosów' },
  { re: /(?<![\p{L}\p{N}])z (?:Żądzy|Gniewu|Pychy|Obżarstwa|Lenistwa|Zazdrości|Przygnębienia|Smutku)(?![\p{L}\p{N}])/u, powod: 'zakaz wymieniania kolorów grzechów w opisach ciosów' },
  { re: /\bGrzech wyróżniony\b/, powod: 'zakaz parametrów grzechu z katalogu Tożsamości' },
  // Numer porządkowy z katalogu gier jest daną meta (LESSONS 2.14, poprawka właściciela 2026-12-07):
  // karta tożsamości mówi „kolejna Tożsamość”, nigdy „trzecia Tożsamość”.
  { re: /(?<![\p{L}\p{N}])(?:Pierwsz|Drug|Trzeci|Czwart|Piąt|Szóst|Siedzim|Ósm|Dziewiąt|Dziesiąt)[\p{L}]*\s+(?:\[\[tozsamosci\|)?Tożsamoś/iu, powod: 'zakaz liczebnika porządkowego Tożsamości (kolejna, nie trzecia)' },
  // Ta sama zasada dla Grzesznika w rodzaju męskim („jego drugi Grzesznik LCB”), bo kartę
  // Tożsamości otwiera imię Grzesznika, a nie słowo „Tożsamość”. Zaimek dzierżawczy w wzorcu
  // odsiewa zwykłe opowiadanie („jest pierwszym Grzesznikiem, który głośno mówi”), które liczy
  // ludzi w scenie, a nie pozycje w katalogu.
  { re: /(?:jego|jej|swój|swoj[\p{L}]*|swoich|ich)\s+(?:Pierwsz|Drug|Trzeci|Czwart|Piąt|Szóst|Siedzim|Ósm|Dziewiąt|Dziesiąt)[\p{L}]*\s+(?:\[\[grzesznicy\|)?Grzesznik/iu, powod: 'zakaz liczebnika porządkowego Grzesznika (kolejny, nie trzeci)' },
  // Język procesu powstawania (decyzja właściciela, 2026-12-04): kronika mówi o świecie,
  // nigdy o sobie — o dostawach, materiałach, hipotezach i ich pewności, rewizjach czy ADR.
  // Czasownik „dostawać” (= otrzymywać) i „materiał” w lp. należą do języka świata — zostają.
  { re: /(?<![\p{L}\p{N}])dostaw(?:a|y|ę|ą|ie|e|om|ami|ach)(?![\p{L}\p{N}])|(?<![\p{L}\p{N}])dostawc[\p{L}\p{N}]*/iu, powod: 'zakaz języka „dostawa” — kronika opowiada świat, nie proces (właściciel 2026-12-04)' },
  { re: /(?<![\p{L}\p{N}])hipotez[\p{L}\p{N}]*/iu, powod: 'zakaz języka „hipotez” w prozie widoków (właściciel 2026-12-04)' },
  { re: /(?<![\p{L}\p{N}])(?:wzrosła(?: też)?|rośnie|podniosła się) pewność(?![\p{L}\p{N}])/iu, powod: 'zakaz języka pewności w prozie widoków (właściciel 2026-12-04)' },
  { re: /pewność (?:rośnie|wzrosła|poprzedniego)(?![\p{L}\p{N}])/iu, powod: 'zakaz języka pewności w prozie widoków (właściciel 2026-12-04)' },
  { re: /(?<![\p{L}\p{N}])(?:niska|niższa|wysoka|wyższa|duża|mała) pewność(?![\p{L}\p{N}])/iu, powod: 'zakaz języka pewności w prozie widoków (właściciel 2026-12-04)' },
  { re: /(?<![\p{L}\p{N}])zrewidowan[\p{L}\p{N}]*/iu, powod: 'zakaz języka rewizji w prozie widoków (właściciel 2026-12-04)' },
  { re: /(?<![\p{L}\p{N}])ADR\s*\d+/iu, powod: 'zakaz odsyłaczy do ADR w widokach (właściciel 2026-12-04)' },
  { re: /(?<![\p{L}\p{N}])encyklopedi[\p{L}\p{N}]*/iu, powod: 'zakaz mówienia o obiekcie gry — zamiast tego „objaśnienia” (właściciel 2026-12-04)' },
  { re: /(?<![\p{L}\p{N}])materia(?:ły|łów|łom|łami|łach)(?![\p{L}\p{N}])/iu, powod: 'zakaz mówienia o materiałach źródłowych (właściciel 2026-12-04)' },
  // Katalog Tożsamości i zestawienia (ADR 0019 p. 7, ADR 0022): bez rachunków i etykiet ekranu gry.
  { re: /\bpasywk\w*/i, powod: 'zakaz żargonu zdolności stałych z katalogu Tożsamości' },
  { re: /\bEX CLEAR\b/, powod: 'zakaz etykiet sytuacji z ekranu gry' },
  { re: /\bpoz\.\s*\d+\b/i, powod: 'zakaz poziomów przeciwników z zestawień' },
  { re: /\b(?:Wzrost|Spadek) Mocy Ataku\b/, powod: 'zakaz statusów walki z katalogu Tożsamości' },
  { re: /\bLicznik(?:a|iem)? (?:Zatonięcia|Rozerwania|Wstrząsu|Oddechu|Krwawienia|Poparzenia)\b/i, powod: 'zakaz statusów walki z katalogu Tożsamości' },
  { re: /\bw\s+wariancie\s+(?:pierwszym|drugim|trzecim)\b/i, powod: 'zakaz numerowania wariantów przeciwników z zestawień' },
  { re: /\bliczby\s+i\s+pozycje\b/i, powod: 'zakaz opisywania rozmieszczenia w tabelach zestawień' },
];

export function wytnijTekstWidoczny(html) {
  // Dosłowne cytaty z samej gry (<div class="zapis-tekst">…</div>) to materiał źródłowy,
  // a nie odautorski język kroniki — wycinamy je przed kontrolą stylu kroniki.
  const bezZapisu = String(html ?? '').replace(/<div class="zapis-tekst">[\s\S]*?<\/div>/g, ' ');
  return bezZapisu
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export function znajdzNaruszeniaJezyka(tekst) {
  const naruszenia = [];
  for (const { re, powod } of ZAKAZANE_WZORCE) {
    const m = tekst.match(re);
    if (m) naruszenia.push(`„${m[0]}” (${powod})`);
  }
  return naruszenia;
}

test('żaden widok kroniki nie używa słownictwa meta, warsztatowego ani growo-mechanicznego', () => {
  const wynik = zbudujDane({ root: ROOT });
  const dane = structuredClone(wynik.indeks);
  for (const [slug, s] of Object.entries(dane.strony)) {
    Object.assign(s, wynik.cialaStron[slug] ?? {});
    s.tekst = wynik.tekstyStron[slug] ?? '';
  }
  dane.coNowegoDziennik = wynik.coNowegoDziennik;
  globalThis.LCDB_DATA = dane;

  const podstronyPodrozy = Object.values(dane.strony)
    .filter((s) => s.typ === 'postac')
    .flatMap((s) => rozdzialyPostaci(s).rozdzialy.map(({ rozdzial }) => hrefPodrozy(s.slug, rozdzial.slug)));
  const stronyArchiwum = (dane.coNowegoDziennik?.archiwum ?? []).map((a) => `#/co-nowego/archiwum/${a.numer}`);

  const trasy = [
    '#/', '#/chronologia', '#/rozdzialy', '#/grzesznicy', '#/hipotezy', '#/tagi', '#/szukaj', '#/co-nowego', '#/o-bazie',
    ...TYPY_STRON.map((t) => hrefListy(t)),
    ...Object.values(dane.strony).map((s) => hrefDlaSlug(s.slug, s.typ)),
    ...podstronyPodrozy,
    ...stronyArchiwum,
  ];

  const bledy = [];
  for (const trasa of trasy) {
    const html = wyrenderujWidok(parsujHash(trasa));
    const tekst = wytnijTekstWidoczny(html);
    const naruszenia = znajdzNaruszeniaJezyka(tekst);
    if (naruszenia.length > 0) {
      bledy.push(`${trasa}: ${naruszenia.join('; ')}`);
    }
  }

  assert.deepEqual(bledy, []);
});

test('brama języka wykrywa celowo wstrzyknięte terminy techniczne i mechaniczne', () => {
  for (const probka of [
    'Zaktualizowano markdown i frontmatter karty.',
    'Na banerze gacha po Uptie odblokowuje się tę postać.',
    'Ma 78 HP i dwa sloty akcji.',
    'Pasywka bojowa działa od drugiego poziomu.',
    'Zamaszysty cios wychodzi w kolorze Żądzy.',
    'Dźgnięcie przychodzi z grzechu Żądzy i bije dwiema monetami.',
    'Trzecia Tożsamość Rodion prowadzi ją do N Corp.',
    'To jego drugi Grzesznik LCB.',
    'Jej pierwszym Grzesznikiem był LCB Grzesznik.',
  ]) {
    assert.ok(
      znajdzNaruszeniaJezyka(probka).length > 0,
      `brama powinna odrzucić zdanie: "${probka}"`,
    );
  }
});

test('brama języka przepuszcza zwykłe polskie słowa', () => {
  for (const probka of [
    'Właściciel mieszkania naciskał o czynsz.',
    'Baza wojskowa G Corp. leżała pod miastem, a w pliku akt brakowało stron.',
    'Agent biura przyniósł skrzynkę monet, a gracz w karty przegrał wszystko.',
    'Rzadkość tego okazu i niskie morale żołnierzy nie dziwiły nikogo.',
    'Rozgrywka między weteranami skończyła się, zanim ktoś zdążył kliknąć zapalniczką.',
    'Pracownicy dostawali też granaty z gazem toksycznym do obezwładniania Anomalii.',
    'Firma widzi w nim materiał na pracownika.',
  ]) {
    assert.deepEqual(znajdzNaruszeniaJezyka(probka), [], `brama nie powinna odrzucać zdania: "${probka}"`);
  }
});

test('ZAKAZANE_WZORCE obejmują język procesu powstawania (właściciel 2026-12-04)', () => {
  for (const probka of [
    'Dostawa objaśnień przyniosła nowe fakty.',
    'Hipoteza o paliwie się wzmocniła, a nowe hipotezy czekają.',
    'Wzrosła też pewność, że to nie przypadek.',
    'Pewność rośnie wraz z kolejnymi scenami.',
    'Opowieść nie łączy tych obrazów wprost — stąd niska pewność.',
    'Zrewidowana wersja rozbija wcześniejsze brzmienie.',
    'Zgodnie z ADR 0017 cytaty pozostają dosłowne.',
    'Encyklopedia podaje pełny wykaz umiejętności.',
    'Materiały zebrane z pierwszych rozdziałów mówią coś innego.',
  ]) {
    assert.ok(
      znajdzNaruszeniaJezyka(probka).length > 0,
      `brama powinna odrzucać język procesu: "${probka}"`,
    );
  }
});

test('komunikat drona nie jest rachunkiem punktów', () => {
  assert.deepEqual(znajdzNaruszeniaJezyka('Podaję ampułkę HP.'), []);
  assert.ok(znajdzNaruszeniaJezyka('Podaję ampułkę HP. Przywraca 20 HP.').length);
});
