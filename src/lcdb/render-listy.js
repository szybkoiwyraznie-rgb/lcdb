/**
 * Widoki list działów (`#/postacie`, `#/frakcje`, …), interpretacji (`#/hipotezy`) i motywów (`#/tagi`).
 */

import { escapeHtml, badgePewnosci, PROGI_PEWNOSCI } from './markdown.js';
import { hrefDlaSlug, hrefListy, hrefKotwicy } from './links.js';
import { dajDane, stronyTypu, wszystkieHipotezy, sortujHipotezyLifo, progiHipotez } from './data.js';
import { TYPY_EGO, czyGrzesznik, nazwaPrzypisania } from './registry.js';
import {
  naglowekStrony, okruszki, stanPusty, nazwaTypu, nazwaRodzaju, odmiana, NAZWY_TYPU, chipTypu,
} from './render.js';

const OPISY_LIST = {
  rozdzial: 'Pieśni, interludia i krótkie opowieści z podróży przez Miasto.',
  epizod: 'Zamknięte etapy i przystanki kolejnych rozdziałów.',
  scena: 'Wszystkie opowiedziane dotąd sceny w porządku wydarzeń.',
  watek: 'Pytania, obietnice i tajemnice biegnące przez opowieść.',
  postac: 'Przewodnicy, Fikserzy i mieszkańcy Miasta. Dwunastka Grzeszników ma <a href="#/grzesznicy">własny dział</a>.',
  frakcja: 'Skrzydła Miasta, stowarzyszenia Fikserów, biura, warsztaty i syndykaty.',
  dzielnica: 'Dzielnice Miasta, Gniazda, Zaułki, Obrzeża i Ruiny.',
  miejsce: 'Konkretne miejsca odwiedzone lub wspomniane po drodze.',
  kontekst: 'Literackie, mitologiczne i filozoficzne echa słyszalne w historii.',
  pojecie: 'Zjawiska, Anomalie, osobliwości i pojęcia świata przedstawionego.',
  tozsamosc: 'Tożsamości, które przybierają Grzesznicy — każda na osobnej stronie, przy swoim Grzeszniku.',
  ego: 'Przebudzenia Grzeszników — podstawowe E.G.O, po jednym na Grzesznika, z głosem, którym mówią w walce. Czym E.G.O jest w ogóle, opisuje <a href="#/pojecie/ego">karta pojęcia</a>.',
  przeciwnik: 'Wszyscy, z którymi Grzesznicy stanęli do walki, każdy na osobnej stronie: kim jest, jak walczy i gdzie go spotkali. Istoty z filii L Corp. mają <a href="#/anomalie">własny dział</a>.',
  anomalia: 'Anomalie z dawnych filii L Corp., Światów Lustrzanych i wypraw; obok nich — ludzie, których wstrząs odmienia w Zniekształcenie. Czym różnią się te zjawiska, mówią Faust i Meursault. <a href="#/pojecie/anomalie">Anomalie</a> i <a href="#/pojecie/znieksztalcenie">Zniekształcenia</a>.'
};

const POLA_FILTRU = {
  epizod: [{ pole: 'rozdzial', etykieta: 'Rozdział', zEncji: true }, { pole: 'rodzaj', etykieta: 'Rodzaj' }],
  scena: [{ pole: 'epizod', etykieta: 'Epizod', zEncji: true }],
  watek: [{ pole: 'rodzaj_watku', etykieta: 'Charakter' }, { pole: 'stan', etykieta: 'Stan' }],
  postac: [{ pole: 'rola', etykieta: 'Rola' }, { pole: 'frakcja', etykieta: 'Frakcja', zEncji: true }],
  frakcja: [{ pole: 'rodzaj', etykieta: 'Rodzaj' }, { pole: 'dzielnica', etykieta: 'Dzielnica', zEncji: true }],
  dzielnica: [{ pole: 'rodzaj', etykieta: 'Skala' }],
  miejsce: [{ pole: 'dzielnica', etykieta: 'Dzielnica', zEncji: true }, { pole: 'frakcja', etykieta: 'Frakcja', zEncji: true }],
  kontekst: [{ pole: 'rodzaj', etykieta: 'Rodzaj dzieła' }],
  pojecie: [{ pole: 'rodzaj', etykieta: 'Kategoria' }],
  tozsamosc: [{ pole: 'grzesznik', etykieta: 'Grzesznik', zEncji: true }, { pole: 'frakcje', etykieta: 'Organizacja', zEncji: true }, { pole: 'przypisanie', etykieta: 'Przypisanie' }],
  ego: [{ pole: 'typ_ego', etykieta: 'Typ' }, { pole: 'grzesznik', etykieta: 'Grzesznik', zEncji: true }, { pole: 'przypisanie', etykieta: 'Przypisanie' }],
  przeciwnik: [{ pole: 'frakcje', etykieta: 'Frakcja', zEncji: true }],
};

