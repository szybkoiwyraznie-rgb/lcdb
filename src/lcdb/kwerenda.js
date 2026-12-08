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
 *
 * **Członkostwo działa w obie strony** (ADR 0036). Pole `frakcja`/`frakcje` to nie tylko adres
 * przypisania: karta deklaruje nim, że należy do organizacji, a organizacja deklaruje na swoim
 * `postacie:` ten sam związek. Dlatego zmiana karty członka wciąga na listę jego frakcję i
 * odwrotnie — inaczej karta frakcji nie dowiaduje się o nowym członku, a nowa Tożsamość nie
 * dowiaduje się, że jej organizacja ma własną kartę (tak umknęła [[Średni Młot N Corp. · Rodion]]
 * na karcie Nagel und Hammer).
 */

import { parseWikilinks } from './links.js';
import { POLA_RELACJI, wytnijBloki } from './registry.js';
import { wyciagnijHipotezy } from './hipotezy.js';

/** Typy-wyzwiska: same wymagają sprawdzenia, lecz nie rozszerzają zasięgu kwerendy (ADR 0033). */
export const WYZWISKA_POWIAZAN = new Set(['rozdzial', 'epizod', 'watek', 'dziennik']);

/** Karty, których przynależność do frakcji jest członkostwem, nie nawigacją (ADR 0036). */
export const CZLONKOWIE_FRAKCJI = new Set(['postac', 'tozsamosc', 'przeciwnik', 'anomalia']);

/**
 * Pola, których wartość karta powinna wymienić w treści wikilinkiem (ADR 0036): przynależność
 * i położenie. `postacie`, `miejsca` i `epizody` zostają poza kontrolą — wyliczają nawigację
 * (kto był w scenie), a nie twierdzenie o karcie, i dawały setki fałszywych braków.
 */
export const POLA_DO_WYMIANY = ['frakcja', 'frakcje', 'dzielnica', 'dzielnice', 'siedziba'];

/**
 * Członkowie frakcji, których karta frakcji **nie wymienia** w treści (ADR 0036).
 *
 * Sama krawędź w sieci nie wystarcza: kwerenda widzi węzeł, ale nie wie, po co go widzi —
 * a przegląd karty frakcji bez tej listy kończył się werdyktem „bez zmian”, choć karta nie
 * mówiła ani słowa o nowym członku. Zwraca `[{ slug, typ, tytul }]` posortowane po typie i slugu.
 */
export function czlonkowieBezWzmianki(strona, strony) {
  if (strona?.typ !== 'frakcja') return [];
  const wgSluga = new Map((strony ?? []).filter((s) => s?.slug).map((s) => [s.slug, s]));
  const wymienione = new Set(parseWikilinks(strona.body ?? '').map((l) => l.slug));
  const brak = [];
  for (const inna of wgSluga.values()) {
    if (inna.slug === strona.slug || !CZLONKOWIE_FRAKCJI.has(inna.typ)) continue;
    const frakcje = [inna.frakcja, inna.frakcje].flat().filter(Boolean);
    // tylko członkostwo, za które karta frakcji odpowiada treścią (ADR 0036)
    if (frakcje.includes(strona.slug) && !wymienione.has(inna.slug)) {
      brak.push({ slug: inna.slug, typ: inna.typ, tytul: inna.tytul });
    }
  }
  return brak.sort((a, b) => String(a.typ).localeCompare(String(b.typ), 'pl') || String(a.slug).localeCompare(String(b.slug), 'pl'));
}

/**
 * Wartości pól-relacji, których karta **nie wymienia** wikilinkiem w treści.
 *
 * Karta deklaruje polem, że należy do organizacji albo leży w dzielnicy — a czytelnik na jej
 * stronie tego nie widzi, bo link żyje tylko we frontmatterze. Zwraca `[{ pole, slug, typ }]`.
 */
export function powiazaniaBezWzmianki(strona, strony) {
  // Kontrola dotyczy kart, dla których pole jest twierdzeniem o sobie (gdzie działam, gdzie leżę),
  // a nie nawigacją: karty przeciwników i Postaci wymieniają frakcje i dzielnice jako porządek
  // spisu, nie jako własną przynależność — te zostają poza kontrolą.
  if (!['frakcja', 'miejsce', 'dzielnica'].includes(strona?.typ)) return [];
  const wgSluga = new Map((strony ?? []).filter((s) => s?.slug).map((s) => [s.slug, s]));
  const wymienione = new Set(parseWikilinks(strona?.body ?? '').map((l) => l.slug));
  const brak = [];
  for (const pole of POLA_DO_WYMIANY) {
    const wartosc = strona?.[pole];
    if (!wartosc) continue;
    for (const cel of (Array.isArray(wartosc) ? wartosc : [wartosc])) {
      const d = wgSluga.get(cel);
      if (!d || d.slug === strona.slug || wymienione.has(d.slug)) continue;
      brak.push({ pole, slug: d.slug, typ: d.typ, tytul: d.tytul });
    }
  }
  return brak;
}

/** Czy para „karta — frakcja” to stosunek członkostwa (krawędź biegnie wtedy w obie strony). */
export function czyCzlonkostwo(typKarty, typFrakcji) {
  if (typFrakcji !== 'frakcja') return false;
  return CZLONKOWIE_FRAKCJI.has(typKarty);
}

/** Domyślna głębokość kwerendy: jeden krok od każdej zmiany; pogłębianie to kaskada od faktycznych zmian (ADR 0033). */
export const GLEBOKOSC_KWERENDY = 1;

