# 0036. Kwerenda mówi, czego brakuje na karcie — nie tylko, że karta istnieje

Status: przyjęta (2026-12-08)

## Kontekst

Właściciel zapytał, dlaczego karta **Nagel und Hammer** nie wspomina ani słowem o [[Średni Młot N Corp. · Rodion]], choć to z jej historii pochodzą najważniejsze zdania o hierarchii Młotów (awans „za pobożność”, Faust jako Dzierżąca). Karta frakcji powstała w dostawie LC_3_10, a Tożsamość Rodion leżała w bazie od LC_3_6 — kwerenda powiązań po LC_3_10 ([[103 werdykty|docs/audits/2026-12-07-kwerenda-pociski-hp]]) odwiedziła i Tożsamość, i kartę `n-corp`, i dała im werdykt.

Werdykt był jednak pusty z konstrukcji: kwerenda odpowiadała na pytanie **„czy ta karta sąsiaduje ze zmianą?”**, a nie **„czy ta karta mówi to, co deklaruje?”**. Nad kartą `n-corp` przechodziła, bo karta `n-corp` była zmieniona — a karta `nagel-und-hammer` nie była na liście wcale, bo zmieniły się tylko Tożsamość i `n-corp`, a żadne pole-relacji nie biegło z karty frakcji do membry. Sieć była niespójna z rzeczywistością: **przynależność deklarowała karta Tożsamości (`frakcje: [n-corp]`), a nie karta organizacji**, więc krawędź biegła tylko w jedną stronę, do Skrzydła, omijając oddział, o którym Tożsamość mówi wprost.

Trzy wady, które to ujawniło:

1. **Asymetria członkostwa.** `frakcje:` na karcie członka i `postacie:` na karcie frakcji opisują ten sam fakt, ale sieć widziała tylko jedną stronę. Nowa Tożsamość nie pojawiała się więc w sąsiedztwie swojej organizacji.
2. **Przegląd bez pytania.** Nawet gdy węzeł trafił na listę, audyt dostawał sam tytuł, typ i dystans. Sesja mogła napisać „PRZEJRZANO — bez zmian” i nikt tego nie weryfikował, bo narzędzie nie umiało powiedzieć, co konkretnie karta przemilcza.
3. **Brak kontroli domkniętej całości.** Pierwszy test pilnował tylko Tożsamości (LESSONS 2.29). Ten sam brak dotyczył kart `j-corp` (18 członków bez wzmianki), `lobotomy-corporation` (15 Anomalii), `k-corp` (4 ochroniarzy), `limbus-company` (9 postaci i obsada) — łącznie 50 kart-deklaracji bez jednego zdania w prozie.

## Decyzja

1. **Członkostwo jest dwukierunkowe.** Krawędź „członek → frakcja” (pole `frakcja`/`frakcje`) powstaje też jako „frakcja → członek”. Symetria obejmuje wyłącznie stosunek przynależności: Postacie, Tożsamości, Przeciwnicy i Anomalie wobec frakcji. Sceny, epizody, rozdziały i wątki wymieniają frakcje nawigacyjnie („gdzie to się dzieje”) i zostają skierowane — inaczej zmiana jednego Skrzydła wciągałaby na listę sto scen, czyli wracał szum odrzucony w ADR 0033.
2. **Kwerenda wypisuje braki treści.** Dla każdego węzła na liście narzędzie dopisuje dwie pozycje, jeśli zachodzą:
   - `brak wzmianki o członkach frakcji` — karty członków deklarujących tę frakcję, których karta frakcji nie wymienia wikilinkiem;
   - `brak wzmianki o powiązaniach z pól` — wartości pól `frakcja`, `frakcje`, `dzielnica`, `dzielnice`, `siedziba`, których karta nie wymienia w treści. `postacie`, `miejsca` i `epizody` zostają poza kontrolą: wyliczają nawigację, nie twierdzenie o karcie.
3. **Werdykt „bez zmian” nie przechodzi przy wypisanym braku.** Jeżeli kwerenda pokazała brak, audyt musi albo dopisać wzmiankę, albo uzasadnić, dlaczego karta świadomie jej nie podaje (np. organizacja zbiorcza, o której karta mówi ogólnie). Nie wolno zamknąć węzła samym „PRZEJRZANO”.
4. **Kontrola obejmuje karty, dla których pole jest twierdzeniem o sobie.** Frakcje, miejsca i dzielnice — tak. Karty Przeciwników i Postaci wymieniają frakcje i dzielnice jak porządek spisu („gdzie staje”, „skąd jest”), więc ich nie kontrolujemy; Postacie są hubami nawigacyjnymi, a nie opisami każdej organizacji, przez którą przeszły.
5. **Brama domyka całość.** Testy pilnują, że katalog nie ma ani jednej karty z deklaracją bez wzmianki i ani jednej frakcji z niewymienionym członkiem. Nowy członek, nowa Anomalia albo nowa Tożsamość bez akapitu na karcie organizacji zatrzymuje `npm test`, a nie tylko uwagę czytelnika.

## Konsekwencje

- Karta organizacji przestaje być spisem założycielskim: ma mówić o **wszystkich** swoich ludziach i istotach, których opowieść już pokazała — inaczej brama nie przepuści.
- Kwerenda rośnie o kilka linii na węzeł, ale przegląd dostaje pytanie zamiast nagłówka; audyt przestaje być rytuałem odhaczania.
- Domknięcie tego długu objęło 15 kart: `j-corp`, `lobotomy-corporation`, `limbus-company`, `k-corp`, `los-mariachis`, `szczury`, `g-corp`, `środkowy-palec`, osiem miejsc (`podziemia-kasyna`, `ulica-lombardow`, `punkt-kontrolny-k-corp`, trzy poziomy kopalni, `kasyno-najwyższe-pietro`, `calw`, `ciemny-las`) i dwie dzielnice.
- Karta frakcji ma teraz trzy warstwy: instytucję (kim jest), hierarchię (jak działa) i **ludzi** (kto ją nosi). Trzecia warstwa jest obowiązkowa, dopóki opowieść kogoś pokazała (LESSONS 2.29 rozszerzone z samych Tożsamości na całą obsadę).
