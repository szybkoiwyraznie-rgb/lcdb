/**
 * Testy integralności całej kroniki: graf encji, granica fabuły, wierność zapisu,
 * kompletność źródeł kwerend, render wszystkich stron, kotwice wewnętrzne i historia interpretacji.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { wczytajStrony, wczytajZapisy } from '../tools/content-loader.mjs';
import { zbudujDane } from '../tools/build.mjs';
import { parsujHash } from '../src/lcdb/router.js';
import { wyrenderujWidok } from '../src/lcdb/main.js';
import { hrefDlaSlug, hrefListy, hrefPodrozy } from '../src/lcdb/links.js';
import { rozdzialyPostaci } from '../src/lcdb/render-podroz.js';
import { powiazaniaStrony } from '../src/lcdb/data.js';
import { kolumnaBocznaEncji } from '../src/lcdb/render-encja.js';
import { TYPY_STRON, nazwaPrzypisania, odsylaczeStrony } from '../src/lcdb/registry.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function przygotujPelneDane() {
  const wynik = zbudujDane({ root: ROOT });
  const dane = structuredClone(wynik.indeks);
  for (const [slug, s] of Object.entries(dane.strony)) {
    Object.assign(s, wynik.cialaStron[slug] ?? {});
    s.tekst = wynik.tekstyStron[slug] ?? '';
  }
  dane.coNowegoDziennik = wynik.coNowegoDziennik;
  globalThis.LCDB_DATA = dane;
  return { wynik, dane };
}

test('zbudujDane przechodzi bez ani jednego naruszenia niezmienników kroniki', () => {
  const { wynik, dane } = przygotujPelneDane();
  assert.deepEqual(wynik.problemy, []);
  assert.ok(Object.keys(dane.strony).length >= TYPY_STRON.length, `kronika ma reprezentację wszystkich ${TYPY_STRON.length} typów stron`);
  for (const typ of TYPY_STRON) {
    assert.ok(dane.statystyki[typ] >= 1, `każdy dział ma co najmniej jedną kartę (brak dla: ${typ})`);
  }
});

test('powiązania odpowiadają grafowi w obu kierunkach, bez kolizji z tagiem i rodzajem', () => {
  const { dane } = przygotujPelneDane();
  const oczekiwane = new Map(Object.keys(dane.strony).map((slug) => [slug, new Set()]));
  for (const s of Object.values(dane.strony)) {
    for (const cel of odsylaczeStrony(s)) {
      oczekiwane.get(s.slug).add(cel);
      oczekiwane.get(cel).add(s.slug);
    }
  }
  for (const [slug, cele] of oczekiwane) {
    const grupy = powiazaniaStrony(slug);
    const widoczne = Object.values(grupy).flat().map((s) => s.slug);
    assert.deepEqual(widoczne.sort(), [...cele].sort(), slug);
    if (grupy.ego.length) {
      const html = kolumnaBocznaEncji(dane.strony[slug], '');
      for (const ego of grupy.ego) {
        assert.ok(html.includes(`href="${hrefDlaSlug(ego.slug, 'ego')}"`), `${slug} → ${ego.slug}`);
      }
    }
  }
});

test('wszystkie trasy i wszystkie kotwice wewnętrzne rozwiązują się do istniejących elementów', () => {
  const { dane } = przygotujPelneDane();

  const podstronyPodrozy = Object.values(dane.strony)
    .filter((s) => s.typ === 'postac')
    .flatMap((s) => rozdzialyPostaci(s).rozdzialy.map(({ rozdzial }) => hrefPodrozy(s.slug, rozdzial.slug)));
  const stronyArchiwum = (dane.coNowegoDziennik?.archiwum ?? []).map((a) => `#/co-nowego/archiwum/${a.numer}`);

  const adresy = new Set([
    '#/', '#/chronologia', '#/rozdzialy', '#/grzesznicy', '#/hipotezy', '#/tagi', '#/szukaj', '#/co-nowego', '#/o-bazie',
    ...TYPY_STRON.map((t) => hrefListy(t)),
    ...Object.values(dane.strony).map((s) => hrefDlaSlug(s.slug, s.typ)),
    ...podstronyPodrozy,
    ...stronyArchiwum,
    ...Object.keys(dane.tagi).map((t) => `#/tag/${encodeURIComponent(t)}`),
  ]);

  const cacheHtml = new Map();
  const dajHtml = (trasaBezKotwicy) => {
    if (!cacheHtml.has(trasaBezKotwicy)) {
      const dop = parsujHash(trasaBezKotwicy);
      assert.notEqual(dop.nazwa, '404', `trasa ${trasaBezKotwicy} nie może dawać 404`);
      cacheHtml.set(trasaBezKotwicy, wyrenderujWidok(dop));
    }
    return cacheHtml.get(trasaBezKotwicy);
  };

  for (const adres of adresy) {
    const html = dajHtml(adres);
    assert.ok(html.length > 40, `pusty render dla ${adres}`);
    assert.doesNotMatch(html, /class="martwy-link"/, `martwy wikilink na ${adres}`);
    assert.doesNotMatch(html, /\{\{(?:dostawa|opracowanie|kwerenda|model|zrodlo)\b/, `niewyrenderowany znacznik {{…}} na ${adres}`);
    assert.doesNotMatch(html, /:::zapis/, `niewyrenderowany blok :::zapis na ${adres}`);

    // Sprawdzamy wszystkie linki wewnętrzne #/... wyemitowane w HTML-u
    for (const m of html.matchAll(/href="(#\/[^"]+)"/g)) {
      const pelnyHref = m[1].replaceAll('&amp;', '&');
      const dop = parsujHash(pelnyHref);
      assert.notEqual(dop.nazwa, '404', `link ${pelnyHref} na stronie ${adres} prowadzi do 404`);
      const bazaTrasy = '#' + pelnyHref.slice(1).split('#')[0];
      const docelowyHtml = dajHtml(bazaTrasy);
      if (dop.kotwica) {
        assert.ok(
          docelowyHtml.includes(`id="${dop.kotwica}"`),
          `link ${pelnyHref} na ${adres} wskazuje brakującą kotwicę id="${dop.kotwica}"`,
        );
      }
    }
  }
});

test('Tożsamości zachowują przypisanie z katalogu z uwzględnieniem spolszczeń', () => {
  const zapisy = wczytajZapisy({ root: ROOT });
  for (const t of wczytajStrony({ root: ROOT })) {
    if (t.typ !== 'tozsamosc') continue;
    const zapis = zapisy.get(t.zapis) ?? '';
    // Starsze zestawienia zbiorcze nie mają osobnego wiersza pod nagłówkiem pliku.
    const nazwa = zapis.match(/^### [^\n]+\r?\n(Standard|Season [^\r\n]+|Walpurgisnacht [^\r\n]+)\r?\n/)?.[1]?.split('·')[0].trim();
    if (t.slug === 'fikser-warsztatu-rozany-klucz-meursault') assert.equal(nazwa, 'Season 2: Reminiscence');
    if (nazwa) assert.equal(t.przypisanie, nazwaPrzypisania(nazwa), t.slug);
  }
});

test('tytuł Tożsamości nie zawiera rzadkości ani podpisu Grzesznika z nagłówka katalogu (ADR 0022 p. 7)', () => {
  const zapisy = wczytajZapisy({ root: ROOT });
  for (const t of wczytajStrony({ root: ROOT })) {
    if (t.typ !== 'tozsamosc') continue;
    // Rzadkość (0/00/000) i „— Grzesznik” zostają w archiwum; na karcie tylko nazwa własna.
    assert.ok(!/^\d/.test(t.tytul ?? ''), `${t.slug}: tytuł zaczyna się od rzadkości („${t.tytul}”)`);
    assert.ok(!/ — /.test(t.tytul ?? ''), `${t.slug}: tytuł zawiera podpis „— Grzesznik” („${t.tytul}”)`);
    const zapis = zapisy.get(t.zapis) ?? '';
    const naglowki = [...zapis.matchAll(/^### \d+ ([^\n—]+?) — [^\n]+$/gm)].map((m) => m[1].trim());
    if (naglowki.length === 1) {
      // Katalog raz pisze „LCB Grzesznik”, raz „Grzesznik LCB” — porównujemy zbiór słów, nie kolejność.
      const slowa = (x) => x.split(/\s+/).sort().join(' ');
      assert.equal(slowa(t.tytul), slowa(naglowki[0]), `${t.slug}: tytuł różni się od nazwy w nagłówku katalogu („${naglowki[0]}”)`);
    }
  }
});

test('Tożsamość z organizacją w slugu deklaruje tę organizację w frakcjach (filtr listy)', () => {
  const { dane } = przygotujPelneDane();
  const frakcje = Object.values(dane.strony).filter((s) => s.typ === 'frakcja').map((f) => f.slug);
  // Slug typu `poludniowa-sekcja-4-stowarzyszenia-zwei-faust` mówi, do kogo Tożsamość należy.
  // Bez tego pola filtr listy Tożsamości po organizacji ją pomija, choć karta frakcji ją wymienia.
  const brak = [];
  for (const t of Object.values(dane.strony)) {
    if (t.typ !== 'tozsamosc') continue;
    // Pomijamy „lcb-grzesznik-*”: to Tożsamość domyślna, a karta LCB nie wymienia swoich Tożsamości (konwencja).
    if (/^lcb-grzesznik-/.test(t.slug)) continue;
    const deklarowane = new Set(t.frakcje ?? []);
    for (const f of frakcje) {
      const rdzen = f.replace(/^stowarzyszenie-/, '').replace(/^biuro-/, '');
      if (rdzen.length < 4) continue;
      if (t.slug.includes(rdzen) && !deklarowane.has(f)) brak.push(`${t.slug} → brak frakcji ${f}`);
    }
  }
  assert.deepEqual(brak, []);
});

test('każda Tożsamość deklaruje frakcję, która wymienia ją na swojej karcie', () => {
  const { dane } = przygotujPelneDane();
  const frakcje = new Set(Object.values(dane.strony).filter((s) => s.typ === 'frakcja').map((f) => f.slug));
  // Wiki w treści renderują się jako <a class="wikilink" data-slug="…">; tekstyStron ma już zdjęte znaczniki,
  // więc szukamy w HTML-u kart frakcji.
  const htmlKarty = (slug) => {
    const strona = dane.strony[slug] ?? {};
    const czesci = strona.boksy ?? strona.sekcje ?? [];
    return czesci.map((b) => b.html ?? '').join(' ');
  };
  const brak = [];
  for (const t of Object.values(dane.strony)) {
    if (t.typ !== 'tozsamosc') continue;
    for (const slugFrakcji of t.frakcje ?? []) {
      if (!frakcje.has(slugFrakcji)) continue; // martwy slug łapie build
      const html = htmlKarty(slugFrakcji);
      // Wiki renderują się jako <a href="#/<typ>/<slug>">; typ bierzemy z indeksu strony docelowej.
      const typ = dane.strony[t.slug]?.typ;
      const href = hrefDlaSlug(t.slug, typ);
      if (!html.includes(`href="${href}"`)) brak.push(`${t.slug} → ${slugFrakcji}`);
    }
  }
  assert.deepEqual(brak, []);
});

test('wpisy historii interpretacji z polem poprzednio są widoczne na wyrenderowanej karcie', () => {
  const { dane } = przygotujPelneDane();
  const zRewizja = Object.values(dane.strony).filter(
    (s) => Array.isArray(s.interpretacje) && s.interpretacje.some((w) => w.poprzednio),
  );
  // Prawdziwa kronika nie ma rewizji przed drugą sceną, więc nie wymuszamy ich liczby —
  // renderer bloku „Poprzednia wersja” ma osobny test jednostkowy w test/silnik.test.js.
  for (const s of zRewizja) {
    const html = wyrenderujWidok(parsujHash(hrefDlaSlug(s.slug, s.typ)));
    assert.match(html, /class="historia-interpretacji"/, `${s.slug}: brak bloku Poprzednia wersja w HTML`);
  }
});

test('części tytułowe (.naglowek-strony i .hero) wykorzystują pełną szerokość kontenera bez zwężania w ch/px', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src', 'lcdb', 'style.css'), 'utf8');
  for (const selektor of ['\\.wstep', '\\.hero-opis', '\\.hero-szukaj']) {
    const blok = css.match(new RegExp(`${selektor}[^{]*\\{([^}]*)\\}`));
    assert.ok(blok, `brak reguły CSS dla ${selektor}`);
    assert.doesNotMatch(
      blok[1],
      /max-width:\s*\d+(?:ch|px|rem)/,
      `${selektor} nie może mieć sztucznego ograniczenia max-width zwężającego nagłówek do połowy strony`,
    );
  }
});
