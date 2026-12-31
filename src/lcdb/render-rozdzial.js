/**
 * Widoki rozdziałów (`#/rozdzialy`, `#/rozdzial/:slug`). Epizodu nie ma (ADR 0045):
 * sceny leżą bezpośrednio w rozdziale, a przeciwnicy i Anomalie wynikają z zestawień.
 */

import { escapeHtml } from './markdown.js';
import { hrefDlaSlug, hrefEtapow } from './links.js';
import { dajDane, dajStrone, listaRozdzialow, scenyRozdzialu } from './data.js';
import {
  naglowekStrony, okruszki, stanPusty, ukladDwuKolumn, kolumnaBoczna,
  chipTypu, odmiana, nazwaRodzaju, historiaInterpretacjiHtml,
} from './render.js';
import { generatorIdBoksow, spisBoksowHtml } from './spis-boksow.js';

function listaScen(sceny) {
  if (sceny.length === 0) {
    return '<p class="pusto">W tym rozdziale nie opowiedziano jeszcze żadnej sceny.</p>';
  }
  return `<ol class="lista-scen-zrodlowa">
    ${sceny.map((s) => `<li>
      <span class="scena-nr">${escapeHtml(s.numer_sceny ?? String(s.kolejnosc))}</span>
      <div>
        <a href="${hrefDlaSlug(s.slug, 'scena')}"><strong>${escapeHtml(s.tytul)}</strong></a>
        ${s.streszczenie ? `<p class="meta">${escapeHtml(s.streszczenie)}</p>` : ''}
      </div>
    </li>`).join('\n    ')}
  </ol>`;
}

function renderujBoksy(strona, dajId, spisPozycji) {
  const boksy = (strona.boksy ?? []);
  if (boksy.length === 0) return '';
  return boksy.map((b) => {
    const id = b.tytul ? dajId(b.tytul) : null;
    if (id && b.tytul) spisPozycji.push({ id, tytul: b.tytul });
    return `<section class="boks"${id ? ` id="${escapeHtml(id)}"` : ''}>
      ${b.tytul ? `<h2>${escapeHtml(b.tytul)}</h2>` : ''}
      ${b.html}
      ${b.tytul ? historiaInterpretacjiHtml(strona, b.tytul) : ''}
    </section>`;
  }).join('\n');
}

export function renderRozdzial(slug) {
  const rozdzial = dajStrone(slug);
  if (!rozdzial || rozdzial.typ !== 'rozdzial') {
    return stanPusty('Nie ma takiego rozdziału.', '<a href="#/rozdzialy">Rozdziały</a>');
  }

  const sceny = scenyRozdzialu(rozdzial.slug);
  const nastepny = rozdzial.nastepny ? dajStrone(rozdzial.nastepny) : null;
  const dzielnice = (rozdzial.dzielnice ?? []).map((k) => dajDane().strony[k]).filter(Boolean);
  const href = hrefDlaSlug(rozdzial.slug, 'rozdzial');

  const naglowek = naglowekStrony({
    tytul: rozdzial.oznaczenie ? `${rozdzial.oznaczenie}: ${rozdzial.tytul}` : rozdzial.tytul,
    meta: [
      rozdzial.tytul_kr ? `<span lang="ko">${escapeHtml(rozdzial.tytul_kr)}</span>` : '',
      rozdzial.tytul_en ? escapeHtml(rozdzial.tytul_en) : '',
      rozdzial.tytul_oboczny ? `<span class="tytul-oboczny">${escapeHtml(String(rozdzial.tytul_oboczny))}</span>` : '',
      rozdzial.rodzaj_rozdzialu ? nazwaRodzaju(rozdzial.rodzaj_rozdzialu) : '',
      rozdzial.czas_akcji ? `czas wydarzeń: ${escapeHtml(rozdzial.czas_akcji)}` : '',
      dzielnice.length > 0
        ? dzielnice.map((k) => `<a href="${hrefDlaSlug(k.slug, 'dzielnica')}">${escapeHtml(k.tytul)}</a>`).join(', ')
        : '',
    ].filter(Boolean).join(' · '),
    sciezka: okruszki([{ etykieta: 'Rozdziały', href: '#/rozdzialy' }, { etykieta: rozdzial.tytul }]),
  });

  const stopka = nastepny
    ? `<p class="sekcja-stopka">Następny rozdział: <a href="${hrefDlaSlug(nastepny.slug, 'rozdzial')}">${escapeHtml(nastepny.tytul)}</a></p>`
    : '';

  const dajId = generatorIdBoksow();
  const spisPozycji = [];
  const boksyHtml = renderujBoksy(rozdzial, dajId, spisPozycji);
  // Etapy i walki z archiwów przeciwników — osobna podstrona (ADR 0046), tu tylko odsyłacz.
  const etapyRozdzialu = dajDane().etapy?.[rozdzial.slug] ?? [];
  let etapyHtml = '';
  if (etapyRozdzialu.length > 0) {
    const idEtapow = dajId('Etapy i walki');
    const walki = etapyRozdzialu.reduce((n, e) => n + e.walki.length, 0);
    spisPozycji.push({ id: idEtapow, tytul: 'Etapy i walki' });
    etapyHtml = `<section class="boks" id="${escapeHtml(idEtapow)}">
  <h2>Etapy i walki</h2>
  <p>${etapyRozdzialu.length} ${odmiana(etapyRozdzialu.length, ['etap', 'etapy', 'etapów'])} · ${walki} ${odmiana(walki, ['walka', 'walki', 'walk'])} z przeciwnikami, w kolejności dostaw.</p>
  <p><a href="${hrefEtapow(rozdzial.slug)}">Etapy rozdziału →</a></p>
</section>`;
  }
  const idScen = dajId('Sceny po kolei');
  spisPozycji.push({ id: idScen, tytul: 'Sceny po kolei' });

  const tresc = `${boksyHtml}
${etapyHtml}
<section class="boks" id="${escapeHtml(idScen)}">
  <h2>Sceny po kolei</h2>
  ${listaScen(sceny)}
  ${stopka}
</section>`;

  const spis = spisBoksowHtml(spisPozycji, href);
  return `${naglowek}${ukladDwuKolumn(tresc, kolumnaBocznaRozdzialu(rozdzial, spis))}`;
}

