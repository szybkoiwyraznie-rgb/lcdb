/**
 * Kwerenda powiązań po dostawie (ADR 0033).
 *
 * Każda dostawa zmienia karty, a zmiana karty może unieważnić to, co inne karty mówią o tym
 * samym temacie. Zamiast zgadywać „co jeszcze trzeba przejrzeć”, silnik buduje sieć powiązań
 * (pola-relacji ADR 0010 + wikilinki) i od każdej zmienionej karty obchodzi sieć BFS-em
 * do zadanej głębokości. Każdy odwiedzony węzeł trafia na listę „do sprawdzenia”; dopiero
 * werdykt na każdym węźle (zapisany w audycie `docs/audits/…kwerenda…`) wypełnia znamiona
 * DONE dostawy. Zmiana nie rozkręca dodatkowych kwerend „na żywo”: bo jeśli węzeł na liście
 * faktycznie wymaga edycji, sesja zmienia go i ten sam BFS pokrywa jego sąsiedztwo — lista
 * powstaje raz, od stanu po dostawie, z pełną głębokością od każdej zmiany naraz.
 *
 * Węzły strukturalne (rozdział, epizod, wątek, dziennik) to pojemniki treści: same wymagają
 * przejrzenia po zmianie, ale nie rozszerzają zasięgu — przez ich krawędzie kwerenda doszłaby
 * w kilka kroków do całej kroniki i lista przestałaby wskazywać priorytety.
 */

import { parseWikilinks } from './links.js';
import { POLA_RELACJI, wytnijBloki } from './registry.js';
import { wyciagnijHipotezy } from './hipotezy.js';

/** Typy-wyzwiska: same wymagają sprawdzenia, lecz nie rozszerzają zasięgu kwerendy (ADR 0033). */
export const WYZWISKA_POWIAZAN = new Set(['rozdzial', 'epizod', 'watek', 'dziennik']);

/** Domyślna głębokość kwerendy: jeden krok od każdej zmiany; pogłębianie to kaskada od faktycznych zmian (ADR 0033). */
export const GLEBOKOSC_KWERENDY = 1;

/**
 * Sieć powiązań kart: `Map<slug, Set<slug>>` z **powiązań deklaratywnych** — pól-relacji (ADR 0010)
 * i wikilinków z bloków hipotez (`{{model …}}`, ADR 0030). Krawędź biegnie od karty do tego,
 * **o czym karta deklaruje, że jest** (relacje prowadzone są w kronice dwustronnie dla nawigacji,
 * ale kwerenda idzie tylko w tę jedną stronę: zmiana karty może dezaktualizować to, co karta
 * deklaruje — nie to, co o niej piszą cudze karty; kto o niej pisze, widać w odnośnikach kroniki).
 * Wikilinki narracyjne z opracowań nie budują krawędzi: streszczają to samo, co pola, a karta
 * protagonisty łączyłaby się w ten sposób ze setką scen naraz i kwerenda robiłaby się szumem
 * zamiast listą roboczą (ADR 0033). Slugi bez karty w `content/` są pomijane.
 */
export function zbudujSiecPowiazan(strony) {
  const stronyWGSluga = new Map((strony ?? []).filter((s) => s?.slug).map((s) => [s.slug, s]));
  const sasiedzi = new Map([...stronyWGSluga.keys()].map((k) => [k, new Set()]));
  for (const s of stronyWGSluga.values()) {
    const moja = sasiedzi.get(s.slug);
    for (const [pole, spec] of Object.entries(POLA_RELACJI)) {
      const wartosc = s[pole];
      if (!wartosc) continue;
      const cele = spec.wiele ? (Array.isArray(wartosc) ? wartosc : [wartosc]) : [wartosc];
      for (const cel of cele) if (cel !== s.slug && sasiedzi.has(cel)) moja.add(cel);
    }
    for (const blok of wytnijBloki(s.body ?? '')) {
      if (blok.pochodzenie !== 'model') continue;
      for (const l of parseWikilinks(blok.tresc ?? '')) {
        if (l.slug !== s.slug && sasiedzi.has(l.slug)) moja.add(l.slug);
      }
    }
  }
  return { sasiedzi, strony: stronyWGSluga };
}

/** Najświeższy wpis `interpretacje:` karty → data albo `null`. */
function ostatniaInterpretacja(strona) {
  const wpisy = Array.isArray(strona?.interpretacje) ? strona.interpretacje : [];
  const daty = wpisy.map((w) => String(w?.data ?? '')).filter((d) => d !== '').sort();
  return daty.at(-1) ?? null;
}

/**
 * Kwerenda powiązań: BFS od zmienionych slugów do `glebokosc` kroków.
 * Zwraca listę wpisów `{ slug, typ, tytul, dystans, sciezka, zmieniona, hipotezy, ostatnia_interpretacja }`
 * posortowaną po dystansie, typie i slugu (`sciezka` = slugi pośrednie od zmiany do węzła,
 * `null` przy dystansie 0). Zmienione slugi bez karty w `content/` są pomijane.
 */
export function kwerendaPowiazan(strony, zmienione = [], { glebokosc = GLEBOKOSC_KWERENDY } = {}) {
  const { sasiedzi, strony: stronyWGSluga } = zbudujSiecPowiazan(strony);
  const wynik = new Map();
  const kolejka = [];

  for (const slug of zmienione ?? []) {
    const s = stronyWGSluga.get(slug);
    if (!s || wynik.has(slug)) continue;
    wynik.set(slug, { slug, typ: s.typ, tytul: s.tytul, dystans: 0, sciezka: null, zmieniona: true });
    kolejka.push(slug);
  }

  while (kolejka.length > 0) {
    const slug = kolejka.shift();
    const wpis = wynik.get(slug);
    if (wpis.dystans >= glebokosc) continue;
    if (WYZWISKA_POWIAZAN.has(wpis.typ)) continue;
    for (const sasiad of [...(sasiedzi.get(slug) ?? [])].sort()) {
      if (wynik.has(sasiad)) continue;
      const s = stronyWGSluga.get(sasiad);
      wynik.set(sasiad, {
        slug: sasiad,
        typ: s.typ,
        tytul: s.tytul,
        dystans: wpis.dystans + 1,
        sciezka: wpis.sciezka ? [...wpis.sciezka, slug] : [slug],
        zmieniona: false,
      });
      kolejka.push(sasiad);
    }
  }

  for (const wpis of wynik.values()) {
    const s = stronyWGSluga.get(wpis.slug);
    wpis.hipotezy = wyciagnijHipotezy(s.body ?? '').map(({ sekcja, pytanie, pewnosc }) => ({
      ...(pytanie ? { pytanie } : {}),
      sekcja,
      pewnosc,
    }));
    wpis.ostatnia_interpretacja = ostatniaInterpretacja(s);
  }

  return [...wynik.values()].sort((a, b) =>
    a.dystans - b.dystans || String(a.typ).localeCompare(String(b.typ), 'pl') || String(a.slug).localeCompare(String(b.slug), 'pl'));
}
