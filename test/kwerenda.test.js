import test from 'node:test';
import assert from 'node:assert/strict';

import { zbudujSiecPowiazan, kwerendaPowiazan, WYZWISKA_POWIAZAN, GLEBOKOSC_KWERENDY } from '../src/lcdb/kwerenda.js';

/** Karta testowa: tylko slug, typ, tytuł, wybrane pola-relacji i ciało. */
function karta(slug, typ, tresc = '', pola = {}) {
  return { slug, typ, tytul: slug, body: tresc, ...pola };
}

test('sieć biegnie od karty do tego, o czym karta deklaruje, że jest — nie w stronę zwrotną', () => {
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
  // b deklaruje a swoją frakcją (b→a); zwrotnie a NIE dostaje b — nawigacja nie wchodzi do sieci
  assert.deepEqual([...deklaruje.get('b')], ['a']);
  assert.deepEqual([...deklaruje.get('c')], ['d']);
  assert.deepEqual([...deklaruje.get('e')], []);
  assert.ok(!deklaruje.has('nieistniejacy'));
  // bez bloków hipotez nikt o nikim nie roszczy
  assert.ok([...roszczenia.values()].every((r) => r.size === 0));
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
