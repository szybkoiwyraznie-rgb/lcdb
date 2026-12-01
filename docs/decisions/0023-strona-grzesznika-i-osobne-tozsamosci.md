# 0023. Strona Grzesznika o stałym szkielecie, Tożsamości na osobnych stronach i dział „Grzesznicy”

Status: przyjęta (2026-11-28)

## Kontekst

Po LC_1_5 karty Grzeszników rosły przez dopisywanie. Każda scena dokładała nowy boks `##` z tytułem wziętym z kwestii („Po walce”, „Krew na ciuchach”, „Skrzydło nie Skrzydło”). Często był to jeden akapit albo jeden cytat. Ishmael miała już 11 boksów. Opis tego, kim jest postać, stał na górze i się starzał, a najnowsze fakty leżały w ostatnim boksie. Właściciel nazwał to „grochem z kapustą”. Przy setkach scen strona Grzesznika byłaby nie do czytania.

Pierwsza Tożsamość (ADR 0022) trafiła do karty Yi Sanga jako sekcja z 21 kwestiami. Każdy Grzesznik dostanie z czasem kilkanaście Tożsamości. Na jednej stronie byłby chaos.

Grzesznicy byli też wymieszani na liście „Postacie” z przewodnikami, Fikserami i mieszkańcami Miasta.

Właściciel wybrał:

- stały szkielet strony z „Podróżą” podzieloną na rozdziały;
- osobny dział „Grzesznicy” w menu;
- przebudowę silnika i wszystkich dwunastu stron od razu.

## Decyzja

1. **Szkielet strony Grzesznika.** Karta `postac` z `rola: grzesznik` ma tylko te sekcje `##`, tylko w tej kolejności (`SEKCJE_GRZESZNIKA`):
   1. `Portret` *(obowiązkowa)* — jedna synteza: kim jest i jak mówi. Gdy opowieść dokłada fakty, przepisujemy Portret z wpisem `interpretacje:` (ADR 0007). Nie dopisujemy nowych boksów.
   2. `Akta Grzesznika` — dosłowny cytat akt (ADR 0017) i krótkie opracowanie. Silnik pokazuje tę sekcję jako boks „Akta” razem z metryką.
   3. *(silnik)* „Tożsamości” — galeria osobnych stron Tożsamości tego Grzesznika (p. 2).
   4. `Podróż` *(obowiązkowa)* — podsekcje `### <oznaczenie rozdziału>` (`### Prolog`, `### Canto I`…) w kolejności rozdziałów. Każda podsekcja to krótka opowieść o roli postaci w tym rozdziale. Linki do scen i kluczowe słowa stoją w tekście. Pod każdą podsekcją silnik dokłada zwiniętą listę scen z udziałem postaci w tym rozdziale. Nowa scena dopisuje zdanie albo akapit do podsekcji swojego rozdziału, a nie nowy boks.
   5. `Relacje` — akapity `**[[slug|Imię]].** …`: jak postać odnosi się do innych.
   6. `Pierwowzór` — literackie źródło imienia (`{{model}}`/`{{kwerenda}}`). Pole `pierwowzor` daje jednowierszowy skrót do galerii.

   Brama `sprawdzSzkieletGrzesznika` zatrzymuje build, gdy:
   - pojawi się sekcja spoza szkieletu;
   - sekcje stoją poza kolejnością;
   - brakuje Portretu lub Podróży;
   - podsekcja Podróży nie jest oznaczeniem rozdziału albo stoi poza kolejnością;
   - blok `{{dostawa}}` stoi poza aktami. Słowa ze scen cytujemy w tekście cudzysłowem; dosłowny zapis żyje na stronie sceny.

   Obowiązek sekcji `Opis` nie dotyczy Grzeszników.
