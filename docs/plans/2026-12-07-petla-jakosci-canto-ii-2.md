# Roadmap Pętli Jakości — Canto II i Tożsamości Grzeszników, runda druga

**Cel:** przeczytać materiał dostaw Canto II (archiwa 055–113), archiwa encyklopedii i archiwa dodatkowych Tożsamości, a następnie stronę po stronie ocenić, co w kronice jest, co jest tylko w archiwum, co jest niepełne i czego w ogóle nie ma. Uzupełnić braki.

**Czym to się różni od poprzedniej rundy:** tamta runda szła kwerendą powiązań i porównaniem węzłów — mechanicznie. Ta runda czyta archiwa i karty i pyta o sens: czego opowieść uczy o świecie, a czego czytelnik kroniki z jej kart się nie dowie.

**Granica wiedzy:** `rozgrywka/postep.json` bez zmian (`ostatnia_scena: kontrola`). Tylko archiwa już rozegrane. Zero spoilerów z dalszych Cantos; archiwa 114–118 (Canto III) służą wyłącznie kontroli spójności tego, co już na kartach jest.

## Zasady pracy w tej rundzie

1. **Najpierw czytanie, potem pisanie.** Każdy etap zaczyna się od przeczytania archiwów w całości, nie od grepa po słowach kluczowych.
2. **Notatka z lektury na bieżąco.** Braki trafiają do `docs/audits/2026-12-07-audyt-petla-2-<etap>.md` w chwili zauważenia, nie na końcu.
3. **Poprawka albo cisza.** Pozycję albo uzupełniam, albo zapisuję jako świadomie pominiętą z powodem (brak podstawy w dostawie, granica spoilerów, limit długości).
4. **Jedna porcja = jedna brama.** `npm test && npm run zapis && npm run build`, commit, push.

## Etapy

- [x] **Etap 0** — roadmapa, aktualizacja PR, baseline (długości, kwerendy).
- [x] **Etap 1 — encyklopedie (067, 070, 073, 076, 079, 082, 083, 089, 090).** Dziewięć krótkich archiwów, które są *głosem firmy* o świecie: Miasto i Gniazda, Skrzydła, L Corp., Złote Gałęzie, Anomalie, E.G.O, Enkefalina, Fikserzy, Stowarzyszenia i biura. Sprawdzić, czy każde zdanie znalazło miejsce na karcie i czy karty nie mówią więcej, niż encyklopedia. Uzupełnić karty pojęć i relacje między nimi.
- [x] **Etap 2 — Canto II 2-1 do 2-5 (055, 057, 060, 062, 065 + przeciwnicy 058, 063, 066).** Kasyno, lombard, pierwsze wejście, Tingtangowie, Dział Sprzątania. Kto wchodzi do kroniki, czego się dowiadujemy o J Corp. i o zasadach kasyna.
- [x] **Etap 3 — Canto II 2-6 do 2-12 (068, 071, 074, 077, 080, 084 + przeciwnicy i wskazówki).** Wnętrze kasyna, piętra, gry, kopalnia pod kasynem.
- [x] **Etap 4 — Canto II 2-13 do 2-18 (087, 091, 094 + przeciwnicy).** Finał kasyna, lodowy zamek, przeszłość Rodion.
- [x] **Etap 5 — finał 2-19 (097, 100, 103, 107, 110, 112, 113 + przeciwnicy 098, 101, 104, 105, 108).** Duplikaty rozdzielić od nowych faktów; piosenka 111.
- [x] **Etap 6 — dodatkowe Tożsamości (093, 096, 099, 102, 106, 109, 119) i LCB Tożsamości z zakresu (056, 059, 061, 064).** Karty Tożsamości: co z archiwum nie weszło na kartę.
- [x] **Etap 7 — konteksty literackie i kulturowe.** Echa w archiwach Canto II bez karty kontekstu; istniejące karty kontekstów bez pokrycia w archiwum.
- [x] **Etap 8 — najsłabsze encje.** Strony o najniższym wypełnieniu limitu i najpłytszym opracowaniu w zakresie Canto II; uzupełnienie.
- [x] **Etap 9 — kontrola końcowa i raport dla właściciela.**

## Postęp

- **Etap 0** — notatka z lektury `docs/audits/2026-12-07-audyt-petla-2-0.md`: 20 luk rozpisanych, 12 wybranych do naprawy.
- **Etap 1** — sześć kart pojęć uzupełnionych (Skrzydła, Miasto i Gniazda, L Corp., Anomalie, Fikserzy, Stowarzyszenia i biura). Commit `fca070f`.
- **Etap 2** — reguły stołu w `kasyno-najwyzsze-pietro`, „Czwartka przy stole” w trzech kartach frakcji, poprawiona hipoteza o Habanero i Rzeźnikach. Commit `272a90e`.
- **Etap 3** — Dystrykt 25 w karcie Rodion (luka I zamknięta), różnica wersu pieśni w `epizody/filia-j-03`. Commit `9a7aca6`.
- **Etap 4** — Filia J-03 pod kasynem w `miejsca/filie-l-corp`, sprostowanie o „Wergu” w karcie Vergiliusa. Commit `0f0edc0`.
- **Etap 5** — zlecenie N Corp. dla Jurodiwych (nowa sekcja w karcie frakcji), spalone pieniądze, pytanie Vergiliusa, warunek „kiedy wolno mi będzie się ogrzać” w karcie Rodion, cel Limbus Company w finale, poprawiony błąd w cytacie pieśni i sprostowane „jeden wers” → „jedno słowo”. Notatka: `docs/audits/2026-12-07-audyt-petla-2-5.md`.
- **Etap 9** — kontrola końcowa: `npm test` 78/78, `npm run zapis` 174/174, `npm run build` 364,6 KB; raport dla właściciela: `docs/audits/2026-12-07-raport-petla-jakosci-2.md`.
- **Etap 8** — pięć najsłabszych kart w zakresie: trzy poziomy kasyna, podziemia kasyna i Black Card. Notatka: `docs/audits/2026-12-07-audyt-petla-2-8.md`.
- **Etap 7** — siedem kart kontekstów zyskuje brakujące echa Canto II: znamię Kaina w *Demianie*, sąd, którego nie ma (*Don Kichot*), rzeź jako dzieło (*Obraz piekła*), pakt jako zapis (*Faust*), jurodiwy, któremu płacą, sprzeciw przewodnika (*Boska komedia*) i „cały pęk” (*Złota gałąź*). Notatka: `docs/audits/2026-12-07-audyt-petla-2-7.md`.
- **Etap 6** — R Corp. w kartach Skrzydeł, pięć Tożsamości dopisanych do życiorysów Grzeszników, druga Sekcja Seven, „tamta sprawa” w Biurze Trzonowiec, Księga zemsty jako rejestr, sąd w karcie Średniego Młota. Notatka: `docs/audits/2026-12-07-audyt-petla-2-6.md`.