function numerGrzesznika(slug) {
  const g = dajDane().strony[slug];
  return g?.numer_grzesznika ?? 999;
}

function sortujListe(typ, elementy) {
  return [...elementy].sort((a, b) => {
    // Tożsamości i E.G.O idą w kolejności Grzeszników, a w obrębie jednego Grzesznika — po `kolejnosc`.
    if ((typ === 'tozsamosc' || typ === 'ego') && a.grzesznik !== b.grzesznik) {
      return numerGrzesznika(a.grzesznik) - numerGrzesznika(b.grzesznik);
    }
    if (typ === 'ego' && a.grzesznik === b.grzesznik) {
      return (a.kolejnosc ?? 0) - (b.kolejnosc ?? 0);
    }
    if (typ === 'scena') return (a.kolejnosc ?? 0) - (b.kolejnosc ?? 0);
    if (typ === 'rozdzial') return (a.numer ?? 0) - (b.numer ?? 0);
    if (typ === 'epizod') {
      const rA = dajDane().strony[a.rozdzial]?.numer ?? 0;
      const rB = dajDane().strony[b.rozdzial]?.numer ?? 0;
      return rA - rB || (a.kolejnosc ?? 0) - (b.kolejnosc ?? 0);
    }
    if (typ === 'postac' && (a.numer_grzesznika !== undefined || b.numer_grzesznika !== undefined)) {
      const nA = a.numer_grzesznika ?? 999;
      const nB = b.numer_grzesznika ?? 999;
      if (nA !== nB) return nA - nB;
    }
    if (typ === 'dzielnica' && (a.numer_dzielnicy !== undefined || b.numer_dzielnicy !== undefined)) {
      const nA = a.numer_dzielnicy ?? 999;
      const nB = b.numer_dzielnicy ?? 999;
      if (nA !== nB) return nA - nB;
    }
    return String(a.tytul).localeCompare(String(b.tytul), 'pl');
  });
}

/**
 * Kolejność przypisań na pasku filtra: Standard (podstawa, dostępna od początku) przed
 * sezonami, a sezony po numerze. Wszystko inne — na końcu, alfabetycznie.
 */
function porownajPrzypisanie(a, b) {
  const ranga = (w) => {
    const t = String(w);
    if (t === 'Standard') return [0, 0, t];
    const m = t.match(/^Season\s+(\d+)/);
    if (m) return [1, Number(m[1]), t];
    return [2, 0, t];
  };
  const [ga, na, ta] = ranga(a);
  const [gb, nb, tb] = ranga(b);
  return ga - gb || na - nb || ta.localeCompare(tb, 'pl');
}

function pasekFiltrow(typ, wszystkie, zapytanie) {
  const definicje = POLA_FILTRU[typ] ?? [];
  if (definicje.length === 0 || wszystkie.length < 2) return '';
  const dane = dajDane();
  const grupyHtml = [];

  for (const { pole, etykieta, zEncji } of definicje) {
    const wartosci = pole === 'typ_ego' ? TYPY_EGO : [...new Set(wszystkie.flatMap((s) => {
      const w = s[pole];
      return Array.isArray(w) ? w : [w];
    }).filter(Boolean))]
      .sort((a, b) => {
        if (pole === 'przypisanie') return porownajPrzypisanie(a, b);
        // Grzesznicy w kolejności z karty, nie alfabetycznie — tak jak w dziale Grzeszników.
        if (pole === 'grzesznik') return numerGrzesznika(a) - numerGrzesznika(b);
        return String(a).localeCompare(String(b), 'pl');
      });
    // Przypisanie pokazujemy nawet przy jednej wartości: filtr, który znika, wygląda jak brak filtra.
    if (wartosci.length < 2 && pole !== 'przypisanie') continue;
    const aktywna = zapytanie[pole] ?? '';
    const adresFiltra = (wybor) => {
      const parametry = ['ego', 'tozsamosc'].includes(typ) ? { ...zapytanie } : {};
      if (wybor) parametry[pole] = wybor;
      else delete parametry[pole];
      const query = Object.entries(parametry).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&');
      return escapeHtml(hrefListy(typ) + (query ? `?${query}` : ''));
    };
    const linkWszystkie = adresFiltra('');
    const przyciski = [
      `<a class="filtr-przycisk${aktywna === '' ? ' aktywny' : ''}" href="${linkWszystkie}">wszystkie</a>`,
      ...wartosci.map((w) => {
        const podpis = zEncji ? (dane.strony[w]?.tytul ?? w) : nazwaRodzaju(w);
        const href = adresFiltra(w);
        return `<a class="filtr-przycisk${aktywna === String(w) ? ' aktywny' : ''}" href="${href}">${escapeHtml(podpis)}</a>`;
      }),
    ].join(' ');
    grupyHtml.push(`<div class="filtr-wiersz"><span class="filtr-etykieta">${escapeHtml(etykieta)}:</span> ${przyciski}</div>`);
  }
  return grupyHtml.length > 0 ? `<nav class="filtry" aria-label="Zawężanie listy">${grupyHtml.join('')}</nav>` : '';
}

