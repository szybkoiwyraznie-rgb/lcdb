/**
 * Rozdział dostawy mieszanej na archiwa (ADR 0020).
 *
 * Dostawa to zwykle jeden plik na misję (np. `LC_3_5.txt`), w którym po fabule następują
 * bloki innego rodzaju: wskazówki do walki („Teksty z misji (tutorial bojowy)”), teksty piosenek
 * („## Piosenka: …”), zestawienia przeciwników („deploymenty misji”), akta i inne. Nazwa pliku
 * dostawy nic nie znaczy — o rodzaju decyduje treść sekcji.
 *
 * Moduł jest czysty (bez dostępu do dysku): dzieli tekst na sekcje, rozpoznaje ich rodzaj
 * i proponuje nazwy archiwów zgodne z rozpoznawaniem w `registry.js` (`rodzajArchiwum`).
 */

import { slugify } from './links.js';

// Granica bloku: nagłówek `# …`, `## Piosenka: …` albo znacznik `--- NAZWA ---` (np. `--- TUTORIAL ---`).
const ZNACZNIK_RE = /^---\s*(\p{L}[^-]*?)\s*---\s*$/u;
const GRANICA_RE = /^(?:#\s+\S|##\s+Piosenka:|##\s+Katalog\b|---\s*\p{L}[^-]*?\s*---\s*$)/u;
const KATALOG_TOZSAMOSCI_RE = /^##\s+Katalog\s+(?:Identity|Tożsamości)\b/iu;
// Tytuł katalogu jednego Grzesznika: `# Limbus Company — Don Quixote: Identity` (LC_1_6, LC_1_7).
const TYTUL_TOZSAMOSCI_RE = /^#\s+.+:\s*(?:Identity|Tożsamości|Tożsamość)\s*$/iu;
// Katalog bez nagłówka tytułującego (LC_2_16-18): sekcja otwiera się wprost kartą
// `### NN <tytuł> — <Grzesznik>`, gdzie NN to dwucyfrowa rzadkość Tożsamości.
const KARTA_TOZSAMOSCI_RE = /^###\s+\d{2,3}\s+.+—\s*\S/u;
const SEPARATOR_RE = /^\s*-{3,}\s*$/;
const ETAP_RE = /^#{2,3}\s+Etap\s+(\S+)\s+·/;
const NAGLOWEK_DOSTAWY_RE = /^#\s+Limbus Company\s+—\s+(.+?)\s*$/;
const KWESTIA_RE = /^\*\*[^*]+:\*\*/;
const STEROWANIE_RE = /(?:^|\s)(?:[Nn]aciśnij|[Kk]liknij|[Pp]ołącz|[Dd]otknij|[Dd]otknięcie|[Pp]rzeciągnij|[Pp]rzycisk\p{L}*|[Ee]kran\p{L}*)\s/u;

/** Końcówki nazw archiwów według rodzaju (zgodne z ADR 0016–0019). */
export const KONCOWKI_ARCHIWOW = {
  fabula: '',
  wskazowki: '-wskazowki',
  akta: '-akta',
  piosenka: '-piosenka',
  notatki: '-notatki',
  przeciwnicy: '-przeciwnicy',
  tozsamosc: '-tozsamosc',
  ego: '-ego',
  encyklopedia: '-encyklopedia',
};

/**
 * Rozpoznanie rodzaju sekcji. Najpierw nagłówek (słowa, którymi zbieracz tytułuje bloki),
 * potem treść. Zwraca `nieznany`, gdy żadna reguła nie pasuje — wtedy sesja zatrzymuje się
 * i decyduje (nowy rodzaj = nowe ADR), zamiast zgadywać.
 */
export function rozpoznajRodzajSekcji(tekst) {
  const wiersze = String(tekst ?? '').split('\n');
  const niepuste = wiersze.filter((w) => w.trim() !== '');
  // Tytuł `# …` nad nagłówkiem bloku (`## Katalog …`, `## Piosenka: …`) — rozstrzyga nagłówek bloku.
  const naglowek = (/^#\s/.test(niepuste[0] ?? '') && /^##\s+(?:Katalog\b|Piosenka:)/.test(niepuste[1] ?? '')) ? niepuste[1] : (niepuste[0] ?? '');
  if (/^##\s+Piosenka:/.test(naglowek)) return 'piosenka';
  // Katalog Tożsamości (ADR 0022); inny „## Katalog …” (np. E.G.O) to nowy rodzaj — do decyzji.
  if (/^##\s+Katalog\b/.test(naglowek)) return KATALOG_TOZSAMOSCI_RE.test(naglowek) ? 'tozsamosc' : 'nieznany';
  // LC_1_7: sam tytuł `# … : Identity` bez `## Katalog Identity` pod spodem — też katalog Tożsamości.
  if (TYTUL_TOZSAMOSCI_RE.test(naglowek)) return 'tozsamosc';
  // Samodzielna karta bez separatora EGOs: podpis rozstrzyga, nie tytuł ani sezon.
  // Sygnatura „E.G.O: X” (dostawy od LC_4_54f) jest tym samym podpisem co „Wyłączny Sprzęt E.G.O X”.
  if (/^###\s+/.test(naglowek) && niepuste.slice(1, 3).some((w) => /^\*(?:(?:Wyłączny Sprzęt|Podstawowy Sprzęt|Podstawowe) E\.G\.O\s+|E\.G\.O:\s*).+\*\s*$/.test(w))) return 'ego';
  // LC_2_16-18: bez nagłówka tytułującego w ogóle — pierwsza linia to karta `### 00 … — Grzesznik`.
  if (KARTA_TOZSAMOSCI_RE.test(naglowek)) return 'tozsamosc';
  if (/^#\s/.test(naglowek) || ZNACZNIK_RE.test(naglowek)) {
    // Sekcja encyklopedii gry (`--- ENCYKLOPEDIA ---`): lore świata przedstawionego (ADR 0032).
    // Tylko znacznik — nagłówek z „encyklopedia” w tytule (np. Notatki Dantego) pozostaje notatką.
    if (ZNACZNIK_RE.test(naglowek) && /encykloped/i.test(naglowek)) return 'encyklopedia';
    // Tekst piosenki pod znacznikiem (LC_2_19f: `--- ENDING SONG ---`) — rodzaj wg ADR 0018.
    if (ZNACZNIK_RE.test(naglowek) && /pios(ę|e)nka|song/i.test(naglowek)) return 'piosenka';
    // Blok E.G.O pod znacznikiem (LC_3_22k: `--- EGOs ---`) — karty E.G.O według ADR 0041.
    if (ZNACZNIK_RE.test(naglowek) && /^\s*EGOs?\s*$|E\.G\.O/i.test(naglowek.replace(/^-+|-+$/g, '').trim())) return 'ego';
    if (/tutorial|teksty z misji|wskazówk/i.test(naglowek)) return 'wskazowki';
    if (/deployment|przeciwni/i.test(naglowek)) return 'przeciwnicy';
    if (/\bakta\b/i.test(naglowek)) return 'akta';
    if (/\bnotatki\b/i.test(naglowek)) return 'notatki';
  }
  // Notatki Dantego bez znacznika i bez tytułu bloku (LC_3_2: od razu `## Gniazda` z wpisami
  // `### Zapiski #N - data`) — rozpoznaje charakterystyczny nagłówek wpisu (ADR 0020, 0021).
  if (wiersze.some((w) => /^###\s+Zapiski\s+#/.test(w))) return 'notatki';
  // Zestawienie przeciwników bywa też bez linii umiejętności (LC_2_6: same wiersze `— **Fala N:** …`).
  if (wiersze.some((w) => /^#####\s+Umiejętność:/.test(w) || /^-\s*\*\*(?:Fala|Grupa)\s+\d/.test(w))) return 'przeciwnicy';
  if (wiersze.some((w) => KWESTIA_RE.test(w) || /^\*— (?:Przed walką|Po walce) —\*$/.test(w.trim()))) return 'fabula';
  // Encyklopedia bez znacznika (LC_2_6, uzupełnienie ADR 0032): samodzielny blok `### Tytuł`
  // z samymi cytatami `> …` pod spodem — kwestie i narracja etapu wygrywają wcześniej.
  if (/^###\s+\S/.test(naglowek) && !ETAP_RE.test(naglowek)) {
    const reszta = niepuste.slice(1);
    if (reszta.length > 0 && reszta.every((w) => /^>\s/.test(w) || SEPARATOR_RE.test(w))) return 'encyklopedia';
  }
  // Wskazówki bez nagłówka (LC_1_3, LC_1_4): ani kwestii, ani narracji `> …`, za to polecenia sterowania
  // albo słownictwo interfejsu („przycisk”, „ekran”).
  if (!wiersze.some((w) => /^>\s/.test(w)) && wiersze.some((w) => STEROWANIE_RE.test(w))) return 'wskazowki';
  return 'nieznany';
}

/** Numery etapów występujące w sekcji (`### Etap N · …`), bez powtórzeń, w kolejności. */
export function etapySekcji(tekst) {
  const etapy = [];
  for (const w of String(tekst ?? '').split('\n')) {
    const m = w.match(ETAP_RE);
    if (m && !etapy.includes(m[1])) etapy.push(m[1]);
  }
  return etapy;
}

/**
 * Etapy z zestawienia przeciwników, dla których dostawa NIE przyniosła fabuły (ADR 0037).
 * Brak fabuły jest deklaracją „ten etap nie ma fabuły”: takie etapy dopisuje się do
 * `etapy_bez_fabuly` epizodu, a treść zestawienia jest w pełni używalna.
 *
 * Zwraca `[{ etap, epizod, rozdzial }]` — po jednym wpisie na etap, w kolejności występowania.
 * `epizod` to ostatni rozegrany epizod rozdziału (zestawienie idzie za fabułą dostawy), a gdy takiego
 * nie ma — pierwszy epizod rozdziału. Epizod już deklarujący etap jest pomijany, a także etap,
 * dla którego fabuła jest w tej samej dostawie (scena może jeszcze nie mieć karty).
 */
export function etapyBezFabuli(sekcje, strony = [], { rozdzial = null } = {}) {
  const wynik = [];
  const etapyZFabula = (sekcje ?? [])
    .filter((s) => s?.rodzaj === 'fabula')
    .flatMap((s) => s.etapy ?? [])
    .map(String);
  const sceny = (strony ?? []).filter((s) => s?.typ === 'scena');
  const maScene = (etap) => sceny.some((s) => String(s.numer_sceny ?? '').replace(/[a-z]$/, '') === String(etap));
  const epizody = (strony ?? []).filter((s) => s?.typ === 'epizod');
  const deklaruje = (epizod, etap) => Array.isArray(epizod?.etapy_bez_fabuly)
    && epizod.etapy_bez_fabuly.map(String).includes(String(etap));

  // Epizod „na końcu” zestawienia: ostatni epizod rozdziału, do którego należy dostawa.
  const rozdzialWlasciwy = rozdzial ?? null;
  const epizodyRozdzialu = epizody
    .filter((e) => !rozdzialWlasciwy || e.rozdzial === rozdzialWlasciwy)
    .sort((a, b) => (a.kolejnosc ?? 0) - (b.kolejnosc ?? 0));
  const domyslny = [...epizodyRozdzialu].reverse()
    .find((e) => e.status === 'rozegrane') ?? epizodyRozdzialu[0] ?? null;

  for (const sekcja of sekcje ?? []) {
    if (sekcja?.rodzaj !== 'przeciwnicy') continue;
    for (const etap of sekcja.etapy ?? []) {
      // Fabuła z TEJ SAMEJ dostawy też się liczy — scena może jeszcze nie mieć karty.
      if (etapyZFabula.includes(String(etap))) continue;
      if (maScene(etap)) continue;
      const epizod = domyslny;
      if (epizod && deklaruje(epizod, etap)) continue;
      if (wynik.some((w) => w.etap === etap)) continue;
      wynik.push({ etap, epizod: epizod?.slug ?? null, rozdzial: epizod?.rozdzial ?? rozdzialWlasciwy });
    }
  }
  return wynik;
}

/** Przycina puste wiersze z początku i końca sekcji; wynik kończy się jednym znakiem nowej linii. */
function przytnij(wiersze) {
  let od = 0;
  let do_ = wiersze.length;
  // Puste wiersze i samotne separatory `---` na brzegach sekcji nie należą do żadnego bloku (ADR 0022).
  const brzeg = (w) => w.trim() === '' || SEPARATOR_RE.test(w);
  while (od < do_ && brzeg(wiersze[od])) od += 1;
  while (do_ > od && brzeg(wiersze[do_ - 1])) do_ -= 1;
  return { od, do: do_, tekst: wiersze.slice(od, do_).join('\n') + '\n' };
}

/** Rodzaje sekcji, które opisują etap misji i bez własnego nagłówka dziedziczą jego numer. */
const RODZAJE_ETAPOWE = new Set(['fabula', 'przeciwnicy', 'wskazowki']);

/**
 * Dzieli dostawę na sekcje: `[{ rodzaj, naglowek, etapy, od, do, tekst }]`
 * (`od`/`do` to numery wierszy dostawy liczone od 1, włącznie). Znaki `\r` są usuwane,
 * treść poza tym pozostaje dosłowna.
 *
 * Opcja `etapDomyslny` (np. `'1-11'`): etap, do którego należy dostawa bez żadnego nagłówka etapu
 * (LC_1_11b — dalszy ciąg misji z poprzedniej dostawy). Narzędzie bierze go z ostatniej rozegranej sceny.
 */
/**
 * Kilka haseł encyklopedii sklejonych w jednym bloku (LC_2_10-11): zwraca granice wpisów
 * `[{ od, do }]` w podanym wycinku wierszy, gdy sekcja to **wyłącznie** ciąg nagłówków
 * `### Hasło` (bez „Etap …”) z samymi cytatami `> …` pod każdym z nich; inaczej `null`.
 * Nagłówki bez treści cytatowej, proza między hasłami i rozdzaje innych rodzajów odrzucają podział.
 */
function haslaEncyklopedii(wiersze) {
  const wpisy = [];
  let start = null;
  let czysty = true;
  for (let i = 0; i <= wiersze.length; i += 1) {
    const w = wiersze[i];
    const nowyNaglowek = i < wiersze.length && /^###\s+\S/.test(w) && !ETAP_RE.test(w);
    if (nowyNaglowek) {
      if (start !== null) wpisy.push({ od: start, do: i, czysty });
      start = i;
      czysty = true;
    } else if (start === null) {
      if (w !== undefined && w.trim() !== '' && !SEPARATOR_RE.test(w)) return null;
    } else if (i === wiersze.length) {
      wpisy.push({ od: start, do: i, czysty });
      start = null;
    } else if (w.trim() !== '' && !/^>\s/.test(w)) {
      czysty = false;
    }
  }
  if (wpisy.length < 2 || wpisy.some((e) => !e.czysty)) return null;
  return wpisy;
}

export function rozdzielDostawe(surowy, { etapDomyslny = null } = {}) {
  const wiersze = String(surowy ?? '').replace(/\r/g, '').replace(/^\uFEFF/, '').split('\n');
  // Granica: nagłówek bloku (GRANICA_RE) albo nagłówek etapu, który w bieżącej sekcji już padł —
  // tak zbieracz otwiera kolejne bloki tej samej misji bez nagłówka pierwszego stopnia (LC_1_3).
  // Samotny separator `---` to granica „miękka” (LC_1_11b: fabuła, `---`, zestawienie przeciwników
  // bez nagłówka): dzieli tylko wtedy, gdy po obu stronach stoją bloki różnego rodzaju.
  const poczatki = [{ start: 0, miekka: false }];
  let etapyBiezace = new Set();
  wiersze.forEach((w, i) => {
    const etap = w.match(ETAP_RE)?.[1];
    // Sam tytuł `# …` tuż przed blokiem (LC_1_6: „# Limbus Company — Faust: Identity” nad
    // „## Katalog Identity”) nie jest osobną sekcją — należy do bloku, który zapowiada.
    // To samo z tytułem hasła tuż po znaczniku notatek (LC_3_1: „--- NOTATKI DANTEGO ---”
    // nad „# Miasto”) — zapowiada blok notatek Dantego, nie osobną sekcję (ADR 0020, 0021).
    const odPoczatku = wiersze.slice(poczatki.at(-1).start, i).filter((x) => x.trim() !== '' && !SEPARATOR_RE.test(x));
    const samTytul = odPoczatku.length === 1
      && (/^#\s+\S/.test(odPoczatku[0])
          || (ZNACZNIK_RE.test(odPoczatku[0]) && /notatk/i.test(odPoczatku[0])));
    if (i > 0 && !samTytul && (GRANICA_RE.test(w) || (etap && etapyBiezace.has(etap)))) {
      poczatki.push({ start: i, miekka: false });
      etapyBiezace = new Set();
    } else if (i > 0 && SEPARATOR_RE.test(w) && odPoczatku.length > 0) {
      poczatki.push({ start: i, miekka: true });
    }
    if (etap) etapyBiezace.add(etap);
  });
  // Kawałki między granicami; sąsiednie kawałki tego samego rodzaju rozdzielone tylko miękką
  // granicą łączymy z powrotem (zwykła linia z kresek w środku bloku go nie dzieli).
  const kawalki = [];
  let zawieszony = null;
  poczatki.forEach(({ start, miekka }, k) => {
    const koniec = k + 1 < poczatki.length ? poczatki[k + 1].start : wiersze.length;
    const tekst = przytnij(wiersze.slice(start, koniec)).tekst;
    if (tekst.trim() === '') return;
    // Sam znacznik bez treści (LC_1_11d: „--- IDs ---” tuż nad „# Limbus Company — Ishmael: Identity”)
    // to tylko etykieta następnego bloku, a nie osobny materiał. Pomijamy go, gdy po nim coś jeszcze stoi.
    if (ZNACZNIK_RE.test(tekst.trim()) && k + 1 < poczatki.length) return;
    // `## Część: Canto II (1-2)` (LC_2_2) — nagłówek części bloku przeciwników, nie osobny materiał:
    // zostaje na czele kolejnej sekcji (jak w archiwach zaczynających się od `--- DEPLOYMENT ---`),
    // zamiast wisieć jako „nieznany” między powtórzonymi nagłówkami etapu.
    if (/^##\s+Część:/u.test(tekst.trim()) && k + 1 < poczatki.length) {
      zawieszony = start;
      return;
    }
    const startZawieszony = zawieszony ?? start;
    zawieszony = null;
    const rodzaj = rozpoznajRodzajSekcji(tekst);
    const poprzedni = kawalki.at(-1);
    if (miekka && poprzedni && poprzedni.rodzaj === rodzaj) poprzedni.koniec = koniec;
    else if (rodzaj === 'nieznany') {
      // Kilka haseł encyklopedii w jednym bloku (LC_2_10-11: `### E.G.O` nad `### Enkefalina`)
      // nie rozpoznaje się jako całość; gdy sekcja to wyłącznie ciąg `### Hasło` + cytatów,
      // rozpada się na osobne hasła. Inne „nieznane” zostają niezgadnięte (ADR 0020).
      const hasla = haslaEncyklopedii(wiersze.slice(startZawieszony, koniec));
      if (hasla) hasla.forEach(({ od, do: doHasla }) => kawalki.push({ start: startZawieszony + od, koniec: startZawieszony + doHasla, rodzaj: 'encyklopedia' }));
      else kawalki.push({ start: startZawieszony, koniec, rodzaj });
    }
    else kawalki.push({ start: startZawieszony, koniec, rodzaj });
  });
  const sekcje = [];
  for (const { start, koniec } of kawalki) {
    const fragment = przytnij(wiersze.slice(start, koniec));
    const tekst = fragment.tekst;
    sekcje.push({
      rodzaj: rozpoznajRodzajSekcji(tekst),
      naglowek: tekst.split('\n')[0],
      etapy: etapySekcji(tekst),
      od: start + fragment.od + 1,
      do: start + fragment.do,
      tekst,
    });
  }
  // Sekcja etapowa bez własnego nagłówka (LC_1_9: wskazówki pod „--- TUTORIAL ---” z samym wierszem
  // miejsca; LC_1_11b: dalszy ciąg fabuły i przeciwników) dotyczy etapu, który ją poprzedza —
  // dziedziczy jego etapy, a gdy w dostawie żadnego nie ma — etap domyślny.
  sekcje.forEach((sekcja, k) => {
    if (!RODZAJE_ETAPOWE.has(sekcja.rodzaj) || sekcja.etapy.length > 0) return;
    const poprzednia = sekcje.slice(0, k).reverse().find((x) => x.etapy.length > 0);
    const etapy = poprzednia ? poprzednia.etapy : (etapDomyslny ? [etapDomyslny] : []);
    if (etapy.length > 0) {
      sekcja.etapy = [...etapy];
      sekcja.etapyOdziedziczone = true;
    }
  });
  return sekcje;
}

/**
 * Rozdział dostawy odczytany z nagłówka sekcji fabularnej (`# Limbus Company — Canto I: Nieprzynależny`
 * → `canto-i-nieprzynalezny`). Zwraca `null`, gdy żadna sekcja fabuły nie ma takiego nagłówka.
 */
export function rozdzialDostawy(sekcje = []) {
  for (const s of sekcje) {
    if (s.rodzaj !== 'fabula') continue;
    const m = s.naglowek.match(NAGLOWEK_DOSTAWY_RE);
    if (m) return slugify(m[1]);
  }
  return null;
}

/** Część nazwy archiwum opisująca etapy: `etap-0-4` albo `etapy-0-2-0-4`. */
function czescEtapow(etapy) {
  if (etapy.length === 0) return '';
  if (etapy.length === 1) return `etap-${etapy[0]}`;
  return `etapy-${etapy[0]}-${etapy.at(-1)}`;
}

/**
 * Proponowana nazwa archiwum dla sekcji: `RRRR-MM-DD-NNN-<slug>[-<rodzaj>].md`.
 * Piosenka bierze slug z tytułu utworu (`## Piosenka: Pv` → `pv`), akta z nagłówka,
 * pozostałe rodzaje — z rozdziału i etapów.
 */
export function proponowanaNazwaArchiwum(sekcja, { data, numer, rozdzial }) {
  const nr = String(numer).padStart(3, '0');
  let rdzen;
  if (sekcja.rodzaj === 'piosenka') {
    rdzen = slugify(sekcja.naglowek.replace(/^##\s+Piosenka:\s*/, '')) || 'piosenka';
  } else if (sekcja.rodzaj === 'tozsamosc') {
    // `### 0 LCB Grzesznik — Yi Sang` → `lcb-grzesznik-yi-sang`; kilka Tożsamości w bloku → `katalog`.
    const tozsamosci = sekcja.tekst.split('\n').filter((w) => /^###\s+\S/.test(w));
    rdzen = tozsamosci.length === 1 ? slugify(tozsamosci[0].replace(/^###\s+\d+\s+/, '').replace(/^###\s+/, '')) : 'katalog';
  } else if (sekcja.rodzaj === 'akta') {
    const tytul = sekcja.naglowek.replace(/^#\s+/, '').split(/\s+—\s+/).at(-1).replace(/\bakta\b/i, '');
    rdzen = slugify(tytul) || rozdzial;
  } else if (sekcja.rodzaj === 'ego') {
    // `--- EGOs ---` + `### Z Lotu Wrony` → `z-lotu-wrony-ego`; dwanaście kart → `ego-podstawowe`.
    const karty = sekcja.tekst.split('\n').filter((w) => /^###\s+\S/.test(w));
    rdzen = karty.length === 1
      ? slugify(karty[0].replace(/^###\s+/, ''))
      : (karty.length > 1 ? 'ego-podstawowe' : rozdzial);
  } else if (sekcja.rodzaj === 'encyklopedia') {
    // `### Miasto i Gniazda` → `miasto-i-gniazda` (ADR 0032).
    const haslowek = sekcja.tekst.split('\n').find((w) => /^###\s+\S/.test(w));
    rdzen = (haslowek ? slugify(haslowek.replace(/^###\s+/, '')) : '') || rozdzial;
  } else {
    rdzen = [rozdzial, czescEtapow(sekcja.etapy)].filter(Boolean).join('-');
  }
  const koncowka = KONCOWKI_ARCHIWOW[sekcja.rodzaj] ?? '-nieznany';
  return `${data}-${nr}-${rdzen}${koncowka}.md`;
}
