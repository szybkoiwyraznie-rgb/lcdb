/**
 * Rejestr stron i walidacje schematów (ADR 0003, 0004, 0005, 0006, 0007, 0008, 0009, 0010).
 *
 * Czysty moduł (bez DOM/fs): używają go build (walidacja przed emisją artefaktu),
 * testy integralności i przeglądarka (backlinki, tagi, listy).
 */

import { podzielNaBoksy } from './scena-sekcje.js';
import { SLUG_RE, hrefDlaSlug, slugify, parseWikilinks } from './links.js';
import {
  nazwaBlokuOtwarcia, parsujAtrybutyBloku, POCHODZENIA, RODZAJE_TRESCI,
  ZRODLO_RE, czyPewnosc,
} from './markdown.js';
import { czyPoprawnaData, czyPoprawnaDataCzas } from './czas.js';

/**
 * Fabułocentryczne typy stron świata Limbus Company (ADR 0004): dziesięć pierwotnych,
 * `tozsamosc` — osobna strona każdej Tożsamości Grzesznika (ADR 0023) — oraz `przeciwnik`
 * i `anomalia` — strony bytów nazwanych w zestawieniach, którzy nie mają już własnej strony
 * postaci; katalog Anomalii obejmuje też Zniekształcenia (ADR 0026).
 * Katalog `content/<dział>` musi zgadzać się z typem (ADR 0003).
 */
export const TYPY_STRON = [
  'rozdzial', 'epizod', 'scena', 'watek',
  'postac', 'frakcja', 'dzielnica', 'miejsce',
  'kontekst', 'pojecie', 'tozsamosc', 'ego',
  'przeciwnik', 'anomalia',
];

/** Typy kart bytów z zestawień (ADR 0026): przeciwnicy oraz Anomalie, w tym Zniekształcenia. */
export const TYPY_PRZECIWNIKOW = ['przeciwnik', 'anomalia'];

/** Czy strona to karta przeciwnika albo Anomalii (ADR 0026). */
export function czyKartaPrzeciwnika(strona) {
  return TYPY_PRZECIWNIKOW.includes(strona?.typ);
}

/** Rodzaj rozdziału w strukturze opowieści Limbus Company. */
export const RODZAJE_ROZDZIALU = ['prolog', 'canto', 'intervallo', 'opowiadanie', 'inne'];

/** Rodzaj epizodu — jak prowadzona jest dana część historii. */
export const RODZAJE_EPIZODU = ['glowny', 'poboczny', 'wspomnienie', 'lustro', 'obserwacja', 'spotkanie'];

/** Status rozdziału lub epizodu względem opowiedzianej dotąd historii. */
export const STATUSY = ['rozegrane', 'w-toku', 'nierozpoczete'];

/** Rodzaj wątku fabularnego. */
export const RODZAJE_WATKU = [
  'glowny', 'poboczny', 'osobisty', 'motyw', 'tajemnica', 'polityczny', 'egzystencjalny', 'inne',
];

/** Stan wątku. */
export const STANY_WATKU = ['otwarty', 'w-toku', 'zawieszony', 'zamkniety'];

/** Rola postaci w opowiedzianym materiale. */
export const ROLE_POSTACI = [
  'grzesznik', 'protagonista', 'przewodnik', 'sojusznik', 'antagonista', 'drugoplanowa', 'narrator', 'istota', 'inne',
];

/** Dwa spolszczenia z ADR 0039, także dla dawnych odsyłaczy i kontroli archiwów. */
export function nazwaPrzypisania(nazwa) {
  if (nazwa === 'Season 1: Orientation [Hell’s Chicken]') return "Season 1: Orientation [Hell's Chicken]";
  if (nazwa === 'Season 2: Reminiscence [Special Attendance Check Event]') {
    return 'Season 2: Reminiscence [Specjalne Wydarzenie Listy Obecności]';
  }
  if (nazwa === 'Season 2: Reminiscence [S.E.A]') return 'Season 2: Reminiscence [M.O.R.Z.E.]';
  return nazwa;
}

/** Rodzaj frakcji / organizacji w Mieście. */
export const RODZAJE_FRAKCJI = [
  'skrzydlo', 'korporacja', 'stowarzyszenie', 'biuro', 'syndykat', 'wydzial', 'warsztat', 'ugrupowanie', 'rodzina', 'inne',
];

/** Skala geograficzna Miasta i jego pogranicza. */
export const RODZAJE_DZIELNICY = [
  'dzielnica', 'gniazdo', 'zaulki', 'obrzeza', 'ruiny', 'jezioro', 'obszar', 'inne',
];

/** Rodzaj kontekstu literackiego, kulturowego lub filozoficznego (ADR 0011). */
export const RODZAJE_KONTEKSTU = [
  'powiesc', 'opowiadanie', 'poemat', 'dramat', 'ksiega', 'mitologia', 'filozofia', 'religia', 'historia', 'gra', 'termin', 'inne',
];

/** Rodzaj pojęcia / zjawiska świata przedstawionego (ADR 0004, 0013). */
export const TYPY_EGO = ['ZAYIN', 'TETH', 'HE', 'WAW', 'ALEPH'];

export const RODZAJE_POJECIA = [
  'anomalia', 'ego', 'osobliwosc', 'zjawisko', 'lustro', 'przedmiot', 'bron', 'wydarzenie', 'prawo', 'obyczaj', 'inne',
];

/** Minimalna liczba elementów (kwestii + akapitów narracji) w jednej scenie (ADR 0009). */
export const MIN_ELEMENTOW_SCENY = 4;

/** Pola wspólne dla wszystkich typów stron (`tytul_kr` = zapis koreański / hanja, `tytul_en` = oficjalny angielski). */
const WSPOLNE = ['typ', 'slug', 'tytul', 'tytul_kr', 'tytul_en', 'tagi', 'zrodla', 'utworzono', 'interpretacje'];

export const POLA_DOZWOLONE = {
  rozdzial: [
    ...WSPOLNE, 'numer', 'oznaczenie', 'rodzaj_rozdzialu', 'tytul_oboczny', 'czas_akcji',
    'epizody', 'watki', 'dzielnice', 'frakcje', 'postacie', 'status', 'nastepny',
  ],
  epizod: [
    ...WSPOLNE, 'rozdzial', 'kolejnosc', 'rodzaj', 'status', 'sceny', 'etapy_bez_fabuly',
    'postacie', 'dzielnice', 'frakcje', 'miejsca', 'watki', 'konteksty', 'pojecia',
  ],
  scena: [
    ...WSPOLNE, 'epizod', 'numer_sceny', 'kolejnosc', 'streszczenie', 'zapis',
    'postacie', 'dzielnice', 'miejsca', 'frakcje', 'watki', 'konteksty', 'pojecia', 'sekcje_analizy',
  ],
  watek: [
    ...WSPOLNE, 'rodzaj_watku', 'stan', 'postacie', 'sceny', 'rozdzialy', 'epizody',
    'frakcje', 'konteksty', 'pojecia',
  ],
  postac: [
    ...WSPOLNE, 'rola', 'numer_grzesznika', 'przydzial', 'pseudonim', 'pierwsze_wystapienie', 'pierwowzor',
    'frakcja', 'dzielnica', 'frakcje', 'dzielnice', 'miejsca', 'watki', 'konteksty', 'pojecia',
  ],
  frakcja: [
    ...WSPOLNE, 'rodzaj', 'skrot', 'siedziba', 'dzielnica', 'dzielnice',
    'postacie', 'watki', 'konteksty', 'epizody', 'pojecia',
  ],
  dzielnica: [
    ...WSPOLNE, 'rodzaj', 'numer_dzielnicy', 'region', 'frakcja', 'rozdzial',
    'frakcje', 'postacie', 'miejsca', 'watki',
  ],
  miejsce: [
    ...WSPOLNE, 'rodzaj', 'dzielnica', 'frakcja', 'postacie', 'watki', 'konteksty', 'pojecia',
  ],
  kontekst: [
    ...WSPOLNE, 'rodzaj', 'dzielo', 'rok', 'autor', 'postacie', 'frakcje', 'miejsca', 'pojecia', 'watki',
  ],
  pojecie: [
    ...WSPOLNE, 'rodzaj', 'postacie', 'dzielnice', 'frakcje', 'miejsca', 'watki', 'konteksty',
  ],
  tozsamosc: [
    ...WSPOLNE, 'tagi_karty', 'grzesznik', 'kolejnosc', 'zapis', 'streszczenie', 'przypisanie', 'frakcje', 'watki', 'konteksty', 'pojecia',
  ],
  ego: [
    ...WSPOLNE, 'tagi_karty', 'typ_ego', 'grzesznik', 'kolejnosc', 'zapis', 'streszczenie', 'przypisanie', 'frakcje', 'watki', 'konteksty', 'pojecia',
  ],
  przeciwnik: [
    ...WSPOLNE, 'tagi_karty', 'streszczenie', 'frakcja', 'frakcje', 'postacie', 'dzielnice', 'miejsca', 'watki', 'konteksty', 'pojecia',
  ],
  anomalia: [
    ...WSPOLNE, 'streszczenie', 'frakcja', 'frakcje', 'postacie', 'dzielnice', 'miejsca', 'watki', 'konteksty', 'pojecia',
  ],
};

/** Pola-relacje: nazwa → typ celu i kształt wartości (ADR 0010). */
export const POLA_RELACJI = {
  rozdzial: { typ: 'rozdzial', wiele: false },
  nastepny: { typ: 'rozdzial', wiele: false },
  epizod: { typ: 'epizod', wiele: false },
  dzielnica: { typ: 'dzielnica', wiele: false },
  frakcja: { typ: 'frakcja', wiele: false },
  siedziba: { typ: 'miejsce', wiele: false },
  pierwsze_wystapienie: { typ: 'scena', wiele: false },
  grzesznik: { typ: 'postac', wiele: false },
  rozdzialy: { typ: 'rozdzial', wiele: true },
  epizody: { typ: 'epizod', wiele: true },
  sceny: { typ: 'scena', wiele: true },
  dzielnice: { typ: 'dzielnica', wiele: true },
  frakcje: { typ: 'frakcja', wiele: true },
  miejsca: { typ: 'miejsce', wiele: true },
  postacie: { typ: 'postac', wiele: true },
  watki: { typ: 'watek', wiele: true },
  konteksty: { typ: 'kontekst', wiele: true },
  pojecia: { typ: 'pojecie', wiele: true },
};

/** Sekcje wymagane w treści strony, zależnie od typu. */
export const SEKCJE_WYMAGANE = {
  rozdzial: ['Streszczenie'],
  epizod: ['Streszczenie'],
  scena: ['Treść sceny', 'Analiza'],
  watek: ['Opis'],
  postac: ['Portret', 'Podróż'],
  frakcja: ['Opis'],
  dzielnica: ['Opis'],
  miejsce: ['Opis'],
  kontekst: ['Opis'],
  pojecie: ['Opis'],
  tozsamosc: ['Opis', 'Słowa'],
  ego: ['Opis', 'Kwestie'],
  przeciwnik: ['Opis', 'Starcia'],
  anomalia: ['Opis'], // Drugą sekcję wyznacza źródło spotkania (ADR 0026).
};

/**
 * Szkielet strony Grzesznika (ADR 0023): tylko te sekcje `##`, tylko w tej kolejności.
 * Tożsamości i lista scen dokłada silnik. `Podróż` dzieli się na `### <oznaczenie rozdziału>`
 * („Prolog”, „Canto I”…), a dosłowne cytaty `{{dostawa}}` stoją tylko w aktach.
 */