2. **Tożsamości na osobnych stronach.** Nowy typ `tozsamosc` w katalogu `content/tozsamosci/`. Pola:
   - `grzesznik` — relacja do postaci z rolą grzesznik;
   - `kolejnosc` — 1 = pierwsza Tożsamość;
   - `zapis` — archiwum `…-tozsamosc.md`;
   - `streszczenie`.

   Obowiązkowe sekcje to `Opis` (dosłowny opis, imię i nazwy ciosów w tekście) i `Słowa` (kwestie w `:::zapis`, pogrupowane w `###`). Wszystkie reguły ADR 0022 (pokrycie, nazwy, zakaz liczb i etykiet) obowiązują bez zmian. Zmienia się tylko miejsce: strona Tożsamości zamiast sekcji na karcie Grzesznika. Brama pokrycia liczy cytaty ze wszystkich kart innych niż sceny, więc działa bez zmian. Pierwsza strona to `lcb-grzesznik-yi-sang`.
3. **Dział „Grzesznicy”.** Pozycja menu `#/grzesznicy` stoi między „Rozdziałami” a „Wątkami”. To galeria dwunastki w kolejności `numer_grzesznika`. Przy każdym Grzeszniku:
   - numer;
   - pierwowzór;
   - skrót Portretu;
   - Tożsamości;
   - liczba scen.

   Lista „Postacie” pokazuje pozostałe postacie i odsyła do działu. Na stronie głównej Grzesznicy mają własny kafel.
4. **Pasek Grzesznika.** Na górze strony Grzesznika i każdej jego Tożsamości stoi pasek:
   - skróty sekcji (na stronie Tożsamości — powrót do Grzesznika);
   - wszystkie jego Tożsamości;
   - poprzedni i następny Grzesznik (w kółko);
   - odnośnik do całej dwunastki.

   Okruszki prowadzą przez „Grzesznicy”.
5. **Typów jest jedenaście.** `TYPY_STRON`, `KATALOGI`, `TRASY` (`#/tozsamosc/:slug`), `LISTY` (`#/tozsamosci`), `NAZWY_TYPU` i SCHEMAT_DANYCH.md znają `tozsamosc`. Testy liczą typy z `TYPY_STRON`, a nie stałą „10”.

## Konsekwencje

- Od ADR 0028 karta pokazuje w Podróży spis rozdziałów z zajawkami, a całą Podróż w rozdziale czyta się na podstronie `#/postac/<slug>/<slug-rozdziału>`. Treść w pliku karty się nie zmieniła.
- Dwanaście kart przepisano do szkieletu. Wszystkie cytaty akt zostały dosłownie, wszystkie hipotezy `{{model}}` zostały w treści. Wpisy `interpretacje:` wskazujące usunięte sekcje (`Grzesznik`, `Wśród Grzeszników`) wskazują teraz `Podróż`, bo tam trafiła ich treść. Dosłowne bloki ze scen na kartach Grzeszników (np. „Bunt po walce” Ishmael) zastąpiły cytaty w tekście z linkiem do sceny.
- Sekcja „Tożsamość »LCB Grzesznik«” przeszła z karty Yi Sanga na stronę `content/tozsamosci/lcb-grzesznik-yi-sang.md`. Brama ADR 0022 dalej wymaga pełnego pokrycia.
- Kolejna dostawa z Tożsamością tworzy nową stronę `content/tozsamosci/<imię>-<grzesznik>.md` z kolejnym `kolejnosc`. Karta Grzesznika dostaje najwyżej zdanie w Podróży.
- Kolejna scena z udziałem Grzesznika:
  - dopisuje zdanie albo akapit do `### <rozdział>` w Podróży;
  - poprawia Portret tylko wtedy, gdy fakt zmienia obraz postaci (z wpisem `interpretacje:`);
  - dopisuje Relację, gdy rodzi się nowa więź.

  Lista scen buduje się sama.
- Pierwszy rozdział, którego jeszcze nie ma w Podróży, wymaga tylko nowej podsekcji `### <oznaczenie>`. Silnik i tak pokaże nagłówek ze zwiniętą listą scen, jeśli postać w nim wystąpiła.
- Pozostałe postacie (Dante, Vergilius, Charon, Yuri…) zostają przy dotychczasowym układzie boksów. Gdy któraś urośnie podobnie, potrzebna będzie osobna decyzja. *(Zastąpione przez ADR 0024: pozostałe postacie mają szkielet `Portret` → `Podróż` → `Relacje` → `W notatkach Dantego` → `Imię`.)*
