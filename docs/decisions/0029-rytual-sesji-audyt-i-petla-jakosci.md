# 0029. Rytuał sesji: PR na starcie, audyt w czterech częściach i Pętla Jakości

Status: przyjęta (2026-12-01)

## Kontekst

ADR 0015 ustalił rytuał sesji: podgląd, jedna gałąź i jeden PR, trzyczęściowy audyt poprzednika. AGENTS.md dokładał do niego dwie pętle wykonawcze: dostawy fabularnej (A) i prac silnikowych (B). Właściciel ocenił (2026-12-01), że opis domyślnego startu sesji nie odpowiada praktyce:
- dostawy są zawsze zlecane osobnym poleceniem, nigdy w trakcie domyślnego startu, więc pętla A w rytuale nie ma zastosowania;
- pętla B jest zbędna;
- audyt sprawdzał zasady (granica fabuły, dosłowność, język), ale nie to, czy treść poprzedniego PR-a zgadza się z dostawą i z dotychczasową wiedzą o *Limbus Company*;
- PR z planem otwierany był dopiero po audycie, choć powinien powstać na samym początku.

## Decyzja

1. **Krok 0b — PR na starcie.** Zaraz po uruchomieniu podglądu (krok 0a) sesja otwiera PR z celem i planem. Wyniki audytu dopisuje do opisu po kroku 3. Opis aktualizuje się przez `gh api -X PATCH …/pulls/<nr> -F body=@plik`, bo `gh pr edit --body-file` w środowisku sesji kończy się błędem.
2. **Audyt w czterech częściach** (zmienia ADR 0015 p. 3):
   - **3a, zasady kroniki** (dawny „merytoryczny”): granica fabuły, dosłowność `:::zapis`, brak proroctw, zachowane `interpretacje:`, język;
   - **3b, kod i testy** oraz **3c, pozostałe zmiany** bez zmian;
   - **3d, audyt merytoryczny treści:** zgodność zmienionych kart z archiwami dostaw (fakty, przypisanie kwestii, kolejność, nazwy), spójność z wcześniejszą treścią, granica wiedzy o grze i trafność kwerend. Błędy poprawia się od razu albo opisuje w `docs/audits/`.
3. **Krok 5 — Pętla Jakości** zamiast pętli A i B. Domyślna praca sesji:
   - **5a:** analiza najsłabszych stron, czyli najpłytszych interpretacji i stron bez kwerendy zewnętrznej o pierwowzorach;
   - **5b:** wytypowanie brakujących stron, kontekstów, hipotez i wątków względem materiału dostaw;
   - **5c:** wzbogacenie pozycji z 5a i 5b według wszystkich reguł treści i strażnika długości;
   - **5d:** analiza silnika i pomysły na nowe funkcje (zestawienia, katalogi, porównania, wykresy, grafy) przedstawione w podsumowaniu, bez wdrożenia.
4. **Dostawa tylko na polecenie.** Przepływ dostawy opisuje `docs/guides/PRZEPLYW_SCENY.md`. Reguły dotąd zapisane w pętli A (nietykalność archiwum z wyjątkiem ADR 0025, szkielety postaci, strażnik długości) przeszły tam.
5. Pozostałe punkty ADR 0015 (krok 0a, `1 sesja = 1 gałąź = 1 PR`, commit i push po każdym zielonym kroku, zakaz scalania) obowiązują bez zmian.

## Konsekwencje

- Numeracja kroków w AGENTS.md: 0a, 0b, 1, 2, 3, 5, 6. Numer 4 jest wolny, bo dawny krok 4 to dziś 0b. Numery 5 i 6 zostały, żeby odwołania właściciela i wcześniejszych opisów PR-ów nadal pasowały.
- Lista zamknięcia (krok 6) wymaga w raporcie wyników `3a`–`3d`, list z 5a i 5b, opisu wzbogaceń i pomysłów z 5d.
- Pętla Jakości nie przesuwa `rozgrywka/postep.json` i nie otwiera nowych paczek z Dysku. Pracuje tylko na rozegranym zakresie.
