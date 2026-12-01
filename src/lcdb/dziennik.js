/**
 * Dziennik „Ostatnio opowiedziane” z archiwum (ADR 0028).
 *
 * Źródło zostaje jedno: `content/co-nowego.md`, najnowszy wpis na górze (ADR 0014). Build dzieli je
 * na wpisy (`## RRRR-MM-DD — …`). Na stronie `#/co-nowego` zostaje `NAJNOWSZYCH` ostatnich wpisów,
 * a starsze trafiają do archiwum w częściach po `WPISOW_NA_CZESC`, liczonych od najstarszego.
 * Dzięki temu część 1 po zapełnieniu już się nie zmienia, a adres `#/co-nowego/archiwum/1`
 * zawsze prowadzi do tych samych wpisów.
 */

export const NAJNOWSZYCH = 5;
export const WPISOW_NA_CZESC = 8;

/** Wpisy dziennika w kolejności z pliku (najnowszy pierwszy) i ewentualny wstęp przed pierwszym wpisem. */
export function podzielDziennik(md) {
  const tekst = String(md ?? '');
  const kawalki = tekst.split(/(?=^##\s+)/m);
  const wstep = /^##\s+/m.test(kawalki[0] ?? '') ? '' : (kawalki.shift() ?? '');
  const wpisy = kawalki.map((k) => {
    const naglowek = (k.match(/^##\s+(.+?)\s*$/m)?.[1] ?? '').trim();
    const m = naglowek.match(/^(\d{4}-\d{2}-\d{2})\s*[—–-]\s*(.*)$/);
    return { md: k.replace(/\s+$/, '\n'), naglowek, data: m ? m[1] : null, tytul: m ? m[2] : naglowek };
  });
  return { wstep: wstep.trim() ? wstep : '', wpisy };
}

/**
 * Układ dziennika: najnowsze wpisy i części archiwum.
 * @returns {{najnowsze: Array, archiwum: Array<{numer: number, wpisy: Array}>}} wpisy w każdej części od najnowszego.
 */
export function ulozDziennik(wpisy, { najnowszych = NAJNOWSZYCH, naCzesc = WPISOW_NA_CZESC } = {}) {
  const najnowsze = wpisy.slice(0, najnowszych);
  const starsze = wpisy.slice(najnowszych).reverse(); // od najstarszego
  const archiwum = [];
  for (let i = 0; i < starsze.length; i += naCzesc) {
    archiwum.push({ numer: archiwum.length + 1, wpisy: starsze.slice(i, i + naCzesc).reverse() });
  }
  return { najnowsze, archiwum };
}

/** Zakres dat części: „2026-11-27 – 2026-11-28” albo jedna data. */
export function zakresDat(wpisy) {
  const daty = wpisy.map((w) => w.data).filter(Boolean).sort();
  if (daty.length === 0) return '';
  return daty[0] === daty.at(-1) ? daty[0] : `${daty[0]} – ${daty.at(-1)}`;
}
