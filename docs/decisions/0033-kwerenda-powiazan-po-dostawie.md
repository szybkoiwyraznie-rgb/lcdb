# 0033. Kwerenda powiązań po dostawie: sieć deklaracji, DONE po werdyktach

Status: przyjęta (2026-12-04)

## Kontekst

Właściciel ocenił (2026-12-04), że sesje dodają hipotezy `{{model pewnosc=…}}` rutynowo — po jednej na scenę „na odhaczenie" — a potem je porzucają: dostawa wnosi nową wiedzę o temacie, a stare hipotezy tego tematu nie są rewidowane. Multiplikowanie hipotez bez popytu na nie i bez aktualizacji mija się z celem. Postulowana zasada: treści (w tym hipotezy) dotykające tematu mają być **aktualizowane po dostarczeniu nowej wiedzy na ich temat**, a każda zmiana encji ma obowiązkowo wymuszać sprawdzenie sieci jej powiązań na określoną liczbę kroków w głąb; jeśli przegląd sieci ujawni, że dostawa zmienia kolejną treść, wyzwala to kolejną kwerendę powiązań (dopisaną do listy „do sprawdzenia"). Dopiero sprawdzenie całej siatki od każdej zmiany wypełnia znamiona DONE dostawy.

Podejścia rozważone i odrzucone przy projektowaniu zasięgu sieci:

- **Graf nieskierowany po wszystkich relacjach** (pola + wikilinki z całych kart): karta protagonisty ma ~110 powiązań deklaratywnych (50 scen go wylicza) i ~144 z narracją — kwerenda objęłaby 223 z ~223 kart, czyli nie wskazywałaby niczego.
- **Graf skierowany z wikilinkami z opracowań**: karty Podróży protagonistów i tak łączą się z setką kart — ten sam szum.
- **Sieć zbudowana wyłącznie z powiązań deklaratywnych** (pola-relacji ADR 0010 + wikilinki z bloków hipotez `{{model}}`), skierowana „od karty do tego, o czym deklaruje, że jest", głębokość 1 + kaskada od faktycznych zmian: dla dostawy LC_2_9 daje 84 węzły (43 z hipotezami) — realną listę roboczą. Przyjęte jako baza…
- …**z dopiskiem roszczeń** (uchwalone 2026-12-04 po pytaniu właściciela, czy kwerenda obejmuje wszystkie rodzaje treści): hipoteza to twierdzenie **o** innym węźle, więc gdy ten węzeł się zmienia, roszcząca karta też trafia na listę — wikilinki z bloków hipotez działają w obie strony (pola-relacji pozostają skierowane; pełny zwrot pól to nawigacyjny szum). Dla LC_2_9 roszczenia dodały m.in. 8 Tożsamości Grzeszników i `biale-noce-i-ciemne-dni`.

## Decyzja