/**
 * Sieć powiązań kart w dwóch mapach:
 *  - `deklaruje`: `Map<slug, Set<slug>>` — **o czym karta deklaruje, że jest**: pola-relacji
 *    (ADR 0010) i wikilinki z bloków hipotez (`{{model …}}`, ADR 0030). Krawędź skierowana:
 *    zmiana karty może dezaktualizować jej deklaracje; kto wypisuje ją w polach, nie wchodzi
 *    na listę (sceny wyliczają postacie nawigacyjnie — pełny zwrot to szum, ADR 0033).
 *  - `roszczenia`: `Map<slug, Set<slug>>` — **kto roszczy coś o tym węźle**: karty, których
 *    bloki hipotez wikilinkują ten slug. Hipoteza to twierdzenie o celu, więc działa w obie
 *    strony: gdy zmienia się karta albo jej temat, roszczenie może być do dogaszania
 *    (LESSONS 1.6b). Wikilinki narracyjne z opracowań nie budują krawędzi: streszczają to
 *    samo, co pola, a karta protagonisty łączyłaby się ze setką scen naraz.
 * Slugi bez karty w `content/` są pomijane.
 */
export function zbudujSiecPowiazan(strony) {
  const stronyWGSluga = new Map((strony ?? []).filter((s) => s?.slug).map((s) => [s.slug, s]));
  const deklaruje = new Map([...stronyWGSluga.keys()].map((k) => [k, new Set()]));
  const roszczenia = new Map([...stronyWGSluga.keys()].map((k) => [k, new Set()]));
  for (const s of stronyWGSluga.values()) {
    const moja = deklaruje.get(s.slug);
    for (const [pole, spec] of Object.entries(POLA_RELACJI)) {
      const wartosc = s[pole];
      if (!wartosc) continue;
      const cele = spec.wiele ? (Array.isArray(wartosc) ? wartosc : [wartosc]) : [wartosc];
      for (const cel of cele) {
        if (cel === s.slug || !deklaruje.has(cel)) continue;
        moja.add(cel);
        // Członkostwo w obie strony (ADR 0036): przypisanie do frakcji jest twierdzeniem
        // o obu kartach, więc krawędź biegnie i od członka do frakcji, i od frakcji do członka.
        // Symetria obejmuje wyłącznie stosunek przynależności (członek ↔ organizacja) — sceny,
        // epizody i wątki wymieniają frakcje nawigacyjnie („gdzie to się dzieje”) i zostają
        // skierowane, bo inaczej każda zmiana Skrzydła wciągałaby na listę sto scen.
        if (czyCzlonkostwo(s.typ, stronyWGSluga.get(cel)?.typ)) deklaruje.get(cel).add(s.slug);
      }
    }
    for (const blok of wytnijBloki(s.body ?? '')) {
      if (blok.pochodzenie !== 'model') continue;
      for (const l of parseWikilinks(blok.tresc ?? '')) {
        if (l.slug === s.slug || !deklaruje.has(l.slug)) continue;
        moja.add(l.slug);
        roszczenia.get(l.slug).add(s.slug);
      }
    }
  }
  return { deklaruje, roszczenia, strony: stronyWGSluga };
}

/** Najświeższy wpis `interpretacje:` karty → data albo `null`. */
function ostatniaInterpretacja(strona) {
  const wpisy = Array.isArray(strona?.interpretacje) ? strona.interpretacje : [];
  const daty = wpisy.map((w) => String(w?.data ?? '')).filter((d) => d !== '').sort();
  return daty.at(-1) ?? null;
}

/**
 * Kwerenda powiązań: BFS od zmienionych slugów do `glebokosc` kroków.
 * Zwraca listę wpisów `{ slug, typ, tytul, dystans, sciezka, zmieniona, hipotezy, ostatnia_interpretacja,
 * brakujacyCzlonkowie?, brakujacePowiazania? }`
 * posortowaną po dystansie, typie i slugu (`sciezka` = slugi pośrednie od zmiany do węzła,
 * `null` przy dystansie 0). Zmienione slugi bez karty w `content/` są pomijane.
 */
export function kwerendaPowiazan(strony, zmienione = [], { glebokosc = GLEBOKOSC_KWERENDY } = {}) {
  const { deklaruje, roszczenia, strony: stronyWGSluga } = zbudujSiecPowiazan(strony);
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
    // Roszczenia (kto ma hipotezę o tym węźle) wchodzą zawsze — to właśnie one rotują, gdy
    // węzeł się zmienia. Deklaracje (pola-relacji) rozszerzają zasięg tylko z kart merytorycznych:
    // wyzwiska (rozdział, epizod, wątek) wymagają sprawdzenia same, ale nie prowadzą dalej (ADR 0033).
    const sasiadowie = new Set(roszczenia.get(slug) ?? []);
    if (!WYZWISKA_POWIAZAN.has(wpis.typ)) for (const s of deklaruje.get(slug) ?? []) sasiadowie.add(s);
    for (const sasiad of [...sasiadowie].sort()) {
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
    // Czego karta nie mówi, choć deklaruje (ADR 0036): przegląd dostaje pytanie, nie tylko tytuł.
    const czlonkowie = czlonkowieBezWzmianki(s, strony);
    if (czlonkowie.length > 0) wpis.brakujacyCzlonkowie = czlonkowie;
    const powiazania = powiazaniaBezWzmianki(s, strony);
    if (powiazania.length > 0) wpis.brakujacePowiazania = powiazania;
  }

  return [...wynik.values()].sort((a, b) =>
    a.dystans - b.dystans || String(a.typ).localeCompare(String(b.typ), 'pl') || String(a.slug).localeCompare(String(b.slug), 'pl'));
}
