# Audyt po Canto IV — Etap 2: Historie Tożsamości lustrzanych → karty bazowe

**Werdykt: Etap 2 zamknięty weryfikacją, bez edycji treści.** Wszystkie kontrole systematyczne przeszły czysto; żaden fakt Historii nie wymagał przeniesienia, bo hierarchie były już na kartach frakcji, a separacja światów jest zachowana w Podróżach.

## 2.1 Historie przeciw archiwom

Bramka `npm run zapis` (ADR 0022) zwraca exit 0: każde archiwum Tożsamości potwierdza „opis i kwestie zacytowane, nazwy na kartach”. Obejmuje to 57 Historii z kart niebazowych; 12 bazowych `lcb-grzesznik-*` Historii nie ma z założenia (nie są odbiciami) — konwencja z Etapu 0.2 potwierdzona.

## 2.2 Hierarchie na kartach bazowych/frakcji

Nazwane w roadmapie hierarchie zweryfikowane w miejscu docelowym, wszędzie oznaczone jako odbicie lustrzane:

- Wielki Młot Meursaulta — karta N Corp. podaje pełną drabinę (Mały najniższy, Średni, Wielki najwyższy) z linkami do tożsamości i opisem Fanatyka N Corp.
- Pracownik ekscyzji 3. klasy K Corp. Hong Lua — karta K Corp. w sekcji klas: lustrzany pracownik ekscyzji śpi w kapsule i budzi się do wycina intruzów.
- Dyrektorzy Cinq (Południowa Sekcja 5), Seven (Południowa Sekcja 6) i Shi (Południowa Sekcja 5) — karty stowarzyszeń linkują tożsamości dyrektorów.
- Agenci porządkowi W Corp. (poziomy 2 i 3) — karta W Corp. opisuje poziomy i „porządkowanie” pasażerów z linkami.
- Zespoły Króliki/Renifery/Nosorożce 4. Stada R Corp. — karta R Corp. podaje strukturę Skrzydła i oba zespoły z linkami, z kwalifikatorem „w lustrzanym odbiciu”.
- Wakashu Rodion — karta Klanu Kurokumo: Rodion walczy w szeregach Klanu, ranga wakashū jako najniższa.
- Zabójca Rodu Ostrza Sinclair — karta Rodu Ostrza linkuje tożsamość.
- Szef gangu Tingtang Hong Lua — karta Gangu Tingtang linkuje tożsamość.

Kontrola systematyczna: dla każdej z 69 Tożsamości każda frakcja z jej frontmatteru (`frakcje:`) linkuje kartę tożsamości — **0 braków**.

## 2.3 Separacja światów

Skan sekcji Podróży wszystkich kart postaci pod kątem wikilinków do kart Tożsamości: wzmianki występują na 12 kartach i **wszystkie** są oznaczone jako lustrzane formułą „W lustrze zjawia się…”, „W Świecie Lustrzanym dostaje Tożsamość…”, „własna Tożsamość z Lustra…”, „ta Tożsamość jest jego odpowiedzią na Calw” albo „Tożsamość … pokazuje ją z innej strony niż autobus”. Blok o tańcu Sinclaira w kasynie opisuje wydarzenie bazowe Intervallo (nie Historię tożsamości Szefa Los Mariachis) — tożsamość pojawia się tam wyłącznie w ramie hipotezy. Żadna karta postaci nie ma sekcji `## Historia`. Głosów lustrzanych nie przenoszono do Podróży bazowej.

## 2.4 Sekcja Słowa

Wszystkie 69 kart Tożsamości ma sekcję `## Słowa` (69/69), a dosłowność kwestii i przypisanie pilnuje bramka zapisu (exit 0 powyżej). Hipotezy tożsamości (43) nie są tu rozstrzygane — należą do klastra 4.10 Etapu 4.

## Bramki

`npm run zapis` exit 0 (486 potwierdzeń, 0 błędów). Zmian w `content/` brak, więc kwerenda ADR 0033 nie ma zakresu; powiązania 12 747 bez zmian.