function podtytulKarty(strona) {
  const dane = dajDane();
  const czesci = [];
  if (strona.numer_grzesznika !== undefined) czesci.push(`Grzesznik nr ${strona.numer_grzesznika}`);
  if (strona.typ === 'tozsamosc' && dane.strony[strona.grzesznik]) czesci.push(dane.strony[strona.grzesznik].tytul);
  if (strona.typ === 'tozsamosc' && strona.przypisanie) czesci.push(strona.przypisanie);
  if (strona.typ === 'ego' && dane.strony[strona.grzesznik]) czesci.push(dane.strony[strona.grzesznik].tytul);
  if (strona.typ === 'ego') czesci.push(`Typ: ${strona.typ_ego}`);
  if (strona.typ === 'ego' && strona.przypisanie) czesci.push(strona.przypisanie);
  if (strona.rola) czesci.push(nazwaRodzaju(strona.rola));
  if (strona.rodzaj) czesci.push(nazwaRodzaju(strona.rodzaj));
  if (strona.rodzaj_watku) czesci.push(nazwaRodzaju(strona.rodzaj_watku));
  if (strona.stan) czesci.push(nazwaRodzaju(strona.stan));
  if (strona.skrot) czesci.push(strona.skrot);
  if (strona.numer_dzielnicy !== undefined) czesci.push(`Dzielnica ${strona.numer_dzielnicy}`);
  if (strona.frakcja && dane.strony[strona.frakcja]) czesci.push(dane.strony[strona.frakcja].tytul);
  if (strona.dzielnica && dane.strony[strona.dzielnica]) czesci.push(dane.strony[strona.dzielnica].tytul);
  if (strona.dzielo) czesci.push(strona.dzielo);
  if (strona.autor) czesci.push(strona.autor);
  if (strona.epizod && dane.strony[strona.epizod]) czesci.push(dane.strony[strona.epizod].tytul);
  if (strona.rozdzial && dane.strony[strona.rozdzial]) czesci.push(dane.strony[strona.rozdzial].tytul);
  return czesci.join(' · ');
}

/** Listy Przeciwników i Anomalii grupowane po rozdziałach (ADR 0031). */
const GRUPOWANE_PO_ROZDZIALACH = new Set(['przeciwnik', 'anomalia']);

/**
 * Grupuje karty przeciwników/anomalii po rozdziałach, w których walczyły
 * (`starcia[].rozdzial` z zestawień, ADR 0010/0026). Karta w kilku rozdziałach
 * pokazuje się w każdym z nich; karta bez starcia ląduje w grupie „Poza rozdziałami”.
 */
function grupujPoRozdzialach(elementy) {
  const dane = dajDane();
  const grupy = new Map();
  const dorzuc = (klucz, s) => {
    if (!grupy.has(klucz)) grupy.set(klucz, []);
    const lista = grupy.get(klucz);
    if (!lista.some((x) => x.slug === s.slug)) lista.push(s);
  };
  for (const s of elementy) {
    const rozdzialy = [...new Set((s.starcia ?? []).map((st) => st.rozdzial).filter(Boolean))];
    if (rozdzialy.length === 0) {
      dorzuc(null, s);
      continue;
    }
    for (const r of rozdzialy) dorzuc(r, s);
  }
  return [...grupy.entries()].sort((a, b) => {
    if (a[0] === null) return 1;
    if (b[0] === null) return -1;
    const nA = dane.strony[a[0]]?.numer ?? Number.MAX_SAFE_INTEGER;
    const nB = dane.strony[b[0]]?.numer ?? Number.MAX_SAFE_INTEGER;
    return nA - nB;
  });
}

