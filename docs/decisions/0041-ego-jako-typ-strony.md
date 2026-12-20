# 0041. E.G.O jako typ strony: dwanaście Przebudzeń z własnymi kartami

Status: przyjęta (2026-12-12)

## Kontekst

Dostawa `LC_3_22k` przyniosła dwanaście podstawowych E.G.O — po jednym na Grzesznika. Każde ma nazwę, rzadkość, kwestie Aktywacji i Wyzwolenia, Przebudzenie z tabelą ulepszeń i Pasywkę. W kronice istniało dotąd tylko pojęcie ogólne (`content/pojecia/ego.md`) i jeden E.G.O w anomalię opisanej jako przeciwnik; same Przebudzenia nie miały gdzie mieszkać.

Właściciel zdecydował (2026-12-12), że E.G.O mają dostać własny dział i osobne karty **na wzór Tożsamości**: adres `#/ego/<slug>`, kafel na stronie Grzesznika, pozycja „E.G.O” w nawigacji obok „Tożsamości”. Archiwum dostawy — decyzja delegowana („jak uważasz”) — przyjęto jako osobne `…-ego.md` z bramą dosłowności, tak jak archiwa Tożsamości.

## Decyzja

1. **Nowy typ strony `ego`** w katalogu `content/ego/`. Slugi globalne jak przy każdym typie; trasa listy `#/ego`, trasa karty `#/ego/<slug>` (ADR 0003, 0004).
2. **Osobne archiwum `…-ego.md`** (ADR 0016–0019). Blok rozpoznaje znacznik `--- EGOs ---`; dwanaście kart w jednym bloku dostaje rdzeń `ego-podstawowe`, jedna karta — slug swojej nazwy.
3. **Szkielet karty: `## Opis`, `## Kwestie`.** `Opis` mówi, czym jest Przebudzenie i co mówi o Grzeszniku, wymienia nazwy Przebudzenia i Pasywki w prozie. `Kwestie` cytuje dosłownie wiersze `Aktywacja E.G.O`, `Wyzwolenie E.G.O` i `E.G.O w szale` w bloku `:::zapis`.
4. **Brama dosłowności.** Na karcie muszą pojawić się: imię E.G.O, imię Grzesznika z podpisu `*Podstawowe E.G.O <X>*` (albo `*Podstawowy Sprzęt E.G.O <X>*`, gdy katalog tak podpisuje) oraz nazwy `#### Przebudzenie:` i `#### Pasywka:`. Kwestie muszą być cytowane w `## Kwestie` — brak nazwy albo niecytowana kwestia zatrzymuje build.
5. **Pola wymagane:** `grzesznik` (postać z rolą `grzesznik`), `kolejnosc` (całkowita ≥ 1, porządek na stronie Grzesznika), `zapis` (`…-ego.md`), `przypisanie` (dosłownie jak katalog, ADR 0039). `streszczenie` jest opcjonalne. Grzech Przebudzenia zostaje w archiwum — karta mówi o nim słowami, bez etykiety katalogu (ADR 0012).
6. **Tabela Przebudzenia nie wchodzi do prozy.** Wiersze ulepszeń, moce, monety i „od ulepszenia” zostają w archiwum; karta mówi o nich słowami (jak wygląda cios, czym płaci Grzesznik, co robi Pasywka), bez liczb i bez nazw parametrów walki.
7. **Pasek Grzesznika rośnie o rząd E.G.O.** Na stronie Grzesznika dochodzi sekcja „E.G.O” z kafelkami, a pasek pokazuje je obok Tożsamości — aktywne E.G.O jest wyróżnione, tak jak aktywna Tożsamość. Pozycja `#/ego` stoi w MENU w grupie „Ludzie”, obok `#/tozsamosci`.

## Konsekwencje

- Dwanaście nowych kart i jedna nowa gałąź nawigacji (17 → 18 pozycji MENU); test `strona główna nie ma górnej belki…` pilnuje pełnego zestawu.
- `SCHEMAT_DANYCH.md` dokumentuje typ 3.12 i katalog `content/ego/`; test dokumentacji porównuje pola z kodem, więc nowe pole musi tam trafić tego samego dnia.
- Karta Grzesznika i lista E.G.O muszą się zgadzać: `kolejnosc` decyduje o kolejności kafelków, a brama `sprawdzSzkieletGrzesznika` nie wymaga nowej sekcji — E.G.O jest dodatkiem, nie obowiązkowym punktem szkieletu.
- Pojęcie `ego` (`rodzaj: ego`) zostaje bez zmian; „ego” jako typ strony i „ego” jako rodzaj pojęcia rozróżnia kontekst, nie osobne pole.

## Uzupełnienie 2026-12-16 — pojedynczy sprzęt (247)

Kartę bez separatora EGOs rozpoznaje także nagłówek trzeciego poziomu z podpisem `*Wyłączny Sprzęt E.G.O Yi Sanga*` bezpośrednio lub po wierszu sezonu. Sam sezon nie wystarcza. W Kwestiach obowiązuje również dosłowna Erozja E.G.O, w Opisie nazwa Erozji. Dopisek `(wersja rozszerzona)` w nagłówku zdolności nie tworzy drugiej nazwy. Filtr Grzesznika zwraca wszystkie jego E.G.O, również gdy jest ich kilka.
