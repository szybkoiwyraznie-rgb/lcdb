import test from 'node:test';
import assert from 'node:assert/strict';

import {
  zbudujSiecPowiazan, kwerendaPowiazan, czlonkowieBezWzmianki, powiazaniaBezWzmianki,
  WYZWISKA_POWIAZAN, GLEBOKOSC_KWERENDY,
} from '../src/lcdb/kwerenda.js';

/** Karta testowa: tylko slug, typ, tytuł, wybrane pola-relacji i ciało. */
function karta(slug, typ, tresc = '', pola = {}) {
  return { slug, typ, tytul: slug, body: tresc, ...pola };
}

test('sieć biegnie od karty do tego, o czym karta deklaruje, że jest — poza członkostwem, które działa w obie strony', () => {
  const strony = [
    karta('a', 'pojecie', 'Narracja o [[b|B]], hipoteza osobno.', { postacie: ['c'] }),
    karta('b', 'postac', '', { frakcje: ['a'] }),
    karta('c', 'postac', '', { frakcje: ['d'] }),
    karta('d', 'frakcja'),
    karta('e', 'miejsce'),
  ];
  const { deklaruje, roszczenia } = zbudujSiecPowiazan(strony);
  // a deklaruje c polem-relacji; wikilink narracyjny z opracowania NIE buduje krawędzi
  assert.deepEqual([...deklaruje.get('a')], ['c']);
  // b deklaruje a swoją frakcją (b→a); „a” nie jest frakcją, więc symetria członkostwa
  // (ADR 0036) jej nie dotyczy i krawędź zwrotna nie powstaje
  assert.deepEqual([...deklaruje.get('b')], ['a']);
  assert.deepEqual([...deklaruje.get('c')], ['d']);
  // d jest frakcją, więc członkostwo c działa w obie strony: karta frakcji musi wiedzieć
  // o swoim członku, inaczej nowa Tożsamość ginie jej z oczu
  assert.deepEqual([...deklaruje.get('d')], ['c']);
  assert.deepEqual([...deklaruje.get('e')], []);
  assert.ok(!deklaruje.has('nieistniejacy'));
  // bez bloków hipotez nikt o nikim nie roszczy
  assert.ok([...roszczenia.values()].every((r) => r.size === 0));
});

test('zmiana karty frakcji wciąga na listę jej członków, a zmiana członka — jego frakcję', () => {
  const strony = [
    karta('frakcja-x', 'frakcja', '', { postacie: ['czlonek'] }),
    karta('czlonek', 'tozsamosc', '', { frakcje: ['frakcja-x'] }),
    karta('obcy', 'postac'),
  ];
  assert.deepEqual(kwerendaPowiazan(strony, ['czlonek'], {}).map((w) => w.slug).sort(), ['czlonek', 'frakcja-x']);
  assert.deepEqual(kwerendaPowiazan(strony, ['frakcja-x'], {}).map((w) => w.slug).sort(), ['czlonek', 'frakcja-x']);
  // pole inne niż frakcja zostaje skierowane: miejsce nie ściąga z powrotem karty, która je wymienia
  const kierunek = [karta('miejsce-y', 'miejsce'), karta('karta-z', 'postac', '', { miejsca: ['miejsce-y'] })];
  assert.deepEqual(kwerendaPowiazan(kierunek, ['miejsce-y'], {}).map((w) => w.slug), ['miejsce-y']);
});

test('wikilink z bloku hipotez {{model}} buduje krawędź w obie strony — twierdzenie karty o [[x]]', () => {
  const strony = [
    karta('a', 'pojecie', '{{model pewnosc=60 pytanie="Co z [[b]]?"\nPoszlaki o [[b]] i [[nieistniejacy]].\n}}'),
    karta('b', 'postac'),
  ];
  const { deklaruje, roszczenia } = zbudujSiecPowiazan(strony);
  assert.deepEqual([...deklaruje.get('a')], ['b']);
  assert.deepEqual([...roszczenia.get('b')], ['a']);
  // zmiana b (tematu hipotezy) wciąga na listę roszczącą kartę a, choć b nie deklaruje a
  const wynik = kwerendaPowiazan(strony, ['b'], {});
  assert.deepEqual(wynik.map((w) => w.slug).sort(), ['a', 'b']);
  assert.deepEqual(wynik.find((w) => w.slug === 'a').sciezka, ['b']);
});

test('kwerenda obchodzi sieć BFS-em do zadanej głębokości i zapisuje ścieżki', () => {
  const strony = [
    karta('a', 'pojecie', '', { postacie: ['b'] }),
    karta('b', 'postac', '', { frakcje: ['c'] }),
    karta('c', 'postac', '', { miejsca: ['d'] }),
    karta('d', 'miejsce'),
  ];
  const wynik = kwerendaPowiazan(strony, ['a'], { glebokosc: 2 });
  const wg = new Map(wynik.map((w) => [w.slug, w]));
  assert.equal(wg.get('a').dystans, 0);
  assert.ok(wg.get('a').zmieniona);
  assert.deepEqual(wg.get('b').sciezka, ['a']);
  assert.equal(wg.get('b').dystans, 1);
  assert.deepEqual(wg.get('c').sciezka, ['a', 'b']);
  assert.equal(wg.get('c').dystans, 2);
  // poza głębokością: d leży 3 kroki od a
  assert.ok(!wg.has('d'));
});