function kartyHtml(lista) {
  return `<ul class="siatka-kart">
    ${lista.map((s) => {
      const meta = podtytulKarty(s);
      const opis = s.streszczenie || '';
      return `<li class="karta-encji boks">
        <div class="karta-naglowek">
          ${s.typ === 'scena' && s.numer_sceny ? `<span class="scena-nr">${escapeHtml(s.numer_sceny)}</span>` : ''}<a class="karta-tytul" href="${hrefDlaSlug(s.slug, s.typ)}">${escapeHtml(s.tytul)}</a>
        </div>
        ${meta ? `<p class="meta">${escapeHtml(meta)}</p>` : ''}
        ${opis ? `<p class="karta-opis">${escapeHtml(opis)}</p>` : ''}
      </li>`;
    }).join('\n    ')}
  </ul>`;
}

function grupyRozdzialowHtml(elementy) {
  const dane = dajDane();
  return grupujPoRozdzialach(elementy).map(([slugRozdzialu, lista]) => {
    const r = slugRozdzialu ? dane.strony[slugRozdzialu] : null;
    const tytul = r
      ? `${r.oznaczenie ? `<span class="rozdzial-oznaczenie">${escapeHtml(r.oznaczenie)}</span> ` : ''}<strong>${escapeHtml(r.tytul)}</strong>`
      : '<strong>Poza rozdziałami</strong>';
    const linkRozdzialu = r ? `<a class="grupa-listy-link" href="${hrefDlaSlug(r.slug, 'rozdzial')}">karta rozdziału</a>` : '';
    return `<details class="grupa-listy">
      <summary><span class="grupa-listy-tytul">${tytul}</span> <span class="meta">(${lista.length})</span>${linkRozdzialu}</summary>
      ${kartyHtml(lista)}
    </details>`;
  }).join('\n');
}

export function renderLista(typ, zapytanie = {}) {
  if ('tagi_karty' in zapytanie) {
    zapytanie = { ...zapytanie };
    delete zapytanie.tagi_karty;
  }
  if (zapytanie.przypisanie) {
    zapytanie = { ...zapytanie, przypisanie: nazwaPrzypisania(zapytanie.przypisanie) };
  }
  // Grzesznicy mają własny dział (ADR 0023) — lista postaci pokazuje pozostałych.
  const wszystkie = sortujListe(typ, stronyTypu(typ).filter((s) => !czyGrzesznik(s)));
  const przefiltrowane = wszystkie.filter((s) => {
    for (const [k, v] of Object.entries(zapytanie)) {
      if (!v) continue;
      const wart = s[k];
      if (Array.isArray(wart)) {
        if (!wart.includes(v)) return false;
      } else if (String(wart ?? '') !== String(v)) {
        return false;
      }
    }
    return true;
  });

  const odm = NAZWY_TYPU[typ]?.o ?? ['pozycja', 'pozycje', 'pozycji'];
  const naglowek = naglowekStrony({
    tytul: nazwaTypu(typ, true),
    opis: OPISY_LIST[typ] ?? '',
    meta: `${przefiltrowane.length} ${odmiana(przefiltrowane.length, odm)}`,
    sciezka: okruszki([{ etykieta: nazwaTypu(typ, true) }]),
  });

  if (wszystkie.length === 0) {
    return `${naglowek}${stanPusty('Ten dział jest jeszcze pusty.', 'Wypełni się wraz z kolejnymi wydarzeniami opowieści.')}`;
  }

  const filtry = pasekFiltrow(typ, wszystkie, zapytanie);

  if (przefiltrowane.length === 0) {
    return `${naglowek}${filtry}${stanPusty('Nic nie pasuje do wybranego zawężenia.', `<a href="${hrefListy(typ)}">Pokaż wszystkie</a>`)}`;
  }

  const tresc = GRUPOWANE_PO_ROZDZIALACH.has(typ) ? grupyRozdzialowHtml(przefiltrowane) : kartyHtml(przefiltrowane);

  return `${naglowek}${filtry}${tresc}`;
}

