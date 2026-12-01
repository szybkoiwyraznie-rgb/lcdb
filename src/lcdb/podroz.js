/**
 * Podróż postaci na podstronach rozdziałów (ADR 0028).
 *
 * Źródło się nie zmienia: `## Podróż` z podsekcjami `### Prolog`, `### Canto I`… w jednym pliku
 * karty (ADR 0023, 0024). Zmienia się sposób czytania. Karta postaci pokazuje przy każdym rozdziale
 * tylko zajawkę i odsyłacz, a całą Podróż rozdziału czyta się na podstronie
 * `#/postac/<slug>/<slug-rozdziału>`. Z tych samych funkcji korzystają build (pomiar długości,
 * kotwice hipotez) i przeglądarka (render), więc obie strony liczą to samo.
 */

export const SEKCJA_PODROZY = 'Podróż';

/** Najdłuższa zajawka na karcie postaci (w znakach widocznego tekstu). */
export const DLUGOSC_ZAJAWKI = 360;

function bezZnacznikow(html) {
  return String(html ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, '\'')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Tnie HTML boksu „Podróż” na wstęp i podsekcje według nagłówków `<h3>`. */
export function podzielPodroz(html) {
  const czesci = String(html ?? '').split(/(?=<h3[\s>])/);
  const wstep = czesci[0]?.startsWith('<h3') ? '' : czesci.shift();
  return {
    wstep: wstep ?? '',
    podsekcje: czesci.map((c) => {
      const m = c.match(/^<h3[^>]*>([\s\S]*?)<\/h3>/);
      const tytul = m ? bezZnacznikow(m[1]) : '';
      return { tytul, html: c, tresc: m ? c.slice(m[0].length) : c };
    }),
  };
}

/** Liczba akapitów treści w podsekcji (bez etykiet pochodzenia). */
export function liczbaAkapitow(html) {
  return [...String(html ?? '').matchAll(/<p(?![^>]*class="[^"]*poziom-nad-trescia)[^>]*>/g)].length;
}

/**
 * Zajawka rozdziału: pierwszy akapit treści jako zwykły tekst, przycięty na granicy zdania
 * (a gdy zdanie jest za długie — na granicy słowa, z wielokropkiem).
 */
export function zajawkaPodrozy(html, max = DLUGOSC_ZAJAWKI) {
  const m = String(html ?? '').match(/<p(?![^>]*class="[^"]*poziom-nad-trescia)[^>]*>([\s\S]*?)<\/p>/);
  const tekst = m ? bezZnacznikow(m[1]) : '';
  if (tekst.length <= max) return tekst;
  const okno = tekst.slice(0, max);
  const koniecZdania = Math.max(okno.lastIndexOf('. '), okno.lastIndexOf('? '), okno.lastIndexOf('! '), okno.lastIndexOf('”. '));
  if (koniecZdania > max / 3) return okno.slice(0, koniecZdania + 1).trim();
  const spacja = okno.lastIndexOf(' ');
  return `${okno.slice(0, spacja > 0 ? spacja : max).trim()}…`;
}

/**
 * Czy blok w miejscu `## h2 / ### h3` źródła leży na podstronie Podróży; jeśli tak — slug rozdziału.
 * @param {Map<string,string>} rozdzialyWgOznaczenia `Canto I` → `canto-i-nieprzynalezny`
 */
export function podstronaPodrozy(typ, h2, h3, rozdzialyWgOznaczenia) {
  if (typ !== 'postac' || h2 !== SEKCJA_PODROZY || !h3) return null;
  return rozdzialyWgOznaczenia.get(h3) ?? null;
}
