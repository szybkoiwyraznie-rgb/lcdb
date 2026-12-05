# Kwerenda powiązań po dostawie (2026-12-05)

Zakres zmian: `od ffd6e3b` · zmienione karty: `canto-ii-niekochajaca`, `fikser-biura-trzonowiec-yi-sang`, `ocalala-pracownica-lobotomy-corporation-faust`, `sredni-mlot-n-corp-don-quixote` · głębokość: 1 (ADR 0033).

Werdykt na **każdym** węźle wypełnia znamiona DONE dostawy. Węzły z hipotezami wymagają jawnej decyzji:
aktualizacja (z `interpretacje:` wg ADR 0007) albo „bez zmian — dostawa nic nie zmienia w tym temacie”.

## Decyzje przeglądu (korekta numeracji tożsamości)

- **Zakres przeglądu:** korekta meta-numeracji — usunięcie liczebników „Piąta/Trzecia/Czwarta Tożsamość” z archiwów 093/096/099 (wyjątek od nietykalności, na wyraźne polecenie właściciela), z bloków :::zapis, streszczeń i opracowań kart, z rozdziału Canto II i Co nowego; pole `kolejnosc`: Średni Młot 4→2, Ocalała pracownica 3→2, Fikser Biura Trzonowiec zostaje 2.
- **Zaktualizowano merytorycznie:** nic — dostawa niczego nie dopowiada w świecie; wszystkie hipotezy stają bez zmian, `interpretacje:` (ADR 0007) bez rewizji.
- **Konwencja (LESSONS 2.14):** liczebniki tożsamości z katalogu gry to dana meta — nie żyją w prozie, cytatach ani streszczeniach; `kolejnosc` = licznik kart tożsamości postaci (LCB Grzesznik 1, następna 2), a wg właściciela każda z trójki Yi Sang/Faust/Don Quixote ma po prostu swoją drugą tożsamość.
- **Bramki:** build 343.6 KB (58 scen, 34 postaci, 5407 powiązań), testy 76/76, bramka `zapis` ✓ dla 093/096/099.
- **Kaskada:** mapa deklaruje 15 węzłów — 4 dotknięte karty plus sąsiedzi dystansu 1.

- [x] `canto-ii-niekochajaca` — rozdzial, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (korekta numeracji): wzmianki „pokazuje czwartą jej/piątą jego Tożsamość” przeredagowane — Lustro pokazuje Średni Młot N Corp. i Fiksera Biura Trzonowiec bez liczebnika; treść merytoryczna rozdziału bez zmian.

- [x] `fikser-biura-trzonowiec-yi-sang` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (korekta numeracji): linia „> Piąta Tożsamość Yi Sanga” usunięta z archiwum i bloku :::zapis karty, streszczenie i opracowanie bez numeru; `kolejnosc` zostaje 2; bramka `zapis` ✓.

- [x] `ocalala-pracownica-lobotomy-corporation-faust` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (korekta numeracji): linia „> Trzecia Tożsamość Faust” usunięta z archiwum i bloku :::zapis karty, streszczenie i opracowanie bez numeru; `kolejnosc` 3→2 (druga karta tożsamości Fausta); bramka `zapis` ✓.

- [x] `sredni-mlot-n-corp-don-quixote` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (korekta numeracji): linia „> Czwarta Tożsamość Don Quixote” usunięta z archiwum i bloku :::zapis karty, streszczenie i opracowanie bez numeru; `kolejnosc` 4→2 (druga karta tożsamości Don Quixote); bramka `zapis` ✓.

- [x] `anomalie` — pojecie, dystans 1 (↳ ocalala-pracownica-lobotomy-corporation-faust)
  **Werdykt:** bez zmian — korekta numeracji nic nie zmienia w temacie Anomalii; hipoteza o filiach po Lobotomy Corporation (80) staje.
    - hipoteza pewnosc=80: „Czy Anomalie zostały w filiach po Lobotomy Corporation?”
    - ostatnia interpretacje: 2026-12-04 09:00

- [x] `biale-noce-i-ciemne-dni` — pojecie, dystans 1 (↳ ocalala-pracownica-lobotomy-corporation-faust)
  **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie; hipoteza o Białych Nocach i Gnieździe L (60) staje.
    - hipoteza pewnosc=60: „Czym były Białe Noce i Ciemne Dni oraz dlaczego Gniazdo L wciąż nie ma nowego Skrzydła?”

- [x] `dzierzaca` — pojecie, dystans 1 (↳ sredni-mlot-n-corp-don-quixote)
  **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie; karta Dzierżącej bez dopisku.

- [x] `fikserzy` — pojecie, dystans 1 (↳ fikser-biura-trzonowiec-yi-sang)
  **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie; hipoteza o Barwnym Fikserze i Szkarłatnym Spojrzeniu (80) staje.
    - hipoteza pewnosc=80: „Co oznacza miano Barwnego Fiksera przy przydomku Szkarłatne Spojrzenie?”

- [x] `lustro` — pojecie, dystans 1 (↳ sredni-mlot-n-corp-don-quixote)
  **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie; Lustro tylko przestało numerować Tożsamości w narracji.
    - ostatnia interpretacje: 2026-11-28 17:00

- [x] `skrzydla` — pojecie, dystans 1 (↳ fikser-biura-trzonowiec-yi-sang)
  **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie; hipoteza o Skrzydle jako wielkiej korporacji (95) staje.
    - hipoteza pewnosc=95: „Czy „Skrzydło” to miano wielkiej korporacji, takiej jak L Corp.?”
    - ostatnia interpretacje: 2026-12-03 12:00

- [x] `stowarzyszenia-i-biura` — pojecie, dystans 1 (↳ fikser-biura-trzonowiec-yi-sang)
  **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `tozsamosci` — pojecie, dystans 1 (↳ fikser-biura-trzonowiec-yi-sang)
  **Werdykt:** bez zmian — konwencja liczebników zapisana w LESSONS 2.14, karta pojęcia bez dopisku.

- [x] `don-quixote` — postac, dystans 1 (↳ sredni-mlot-n-corp-don-quixote)
  **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie; druga tożsamość Don Quixote zgodnie z konwencją.

- [x] `faust` — postac, dystans 1 (↳ ocalala-pracownica-lobotomy-corporation-faust)
  **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie; druga tożsamość Fausta zgodnie z konwencją.
    - ostatnia interpretacje: 2026-11-27 21:00

- [x] `yi-sang` — postac, dystans 1 (↳ fikser-biura-trzonowiec-yi-sang)
  **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie; hipoteza o „Jabłko jedno spadło” (30) nie dotyka numeracji i staje.
    - hipoteza pewnosc=30: „Czy „Jabłko jedno spadło” odnosi się do właśnie dopełnionego kontraktu?”
    - ostatnia interpretacje: 2026-11-27 21:00