export function renderHipotezy(zapytanie = {}) {
  const wszystkie = wszystkieHipotezy();
  const progi = progiHipotez();
  const progFiltr = zapytanie.prog ?? '';

  // LIFO — ten sam porządek co „Otwarte interpretacje” na stronie głównej: od najnowszych
  // kart (data zmiany pliku, remis rozstrzyga późniejsza scena; sortujHipotezyLifo w data.js).
  const przefiltrowane = sortujHipotezyLifo(wszystkie.filter((h) => {
    if (!progFiltr) return true;
    const prog = PROGI_PEWNOSCI.find((p) => h.pewnosc >= p.od);
    return prog?.id === progFiltr;
  }));

  const naglowek = naglowekStrony({
    tytul: 'Interpretacje i przypuszczenia',
    opis: 'Próby odczytania niedopowiedzianych wątków, motywacji i symboli — oparte wyłącznie na tym, co już wybrzmiało, wraz z jawnym szacunkiem pewności.',
    meta: `${przefiltrowane.length} ${odmiana(przefiltrowane.length, ['interpretacja', 'interpretacje', 'interpretacji'])}`,
    sciezka: okruszki([{ etykieta: 'Interpretacje' }]),
  });

  const filtry = `<nav class="filtry" aria-label="Pewność interpretacji">
    <div class="filtr-wiersz">
      <span class="filtr-etykieta">Pewność:</span>
      <a class="filtr-przycisk${progFiltr === '' ? ' aktywny' : ''}" href="#/hipotezy">wszystkie (${wszystkie.length})</a>
      <a class="filtr-przycisk${progFiltr === 'wysoka' ? ' aktywny' : ''}" href="#/hipotezy?prog=wysoka">wysoka 80–100% (${progi.wysoka})</a>
      <a class="filtr-przycisk${progFiltr === 'srednia' ? ' aktywny' : ''}" href="#/hipotezy?prog=srednia">średnia 50–79% (${progi.srednia})</a>
      <a class="filtr-przycisk${progFiltr === 'niska' ? ' aktywny' : ''}" href="#/hipotezy?prog=niska">niska 1–49% (${progi.niska})</a>
    </div>
  </nav>`;

  if (przefiltrowane.length === 0) {
    return `${naglowek}${filtry}${stanPusty('Brak interpretacji w wybranym przedziale pewności.', '<a href="#/hipotezy">Pokaż wszystkie</a>')}`;
  }

  const lista = `<ul class="lista-hipotez">
    ${przefiltrowane.map((h) => `<li class="boks karta-hipotezy">
      <div class="hipoteza-wiersz">
        <a class="karta-tytul" href="${hrefKotwicy(h.slug, h.typ, h.kotwica, h.podstrona)}">${escapeHtml(h.pytanie || h.sekcja)}</a>
        ${badgePewnosci(h.pewnosc)}
      </div>
      <p class="meta">${escapeHtml(nazwaTypu(h.typ))}: <a href="${hrefDlaSlug(h.slug, h.typ)}">${escapeHtml(h.tytulStrony)}</a> · sekcja „${escapeHtml(h.sekcja)}”</p>
    </li>`).join('\n    ')}
  </ul>`;

  return `${naglowek}${filtry}${lista}`;
}

export function renderTagi() {
  const tagi = dajDane().tagi ?? {};
  const klucze = Object.keys(tagi).sort((a, b) => (tagi[b].length - tagi[a].length) || a.localeCompare(b, 'pl'));
  const naglowek = naglowekStrony({
    tytul: 'Motywy przewodnie',
    opis: 'Powracające obrazy, tematy i tropy łączące sceny, postacie oraz literackie echa.',
    meta: `${klucze.length} ${odmiana(klucze.length, ['motyw', 'motywy', 'motywów'])}`,
    sciezka: okruszki([{ etykieta: 'Motywy' }]),
  });

  if (klucze.length === 0) {
    return `${naglowek}${stanPusty('Brak oznaczonych motywów.')}`;
  }

  return `${naglowek}<section class="boks"><ul class="chipy chipy-duze">
    ${klucze.map((t) => `<li><a class="chip chip-tag" href="#/tag/${encodeURIComponent(t)}">#${escapeHtml(t)} <span class="meta">(${tagi[t].length})</span></a></li>`).join('\n    ')}
  </ul></section>`;
}

export function renderTag(tag) {
  const dane = dajDane();
  const slugi = dane.tagi?.[tag] ?? [];
  const strony = slugi.map((s) => dane.strony[s]).filter(Boolean);
  const naglowek = naglowekStrony({
    tytul: `Motyw: #${tag}`,
    meta: `${strony.length} ${odmiana(strony.length, ['karta', 'karty', 'kart'])}`,
    sciezka: okruszki([{ etykieta: 'Motywy', href: '#/tagi' }, { etykieta: `#${tag}` }]),
  });

  if (strony.length === 0) {
    return `${naglowek}${stanPusty('Żadna karta nie nosi tego motywu.', '<a href="#/tagi">Wszystkie motywy</a>')}`;
  }

  return `${naglowek}<section class="boks"><ul class="chipy">
    ${strony.map((s) => `<li>${chipTypu(s.slug, s.typ, s.tytul)}</li>`).join('\n    ')}
  </ul></section>`;
}
