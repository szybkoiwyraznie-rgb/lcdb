/**
 * Strażnik długości stron (ADR 0027).
 *
 * Kronika rośnie z każdą dostawą: Podróż Grzesznika o kolejny akapit, karta pojęcia o kolejną sekcję,
 * dziennik „Co nowego” o kolejny wpis. Ten moduł mierzy, ile tekstu czytelnik naprawdę widzi
 * (po wyrenderowaniu, bez znaczników HTML i bez etykiet pochodzenia), na trzech poziomach:
 *
 *   - strona     — całe ciało karty (bez części wyliczanych przez silnik: backlinków, „W skrócie”);
 *   - sekcja     — boks `## …`;
 *   - podsekcja  — `### …` wewnątrz boksu (np. `### Canto I` w Podróży).
 *
 * Dwa progi:
 *   - `uwaga` — czas zaplanować podział. Build przechodzi, ale wypisuje ostrzeżenie, a sesja zgłasza je
 *     właścicielowi w raporcie i w opisie PR-a;
 *   - `limit` — build się zatrzymuje. Dalej nie dopisujemy: proponujemy właścicielowi podział
 *     (nowy typ, osobne podstrony, archiwum), a do decyzji wolno najwyżej wpisać wyjątek do `WYJATKI`.
 *
 * Podstrony (ADR 0028) mierzymy tak, jak się je czyta: Podróż postaci w jednym rozdziale to osobna
 * strona (`gregor › Podróż › Canto I`, rodzaj `podroz`), a na karcie zostaje tylko jej zajawka.
 * Dziennik to strona najnowszych wpisów (`co-nowego`) i części archiwum (`co-nowego › Archiwum N`).
 *
 * Jednostka: znak widocznego tekstu. Dla czytelności raport przelicza ją na strony znormalizowane
 * (1800 znaków ze spacjami, jak w maszynopisie).
 */

import { SEKCJA_PODROZY, podzielPodroz, zajawkaPodrozy } from './podroz.js';

export const ZNAKI_NA_STRONE = 1800;

/** Progi w znakach widocznego tekstu. */
export const PROGI = Object.freeze({
  /** Każda karta poza sceną: postać, frakcja, pojęcie, epizod, Tożsamość, przeciwnik… */
  strona: Object.freeze({ uwaga: 18000, limit: 27000 }), // 10 i 15 stron
  /** Scena ma dosłowny zapis, ale i tak dzieli się według wydarzeń (ADR 0009). */
  scena: Object.freeze({ uwaga: 14400, limit: 21600 }), // 8 i 12 stron
  /** Podstrona Podróży postaci w jednym rozdziale (ADR 0028) — czyta się ją jak scenę, za jednym razem. */
  podroz: Object.freeze({ uwaga: 14400, limit: 21600 }), // 8 i 12 stron
  /** Strona dziennika: najnowsze wpisy albo jedna część archiwum (ADR 0028). */
  dziennik: Object.freeze({ uwaga: 18000, limit: 36000 }), // 10 i 20 stron
  /** Jeden boks `## …` dowolnej strony. */
  sekcja: Object.freeze({ uwaga: 10800, limit: 16200 }), // 6 i 9 stron
  /** Jedna podsekcja `### …` wewnątrz boksu. */
  podsekcja: Object.freeze({ uwaga: 7200, limit: 10800 }), // 4 i 6 stron
});

/** Klucz pomiaru dziennika (nie jest kartą, więc nie ma sluga z katalogu). */
export const KLUCZ_DZIENNIKA = 'co-nowego';

/**
 * Wyjątki: tylko z decyzji właściciela, nigdy „na zapas”.
 * Klucz: `slug`, `slug › Sekcja` albo `slug › Sekcja › Podsekcja` (tak jak w komunikacie buildu).
 * Wartość: `{ uwaga?, limit, powod, decyzja }`, gdzie `decyzja` wskazuje polecenie właściciela z datą albo ADR.
 */
export const WYJATKI = Object.freeze({});

