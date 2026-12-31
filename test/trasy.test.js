/**
 * Testy pokrycia tras routera, menu głównego, kafli strony głównej, filtrów i wyszukiwarki.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { zbudujDane, zbudujArtefakt } from '../tools/build.mjs';
import { parsujHash } from '../src/lcdb/router.js';
import { wyrenderujWidok } from '../src/lcdb/main.js';
import { MENU, nazwaTypu } from '../src/lcdb/render.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function zaladuj() {
  const wynik = zbudujDane({ root: ROOT });
  const dane = structuredClone(wynik.indeks);
  for (const [slug, s] of Object.entries(dane.strony)) {
    Object.assign(s, wynik.cialaStron[slug] ?? {});
    s.tekst = wynik.tekstyStron[slug] ?? '';
  }
  dane.coNowegoDziennik = wynik.coNowegoDziennik;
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
  const etykietaAnomalii = 'Anomalie i Zniekształcenia';
  assert.equal(MENU.find((m) => m.href === '#/anomalie')?.etykieta, etykietaAnomalii, 'menu nazywa wspólny katalog bez zacierania podtypu');
  assert.equal(nazwaTypu('anomalia', true), etykietaAnomalii, 'nagłówki i okruszki używają tej samej nazwy mnogiej');
  const kafle = [...homeHtml.matchAll(/class="kafel[^"]*"\s+href="([^"]+)"/g)].map((m) => m[1]);
  // Kafle i górna belka to jeden zestaw linków (ADR 0040): strona główna nie ma belki,
  // więc kafle muszą pokryć dokładnie wszystkie pozycje MENU — bez dubli i bez braków.
  assert.deepEqual([...kafle].sort(), [...MENU.map((m) => m.href)].sort(),
    'kafle strony głównej = pełny zestaw działów z MENU');
  assert.equal(new Set(kafle).size, kafle.length, 'żaden kafel się nie dubluje');
  assert.ok(kafle.includes('#/przeciwnicy') && kafle.includes('#/anomalie'), 'kafle Przeciwników i Anomalii na stronie głównej (ADR 0026)');
  assert.ok(kafle.includes('#/tozsamosci'), 'kafel Tożsamości na stronie głównej prowadzi do listy Tożsamości');
  assert.ok(kafle.includes('#/sceny'), 'kafel Scen — dział, którego belka wcześniej nie miała');
  for (const href of kafle) {
    const dop = parsujHash(href);
    assert.notEqual(dop.nazwa, '404');
    assert.ok(wyrenderujWidok(dop).length > 50);
  }
});

test('rozwijane menu belki nie ma martwej szczeliny i nie blokuje się kursorem (ADR 0040)', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src', 'lcdb', 'style.css'), 'utf8');
  const panel = (css.match(/\.menu-rozwijane \{([\s\S]*?)\}/) || [])[1] ?? '';
  // Panel musi przylegać do grupy. Szczelina `top: 100% + X` przerywała :hover — kursor
  // wjeżdżał w puste miejsce poza grupą i panel znikał w drodze do opcji.
  assert.doesNotMatch(panel, /top:\s*calc\(100%/, 'panel nie może zaczynać się poniżej grupy');
  assert.match(panel, /top:\s*100%/, 'panel przylega do grupy');
  // Odstęp wizualny nadrabia przezroczysty most łapiący kursor.
  assert.match(css, /\.menu-rozwijane::before \{[\s\S]*?top:\s*-[\d.]+rem/, 'most nad marginesem łapie kursor');

  // :hover i :focus-within nie mogą trzymać panelu wbrew zamknięciu klikiem.
  assert.match(css, /\.menu-grupa:not\(\.zamknieta\):hover \.menu-rozwijane/, ':hover respektuje zamknięcie');
  assert.match(css, /\.menu-grupa:not\(\.zamknieta\):focus-within \.menu-rozwijane/, ':focus-within respektuje zamknięcie');

  // Skrypt musi zdejmować blokadę po opuszczeniu grupy, inaczej panel przestałby się otwierać.
  const main = fs.readFileSync(path.join(ROOT, 'src', 'lcdb', 'main.js'), 'utf8');
  assert.match(main, /'mouseout'/, 'blokada zdejmowana po opuszczeniu grupy');
  assert.match(main, /zamknijGrupe\(grupa, \{ naStale: true \}\)/, 'klik w przycisk otwartej grupy zamyka ją na stałe');
});

test('strona główna nie ma górnej belki, a podstrony mają tylko belkę (ADR 0040)', () => {
  zaladuj();
  // Cała nawigacja: MENU (17 pozycji), każda prowadzi do żywego widoku z nagłówkiem h1.
  assert.equal(MENU.length, 17, 'menu ma pełny zestaw: 17 działów');
  const hrefs = MENU.map((m) => m.href);
  assert.equal(new Set(hrefs).size, hrefs.length, 'żadna pozycja menu się nie dubluje');

  // Na stronie głównej nie ma odnośników menu w treści poza kaflami — sprawdzamy, że kafle pokrywają MENU.
  const home = wyrenderujWidok(parsujHash('#/'));
  for (const href of hrefs) {
    assert.ok(home.includes(`href="${href}"`), `strona główna linkuje do ${href}`);
  }

  // Wersja jednoplikowa buduje belkę raz; na stronie głównej ukrywa ją skrypt.
  // Build idzie do katalogu tymczasowego: `npm test` w CI biegnie przed `npm run build`,
  // więc `dist/` może jeszcze nie istnieć, a test nie może zależeć od cudzego artefaktu.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lcdb-powloka-'));
  try {
    const { plik } = zbudujArtefakt({ root: ROOT, outDir: tmp, single: false });
    const html = fs.readFileSync(plik, 'utf8');
    assert.match(html, /naglowekEl\.hidden = naStronieGlownej/, 'skrypt ukrywa belkę na stronie głównej');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Otwarte interpretacje na stronie głównej są LIFO — od najnowszych kart', () => {
  zaladuj();
  const html = wyrenderujWidok(parsujHash('#/'));
  const start = html.indexOf('<h2>Otwarte interpretacje</h2>');
  assert.ok(start >= 0, 'sekcja „Otwarte interpretacje” istnieje na stronie głównej');
  const sekcja = html.slice(start, html.indexOf('</section>', start));
  const hrefs = [...sekcja.matchAll(/href="(#\/[^"#]*)/g)].map((m) => m[1]);
  const lista = hrefs.filter((h) => h !== '#/hipotezy');
  assert.equal(lista.length, 5, 'pięć ostatnich interpretacji (LIFO)');

  const { strony } = globalThis.LCDB_DATA;
  const czasy = lista.map((h) => strony[h.split('/')[2]]?.czas ?? null);
  for (let i = 1; i < czasy.length; i += 1) {
    assert.ok(
      String(czasy[i - 1] ?? '') >= String(czasy[i] ?? ''),
      `LIFO: ${czasy[i - 1]} nie jest starsze niż ${czasy[i]} (${lista[i - 1]} → ${lista[i]})`,
    );
  }
  const najnowszy = Object.values(strony)
    .filter((s) => (s.hipotezy ?? []).length > 0)
    .map((s) => s.czas ?? '')
    .sort()
    .at(-1);
  assert.equal(czasy[0], najnowszy, 'pierwsza pozycja pochodzi z najświeższej karty z interpretacją');
});

test('Podstrona Interpretacje jest LIFO — ta sama kolejność co strona główna', () => {
  zaladuj();
  const html = wyrenderujWidok(parsujHash('#/hipotezy'));
  const start = html.indexOf('<ul class="lista-hipotez">');
  assert.ok(start >= 0, 'lista interpretacji istnieje na podstronie');
  const koniec = html.indexOf('</ul>', start);
  const hrefs = [...html.slice(start, koniec).matchAll(/<a class="karta-tytul" href="(#[^"#]*)/g)].map((m) => m[1]);
  assert.ok(hrefs.length >= 5, 'podstrona ma pełny spis interpretacji');

  const { strony } = globalThis.LCDB_DATA;
  const czasy = hrefs.map((h) => strony[h.split('/')[2]]?.czas ?? null);
  for (let i = 1; i < czasy.length; i += 1) {
    assert.ok(
      String(czasy[i - 1] ?? '') >= String(czasy[i] ?? ''),
      `LIFO: ${czasy[i - 1]} nie jest starsze niż ${czasy[i]} (${hrefs[i - 1]} → ${hrefs[i]})`,
    );
  }

  // Kolejność podstrony zgodna z zajawką na stronie głównej: te same karty na tych samych pozycjach.
  const homeHtml = wyrenderujWidok(parsujHash('#/'));
  const homeStart = homeHtml.indexOf('<h2>Otwarte interpretacje</h2>');
  const homeSekcja = homeHtml.slice(homeStart, homeHtml.indexOf('</section>', homeStart));
  const homeSlugi = [...homeSekcja.matchAll(/href="(#[^"#]*)/g)]
    .map((m) => m[1])
    .filter((h) => h !== '#/hipotezy')
    .map((h) => h.split('/')[2]);
  const podstronaSlugi = hrefs.map((h) => h.split('/')[2]);
  for (let i = 0; i < homeSlugi.length; i += 1) {
    assert.equal(podstronaSlugi[i], homeSlugi[i], `pozycja ${i + 1}: podstrona zgadza się ze stroną główną`);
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

test('lista Tożsamości filtruje się wg organizacji (Biuro, Corp., Stowarzyszenie)', () => {
  zaladuj();
  const wszystkieHtml = wyrenderujWidok(parsujHash('#/tozsamosci'));
  const wszystkie = [...wszystkieHtml.matchAll(/#\/tozsamosc\/([a-z0-9-]+)/g)].map((m) => m[1]);
  const { strony } = globalThis.LCDB_DATA;
  const oczekiwane = Object.values(strony).filter((s) => s.typ === 'tozsamosc');
  assert.equal(wszystkie.length, oczekiwane.length, 'lista bez filtra pokazuje wszystkie Tożsamości');

  assert.match(wszystkieHtml, /Organizacja:/, 'pasek filtrów Tożsamości wg organizacji');
  for (const slug of ['limbus-company', 'biuro-trzonowiec', 'lobotomy-corporation', 'n-corp', 'stowarzyszenie-seven', 'srodkowy-palec']) {
    assert.ok(wszystkieHtml.includes(`#/tozsamosci?frakcje=${slug}`), `przycisk filtra dla ${slug}`);
  }

  const lcb = [...wyrenderujWidok(parsujHash('#/tozsamosci?frakcje=limbus-company')).matchAll(/#\/tozsamosc\/([a-z0-9-]+)/g)].map((m) => m[1]);
  // Dwanaście Tożsamości LCB plus te, których historia związana jest z firmą (Zastępca kierownika LCCB).
  const lcbWszystkie = Object.values(strony).filter((s) => s.typ === 'tozsamosc'
    && [...(s.frakcje ?? [])].includes('limbus-company'));
  assert.equal(lcb.length, lcbWszystkie.length, 'filtr Limbus Company pokazuje wszystkie Tożsamości tej frakcji');
  assert.equal(lcbWszystkie.filter((s) => s.slug.startsWith('lcb-grzesznik-')).length, 12, 'dwanaście Tożsamości LCB Grzesznik');
  assert.deepEqual(lcb.filter((slug) => !slug.startsWith('lcb-grzesznik-')).sort(), [
    'zastepca-kierownika-lccb-ishmael', 'zastepca-kierownika-lccb-rodion', 'zastepca-kierownika-lccb-ryoshu',
  ], 'organizacja dotyczy Tożsamości, nie zatrudnienia Grzesznika w autobusie');
  const ncorp = [...wyrenderujWidok(parsujHash('#/tozsamosci?frakcje=n-corp')).matchAll(/#\/tozsamosc\/([a-z0-9-]+)/g)].map((m) => m[1]);
  // Kolejność idzie za numerem Grzesznika (Don Quixote 8, Heathcliff 9, Rodion 10), nie za tytułem.
  assert.deepEqual(ncorp, ['dzierzaca-faust', 'sredni-mlot-n-corp-don-quixote', 'wielki-mlot-n-corp-meursault', 'maly-mlot-n-corp-heathcliff', 'sredni-mlot-n-corp-rodion', 'ten-ktory-bedzie-dzierzyl-sinclair'], 'filtr N Corp.: Dzierżąca, Mały i oba Średnie Młoty, Wielki Młot i Ten, który będzie dzierżył');
  const seven = [...wyrenderujWidok(parsujHash('#/tozsamosci?frakcje=stowarzyszenie-seven')).matchAll(/#\/tozsamosc\/([a-z0-9-]+)/g)].map((m) => m[1]);
  assert.deepEqual(seven, ['poludniowa-sekcja-6-stowarzyszenia-seven-yi-sang', 'poludniowa-sekcja-4-stowarzyszenia-seven-faust', 'poludniowa-sekcja-6-stowarzyszenia-seven-ryoshu', 'poludniowa-sekcja-4-stowarzyszenia-seven-heathcliff', 'dyrektor-poludniowej-sekcji-6-stowarzyszenia-seven-outis'], 'filtr Seven: Południowa Sekcja 4 i 6 (Yi Sang, Faust, Ryōshū, Heathcliff, Outis)');
  const palec = [...wyrenderujWidok(parsujHash('#/tozsamosci?frakcje=srodkowy-palec')).matchAll(/#\/tozsamosc\/([a-z0-9-]+)/g)].map((m) => m[1]);
  assert.deepEqual(palec, ['mlodszy-brat-srodkowego-palca-meursault'], 'filtr Środkowego Palca: tylko Młodszy Brat');
});

test('lista Tożsamości filtruje się wg przypisania (Standard, sezony)', () => {
  zaladuj();
  const { strony } = globalThis.LCDB_DATA;
  const html = wyrenderujWidok(parsujHash('#/tozsamosci'));
  assert.match(html, /Przypisanie:/, 'pasek filtrów Tożsamości wg przypisania');

  // Każda Tożsamość deklaruje przypisanie — inaczej filtr gubiłby karty.
  const tozsamosci = Object.values(strony).filter((s) => s.typ === 'tozsamosc');
  for (const t of tozsamosci) {
    assert.ok(typeof t.przypisanie === 'string' && t.przypisanie.length > 0, `${t.slug} deklaruje przypisanie`);
  }

  const slugi = (zapytanie) => [...wyrenderujWidok(parsujHash(`#/tozsamosci?${zapytanie}`))
    .matchAll(/#\/tozsamosc\/([a-z0-9-]+)/g)].map((m) => m[1]);

  // Standard: dwanaście Tożsamości LCB bazowych plus te wypuszczone w podstawie.
  const standard = slugi('przypisanie=Standard');
  const standardOczekiwane = tozsamosci.filter((t) => t.przypisanie === 'Standard');
  assert.equal(standard.length, standardOczekiwane.length, 'filtr Standard pokazuje wszystkie Tożsamości podstawy');
  assert.equal(standard.length, 43, 'czterdzieści trzy Tożsamości z podstawy');
  assert.ok(standard.includes('agent-porzadkowy-2-poziomu-w-corp-meursault'));
  assert.ok(standard.includes('zabojca-rodu-ostrza-yi-sang'));
  assert.ok(standard.includes('wakashu-klanu-kurokumo-ryoshu'));
  assert.ok(standard.includes('zespol-krolikow-4-stada-r-corp-heathcliff'));
  assert.ok(standard.includes('zespol-reniferow-4-stada-r-corp-ishmael'));
  assert.ok(standard.includes('wakashu-klanu-kurokumo-rodion'));
  assert.ok(standard.includes('zabojca-rodu-ostrza-sinclair'));
  assert.ok(standard.includes('dyrektor-poludniowej-sekcji-6-stowarzyszenia-seven-outis'));
  assert.deepEqual(slugi('frakcje=stowarzyszenie-shi&przypisanie=Standard').sort(), [
    'dyrektor-poludniowej-sekcji-5-stowarzyszenia-shi-don-quixote',
    'poludniowa-sekcja-5-stowarzyszenia-shi-heathcliff', 'poludniowa-sekcja-5-stowarzyszenia-shi-ishmael',
  ], 'Shi: dyrektorka i dwie odrębne Tożsamości Sekcji 5');
  assert.deepEqual(slugi('frakcje=stowarzyszenie-liu&przypisanie=Standard').sort(), [
    'poludniowa-sekcja-4-stowarzyszenia-liu-ishmael',
    'poludniowa-sekcja-5-stowarzyszenia-liu-hong-lu',
    'poludniowa-sekcja-6-stowarzyszenia-liu-gregor', 'poludniowa-sekcja-6-stowarzyszenia-liu-meursault',
  ], 'trzy Sekcje Liu i obie Tożsamości Sekcji 6 mimo wspólnego tytułu');
  assert.deepEqual(slugi('frakcje=w-corp&przypisanie=Standard').sort(), [
    'agent-porzadkowy-2-poziomu-w-corp-faust', 'agent-porzadkowy-2-poziomu-w-corp-hong-lu',
    'agent-porzadkowy-2-poziomu-w-corp-meursault',
    'agent-porzadkowy-3-poziomu-w-corp-don-quixote',
  ], 'cztery odrębne Tożsamości o tym samym tytule w W Corp.');
  assert.deepEqual(slugi('frakcje=stowarzyszenie-dieci&przypisanie=Standard'),
    ['poludniowa-sekcja-4-stowarzyszenia-dieci-yi-sang'], 'Yi Sang z Dieci należy do podstawy, nie do wydarzenia');

  assert.deepEqual(slugi("przypisanie=Season 1: Orientation [Hell's Chicken]"),
    ['szef-kuchni-r-p-m-ryoshu', 'pomoc-kuchenna-r-p-m-gregor'], "Season 1: Orientation [Hell's Chicken] — szefowa kuchni i pomocnik kuchenny");

  assert.deepEqual(slugi('frakcje=biuro-hak&przypisanie=Walpurgisnacht%20-%20I'),
    ['fikser-biura-hak-hong-lu'], 'Hong Lu należy do Biura Hak, nie do Warsztatu Union');
  assert.deepEqual(slugi('frakcje=lobotomy-corporation&przypisanie=Walpurgisnacht%20-%20II'),
    ['lobotomy-e-g-o-latarnia-don-quixote'], 'Latarnia to Tożsamość z Walpurgisnacht');
  const orientation = slugi('przypisanie=Season 1: Orientation');
  assert.deepEqual(orientation.sort(), [
    'dzierzaca-faust',
    'szef-los-mariachis-sinclair',
    'dyrektor-g-corp-outis',
    'maly-mlot-n-corp-heathcliff',
    'ocalala-pracownica-lobotomy-corporation-faust',
    'sredni-mlot-n-corp-don-quixote',
    'sredni-mlot-n-corp-rodion',
    'szef-gangu-tingtang-hong-lu',
    'zastepca-kierownika-lccb-ishmael',
    'zastepca-kierownika-lccb-rodion',
    'zastepca-kierownika-pierwszej-klasy-g-corp-gregor',
    'wielki-mlot-n-corp-meursault',
    'ten-ktory-bedzie-dzierzyl-sinclair',
  ].sort(), 'Season 1: Orientation — trzynaście Tożsamości');

  assert.deepEqual(slugi('przypisanie=Season 3: Bon Voyage').sort(),
    ['mlodszy-brat-srodkowego-palca-meursault', 'zastepca-kierownika-lccb-ryoshu', 'pierwszy-oficer-pequoda-yi-sang'].sort(), 'Season 3: Bon Voyage — trzy Tożsamości');
  assert.deepEqual(slugi('przypisanie=Season 2: Reminiscence [Specjalne Wydarzenie Listy Obecności]'),
    ['fikser-biura-trzonowiec-yi-sang', 'fikser-biura-trzonowiec-outis']);
  assert.deepEqual(slugi('przypisanie=Season 2: Reminiscence [M.O.R.Z.E.]'), ['fikser-stoczni-trzonowiec-sinclair']);
  // Odsyłacze sprzed spolszczenia prowadzą do tych samych grup.
  assert.deepEqual(slugi('przypisanie=Season 2: Reminiscence [Special Attendance Check Event]'),
    ['fikser-biura-trzonowiec-yi-sang', 'fikser-biura-trzonowiec-outis']);
  assert.deepEqual(slugi('przypisanie=Season 2: Reminiscence [S.E.A]'), ['fikser-stoczni-trzonowiec-sinclair']);
  assert.deepEqual(slugi('frakcje=warsztat-rozany-klucz&przypisanie=Season 2: Reminiscence').sort(),
    ['fikser-warsztatu-rozany-klucz-gregor', 'fikser-warsztatu-rozany-klucz-meursault', 'szef-warsztatu-rozany-klucz-rodion']);
  assert.deepEqual(slugi('frakcje=r-p-m'), ['szef-kuchni-r-p-m-ryoshu', 'pomoc-kuchenna-r-p-m-gregor']);

  // Osobne pule sezonowe i wydarzenia uwzględniają spolszczenia nazw (ADR 0039).
  const znanePrzypisania = new Set([
    'Standard',
    'Walpurgisnacht - I',
    'Walpurgisnacht - II',
    'Season 1: Orientation',
    "Season 1: Orientation [Hell's Chicken]",
    'Season 2: Reminiscence',
    'Season 2: Reminiscence [M.O.R.Z.E.]',
    'Season 2: Reminiscence [Specjalne Wydarzenie Listy Obecności]',
    'Season 3: Bon Voyage',
    'Season 3: Bon Voyage [Poświęcić Ciało, by Zmiażdżyć Kości]',
  ]);
  for (const t of tozsamosci) {
    assert.ok(znanePrzypisania.has(t.przypisanie), `${t.slug}: nieznane przypisanie „${t.przypisanie}” (ADR 0039)`);
  }

  assert.deepEqual(slugi('frakcje=sojusz-wyzwolenia-techniki&przypisanie=Season 2: Reminiscence').sort(),
    ['lobotomy-e-g-o-chlupot-ishmael', 'lobotomy-e-g-o-czerwony-arkusz-sinclair', 'lobotomy-e-g-o-slepy-deszcz-heathcliff', 'rozkwitle-e-g-o-kamelia-yi-sang'], 'Wszystkie cztery Tożsamości Sojuszu w sezonie 2');
  assert.deepEqual(strony['lobotomy-e-g-o-czerwony-arkusz-sinclair'].frakcje, ['sojusz-wyzwolenia-techniki']);
  assert.deepEqual(strony['lobotomy-e-g-o-chlupot-ishmael'].frakcje, ['sojusz-wyzwolenia-techniki'],
    'producent wyposażenia i przeciwnik nie są organizacjami Ishmael');
  // Filtr łączy się z organizacją: Seven w podstawie to Heathcliff, Ryōshū i Yi Sang.
  const sevenStandard = slugi('frakcje=stowarzyszenie-seven&przypisanie=Standard');
  assert.equal(sevenStandard.length, 5, 'Seven: wszystkie pięć Tożsamości z podstawy');
});

test('listy Przeciwników i Anomalii grupują karty po rozdziałach (ADR 0031)', () => {
  zaladuj();
  const html = wyrenderujWidok(parsujHash('#/przeciwnicy'));
  const sekcje = [...html.matchAll(/<details class="grupa-listy">([\s\S]*?)<\/details>/g)].map((m) => m[1]);
  assert.equal(sekcje.length, 7, 'Prolog, cztery Canto, Intervallo I i II, bez Minis I');
  const naglowki = sekcje.map((s) => s.match(/<summary>([\s\S]*?)<\/summary>/)[1]);
  assert.ok(!html.includes('<details class="grupa-listy" open'), 'wszystkie części fabularne są domyślnie zwinięte');
  assert.match(naglowki[0], /Prolog/);
  assert.match(naglowki[1], /Canto I/);
  assert.match(naglowki[2], /Canto II/);
  assert.match(naglowki[3], /Canto III/);
  assert.match(naglowki[4], /Intervallo I/);
  assert.match(naglowki[5], /Canto IV/);
  assert.match(naglowki[6], /Intervallo II/);
  assert.doesNotMatch(naglowki[1].match(/<span class="grupa-listy-tytul">([\s\S]*?)<\/span>/)[1], /<a\b/, 'tekst Canto I nie jest linkiem: kliknięcie nagłówka rozwija grupę');
  assert.match(sekcje[1], /class="grupa-listy-link" href="#\/rozdzial\//, 'osobny link nadal prowadzi do karty rozdziału');
  for (const dron of ['dron-filmujacy-k-corp', 'dron-aresztujacy-k-corp']) {
    assert.equal(sekcje[5].split(`#/przeciwnik/${dron}`).length - 1, 1, `jedna karta dla odmian: ${dron}`);
  }
  assert.ok(!sekcje[4].includes('rosolek-a-k-a-bongi'), 'Bongi trafia do Anomalii, bez drugiej karty');
  for (const rodzaj of ['skolowany', 'zagubiony', 'oszolomiony', 'oslupialy']) {
    assert.ok(sekcje[4].includes(`${rodzaj}-ochroniarz-punktu-kontrolnego-k-corp`), `Intervallo I: ${rodzaj}`);
  }
  assert.equal(sekcje.filter((s) => s.includes('bystry-zbir')).length, 4, 'Bystry zbir pokazuje się w każdym rozdziale, w którym walczył');

  const { strony } = globalThis.LCDB_DATA;
  const wszystkie = Object.values(strony).filter((s) => s.typ === 'przeciwnik');
  const pokazane = new Set([...html.matchAll(/#\/przeciwnik\/([a-z0-9-]+)/g)].map((m) => m[1]));
  assert.equal(pokazane.size, wszystkie.length, 'każdy przeciwnik trafia do jakiejś grupy');

  const anomalieHtml = wyrenderujWidok(parsujHash('#/anomalie'));
  assert.match(anomalieHtml, /<h1>Anomalie i Zniekształcenia<\/h1>/, 'nagłówek listy pokazuje oba terminy katalogowe');
  assert.match(anomalieHtml, /Canto IV[\s\S]*#\/anomalia\/spizowy-byk-lzawiacy/);
  assert.ok(!pokazane.has('spizowy-byk-lzawiacy'));
  for (const slug of ['tata-bongi', 'ostry-tata-bongi']) {
    assert.equal(strony[slug]?.typ, 'anomalia', `${slug} jest osobną nazwą Zniekształcenia`);
    assert.ok(anomalieHtml.includes(`#/anomalia/${slug}`), `${slug} trafia na listę Anomalii i Zniekształceń`);
  }
  const rosolekHtml = wyrenderujWidok(parsujHash('#/anomalia/rosolek-a-k-a-bongi'));
  const tataBongiHtml = wyrenderujWidok(parsujHash('#/anomalia/tata-bongi'));
  const ostryTataHtml = wyrenderujWidok(parsujHash('#/anomalia/ostry-tata-bongi'));
  assert.ok(rosolekHtml.includes('Opiszę owe urocze, a zarazem dziwaczne stworzenia!'), 'karta Rosołka zachowuje jego własny wpis');
  assert.ok(!rosolekHtml.includes('Dziś około godziny 17:20 po raz pierwszy zetknęliśmy się z obiektem.'), 'raporty Taty nie są przypisane do karty Rosołka');
  assert.ok(tataBongiHtml.includes('Dziś około godziny 17:20 po raz pierwszy zetknęliśmy się z obiektem.'), 'pierwszy Dziennik Taty jest widoczny na jego karcie');
  assert.ok(tataBongiHtml.includes('Dziś około godziny 03:10 stoczyliśmy z obiektem znaczącą walkę.'), 'drugi Dziennik Taty jest widoczny na jego karcie');
  assert.ok(ostryTataHtml.includes('Dziś około godziny 22:40 zetknęliśmy się z obiektem.'), 'pierwszy Dziennik Ostrego Taty jest widoczny na jego karcie');
  assert.ok(ostryTataHtml.includes('I to starcie przebiegło tak samo jak rozpoznane wcześniej.'), 'drugi Dziennik Ostrego Taty pokazuje źródłowy wstęp');
  assert.ok(ostryTataHtml.includes('Dziś około godziny 03:10 stoczyliśmy z obiektem znaczącą walkę.'), 'drugi Dziennik zachowuje też powtórzony raport');
  assert.equal(strony.kromer?.typ, 'postac', 'Kromer pozostaje jedną postacią przed przemianą i po niej');
  assert.equal(strony['kromer-boss'], undefined, 'Kromer nie ma drugiej karty po przemianie');
  assert.equal(strony['tingtangowiec-z-wiejskim-akcentem']?.starcia, undefined, 'sam zbieżny tytuł nie przypisuje postaci starć z osobnej karty przeciwnika');
  assert.doesNotMatch(anomalieHtml, /#\/anomalia\/(?:kromer|kromer-boss)/, 'Kromer nie jest duplikowana na liście przemienionych bytów');
  assert.match(strony.kromer?.tekst ?? '', /jej ciało zmienia postać, lecz ona sama pozostaje tą samą osobą/, 'opis Kromer prowadzi przez przemianę bez rozdzielania tożsamości');
  assert.deepEqual(strony.kromer?.starcia.map((st) => st.etap), ['3-22'], 'etap walki trafia do tej samej karty postaci');
  assert.deepEqual(strony.kromer?.rozdzialy, ['canto-iii-unikajacy'], 'rozdział walki pozostaje powiązany z kartą Kromer');
  const kromerHtml = wyrenderujWidok(parsujHash('#/postac/kromer'));
  assert.match(kromerHtml, /Etapy walki — 1[\s\S]*3-22[\s\S]*#\/rozdzial\/canto-iii-unikajacy/, 'Podróż Kromer pokazuje starcie na jej karcie');
  const rozdzialKromerHtml = wyrenderujWidok(parsujHash('#/rozdzial/canto-iii-unikajacy'));
  assert.match(rozdzialKromerHtml, /#\/postac\/kromer/, 'rozdział prowadzi do jedynej karty Kromer');
  assert.equal(strony['wlasciciel-baru-u-eunbong']?.typ, 'postac', 'właściciel Baru u Eunbong pozostaje postacią, nie potwierdzonym przeciwnikiem');
  assert.doesNotMatch(anomalieHtml, /#\/anomalia\/wlasciciel-baru-u-eunbong/, 'właściciel nie trafia na listę jako potwierdzona karta przeciwnika');
  assert.match(strony['tata-bongi']?.tekst ?? '', /Czy Tata Bongi jest Zniekształceniem właściciela Baru u Eunbong\?/, 'tożsamość Taty i właściciela pozostaje jawną hipotezą');
  assert.deepEqual(strony['spizowy-byk-lzawiacy'].starcia.map((st) => st.etap), ['4-3', '4-6', '4-54']);
  const etapyDrona = (slug) => strony[slug].starcia.map((st) => st.etap);
  assert.deepEqual(etapyDrona('dron-filmujacy-k-corp'), ['4-2', '4-3', '4-4', '4-5']);
  assert.deepEqual(etapyDrona('dron-aresztujacy-k-corp'), ['4-2', '4-4', '4-5']);
  assert.equal((anomalieHtml.match(/#\/anomalia\/rosolek-a-k-a-bongi/g) ?? []).length, 1, 'cztery odmiany Bongiego mają jedną kartę');
  assert.deepEqual(strony['tata-bongi'].starcia.map((st) => st.etap), ['5', '9']);
  assert.deepEqual(strony['ostry-tata-bongi'].starcia.map((st) => st.etap), ['9']);
  assert.deepEqual(strony['rosolek-a-k-a-bongi'].starcia.map((st) => st.etap), ['3', '4', '5', '6', '7', '8', '9']);
  assert.match(anomalieHtml, /<details class="grupa-listy">/, 'Anomalie też grupowane w zwijane części');
  assert.ok(!anomalieHtml.includes('<details class="grupa-listy" open'), 'części Anomalii też są domyślnie zwinięte');
  const rozdzialHtml = wyrenderujWidok(parsujHash('#/rozdzial/canto-iv-niezmienny'));
  assert.match(rozdzialHtml, /<h3>Anomalie i Zniekształcenia<\/h3>/, 'panel rozdziału używa wspólnej nazwy katalogu');
  assert.match(anomalieHtml, /Poza rozdziałami[\s\S]*#\/anomalia\/latarnia/);
  const latarnia = wyrenderujWidok(parsujHash('#/anomalia/latarnia'));
  assert.match(latarnia, /W Światach Lustrzanych[\s\S]*#\/tozsamosc\/lobotomy-e-g-o-latarnia-don-quixote/);
  assert.doesNotMatch(latarnia, /<h2>Starcia<\/h2>|Pierwsze starcie/);
  assert.doesNotMatch(wyrenderujWidok(parsujHash('#/frakcje')), /grupa-listy/, 'pozostałe listy bez grup');

  const filtrHtml = wyrenderujWidok(parsujHash('#/przeciwnicy?frakcje=szczury'));
  assert.match(filtrHtml, /grupa-listy/, 'filtr frakcji zawęża listę, ale grupy zostają');
  assert.ok(!filtrHtml.includes('Tingtangowiec nielubiący fasoli'), 'filtr szczurów odrzuca tingtangowców');
});

test('strona postaci spoza dwunastki ma szkielet Portret → W skrócie → Podróż według rozdziałów (ADR 0024)', () => {
  zaladuj();
  const html = wyrenderujWidok(parsujHash('#/postac/vergilius'));
  const h2 = [...html.matchAll(/<h2>([^<]*)<\/h2>/g)].map((m) => m[1]);
  assert.deepEqual(h2.slice(0, 3), ['Portret', 'W skrócie', 'Podróż']);
  assert.match(html, /<h3[^>]*><a href="#\/postac\/vergilius\/prolog-selva-oscura">Prolog<\/a><\/h3>[\s\S]*<h3[^>]*><a href="#\/postac\/vergilius\/canto-i-nieprzynalezny">Canto I<\/a><\/h3>/);
  assert.match(html, /Sceny z udziałem — \d+/);
  assert.doesNotMatch(html, /<h2>W opowieści<\/h2>/);
});

test('Podróż na podstronach rozdziałów: karta ma zajawki, podstrona całą treść rozdziału (ADR 0028)', () => {
  zaladuj();
  const dane = globalThis.LCDB_DATA;
  const karta = wyrenderujWidok(parsujHash('#/postac/gregor'));
  assert.match(karta, /class="podroz-zajawka"/);
  assert.match(karta, /Cała Podróż: Canto I →/);
  // Akapit z końca Canto I nie stoi już na karcie, tylko na podstronie.
  const zdanie = 'choć sam się dusi';
  const podroz = dane.strony.gregor.boksy.find((b) => b.tytul === 'Podróż').html;
  assert.ok(podroz.includes(zdanie), 'zdanie jest w źródle Podróży Gregora');
  assert.ok(!karta.includes(zdanie), 'karta pokazuje tylko zajawkę');

  const traf = parsujHash('#/postac/gregor/canto-i-nieprzynalezny#hip-x');
  assert.deepEqual([traf.nazwa, traf.parametry.slug, traf.parametry.rozdzial, traf.kotwica], ['podroz', 'gregor', 'canto-i-nieprzynalezny', 'hip-x']);
  const pod = wyrenderujWidok(traf);
  assert.match(pod, /<h1>Gregor — Canto I<\/h1>/);
  assert.ok(pod.includes(zdanie));
  assert.match(pod, /<h2>Podróż — Canto I<\/h2>/);
  assert.match(pod, /rel="prev">← Prolog</);
  assert.match(pod, /cała karta: Gregor/);
  assert.match(pod, /pasek-grzesznika/, 'Grzesznik ma na podstronie swój pasek');

  // Hipoteza z Podróży prowadzi na podstronę, a jej kotwica tam jest.
  // Rozstrzygnięcie pojedynczego pytania nie powinno zmieniać testu tras.
  const cel = Object.values(dane.strony).find((s) => s.typ === 'postac'
    && s.hipotezy?.some((h) => h.podstrona === 'canto-i-nieprzynalezny'));
  assert.ok(cel, 'przykład hipotezy w Podróży z Canto I');
  const hip = cel.hipotezy.find((h) => h.podstrona === 'canto-i-nieprzynalezny');
  const link = `#/postac/${cel.slug}/${hip.podstrona}#${hip.kotwica}`;
  assert.ok(wyrenderujWidok(parsujHash(link)).includes(`id="${hip.kotwica}"`));
  assert.ok(wyrenderujWidok(parsujHash('#/hipotezy')).includes(link));
  // Hipoteza spoza Podróży zostaje na karcie.
  const zKarty = Object.values(dane.strony).flatMap((s) => s.hipotezy ?? []).filter((h) => !h.podstrona);
  assert.ok(zKarty.length > 0);

  assert.equal(wyrenderujWidok(parsujHash('#/postac/gregor/nie-ma-takiego')).includes('Nie ma takiej karty'), true);
  assert.equal(parsujHash('#/frakcja/g-corp/canto-i-nieprzynalezny').nazwa, '404');
});

test('dziennik: najnowsze wpisy na stronie, starsze w archiwum o stałej numeracji (ADR 0028)', () => {
  zaladuj();
  const d = globalThis.LCDB_DATA.coNowegoDziennik;
  const strona = wyrenderujWidok(parsujHash('#/co-nowego'));
  assert.equal((strona.match(/<h2[^>]*>\d{4}-\d{2}-\d{2}/g) ?? []).length, Math.min(5, d.liczbaWpisow));
  assert.match(strona, /<h2>Archiwum dziennika<\/h2>/);
  assert.ok(d.archiwum.length >= 1);
  const suma = 5 + d.archiwum.reduce((s, c) => s + c.liczba, 0);
  assert.equal(suma, d.liczbaWpisow, 'każdy wpis jest dokładnie w jednym miejscu');
  assert.ok(d.archiwum.slice(0, -1).every((c) => c.liczba === 8), 'pełne części mają po 8 wpisów');
  const czesc1 = wyrenderujWidok(parsujHash('#/co-nowego/archiwum/1'));
  assert.match(czesc1, /Ostatnio opowiedziane — część 1/);
  assert.match(czesc1, /najnowsze wpisy/);
  assert.match(wyrenderujWidok(parsujHash('#/co-nowego/archiwum/999')), /Nie ma takiej karty/);
});

function escapeRegExp(t) { return String(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

test('E.G.O ma własną listę, karty i rząd na pasku Grzesznika (ADR 0041)', () => {
  zaladuj();
  const { strony } = globalThis.LCDB_DATA;
  const ega = Object.values(strony).filter((s) => s.typ === 'ego');

  // Dwanaście podstawowych E.G.O — po jednym na Grzesznika.
  assert.equal(ega.length, 42, 'trzynaście podstawowych i dwadzieścia dziewięć wyłącznych E.G.O');
  assert.equal(new Set(ega.map((e) => e.grzesznik)).size, 12, 'wszyscy Grzesznicy mają E.G.O');

  const lista = wyrenderujWidok(parsujHash('#/ego'));
  assert.match(lista, /<h1[^>]*>E\.G\.O/, 'lista E.G.O ma nagłówek');
  for (const e of ega) {
    assert.ok(lista.includes(`#/ego/${e.slug}`), `lista prowadzi do karty ${e.slug}`);
    const karta = wyrenderujWidok(parsujHash(`#/ego/${e.slug}`));
    assert.match(karta, new RegExp(escapeRegExp(e.tytul)), `${e.slug}: tytuł na karcie`);
    assert.match(karta, /href="#\/ego"/, 'karta E.G.O prowadzi do listy E.G.O');
    // Pasek Grzesznika pokazuje jego E.G.O, a karta Grzesznika — kafelek.
    const grzesznik = wyrenderujWidok(parsujHash(`#/postac/${e.grzesznik}`));
    assert.ok(grzesznik.includes(`#/ego/${e.slug}`), `karta Grzesznika ${e.grzesznik} prowadzi do E.G.O`);
  }

  // Kolejność z pola `kolejnosc` — kafelek pierwszego E.G.O stoi przed drugim na stronie Grzesznika.
  const podwojne = Object.values(strony).filter((s) => s.typ === 'ego' && s.grzesznik === 'yi-sang');
  assert.equal(podwojne.length, 4);
  assert.equal(parsujHash('#/ego/nie-ma-takiego').nazwa, 'encja');
  assert.match(wyrenderujWidok(parsujHash('#/ego/nie-ma-takiego')), /Nie ma takiej karty/);
});

test('lista E.G.O filtruje się wg Grzesznika i przypisania; Tożsamości też wg Grzesznika', () => {
  zaladuj();
  const { strony } = globalThis.LCDB_DATA;
  const ega = Object.values(strony).filter((s) => s.typ === 'ego');
  const html = wyrenderujWidok(parsujHash('#/ego'));

  // Jawny filtr Grzesznika i momentu wydania (ADR 0041).
  assert.match(html, /Grzesznik:/, 'pasek filtrów E.G.O po Grzeszniku');
  assert.match(html, /Przypisanie:/, 'pasek filtrów E.G.O po przypisaniu');
  const slugi = (zapytanie) => [...wyrenderujWidok(parsujHash(`#/ego?${zapytanie}`))
    .matchAll(/#\/ego\/([a-z0-9-]+)/g)].map((m) => m[1]);

  assert.deepEqual(slugi('grzesznik=yi-sang&przypisanie=Season 1: Orientation'), ['plomien-czwartej-zapalki']);
  for (const e of ega) {
    assert.deepEqual(slugi(`grzesznik=${e.grzesznik}`).sort(), ega.filter((x) => x.grzesznik === e.grzesznik).map((x) => x.slug).sort(), `filtr Grzesznika ${e.grzesznik} zwraca tylko jego E.G.O`);
  }
  assert.equal(slugi('przypisanie=Standard').length, 22, 'podstawowe, Gwóźdź Klątwy, Pustka Jest Formą, obie Latarnie, Rozdzieracz Wymiarów i Słup Telegraficzny to Standard');
  assert.equal(slugi('grzesznik=yi-sang&przypisanie=Standard').length, 3, 'filtry łączą się w zapytaniu');

  // Lista bez filtra stoi w kolejności Grzeszników (Yi Sang 1 … Gregor 12).
  const kolejnosc = [...html.matchAll(/#\/ego\/([a-z0-9-]+)/g)].map((m) => m[1]);
  assert.deepEqual(kolejnosc, ega.slice().sort((a, b) => strony[a.grzesznik].numer_grzesznika - strony[b.grzesznik].numer_grzesznika || a.kolejnosc - b.kolejnosc).map((e) => e.slug),
    'karty E.G.O w kolejności Grzeszników');

  // Tożsamości: ten sam filtr Grzesznika, obok organizacji i przypisania.
  const tozs = wyrenderujWidok(parsujHash('#/tozsamosci'));
  assert.match(tozs, /Grzesznik:/, 'pasek filtrów Tożsamości po Grzeszniku');
  const grzesznikTozs = [...wyrenderujWidok(parsujHash('#/tozsamosci?grzesznik=gregor'))
    .matchAll(/#\/tozsamosc\/([a-z0-9-]+)/g)].map((m) => m[1]);
  assert.ok(grzesznikTozs.includes('pomoc-kuchenna-r-p-m-gregor'), 'filtr Grzesznika Tożsamości zwraca Gregora');
  assert.ok(grzesznikTozs.every((slug) => strony[slug].grzesznik === 'gregor'), 'żadna obca Tożsamość nie przecieka');
});

test('Minis I–III ma osobną Podróż Dantego po Intervallo I', () => {
  zaladuj();
  const podroz = wyrenderujWidok(parsujHash('#/postac/dante/minis-i'));
  assert.match(podroz, /<h1>Dante — Minis I–III<\/h1>/);
  assert.match(podroz, /rel="prev">← Intervallo I</);
  assert.match(podroz, /LCB-PDA/);
  assert.match(podroz, /punkt-startu/);
});

test('typ E.G.O jest widoczny na kartach, a jego filtr zachowuje pozostałe wybory', () => {
  zaladuj();
  const widok = (hash) => wyrenderujWidok(parsujHash(hash));
  const lista = widok('#/ego');
  assert.match(lista, /Typ: TETH/);
  for (const typ of ['ZAYIN', 'TETH', 'HE', 'WAW', 'ALEPH']) {
    assert.ok(lista.includes(`#/ego?typ_ego=${typ}`));
  }
  assert.match(widok('#/ego?grzesznik=ryoshu&typ_ego=ZAYIN'), /#\/ego\/soda/);
  assert.match(widok('#/ego?grzesznik=ishmael&typ_ego=TETH'), /#\/ego\/rozowe-pozadanie/);
  assert.match(widok('#/ego?grzesznik=sinclair&typ_ego=TETH'), /#\/ego\/nadchodzacy-dzien/);
  assert.match(widok('#/ego?grzesznik=hong-lu&typ_ego=TETH'), /#\/ego\/soda-hong-lu/);
  const wybrane = widok('#/ego?grzesznik=yi-sang&typ_ego=TETH');
  assert.match(wybrane, /#\/ego\/plomien-czwartej-zapalki/);
  assert.doesNotMatch(wybrane, /#\/ego\/z-lotu-wrony/);
  assert.ok(wybrane.includes('href="#/ego?grzesznik=yi-sang&amp;typ_ego=ZAYIN"'));
  assert.ok(wybrane.includes('href="#/ego?grzesznik=yi-sang"'));
  assert.match(widok('#/ego?typ_ego=ALEPH'), /Pokaż wszystkie/);
  assert.match(widok('#/ego/plomien-czwartej-zapalki'), /typ_ego=TETH">TETH/);
  assert.match(widok('#/postac/yi-sang'), /Typ: ZAYIN/);
});

test('tagi kart: osobno od przypisania i typu, również na starszych kartach', async () => {
  zaladuj();
  const { sprawdzPodpisKarty } = await import('../src/lcdb/registry.js');
  const widok = (hash) => wyrenderujWidok(parsujHash(hash));
  const liu = 'poludniowa-sekcja-5-stowarzyszenia-liu-hong-lu';
  const { strony } = globalThis.LCDB_DATA;
  for (const [slug, tag] of [['soda-hong-lu', 'Wellcheers'], ['zal', 'Porzucony Morderca'], ['soda', 'Wellcheers'], ['dozywotni-gulasz', 'Bazylizupa'], ['gwozdz-klatwy', 'Obolały Miś'], ['plomien-czwartej-zapalki', 'Spalona Dziewczynka']]) {
    assert.deepEqual(strony[slug].tagi_karty, [tag]);
    assert.ok(widok(`#/ego/${slug}`).includes(tag));
    assert.doesNotMatch(widok(`#/ego/${slug}`), /tagi_karty=/);
  }
  assert.deepEqual(strony[liu].tagi_karty, ['Fikserzy', 'Stowarzyszenie Liu']);
  for (const lista of ['#/ego', '#/tozsamosci']) {
    assert.doesNotMatch(widok(lista), /Tag karty:|tagi_karty=/);
    assert.equal(widok(lista + '?tagi_karty=Fikserzy'), widok(lista));
  }
  assert.doesNotMatch(widok('#/tozsamosc/' + liu), /tagi_karty=/);
  assert.equal(sprawdzPodpisKarty(strony[liu], 'Standard · Fikserzy').length, 1);
  assert.equal(sprawdzPodpisKarty(strony['dozywotni-gulasz'], 'HE · Inny · Standard').length, 3);
});

test('cechy przeciwników są danymi kontekstowymi, nie etykietami ani filtrami', () => {
  zaladuj();
  const { strony } = globalThis.LCDB_DATA;
  const oczekiwane = {
    'zbir-rachmistrz': ['Zaułki'], 'bystry-zbir': ['Zaułki'], 'wyglodnialy-zbir': ['Zaułki'], 'herszt-zbirow': ['Zaułki'],
    'obdarty-weteran': ['Zaułki'], 'zdziwiony-weteran': ['Zaułki'], 'podly-weteran': ['Zaułki'], 'wsciekly-weteran': ['Zaułki'],
    'pyskaty-weteran': ['Zaułki'], 'ostry-weteran': ['Zaułki'], 'zahartowany-weteran': ['Zaułki'], 'posepny-weteran': ['Zaułki'],
    'zgorznialy-weteran': ['Zaułki'], 'dyrektor-z-dawnego-g-corp': ['Zaułki'],
    'wspominany-zrozpaczony-weteran': ['G Corp.'], 'wspominany-zblakany-weteran': ['G Corp.'],
    'wspominany-skorodowany-weteran': ['G Corp.'], 'wspominany-gnijacy-dyrektor-z-dawnego-g-corp': ['G Corp.'],
    'tingtangowiec-ktory-chcial-byc-grozny': ['Syndykat', 'Zaułki', 'Gang Tingtang'],
    'tingtangowiec-nielubiacy-fasoli': ['Syndykat', 'Zaułki', 'Gang Tingtang'],
    'tingtangowiec-z-wiejskim-akcentem-w-zaulkow': ['Syndykat', 'Zaułki', 'Gang Tingtang'],
    'szef-gangu-tingtang': ['Syndykat', 'Zaułki', 'Gang Tingtang'],
    'wyprezony-ochroniarz-kasyna': ['Zaułki'], 'pewny-siebie-ochroniarz-kasyna': ['Zaułki'],
    'opanowany-ochroniarz-kasyna': ['Zaułki'], 'szef-ochrony-kasyna': ['Zaułki'],
    'wesoly-mariachi': ['Syndykat', 'Zaułki', 'Los Mariachis'], 'zwawy-mariachi': ['Syndykat', 'Zaułki', 'Los Mariachis'],
    'rozgrzewajacy-sie-czlonek-tieqiu': ['Syndykat', 'Zaułki', 'Ekipa Tieqiu'],
    'grozny-czlonek-tieqiu': ['Syndykat', 'Zaułki', 'Ekipa Tieqiu'],
    'aida': ['Syndykat', 'Zaułki', 'Los Mariachis'],
  };
  assert.equal(Object.keys(oczekiwane).length, 31);
  for (const [slug, tagi] of Object.entries(oczekiwane)) assert.deepEqual(strony[slug].tagi_karty, tagi, slug);
  const widok = wyrenderujWidok(parsujHash('#/przeciwnik/tingtangowiec-ktory-chcial-byc-grozny'));
  assert.doesNotMatch(widok, /Tag karty:|tagi_karty=/);
  const lista = wyrenderujWidok(parsujHash('#/przeciwnicy'));
  assert.doesNotMatch(lista, /tagi_karty=|Tag karty:/);
  assert.equal(wyrenderujWidok(parsujHash('#/przeciwnicy?tagi_karty=Syndykat')), lista);
});

test('cechy drugiej paczki przeciwników pozostają kontekstem, nie filtrem', () => {
  zaladuj();
  const { strony } = globalThis.LCDB_DATA;
  const korporacja = ['K Corp.'];
  const inquis = ['N Corp.', 'Fanatyk N Corp.'];
  const sojusz = ['Sojusz Wyzwolenia Techniki'];
  const rozany = ['Fikserzy', 'Warsztat Różany Klucz'];
  const ego = ['Sprzęt E.G.O', 'Sojusz Wyzwolenia Techniki'];
  const oczekiwane = {
    'spokojny-ochroniarz-punktu-kontrolnego-k-corp': korporacja,
    'milczacy-ochroniarz-punktu-kontrolnego-k-corp': korporacja,
    'niewzruszony-ochroniarz-punktu-kontrolnego-k-corp': korporacja,
    'niezawodny-ochroniarz-punktu-kontrolnego-k-corp': korporacja,
    'usluzny-inkwizytor-n-corp': inquis,
    'posluszny-inkwizytor-n-corp': inquis,
    'oddany-inkwizytor-n-corp': inquis,
    'inkwizytor-oprawca-n-corp': inquis,
    'inkwizytor-n-corp-biegly-w-przesluchaniach': inquis,
    'opetany-obsesja-inkwizytor-n-corp': inquis,
    'rozradowany-inkwizytor-n-corp': inquis,
    'guido-wytrwaly': inquis,
    'inkwizytor-sadysta-n-corp': inquis,
    'nieustraszony-inkwizytor-n-corp': inquis,
    'skolowany-ochroniarz-punktu-kontrolnego-k-corp': korporacja,
    'zagubiony-ochroniarz-punktu-kontrolnego-k-corp': korporacja,
    'oszolomiony-ochroniarz-punktu-kontrolnego-k-corp': korporacja,
    'oslupialy-ochroniarz-punktu-kontrolnego-k-corp': korporacja,
    'dron-filmujacy-k-corp': korporacja,
    'dron-aresztujacy-k-corp': korporacja,
    'prymitywny-robot-z-pila-tarczowa': sojusz,
    'prymitywny-robot-z-kula-burzaca': sojusz,
    'ukonczony-robot-z-pila-tarczowa': sojusz,
    'ukonczony-robot-z-kula-burzaca': sojusz,
    'solidny-robot-zlozony': sojusz,
    'dumny-fikser-rozany-klucz': rozany,
    'drzacy-fikser-rozany-klucz': rozany,
    'szef-warsztatu-rozany-klucz-niko': rozany,
    'pewny-siebie-fikser-rozany-klucz': rozany,
    'przerazony-ochroniarz-k-corp': korporacja,
    'skamienialy-ochroniarz-k-corp': korporacja,
    'zhakowany-dron-regeneracyjny-k-corp': korporacja,
    'zaniepokojony-pracownik-k-corp': korporacja,
    'zastraszony-pracownik-k-corp': korporacja,
    'lobotomy-e-g-o-chlupot': ego,
    'lobotomy-e-g-o-czerwony-arkusz': ego,
    'strachliwy-ochroniarz-k-corp': korporacja,
    'lobotomy-e-g-o-czerwony-arkusz-marile': ego,
  };
  assert.equal(Object.keys(oczekiwane).length, 38);
  for (const [slug, tagi] of Object.entries(oczekiwane)) assert.deepEqual(strony[slug].tagi_karty, tagi, slug);
  const lista = wyrenderujWidok(parsujHash('#/przeciwnicy'));
  assert.equal(wyrenderujWidok(parsujHash('#/przeciwnicy?tagi_karty=K%20Corp.')), lista);
  const widok = wyrenderujWidok(parsujHash('#/przeciwnik/lobotomy-e-g-o-czerwony-arkusz-marile'));
  assert.doesNotMatch(widok, /Tag karty:|tagi_karty=/);
});