1. **Sieć powiązań** (`src/lcdb/kwerenda.js`) w dwóch mapach: `deklaruje` (karta → to, o czym deklaruje, że jest: pola-relacji ADR 0010 i wikilinki z bloków hipotez ADR 0030) oraz `roszczenia` (karta ← karty, których hipotezy wikilinkują ją). Wikilinki narracyjne z opracowań i cytaty nie budują krawędzi — streszczają to samo, co pola, a karta protagonisty robiłaby z kwerendy szum.
2. **Węzły strukturalne** — rozdział, epizod, wątek — wymagają sprawdzenia same (ich streszczenia przytaczają sceny), ale ich deklaracje nie rozszerzają zasięgu; przez ich krawędzie kwerenda doszłaby w kilka kroków do całej kroniki. Roszczenia (kto ma hipotezę o wyzwisku) wchodzą zawsze — to twierdzenia merytoryczne.
3. **Zasięg i kaskada**: domyślnie **jeden krok** od każdej zmienionej karty (deklaracje + roszczenia). Gdy przegląd listy stwierdzi, że dostawa (albo naprawa wynikła z przeglądu) zmienia kolejny węzeł, sesja edytuje ten węzeł i ponawia kwerendę — sieć pogłębia się tylko tam, gdzie zmiana faktycznie zaszła. `--glebokosc N` służy do szerszych przeglądów z decyzji właściciela.
4. **Rytuał dostawy (iteracja do punktu stałego)**: po zbudowaniu kart sesja uruchamia `npm run kwerenda -- --od <commit-przed-dostawą> --zapisz docs/audits/RRRR-MM-DD-kwerenda-<temat>.md` i nadaje werdykty na każdym węźle (pole `- [x]`). Ponowne uruchomienie `--zapisz` na tym samym pliku **dopisuje tylko nowe węzły i zachowuje nadane werdykty** — sesja powtarza pętlę (przegląd → ewentualna edycja → kwerenda), aż narzędzie nie dopisze niczego nowego. Węzły z hipotezami lub `interpretacje:` wymagają werdyktu jawnego: aktualizacji (z zachowaniem dotychczasowego brzmienia w `interpretacje:` wg ADR 0007) albo „bez zmian — dostawa nic nie zmienia w tym temacie". Pozostałe węzły mogą mieć werdykt grupowy z uzasadnieniem wspólnym.
5. **DONE dostawy** = `npm run kwerenda -- --sprawdz docs/audits/<plik>.md` kończy się kodem 0: żadnego otwartego `- [ ]` **i** domknięcie sieci od zapisanego w nagłówku zakresu zmian ma checkbox na każdym węźle (punkt stały; urosnięcie sieci — np. nowe powiązania dopisane w treści — odrzuca DONE, aż audyt urośnie). Audyt zostaje w historii gita; narzędzie nie trzyma trwałego stanu, bo wynikiem pracy są commity i plik audytu.
6. **Dyscyplina hipotez** (steruje też krokiem 5 Pętli Jakości, ADR 0029): hipoteza powstaje tylko, gdy po scenie pytanie pozostaje naprawdę otwarte i coś przewiduje (ADR 0006); to samo pytanie zapisujemy raz, na najszerszej karcie (LESSONS 1.6a); zamiast nowych hipotez tam, gdzie stare już istnieją, **rewidujemy stare** (z `interpretacje:`); kwerenda obowiązkowo odwiedza wszystkie hipotezy w zasięgu zmiany — właśnie po to, żeby nie gnili.
7. **Hipotezy nie są obowiązkowe.** Scena bez otwartej kwestii do przewidzenia nie dostaje hipotezy „na ilość". Obserwacje, które są częścią ustalonej fabuły, piszemy w `{{opracowanie}}`, nie w `{{model pewnosc=…}}`.
8. **Kwerenda obejmuje wszystkie rodzaje treści**, nie tylko hipotezy: na liście lądują sceny, epizody, frakcje, miejsca, konteksty, Tożsamości i przeciwnicy, a werdykt na każdym z nich dotyczy całej karty (encyklopedia zacytowana na karcie pojęcia zmienia kartę i jej sąsiedztwo dokładnie tak samo jak hipoteza — przykład: hasło „Anomalie" z LC_2_9).
9. **Zakres obowiązywania** (decyzja właściciela, 2026-12-04): procedura obowiązuje **od teraz**, bez mocy wstecznej. Objęte są dostawa LC_2_9 (pierwsza pełna kwerenda) oraz LC_2_8, domknięta jednorazowo retrospektywnie (audyt z 2026-12-04, 88 węzłów, dwie naprawy). Starszych dostaw (LC_2_7 i wcześniejsze) nie poddaje się kwerendzie wstecz — ich karty dosięgły dotychczasowe naprawy punktowe Pętli Jakości, a przyszłe dostawy i tak odwiedzą je w zasięgu sieci, gdy powiązania faktycznie się zmienią.

## Konsekwencje

- Każda dostawa dopisuje do `docs/audits/` plik kwerendy z werdyktami; to on, nie pamięć sesji, dowodzi DONE.
- Zakres jest zamknięty: audyty kwerendy istnieją dla LC_2_9 i LC_2_8; starsze dostawy pozostają bez nich zgodnie z decyzją 9 — przyszłe sesje nie proponują już retrospektyw.
- Kwerenda jest tania (sekunda narzędzia), więc rytuał da się wykonać w każdej dostawie; koszt merytoryczny koncentruje się na węzłach z hipotezami — tam, gdzie powinien.
- Karty postaci pozostają hubami nawigacyjnymi kroniki, ale nie hubami kwerendy: ich narracyjne odsyłacze nie tworzą krawędzi.
- Testy `test/kwerenda.test.js` pilnują kierunku krawędzi, wyzwisk, głębokości domyślnej i przenoszenia hipotez na listę.