export const SEKCJE_GRZESZNIKA = ['Portret', 'Akta Grzesznika', 'Podróż', 'Relacje', 'Pierwowzór'];
export const SEKCJE_GRZESZNIKA_WYMAGANE = ['Portret', 'Podróż'];

/** Czy strona to karta Grzesznika (postać z rolą `grzesznik`). */
export function czyGrzesznik(strona) {
  return strona?.typ === 'postac' && strona.rola === 'grzesznik';
}

/** Ciało strony pocięte na sekcje `##`: `[{ tytul, tresc }]` (poza blokami `:::`). */
export function podzielNaSekcje(body) {
  const wynik = [];
  let biezaca = null;
  let wZapisie = false;
  for (const linia of String(body ?? '').split('\n')) {
    const t = linia.trim();
    if (/^:::/.test(t)) wZapisie = !wZapisie;
    const m = !wZapisie && linia.match(/^##\s+(.+?)\s*$/);
    if (m) { biezaca = { tytul: m[1], tresc: '' }; wynik.push(biezaca); continue; }
    if (biezaca) biezaca.tresc += `${linia}\n`;
  }
  return wynik;
}

/**
 * Szkielet strony pozostałych postaci (ADR 0024): ten sam porządek co u Grzeszników —
 * `Portret` → `Podróż` według rozdziałów → `Relacje` → `W notatkach Dantego` → `Imię`.
 * Metrykę i listy scen dokłada silnik. Dosłowne `{{dostawa}}` wolno postawić tylko
 * w notatkach Dantego (ADR 0021); słowa ze scen cytujemy w tekście.
 */
export const SEKCJE_POSTACI = ['Portret', 'Podróż', 'Relacje', 'W notatkach Dantego', 'Imię'];
export const SEKCJE_POSTACI_WYMAGANE = ['Portret', 'Podróż'];

/**
 * Szkielet strony przeciwnika i Anomalii (ADR 0026): `Opis` → `Ciosy` → `Starcia` według
 * rozdziałów → `Nazwa`. Metrykę i listę etapów z zestawień dokłada silnik. Dosłownych
 * `{{dostawa}}` nie stawiamy wcale: słowa ze scen cytujemy w tekście.
 */
export const SEKCJE_PRZECIWNIKA = ['Opis', 'Ciosy', 'Starcia', 'Nazwa'];
export const SEKCJE_PRZECIWNIKA_WYMAGANE = ['Opis', 'Starcia'];

/** Wspólna brama stałego szkieletu karty postaci i przeciwnika (ADR 0023, 0024, 0026). */
function sprawdzSzkieletKarty(strona, ctx, {
  sekcjeSzkieletu, wymagane, dostawaWolna, nazwa, adr, sekcjaRozdzialow = 'Podróż',
}) {
  const gdzie = strona.slug;
  const problemy = [];
  const sekcje = podzielNaSekcje(strona.body);
  let ostatni = -1;
  for (const { tytul } of sekcje) {
    const i = sekcjeSzkieletu.indexOf(tytul);
    if (i < 0) {
      problemy.push(`${gdzie}: sekcja "## ${tytul}" spoza szkieletu ${nazwa} (${sekcjeSzkieletu.join(', ')}) — ${adr}`);
    } else if (i <= ostatni) {
      problemy.push(`${gdzie}: sekcja "## ${tytul}" nie na swoim miejscu — kolejność: ${sekcjeSzkieletu.join(', ')} (${adr})`);
    } else {
      ostatni = i;
    }
  }
  for (const s of wymagane) {
    if (!sekcje.some((x) => x.tytul === s)) problemy.push(`${gdzie}: brak obowiązkowej sekcji "## ${s}" ${nazwa} (${adr})`);
  }
  for (const { tytul, tresc } of sekcje) {
    if (!dostawaWolna.includes(tytul) && /^\{\{dostawa\b/m.test(tresc)) {
      const gdzieWolno = dostawaWolna.length > 0 ? `dosłowne cytaty stoją tylko w sekcji ${dostawaWolna.map((x) => `"## ${x}"`).join(', ')}` : 'dosłowne cytaty żyją na stronach scen';
      problemy.push(`${gdzie}: blok {{dostawa}} w sekcji "## ${tytul}" — na ${nazwa.replace(/^strony/, 'stronie')} ${gdzieWolno}, a słowa ze scen cytujemy w tekście (${adr})`);
    }
  }
  const podroz = sekcje.find((x) => x.tytul === sekcjaRozdzialow);
  if (podroz && ctx.bySlug) {
    const rozdzialy = [...ctx.bySlug.values()].filter((s) => s.typ === 'rozdzial').sort((a, b) => (a.numer ?? 0) - (b.numer ?? 0));
    const oznaczenia = rozdzialy.map((r) => r.oznaczenie ?? r.tytul);
    let poprzedni = -1;
    const podsekcje = [...podroz.tresc.matchAll(/^###\s+(.+?)\s*$/gm)].map((m) => m[1]);
    if (podsekcje.length === 0) problemy.push(`${gdzie}: "## ${sekcjaRozdzialow}" wymaga podsekcji "### <oznaczenie rozdziału>" (np. "### Prolog") — ${adr}`);
    for (const nazwaPod of podsekcje) {
      const i = oznaczenia.indexOf(nazwaPod);
      if (i < 0) problemy.push(`${gdzie}: podsekcja "### ${nazwaPod}" w "## ${sekcjaRozdzialow}" nie jest oznaczeniem żadnego rozdziału (${oznaczenia.join(', ')}) — ${adr}`);
      else if (i <= poprzedni) problemy.push(`${gdzie}: podsekcja "### ${nazwaPod}" w "## ${sekcjaRozdzialow}" poza kolejnością rozdziałów (${adr})`);
      else poprzedni = i;
    }
  }
  return problemy;
}

/** Brama szkieletu strony Grzesznika (ADR 0023). */
export function sprawdzSzkieletGrzesznika(strona, ctx = {}) {
  if (!czyGrzesznik(strona)) return [];
  return sprawdzSzkieletKarty(strona, ctx, {
    sekcjeSzkieletu: SEKCJE_GRZESZNIKA,
    wymagane: SEKCJE_GRZESZNIKA_WYMAGANE,
    dostawaWolna: ['Akta Grzesznika'],
    nazwa: 'strony Grzesznika',
    adr: 'ADR 0023',
  });
}

/** Brama szkieletu strony postaci spoza dwunastki (ADR 0024). */
export function sprawdzSzkieletPostaci(strona, ctx = {}) {
  if (strona?.typ !== 'postac' || czyGrzesznik(strona)) return [];
  return sprawdzSzkieletKarty(strona, ctx, {
    sekcjeSzkieletu: SEKCJE_POSTACI,
    wymagane: SEKCJE_POSTACI_WYMAGANE,
    dostawaWolna: ['W notatkach Dantego'],
    nazwa: 'strony postaci',
    adr: 'ADR 0024',
  });
}

/** Brama szkieletu strony przeciwnika i Anomalii (ADR 0026). */
export function sprawdzSzkieletPrzeciwnika(strona, ctx = {}) {
  if (!czyKartaPrzeciwnika(strona)) return [];
  // Dziennik Tożsamości nie jest starciem załogi. Rzeczywiste zestawienia
  // nadal wymagają własnych podsekcji rozdziałów w sprawdzKartyPrzeciwnikow.
  const lustro = 'W Światach Lustrzanych';
  const opis = strona.typ === 'anomalia' && podzielNaSekcje(strona.body).find((s) => s.tytul === lustro);
  const szkielet = opis ? ['Opis', 'Ciosy', 'Starcia', lustro, 'Nazwa'] : SEKCJE_PRZECIWNIKA;
  const problemy = sprawdzSzkieletKarty(strona, ctx, {
    sekcjeSzkieletu: szkielet,
    wymagane: opis ? ['Opis', lustro] : SEKCJE_PRZECIWNIKA_WYMAGANE,
    // Karty Anomalii mogą zestawiać krótkie cytaty z archiwizowanych dzienników obserwacji w Opisie.
    // Karty przeciwników nadal cytują sceny wyłącznie w tekście.
    dostawaWolna: strona.typ === 'anomalia' ? ['Opis'] : [],
    nazwa: strona.typ === 'anomalia' ? 'strony Anomalii' : 'strony przeciwnika',
    adr: 'ADR 0026',
    sekcjaRozdzialow: 'Starcia',
  });
  if (opis && !parseWikilinks(opis.tresc).some(({ slug }) => !ctx.bySlug || ctx.bySlug.get(slug)?.typ === 'tozsamosc')) {
    problemy.push(`${strona.slug}: sekcja „${lustro}” wymaga odsyłacza do Tożsamości (ADR 0026)`);
  }
  return problemy;
}

/** Pola wpisu historii interpretacji (ADR 0007). */
export const POLA_INTERPRETACJI = [
  'data', 'zmiana', 'autor', 'dotyczy', 'fragment', 'poprzednio', 'pewnosc', 'pewnosc_poprzedniego',
];

/** Wyciąga tytuły sekcji h2 z ciała markdown (poza blokami surowymi). */
export function wytnijSekcje(body) {
  const tytuly = [];
  let wZapisie = false;
  for (const linia of String(body ?? '').split('\n')) {
    const t = linia.trim();
    if (/^:::/.test(t)) { wZapisie = !wZapisie; continue; }
    if (wZapisie) continue;
    const m = linia.match(/^##\s+(.+?)\s*$/);
    if (m) tytuly.push(m[1]);
  }
  return tytuly;
}

/** Bloki pochodzenia w ciele strony: `[{ pochodzenie, rodzaj, atrybuty, tresc }]`, pomijając bloki surowe. */
export function wytnijBloki(body) {
  const bloki = [];
  const linie = String(body ?? '').split(/\r\n?|\n/);
  let i = 0;
  let wZapisie = false;
  while (i < linie.length) {
    const t = linie[i].trim();
    if (!wZapisie && /^:::/.test(t)) { wZapisie = true; i += 1; continue; }
    if (wZapisie) {
      if (/^:::\s*$/.test(t)) wZapisie = false;
      i += 1;
      continue;
    }
    const m = nazwaBlokuOtwarcia(t);
    if (!m) { i += 1; continue; }
    const atrybuty = parsujAtrybutyBloku(m[2]);
    const pochodzenie = m[1];
    const rodzaj = atrybuty.get('rodzaj')
      ?? (pochodzenie === 'model' && atrybuty.has('pewnosc') ? 'interpretacja' : null);
    i += 1;
    const buf = [];
    while (i < linie.length && linie[i].trim() !== '}}') {
      buf.push(linie[i]);
      i += 1;
    }
    i += 1;
    bloki.push({ pochodzenie, rodzaj, atrybuty, tresc: buf.join('\n') });
  }
  return bloki;
}

/** Czy dany blok lub strona wskazuje udokumentowane źródło http(s) dla kwerendy. */
export function maBlokZrodla(tekst) {
  const s = String(tekst ?? '');
  for (const m of s.matchAll(ZRODLO_RE)) {
    const at = parsujAtrybutyBloku(m[1]);
    if (/^https?:\/\//.test(String(at.get('adres') ?? ''))) return true;
  }
  const sekcja = s.match(/^##\s+Źródła[ \t]*$([\s\S]*?)(?=^##\s|$(?![\s\S]))/m);
  return Boolean(sekcja && /https?:\/\//.test(sekcja[1]));
}

/** Wycina treść bloków `:::zapis … :::` (wszystkie bloki, w kolejności). */
export function wytnijBlokiZapisu(body) {
  const wynik = [];
  const linie = String(body ?? '').split('\n');
  let bufor = null;
  for (const linia of linie) {
    const t = linia.trim();
    if (bufor === null && /^:::/.test(t)) { bufor = []; continue; }
    if (bufor !== null) {
      if (/^:::\s*$/.test(t)) { wynik.push(bufor.join('\n')); bufor = null; continue; }
      bufor.push(linia);
    }
  }
  return wynik;
}

/** Normalizacja białych znaków do porównania wierności cytatu. */
export const normalizujTekst = (t) => String(t ?? '').replace(/\s+/g, ' ').trim();

/**
 * Kwestia dialogowa zapisu Limbus Company:
 * - `**Imię:** kwestia` lub `**Imię** (*Tytuł*): kwestia`
 * - mowa zegara Dantego `\<…>` lub `<…>` (z wyłączeniem komentarzy HTML `<!-- … -->`)
 * - nieoznaczona wypowiedź kończąca się znakiem `?`, `!` lub `…`.
 */
const KWESTIA_RE = /^\*\*[^*]+\*\*(?:\s*\([^)]*\))?\s*:|^\*\*[^*]+:\*\*|^\\?<(?!\!--)[^>]+>|^(?![#*\\<-])[^\s].*[?!…]["”']?$/;

/** Wiersze techniczne lub separatory wewnątrz `:::zapis`, których nie liczymy jako akapitów narracji. */
const POMIN_W_LICZNIKU_RE = /^(?:<!--[\s\S]*?-->|#{1,6}\s+|-{3,}$|\*{3,}$|_{3,}$|\*—\s.*\s—\*$)/;

/**
 * Elementy sceny: kwestie i akapity narracji.
 * Brama minimalnego rozmiaru sceny chroni przed jednozdaniowymi mikroscenami.
 */
export function policzElementySceny(body) {
  let kwestie = 0;
  let narracja = 0;
  for (const blok of wytnijBlokiZapisu(body)) {
    let wAkapicie = false;
    for (const linia of blok.split('\n')) {
      const t = linia.trim();
      if (t === '' || POMIN_W_LICZNIKU_RE.test(t)) { wAkapicie = false; continue; }
      if (KWESTIA_RE.test(t)) { kwestie += 1; wAkapicie = false; continue; }
      if (!wAkapicie) { narracja += 1; wAkapicie = true; }
    }
  }
  return { kwestie, narracja, razem: kwestie + narracja };
}

/** Waliduje jedną stronę; zwraca listę problemów (pusta = OK). */
export function walidujStrone(strona, ctx) {
  const p = [];
  const gdzie = strona?.slug ?? strona?.plik ?? '(bez sluga)';
  if (!strona || typeof strona !== 'object') return [`strona: brak obiektu (${gdzie})`];

  if (!TYPY_STRON.includes(strona.typ)) p.push(`${gdzie}: nieznany typ "${strona.typ}"`);
  if (!SLUG_RE.test(strona.slug ?? '')) p.push(`${gdzie}: slug "${strona.slug}" nie przechodzi wzorca ${SLUG_RE}`);
  if (typeof strona.tytul !== 'string' || strona.tytul.trim() === '') p.push(`${gdzie}: brak tytułu`);

  const dozwolone = POLA_DOZWOLONE[strona.typ];
  if (dozwolone) {
    for (const pole of Object.keys(strona)) {
      if (['plik', 'body', 'problem', 'surowy'].includes(pole)) continue;
      if (!dozwolone.includes(pole)) {
        p.push(`${gdzie}: pole "${pole}" nie należy do schematu typu "${strona.typ}" (dozwolone: ${dozwolone.join(', ')})`);
      }
    }
  }

  if (strona.utworzono !== undefined && !czyPoprawnaData(String(strona.utworzono))) {
    p.push(`${gdzie}: utworzono "${strona.utworzono}" nie jest poprawną datą RRRR-MM-DD`);
  }
  if (strona.tagi_karty !== undefined && (!Array.isArray(strona.tagi_karty)
      || strona.tagi_karty.some((t) => typeof t !== 'string' || !t.trim())
      || new Set(strona.tagi_karty).size !== strona.tagi_karty.length)) {
    p.push(`${gdzie}: tagi_karty wymagają listy różnych niepustych nazw`);
  }
  if (!Array.isArray(strona.tagi)) {
    if (strona.tagi !== undefined) p.push(`${gdzie}: tagi muszą być tablicą`);
  } else if (strona.tagi.some((t) => typeof t !== 'string' || !SLUG_RE.test(t))) {
    p.push(`${gdzie}: tagi muszą być slugami ASCII (małe litery, cyfry, myślniki)`);
  }

  for (const z of strona.zrodla ?? []) {
    if (typeof z !== 'string' || !/^https?:\/\//.test(z)) {
      p.push(`${gdzie}: źródło "${z}" nie jest adresem http(s)`);
    }
  }

  for (const [pole, { typ, wiele }] of Object.entries(POLA_RELACJI)) {
    const wartosc = strona[pole];
    if (wartosc === undefined || wartosc === null) continue;
    if (wiele && !Array.isArray(wartosc)) { p.push(`${gdzie}: "${pole}" musi być tablicą slugów`); continue; }
    if (!wiele && typeof wartosc !== 'string') { p.push(`${gdzie}: "${pole}" musi być pojedynczym slugiem`); continue; }
    for (const cel of wiele ? wartosc : [wartosc]) {
      const stronaCelu = ctx.bySlug.get(cel);
      if (!stronaCelu) p.push(`${gdzie}: "${pole}" → "${cel}" nie istnieje w kronice`);
      else if (stronaCelu.typ !== typ) p.push(`${gdzie}: "${pole}" → "${cel}" ma typ "${stronaCelu.typ}", oczekiwano "${typ}"`);
    }
    if (wiele && new Set(wartosc).size !== wartosc.length) {
      p.push(`${gdzie}: "${pole}" zawiera powtórzony slug`);
    }
  }

  for (const blok of wytnijBloki(strona.body ?? '')) {
    if (!POCHODZENIA.includes(blok.pochodzenie)) continue;
    if (blok.rodzaj && !RODZAJE_TRESCI.includes(blok.rodzaj)) continue;
    const pewnosc = blok.atrybuty.get('pewnosc');
    if (blok.rodzaj === 'interpretacja' && pewnosc === undefined) {
      p.push(`${gdzie}: interpretacja bez pewnosc= (ADR 0006)`);
    }
    if (pewnosc !== undefined && !czyPewnosc(pewnosc)) {
      p.push(`${gdzie}: pewność "${pewnosc}" poza zakresem 0–100`);
    }
    if (pewnosc !== undefined && blok.pochodzenie !== 'model') {
      p.push(`${gdzie}: atrybut pewnosc przysługuje tylko wiedzy modelu — {{${blok.pochodzenie}}} jest pewne z definicji`);
    }
    if (blok.pochodzenie === 'kwerenda' && !maBlokZrodla(blok.tresc)) {
      p.push(`${gdzie}: blok {{kwerenda}} bez dyrektywy {{zrodlo tytul="…" adres="https://…" data="RRRR-MM-DD"}}`);
    }
  }

  const sekcje = wytnijSekcje(strona.body ?? '');
  const wymagane = strona.typ === 'postac' || czyKartaPrzeciwnika(strona) ? [] : (SEKCJE_WYMAGANE[strona.typ] ?? []);
  p.push(...sprawdzSzkieletGrzesznika(strona, ctx));
  p.push(...sprawdzSzkieletPostaci(strona, ctx));
  p.push(...sprawdzSzkieletPrzeciwnika(strona, ctx));
  for (const s of wymagane) {
    if (!sekcje.includes(s)) p.push(`${gdzie}: brak obowiązkowej sekcji "## ${s}"`);
  }

  p.push(...walidujInterpretacje(strona, sekcje));

  switch (strona.typ) {
    case 'rozdzial': {
      if (!Number.isInteger(strona.numer) || strona.numer < 1) {
        p.push(`${gdzie}: rozdział wymaga całkowitego "numer" ≥ 1`);
      }
      if (strona.rodzaj_rozdzialu !== undefined && !RODZAJE_ROZDZIALU.includes(strona.rodzaj_rozdzialu)) {
        p.push(`${gdzie}: rodzaj_rozdzialu "${strona.rodzaj_rozdzialu}" poza ${RODZAJE_ROZDZIALU.join('/')}`);
      }
      if (strona.status !== undefined && !STATUSY.includes(strona.status)) {
        p.push(`${gdzie}: status "${strona.status}" poza ${STATUSY.join('/')}`);
      }
      break;
    }
    case 'epizod': {
      if (typeof strona.rozdzial !== 'string' || strona.rozdzial === '') {
        p.push(`${gdzie}: epizod wymaga pola "rozdzial"`);
      }
      if (strona.rodzaj !== undefined && !RODZAJE_EPIZODU.includes(strona.rodzaj)) {
        p.push(`${gdzie}: rodzaj "${strona.rodzaj}" poza ${RODZAJE_EPIZODU.join('/')}`);
      }
      if (strona.status !== undefined && !STATUSY.includes(strona.status)) {
        p.push(`${gdzie}: status "${strona.status}" poza ${STATUSY.join('/')}`);
      }
      if (!Number.isInteger(strona.kolejnosc) || strona.kolejnosc < 1) {
        p.push(`${gdzie}: epizod wymaga całkowitego "kolejnosc" ≥ 1 (kolejność w rozdziale)`);
      }
      break;
    }
    case 'scena': {
      if (typeof strona.epizod !== 'string' || strona.epizod === '') {
        p.push(`${gdzie}: scena wymaga pola "epizod"`);
      }
      if (typeof strona.numer_sceny !== 'string' || strona.numer_sceny.trim() === '') {
        p.push(`${gdzie}: "numer_sceny" musi być niepustym tekstem`);
      }
      if (typeof strona.streszczenie !== 'string' || strona.streszczenie.trim() === '') {
        p.push(`${gdzie}: scena wymaga krótkiego "streszczenie"`);
      }
      if (!Number.isInteger(strona.kolejnosc) || strona.kolejnosc < 1) {
        p.push(`${gdzie}: scena wymaga całkowitego "kolejnosc" ≥ 1 (globalny porządek rozegrania — ADR 0008)`);
      }
      if (typeof strona.zapis !== 'string' || strona.zapis.trim() === '') {
        p.push(`${gdzie}: scena wymaga pola "zapis" ze ścieżką do pliku w rozgrywka/zapisy/ (ADR 0009)`);
      }
      if (strona.sekcje_analizy !== undefined && !Array.isArray(strona.sekcje_analizy)) {
        p.push(`${gdzie}: "sekcje_analizy" musi być tablicą par "podsekcja analizy → podsekcja treści"`);
      }
      const elem = policzElementySceny(strona.body ?? '');
      if (elem.razem > 0 && elem.razem < MIN_ELEMENTOW_SCENY) {
        p.push(`${gdzie}: scena ma tylko ${elem.razem} element(y) zapisu (minimum ${MIN_ELEMENTOW_SCENY} — połącz drobne urywki w jedno wydarzenie, ADR 0009)`);
      }
      break;
    }
    case 'watek': {
      if (strona.rodzaj_watku !== undefined && !RODZAJE_WATKU.includes(strona.rodzaj_watku)) {
        p.push(`${gdzie}: rodzaj_watku "${strona.rodzaj_watku}" poza ${RODZAJE_WATKU.join('/')}`);
      }
      if (strona.stan !== undefined && !STANY_WATKU.includes(strona.stan)) {
        p.push(`${gdzie}: stan "${strona.stan}" poza ${STANY_WATKU.join('/')}`);
      }
      break;
    }
    case 'postac': {
      if (strona.rola !== undefined && !ROLE_POSTACI.includes(strona.rola)) {
        p.push(`${gdzie}: rola "${strona.rola}" poza ${ROLE_POSTACI.join('/')}`);
      }
      if (strona.numer_grzesznika !== undefined
        && (!Number.isInteger(strona.numer_grzesznika) || strona.numer_grzesznika < 1 || strona.numer_grzesznika > 13)) {
        p.push(`${gdzie}: numer_grzesznika "${strona.numer_grzesznika}" musi być liczbą całkowitą 1–13`);
      }
      break;
    }
    case 'frakcja': {
      if (strona.rodzaj !== undefined && !RODZAJE_FRAKCJI.includes(strona.rodzaj)) {
        p.push(`${gdzie}: rodzaj "${strona.rodzaj}" poza ${RODZAJE_FRAKCJI.join('/')}`);
      }
      break;
    }
    case 'dzielnica': {
      if (strona.rodzaj !== undefined && !RODZAJE_DZIELNICY.includes(strona.rodzaj)) {
        p.push(`${gdzie}: rodzaj "${strona.rodzaj}" poza ${RODZAJE_DZIELNICY.join('/')}`);
      }
      if (strona.numer_dzielnicy !== undefined
        && (!Number.isInteger(strona.numer_dzielnicy) || strona.numer_dzielnicy < 1 || strona.numer_dzielnicy > 26)) {
        p.push(`${gdzie}: numer_dzielnicy "${strona.numer_dzielnicy}" musi być liczbą całkowitą 1–26`);
      }
      break;
    }
    case 'miejsce': {
      if (strona.rodzaj !== undefined && (typeof strona.rodzaj !== 'string' || strona.rodzaj.trim() === '')) {
        p.push(`${gdzie}: rodzaj miejsca musi być niepustym tekstem`);
      }
      break;
    }
    case 'kontekst': {
      if (strona.rodzaj !== undefined && !RODZAJE_KONTEKSTU.includes(strona.rodzaj)) {
        p.push(`${gdzie}: rodzaj "${strona.rodzaj}" poza ${RODZAJE_KONTEKSTU.join('/')}`);
      }
      break;
    }
    case 'pojecie': {
      if (strona.rodzaj !== undefined && !RODZAJE_POJECIA.includes(strona.rodzaj)) {
        p.push(`${gdzie}: rodzaj "${strona.rodzaj}" poza ${RODZAJE_POJECIA.join('/')}`);
      }
      break;
    }
    case 'tozsamosc': {
      if (typeof strona.grzesznik !== 'string' || strona.grzesznik === '') {
        p.push(`${gdzie}: Tożsamość wymaga pola "grzesznik" (ADR 0023)`);
      } else if (ctx.bySlug?.get(strona.grzesznik) && !czyGrzesznik(ctx.bySlug.get(strona.grzesznik))) {
        p.push(`${gdzie}: "grzesznik" → "${strona.grzesznik}" nie jest postacią z rolą grzesznik (ADR 0023)`);
      }
      if (!Number.isInteger(strona.kolejnosc) || strona.kolejnosc < 1) {
        p.push(`${gdzie}: Tożsamość wymaga całkowitego "kolejnosc" ≥ 1 (kolejność na stronie Grzesznika, 1 = pierwsza) — ADR 0023`);
      }
      if (typeof strona.zapis !== 'string' || !TOZSAMOSC_RE.test(strona.zapis)) {
        p.push(`${gdzie}: Tożsamość wymaga pola "zapis" ze ścieżką do archiwum …-tozsamosc.md (ADR 0022, 0023)`);
      }
      if (typeof strona.przypisanie !== 'string' || strona.przypisanie.trim() === '') {
        p.push(`${gdzie}: Tożsamość wymaga pola "przypisanie" z momentem wejścia do gry (np. „Standard", „Season 1: Orientation") — ADR 0039`);
      }
      break;
    }
    case 'ego': {
      if (!TYPY_EGO.includes(strona.typ_ego)) {
        p.push(`${gdzie}: E.G.O wymaga pola typ_ego: ${TYPY_EGO.join('/')}`);
      }
      if (typeof strona.grzesznik !== 'string' || strona.grzesznik === '') {
        p.push(`${gdzie}: E.G.O wymaga pola "grzesznik" — czyje E.G.O (ADR 0041)`);
      } else if (ctx.bySlug?.get(strona.grzesznik) && !czyGrzesznik(ctx.bySlug.get(strona.grzesznik))) {
        p.push(`${gdzie}: "grzesznik" → "${strona.grzesznik}" nie jest postacią z rolą grzesznik (ADR 0041)`);
      }
      if (!Number.isInteger(strona.kolejnosc) || strona.kolejnosc < 1) {
        p.push(`${gdzie}: E.G.O wymaga całkowitego "kolejnosc" ≥ 1 (kolejność na stronie Grzesznika) — ADR 0041`);
      }
      if (typeof strona.zapis !== 'string' || !EGO_RE.test(strona.zapis)) {
        p.push(`${gdzie}: E.G.O wymaga pola "zapis" ze ścieżką do archiwum …-ego.md (ADR 0041)`);
      }
      if (typeof strona.przypisanie !== 'string' || strona.przypisanie.trim() === '') {
        p.push(`${gdzie}: E.G.O wymaga pola "przypisanie" z momentem wejścia do gry (np. „Standard") — ADR 0039, 0041`);
      }
      break;
    }
    default:
      break;
  }

  return p;
}

/** Walidacja pola `interpretacje` (ADR 0007). */
export function walidujInterpretacje(strona, sekcje = null) {
  const wpisane = strona?.interpretacje;
  if (wpisane === undefined) return [];
  const gdzie = strona?.slug ?? strona?.plik ?? '(bez sluga)';
  if (!Array.isArray(wpisane)) return [`${gdzie}: "interpretacje" musi być listą obiektów (ADR 0007)`];

  const zbiorSekcji = new Set(sekcje ?? wytnijSekcje(strona.body ?? ''));
  const problemy = [];

  wpisane.forEach((wpis, idx) => {
    const nr = idx + 1;
    if (!wpis || typeof wpis !== 'object' || Array.isArray(wpis)) {
      problemy.push(`${gdzie}: wpis ${nr} w "interpretacje" musi być obiektem`);
      return;
    }
    for (const pole of Object.keys(wpis)) {
      if (!POLA_INTERPRETACJI.includes(pole)) {
        problemy.push(`${gdzie}: wpis ${nr} historii ma pole "${pole}" spoza schematu (${POLA_INTERPRETACJI.join(', ')})`);
      }
    }
    if (!czyPoprawnaDataCzas(String(wpis.data ?? ''))) {
      problemy.push(`${gdzie}: wpis ${nr} historii wymaga daty i godziny "data: RRRR-MM-DD GG:MM" (ADR 0007)`);
    }
    if (typeof wpis.zmiana !== 'string' || wpis.zmiana.trim() === '') {
      problemy.push(`${gdzie}: wpis ${nr} historii wymaga niepustego pola "zmiana"`);
    }
    if (wpis.poprzednio !== undefined) {
      if (typeof wpis.poprzednio !== 'string' || wpis.poprzednio.trim() === '') {
        problemy.push(`${gdzie}: wpis ${nr} historii ma puste "poprzednio" — usuń pole, jeśli nie było poprzedniej wersji`);
      }
      if (typeof wpis.fragment !== 'string' || wpis.fragment.trim() === '') {
        problemy.push(`${gdzie}: wpis ${nr} historii z "poprzednio" wymaga pola "fragment" (tytuł sekcji ##, w której się pokaże)`);
      } else if (!zbiorSekcji.has(wpis.fragment)) {
        problemy.push(`${gdzie}: wpis ${nr} historii wskazuje nieistniejącą sekcję "## ${wpis.fragment}"`);
      }
    }
    for (const pole of ['pewnosc', 'pewnosc_poprzedniego']) {
      if (wpis[pole] !== undefined && !czyPewnosc(wpis[pole])) {
        problemy.push(`${gdzie}: wpis ${nr} historii ma "${pole}" poza zakresem 0–100`);
      }
    }
  });

  return problemy;
}

/**
 * Archiwum wskazówek (ADR 0016): objaśnienia towarzyszące walce, przekazywane w dostawie osobno od fabuły.
 * Rozpoznawane po nazwie pliku `…-wskazowki.md`. Archiwum wskazówek nie jest podstawą żadnej sceny
 * i nie podlega kontroli pokrycia — służy tylko jako źródło nazw i obrazów świata dla kart.
 */
export const WSKAZOWKI_RE = /-wskazowki\.md$/;

export function czyArchiwumWskazowek(sciezka) {
  return WSKAZOWKI_RE.test(String(sciezka ?? ''));
}

/**
 * Archiwum akt (ADR 0017): Akta Grzeszników i podobne teksty towarzyszące, przekazane w dostawie.
 * Rozpoznawane po nazwie `…-akta.md`. Nie jest podstawą sceny; każdy jego wiersz musi trafić
 * dosłownie do bloku `:::zapis` na którejś karcie encji (pokrycie liczy `npm run zapis`).
 */
export const AKTA_RE = /-akta\.md$/;

export function czyArchiwumAkt(sciezka) {
  return AKTA_RE.test(String(sciezka ?? ''));
}

/**
 * Archiwum piosenki (ADR 0018): tekst utworu towarzyszącego opowieści (np. `BgmLyrics_*`).
 * Rozpoznawane po nazwie `…-piosenka.md`. Nie jest podstawą sceny; jak akta (ADR 0017) musi być
 * w całości zacytowane dosłownie na którejś karcie encji. Wiersz metadanych źródła
 * (`*(plik `…`, N wierszy)*`) nie należy do tekstu utworu i jest pomijany w pokryciu.
 */
export const PIOSENKA_RE = /-piosenka\.md$/;
export const METADANE_PIOSENKI_RE = /^\*\(plik `[^`]+`[^)]*\)\*$/;

export function czyArchiwumPiosenki(sciezka) {
  return PIOSENKA_RE.test(String(sciezka ?? ''));
}

/**
 * Archiwum przeciwników (ADR 0019): zestawienie przeciwników ze starć misji, przekazywane jako dodatek
 * do każdej misji (`LC_dodatek_*.txt`). Rozpoznawane po nazwie `…-przeciwnicy.md`. To w większości
 * parametry walki, które kronika pomija (ADR 0013 p. 3), więc archiwum nie jest podstawą sceny
 * i nie podlega pokryciu wierszami. Bierzemy z niego tylko nazwy: kto stanął przeciw Grzesznikom,
 * w którym etapie, ilu ich było i jak nazywają się ich ciosy.
 */
export const PRZECIWNICY_RE = /-przeciwnicy\.md$/;
const ETAP_PRZECIWNIKOW_RE = /^#{2,3}\s+Etap\s+(\S+)\s+·\s+(.+?)\s*$/;
const PRZECIWNIK_RE = /^####\s+(.+?)\s*$/;
// Krotność ciosu w nawiasie („Obuch (×3)”, LC_1_5) to liczba, nie część nazwy.
const UMIEJETNOSC_RE = /^#####\s+Umiejętność:\s+(.+?)(?:\s+\(×\d+\))?\s*$/;

export function czyArchiwumPrzeciwnikow(sciezka) {
  return PRZECIWNICY_RE.test(String(sciezka ?? ''));
}

/**
 * Rozbiór archiwum przeciwników na etapy: `[{ numer, tytul, przeciwnicy: [{ nazwa, umiejetnosci }] }]`.
 * Liczby (parametry, fale, moce) są pomijane z założenia — kronika ich nie używa.
 */
export function rozbierzPrzeciwnikow(tekst) {
  const etapy = [];
  let etap = null;
  let przeciwnik = null;
  const nazwaBazowa = (nazwa) => nazwa.trim().replace(/\s*\(wariant\s+\d+\)$/, '');
  // W kolejnych spotkaniach opis może już nie wracać. Fale uzupełniają
  // brakujące nazwy, nie zastępują opisów odmian ani ich ciosów.
  let fale = new Set();
  function zakonczEtap() {
    for (const p of etap.przeciwnicy) fale.delete(p.nazwa);
    for (const nazwa of fale) etap.przeciwnicy.push({ nazwa, umiejetnosci: [] });
    etapy.push(etap);
    fale = new Set();
  }
  for (const wiersz of String(tekst ?? '').split(/\r?\n/)) {
    const e = wiersz.match(ETAP_PRZECIWNIKOW_RE);
    if (e) {
      if (etap) zakonczEtap();
      etap = { numer: e[1], tytul: e[2], przeciwnicy: [] };
      przeciwnik = null;
      continue;
    }
    const fala = wiersz.match(/^- \*\*Fala \d+:\*\*\s+(.+)$/);
    if (fala) {
      for (const wpis of fala[1].split(';')) {
        const nazwa = wpis.match(/^(.+?)\s+×\d+/);
        if (!nazwa) continue;
        etap ??= { numer: null, tytul: null, przeciwnicy: [] };
        fale.add(nazwaBazowa(nazwa[1]));
      }
      przeciwnik = null;
      continue;
    }
    const u = wiersz.match(UMIEJETNOSC_RE);
    if (u) { if (przeciwnik && !przeciwnik.umiejetnosci.includes(u[1])) przeciwnik.umiejetnosci.push(u[1]); continue; }
    const p = wiersz.match(PRZECIWNIK_RE);
    if (p) {
      etap ??= { numer: null, tytul: null, przeciwnicy: [] };
      przeciwnik = { nazwa: nazwaBazowa(p[1]), umiejetnosci: [] };
      etap.przeciwnicy.push(przeciwnik);
    }
  }
  if (etap) zakonczEtap();
  return etapy;
}

/** Etap zapisany w nazwie archiwum (`…-etap-1-11-przeciwnicy.md` → `1-11`) albo `null`. */
export function etapZNazwyArchiwum(sciezka) {
  return String(sciezka ?? '').match(/-etap-(\d+(?:-\d+)?)-/)?.[1] ?? null;
}

/** Wszystkie nazwy z archiwum przeciwników (przeciwnicy i ich umiejętności), bez powtórzeń. */
export function nazwyPrzeciwnikow(tekst) {
  const nazwy = new Set();
  for (const etap of rozbierzPrzeciwnikow(tekst)) {
    for (const p of etap.przeciwnicy) {
      nazwy.add(p.nazwa);
      for (const u of p.umiejetnosci) nazwy.add(u);
    }
  }
  return [...nazwy];
}

/**
 * Nazwy z archiwum przeciwników, które nie padają dosłownie (w mianowniku, z zachowaniem wielkości liter)
 * w treści żadnej karty (ADR 0019). Pusta lista = każde imię świata z zestawienia trafiło do kroniki.
 */
export function brakujaceNazwyPrzeciwnikow(tekst, tresciKart = []) {
  const tresci = [...tresciKart].map(normalizujTekst);
  return nazwyPrzeciwnikow(tekst).filter((n) => !tresci.some((t) => t.includes(normalizujTekst(n))));
}

/**
 * Starcia z zestawień przeciwników (ADR 0026): dla każdej nazwy przeciwnika lista etapów, w których
 * walczył, w kolejności opowieści, z epizodem, rozdziałem i nazwami ciosów (bez liczb — ADR 0019).
 * `zapisy` to mapa `ścieżka → tekst`, `strony` — wszystkie strony kroniki (sceny, epizody, rozdziały).
 * Etap łączy się z epizodem przez rozegraną scenę o tym numerze (`1-11`, `1-11a`…).
 * Wynik: `Map<nazwa, [{ etap, epizod, rozdzial, ciosy }]>`.
 */
export function starciaZZestawien(zapisy, strony = []) {
  const sceny = strony.filter((s) => s?.typ === 'scena').sort((a, b) => (a.kolejnosc ?? 0) - (b.kolejnosc ?? 0));
  const epizody = new Map(strony.filter((s) => s?.typ === 'epizod').map((e) => [e.slug, e]));
  const poczatekEpizodu = new Map();
  for (const scena of sceny) {
    if (!poczatekEpizodu.has(scena.epizod)) poczatekEpizodu.set(scena.epizod, scena.kolejnosc);
  }
  const scenaEtapu = (etap, sciezka = '') => {
    const wzor = new RegExp(`^${String(etap).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[a-z]?$`);
    const trafione = sceny.filter((s) => wzor.test(String(s.numer_sceny ?? '')));
    if (trafione.length === 0) return null;
    // Numery etapów powtarzają się między rozdziałami (Intervallo I i II mają etapy 1, 2, …),
    // a nazwa archiwum zestawienia niesie slug rozdziału — scena z tego rozdziału wygrywa.
    // Gdy ścieżka nazywa rozdział, a żadna jego scena numeru nie ma, zwracamy null,
    // żeby zadziałał fallback `etapy_bez_fabuly` (jak u ochroniarzy z Etapu 2 Intervallo I).
    const rozdzialySciezki = new Set(
      [...new Set([...epizody.values()].map((e) => e?.rozdzial).filter(Boolean))]
        .filter((r) => new RegExp(`(^|[-/])${String(r).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=[-./]|$)`).test(String(sciezka))));
    if (rozdzialySciezki.size === 0) return trafione[0];
    return trafione.find((s) => rozdzialySciezki.has(epizody.get(s.epizod)?.rozdzial)) ?? null;
  };
  // Etap bez fabuły w epizodzie trwającym (ADR 0044): deklaracja działa też, gdy epizod ma już
  // scenę o numerze wyższym niż etap — opowieść świadomie pominęła dialog między nimi.
  const kluczEtapu = (n) => { const m = String(n ?? '').match(/^(\d+)(?:-(\d+))?/); return m ? [Number(m[1]), Number(m[2] ?? 0)] : null; };
  const poEtapie = (a, b) => { const ka = kluczEtapu(a); const kb = kluczEtapu(b); return !!ka && !!kb && (ka[0] > kb[0] || (ka[0] === kb[0] && ka[1] > kb[1])); };
  const epizodPoEtapie = (s, etap) => sceny.some((sc) => sc.epizod === s.slug && poEtapie(sc.numer_sceny, etap));
  const wynik = new Map();
  for (const [sciezka, tekst] of zapisy ?? []) {
    if (!czyArchiwumPrzeciwnikow(sciezka)) continue;
    for (const e of rozbierzPrzeciwnikow(tekst)) {
      const etap = e.numer ?? etapZNazwyArchiwum(sciezka);
      if (!etap) continue;
      const scena = scenaEtapu(etap, sciezka);
      // Etap bez fabuły (uzupełnienie ADR 0019, LC_2_10-11): rozdział i epizód bierze się
      // z rozegranego epizodu, który jawnie deklaruje ten etap (`etapy_bez_fabuly`).
      const epizodBezFabuly = scena ? null : strony.find((s) => s?.typ === 'epizod' && (s.status === 'rozegrane' || epizodPoEtapie(s, etap))
        && Array.isArray(s.etapy_bez_fabuly) && s.etapy_bez_fabuly.map(String).includes(String(etap))
        && String(sciezka).includes(String(s.rozdzial ?? '\u0000'))) ?? null;
      for (const p of e.przeciwnicy) {
        if (!wynik.has(p.nazwa)) wynik.set(p.nazwa, []);
        const lista = wynik.get(p.nazwa);
        let st = lista.find((x) => x.etap === etap);
        if (!st) {
          st = {
            etap,
            epizod: scena?.epizod ?? epizodBezFabuly?.slug ?? null,
            rozdzial: epizody.get(scena?.epizod)?.rozdzial ?? epizodBezFabuly?.rozdzial ?? null,
            kolejnosc: poczatekEpizodu.get(scena?.epizod ?? epizodBezFabuly?.slug) ?? Number.MAX_SAFE_INTEGER,
            ciosy: [],
          };
          lista.push(st);
        }
        for (const u of p.umiejetnosci) if (!st.ciosy.includes(u)) st.ciosy.push(u);
      }
    }
  }
  for (const lista of wynik.values()) {
    // W epizodzie ze scenami przeplatanymi walkami (1, 2, 3…) liczy się numer etapu.
    lista.sort((a, b) => a.kolejnosc - b.kolejnosc || a.etap.localeCompare(b.etap, 'pl', { numeric: true }));
    for (const st of lista) delete st.kolejnosc;
  }
  return wynik;
}

/**
 * Wybiera kartę opisującą nazwę z zestawienia. Dedykowana karta `przeciwnik`/`anomalia`
 * ma pierwszeństwo przed postacią o takim samym tytule; karta postaci jest używana, gdy
 * zestawienie dotyczy postaci i nie ma odrębnej karty przeciwnika.
 */
export function kartaBytuZestawienia(nazwa, strony = []) {
  return strony.find((s) => czyKartaPrzeciwnika(s) && s.tytul === nazwa)
    ?? strony.find((s) => s?.typ === 'postac' && s.tytul === nazwa)
    ?? null;
}

/**
 * Brama kart przeciwników (ADR 0026):
 * 1. każda nazwa z zestawień ma kartę `przeciwnik` albo `anomalia`, a gdy brak takiej karty —
 *    istniejącą kartę `postac` o tym tytule;
 * 2. karty przeciwników/anomalii oraz używane karty postaci nie dublują tego samego tytułu;
 * 3. rozdziały starć mają podsekcję w `## Starcia`, a przy użytej karcie postaci — w `## Podróż`.
 */
export function sprawdzKartyPrzeciwnikow(starcia, strony = []) {
  const problemy = [];
  const nazwyStarc = new Set([...(starcia ?? new Map()).keys()]);
  const kartyPrzeciwnikow = strony.filter(czyKartaPrzeciwnika);
  const tytulyKartPrzeciwnikow = new Set(kartyPrzeciwnikow.map((s) => s.tytul));
  const postacieZeStarc = strony.filter((s) => s?.typ === 'postac'
    && nazwyStarc.has(s.tytul) && !tytulyKartPrzeciwnikow.has(s.tytul));
  const karty = [...kartyPrzeciwnikow, ...postacieZeStarc];
  const wgTytulu = new Map();
  for (const k of karty) {
    if (wgTytulu.has(k.tytul)) problemy.push(`${k.slug}: tytuł „${k.tytul}” nosi już karta ${wgTytulu.get(k.tytul).slug} — jeden byt, jedna karta (ADR 0026)`);
    else wgTytulu.set(k.tytul, k);
  }
  const rozdzialy = new Map(strony.filter((s) => s?.typ === 'rozdzial').map((r) => [r.slug, r]));
  for (const [nazwa, lista] of starcia ?? []) {
    const karta = wgTytulu.get(nazwa);
    if (!karta) {
      problemy.push(`przeciwnik „${nazwa}” z zestawień nie ma karty o tym imieniu — jeśli to znana postać, uzupełnij jej „Podróż”; w przeciwnym razie utwórz kartę „${nazwa}” w content/przeciwnicy/ albo content/anomalie/ (ADR 0026)`);
      continue;
    }
    const tytulSekcji = karta.typ === 'postac' ? 'Podróż' : 'Starcia';
    const sekcjaStarc = podzielNaSekcje(karta.body).find((x) => x.tytul === tytulSekcji);
    const podsekcje = sekcjaStarc ? [...sekcjaStarc.tresc.matchAll(/^###\s+(.+?)\s*$/gm)].map((m) => m[1]) : [];
    const oznaczenia = [...new Set(lista.map((st) => rozdzialy.get(st.rozdzial)).filter(Boolean).map((r) => r.oznaczenie ?? r.tytul))];
    for (const ozn of oznaczenia) {
      if (!podsekcje.includes(ozn)) problemy.push(`${karta.slug}: według zestawień przeciwnik walczy w rozdziale „${ozn}”, a w "## ${tytulSekcji}" brak podsekcji "### ${ozn}" (ADR 0026)`);
    }
  }
  return problemy;
}

/**
 * Granica fabuły dla archiwum przeciwników (ADR 0008, 0019): każdy etap z zestawienia musi mieć
 * rozegraną scenę o numerze tego etapu (`numer_sceny` równy numerowi albo z literą, np. `0-4a`).
 * Wyjątek (uzupełnienie ADR 0019, LC_2_10-11 — pierwszy etap bez dialogu): etap, którego gra nie
 * wyposażyła w żadną fabułę, może być zadeklarowany jawnie na karcie **rozegranego** epizodu tego
 * rozdziału (`etapy_bez_fabuly: ["2-11"]`) — walkę dokumentuje wtedy sekcja `## Przeciwnicy`
 * epizodu, bez sceny i bez cytowania tabel zestawienia.
 */
export function sprawdzGranicePrzeciwnikow(sciezka, tekst, sceny = [], postep = null, strony = []) {
  const etapy = rozbierzPrzeciwnikow(tekst).map((e) => (e.numer ? e : { ...e, numer: etapZNazwyArchiwum(sciezka) }));
  if (etapy.length === 0) return [`${sciezka}: nie rozpoznano żadnego nagłówka „### Etap N · Tytuł” ani przeciwnika (ADR 0019)`];
  if (etapy.some((e) => !e.numer)) {
    return [`${sciezka}: przeciwnicy bez nagłówka „### Etap N · Tytuł”, a nazwa archiwum nie wskazuje etapu („…-etap-N-M-przeciwnicy.md”) (ADR 0019, 0020)`];
  }
  const granica = sceny.find((s) => s.slug === postep?.ostatnia_scena);
  const rozegrane = sceny.filter((s) => granica && typeof s.kolejnosc === 'number' && s.kolejnosc <= granica.kolejnosc);
  const numerEtapu = (n) => { const m = String(n ?? '').match(/^(\d+)(?:-(\d+))?/); return m ? [Number(m[1]), Number(m[2] ?? 0)] : null; };
  const poEtapie = (a, b) => { const ka = numerEtapu(a); const kb = numerEtapu(b); return !!ka && !!kb && (ka[0] > kb[0] || (ka[0] === kb[0] && ka[1] > kb[1])); };
  const bezFabuly = new Set((strony ?? [])
    .filter((s) => s?.typ === 'epizod' && String(sciezka).includes(String(s.rozdzial ?? '\u0000')))
    .flatMap((s) => {
      const zadeklarowane = Array.isArray(s.etapy_bez_fabuly) ? s.etapy_bez_fabuly.map(String) : [];
      // Epizod trwa: deklaracja zwalnia tylko etap, za którym opowieść już poszła (ADR 0044).
      if (s.status === 'rozegrane') return zadeklarowane;
      return zadeklarowane.filter((etap) => rozegrane.some((sc) => sc.epizod === s.slug && poEtapie(sc.numer_sceny, etap)));
    }));
  const problemy = [];
  for (const etap of etapy) {
    const wzor = new RegExp(`^${etap.numer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[a-z]?$`);
    if (!rozegrane.some((s) => wzor.test(String(s.numer_sceny ?? ''))) && !bezFabuly.has(String(etap.numer))) {
      problemy.push(`${sciezka}: etap ${etap.numer}${etap.tytul ? ` („${etap.tytul}”)` : ''} nie ma rozegranej sceny — zestawienie przeciwników wyprzedza fabułę (ADR 0008, 0019)`);
    }
  }
  return problemy;
}

/**
 * Archiwum notatek (ADR 0021): Notatki Dantego — encyklopedia świata pisana jego ręką (ADR 0013 p. 1).
 * Rozpoznawane po nazwie `…-notatki.md`. Nie jest podstawą sceny; jak akta (ADR 0017) każdy wiersz
 * musi trafić dosłownie do bloku `:::zapis` na karcie encji, której dotyczy hasło.
 */
/**
 * Deklaracja `etapy_bez_fabuly` w drugą stronę (ADR 0037 p. 2).
 *
 * Deklaracja mówi „ta faza nie ma fabuły” i zwalnia etap z wymogu sceny. Etap, który **ma** scenę,
 * nie może stać w deklaracji — inaczej karta epizodu twierdzi, że opowieść go nie pokazała,
 * choć scena istnieje (tak stało się z etapem 3-16 w `gniazdo-k-corp`).
 */
export function sprawdzEtapyBezFabuli(epizody = [], sceny = []) {
  const problemy = [];
  const numerBezLitery = (n) => String(n ?? '').replace(/[a-z]$/, '');
  for (const epizod of epizody) {
    if (!Array.isArray(epizod?.etapy_bez_fabuly)) continue;
    for (const etap of epizod.etapy_bez_fabuly) {
      const maScene = sceny.some((s) => s.epizod === epizod.slug && numerBezLitery(s.numer_sceny) === String(etap));
      if (maScene) {
        problemy.push(`${epizod.slug}: etap ${etap} jest zadeklarowany w „etapy_bez_fabuly”, a ma scenę — deklaracja mówi, że fabuły nie ma (ADR 0037)`);
      }
    }
  }
  return problemy;
}

export const NOTATKI_RE = /-notatki\.md$/;

export function czyArchiwumNotatek(sciezka) {
  return NOTATKI_RE.test(String(sciezka ?? ''));
}

/** Archiwum encyklopedii gry (ADR 0032): sekcja `--- ENCYKLOPEDIA ---`, nazwa `…-encyklopedia.md`. */
export const ENCYKLOPEDIA_RE = /-encyklopedia\.md$/;

/** Czy ścieżka to archiwum encyklopedii. */
export function czyArchiwumEncyklopedii(sciezka) {
  return ENCYKLOPEDIA_RE.test(String(sciezka ?? ''));
}

/**
 * Archiwum Tożsamości (ADR 0022): katalog Tożsamości Grzesznika (`## Katalog Identity`). Rozpoznawane po
 * nazwie `…-tozsamosc.md`. Nie jest podstawą sceny. To w większości rachunki walki, których kronika nie
 * bierze (ADR 0013 p. 3). Na karty trafiają tylko: dosłownie opis Tożsamości (`> …`) i kwestie Grzesznika
 * (`- **Sytuacja:** słowa`), a jako nazwy — imię Tożsamości i nazwy jej umiejętności, obrony i zdolności.
 */
export const TOZSAMOSC_RE = /-tozsamosc\.md$/;
const TOZSAMOSC_NAGLOWEK_RE = /^###\s+(?:\d+\s+)?(.+?)\s+—\s+(.+?)\s*$/;
const TOZSAMOSC_NAZWA_RE = /^####\s+(?:Umiejętność\s+\d+(?:\s+\([^)]*\))?|Obrona|Pasywka\s+\p{L}+):\s+(.+?)\s*$/u;
const TOZSAMOSC_KWESTIA_RE = /^-\s+\*\*[^*]+:\*\*\s+\S/;

export function czyArchiwumTozsamosci(sciezka) {
  return TOZSAMOSC_RE.test(String(sciezka ?? ''));
}

/**
 * Archiwum E.G.O (ADR 0041): sekcja `--- EGOs ---` dostawy. Rozpoznawane po nazwie `…-ego.md`.
 * Jedna karta E.G.O ma nagłówek `### <nazwa>` + wiersz rzadkości, podpis `*Podstawowe E.G.O <Grzesznika>*`,
 * kwestie bojowe (`- **Aktywacja E.G.O:** …`) i nazwy zdolności (`#### Przebudzenie: <nazwa>`,
 * `#### Pasywka: <nazwa>`). Na kartę trafiają dosłownie kwestie E.G.O, a jako nazwy — imię E.G.O,
 * imię Grzesznika z podpisu i nazwy jego Przebudzenia oraz Pasywki.
 */
export const EGO_RE = /-ego\.md$/;
const EGO_NAGLOWEK_RE = /^###\s+\S/;
const EGO_GRZESZNIK_RE = /^\*(?:(?:Podstawowe|Podstawowy Sprzęt|Wyłączny Sprzęt) E\.G\.O\s+|E\.G\.O:\s*)(.+?)\s*\*\s*$/;
const EGO_NAZWA_RE = /^####\s+(?:Przebudzenie|Erozja|Pasywka):\s+(.+?)\s*$/;
const EGO_KWESTIA_RE = /^-\s+\*\*(?:(?:Aktywacja|Wyzwolenie|Erozja) E\.G\.O|E\.G\.O w szale):\*\*\s+\S/;

export function czyArchiwumEgo(sciezka) {
  return EGO_RE.test(String(sciezka ?? ''));
}

// Katalog: ID ma przypisanie przed tagami, E.G.O po tagach. Starsze zapisy
// bez separatora nie przeczą uzupełnieniom przekazanym osobno przez gracza.
export function sprawdzPodpisKarty(karta, wiersz) {
  if (!wiersz?.includes('·')) return [];
  const pola = wiersz.split('·').map((w) => w.trim());
  const bledy = [];
  if (karta.typ === 'ego') {
    const typ = pola.shift();
    if (typ !== karta.typ_ego?.toUpperCase()) bledy.push(`typ_ego: ${typ}`);
  }
  const sezon = karta.typ === 'ego' ? pola.pop() : pola.shift();
  if (nazwaPrzypisania(sezon) !== karta.przypisanie) bledy.push(`przypisanie: ${sezon}`);
  const tagi = pola.flatMap((w) => w.split(',')).map((t) => t.trim()).filter(Boolean);
  if (JSON.stringify(tagi) !== JSON.stringify(karta.tagi_karty ?? [])) {
    bledy.push(`tagi_karty: [${tagi.join(', ')}]`);
  }
  return bledy.map((blad) => `${karta.slug}: katalog wymaga ${blad}`);
}

/** Rozbiór archiwum E.G.O: `[{ nazwa, grzesznik, nazwy: [Przebudzenie, Pasywka], kwestie }]`. */
export function rozbierzEgo(tekst) {
  const karty = [];
  let biezaca = null;
  for (const wiersz of String(tekst ?? '').split(/\r?\n/)) {
    const t = wiersz.match(EGO_NAGLOWEK_RE);
    if (t) { biezaca = { nazwa: wiersz.replace(/^###\s+/, '').trim(), grzesznik: null, nazwy: [], kwestie: [] }; karty.push(biezaca); continue; }
    if (!biezaca) continue;
    if (EGO_KWESTIA_RE.test(wiersz)) biezaca.kwestie.push(wiersz.trim());
    const g = wiersz.match(EGO_GRZESZNIK_RE);
    if (g) { biezaca.grzesznik = g[1]; continue; }
    const n = wiersz.match(EGO_NAZWA_RE);
    if (n) {
      const nazwa = n[1].replace(/ \(wersja rozszerzona\)$/, '');
      if (!biezaca.nazwy.includes(nazwa)) biezaca.nazwy.push(nazwa);
    }
  }
  return karty;
}

/** ADR 0041: cudza karta ani wzmianka w dzienniku nie zastępują własnego cytatu. */
export function sprawdzKartyEgo(zapisy, strony) {
  const problemy = [];
  const karty = strony.filter((s) => s.typ === 'ego');
  const pozostale = new Set(karty);
  for (const [plik, tekst] of zapisy) {
    if (!czyArchiwumEgo(plik)) continue;
    const wpisy = rozbierzEgo(tekst);
    if (!wpisy.length) problemy.push(`${plik}: brak wpisów E.G.O`);
    for (const wpis of wpisy) {
      const gdzie = `${plik}: ${wpis.nazwa}`;
      const karta = karty.find((k) => k.zapis === plik && k.tytul === wpis.nazwa);
      if (!karta) { problemy.push(`${gdzie}: brak karty E.G.O`); continue; }
      pozostale.delete(karta);
      const linie = tekst.split(/\r?\n/);
      const indeks = linie.findIndex((l) => l.trim() === `### ${wpis.nazwa}`);
      if (indeks >= 0) problemy.push(...sprawdzPodpisKarty(karta, linie[indeks + 1]));
      const podpis = slugify(wpis.grzesznik ?? '');
      // Podpis bywa w dopełniaczu (Yi Sanga, Meursaulta, Heathcliffa).
      if (!podpis || ![karta.grzesznik, `${karta.grzesznik}a`].includes(podpis)) {
        problemy.push(`${gdzie}: niezgodny Grzesznik (${wpis.grzesznik})`);
      }
      const boksy = podzielNaBoksy(karta.body);
      const opis = boksy.find((b) => b.tytul === 'Opis');
      const proza = opis?.bloki.map((b) => b.tresc).join('\n') ?? '';
      if (!proza) problemy.push(`${gdzie}: brak opisu`);
      for (const nazwa of [wpis.grzesznik, ...wpis.nazwy]) {
        if (nazwa && ![karta.tytul, karta.streszczenie, proza].some((t) => normalizujTekst(t).includes(nazwa))) {
          problemy.push(`${gdzie}: brak nazwy ${nazwa}`);
        }
      }
      const cytaty = boksy.filter((b) => b.tytul === 'Kwestie').flatMap((b) => b.bloki)
        .filter((b) => b.otwarcie === '{{dostawa').flatMap((b) => wytnijBlokiZapisu(b.tresc));
      if (!wpis.kwestie.length || cytaty.join('\n').trim() !== wpis.kwestie.join('\n')) {
        problemy.push(`${gdzie}: niezgodne cytaty w sekcji Kwestie`);
      }
    }
  }
  for (const k of pozostale) problemy.push(`${k.slug}: brak odrębnego wpisu w ${k.zapis}`);
  return problemy;
}

/** Wiersze archiwum E.G.O, które muszą trafić dosłownie na kartę: same słowa kwestii i wyzwolenia. */
export function wierszeEgoDoKart(tekst) {
  const wynik = [];
  for (const wiersz of String(tekst ?? '').split(/\r?\n/)) {
    if (EGO_KWESTIA_RE.test(wiersz)) wynik.push(wiersz.replace(/^-\s+\*\*[^*]+:\*\*\s+/, ''));
  }
  return wynik.join('\n');
}

/** ADR 0038: pełna historia z nagłówkiem należy do właściwej karty, nie do scen. */
export function sprawdzHistorieTozsamosci(zapisy, strony) {
  const problemy = [];
  const karty = strony.filter((s) => s.typ === 'tozsamosc');
  for (const [plik, tekst] of zapisy) {
    if (!czyArchiwumTozsamosci(plik)) continue;
    const pojedyncza = karty.filter((k) => k.zapis === plik);
    if (pojedyncza.length === 1) {
      problemy.push(...sprawdzPodpisKarty(pojedyncza[0], tekst.trimStart().split(/\r?\n/)[1]));
    }
    const poczatek = tekst.search(/^## .+: historia .+/m);
    if (poczatek < 0) continue; // np. podstawowe Tożsamości LCB
    const historia = tekst.slice(poczatek).replace(/\r\n/g, '\n').trim();
    // Starsze osobne archiwum (125 i 126) ma w nazwie pełny slug karty.
    const osobna = plik.match(/[0-9]{4}-[0-9]{2}-[0-9]{2}-[0-9]+-(.+)-historia-tozsamosc\.md$/);
    const przypisane = karty.filter((s) => osobna ? s.slug === osobna[1] : s.zapis === plik);
    if (przypisane.length !== 1) {
      problemy.push(`${plik}: historia wymaga jednej karty Tożsamości, znaleziono ${przypisane.length} (ADR 0038)`);
      continue;
    }
    const [karta] = przypisane;
    const cytaty = podzielNaBoksy(karta.body).filter((b) => /^Historia(?:$|:)/.test(b.tytul))
      .flatMap((b) => b.bloki).filter((b) => b.otwarcie === '{{dostawa')
      .flatMap((b) => wytnijBlokiZapisu(b.tresc));
    if (cytaty.length !== 1 || cytaty[0].replace(/\r\n/g, '\n').trim() !== historia) {
      problemy.push(`${karta.slug}: sekcja Historia wymaga pełnego :::zapis z nagłówkiem z ${plik} (ADR 0038)`);
    }
  }
  return problemy;
}

/** Rozbiór archiwum Tożsamości: `[{ nazwa, grzesznik, nazwy: [umiejętności…] }]`, bez liczb. */
export function rozbierzTozsamosci(tekst) {
  const tozsamosci = [];
  let biezaca = null;
  for (const wiersz of String(tekst ?? '').split(/\r?\n/)) {
    const t = wiersz.match(TOZSAMOSC_NAGLOWEK_RE);
    if (t) { biezaca = { nazwa: t[1], grzesznik: t[2], nazwy: [] }; tozsamosci.push(biezaca); continue; }
    const n = wiersz.match(TOZSAMOSC_NAZWA_RE);
    if (n && biezaca && !biezaca.nazwy.includes(n[1])) biezaca.nazwy.push(n[1]);
  }
  return tozsamosci;
}

/** Nazwy z archiwum Tożsamości (imiona Tożsamości i nazwy umiejętności) bez wzmianki na żadnej karcie. */
export function brakujaceNazwyTozsamosci(tekst, tresciKart = []) {
  const tresci = [...tresciKart].map(normalizujTekst);
  const nazwy = [...new Set(rozbierzTozsamosci(tekst).flatMap((t) => [t.nazwa, ...t.nazwy]))];
  return nazwy.filter((n) => !tresci.some((k) => k.includes(normalizujTekst(n))));
}

/**
 * Wiersze archiwum Tożsamości, które muszą trafić dosłownie na kartę: opis `> …` oraz same słowa
 * kwestii — bez etykiety sytuacji (`- **Wybór do składu:** `), bo etykiety to język ekranu gry (ADR 0012).
 */
export function wierszeTozsamosciDoKart(tekst) {
  const wynik = [];
  for (const wiersz of String(tekst ?? '').split(/\r?\n/)) {
    if (/^>\s*\S/.test(wiersz)) wynik.push(wiersz);
    else if (TOZSAMOSC_KWESTIA_RE.test(wiersz)) wynik.push(wiersz.replace(/^-\s+\*\*[^*]+:\*\*\s+/, ''));
  }
  return wynik.join('\n');
}

/**
 * Rodzaj archiwum w `rozgrywka/zapisy/`: `fabula` (sceny), `akta` (karty encji, ADR 0017),
 * `piosenka` (karty encji, ADR 0018), `notatki` (karty encji, ADR 0021),
 * `przeciwnicy` (nazwy na kartach, ADR 0019), `tozsamosc` (kwestie i nazwy na kartach, ADR 0022)
 * albo `wskazowki` (ADR 0016).
 */
export function rodzajArchiwum(sciezka) {
  if (czyArchiwumWskazowek(sciezka)) return 'wskazowki';
  if (czyArchiwumAkt(sciezka)) return 'akta';
  if (czyArchiwumPiosenki(sciezka)) return 'piosenka';
  if (czyArchiwumPrzeciwnikow(sciezka)) return 'przeciwnicy';
  if (czyArchiwumNotatek(sciezka)) return 'notatki';
  if (czyArchiwumEncyklopedii(sciezka)) return 'encyklopedia';
  if (czyArchiwumTozsamosci(sciezka)) return 'tozsamosc';
  if (czyArchiwumEgo(sciezka)) return 'ego';
  return 'fabula';
}

/**
 * Wiersze archiwum akt lub piosenki bez dosłownego cytatu na żadnej karcie encji (ADR 0017, 0018).
 * Dla piosenki pomija wiersz metadanych źródła (`METADANE_PIOSENKI_RE`).
 */
export function niepokryteWierszeKart(sciezka, tekst, blokiKart = []) {
  if (czyArchiwumTozsamosci(sciezka)) return niepokryteWierszeZapisu(wierszeTozsamosciDoKart(tekst), blokiKart);
  if (czyArchiwumEgo(sciezka)) return niepokryteWierszeZapisu(wierszeEgoDoKart(tekst), blokiKart);
  const brak = niepokryteWierszeZapisu(tekst, blokiKart);
  if (!czyArchiwumPiosenki(sciezka)) return brak;
  return brak.filter((w) => !METADANE_PIOSENKI_RE.test(w));
}

/**
 * Teksty, względem których sprawdza się cytaty na kartach encji: każde archiwum dosłownie, a dla archiwum
 * Tożsamości także jego wiersze do kart (opis i same słowa kwestii, ADR 0022). Dzięki temu kolejne kwestie
 * mogą stać w jednym bloku `:::zapis`, jedna pod drugą, w kolejności archiwum, bez etykiet sytuacji.
 * `zapisy` to mapa `ścieżka → tekst`.
 */
export function tekstyCytatow(zapisy) {
  const wynik = [];
  for (const [sciezka, tekst] of zapisy) {
    wynik.push(tekst);
    if (czyArchiwumTozsamosci(sciezka)) wynik.push(wierszeTozsamosciDoKart(tekst));
  }
  return wynik;
}

/**
 * Dosłowność cytatów na kartach encji (ADR 0017): każdy blok `:::zapis` na karcie innej niż scena
 * musi być dosłownym fragmentem któregoś archiwum z `rozgrywka/zapisy/`.
 */
export function sprawdzWiernoscCytatow(strona, teksty = []) {
  if (!strona || strona.typ === 'scena') return [];
  const bloki = wytnijBlokiZapisu(strona.body);
  if (bloki.length === 0) return [];
  const archiwa = [...teksty].map(normalizujTekst);
  const problemy = [];
  for (const [indeks, blok] of bloki.entries()) {
    const tresc = normalizujTekst(blok);
    if (tresc === '') continue;
    if (!archiwa.some((a) => a.includes(tresc))) {
      problemy.push(`${strona.slug}: cytat :::zapis ${indeks + 1} nie jest dosłownym fragmentem żadnego archiwum w rozgrywka/zapisy/ (ADR 0017)`);
    }
  }
  return problemy;
}

/**
 * Bloki pochodzenia nie zagnieżdżają się (ADR 0005 p. 5).
 *
 * Gdy `{{dostawa` otwiera się i pod nim stoi `{{opracowanie}}`, parser widzi dwie warstwy i dziś
 * renderuje je poprawnie, ale każda kolejna zmiana w takim układzie wypuszcza treść bez pochodzenia
 * i nikt tego nie widzi w podglądzie (tak było w analizie scen 3-11, 3-13, 3-15 i 3-16).
 * Brama pilnuje układu w źródle, bo tylko źródło wie, że blok miał się skończyć.
 */
export function sprawdzZagniezdzoneWarstwy(strona) {
  const problemy = [];
  const linie = String(strona?.body ?? '').split(/\r?\n/);
  let wZapisie = false;
  let otwarty = null;
  linie.forEach((linia, indeks) => {
    const t = linia.trim();
    if (/^:::/.test(t)) { wZapisie = !wZapisie; return; }
    if (wZapisie) return;
    const m = nazwaBlokuOtwarcia(t);
    if (m) {
      if (otwarty) {
        problemy.push(`${strona.slug}: ${indeks + 1} — blok {{${m[1]}}} otwarty w środku {{${otwarty.pochodzenie}}} (linia ${otwarty.linia}); bloki pochodzenia się nie zagnieżdżają (ADR 0005)`);
        return;
      }
      otwarty = { pochodzenie: m[1], linia: indeks + 1 };
      return;
    }
    if (/^\}+$/.test(t)) {
      if (t !== '}}' || !otwarty) {
        problemy.push(`${strona.slug}: ${indeks + 1} — błędne zamknięcie warstwy: ${t} (ADR 0005)`);
      }
      otwarty = null;
    }
  });
  if (otwarty) problemy.push(`${strona.slug}: ${otwarty.linia} — niezamknięta warstwa ${otwarty.pochodzenie} (ADR 0005)`);
  return problemy;
}

/** Wierność zapisu sceny (ADR 0009): każdy blok `:::zapis` musi być dosłownym fragmentem archiwum rozgrywki. */
export function sprawdzWiernoscSceny(strona, tekstZapisu) {
  if (strona.typ !== 'scena') return [];
  const gdzie = strona.slug;
  if (czyArchiwumAkt(strona.zapis)) {
    return [`${gdzie}: scena nie może opierać się na archiwum akt "${strona.zapis}" — akta trafiają na karty encji (ADR 0017)`];
  }
  if (czyArchiwumPiosenki(strona.zapis)) {
    return [`${gdzie}: scena nie może opierać się na archiwum piosenki "${strona.zapis}" — tekst utworu trafia na karty encji (ADR 0018)`];
  }
  if (czyArchiwumNotatek(strona.zapis)) {
    return [`${gdzie}: scena nie może opierać się na archiwum notatek "${strona.zapis}" — Notatki Dantego trafiają na karty encji (ADR 0021)`];
  }
  if (czyArchiwumEgo(strona.zapis)) return [`${gdzie}: scena nie może opierać się na archiwum E.G.O (ADR 0041)`];
  if (czyArchiwumTozsamosci(strona.zapis)) {
    return [`${gdzie}: scena nie może opierać się na archiwum Tożsamości "${strona.zapis}" — opis, kwestie i nazwy trafiają na karty encji (ADR 0022)`];
  }
  if (czyArchiwumPrzeciwnikow(strona.zapis)) {
    return [`${gdzie}: scena nie może opierać się na archiwum przeciwników "${strona.zapis}" — z zestawienia bierzemy tylko nazwy na karty (ADR 0019)`];
  }
  if (czyArchiwumWskazowek(strona.zapis)) {
    return [`${gdzie}: scena nie może opierać się na archiwum wskazówek "${strona.zapis}" — treść sceny pochodzi wyłącznie z zapisu fabuły (ADR 0016)`];
  }
  if (tekstZapisu == null) return [`${gdzie}: brak archiwum zapisu, nie da się sprawdzić dosłowności sceny`];
  const bloki = wytnijBlokiZapisu(strona.body);
  if (bloki.length === 0) return [`${gdzie}: brak bloku :::zapis z treścią sceny`];
  const archiwum = normalizujTekst(tekstZapisu);
  const problemy = [];
  for (const [indeks, blok] of bloki.entries()) {
    const tresc = normalizujTekst(blok);
    if (tresc === '') { problemy.push(`${gdzie}: blok :::zapis ${indeks + 1} jest pusty`); continue; }
    if (!archiwum.includes(tresc)) {
      problemy.push(`${gdzie}: blok :::zapis ${indeks + 1} nie jest dosłownym fragmentem zapisu rozgrywki (przeredagowano lub pomylono wiersze)`);
    }
  }
  return problemy;
}

/**
 * Pokrycie archiwum zapisu przez bloki `:::zapis` scen (ADR 0009), liczone **wierszami**.
 *
 * Czytanki Limbus Company zapisują całe ciągi kwestii bez pustych linii między nimi, więc jeden
 * „akapit” archiwum potrafi obejmować kilka scen lub podsekcji. Dlatego sprawdzamy każdy niepusty
 * wiersz osobno: wiersz jest pokryty, jeśli (po normalizacji białych znaków) zawiera go któryś blok.
 * Pomijamy komentarze węzłów `<!-- … -->` i nagłówki `#`, które renderer i tak ukrywa lub zastępuje.
 * Zwraca listę niepokrytych wierszy w kolejności archiwum (pusta = komplet).
 */
export function niepokryteWierszeZapisu(tekstZapisu, bloki = []) {
  const uzyte = bloki.map(normalizujTekst).filter((b) => b !== '');
  return String(tekstZapisu ?? '')
    .split(/\r?\n/)
    .map(normalizujTekst)
    // Znacznik rodzaju sekcji (`--- ENCYKLOPEDIA ---`) to etykieta materiału, nie jego treść (ADR 0032).
    .filter((w) => w !== '' && !/^<!--[\s\S]*-->$/.test(w) && !/^#{1,6}\s/.test(w) && !/^---\s*\p{L}[^-]*?\s*---$/u.test(w))
    .filter((w) => !uzyte.some((u) => u.includes(w)));
}

/** Brama twardej granicy fabuły (ADR 0008). */
export function sprawdzGraniceFabuly(sceny, postep) {
  const problemy = [];
  if (!postep || typeof postep !== 'object') {
    return ['rozgrywka/postep.json: brak pliku postępu — bez niego nie da się pilnować granicy fabuły'];
  }
  const ostatnia = postep.ostatnia_scena;
  if (typeof ostatnia !== 'string' || ostatnia === '') {
    return ['rozgrywka/postep.json: brak pola "ostatnia_scena"'];
  }
  const granica = sceny.find((s) => s.slug === ostatnia);
  if (!granica) return [`rozgrywka/postep.json: "ostatnia_scena" → "${ostatnia}" nie jest sceną w kronice`];

  for (const s of sceny) {
    if (typeof s.kolejnosc !== 'number') continue;
    if (s.kolejnosc > granica.kolejnosc) {
      problemy.push(`${s.slug}: scena leży za granicą rozegranej fabuły (kolejnosc ${s.kolejnosc} > ${granica.kolejnosc} przy "${ostatnia}") — to spoiler (ADR 0008)`);
    }
  }

  const kolejnosc = sceny.map((s) => s.kolejnosc).filter((n) => typeof n === 'number').sort((a, b) => a - b);
  const duplikaty = kolejnosc.filter((n, i) => i > 0 && n === kolejnosc[i - 1]);
  for (const d of new Set(duplikaty)) problemy.push(`kolejnosc ${d}: więcej niż jedna scena rości sobie to miejsce w fabule`);
  const maks = kolejnosc.at(-1) ?? 0;
  for (let n = 1; n <= maks; n += 1) {
    if (!kolejnosc.includes(n)) problemy.push(`kolejnosc ${n}: brak sceny — porządek rozegrania musi być ciągły od 1`);
  }

  return problemy;
}

/** Ciągłość numeracji epizodów w rozdziałach oraz samych rozdziałów. */
export function sprawdzPorzadekEpizodow(epizody, rozdzialy) {
  const problemy = [];
  const poRozdziale = new Map();
  for (const z of epizody) {
    if (!poRozdziale.has(z.rozdzial)) poRozdziale.set(z.rozdzial, []);
    poRozdziale.get(z.rozdzial).push(z);
  }
  for (const [slugRozdzialu, lista] of poRozdziale) {
    const numery = lista.map((z) => z.kolejnosc).sort((a, b) => a - b);
    const duplikaty = numery.filter((n, i) => i > 0 && n === numery[i - 1]);
    for (const d of new Set(duplikaty)) {
      problemy.push(`${slugRozdzialu}: powtórzony epizod o kolejnosc ${d}`);
    }
    for (let n = 1; n <= (numery.at(-1) ?? 0); n += 1) {
      if (!numery.includes(n)) problemy.push(`${slugRozdzialu}: brak epizodu o kolejnosc ${n} — numeracja w rozdziale musi być ciągła`);
    }
  }
  const numeryRozdzialow = rozdzialy.map((r) => r.numer).sort((a, b) => a - b);
  const duplikatyR = numeryRozdzialow.filter((n, i) => i > 0 && n === numeryRozdzialow[i - 1]);
  for (const d of new Set(duplikatyR)) {
    problemy.push(`rozdzial: powtórzony numer ${d}`);
  }
  for (let n = 1; n <= (numeryRozdzialow.at(-1) ?? 0); n += 1) {
    if (!numeryRozdzialow.includes(n)) problemy.push(`brak rozdziału o numerze ${n} — numeracja rozdziałów musi być ciągła`);
  }
  return problemy;
}

const porownajNumery = new Intl.Collator('pl', { numeric: true, sensitivity: 'base' }).compare;

export function sortujSceny(sceny) {
  return [...sceny].sort((a, b) => porownajNumery(String(a.numer_sceny ?? ''), String(b.numer_sceny ?? '')));
}

export function zbudujRejestr(strony) {
  const bySlug = new Map();
  const duplikaty = [];
  for (const s of strony) {
    if (bySlug.has(s.slug)) duplikaty.push(`${s.slug} (${bySlug.get(s.slug).plik} oraz ${s.plik})`);
    else bySlug.set(s.slug, s);
  }
  return { bySlug, duplikaty };
}

export function resolverLinkow(bySlug) {
  return (slug) => {
    const strona = bySlug.get(slug);
    if (!strona) return null;
    return { href: hrefDlaSlug(strona.slug, strona.typ), tytul: strona.tytul, typ: strona.typ };
  };
}

export function policzBacklinki(strony) {
  const backlinki = {};
  for (const s of strony) {
    for (const cel of s.linki ?? []) {
      if (!backlinki[cel]) backlinki[cel] = [];
      if (!backlinki[cel].some((x) => x.slug === s.slug)) backlinki[cel].push({ slug: s.slug, typ: s.typ });
    }
  }
  for (const k of Object.keys(backlinki)) backlinki[k].sort((a, b) => a.slug.localeCompare(b.slug, 'pl'));
  return backlinki;
}

export function policzTagi(strony) {
  const tagi = {};
  for (const s of strony) {
    for (const t of s.tagi ?? []) {
      if (!tagi[t]) tagi[t] = [];
      tagi[t].push(s.slug);
    }
  }
  for (const k of Object.keys(tagi)) tagi[k].sort();
  return tagi;
}

export function odsylaczeStrony(strona) {
  const zbior = new Set();
  for (const [pole, { wiele }] of Object.entries(POLA_RELACJI)) {
    const wartosc = strona[pole];
    if (wiele && Array.isArray(wartosc)) for (const cel of wartosc) zbior.add(cel);
    if (!wiele && typeof wartosc === 'string' && wartosc !== '') zbior.add(wartosc);
  }
  for (const cel of strona.linki ?? []) zbior.add(cel);
  zbior.delete(strona.slug);
  return [...zbior];
}

export function policzStatystyki(strony) {
  const s = {
    rozdzial: 0, epizod: 0, scena: 0, watek: 0, postac: 0, frakcja: 0,
    dzielnica: 0, miejsce: 0, kontekst: 0, pojecie: 0, tozsamosc: 0, ego: 0, przeciwnik: 0, anomalia: 0,
    grzesznik: 0, powiazania: 0,
  };
  for (const p of strony) {
    if (czyGrzesznik(p)) s.grzesznik += 1;
    if (Object.prototype.hasOwnProperty.call(s, p.typ)) s[p.typ] += 1;
    s.powiazania += odsylaczeStrony(p).length;
  }
  return s;
}

export { slugify };
