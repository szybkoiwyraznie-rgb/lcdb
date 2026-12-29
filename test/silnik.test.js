/**
 * Testy jednostkowe czystych modułów silnika kroniki Limbus Company (`src/lcdb/*`).
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import { SLUG_RE, slugify, parseWikilinks, hrefDlaSlug, hrefListy } from '../src/lcdb/links.js';
import { parseFrontmatter } from '../src/lcdb/frontmatter.js';
import {
  renderMarkdown, POCHODZENIA, RODZAJE_TRESCI, POZIOMY_WYCOFANE, czyPewnosc,
} from '../src/lcdb/markdown.js';
import {
  sprawdzHistorieTozsamosci, sprawdzKartyEgo, policzElementySceny, walidujStrone, sprawdzGraniceFabuly, sprawdzWiernoscSceny, zbudujRejestr,
  niepokryteWierszeZapisu, czyArchiwumWskazowek, czyArchiwumAkt, rodzajArchiwum, sprawdzWiernoscCytatow,
  czyArchiwumPiosenki, niepokryteWierszeKart, sprawdzZagniezdzoneWarstwy, sprawdzEtapyBezFabuli,
  czyArchiwumPrzeciwnikow, rozbierzPrzeciwnikow, nazwyPrzeciwnikow, brakujaceNazwyPrzeciwnikow, sprawdzGranicePrzeciwnikow,
} from '../src/lcdb/registry.js';
import { historiaInterpretacjiHtml } from '../src/lcdb/render.js';
import { rozdzielDostawe, rozpoznajRodzajSekcji, proponowanaNazwaArchiwum, rozdzialDostawy, etapyBezFabuli } from '../src/lcdb/dostawa.js';
import { rodzajArchiwum as rodzajPoNazwie } from '../src/lcdb/registry.js';
import fs from 'node:fs';
import { generatorIdBoksow, spisBoksowHtml } from '../src/lcdb/spis-boksow.js';
import { czyPoprawnaData, czyPoprawnaDataCzas } from '../src/lcdb/czas.js';

test('slugify sprowadza polskie znaki do ASCII i pilnuje wzorca SLUG_RE', () => {
  assert.equal(slugify('Złota Gałąź'), 'zlota-galaz');
  assert.equal(slugify('  Dzielnica 4 — Zaułki!  '), 'dzielnica-4-zaulki');
  assert.equal(slugify('Pieśń I: Wyrzutek'), 'piesn-i-wyrzutek');
  assert.equal(slugify('LCB Grzesznik — Ryōshū'), 'lcb-grzesznik-ryoshu');
  assert.equal(slugify('Mephistophélès'), 'mephistopheles');
  for (const t of ['Złota Gałąź', 'Mężczyzna o Czerwonych Oczach', 'Dystrykt 4']) {
    assert.match(slugify(t), SLUG_RE);
  }
});

test('parseWikilinks oraz hrefDlaSlug obsługują typy stron lcdb (także Tożsamości — ADR 0023)', () => {
  assert.deepEqual(
    parseWikilinks('Tekst [[dante]] i [[mefistofeles|autobus]]').map(({ slug, etykieta }) => ({ slug, etykieta })),
    [{ slug: 'dante', etykieta: null }, { slug: 'mefistofeles', etykieta: 'autobus' }],
  );
  assert.equal(hrefDlaSlug('zwierzeta-mistrzyni', 'frakcja'), '#/frakcja/zwierzeta-mistrzyni');
  assert.equal(hrefDlaSlug('dystrykt-4', 'dzielnica'), '#/dzielnica/dystrykt-4');
  assert.equal(hrefListy('frakcja'), '#/frakcje');
  assert.equal(hrefListy('dzielnica'), '#/dzielnice');
  assert.equal(hrefDlaSlug('lcb-grzesznik-yi-sang', 'tozsamosc'), '#/tozsamosc/lcb-grzesznik-yi-sang');
  assert.equal(hrefListy('tozsamosc'), '#/tozsamosci');
});

test('czas.js sprawdza kalendarzowo daty RRRR-MM-DD i RRRR-MM-DD GG:MM', () => {
  assert.equal(czyPoprawnaData('2026-11-25'), true);
  assert.equal(czyPoprawnaData('2024-02-29'), true);
  assert.equal(czyPoprawnaData('2026-02-29'), false);
  assert.equal(czyPoprawnaDataCzas('2026-11-25 14:30'), true);
  assert.equal(czyPoprawnaDataCzas('2026-11-25 25:00'), false);
});

test('frontmatter czyta skalary, listy, skalar blokowy | oraz adresy http(s)', () => {
  const { data, body } = parseFrontmatter(`---
typ: postac
slug: przyklad
tytul: "Grzesznik: nr 10"
numer_grzesznika: 10
tagi: [a, b]
zrodla:
  - https://pl.wikipedia.org/wiki/Boska_komedia
interpretacje:
  - data: "2026-11-25 12:00"
    fragment: Opis
    zmiana: Doprecyzowanie po kolejnej scenie.
    poprzednio: |
      Pierwszy akapit dawnego wniosku.

      Drugi akapit z symbolem # w środku.
---

Treść
`);
  assert.equal(data.numer_grzesznika, 10);
  assert.deepEqual(data.zrodla, ['https://pl.wikipedia.org/wiki/Boska_komedia']);
  assert.equal(data.interpretacje.length, 1);
  assert.match(data.interpretacje[0].poprzednio, /Drugi akapit z symbolem #/);
  assert.equal(body.trim(), 'Treść');
});

test('frontmatter odrzuca błędną składnię i niezacytowany dwukropek', () => {
  assert.throws(() => parseFrontmatter('---\ntagi:\n  - a\n b\n---\n'), /frontmatter/);
  assert.throws(() => parseFrontmatter('---\ntytul: a: b\n---\n'), /cudzysłów/);
});

test('renderer pilnuje czterech warstw pochodzenia, kwerendy ze źródłem i pewności hipotez', () => {
  const bezPoziomu = renderMarkdown('Goły akapit', { wymagajPoziomu: true });
  assert.ok(bezPoziomu.problemy.some((p) => /bez pochodzenia/.test(p)));

  const kwerendaBez = renderMarkdown('{{kwerenda\nTwierdzenie bez przypisu.\n}}', { wymagajPoziomu: true });
  assert.ok(kwerendaBez.problemy.some((p) => /bez źródła/.test(p)));

  const kwerendaOk = renderMarkdown(
    '{{kwerenda\nTwierdzenie. {{zrodlo tytul="Boska komedia" adres="https://pl.wikipedia.org/wiki/Boska_komedia" data="2026-11-25"}}\n}}',
    { wymagajPoziomu: true },
  );
  assert.deepEqual(kwerendaOk.problemy, []);
  assert.match(kwerendaOk.html, /class="zrodla"/);

  const hipoteza = renderMarkdown('{{model pewnosc=75 pytanie="Czy zegar cofa czas?"\nWniosek.\n}}', { wymagajPoziomu: true });
  assert.deepEqual(hipoteza.problemy, []);
  assert.match(hipoteza.html, /rodzaj-interpretacja/);
  assert.match(hipoteza.html, /pewność 75%/);
  assert.match(hipoteza.html, /<div class="naglowek-fragmentu hipoteza-naglowek"><h4>Czy zegar cofa czas\?<\/h4>/,
    'boks hipotezy podaje swoje pytanie (ADR 0030)');

  const interpretacjaBezNazwy = renderMarkdown('{{model pewnosc=75\nWniosek.\n}}', { wymagajPoziomu: true });
  assert.ok(interpretacjaBezNazwy.problemy.some((p) => p.includes('pytanie')),
    'interpretacja bez pytanie= jest błędem (ADR 0030)');

  const pytanieNaDostawie = renderMarkdown('{{dostawa pytanie="X?"\nTekst.\n}}', { wymagajPoziomu: true });
  assert.ok(pytanieNaDostawie.problemy.some((p) => p.includes('pytanie')),
    'pytanie= poza interpretacją jest błędem (ADR 0030)');

  const blednaPewnosc = renderMarkdown('{{opracowanie pewnosc=50\nTekst.\n}}', { wymagajPoziomu: true });
  assert.ok(blednaPewnosc.problemy.some((p) => /przysługuje tylko/.test(p)));

  assert.deepEqual(POCHODZENIA, ['dostawa', 'opracowanie', 'kwerenda', 'model']);
  assert.ok(RODZAJE_TRESCI.includes('interpretacja'));
  assert.equal(czyPewnosc(100), true);
  assert.equal(czyPewnosc(101), false);

  for (const [stary, nowy] of Object.entries(POZIOMY_WYCOFANE)) {
    const r = renderMarkdown(`{{${stary}\nTekst\n}}`, { wymagajPoziomu: true });
    assert.ok(r.problemy.some((x) => x.includes(nowy)), `${stary} -> ${nowy}`);
  }
});

test('konwencje zapisu Limbus Company: etykiety z tytułem w nawiasie, mowa zegara \\<…> i komentarze <!-- S001B -->', () => {
  const md = `{{dostawa
:::zapis
<!-- S001B -->

Darkness. Utter darkness.

**Wolf** (*???*): Look at that.

\\<You dare…?!>

*— Przed walką —*

**Lion:** Quit yelling and get behind me.
:::
}}`;

  const elem = policzElementySceny(md);
  assert.equal(elem.kwestie, 3, 'dwie kwestie z etykietą mówcy + jedna kwestia zegara \\<…>');
  assert.equal(elem.narracja, 1, 'komentarz HTML i separator walki nie zawyżają narracji');
  assert.equal(elem.razem, 4);

  const out = renderMarkdown(md, { wymagajPoziomu: true });
  assert.deepEqual(out.problemy, []);
  assert.doesNotMatch(out.html, /S001B/, 'komentarz techniczny węzła nie wycieka do widoku');
  assert.doesNotMatch(out.html, /\\&lt;/, 'backslash sprzed nawiasu mowy zegara jest zdejmowany');
  assert.match(out.html, /&lt;You dare…\?!&gt;/, 'mowa zegara renderuje się w nawiasach ostrokątnych');
});

test('walidacja specyficznych pól Limbus Company oraz twardej granicy fabuły', () => {
  const { bySlug } = zbudujRejestr([]);
  const zlyGrzesznik = walidujStrone({
    typ: 'postac',
    slug: 'ktos',
    tytul: 'Ktoś',
    numer_grzesznika: 14,
    body: '## Opis\n\n{{opracowanie\nTekst.\n}}',
  }, { bySlug });
  assert.ok(zlyGrzesznik.some((p) => /numer_grzesznika/.test(p)));

  const zlaDzielnica = walidujStrone({
    typ: 'dzielnica',
    slug: 'd-27',
    tytul: 'Dzielnica 27',
    numer_dzielnicy: 27,
    body: '## Opis\n\n{{opracowanie\nTekst.\n}}',
  }, { bySlug });
  assert.ok(zlaDzielnica.some((p) => /numer_dzielnicy/.test(p)));

  const granicaProblemy = sprawdzGraniceFabuly(
    [
      { slug: 'scena-1', kolejnosc: 1 },
      { slug: 'scena-2', kolejnosc: 2 },
    ],
    { ostatnia_scena: 'scena-1' },
  );
  assert.ok(granicaProblemy.some((p) => /za granicą rozegranej fabuły/.test(p)));

  const wiernosc = sprawdzWiernoscSceny(
    { typ: 'scena', slug: 'scena-1', body: ':::zapis\nZmienione zdanie.\n:::' },
    'Oryginalne zdanie z archiwum.',
  );
  assert.ok(wiernosc.some((p) => /nie jest dosłownym fragmentem/.test(p)));
});

test('historia zachowuje dane dawnych źródeł jako tekst, bez aktywnych znaczników', () => {
  const poprzednio = 'Dawny opis. {{zrodlo tytul="A & B" adres="https://example.org/a" data="2026-11-26"}}\n\n'
    + '{{zrodlo adres="https://example.org/b" data="2026-11-27" tytul="<i>Drugi</i>"}}';
  const wpis = { data: '2026-11-28 12:00', fragment: 'Opis', zmiana: 'Korekta.', poprzednio };
  const html = historiaInterpretacjiHtml({ interpretacje: [wpis] }, 'Opis');
  assert.ok(html.includes('A &amp; B, 2026-11-26, https://example.org/a'));
  assert.ok(html.includes('&lt;i&gt;Drugi&lt;/i&gt;, 2026-11-27, https://example.org/b'));
  assert.doesNotMatch(html, /\{\{zrodlo|<a |<i>/);
  assert.equal(wpis.poprzednio, poprzednio);
});

test('historiaInterpretacjiHtml oraz spisBoksowHtml renderują ślad rewizji i szybkie menu boksów', () => {
  const strona = {
    interpretacje: [
      {
        data: '2026-11-25 12:00',
        fragment: 'Opis',
        zmiana: 'Nowa scena zawęziła wniosek.',
        pewnosc_poprzedniego: 40,
        poprzednio: 'Stara treść przypuszczenia.',
      },
    ],
  };
  const html = historiaInterpretacjiHtml(strona, 'Opis');
  assert.match(html, /historia-interpretacji/);
  assert.match(html, /Poprzednia wersja/);
  assert.match(html, /Stara treść przypuszczenia\./);
  assert.equal(historiaInterpretacjiHtml(strona, 'Inna sekcja'), '');

  const dajId = generatorIdBoksow();
  const a = dajId('Opis');
  const b = dajId('Opis');
  assert.equal(a, 'boks-opis');
  assert.equal(b, 'boks-opis-2');
  assert.equal(spisBoksowHtml([{ id: a, tytul: 'Opis' }], '#/postac/dante'), '');
  assert.match(
    spisBoksowHtml([{ id: a, tytul: 'Opis' }, { id: b, tytul: 'W opowieści' }], '#/postac/dante'),
    /class="spis-boksow"/,
  );
});

test('zatarte słowa *** w zapisie nie są brane za pogrubienie ani kursywę, a ***słowo*** nadal jest formatowaniem', () => {
  const md = `{{dostawa
:::zapis
**Ja** (***): Jak śmiecie… w chwili, gdy ryję ***… Postradaliście zmysły…
**Ja:** Gdzie jest ***, tego nigdy…
*— Przed walką —*
:::
}}`;
  const out = renderMarkdown(md, { wymagajPoziomu: true });
  assert.deepEqual(out.problemy, []);
  assert.equal((out.html.match(/class="zatarte"/g) ?? []).length, 3, 'każde z trzech zatarć jest osobnym znacznikiem');
  assert.match(out.html, /<strong>Ja<\/strong> \(<span class="zatarte"[^>]*>\*\*\*<\/span>\): Jak śmiecie/);
  assert.doesNotMatch(out.html, /<strong>\): Jak/, 'zatarcie w nawiasie nie otwiera fałszywego pogrubienia');
  assert.match(out.html, /<em>— Przed walką —<\/em>/);
  assert.equal(policzElementySceny(md).kwestie, 2, 'etykieta mówcy z (***) nadal jest kwestią');

  const formatowanie = renderMarkdown('{{opracowanie\nTo ***ważne*** zdanie.\n}}', { wymagajPoziomu: true });
  assert.match(formatowanie.html, /<em><strong>ważne<\/strong><\/em>/);
  assert.doesNotMatch(formatowanie.html, /class="zatarte"/);
});

test('pokrycie archiwum zapisu liczone wierszami wskazuje dokładnie pominięte kwestie', () => {
  const archiwum = [
    '# Nagłówek czytanki',
    '<!-- S001B -->',
    '**Wilk** (*???*): Pierwsza kwestia.',
    '**Lew:** Druga kwestia.',
    '**Pantera:** Trzecia kwestia.',
    '',
    'Narracja po pustej linii.',
  ].join('\r\n');
  const bloki = ['**Wilk** (*???*): Pierwsza kwestia.\n**Lew:** Druga kwestia.', 'Narracja po pustej linii.'];
  assert.deepEqual(niepokryteWierszeZapisu(archiwum, bloki), ['**Pantera:** Trzecia kwestia.']);
  assert.deepEqual(niepokryteWierszeZapisu(archiwum, [...bloki, '**Pantera:** Trzecia kwestia.']), []);
});

test('archiwum wskazówek (ADR 0016) rozpoznaje się po nazwie i nie może być podstawą sceny', () => {
  assert.equal(czyArchiwumWskazowek('rozgrywka/zapisy/2026-11-27-002-prolog-etap-0-1-wskazowki.md'), true);
  assert.equal(czyArchiwumWskazowek('rozgrywka/zapisy/2026-11-27-001-prolog-etap-0-1.md'), false);
  const p = sprawdzWiernoscSceny(
    { typ: 'scena', slug: 'scena-x', zapis: 'rozgrywka/zapisy/2026-11-27-002-x-wskazowki.md', body: ':::zapis\nZdanie.\n:::' },
    'Zdanie.',
  );
  assert.ok(p.some((x) => /archiwum wskazówek/.test(x)));
});

test('archiwum akt (ADR 0017) rozpoznaje się po nazwie, nie może być podstawą sceny i musi być w całości zacytowane na kartach', () => {
  assert.equal(czyArchiwumAkt('rozgrywka/zapisy/2026-11-27-004-grzesznicy-introdukcje-akta.md'), true);
  assert.equal(czyArchiwumAkt('rozgrywka/zapisy/2026-11-27-003-prolog-etap-0-2.md'), false);
  assert.equal(rodzajArchiwum('rozgrywka/zapisy/x-akta.md'), 'akta');
  assert.equal(rodzajArchiwum('rozgrywka/zapisy/x-wskazowki.md'), 'wskazowki');
  assert.equal(rodzajArchiwum('rozgrywka/zapisy/x-etap-0-2.md'), 'fabula');

  const scena = sprawdzWiernoscSceny(
    { typ: 'scena', slug: 'scena-x', zapis: 'rozgrywka/zapisy/2026-11-27-004-x-akta.md', body: ':::zapis\nZdanie.\n:::' },
    'Zdanie.',
  );
  assert.ok(scena.some((x) => /archiwum akt/.test(x)));

  // Pokrycie akt: nagłówki pomijane, każdy wiersz cytatu musi trafić na którąś kartę.
  const akta = '### Grzesznik #1 — X\n\n> Pierwszy wiersz akt,\n> drugi wiersz akt.';
  assert.deepEqual(niepokryteWierszeZapisu(akta, ['> Pierwszy wiersz akt,\n> drugi wiersz akt.']), []);
  assert.deepEqual(niepokryteWierszeZapisu(akta, ['> Pierwszy wiersz akt,']), ['> drugi wiersz akt.']);
});

test('archiwum piosenki (ADR 0018) rozpoznaje się po nazwie, nie może być podstawą sceny i musi być w całości zacytowane na kartach', () => {
  assert.equal(czyArchiwumPiosenki('rozgrywka/zapisy/2026-11-28-010-pv-piosenka.md'), true);
  assert.equal(czyArchiwumPiosenki('rozgrywka/zapisy/2026-11-28-008-prolog-etap-0-4.md'), false);
  assert.equal(rodzajArchiwum('rozgrywka/zapisy/x-piosenka.md'), 'piosenka');

  const scena = sprawdzWiernoscSceny(
    { typ: 'scena', slug: 'scena-x', zapis: 'rozgrywka/zapisy/2026-11-28-010-x-piosenka.md', body: ':::zapis\nWers.\n:::' },
    'Wers.',
  );
  assert.ok(scena.some((x) => /archiwum piosenki/.test(x)));

  // Nagłówek i wiersz metadanych źródła są pomijane; każdy wers musi trafić na którąś kartę.
  const piosenka = '## Piosenka: X\n\n*(plik `BgmLyrics/BgmLyrics_X.json`, 2 wierszy)*\n\nPierwszy wers  \nDrugi wers';
  const sciezka = 'rozgrywka/zapisy/x-piosenka.md';
  assert.deepEqual(niepokryteWierszeKart(sciezka, piosenka, ['Pierwszy wers\nDrugi wers']), []);
  assert.deepEqual(niepokryteWierszeKart(sciezka, piosenka, ['Pierwszy wers']), ['Drugi wers']);
  // W aktach metadane nie są pomijane — to reguła wyłącznie dla piosenek.
  assert.equal(niepokryteWierszeKart('rozgrywka/zapisy/x-akta.md', piosenka, ['Pierwszy wers\nDrugi wers']).length, 1);
});

test('archiwum przeciwników (ADR 0019): tylko nazwy na karty, nigdy scena, nigdy etap spoza fabuły', () => {
  const sciezka = 'rozgrywka/zapisy/2026-11-28-011-prolog-etapy-0-2-0-4-przeciwnicy.md';
  assert.equal(czyArchiwumPrzeciwnikow(sciezka), true);
  assert.equal(rodzajArchiwum(sciezka), 'przeciwnicy');
  assert.equal(rodzajArchiwum('rozgrywka/zapisy/x-etap-0-4.md'), 'fabula');

  const scena = sprawdzWiernoscSceny({ typ: 'scena', slug: 'scena-x', zapis: sciezka, body: ':::zapis\nX\n:::' }, 'X');
  assert.ok(scena.some((x) => /archiwum przeciwników/.test(x)));

  const tekst = [
    '# Prolog — deploymenty misji', '', '### Etap 0-2 · Prezentacja', '', '- **Fala 1:** Chuligan A ×1 (poz. 1)', '',
    '#### Chuligan A', '', '| HP | 48 |', '', '##### Umiejętność: Rąbanka', '', '| 1 | Pycha | Cięcie |', '',
    '### Etap 0-3 · W drogę', '', '#### Chuligan A', '', '##### Umiejętność: Obuch (×3)', '', '#### Chuligan B', '', '##### Umiejętność: Rąbanka',
  ].join('\n');
  const etapy = rozbierzPrzeciwnikow(tekst);
  assert.deepEqual(etapy.map((e) => [e.numer, e.tytul, e.przeciwnicy.map((p) => p.nazwa)]), [
    ['0-2', 'Prezentacja', ['Chuligan A']],
    ['0-3', 'W drogę', ['Chuligan A', 'Chuligan B']],
  ]);
  assert.deepEqual(etapy[1].przeciwnicy[0].umiejetnosci, ['Obuch']);
  assert.deepEqual(nazwyPrzeciwnikow(tekst), ['Chuligan A', 'Rąbanka', 'Obuch', 'Chuligan B']);
  // Liczby nie są nazwami — nigdy nie trafiają do listy.
  assert.ok(!nazwyPrzeciwnikow(tekst).some((n) => /\d/.test(n)));

  // „(wariant 2)” w nagłówku to etykieta odmiany, nie część nazwy (LC_1_11e, ADR 0020 p. 10).
  const tekstWarianty = [
    '### Etap 1-2 · Dance Time', '', '#### Zbir-rachmistrz (wariant 2)', '', '##### Umiejętność: Nieporadne cięcie (×3)', '',
    '#### Peccatulum Gulae (wariant 3)', '',
  ].join('\n');
  const warianty = rozbierzPrzeciwnikow(tekstWarianty);
  assert.deepEqual(warianty[0].przeciwnicy.map((p) => p.nazwa), ['Zbir-rachmistrz', 'Peccatulum Gulae']);
  assert.deepEqual(warianty[0].przeciwnicy[0].umiejetnosci, ['Nieporadne cięcie']);
  assert.deepEqual(nazwyPrzeciwnikow(tekstWarianty), ['Zbir-rachmistrz', 'Nieporadne cięcie', 'Peccatulum Gulae']);

  // Nazwa musi paść dosłownie (w mianowniku) w treści którejś karty.
  assert.deepEqual(brakujaceNazwyPrzeciwnikow(tekst, ['„Chuligan A” tnie „Rąbanką”.']), ['Rąbanka', 'Obuch', 'Chuligan B']);
  assert.deepEqual(brakujaceNazwyPrzeciwnikow(tekst, ['„Chuligan A”, „Rąbanka”', '„Chuligan  B” i „Obuch”']), []);

  // Granica fabuły: etap 0-3 bez rozegranej sceny to spoiler.
  const sceny = [
    { slug: 'a', kolejnosc: 1, numer_sceny: '0-2' },
    { slug: 'b', kolejnosc: 2, numer_sceny: '0-3a' },
  ];
  assert.deepEqual(sprawdzGranicePrzeciwnikow(sciezka, tekst, sceny, { ostatnia_scena: 'b' }), []);
  const zaGranica = sprawdzGranicePrzeciwnikow(sciezka, tekst, sceny, { ostatnia_scena: 'a' });
  assert.equal(zaGranica.length, 1);
  assert.match(zaGranica[0], /etap 0-3/);
  assert.equal(sprawdzGranicePrzeciwnikow(sciezka, 'brak etapów', sceny, { ostatnia_scena: 'b' }).length, 1);

  // Wyjątek na etap bez fabuły (LC_2_10-11): rozegrany epizod tego rozdziału deklaruje etap jawnie.
  const epizodRozegrany = { typ: 'epizod', slug: 'uk-2', status: 'rozegrane', rozdzial: 'prolog', etapy_bez_fabuly: ['0-3'] };
  assert.deepEqual(sprawdzGranicePrzeciwnikow(sciezka, tekst, sceny, { ostatnia_scena: 'a' }, [epizodRozegrany]), []);
  // Deklaracja epizodu innego rozdziału albo epizodu nierozegranego nie zwalnia bramki.
  const zlyRozdzial = { ...epizodRozegrany, rozdzial: 'canto-ii-niekochajaca' };
  const wToku = { ...epizodRozegrany, status: 'w-toku' };
  assert.equal(sprawdzGranicePrzeciwnikow(sciezka, tekst, sceny, { ostatnia_scena: 'a' }, [zlyRozdzial]).length, 1);
  assert.equal(sprawdzGranicePrzeciwnikow(sciezka, tekst, sceny, { ostatnia_scena: 'a' }, [wToku]).length, 1);
});

test('cytaty :::zapis na kartach encji muszą być dosłownym fragmentem któregoś archiwum (ADR 0017)', () => {
  const archiwa = ['> Grzesznica, która opracowała silnik.\n> Twierdzi, że nikt jej nie dorównuje.', '**Faust:** Dante.'];
  const karta = (body) => ({ typ: 'postac', slug: 'karta-x', body });
  assert.deepEqual(sprawdzWiernoscCytatow(karta(':::zapis\n> Grzesznica, która opracowała silnik.\n:::'), archiwa), []);
  // Różnice w białych znakach nie są przeredagowaniem.
  assert.deepEqual(sprawdzWiernoscCytatow(karta(':::zapis\n> Grzesznica,   która opracowała\n silnik.\n:::'), archiwa), []);
  const zle = sprawdzWiernoscCytatow(karta(':::zapis\n> Grzesznica, która zbudowała silnik.\n:::'), archiwa);
  assert.equal(zle.length, 1);
  assert.match(zle[0], /karta-x: cytat :::zapis 1 nie jest dosłownym fragmentem/);
  // Karta bez cytatów i sceny (sprawdzane osobno, ADR 0009) nie podlegają tej bramie.
  assert.deepEqual(sprawdzWiernoscCytatow(karta('Zwykły akapit.'), archiwa), []);
  assert.deepEqual(sprawdzWiernoscCytatow({ typ: 'scena', slug: 's', body: ':::zapis\nCoś innego.\n:::' }, archiwa), []);
});

test('dostawa mieszana (ADR 0020): sekcje rozpoznaje się po treści, a archiwa wracają dosłownie', () => {
  const z = (n) => fs.readFileSync(new URL(`../rozgrywka/zapisy/${n}`, import.meta.url), 'utf8');
  const archiwa = [
    '2026-11-28-008-prolog-selva-oscura-etap-0-4.md',
    '2026-11-28-009-prolog-selva-oscura-etap-0-4-wskazowki.md',
    '2026-11-28-010-pv-piosenka.md',
    '2026-11-28-011-prolog-selva-oscura-etapy-0-2-0-4-przeciwnicy.md',
    '2026-11-27-004-grzesznicy-introdukcje-akta.md',
  ];
  // Jedna dostawa jak „LC_3_5.txt”: kolejne bloki sklejone, z końcami linii Windows.
  const dostawa = archiwa.map(z).join('\n\n').replace(/\n/g, '\r\n');
  const sekcje = rozdzielDostawe(dostawa);
  assert.deepEqual(sekcje.map((s) => s.rodzaj), ['fabula', 'wskazowki', 'piosenka', 'przeciwnicy', 'akta']);
  sekcje.forEach((s, i) => assert.equal(s.tekst.trimEnd(), z(archiwa[i]).trimEnd()));
  assert.deepEqual(sekcje[3].etapy, ['0-2', '0-3', '0-4']);

  // Proponowane nazwy są tymi, które silnik rozpoznaje jako właściwy rodzaj.
  const nazwy = sekcje.map((s, i) => proponowanaNazwaArchiwum(s, { data: '2026-11-28', numer: 8 + i, rozdzial: 'prolog-selva-oscura' }));
  assert.deepEqual(nazwy.slice(0, 3), archiwa.slice(0, 3));
  assert.equal(nazwy[4], '2026-11-28-012-grzesznikow-introdukcje-akta.md');
  nazwy.forEach((n, i) => assert.equal(rodzajPoNazwie(n), sekcje[i].rodzaj));

  // Fabuła z nagłówkiem pierwszego stopnia (jak Etap 0-1) to wciąż fabuła.
  assert.equal(rozpoznajRodzajSekcji(z('2026-11-27-001-prolog-selva-oscura-etap-0-1.md')), 'fabula');
  // Blok, którego nie umiemy nazwać, nie jest zgadywany.
  assert.equal(rozpoznajRodzajSekcji('# Limbus Company — Coś nowego\n\nTekst bez kwestii.'), 'nieznany');
  assert.deepEqual(rozdzielDostawe('\n\n').length, 0);
});

test('deployment bez fabuły wskazuje etap do etapy_bez_fabuly, a nie do archiwum przyszłości (ADR 0037)', () => {
  // Dostawa LC_3_11-12: fabuła do 3-11, zestawienie przeciwników do 3-11 i 3-12.
  const sekcje = [
    { rodzaj: 'fabula', etapy: ['3-11'] },
    { rodzaj: 'przeciwnicy', etapy: ['3-11', '3-12'] },
  ];
  const strony = [
    { typ: 'scena', slug: 'wolanie-z-krotkofalowki', numer_sceny: '3-11', kolejnosc: 79, epizod: 'gniazdo-k-corp' },
    { typ: 'epizod', slug: 'gniazdo-k-corp', rozdzial: 'canto-iii-unikajacy', kolejnosc: 1, status: 'rozegrane', etapy_bez_fabuly: ['3-5'] },
  ];
  const bez = etapyBezFabuli(sekcje, strony, { rozdzial: 'canto-iii-unikajacy' });
  assert.deepEqual(bez, [{ etap: '3-12', epizod: 'gniazdo-k-corp', rozdzial: 'canto-iii-unikajacy' }]);

  // Deklaracja na epizodzie zamyka temat — nie ma czego dopisywać.
  const zDeklaracja = [{ ...strony[1], etapy_bez_fabuly: ['3-5', '3-12'] }, strony[0]];
  assert.deepEqual(etapyBezFabuli(sekcje, zDeklaracja, { rozdzial: 'canto-iii-unikajacy' }), []);

  // Fabuła z tej samej dostawy liczy się nawet wtedy, gdy scena nie ma jeszcze karty
  // (LC_3_13-14: zestawienie 3-13 i 3-14, fabuła tylko 3-13).
  const dwuetapowe = [
    { rodzaj: 'fabula', etapy: ['3-13'] },
    { rodzaj: 'przeciwnicy', etapy: ['3-13', '3-14'] },
  ];
  assert.deepEqual(
    etapyBezFabuli(dwuetapowe, strony, { rozdzial: 'canto-iii-unikajacy' }),
    [{ etap: '3-14', epizod: 'gniazdo-k-corp', rozdzial: 'canto-iii-unikajacy' }],
  );

  // Etap z fabułą w tej samej dostawie nie jest etapem bez fabuły.
  assert.deepEqual(etapyBezFabuli([{ rodzaj: 'przeciwnicy', etapy: ['3-11'] }], strony, { rozdzial: 'canto-iii-unikajacy' }), []);
});

test('wskazówki bez własnego nagłówka etapu dziedziczą etap poprzedniej sekcji (LC_1_9)', () => {
  const z = (n) => fs.readFileSync(new URL(`../rozgrywka/zapisy/${n}`, import.meta.url), 'utf8');
  // Archiwum przeciwników 1-9 (LC_1_9) zastąpione zostało zestawieniem LC_1_11e (ADR 0025);
  // sekcję przeciwników tego etapu dokładamy tu jako treść zastępczą.
  const przeciwnicy19 = [
    '--- DEPLOYMENT ---', '', '### Etap 1-9 · Przewodnicy', '',
    '- **Fala 1:** Zdziwiony weteran ×2 (poz. 4)', '',
    '#### Zdziwiony weteran', '', '##### Umiejętność: Pchnięcie (×3)',
  ].join('\n');
  const archiwa = [
    '2026-11-29-034-canto-i-nieprzynalezny-etap-1-9.md',
    '2026-11-29-036-canto-i-nieprzynalezny-etap-1-9-wskazowki.md',
  ];
  const sekcje = rozdzielDostawe([z(archiwa[0]), przeciwnicy19, z(archiwa[1])].join('\n\n---\n\n'));
  assert.deepEqual(sekcje.map((s) => s.rodzaj), ['fabula', 'przeciwnicy', 'wskazowki']);
  assert.deepEqual(sekcje[2].etapy, ['1-9']);
  assert.equal(sekcje[2].etapyOdziedziczone, true);
  assert.equal(sekcje[0].etapyOdziedziczone, undefined);
  const nazwa = proponowanaNazwaArchiwum(sekcje[2], { data: '2026-11-29', numer: 36, rozdzial: 'canto-i-nieprzynalezny' });
  assert.equal(nazwa, '2026-11-29-036-canto-i-nieprzynalezny-etap-1-9-wskazowki.md');
});

test('dostawa z „## Część:” przed powtórzonym etapem: nagłówek zostaje przy bloku przeciwników (LC_2_2)', () => {
  const dostawa = [
    '### Etap 2-2 · Lombard', '', '**Faust:** Idziemy do lombardu.', '', '---', '',
    '## Część: Canto II (`1-2`)', '', '### Etap 2-2 · Lombard', '',
    '- **Fala 1:** Zbir-rachmistrz ×1 (poz. 6)', '', '#### Zbir-rachmistrz', '',
    '##### Umiejętność: Nieporadne cięcie', '',
  ].join('\n');
  const sekcje = rozdzielDostawe(dostawa);
  assert.deepEqual(sekcje.map((s) => s.rodzaj), ['fabula', 'przeciwnicy']);
  assert.ok(sekcje[1].tekst.startsWith('## Część: Canto II (`1-2`)'));
  assert.deepEqual(sekcje[1].etapy, ['2-2']);
  assert.equal(sekcje[0].tekst.includes('## Część'), false);
});

test('dostawa LC_2_6: zestawienie bez umiejętności i encyklopedia bez znacznika rozdzielają się miękką granicą', () => {
  const dostawa = [
    '### Etap 2-6 · Wieża z aut', '', '*— Po walce —*', '', '**Don Quixote:** Jesteśmy z Limbu…!', '',
    '---', '',
    '### Etap 2-6 · Wieża z aut', '',
    '- **Fala 1:** Tingtangowiec, który chciał być groźny ×2 (poz. 9)', '',
    '*Opis przy wcześniejszym spotkaniu: Tingtangowiec, który chciał być groźny.*', '',
    '---', '',
    '### Skrzydła', '',
    '> Skrzydła to 26 megakorporacji.', '> Każde dba o swoje Gniazdo.',
  ].join('\n');
  const sekcje = rozdzielDostawe(dostawa);
  assert.deepEqual(sekcje.map((s) => s.rodzaj), ['fabula', 'przeciwnicy', 'encyklopedia']);
  const nazwy = sekcje.map((s, i) => proponowanaNazwaArchiwum(s, { data: '2026-12-03', numer: 68 + i, rozdzial: 'canto-ii-niekochajaca' }));
  assert.equal(nazwy[1], '2026-12-03-069-canto-ii-niekochajaca-etap-2-6-przeciwnicy.md');
  assert.equal(nazwy[2], '2026-12-03-070-skrzydla-encyklopedia.md');
  assert.equal(rodzajPoNazwie(nazwy[1]), 'przeciwnicy');
  assert.equal(rodzajPoNazwie(nazwy[2]), 'encyklopedia');
  // Kwestie i `*— Po walce —*` wygrywają z regułą encyklopedii.
  assert.equal(rozpoznajRodzajSekcji('### Coś tam\n\n**Faust:** Raz.\n\n> Cytat.'), 'fabula');
  // Sam blok `### Etap` z samymi cytatami to nie encyklopedia — etap ma narrację etapu.
  assert.equal(rozpoznajRodzajSekcji('### Etap 2-6 · Wieża z aut\n\n> Cytat.'), 'nieznany');
});

test('dostawa LC_2_10-11: dwa hasła encyklopedii obok siebie dzielą się granicą nagłówka hasła', () => {
  const dostawa = [
    '### Etap 2-10 · U.K.', '', '*— Przed walką —*', '', '**Faust:** Atmosfera się zmieniła.', '',
    '---', '',
    '### Etap 2-10 · U.K.', '',
    '- **Fala 1:** Wyprężony ochroniarz kasyna ×2 (poz. 11)', '', '#### Wesoły mariachi', '',
    '##### Umiejętność: Zatańczmy~ (×2)', '', '---', '',
    '### Etap 2-11 · U.K. 2', '',
    '- **Fala 1:** Wesoły mariachi ×4 (poz. 11)', '', '#### Żwawy mariachi', '',
    '##### Umiejętność: Wesołe dźgnięcia', '', '---', '',
    '### E.G.O', '',
    '> Podobno Lobotomy Corporation dysponowała technologią pozyskiwania z Anomalii broni i pancerzy.',
    '### Enkefalina', '',
    '> Tak nazywa się energię wytwarzaną przez Lobotomy Corporation.',
  ].join('\n');
  const sekcje = rozdzielDostawe(dostawa);
  assert.deepEqual(sekcje.map((s) => s.rodzaj), ['fabula', 'przeciwnicy', 'encyklopedia', 'encyklopedia']);
  assert.deepEqual(sekcje[1].etapy, ['2-10', '2-11']);
  assert.equal(sekcje[2].naglowek, '### E.G.O');
  assert.equal(sekcje[3].naglowek, '### Enkefalina');
  assert.ok(sekcje[2].tekst.includes('technologią pozyskiwania z Anomalii'));
  assert.ok(sekcje[3].tekst.includes('Tak nazywa się energię'));
  const nazwy = sekcje.map((s, i) => proponowanaNazwaArchiwum(s, { data: '2026-12-04', numer: 80 + i, rozdzial: 'canto-ii-niekochajaca' }));
  assert.equal(nazwy[2], '2026-12-04-082-e-g-o-encyklopedia.md');
  assert.equal(nazwy[3], '2026-12-04-083-enkefalina-encyklopedia.md');
  // Sekcja akta z wieloma blokami `###` (LC_0_4: introdukcje Grzeszników) nie rozpada się na hasła.
  const akta = ['--- AKTA ---', '', '### Yi Sang', '', '> Cytat.', '', '### Faust', '', '> Cytat.'].join('\n');
  assert.equal(rozdzielDostawe(akta).map((s) => s.rodzaj).join(','), 'akta');
  // Proza między hasłami odrzuca podział — sekcja pozostaje niezgadnięta (ADR 0020).
  const zProza = ['### E.G.O', '', '> Cytat.', 'Tekst prozą.', '### Enkefalina', '', '> Cytat.'].join('\n');
  assert.equal(rozdzielDostawe(zProza).map((s) => s.rodzaj).join(','), 'nieznany');
  // Wskazówki z poleceniem „połącz” (LC_2_12: poziomy Tożsamości) rozpoznają się bez nagłówka i bez kwestii.
  const wskazowki22 = ['### Etap 2-12 · Porywający taniec', '', '*Miejsce: Kasyno - poziom 2*', '', 'Każda umiejętność posiada Poziom Ataku.', '', 'Połącz jedną umiejętność.'].join('\n');
  assert.equal(rozdzielDostawe(wskazowki22).map((s) => s.rodzaj).join(','), 'wskazowki');
  // Katalog Tożsamości bez nagłówka tytułującego (LC_2_16-18) otwiera się kartą `### NN Tytuł — Grzesznik`.
  const katalog2318 = ['### 00 Ocalała pracownica Lobotomy Corporation — Faust', '', '> Trzecia Tożsamość Faust', '',
    '#### Umiejętność 1 (×3): Pojedynczy cios', '', '- **Pozyskanie Tożsamości:** Tu Faust. Miło mi.'].join('\n');
  assert.equal(rozdzielDostawe(katalog2318).map((s) => s.rodzaj).join(','), 'tozsamosc');
  assert.equal(rozpoznajRodzajSekcji('### 000 Zabójca Rodu Ostrza — Yi Sang'), 'tozsamosc');
  // Nagłówek etapu i kart przeciwników nie mylą się z kartą Tożsamości.
  assert.equal(rozpoznajRodzajSekcji('### Etap 2-18 · Zwycięzca\n\n> Narracja.\n\n**Dante:** Rodia, jak poszło?!'), 'fabula');
  assert.equal(rozpoznajRodzajSekcji('#### Aida\n\n##### Umiejętność: Ostro!'), 'przeciwnicy');
  // Pojedyncze hasło (LC_2_6) dzieli się jak dawniej.
  assert.equal(rozpoznajRodzajSekcji('### Skrzydła\n\n> Skrzydła to 26 megakorporacji.'), 'encyklopedia');
});


test('dostawa: sekcja „--- ENCYKLOPEDIA ---” to nowy rodzaj archiwum (ADR 0032)', () => {
  const dostawa = [
    '### Etap 2-5 · Jesteśmy z Limbu…', '', '*— Przed walką —*', '', '**Effie:** Czekajcie!', '',
    '--- ENCYKLOPEDIA ---', '', '### Miasto i Gniazda', '',
    '> Żyjemy w ogromnym Mieście podzielonym na 26 Dystryktów.',
    '> W każdym z nich jest kluczowy obszar zwany Gniazdem.',
  ].join('\n');
  const sekcje = rozdzielDostawe(dostawa);
  assert.deepEqual(sekcje.map((s) => s.rodzaj), ['fabula', 'encyklopedia']);
  assert.equal(sekcje[1].naglowek, '--- ENCYKLOPEDIA ---');
  const nazwa = proponowanaNazwaArchiwum(sekcje[1], { data: '2026-12-02', numer: 67, rozdzial: 'canto-ii-niekochajaca' });
  assert.equal(nazwa, '2026-12-02-067-miasto-i-gniazda-encyklopedia.md');
  assert.equal(rodzajPoNazwie(`rozgrywka/zapisy/${nazwa}`), 'encyklopedia');
  // Znacznik rodzaju to etykieta, nie treść do zacytowania na kartach.
  assert.deepEqual(niepokryteWierszeZapisu(sekcje[1].tekst, [
    '> Żyjemy w ogromnym Mieście podzielonym na 26 Dystryktów.\n> W każdym z nich jest kluczowy obszar zwany Gniazdem.',
  ]), []);
});

test('dostawa bez nagłówka etapu: miękka granica „---” między rodzajami i etap domyślny (LC_1_11b, ADR 0020)', async () => {
  const reg = await import('../src/lcdb/registry.js');
  const dostawa = [
    '*— Po walce —*', '', '**Faust:** Dante, czas spojrzeć na gwiazdę.', '', '---', '', '**Faust:** Idziemy dalej.', '',
    '---', '', '**Spotkanie 2**', '', '- **Fala 1:** Peccatulum Lenistwa ×2 (poz. 4)', '',
    '#### Peccatulum Lenistwa', '', '##### Umiejętność: Przetaczanie (×3)', '', '---', '',
    '# Limbus Company — Hong Lu: Identity', '', '### 0 Grzesznik LCB — Hong Lu', '', '#### Kwestie', '',
    '- **Pozyskanie Tożsamości:** Nazywam się Hong Lu.',
  ].join('\r\n');
  const sekcje = rozdzielDostawe(dostawa, { etapDomyslny: '1-11' });
  // „---” wewnątrz fabuły jej nie dzieli; „---” przed zestawieniem przeciwników — tak.
  assert.deepEqual(sekcje.map((s) => [s.rodzaj, s.od, s.do, s.etapy, s.etapyOdziedziczone]), [
    ['fabula', 1, 7, ['1-11'], true],
    ['przeciwnicy', 11, 17, ['1-11'], true],
    ['tozsamosc', 21, 27, [], undefined],
  ]);
  assert.ok(sekcje[0].tekst.includes('---'));
  const nazwy = sekcje.map((s, i) => proponowanaNazwaArchiwum(s, { data: '2026-11-30', numer: 43 + i, rozdzial: 'canto-i-nieprzynalezny' }));
  assert.deepEqual(nazwy.slice(0, 2), [
    '2026-11-30-043-canto-i-nieprzynalezny-etap-1-11.md',
    '2026-11-30-044-canto-i-nieprzynalezny-etap-1-11-przeciwnicy.md',
  ]);
  // Bez etapu domyślnego nazwa zostaje bez etapu — nic się nie zgaduje.
  assert.deepEqual(rozdzielDostawe(dostawa).map((s) => s.etapy), [[], [], []]);

  // Archiwum przeciwników bez nagłówka: nazwy nadal się liczą, etap bierze się z nazwy archiwum.
  const tekst = sekcje[1].tekst;
  assert.deepEqual(reg.nazwyPrzeciwnikow(tekst), ['Peccatulum Lenistwa', 'Przetaczanie']);
  assert.equal(reg.etapZNazwyArchiwum(`rozgrywka/zapisy/${nazwy[1]}`), '1-11');
  const sceny = [{ slug: 'a', kolejnosc: 1, numer_sceny: '1-10' }, { slug: 'b', kolejnosc: 2, numer_sceny: '1-11c' }];
  assert.deepEqual(reg.sprawdzGranicePrzeciwnikow(nazwy[1], tekst, sceny, { ostatnia_scena: 'b' }), []);
  assert.match(reg.sprawdzGranicePrzeciwnikow(nazwy[1], tekst, sceny, { ostatnia_scena: 'a' })[0], /etap 1-11 nie ma/);
  assert.match(reg.sprawdzGranicePrzeciwnikow('x-przeciwnicy.md', tekst, sceny, { ostatnia_scena: 'b' })[0], /nie wskazuje etapu/);
});

test('sam znacznik bez treści („--- IDs ---”) jest etykietą następnego bloku, nie osobną sekcją (LC_1_11d, ADR 0020)', () => {
  const dostawa = [
    '**Gregor:** Znowu w samym środku pola bitwy…', '', '--- DEPLOYMENT ---', '', '**Spotkanie 12 · Walka**', '',
    '#### Rozpaczający Żołnierz Ze Wspomnień', '', '##### Umiejętność: Pchnięcie (×3)', '', '--- IDs ---', '',
    '# Limbus Company — Ishmael: Identity', '', '### 0 Grzesznik LCB — Ishmael', '', '#### Kwestie', '',
    '- **Pozyskanie Tożsamości:** Mówcie mi Ishmael.',
  ].join('\r\n');
  const sekcje = rozdzielDostawe(dostawa, { etapDomyslny: '1-11' });
  assert.deepEqual(sekcje.map((s) => [s.rodzaj, s.od, s.do]), [
    ['fabula', 1, 1],
    ['przeciwnicy', 3, 9],
    ['tozsamosc', 13, 19],
  ]);
  assert.ok(!sekcje[2].tekst.includes('--- IDs ---'));
  // Znacznik na samym końcu dostawy nadal jest sekcją do decyzji — nic nie znika po cichu.
  assert.equal(rozdzielDostawe('**Faust:** Tak.\n\n--- COŚ ---').at(-1).rodzaj, 'nieznany');
});

test('Notatki Dantego (ADR 0021) i dostawa nowego rozdziału: etap pod nagłówkiem drugiego stopnia, rozdział z nagłówka', () => {
  const dostawa = [
    '# Limbus Company — Canto I: Nieprzynależny', '', '*rok 984-01 · D Corp. · Dystrykt 4*', '',
    '## Etap 1-1 · Brum-brum', '', '*— Przed walką —*', '', '**Charon:** Werg.', '', '',
    '# Limbus Company — Notatki Dantego (encyklopedia świata)', '', '## Miasto', 'Nie wiem nawet, od czego zacząć.',
  ].join('\r\n');
  const sekcje = rozdzielDostawe(dostawa);
  assert.deepEqual(sekcje.map((s) => s.rodzaj), ['fabula', 'notatki']);
  assert.deepEqual(sekcje[0].etapy, ['1-1']);
  assert.equal(rozdzialDostawy(sekcje), 'canto-i-nieprzynalezny');
  const nazwy = sekcje.map((s, i) => proponowanaNazwaArchiwum(s, { data: '2026-11-28', numer: 12 + i, rozdzial: 'canto-i-nieprzynalezny' }));
  assert.deepEqual(nazwy, ['2026-11-28-012-canto-i-nieprzynalezny-etap-1-1.md', '2026-11-28-013-canto-i-nieprzynalezny-notatki.md']);
  assert.equal(rodzajPoNazwie(nazwy[1]), 'notatki');
  assert.equal(rozdzialDostawy([{ rodzaj: 'fabula', naglowek: '### Etap 0-4 · Możliwości' }]), null);

  // Archiwum notatek nie jest sceną, a jego wiersze (bez nagłówków) muszą trafić na karty.
  const scena = sprawdzWiernoscSceny({ typ: 'scena', slug: 's', zapis: 'rozgrywka/zapisy/x-notatki.md', body: ':::zapis\nX\n:::' }, 'X');
  assert.ok(scena.some((x) => /archiwum notatek/.test(x)));
  assert.deepEqual(niepokryteWierszeKart('rozgrywka/zapisy/x-notatki.md', sekcje[1].tekst, ['Nie wiem nawet, od czego zacząć.']), []);
});

test('znacznik „--- TUTORIAL ---” jest granicą bloku, a blok za nim to wskazówki (ADR 0020)', () => {
  const dostawa = [
    '### Etap 1-2 · Pora tańca', '', '*— Przed walką —*', '', '**Vergilius:** Dobrze, wszyscy wysiadać.', '',
    '--- TUTORIAL ---', '', '### Etap 1-2 · Pora tańca', '', 'Naciśnij przycisk rozpoczęcia walki.', '',
  ].join('\r\n');
  const sekcje = rozdzielDostawe(dostawa);
  assert.deepEqual(sekcje.map((s) => [s.rodzaj, s.od, s.do, s.etapy]), [
    ['fabula', 1, 5, ['1-2']],
    ['wskazowki', 7, 11, ['1-2']],
  ]);
  // Zwykła linia z kresek i frontmatter nie dzielą bloku.
  assert.equal(rozdzielDostawe('**A:** raz\n---\n-------\n**B:** dwa\n').length, 1);
  assert.equal(rozpoznajRodzajSekcji('--- Teksty z misji ---\nKliknij.'), 'wskazowki');
});

test('powtórzony nagłówek etapu otwiera nowy blok, a wskazówki bez nagłówka rozpoznaje się po poleceniach (ADR 0020, LC_1_3)', () => {
  const etap = '### Etap 1-3 · Pokład autobusu';
  const dostawa = [
    etap, '', '*Miejsce: Gdzieś w Zaułkach Dystryktu 4*', '', '> Napadli na nas zbiry.', '', '*— Przed walką —*', '',
    '**Sinclair:** Wszyscy tutaj… chyba postradali zmysły.', '',
    etap, '', '- **Fala 1:** Ostry Chuligan ×1 (poz. 1)', '', '##### Umiejętność: Skolcone Pchnięcie', '',
    etap, '', '*Miejsce: Gdzieś w Zaułkach Dystryktu 4*', '', 'Najpierw dotknij portretu Meursaulta, aby wygenerować umiejętność „Gardy”.',
  ].join('\r\n');
  const sekcje = rozdzielDostawe(dostawa);
  assert.deepEqual(sekcje.map((s) => [s.rodzaj, s.od, s.do, s.etapy]), [
    ['fabula', 1, 9, ['1-3']],
    ['przeciwnicy', 11, 15, ['1-3']],
    ['wskazowki', 17, 21, ['1-3']],
  ]);
  // Różne etapy w jednym bloku (jak zestawienie 0-2–0-4) nie dzielą go.
  assert.equal(rozdzielDostawe('### Etap 0-2 · A\n##### Umiejętność: X\n### Etap 0-3 · B\n##### Umiejętność: Y\n').length, 1);
  // Objaśnienie interfejsu bez poleceń (LC_1_4) to też wskazówki.
  assert.equal(rozpoznajRodzajSekcji('### Etap 1-4 · Enkefalina\n\nW prawym górnym rogu ekranu walki znajduje się przycisk regulujący ilość wyświetlanych informacji.'), 'wskazowki');
  // Narracja `> …` z poleceniem w treści to nie wskazówki.
  assert.equal(rozpoznajRodzajSekcji('### Etap 9-9 · X\n\n> Kliknij, powiedział ktoś w ciemności.'), 'nieznany');
});

test('Katalog Tożsamości (ADR 0022): osobna sekcja dostawy, opis i kwestie na karty, nazwy na karty, liczby nigdy', async () => {
  const reg = await import('../src/lcdb/registry.js');
  const dostawa = [
    '### Etap 1-5 · Yuri', '', '*— Przed walką —*', '', '**Faust:** Wyruszamy.', '', '---', '',
    '### Etap 1-5 · Yuri', '', '#### Chuligan A', '', '##### Umiejętność: Obuch', '', '| 1 | Pycha | Obuch |', '', '---', '',
    '## Katalog Identity', '', '| Rzadkość | Identity |', '| 0 | LCB Grzesznik |', '',
    '### 0 LCB Grzesznik — Yi Sang', '', '> Pierwsza Tożsamość Yi Sanga', '', '| HP | 72 |', '',
    '#### Umiejętność 1 (×3): Odbicie', '', '| 1 | Posępność | Cięcie | 2 |', '',
    '#### Obrona: Garda', '', '#### Pasywka bojowa: Przekaz Informacji', '', 'Nakłada 1 Wzrostu Obrażeń', '',
    '#### Kwestie', '', '- **Pozyskanie Tożsamości:** Nazywam się Yi Sang.', '- **Wybór do składu:** Proszę prowadzić.',
  ].join('\r\n');
  const sekcje = rozdzielDostawe(dostawa);
  assert.deepEqual(sekcje.map((s) => s.rodzaj), ['fabula', 'przeciwnicy', 'tozsamosc']);
  // Separator `---` na brzegu sekcji nie wchodzi do archiwum.
  assert.ok(!/---\s*$/.test(sekcje[0].tekst) && !/---\s*$/.test(sekcje[1].tekst));
  assert.ok(sekcje[2].tekst.startsWith('## Katalog Identity'));
  const nazwa = proponowanaNazwaArchiwum(sekcje[2], { data: '2026-11-28', numer: 24, rozdzial: 'canto-i-nieprzynalezny' });
  assert.equal(nazwa, '2026-11-28-024-lcb-grzesznik-yi-sang-tozsamosc.md');
  assert.equal(rodzajPoNazwie(nazwa), 'tozsamosc');
  // Inny katalog (np. E.G.O) to nowy rodzaj — nie zgadujemy.
  assert.equal(rozpoznajRodzajSekcji('## Katalog E.G.O\n\n### Coś'), 'nieznany');
  // LC_1_6: tytuł `# … Identity` nad katalogiem należy do katalogu, a nie tworzy sekcji `nieznany`.
  const zTytulem = rozdzielDostawe(`${dostawa.split('## Katalog Identity')[0]}# Limbus Company — Faust: Identity\r\n\r\n## Katalog Identity${dostawa.split('## Katalog Identity')[1]}`);
  assert.deepEqual(zTytulem.map((s) => s.rodzaj), ['fabula', 'przeciwnicy', 'tozsamosc']);
  assert.ok(zTytulem[2].tekst.startsWith('# Limbus Company — Faust: Identity'));
  // LC_1_7: tytuł `# … : Identity` bez nagłówka `## Katalog Identity` — wciąż katalog Tożsamości.
  const bezKatalogu = rozdzielDostawe(`${dostawa.split('## Katalog Identity')[0]}# Limbus Company — Yi Sang: Identity${dostawa.split('## Katalog Identity')[1]}`);
  assert.deepEqual(bezKatalogu.map((s) => s.rodzaj), ['fabula', 'przeciwnicy', 'tozsamosc']);
  assert.deepEqual(reg.rozbierzTozsamosci(bezKatalogu[2].tekst).map((t) => t.grzesznik), ['Yi Sang']);

  const tekst = sekcje[2].tekst;
  assert.deepEqual(reg.rozbierzTozsamosci(tekst), [{ nazwa: 'LCB Grzesznik', grzesznik: 'Yi Sang', nazwy: ['Odbicie', 'Garda', 'Przekaz Informacji'] }]);
  assert.deepEqual(reg.brakujaceNazwyTozsamosci(tekst, ['Tożsamość „LCB Grzesznik”, „Odbicie”, „Garda”']), ['Przekaz Informacji']);
  // Na karty trafia opis i same słowa kwestii — bez etykiet sytuacji i bez liczb.
  const sciezka = `rozgrywka/zapisy/${nazwa}`;
  assert.deepEqual(reg.niepokryteWierszeKart(sciezka, tekst, ['> Pierwsza Tożsamość Yi Sanga']), ['Nazywam się Yi Sang.', 'Proszę prowadzić.']);
  assert.deepEqual(reg.niepokryteWierszeKart(sciezka, tekst, ['> Pierwsza Tożsamość Yi Sanga', 'Nazywam się Yi Sang.', 'Proszę prowadzić.']), []);
  // Cytat samych słów jest dosłownym fragmentem archiwum.
  assert.deepEqual(sprawdzWiernoscCytatow({ typ: 'postac', slug: 'yi-sang', body: ':::zapis\nProszę prowadzić.\n:::' }, [tekst]), []);
  // Kolejne kwestie w jednym bloku (bez etykiet) są wierne dzięki tekstyCytatow.
  const blok = { typ: 'postac', slug: 'yi-sang', body: ':::zapis\nNazywam się Yi Sang.\nProszę prowadzić.\n:::' };
  assert.equal(sprawdzWiernoscCytatow(blok, [tekst]).length, 1);
  assert.deepEqual(sprawdzWiernoscCytatow(blok, reg.tekstyCytatow(new Map([[sciezka, tekst]]))), []);
  // Archiwum Tożsamości nie jest sceną.
  const scena = sprawdzWiernoscSceny({ typ: 'scena', slug: 's', zapis: sciezka, body: ':::zapis\nX\n:::' }, 'X');
  assert.ok(scena.some((x) => /archiwum Tożsamości/.test(x)));
});

test('szkielet strony Grzesznika (ADR 0023): tylko sekcje szkieletu, w kolejności, Podróż według rozdziałów, dostawa tylko w aktach', async () => {
  const { sprawdzSzkieletGrzesznika, walidujStrone } = await import('../src/lcdb/registry.js');
  const bySlug = new Map([
    ['prolog-x', { typ: 'rozdzial', slug: 'prolog-x', numer: 1, oznaczenie: 'Prolog' }],
    ['canto-x', { typ: 'rozdzial', slug: 'canto-x', numer: 2, oznaczenie: 'Canto I' }],
    ['g', { typ: 'postac', slug: 'g', rola: 'grzesznik' }],
    ['inny', { typ: 'postac', slug: 'inny', rola: 'przewodnik' }],
  ]);
  const ok = { typ: 'postac', slug: 'g', rola: 'grzesznik', body: '## Portret\n\n{{opracowanie\nx\n}}\n\n## Akta Grzesznika\n\n{{dostawa\n:::zapis\n> a\n:::\n}}\n\n## Podróż\n\n### Prolog\n\n{{opracowanie\nx\n}}\n\n### Canto I\n\n{{opracowanie\ny\n}}\n\n## Relacje\n\n{{opracowanie\nz\n}}\n' };
  assert.deepEqual(sprawdzSzkieletGrzesznika(ok, { bySlug }), []);

  const zle = { ...ok, body: '## Podróż\n\n### Canto I\n\n{{dostawa\n:::zapis\nq\n:::\n}}\n\n### Prolog\n\n{{opracowanie\nx\n}}\n\n## Portret\n\n{{opracowanie\nx\n}}\n\n## Po walce\n\n{{opracowanie\nx\n}}\n' };
  const p = sprawdzSzkieletGrzesznika(zle, { bySlug }).join('\n');
  assert.match(p, /"## Portret" nie na swoim miejscu/);
  assert.match(p, /"## Po walce" spoza szkieletu/);
  assert.match(p, /"### Prolog" w "## Podróż" poza kolejnością/);
  assert.match(p, /blok \{\{dostawa\}\} w sekcji "## Podróż"/);

  // Pozostałe postacie nie podlegają szkieletowi.
  assert.deepEqual(sprawdzSzkieletGrzesznika({ typ: 'postac', slug: 'inny', rola: 'przewodnik', body: '## Opis\n' }, { bySlug }), []);

  // Tożsamość musi wskazywać Grzesznika, mieć kolejność i archiwum …-tozsamosc.md.
  const t = walidujStrone({ typ: 'tozsamosc', slug: 't', tytul: 'T', grzesznik: 'inny', body: '## Opis\n\n## Słowa\n' }, { bySlug }).join('\n');
  assert.match(t, /nie jest postacią z rolą grzesznik/);
  assert.match(t, /wymaga całkowitego "kolejnosc"/);
  assert.match(t, /archiwum …-tozsamosc\.md/);
});

test('szkielet strony postaci spoza dwunastki (ADR 0024): Portret → Podróż → Relacje → W notatkach Dantego → Imię, dostawa tylko w notatkach', async () => {
  const { sprawdzSzkieletPostaci, walidujStrone } = await import('../src/lcdb/registry.js');
  const bySlug = new Map([
    ['prolog-x', { typ: 'rozdzial', slug: 'prolog-x', numer: 1, oznaczenie: 'Prolog' }],
    ['canto-x', { typ: 'rozdzial', slug: 'canto-x', numer: 2, oznaczenie: 'Canto I' }],
  ]);
  const ok = { typ: 'postac', slug: 'p', rola: 'przewodnik', body: '## Portret\n\n{{opracowanie\nx\n}}\n\n## Podróż\n\n### Prolog\n\n{{opracowanie\nx\n}}\n\n## Relacje\n\n{{opracowanie\nz\n}}\n\n## W notatkach Dantego\n\n{{dostawa\n:::zapis\n### Zapiski #1\n:::\n}}\n\n## Imię\n\n{{model\ny\n}}\n' };
  assert.deepEqual(sprawdzSzkieletPostaci(ok, { bySlug }), []);

  const zle = { ...ok, body: '## Opis\n\n{{opracowanie\nx\n}}\n\n## Imię\n\n{{model\ny\n}}\n\n## Podróż\n\n### Canto I\n\n{{dostawa\n:::zapis\nq\n:::\n}}\n\n### Epilog\n\n{{opracowanie\nx\n}}\n\n## Przewodnik\n\n{{opracowanie\nx\n}}\n' };
  const p = sprawdzSzkieletPostaci(zle, { bySlug }).join('\n');
  assert.match(p, /"## Opis" spoza szkieletu strony postaci/);
  assert.match(p, /"## Przewodnik" spoza szkieletu/);
  assert.match(p, /"## Podróż" nie na swoim miejscu/);
  assert.match(p, /brak obowiązkowej sekcji "## Portret"/);
  assert.match(p, /"### Epilog" w "## Podróż" nie jest oznaczeniem/);
  assert.match(p, /blok \{\{dostawa\}\} w sekcji "## Podróż"/);

  // Grzesznicy mają własny szkielet (ADR 0023), a inne typy nie podlegają żadnemu.
  assert.deepEqual(sprawdzSzkieletPostaci({ typ: 'postac', slug: 'g', rola: 'grzesznik', body: '## Portret\n' }, { bySlug }), []);
  assert.deepEqual(sprawdzSzkieletPostaci({ typ: 'frakcja', slug: 'f', body: '## Opis\n' }, { bySlug }), []);
  // Obowiązek sekcji „Opis” nie dotyczy już żadnej postaci.
  const w = walidujStrone({ ...ok, tytul: 'P' }, { bySlug }).join('\n');
  assert.doesNotMatch(w, /"## Opis"/);
});

test('chip Tożsamości dopowiada imię Grzesznika — trzy „LCB Grzesznik” nie wyglądają jak duplikaty', async () => {
  const { etykietaChipa, chipTypu } = await import('../src/lcdb/render.js');
  const poprzednie = globalThis.LCDB_DATA;
  globalThis.LCDB_DATA = { strony: {
    faust: { typ: 'postac', slug: 'faust', tytul: 'Faust', rola: 'grzesznik' },
    'lcb-f': { typ: 'tozsamosc', slug: 'lcb-f', tytul: 'LCB Grzesznik', grzesznik: 'faust' },
  } };
  try {
    assert.equal(etykietaChipa('lcb-f', 'tozsamosc', 'LCB Grzesznik'), 'LCB Grzesznik · Faust');
    assert.equal(etykietaChipa('faust', 'postac', 'Faust'), 'Faust');
    assert.match(chipTypu('lcb-f', 'tozsamosc', 'LCB Grzesznik', ''), />LCB Grzesznik · Faust</);
  } finally {
    globalThis.LCDB_DATA = poprzednie;
  }
});

test('Przeciwnicy oraz Anomalie i Zniekształcenia: osobne typy, szkielet strony i brama kart (ADR 0026)', async () => {
  const {
    sprawdzSzkieletPrzeciwnika, starciaZZestawien, sprawdzKartyPrzeciwnikow, czyKartaPrzeciwnika, TYPY_STRON,
  } = await import('../src/lcdb/registry.js');
  assert.ok(TYPY_STRON.includes('przeciwnik') && TYPY_STRON.includes('anomalia'));
  assert.equal(hrefDlaSlug('ostry-chuligan', 'przeciwnik'), '#/przeciwnik/ostry-chuligan');
  assert.equal(hrefListy('przeciwnik'), '#/przeciwnicy');
  assert.equal(hrefListy('anomalia'), '#/anomalie');
  assert.ok(czyKartaPrzeciwnika({ typ: 'anomalia' }) && !czyKartaPrzeciwnika({ typ: 'pojecie' }));

  const rozdzialy = [
    { typ: 'rozdzial', slug: 'prolog', numer: 1, oznaczenie: 'Prolog' },
    { typ: 'rozdzial', slug: 'canto-i', numer: 2, oznaczenie: 'Canto I' },
    { typ: 'rozdzial', slug: 'canto-iii', numer: 4, oznaczenie: 'Canto III' },
  ];
  const bySlug = new Map(rozdzialy.map((r) => [r.slug, r]));

  // Szkielet: Opis → Ciosy → Starcia (### rozdział) → Nazwa; bez {{dostawa}}.
  const ok = { typ: 'przeciwnik', slug: 'x', tytul: 'X', body: '## Opis\n\n## Ciosy\n\n## Starcia\n\n### Prolog\n\n## Nazwa\n' };
  assert.deepEqual(sprawdzSzkieletPrzeciwnika(ok, { bySlug }), []);
  const lustro = { typ: 'anomalia', slug: 'kwiat', body: '## Opis\n\n## W Światach Lustrzanych\n\n{{opracowanie\n[[badacz]]\n}}' };
  assert.ok(sprawdzSzkieletPrzeciwnika(lustro, { bySlug }).some((x) => x.includes('Tożsamości')));
  const zBadaczem = new Map(bySlug).set('badacz', { typ: 'tozsamosc' });
  assert.deepEqual(sprawdzSzkieletPrzeciwnika(lustro, { bySlug: zBadaczem }), []);
  assert.ok(sprawdzSzkieletPrzeciwnika({ ...lustro, typ: 'przeciwnik' }, { bySlug: zBadaczem }).length);
  assert.ok(sprawdzSzkieletPrzeciwnika({ ...lustro, body: '## Opis\n' }, { bySlug }).length);
  const zle = sprawdzSzkieletPrzeciwnika({
    typ: 'anomalia', slug: 'y', body: '## Starcia\n\n### Epilog\n\n## Opis\n\n{{dostawa\n:::zapis\nA\n:::\n}}\n\n## Wygląd\n',
  }, { bySlug }).join('\n');
  assert.match(zle, /"## Opis" nie na swoim miejscu/);
  assert.match(zle, /"## Wygląd" spoza szkieletu strony Anomalii/);
  assert.match(zle, /"### Epilog" w "## Starcia" nie jest oznaczeniem/);
  assert.doesNotMatch(zle, /blok \{\{dostawa\}\} w sekcji "## Opis"/);
  const przeciwnikZCytatem = sprawdzSzkieletPrzeciwnika({
    typ: 'przeciwnik', slug: 'z', body: '## Opis\n\n{{dostawa\n:::zapis\nA\n:::\n}}\n\n## Ciosy\n\n## Starcia\n\n### Prolog\n\n## Nazwa\n',
  }, { bySlug }).join('\n');
  assert.ok(przeciwnikZCytatem.includes('blok {{dostawa}} w sekcji "## Opis"'));

  // W lochu bez nagłówka etapu i opisów tylko fale zdradzają przeciwników.
  const loch = '### Rozdz. 3.5 — Loch\n\n- **Fala 1:** A (wariant 2) ×2 (poz. 25); A ×1 (poz. 25); B ×1 (poz. 25) (wsparcie)';
  const plik = 'rozgrywka/zapisy/2026-12-12-220-intervallo-etap-9-przeciwnicy.md';
  assert.deepEqual(nazwyPrzeciwnikow(loch), ['A', 'B']);
  assert.deepEqual(nazwyPrzeciwnikow(`${loch}\n#### A\n##### Umiejętność: Cios`), ['A', 'Cios', 'B']);
  assert.ok(sprawdzGranicePrzeciwnikow(plik, loch, [], null).length);
  const dziewiaty = [{ typ: 'scena', slug: 's9', numer_sceny: '9a', kolejnosc: 9, epizod: 'e9' }];
  assert.deepEqual(sprawdzGranicePrzeciwnikow(plik, loch, dziewiaty, { ostatnia_scena: 's9' }), []);
  assert.equal(starciaZZestawien(new Map([[plik, loch]]), dziewiaty).get('B')[0].etap, '9');

  // Starcia z zestawień: etap → scena → epizod → rozdział, ciosy bez powtórzeń, w kolejności opowieści.
  const strony = [
    ...rozdzialy,
    { typ: 'epizod', slug: 'e1', rozdzial: 'prolog' },
    { typ: 'epizod', slug: 'e2', rozdzial: 'canto-i' },
    { typ: 'scena', slug: 's1', numer_sceny: '0-2a', kolejnosc: 1, epizod: 'e1' },
    { typ: 'scena', slug: 's2', numer_sceny: '1-2', kolejnosc: 2, epizod: 'e2' },
  ];
  const zapisy = new Map([
    ['rozgrywka/zapisy/2026-01-02-002-c-etap-1-2-przeciwnicy.md', '### Etap 1-2 · B\n\n#### Ostry\n\n##### Umiejętność: Pchnięcie\n'],
    ['rozgrywka/zapisy/2026-01-01-001-p-przeciwnicy.md', '### Etap 0-2 · A\n\n#### Ostry\n\n##### Umiejętność: Pchnięcie\n\n#### Nowy\n'],
  ]);
  const starcia = starciaZZestawien(zapisy, strony);
  assert.deepEqual(starcia.get('Ostry'), [
    { etap: '0-2', epizod: 'e1', rozdzial: 'prolog', ciosy: ['Pchnięcie'] },
    { etap: '1-2', epizod: 'e2', rozdzial: 'canto-i', ciosy: ['Pchnięcie'] },
  ]);

  // Kolizja numerów etapów między rozdziałami (Intervallo I i II): o scenie etapu z zestawienia
  // rozstrzyga slug rozdziału w nazwie archiwum, nie kolejność globalna scen.
  const kolizjaStrony = [
    { typ: 'epizod', slug: 'ea', rozdzial: 'intervallo-a' },
    { typ: 'epizod', slug: 'eb', rozdzial: 'intervallo-b' },
    { typ: 'scena', slug: 'sa2', numer_sceny: '2', kolejnosc: 5, epizod: 'ea' },
    { typ: 'scena', slug: 'sb2', numer_sceny: '2', kolejnosc: 9, epizod: 'eb' },
  ];
  const kolizjaZapisy = new Map([
    ['rozgrywka/zapisy/2026-01-03-003-intervallo-b-etap-2-przeciwnicy.md', '### Etap 2 · B\n\n#### Nowy B\n'],
    ['rozgrywka/zapisy/2026-01-04-004-intervallo-a-etap-2-przeciwnicy.md', '### Etap 2 · B\n\n#### Nowy A\n'],
  ]);
  const kolizja = starciaZZestawien(kolizjaZapisy, kolizjaStrony);
  assert.deepEqual(kolizja.get('Nowy A'), [{ etap: '2', epizod: 'ea', rozdzial: 'intervallo-a', ciosy: [] }]);
  assert.deepEqual(kolizja.get('Nowy B'), [{ etap: '2', epizod: 'eb', rozdzial: 'intervallo-b', ciosy: [] }]);
  // Zestawienie nazywa rozdział bez sceny o tym numerze: etap nie łapie sceny innego rozdziału
  // (przypadek ochroniarzy z Etapu 2 Intervallo I, gdy Intervallo II ma własną scenę „2”).
  const kolizjaStronyBezScenyB = [
    { typ: 'epizod', slug: 'ea', rozdzial: 'intervallo-a' },
    { typ: 'epizod', slug: 'eb', rozdzial: 'intervallo-b' },
    { typ: 'scena', slug: 'sa2', numer_sceny: '2', kolejnosc: 5, epizod: 'ea' },
    { typ: 'scena', slug: 'sb3', numer_sceny: '3', kolejnosc: 9, epizod: 'eb' },
  ];
  const bezSceny = starciaZZestawien(new Map([
    ['rozgrywka/zapisy/2026-01-05-005-intervallo-b-etap-2-przeciwnicy.md', '### Etap 2 · B\n\n#### Nowy C\n'],
  ]), kolizjaStronyBezScenyB);
  assert.deepEqual(bezSceny.get('Nowy C'), [{ etap: '2', epizod: null, rozdzial: null, ciosy: [] }]);
  // Etap bez fabuły w epizodzie trwającym: deklaracja działa, gdy epizod ma scenę po etapie;
  // bez późniejszej sceny etap zostaje bez przypisania (ADR 0044).
  const wTok = [
    { typ: 'epizod', slug: 'ec', rozdzial: 'intervallo-c', status: 'w-toku', etapy_bez_fabuly: ['2'] },
    { typ: 'scena', slug: 'sc1', numer_sceny: '1', kolejnosc: 1, epizod: 'ec' },
    { typ: 'scena', slug: 'sc3', numer_sceny: '3', kolejnosc: 3, epizod: 'ec' },
  ];
  const wTokStarcia = starciaZZestawien(new Map([
    ['rozgrywka/zapisy/2026-01-06-006-intervallo-c-etap-2-przeciwnicy.md', '### Etap 2 · B\n\n#### Nowy D\n'],
  ]), wTok);
  assert.deepEqual(wTokStarcia.get('Nowy D'), [{ etap: '2', epizod: 'ec', rozdzial: 'intervallo-c', ciosy: [] }]);
  const wTokBezSceny = starciaZZestawien(new Map([
    ['rozgrywka/zapisy/2026-01-06-006-intervallo-c-etap-2-przeciwnicy.md', '### Etap 2 · B\n\n#### Nowy D\n'],
  ]), wTok.filter((s) => s.slug !== 'sc3'));
  assert.deepEqual(wTokBezSceny.get('Nowy D'), [{ etap: '2', epizod: null, rozdzial: null, ciosy: [] }]);

  // Brama: brak karty, podwójny tytuł i rozdział bez podsekcji w „Starciach”.
  const karty = [
    ...strony,
    { typ: 'przeciwnik', slug: 'ostry', tytul: 'Ostry', body: '## Opis\n\n## Starcia\n\n### Prolog\n' },
    { typ: 'anomalia', slug: 'ostry-2', tytul: 'Ostry', body: '## Opis\n\n## Starcia\n' },
  ];
  const p = sprawdzKartyPrzeciwnikow(starcia, karty).join('\n');
  assert.match(p, /przeciwnik „Nowy” z zestawień nie ma karty o tym imieniu/);
  assert.match(p, /ostry-2: tytuł „Ostry” nosi już karta ostry/);
  assert.match(p, /ostry: według zestawień przeciwnik walczy w rozdziale „Canto I”, a w "## Starcia" brak podsekcji "### Canto I"/);

  const postacOstry = { typ: 'postac', slug: 'ostry-z-opowiesci', tytul: 'Ostry', body: '## Podróż\n\n### Canto I\n' };
  const przeciwnikOstry = { typ: 'przeciwnik', slug: 'ostry-z-zestawien', tytul: 'Ostry', body: '## Opis\n\n## Starcia\n\n### Canto I\n' };
  assert.deepEqual(
    sprawdzKartyPrzeciwnikow(new Map([['Ostry', [{ rozdzial: 'canto-i' }]]]), [...rozdzialy, postacOstry, przeciwnikOstry]),
    [],
    'tytuł wspólny dla postaci i odrębnej karty przeciwnika nie utożsamia bytów ani nie duplikuje starcia',
  );

  // Znana postać nie dostaje duplikatu tylko dlatego, że występuje w zestawieniu walk.
  const kartaKromer = { typ: 'postac', slug: 'kromer', tytul: 'Kromer', body: '## Portret\n\n## Podróż\n\n### Canto III\n' };
  const starciaKromer = new Map([['Kromer', [{ rozdzial: 'canto-iii' }]]]);
  assert.deepEqual(sprawdzKartyPrzeciwnikow(starciaKromer, [...rozdzialy, kartaKromer]), [], 'Podróż istniejącej postaci wystarcza dla jej starcia');
  const brakPodrozyKromer = sprawdzKartyPrzeciwnikow(starciaKromer, [
    ...rozdzialy,
    { ...kartaKromer, body: '## Portret\n\n## Podróż\n\n### Canto I\n' },
  ]).join('\n');
  assert.match(brakPodrozyKromer, /kromer: według zestawień przeciwnik walczy w rozdziale „Canto III”, a w "## Podróż" brak podsekcji "### Canto III"/);
});

test('brama zagnieżdżonych warstw łapie blok otwarty w środku innego bloku (ADR 0005)', () => {
  const zle = {
    slug: 'scena-x',
    body: ['## Analiza', '', '{{dostawa', '{{opracowanie', 'Akapit.', '}}', '}}'].join('\n'),
  };
  const p = sprawdzZagniezdzoneWarstwy(zle);
  assert.equal(p.length, 2);
  assert.match(p[1], /błędne zamknięcie/);
  assert.match(p[0], /opracowanie.*w środku \{\{dostawa\}/);

  // Ten sam układ w bloku :::zapis jest cytatem archiwum i nie podlega bramie.
  const cytat = { slug: 'scena-y', body: [':::zapis', '{{dostawa', '{{opracowanie', '}}', ':::'].join('\n') };
  assert.deepEqual(sprawdzZagniezdzoneWarstwy(cytat), []);

  const dobre = { slug: 'scena-z', body: ['{{dostawa', 'A.', '}}', '', '{{opracowanie', 'B.', '}}'].join('\n') };
  assert.deepEqual(sprawdzZagniezdzoneWarstwy(dobre), []);
});

test('brama etapów bez fabuły sprawdza deklarację w obie strony (ADR 0037)', () => {
  const epizod = { slug: 'epizod-x', etapy_bez_fabuly: ['3-5', '3-14'] };
  const sceny = [{ epizod: 'epizod-x', numer_sceny: '3-14' }, { epizod: 'epizod-x', numer_sceny: '3-16b' }];
  const p = sprawdzEtapyBezFabuli([epizod], sceny);
  assert.equal(p.length, 1);
  assert.match(p[0], /etap 3-14 .* ma scenę/);
  // 3-5 nie ma sceny, 3-16b nie jest zadeklarowany — żadnych fałszywych trafień.
  assert.deepEqual(sprawdzEtapyBezFabuli([{ slug: 'e2', etapy_bez_fabuly: ['3-5'] }], sceny), []);
  assert.deepEqual(sprawdzEtapyBezFabuli([{ slug: 'e3' }], sceny), []);
});

test('archiwum historii Tożsamości musi mieć końcówkę -tozsamosc, inaczej wypada z bramy kart (ADR 0022)', () => {
  // Historia Tożsamości bez końcówki nazwy jest czytana jako archiwum etapu i ginie z pokrycia kart.
  assert.equal(rodzajArchiwum('rozgrywka/zapisy/2026-12-07-126-canto-iii-unikajacy-etapy-3-4-3-5.md'), 'fabula');
  assert.equal(rodzajArchiwum('rozgrywka/zapisy/2026-12-07-126-zastepca-kierownika-lccb-ishmael-historia-tozsamosc.md'), 'tozsamosc');
});

test('E.G.O: każda karta odpowiada własnemu wpisowi, również kwestie w szale (ADR 0041)', () => {
  const zapis = 'rozgrywka/zapisy/x-ego.md';
  const kwestia = '- **E.G.O w szale:** Słowa.';
  const wpis = `### Worek\nStandard\n*Podstawowe E.G.O Heathcliffa*\n${kwestia}\n#### Przebudzenie: Worek\n#### Pasywka: Przekora`;
  const drugi = wpis.replace('Podstawowe', 'Podstawowy Sprzęt').replace('Heathcliffa', 'Gregor')
    .replaceAll('Worek', 'Ręka').replace('E.G.O w szale', 'Aktywacja E.G.O');
  const zapisy = new Map([[zapis, `${wpis}\n${drugi}`]]);
  const body = `## Opis\n{{opracowanie\nPrzekora Heathcliffa\n}}\n## Kwestie\n{{dostawa\n:::zapis\n${kwestia}\n:::\n}}`;
  const a = { typ: 'ego', tytul: 'Worek', grzesznik: 'heathcliff', zapis, body };
  const b = { ...a, tytul: 'Ręka', grzesznik: 'gregor', body: body.replace('Heathcliffa', 'Gregor').replace('E.G.O w szale', 'Aktywacja E.G.O') };
  assert.deepEqual(sprawdzKartyEgo(zapisy, [a, b]), []);
  for (const zmiana of [
    { grzesznik: 'gregor' }, { zapis: 'brak-ego.md' }, { body: b.body },
    { body: body.replace('Przekora', '') }, { body: body.replace('Kwestie', 'Inne') },
    { body: body.replace(kwestia, '') },
  ]) assert.ok(sprawdzKartyEgo(zapisy, [{ ...a, ...zmiana }, b]).length);
  assert.ok(sprawdzKartyEgo(zapisy, [a]).length);
  assert.ok(sprawdzWiernoscSceny({ typ: 'scena', zapis, body }, wpis).some((x) => x.includes('0041')));
});


test('warstwy poza scenami: podwójne zamknięcie nie może ukryć kolejnej hipotezy', () => {
  for (const koniec of ['}', '}}}}', '']) {
    const strona = { slug: 'opis', body: `{{opracowanie\nTekst.\n${koniec}\n{{model pewnosc=50\nTeza.\n}}` };
    assert.ok(sprawdzZagniezdzoneWarstwy(strona).length);
  }
  assert.match(sprawdzZagniezdzoneWarstwy({ slug: 'opis', body: '{{opracowanie\nTekst.' })[0], /niezamknięta/);
});

test('Tożsamość wymaga całej własnej historii, nie zastępnika ani cytatu z innej karty (ADR 0038)', () => {
  const zapis = 'rozgrywka/zapisy/2026-12-12-195-zwei-rodion-tozsamosc.md';
  const tekst = '## Zwei: historia Rodion\n\nHej~\nCzego?';
  const archiwum = new Map([[zapis, `### 00 Zwei — Rodion\n${tekst}`]]);
  const karta = (t) => ({ typ: 'tozsamosc', slug: 'zwei-rodion', zapis,
    body: `## Historia\n\n{{dostawa\n:::zapis\n${t}\n:::\n}}` });
  assert.deepEqual(sprawdzHistorieTozsamosci(archiwum, [karta(tekst)]), []);
  const osobna = new Map([[zapis.replace('-tozsamosc.md', '-historia-tozsamosc.md'), tekst]]);
  assert.deepEqual(sprawdzHistorieTozsamosci(osobna, [karta(tekst)]), []);
  assert.equal(sprawdzHistorieTozsamosci(osobna, [{ ...karta(tekst), slug: 'inna' }]).length, 1);
  assert.deepEqual(sprawdzHistorieTozsamosci(new Map([[zapis, '### 0 LCB — Rodion']]), []), []);
  for (const karty of [[], [karta('$hist')], [karta('Hej~\nCzego?')], [karta(tekst.slice(0, -1))],
    [{ ...karta(tekst), zapis: 'obca.md' }], [{ ...karta(tekst), body: karta(tekst).body.replace('Historia', 'Opis') }]]) {
    assert.equal(sprawdzHistorieTozsamosci(archiwum, karty).length, 1);
  }
});

test('Wyłączny Sprzęt bez separatora EGOs zachowuje Erozję i jedną nazwę Iskry', async () => {
  const { rozbierzEgo } = await import('../src/lcdb/registry.js');
  const tekst = '### Płomień Czwartej Zapałki\r\nSeason 1: Orientation\r\n\r\n*Wyłączny Sprzęt E.G.O Yi Sanga*\r\n- **Erozja E.G.O:** Wszystko… obróci się w popiół.\r\n#### Erozja: Płomień Czwartej Zapałki\r\n#### Pasywka: Iskra\r\n#### Pasywka: Iskra (wersja rozszerzona)';
  assert.equal(rozpoznajRodzajSekcji(tekst), 'ego');
  assert.equal(rozpoznajRodzajSekcji('### Lustrzany Dotyk\nTETH · Zabłąkane Serce · Season 8: Punctum\n\n*E.G.O: Rodion*\n- **Aktywacja E.G.O:** Słowa.'), 'ego', 'podpis „E.G.O: Grzesznik” też jest sygnaturą E.G.O');
  const [kartaNowegoPodpisu] = rozbierzEgo('### Lustrzany Dotyk\nTETH · Zabłąkane Serce · Season 8: Punctum\n\n*E.G.O: Rodion*\n- **Aktywacja E.G.O:** Słowa.');
  assert.equal(kartaNowegoPodpisu.grzesznik, 'Rodion', 'rozbiór nowego podpisu odczytuje Grzesznika tak samo jak rozpoznanie rodzaju sekcji');
  assert.notEqual(rozpoznajRodzajSekcji('### Płomień Czwartej Zapałki\nSeason 1: Orientation'), 'ego');
  const [karta] = rozbierzEgo(tekst);
  assert.equal(karta.grzesznik, 'Yi Sanga');
  assert.deepEqual(karta.nazwy, ['Płomień Czwartej Zapałki', 'Iskra']);
  assert.deepEqual(karta.kwestie, ['- **Erozja E.G.O:** Wszystko… obróci się w popiół.']);
});