function kolumnaBocznaRozdzialu(rozdzial, spisBoksow) {
  const dane = dajDane();
  const grupy = [];
  const dodaj = (tytul, pole) => {
    const wartosc = rozdzial[pole];
    const slugi = Array.isArray(wartosc) ? wartosc : (wartosc ? [wartosc] : []);
    const strony = slugi.map((s) => dane.strony[s]).filter(Boolean);
    if (strony.length === 0) return;
    grupy.push({
      tytul,
      html: `<ul class="chipy">${strony.map((s) => `<li>${chipTypu(s.slug, s.typ, s.tytul, '')}</li>`).join('')}</ul>`,
    });
  };
  dodaj('Dzielnice', 'dzielnice');
  dodaj('Miejsca', 'miejsca');
  dodaj('Frakcje', 'frakcje');
  dodaj('Postacie', 'postacie');
  // Przeciwnicy oraz Anomalie i Zniekształcenia rozdziału: wyliczone przez build z zestawień (pole `rozdzialy` karty, ADR 0026, 0045).
  for (const [typ, tytul] of [['przeciwnik', 'Przeciwnicy'], ['anomalia', 'Anomalie i Zniekształcenia']]) {
    const karty = Object.values(dane.strony)
      .filter((s) => s.typ === typ && (s.rozdzialy ?? []).includes(rozdzial.slug))
      .sort((a, b) => String(a.tytul).localeCompare(String(b.tytul), 'pl'));
    if (karty.length === 0) continue;
    grupy.push({
      tytul,
      html: `<ul class="chipy">${karty.map((s) => `<li>${chipTypu(s.slug, s.typ, s.tytul, '')}</li>`).join('')}</ul>`,
    });
  }
  dodaj('Wątki', 'watki');
  dodaj('Konteksty', 'konteksty');
  dodaj('Pojęcia', 'pojecia');
  return kolumnaBoczna(grupy, 'Kontekst rozdziału', { spisBoksow });
}

export function renderRozdzialy() {
  const rozdzialy = listaRozdzialow();
  const naglowek = naglowekStrony({
    tytul: 'Rozdziały podróży',
    opis: 'Prolog, kolejne Pieśni, interludia i krótkie opowieści w porządku, w jakim prowadzą przez Miasto.',
    meta: `${rozdzialy.length} ${odmiana(rozdzialy.length, ['rozdział', 'rozdziały', 'rozdziałów'])}`,
    sciezka: okruszki([{ etykieta: 'Rozdziały' }]),
  });

  if (rozdzialy.length === 0) {
    return `${naglowek}${stanPusty('Nie ma jeszcze żadnego rozdziału.', 'Pierwszy rozdział otwiera się wraz z pierwszą sceną.')}`;
  }

  return `${naglowek}<ol class="lista-rozdzialow-rozwinieta">
    ${rozdzialy.map((r) => {
      const scen = scenyRozdzialu(r.slug).length;
      const dzielnice = (r.dzielnice ?? []).map((k) => dajDane().strony[k]).filter(Boolean);
      return `<li class="rozdzial-karta boks">
        <a class="rozdzial-tytul" href="${hrefDlaSlug(r.slug, 'rozdzial')}">
          ${r.oznaczenie ? `<span class="rozdzial-oznaczenie">${escapeHtml(r.oznaczenie)}</span> ` : ''}${escapeHtml(r.tytul)}
        </a>
        ${r.tytul_oboczny ? `<span class="tytul-oboczny"> · ${escapeHtml(String(r.tytul_oboczny))}</span>` : ''}
        <p class="meta">${[
          r.rodzaj_rozdzialu ? nazwaRodzaju(r.rodzaj_rozdzialu) : '',
          r.czas_akcji ? escapeHtml(r.czas_akcji) : '',
          dzielnice.map((k) => escapeHtml(k.tytul)).join(' · '),
          `${scen} ${odmiana(scen, ['scena', 'sceny', 'scen'])}`,
        ].filter(Boolean).join(' · ')}</p>
        ${r.streszczenie ? `<p>${escapeHtml(r.streszczenie)}</p>` : ''}
      </li>`;
    }).join('\n    ')}
  </ol>`;
}
