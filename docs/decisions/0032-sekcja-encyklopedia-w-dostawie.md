# 0032. Sekcja ENCYKLOPEDIA w dostawie

Status: przyjęta (2026-12-02)

## Kontekst

Dostawa LC_2_5 (2026-12-02) wniosła sekcję `--- ENCYKLOPEDIA ---` z torem lore świata przedstawionego: wpis „Miasto i Gniazda” opisujący strukturę Miasta, Dystryktów i Gniazd. Wcześniejsze rodzaje archiwów (`fabula`, `wskazowki`, `piosenka`, `przeciwnicy`, `akta`, `notatki`, `tozsamosc`) nie miały miejsca na taki materiał — `rozdzielDostawe` zatrzymywał się na nieznanej sekcji i cała dostawa pozostawała niezapisana. Zgodnie z ADR 0020 nowy rodzaj materiału wymaga jawnej decyzji: reguły w `src/lcdb/dostawa.js` i niniejszego ADR.

## Decyzja

1. **`--- ENCYKLOPEDIA ---` to nowy rodzaj archiwum `encyklopedia`.** Rozpoznaje go `rozpoznajRodzajSekcji` — wyłącznie po znaczniku (sam nagłówek zawierający słowo „encyklopedia”, np. w tytule Notatek Dantego, pozostaje notatką). `KONCOWKI_ARCHIWOW` nadaje mu końcówkę `-encyklopedia`, a `rodzajArchiwum` rozpoznaje plik po nazwie — jak w ADR 0017/0021.
2. **Treść trafia na kartę pojęcia, nie na nowy typ strony.** Encyklopedia opisuje świat przedstawiony, więc materiałem kroniki jest `pojecie` (ADR 0015) z `{{dostawa}}` cytującym wiersze dosłownie i `{{opracowanie}}` opatrującym znaczeniem. Konkretną kartę wybiera redakcja — tu: `content/pojecia/miasto-i-gniazda.md` (`rodzaj: prawo`).
3. **Znacznik rodzaju to etykieta, nie treść.** `niepokryteWierszeZapisu` pomija wiersze `--- NAZWA ---`, bo nie są cytatem do umieszczenia na kartach — podobnie jak puste wiersze i nagłówki.
4. **Bramka zapisu jak dla notatek.** `tools/sprawdz-zapis.mjs` traktuje `encyklopedia` jak `akta`/`piosenka`/`notatki`: każdy wiersz archiwum (poza znacznikiem i nagłówkami) musi znaleźć się w blokach `:::zapis` kart.

## Uzupełnienie (LC_2_6, 2026-12-03)

Dostawa LC_2_6 przyniosła wpis encyklopedii **bez znacznika** — samodzielny blok `### Skrzydła` z samymi cytatami `> …`, po zestawieniu przeciwników oddzielonym zwykłym `---`. Rozpoznanie rozszerzone: blok `### Tytuł` (nie `### Etap`), którego cała treść to cytaty `> …`, też jest sekcją `encyklopedia` — dzięki temu miękka granica `---` rozdziela go od bloku przeciwników różnego rodzaju. Znacznik `--- ENCYKLOPEDIA ---` pozostaje preferowaną formą; obie formy trafiają do archiwum `…-encyklopedia.md` i na karty pojęć.

Dostawa LC_2_7 (2026-12-03) potwierdza: hasło o organizacji — `### Lobotomy Corporation` — trafia na kartę, która jest właścicielem tematu (tu: frakcja `lobotomy-corporation`), a nie na pojęcie. Liczy się właściciel tematu, nie typ strony; bramka pokrycia sprawdza wszystkie karty bez względu na typ.

Dostawa LC_2_10-11 (2026-12-04) przynosi **kilka haseł sklejonych w jednym bloku** — `### E.G.O` tuż nad `### Enkefalina`, bez znacznika i bez `---` między nimi. Blok jako całość nie rozpoznaje się jako encyklopedia (drugi nagłówek psuje regułę „samych cytatów”), więc rozdzielacz dostał ścieżkę ratunkową: sekcja `nieznany`, która składa się wyłącznie z ciągu `### Hasło` + cytatów `> …`, rozpada się na osobne sekcje `encyklopedia`, każde z własnym archiwum. Sekcje rozpoznane innym rodzajem (np. akta z wieloma blokami `###` po znaczniku) ścieżka omija.

## Konsekwencje

- `npm run dostawa -- <plik> --zapisz` zapisuje sekcje encyklopedii bez zatrzymania; archiwa lądują w `rozgrywka/zapisy/RRRR-MM-DD-NNN-<rdzeń>-encyklopedia.md`.
- Przyszły materiał encyklopedyczny = kolejne karty pojęć cytujące swoje archiwa; wybór karty pozostaje decyzją redakcji, nie automatu.
- Test w `test/silnik.test.js` pilnuje rozpoznania sekcji, proponowanej nazwy, rozpoznania po nazwie pliku i pomijania znacznika w bramce pokrycia.
