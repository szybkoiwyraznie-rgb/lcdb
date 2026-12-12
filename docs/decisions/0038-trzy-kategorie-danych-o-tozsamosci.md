# 0038. Trzy kategorie danych o Tożsamości: ciosy, odzywki, fabuła Tożsamości

Status: przyjęta (2026-12-10)

## Kontekst

Materiał o Tożsamości przychodzi w trzech różnych rodzajach i każdy mówi co innego:

- **(a) ciosy specjalne i dane liczbowe** — nazwy umiejętności, obrony, zdolności stałych, a obok nich tabele: HP, szybkość, moc bazowa, moc monety, progi Przełamania;
- **(b) odzywki (chat lines)** — kwestie wypowiadane przez Tożsamość w sytuacjach z ekranu gry: powitania o porze dnia, rozmowy po synchronizacji, okrzyki w walce, słowa po zwycięstwie i w porażce. Pokazują charakter, upodobania i tryb życia danej wersji postaci;
- **(c) fabuła Tożsamości** — fragment narracji z konkretnego momentu w życiu tej wersji postaci, często z własną scenką i mówiącymi postaciami obok (np. Yi Sang uczący kolegę z Sekcji, Faust dowodząca ochroną z terminala).

Do tej pory (c) nie miała własnej decyzji. Skutek był realny: fabuła Tożsamości Faust i Yi Sanga z LC_3_22 trafiła do `content/sceny/` jako sceny Canto III — z numerami `3-22b` i `3-20b`, wpisem w `sceny:` epizodu i w `postep.json`. Właściciel wychwycił błąd: „Wstawiłeś historię Tożsamości Faust do fabuły Canto III. Jaki to ma związek???”. Nie było to zaniedbanie jednej dostawy — brak reguły sprawiał, że granica była nieczytelna także przy przeglądzie.

Wcześniej tę samą granicę naruszył materiał z LC_3_20/3_21: archiwum etapów zawierało wyłącznie fabułę Tożsamości Yi Sanga, bez ani jednego zdania fabuły Canto.

## Decyzja

1. **Trzy kategorie, trzy miejsca.** Karta Tożsamości (`content/tozsamosci/<slug>.md`) ma trzy sekcje i każda kategoria ląduje w swojej:
   - (a) → `## Opis`, jako nazwy ciosów i obrony opisane słowami, bez tabel;
   - (b) → `## Słowa`, jako kwestie pogrupowane według sytuacji w języku świata;
   - (c) → `## Historia`, jako blok `{{dostawa` + `:::zapis` z dosłownym fragmentem archiwum.

2. **Dane liczbowe są pomijane — świadomie.** Rzadkość, sezon, grzech, rezonans, słowa kluczowe, statusy, HP, szybkość, odporności, progi Przełamania, moc bazowa i monety, poziomy ataku, cele i data aktualizacji nie wchodzą na żadną kartę (ADR 0013 p. 3, ADR 0019 p. 7). Z kategorii (a) bierzemy **wyłącznie nazwy** i to, co o postaci mówią — nigdy rachunki walki.

3. **Fabuła Tożsamości nie jest sceną.** Nie trafia do `content/sceny/`, nie dostaje numeru etapu, nie wchodzi do `sceny:` epizodu ani do `postep.json`. Nie zmienia biegu opowieści: to, co robi Faust w Świecie Lustrzanym, nie wydarzyło się w Canto III. Sceną jest tylko to, co dzieje się w autobusie i na trasie wyprawy.

4. **Archiwum historii scalamy z archiwum Tożsamości.** Jeden plik `…-<tożsamość>-tozsamosc.md` zawiera i dane Tożsamości, i fabułę na końcu (wzorzec: wpis 119, Heathcliff). Osobny plik `…-historia.md` jest dopuszczalny tylko wtedy, gdy karta go wskaże w polu `zapis:` — w przeciwnym razie `npm run zapis` zgłasza archiwum poza scenami. Pole `zapis:` musi wskazywać plik z końcówką `-tozsamosc.md` (ADR 0022 p. 2).

5. **Nagłówek historii w archiwum.** Fabuła Tożsamości zaczyna się w archiwum nagłówkiem `## <Tożsamość>: historia <postać>` i ten nagłówek zostaje wewnątrz `:::zapis` na karcie — `podzielNaSekcje` ignoruje nagłówki wewnątrz bloku, a brama wierności wymaga dosłowności.

6. **Kolejność sekcji.** `## Opis` → `## Słowa` → `## Historia`. Opis mówi, kim jest ta wersja; Słowa dają jej głos; Historia pokazuje ją w działaniu.

7. **Tożsamość bazowa LCB nie ma Historii.** Karty `lcb-grzesznik-*` opisują wersję z autobusu i nie mają osobnej odzywki ani fabuły w archiwum — brak sekcji `## Historia` jest tam poprawny, nie jest luką.

## Konsekwencje

- Z `content/sceny/` usunięto `historia-faust` i `historia-yi-sanga`; treść przeniesiono do sekcji `## Historia` odpowiednich kart Tożsamości, archiwa scalono (167, 162).
- `postep.json` wraca do ostatniej prawdziwej sceny (`filia-k-02`), a `kolejnosc` scen jest przenumerowana bez dziur.
- Nowy materiał o Tożsamości dzielimy **przed** zapisem: najpierw sprawdzamy, czy blok zawiera fabułę Canto (wtedy osobna scena), czy tylko materiał Tożsamości (wtedy karta).
- Audyt pokrycia: każda karta z sekcją `## Historia` musi mieć w `zapis:` archiwum, które tę historię zawiera.
