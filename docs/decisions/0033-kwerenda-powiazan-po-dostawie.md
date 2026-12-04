# 0033. Kwerenda powiązań po dostawie: sieć deklaracji, DONE po werdyktach

Status: przyjęta (2026-12-04)

## Kontekst

Właściciel ocenił (2026-12-04), że sesje dodają hipotezy `{{model pewnosc=…}}` rutynowo — po jednej na scenę „na odhaczenie" — a potem je porzucają: dostawa wnosi nową wiedzę o temacie, a stare hipotezy tego tematu nie są rewidowane. Multiplikowanie hipotez bez popytu na nie i bez aktualizacji mija się z celem. Postulowana zasada: treści (w tym hipotezy) dotykające tematu mają być **aktualizowane po dostarczeniu nowej wiedzy na ich temat**, a każda zmiana encji ma obowiązkowo wymuszać sprawdzenie sieci jej powiązań na określoną liczbę kroków w głąb; jeśli przegląd sieci ujawni, że dostawa zmienia kolejną treść, wyzwala to kolejną kwerendę powiązań (dopisaną do listy „do sprawdzenia"). Dopiero sprawdzenie całej siatki od każdej zmiany wypełnia znamiona DONE dostawy.

Podejścia rozważone i odrzucone przy projektowaniu zasięgu sieci:

- **Graf nieskierowany po wszystkich relacjach** (pola + wikilinki z całych kart): karta protagonisty ma ~110 powiązań deklaratywnych (50 scen go wylicza) i ~144 z narracją — kwerenda objęłaby 223 z ~223 kart, czyli nie wskazywałaby niczego.
- **Graf skierowany z wikilinkami z opracowań**: karty Podróży protagonistów i tak łączą się z setką kart — ten sam szum.
- **Sieć zbudowana wyłącznie z powiązań deklaratywnych** (pola-relacji ADR 0010 + wikilinki z bloków hipotez `{{model}}`), skierowana „od karty do tego, o czym deklaruje, że jest", głębokość 1 + kaskada od faktycznych zmian: dla dostawy LC_2_9 daje 84 węzły (43 z hipotezami) — realną listę roboczą. Przyjęte.

## Decyzja

1. **Sieć powiązań** (`src/lcdb/kwerenda.js`): krawędź biegnie od karty do tego, o czym karta *deklaruje*, że jest — pola-relacji (ADR 0010) i wikilinki z bloków hipotez (`{{model pewnosc=… pytanie="…"}}`, ADR 0030). Krawędzie są skierowane: zmiana karty może dezaktualizować jej deklaracje, nie to, co o niej piszą cudze karty (odnośniki zwrotne i tak widać w kronice). Wikilinki narracyjne z opracowań i cytaty nie budują krawędzi — streszczają to samo, co pola, a karta protagonisty robiłaby z kwerendy szum.
2. **Węzły strukturalne** — rozdział, epizod, wątek (i ewentualny dziennik) — wymagają sprawdzenia same (ich streszczenia przytaczają sceny), ale nie rozszerzają zasięgu; przez ich krawędzie kwerenda doszłaby w kilka kroków do całej kroniki.
3. **Zasięg i kaskada**: domyślnie **jeden krok** od każdej zmienionej karty. Gdy przegląd listy stwierdzi, że dostawa (albo naprawa wynikła z przeglądu) zmienia kolejny węzeł, sesja edytuje ten węzeł i ponawia `npm run kwerenda -- --od <commit>` — nowa lista objmuje jego sąsiedztwo, czyli sieć pogłębia się tylko tam, gdzie zmiana faktycznie zaszła. `--glebokosc N` służy do szerszych przeglądów z decyzji właściciela.
4. **Rytuał dostawy**: po zbudowaniu kart sesja uruchamia `npm run kwerenda -- --od <commit-przed-dostawą> --zapisz docs/audits/RRRR-MM-DD-kwerenda-<temat>.md`, a następnie **na każdym węźle listy** zapisuje werdykt w pliku audytu (pole `- [x]`). Węzły z hipotezami lub `interpretacje:` wymagają werdyktu jawnego: aktualizacji (z zachowaniem dotychczasowego brzmienia w `interpretacje:` wg ADR 0007) albo „bez zmian — dostawa nic nie zmienia w tym temacie". Pozostałe węzły mogą mieć werdykt grupowy z uzasadnieniem wspólnym.
5. **DONE dostawy** = `npm run kwerenda -- --sprawdz docs/audits/<plik>.md` kończy się kodem 0 (żadnego otwartego `- [ ]`). Audyt zostaje w historii gita; narzędzie nie trzyma trwałego stanu, bo wynikiem pracy są commity i plik audytu.
6. **Dyscyplina hipotez** (steruje też krokiem 5 Pętli Jakości, ADR 0029): hipoteza powstaje tylko, gdy po scenie pytanie pozostaje naprawdę otwarte i coś przewiduje (ADR 0006); to samo pytanie zapisujemy raz, na najszerszej karcie (LESSONS 1.6a); zamiast nowych hipotez tam, gdzie stare już istnieją, **rewidujemy stare** (z `interpretacje:`); kwerenda obowiązkowo odwiedza wszystkie hipotezy w zasięgu zmiany — właśnie po to, żeby nie gnili.
7. **Hipotezy nie są obowiązkowe.** Scena bez otwartej kwestii do przewidzenia nie dostaje hipotezy „na ilość". Obserwacje, które są częścią ustalonej fabuły, piszemy w `{{opracowanie}}`, nie w `{{model pewnosc=…}}`.

## Konsekwencje

- Każda dostawa dopisuje do `docs/audits/` plik kwerendy z werdyktami; to on, nie pamięć sesji, dowodzi DONE.
- Kwerenda jest tania (sekunda narzędzia), więc rytuał da się wykonać w każdej dostawie; koszt merytoryczny koncentruje się na węzłach z hipotezami — tam, gdzie powinien.
- Karty postaci pozostają hubami nawigacyjnymi kroniki, ale nie hubami kwerendy: ich narracyjne odsyłacze nie tworzą krawędzi.
- Testy `test/kwerenda.test.js` pilnują kierunku krawędzi, wyzwisk, głębokości domyślnej i przenoszenia hipotez na listę.
