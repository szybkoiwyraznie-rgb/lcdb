/**
 * Podstrona etapów rozdziału (ADR 0046): `#/rozdzial/<slug>/etapy`.
 *
 * Walki z archiwów przeciwników (`rozgrywka/zapisy/…-przeciwnicy.md`) w porządku dostaw.
 * Etap i scena to dwie różne rzeczy: tu jest tylko etap i jego walki, bez odsyłaczy do scen.
 * Nazwa przeciwnika prowadzi do jego karty, gdy karta istnieje.
 */

import { escapeHtml } from './markdown.js';
import { hrefDlaSlug, hrefEtapow } from './links.js';
import { dajDane, dajStrone } from './data.js';
import { naglowekStrony, okruszki, ukladDwuKolumn, kolumnaBoczna, stanPusty } from './render.js';

function nazwaPrzeciwnika(p) {
  const tekst = escapeHtml(p.nazwa);
  return p.slug && p.typ ? `<a href="${hrefDlaSlug(p.slug, p.typ)}">${tekst}</a>` : tekst;
}

function walkaHtml(walka, tytulEtapu) {
  // Tytuł walki pokazujemy, gdy różni się od tytułu etapu (np. „Plac obrzędów” w etapie 3-22).
  const tytul = walka.tytul && walka.tytul !== tytulEtapu ? `<strong>${escapeHtml(walka.tytul)}</strong>` : '';
  return `<li class="walka">
    ${tytul ? `<p>${tytul}</p>` : ''}
    <ul class="chipy">${walka.przeciwnicy.map((p) => `<li>${nazwaPrzeciwnika(p)}</li>`).join('')}</ul>
  </li>`;
}

export function renderEtapyRozdzialu(slug) {
  const rozdzial = dajStrone(slug);
  if (!rozdzial || rozdzial.typ !== 'rozdzial') {
    return stanPusty('Nie ma takiego rozdziału.', '<a href="#/rozdzialy">Rozdziały</a>');
  }
  const href = hrefDlaSlug(slug, 'rozdzial');
  const etapy = dajDane().etapy?.[slug] ?? [];
  const tytulRozdzialu = rozdzial.oznaczenie ? `${rozdzial.oznaczenie}: ${rozdzial.tytul}` : rozdzial.tytul;

  const naglowek = naglowekStrony({
    tytul: `Etapy: ${tytulRozdzialu}`,
    sciezka: okruszki([
      { etykieta: 'Rozdziały', href: '#/rozdzialy' },
      { etykieta: rozdzial.tytul, href },
      { etykieta: 'Etapy' },
    ]),
  });

  if (etapy.length === 0) {
    return `${naglowek}${stanPusty('Ten rozdział nie ma zestawienia przeciwników.')}`;
  }

  const tresc = etapy.map((e) => `<section class="boks etap" id="etap-${escapeHtml(e.numer)}">
    <h2>Etap ${escapeHtml(e.numer)}${e.tytul ? ` · ${escapeHtml(e.tytul)}` : ''}</h2>
    <ol class="lista-walk">${e.walki.map((w) => walkaHtml(w, e.tytul)).join('\n')}</ol>
  </section>`).join('\n');

  const boczna = kolumnaBoczna([
    {
      tytul: 'Etapy',
      html: `<ul class="lista-kotwic">${etapy.map((e) => `<li><a href="${hrefEtapow(slug)}#etap-${escapeHtml(e.numer)}">Etap ${escapeHtml(e.numer)}</a></li>`).join('')}</ul>`,
    },
    { tytul: 'Rozdział', html: `<p><a href="${href}">${escapeHtml(rozdzial.tytul)}</a></p>` },
  ], 'Etapy rozdziału');

  return `${naglowek}${ukladDwuKolumn(`<div class="etapy-rozdzialu">\n${tresc}\n</div>`, boczna)}`;
}
