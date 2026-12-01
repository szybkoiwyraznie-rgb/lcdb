/**
 * Protokół wikilinków i adresowanie stron (ADR 0002, 0003).
 *
 * Składnia:  [[slug]]  lub  [[slug|etykieta]]
 * Link celuje w SLUG strony (nie w tytuł). Parser zwraca strukturę,
 * a renderer (markdown.js) zamienia ją na <a> przez resolver rejestru.
 *
 * Moduł jest czysty (bez DOM i fs) — używa go build (node), testy
 * i przeglądarka.
 */

export const WIKILINK_RE = /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g;

/** Parsuje wszystkie wikilinki z tekstu → [{slug, etykieta, indeks}]. */
export function parseWikilinks(text) {
  return [...String(text).matchAll(WIKILINK_RE)].map((m) => ({
    slug: m[1].trim(),
    etykieta: m[2] ? m[2].trim() : null,
    indeks: m.index,
  }));
}

/** Slug: małe litery ASCII, cyfry, myślniki (translit PL → ASCII). */
export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const TRANSLIT = {
  ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z',
  Ą: 'a', Ć: 'c', Ę: 'e', Ł: 'l', Ń: 'n', Ó: 'o', Ś: 's', Ź: 'z', Ż: 'z',
};

export function slugify(tytul) {
  return String(tytul)
    .replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (ch) => TRANSLIT[ch] ?? ch)
    // Pozostałe znaki diakrytyczne (makrony w „Ryōshū”, akcenty) zdejmujemy po rozkładzie NFD.
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Typy stron → segment trasy witryny (ADR 0003, 0004).
 */
export const TRASY = {
  rozdzial: 'rozdzial',
  epizod: 'epizod',
  scena: 'scena',
  watek: 'watek',
  postac: 'postac',
  frakcja: 'frakcja',
  dzielnica: 'dzielnica',
  miejsce: 'miejsce',
  kontekst: 'kontekst',
  pojecie: 'pojecie',
  tozsamosc: 'tozsamosc',
  przeciwnik: 'przeciwnik',
  anomalia: 'anomalia',
};

/** Trasa LISTY dla typu strony (np. postac → #/postacie). */
export const LISTY = {
  rozdzial: 'rozdzialy',
  epizod: 'epizody',
  scena: 'sceny',
  watek: 'watki',
  postac: 'postacie',
  frakcja: 'frakcje',
  dzielnica: 'dzielnice',
  miejsce: 'miejsca',
  kontekst: 'konteksty',
  pojecie: 'pojecia',
  tozsamosc: 'tozsamosci',
  przeciwnik: 'przeciwnicy',
  anomalia: 'anomalie',
};

/** Dział Grzeszników (ADR 0023): galeria dwunastki, osobno od listy pozostałych postaci. */
export const HREF_GRZESZNICY = '#/grzesznicy';

/** Href strony encji. */
export function hrefDlaSlug(slug, typ) {
  const trasa = TRASY[typ];
  return trasa ? `#/${trasa}/${slug}` : `#/${slug}`;
}

/** Href listy dla typu. */
export function hrefListy(typ) {
  const lista = LISTY[typ];
  return lista ? `#/${lista}` : '#/';
}

/** Href listy przefiltrowanej (np. sceny jednego epizodu, miejsca jednej dzielnicy). */
export function hrefFiltru(typ, pole, wartosc) {
  return `${hrefListy(typ)}?${pole}=${encodeURIComponent(wartosc)}`;
}

/** Href konkretnego boksu na stronie — chip hipotezy prowadzi wprost do niej. */
export function hrefKotwicy(slug, typ, kotwica, podstrona = null) {
  const baza = podstrona ? hrefPodrozy(slug, podstrona) : hrefDlaSlug(slug, typ);
  return `${baza}#${kotwica}`;
}

/** Podstrona Podróży postaci w jednym rozdziale (ADR 0028): `#/postac/gregor/canto-i-nieprzynalezny`. */
export function hrefPodrozy(slug, slugRozdzialu) {
  return `${hrefDlaSlug(slug, 'postac')}/${encodeURIComponent(slugRozdzialu)}`;
}
