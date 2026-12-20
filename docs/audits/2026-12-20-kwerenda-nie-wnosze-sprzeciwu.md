# Kwerenda powiązań po dostawie (2026-12-20)

Zakres zmian: `od 20939b5` · zmienione karty: `jurodiwi`, `nie-wnosze-sprzeciwu` · głębokość: 1 (ADR 0033).

Werdykt na **każdym** węźle wypełnia znamiona DONE dostawy. Węzły z hipotezami wymagają jawnej decyzji:
aktualizacja (z `interpretacje:` wg ADR 0007) albo „bez zmian — dostawa nic nie zmienia w tym temacie”.

- [x] `jurodiwi` — frakcja, dystans 0 (zmiana)
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `nie-wnosze-sprzeciwu` — scena, dystans 0 (zmiana)
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `dystrykt-10` — dzielnica, dystans 1 (↳ jurodiwi)

- [x] `dystrykt-25` — dzielnica, dystans 1 (↳ jurodiwi)

- [x] `zaulki` — dzielnica, dystans 1 (↳ jurodiwi)
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `doskonal-plan` — epizod, dystans 1 (↳ jurodiwi)

- [x] `filia-j-03` — epizod, dystans 1 (↳ jurodiwi)
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `zwyciezca` — epizod, dystans 1 (↳ nie-wnosze-sprzeciwu)

- [x] `limbus-company` — frakcja, dystans 1 (↳ nie-wnosze-sprzeciwu)
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `los-mariachis` — frakcja, dystans 1 (↳ nie-wnosze-sprzeciwu)
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `jurodiwy` — kontekst, dystans 1 (↳ jurodiwi)
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `kasyno-najwyzsze-pietro` — miejsce, dystans 1 (↳ nie-wnosze-sprzeciwu)

- [x] `dante` — postac, dystans 1 (↳ nie-wnosze-sprzeciwu)
    - hipoteza pewnosc=40: „Czy utrata pamięci Dantego jest ceną kontraktu, a nie tylko skutkiem zegarowej głowy?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `gregor` — postac, dystans 1 (↳ nie-wnosze-sprzeciwu)
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `hermann` — postac, dystans 1 (↳ jurodiwi)
    - hipoteza pewnosc=80: „Czy mówiąc o prezencie, Hermann wraca do piętnastych urodzin Gregora?”
    - hipoteza pewnosc=75: „Czy Hermann zajmowała stanowisko dyrektorskie w dawnym G Corp.?”
    - hipoteza pewnosc=40: „Czy wyprawa Hermann dowiedziała się o Grzesznikach, zanim ich zobaczyła?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `meursault` — postac, dystans 1 (↳ jurodiwi)

- [x] `rodion` — postac, dystans 1 (↳ jurodiwi)
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `sonya` — postac, dystans 1 (↳ jurodiwi)
    - hipoteza pewnosc=30: „Czy Jurodiwi wiedzą o zleceniu Hermann dla Sonyi?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `wlasciciel-lombardu` — postac, dystans 1 (↳ jurodiwi)

- [x] `polujacy-na-zlote-galezie` — watek, dystans 1 (↳ jurodiwi)
    - hipoteza pewnosc=85: „Co znaczy „cały pęk” Gałęzi?”
    - hipoteza pewnosc=55: „Czy Hermann wie o zegarze Dantego?”
    - hipoteza pewnosc=65: „Czy N Corp. wysłało ludzi właśnie po Gałąź?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `przeszlosc-rodion` — watek, dystans 1 (↳ jurodiwi)
    - hipoteza pewnosc=95: „Co łączyło Rodion z Jurodiwymi i dlaczego ucina rozmowę na ich temat?”
    - ostatnia interpretacje: 2026-12-06 18:50

- [x] `skarb-u-kresu-piekla` — watek, dystans 1 (↳ nie-wnosze-sprzeciwu)
    - hipoteza pewnosc=70: „Czy skarb, który według Vergiliusa „u kresu Piekła czeka”, to gałąź?”
    - hipoteza pewnosc=85: „Czy gałąź, którą przewodnik kazał zdobyć Dantemu, to Złote Gałęzie z filii L Corp.?”
    - hipoteza pewnosc=75: „Dlaczego w lodzie widać właśnie sąsiadów Rodion?”
    - ostatnia interpretacje: 2026-12-12 23:59

## Werdykty

- `jurodiwi`: doprecyzowano sekcję „Gdzie działa” i podlinkowano Zaułki oraz Dystrykt 10. Archiwum 060 wiąże wzmiankę o Jurodiwych z rozmową o prawach Zaułków J Corp.; archiwum 094 potwierdza, że Rodion pamięta tamtejszą prasę. Wniosek nie wychodzi poza te zapisy.
- `nie-wnosze-sprzeciwu`: analiza porządkuje już znane reakcje na wynik i zmianę znaczenia słowa „przyjaciele”; wszystkie twierdzenia są w archiwum 094. Nowych przesłanek fabularnych nie dodano.
- Hipotezy bez zmian — nowa redakcja nie wnosi nowych poszlak: `dante` (cena utraty pamięci), `hermann` (prezent dla Gregora, dawne stanowisko, wiedza o Grzesznikach), `sonya` (wiedza Jurodiwych o zleceniu), `polujacy-na-zlote-galezie` (pęk Gałęzi, zegar Dantego, cel N Corp.), `przeszlosc-rodion` (jej relacja z Jurodiwymi), `skarb-u-kresu-piekla` (tożsamość skarbu i sąsiedzi Rodion w lodzie). Zachowano dotychczasowe treści i pewności.
- Bez zmian, bo przeredagowanie analizy nie dodaje nowych faktów: `dystrykt-10`, `dystrykt-25`, `zaulki`, `doskonal-plan`, `filia-j-03`, `zwyciezca`, `limbus-company`, `los-mariachis`, `jurodiwy`, `kasyno-najwyzsze-pietro`, `gregor`, `meursault`, `rodion`, `wlasciciel-lombardu`. Powiązania i istniejące opracowania pozostają zgodne z cytowanymi scenami.
