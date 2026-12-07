# Roadmap Pętli Jakości — Canto II i dodatkowe Tożsamości

**Cel:** porównać całe rozegrane Canto II oraz dostawy dodatkowych Tożsamości Grzeszników z istniejącymi kartami, znaleźć treści obecne tylko w archiwach, brakujące konteksty literackie i najsłabsze encje, a następnie uzupełnić potwierdzone luki.

**Granica wiedzy:** `rozgrywka/postep.json` pozostaje bez zmian (`ostatnia_scena: kontrola`). Analizujemy wyłącznie dostawy istniejące w `rozgrywka/zapisy/`; nie otwieramy archiwów nierozegranych części z Dysku. Tekstów archiwalnych nie redagujemy. Każdy cytat i każde opracowanie muszą pozostać w zgodzie z archiwum i obowiązującymi ADR/LESSONS.

## Zakres źródeł

- Canto II: archiwa opowieści i zestawienia przeciwników od 055 do 113, w tym osobne archiwum wskazówek i piosenka finałowa.
- Dodatkowe Tożsamości: archiwa 093, 096, 099, 102, 106 i 109; do kontroli kompletności katalogu również najnowsza dodatkowa Tożsamość z archiwum 119. Tożsamości LCB Grzeszników są sprawdzane w zakresie, w jakim ich karty zawierają odniesienia do Canto II.
- Powiązane karty: sceny, epizody, rozdział, postacie, miejsca, dzielnice, frakcje, wątki, pojęcia, anomalie/przeciwnicy, Tożsamości i konteksty literackie.

## Etapy i commity

1. **Inwentaryzacja i kryteria audytu** — zbudować pełny rejestr archiwum → obecna karta/karty → rodzaj kontroli, policzyć sceny i dodatkowe Tożsamości, odnotować baseline jakości oraz kandydatów do głębszego przeglądu. Semantyczne braki, konteksty i werdykty rozstrzygać w etapach 2–7. Commit: roadmapa i matryca źródeł.
2. **Canto II, etapy 2-1–2-5** — porównać archiwa 055–066 ze scenami, kartami encji, wiedzą i pytaniami; uzupełnić wykryte braki. Commit po zamknięciu kwerendy.
3. **Canto II, etapy 2-6–2-12** — analogiczny przegląd archiwów 068–086 (w tym wskazówki), domknięcie relacji i luk. Commit po zamknięciu kwerendy.
4. **Canto II, etapy 2-13–2-18** — przegląd archiwów 087–096 (w tym Tożsamości Yi Sanga i Faust) oraz kart; uzupełnienie braków. Commit po zamknięciu kwerendy.
5. **Finał Canto II, 2-19 i kontynuacje** — przegląd archiwów 097–113 (w tym dodatkowe Tożsamości Don Quixote, Ryōshū, Meursault i Hong Lu, piosenka i powtarzane dostawy); rozdzielić duplikaty od nowych faktów, uzupełnić braki. Commit po zamknięciu kwerendy.
6. **Konteksty literackie i kulturowe** — zebrać wszystkie jawne echa z archiwów 055–113 i kart, przypisać je do istniejących kontekstów; wskazać braki i uzupełnić tylko fakty potrzebne do zrozumienia rozegranych scen, ze źródłem wymaganym przez ADR 0005/0011. Commit po weryfikacji cytowań i granicy spoilerów.
7. **Najsłabsze encje i dodatkowe Tożsamości** — ocenić karty według kompletności danych, głębi opracowania, związku z rozegranymi scenami, relacji i źródeł; naprawić wszystkie uzasadnione braki z audytowanego zakresu, priorytetowo Tożsamości dodatkowe. Commit po domknięciu kwerendy.
8. **Kontrola końcowa i raport** — ponownie wykonać porównanie całego zakresu, `npm test`, `npm run zapis`, build powłoki i jednoplikowy, raport długości oraz kwerendy DONE; zapisać raport końcowy z liczbami kart/archiwów, zmianami, nierozstrzygniętymi pozycjami i propozycjami dalszych działań. Ostatni commit i push.

Po każdym etapie: `npm test && npm run zapis && npm run build`; dla zmian treści także kwerenda powiązań ADR 0033 z ręcznym przeglądem sąsiedztwa tematycznego. Commit etapu jest natychmiast wypychany na `arena/9a3fdbd7-lcdb`. Nie wdrażać funkcji silnika ani nie zmieniać `postep.json`.

## Postęp

- [x] Etap 0 — roadmapa startowa i zakres ustalone.
- [x] Etap 1 — inwentaryzacja i baseline jakości (`docs/audits/2026-12-07-inwentaryzacja-canto-ii.md`); semantyczny audyt w etapach 2–7.
- [x] Etap 2 — Canto II 2-1–2-5 (`docs/audits/2026-12-07-audyt-canto-ii-etap-2.md`); źródłowo doprecyzowano, że „tamto” z lombardu nie zostało zidentyfikowane wprost jako Moc Życzeń.
- [x] Etap 3 — Canto II 2-6–2-12.
- [x] Etap 4 — Canto II 2-13–2-18 (`docs/audits/2026-12-07-audyt-canto-ii-etapy-3-4.md`).
- [x] Etap 5 — finał Canto II 2-19 (`docs/audits/2026-12-07-kwerenda-etap-5.md`, 38/38): kontekst piniaty, korekta karty Zbrodni i kary, poziom kopalni w `coraz-zimniej`.
- [x] Etap 6 — konteksty literackie i kulturowe (`docs/audits/2026-12-07-kwerenda-etap-6.md`, 14/14): źródło Don Kichota, kontekst sublimacji w psychologii, opracowanie pieśni końcowej, jawne granice narracyjne.
- [x] Etap 7 — najsłabsze encje i Tożsamości (`docs/audits/2026-12-07-kwerenda-etap-7.md`, 17/17): pogłębienie Tożsamości Ryōshū i analiz najkrótszych scen finału.
- [x] Etap 8 — kontrola końcowa i raport (`docs/audits/2026-12-07-audyt-pr-11.md`, pomysły 5d w `docs/audits/2026-12-07-audyt-canto-ii-etapy-3-4.md`).