test('wyzwiska (rozdział, epizod, wątek) wymagają sprawdzenia same, ale nie rozszerzają zasięgu', () => {
  const strony = [
    karta('ep', 'epizod', '', { sceny: ['s1', 's2'] }),
    karta('s1', 'scena'),
    karta('s2', 'scena'),
    karta('w', 'watek', '', { sceny: ['s1'] }),
  ];
  for (const t of WYZWISKA_POWIAZAN) assert.ok(['rozdzial', 'epizod', 'watek', 'dziennik'].includes(t));
  const wynik = kwerendaPowiazan(strony, ['ep', 'w'], {});
  const wg = new Map(wynik.map((x) => [x.slug, x]));
  assert.ok(wg.has('ep') && wg.has('w'));
  // sąsiedzi wyzwisk nie wchodzą na listę — kwerenda przez nie nie przechodzi
  assert.ok(!wg.has('s1'));
  assert.ok(!wg.has('s2'));
});

test('węzły z listy niosą hipotezy i datę ostatniej interpretacji', () => {
  const strony = [
    karta('a', 'pojecie', '', { postacie: ['b'] }),
    karta('b', 'postac', '{{model pewnosc=75 pytanie="Czy to działa?"\nCiało.\n}}', { interpretacje: [{ data: '2026-11-30 21:00' }, { data: '2026-12-01 09:30' }] }),
  ];
  const wynik = kwerendaPowiazan(strony, ['a'], {});
  const b = wynik.find((w) => w.slug === 'b');
  assert.deepEqual(b.hipotezy, [{ sekcja: 'Hipoteza', pytanie: 'Czy to działa?', pewnosc: 75 }]);
  assert.equal(b.ostatnia_interpretacja, '2026-12-01 09:30');
  const a = wynik.find((w) => w.slug === 'a');
  assert.deepEqual(a.hipotezy, []);
  assert.equal(a.ostatnia_interpretacja, null);
});

test('wielokrotne zmiany łączą się w jedną listę bez duplikatów; domyślna głębokość wynosi 1', () => {
  assert.equal(GLEBOKOSC_KWERENDY, 1);
  // kierunek deklaracji: a→c polem-relacji; d→c nie wchodzi (to d deklaruje c, nie c deklaruje d)
  const strony = [karta('a', 'pojecie', '', { postacie: ['c'] }), karta('b', 'miejsce'), karta('c', 'postac'), karta('d', 'frakcja', '', { frakcje: ['c'] })];
  const wynik = kwerendaPowiazan(strony, ['a', 'b'], {});
  const wg = new Map(wynik.map((w) => [w.slug, w]));
  assert.deepEqual([...wg.keys()].sort(), ['a', 'b', 'c']);
  assert.deepEqual(wg.get('c').sciezka, ['a']);
  assert.ok(!wg.has('d'));
  // zmieniony slug bez karty w content/ jest pomijany
  const puste = kwerendaPowiazan(strony, ['a', 'zespol'], {});
  assert.ok(puste.every((w) => w.slug !== 'zespol'));
});

test('karta frakcji dostaje na liście nazwy członków, których nie wymienia w treści', () => {
  const strony = [
    karta('frakcja-x', 'frakcja', 'Mówi o [[czlonek-a|A]], a o B milczy.', { postacie: ['czlonek-a'] }),
    karta('czlonek-a', 'tozsamosc', '', { frakcje: ['frakcja-x'] }),
    karta('czlonek-b', 'tozsamosc', '', { frakcje: ['frakcja-x'] }),
    karta('przechodzien', 'postac', '', { frakcje: ['inna-frakcja'] }),
  ];
  assert.deepEqual(czlonkowieBezWzmianki(strony[0], strony).map((c) => c.slug), ['czlonek-b']);
  // lista trafia do wpisu kwerendy, żeby przegląd wiedział, czego szukać — nie tylko że węzeł istnieje
  const wpis = kwerendaPowiazan(strony, ['frakcja-x'], {}).find((w) => w.slug === 'frakcja-x');
  assert.deepEqual(wpis.brakujacyCzlonkowie.map((c) => c.slug), ['czlonek-b']);
  // karta bez członków bez wzmianki nie dostaje pola (audyt zostaje czysty)
  const pelna = [{ ...strony[0], body: '[[czlonek-a]] i [[czlonek-b]]' }, ...strony.slice(1)];
  assert.deepEqual(czlonkowieBezWzmianki(pelna[0], pelna), []);
});

test('karta, która deklaruje przynależność polem, musi ją wymienić w treści', () => {
  const strony = [
    karta('miejsce-a', 'miejsce', 'Bez słowa o okolicy.', { frakcje: ['frakcja-x'], dzielnice: ['dzielnica-y'] }),
    karta('frakcja-x', 'frakcja'),
    karta('dzielnica-y', 'dzielnica'),
    karta('miejsce-b', 'miejsce', 'Leży w [[dzielnica-y|dzielnicy]] i należy do [[frakcja-x|firmy]].', { frakcje: ['frakcja-x'], dzielnice: ['dzielnica-y'] }),
  ];
  assert.deepEqual(powiazaniaBezWzmianki(strony[0], strony).map((p) => `${p.pole}:${p.slug}`).sort(),
    ['dzielnice:dzielnica-y', 'frakcje:frakcja-x']);
  assert.deepEqual(powiazaniaBezWzmianki(strony[3], strony), []);
  // karty przeciwników i Postaci wymieniają frakcje i dzielnice jak spis, nie jak własną
  // przynależność — kontrola ich nie dotyczy
  const nawigacja = [karta('przeciwnik-a', 'przeciwnik', 'Bez wyliczanki.', { frakcje: ['frakcja-x'] }), strony[1]];
  assert.deepEqual(powiazaniaBezWzmianki(nawigacja[0], nawigacja), []);
});