/** Widoczny tekst fragmentu HTML: bez etykiet pochodzenia, znaczników, encji i nadmiaru spacji. */
export function tekstWidoczny(html) {
  return String(html ?? '')
    .replace(/<span class="pochodzenie-etykieta[^"]*">[\s\S]*?<\/span>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:quot|amp|lt|gt|apos|nbsp|#\d+);/g, '_')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Dzieli HTML boksu na podsekcje według nagłówków `<h3>`. Część przed pierwszym `<h3>` to wstęp (bez tytułu). */
export function podzielNaPodsekcje(html) {
  const kawalki = String(html ?? '').split(/(?=<h3\b)/);
  return kawalki
    .map((k) => {
      const m = k.match(/^<h3\b[^>]*>([\s\S]*?)<\/h3>/);
      return { tytul: m ? tekstWidoczny(m[1]) : null, html: k };
    })
    .filter((p) => p.tytul !== null || tekstWidoczny(p.html) !== '');
}

/** Pomiary Podróży postaci: każda podsekcja to podstrona, a na karcie zostaje wstęp i zajawki. */
function zmierzPodroz(slug, typ, html) {
  const { wstep, podsekcje } = podzielPodroz(html);
  const podstrony = podsekcje.map((p) => ({
    klucz: `${slug} › ${SEKCJA_PODROZY} › ${p.tytul}`, slug, typ: 'podroz', poziom: 'strona', znaki: tekstWidoczny(p.tresc).length,
  }));
  const naKarcie = tekstWidoczny(wstep).length
    + podsekcje.reduce((suma, p) => suma + p.tytul.length + zajawkaPodrozy(p.tresc).length, 0);
  return { naKarcie, podstrony };
}

/**
 * Pomiary jednej strony.
 * @param {{slug: string, typ: string, czesci: Array<{tytul: string, html: string}>}} strona
 *   `czesci` to boksy karty albo sekcje sceny, tak jak je składa build.
 */
export function zmierzStrone({ slug, typ, czesci }) {
  const pomiary = [];
  let razem = 0;
  for (const cz of czesci ?? []) {
    const tytulSekcji = String(cz.tytul ?? '').trim() || '(bez tytułu)';
    if (typ === 'postac' && tytulSekcji === SEKCJA_PODROZY) {
      const { naKarcie, podstrony } = zmierzPodroz(slug, typ, cz.html);
      razem += naKarcie;
      pomiary.push({ klucz: `${slug} › ${tytulSekcji}`, slug, typ, poziom: 'sekcja', znaki: naKarcie }, ...podstrony);
      continue;
    }
    const znakiSekcji = tekstWidoczny(cz.html).length;
    razem += znakiSekcji;
    pomiary.push({ klucz: `${slug} › ${tytulSekcji}`, slug, typ, poziom: 'sekcja', znaki: znakiSekcji });
    for (const pod of podzielNaPodsekcje(cz.html)) {
      if (pod.tytul === null) continue;
      pomiary.push({
        klucz: `${slug} › ${tytulSekcji} › ${pod.tytul}`, slug, typ, poziom: 'podsekcja', znaki: tekstWidoczny(pod.html).length,
      });
    }
  }
  pomiary.unshift({ klucz: slug, slug, typ, poziom: 'strona', znaki: razem });
  return pomiary;
}

/** Pomiary dziennika: strona najnowszych wpisów i każda część archiwum (ADR 0028). */
export function zmierzDziennik({ najnowszeHtml = '', archiwum = [] } = {}) {
  return [
    { klucz: KLUCZ_DZIENNIKA, slug: KLUCZ_DZIENNIKA, typ: 'dziennik', poziom: 'strona', znaki: tekstWidoczny(najnowszeHtml).length },
    ...archiwum.map((c) => ({
      klucz: `${KLUCZ_DZIENNIKA} › Archiwum ${c.numer}`, slug: KLUCZ_DZIENNIKA, typ: 'dziennik', poziom: 'strona', znaki: tekstWidoczny(c.html).length,
    })),
  ];
}

/** Progi obowiązujące dany pomiar: poziom, rodzaj strony i ewentualny wyjątek. */
export function progiPomiaru(pomiar, { progi = PROGI, wyjatki = WYJATKI } = {}) {
  let bazowe;
  if (pomiar.poziom === 'strona') {
    if (pomiar.typ === 'dziennik') bazowe = progi.dziennik;
    else if (pomiar.typ === 'podroz') bazowe = progi.podroz;
    else if (pomiar.typ === 'scena') bazowe = progi.scena;
    else bazowe = progi.strona;
  } else {
    bazowe = progi[pomiar.poziom];
  }
  const w = wyjatki[pomiar.klucz];
  if (!w) return { ...bazowe, wyjatek: null };
  return { uwaga: w.uwaga ?? w.limit, limit: w.limit, wyjatek: w };
}

export function naStrony(znaki) {
  return (znaki / ZNAKI_NA_STRONE).toLocaleString('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

/** Liczba z odstępem co trzy cyfry, także czterocyfrowa (8 548), żeby komunikaty dało się porównać wzrokiem. */
export function liczba(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

const NAZWA_POZIOMU = { strona: 'strona', sekcja: 'sekcja', podsekcja: 'podsekcja' };

/** Jedna linijka komunikatu: co, ile, jakie progi. */
export function opiszPomiar(pomiar, prog) {
  const ile = `${liczba(pomiar.znaki)} znaków (${naStrony(pomiar.znaki)} str.)`;
  const progi = `uwaga ${liczba(prog.uwaga)}, limit ${liczba(prog.limit)}${prog.wyjatek ? ' — wyjątek' : ''}`;
  return `${pomiar.klucz} [${NAZWA_POZIOMU[pomiar.poziom]}]: ${ile}; ${progi}`;
}

/**
 * Ocena pomiarów.
 * @returns {{uwagi: string[], przekroczenia: string[], wyniki: Array}} `przekroczenia` zatrzymują build.
 */
export function ocenDlugosci(pomiary, opcje = {}) {
  const uwagi = [];
  const przekroczenia = [];
  const wyniki = [];
  for (const p of pomiary) {
    const prog = progiPomiaru(p, opcje);
    const stan = p.znaki > prog.limit ? 'limit' : p.znaki > prog.uwaga ? 'uwaga' : 'ok';
    wyniki.push({ ...p, prog, stan });
    if (stan === 'limit') {
      przekroczenia.push(`${opiszPomiar(p, prog)} — przekroczony limit długości: zaproponuj właścicielowi podział (ADR 0027)`);
    } else if (stan === 'uwaga') {
      uwagi.push(`${opiszPomiar(p, prog)} — czas zaplanować podział (ADR 0027)`);
    }
  }
  return { uwagi, przekroczenia, wyniki };
}
