# VII. Zamknięcie drugiej Pętli Jakości po 4-6

Porównanie z `3ef94da` (po pierwszej rundzie, nie z początkiem PR). Ostatni commit treści `bf0f66b`. Zmieniło się 180 dotychczasowych kart, doszło pięć: dwa wątki i trzy konteksty. Dziennik liczony osobno. Wśród zmienionych kart jest 75 scen. `git diff 3ef94da -- rozgrywka` jest pusty. Nadal 4-6, `strona-czterdziesta-druga`. W katalogu jest 215 plików od 001 do 234; numer końcowy nie jest liczbą plików. Nie uzupełniano luk w numeracji ([ADR 0025](../decisions/0025-pelne-zestawienie-zastepuje-czastkowe.md)).

## Świadectwa i granice wniosków

| Kontrola | Wynik |
|---|---|
| [I. Rejestr](2026-12-12-petla-ii-hipotezy.md) | 329 pytań na 251 kartach → 275 na 225. Wycofano 54, w kolejnych częściach I–VI odpowiednio 23, 12, 5, 6, 7, 1. Identyfikatory H pozostają numerami wejściowymi. |
| [II. Prolog i pierwsze wyprawy](2026-12-12-petla-ii-lektura.md) | W 001 Faust ogłasza dopełnienie kontraktu. Nie wiadomo, czy nadała imię. W 019 o zależności wydajności od życia mówi Faust, z poleceniem przewodnika łączy ją Dante. W 094 i 110 pokazanie naklejki kolegom nie jest dowodem jej użycia. |
| [III. Obsada](2026-12-12-petla-iii-relacje.md) | W 114 Meursault zauważa zmianę stanu Sinclaira. W 116 Rodion i Gregor go uspokajają. W 137 chłopiec drży ponownie. To nie jest pierwsza reakcja na nazwę miejsca. W 133 meldunek o przejściu ludzi N Corp. nie potwierdza układu dwóch Skrzydeł. |
| [IV. Motywy](2026-12-12-petla-iv-motywy.md) | W 110 Rodia bierze na siebie następstwa. O chęci wyróżnienia się mówi Sonya. W 226 Outis odwołuje się do pamięci bólu, nie do wypowiedzi Sinclaira o tym, czego sam się boi. |
| [V. Literatura](2026-12-12-petla-v-literatura.md) i [dopełnienie](2026-12-12-petla-v-dopelnienie.md) | W 202 powtórzenie słów o sercu i rozmowa o oswojeniu. W 206 nazwa E.G.O Outis nie jest dosłownym cytatem greckim. W 230 nazwy ciosów nie dowodzą, że ciecz to łzy. Zewnętrzne teksty nie rozstrzygają przyszłości bohaterów. |
| [VI. Redakcja](2026-12-12-petla-vi-redakcja.md) | H167 wycofano wbrew wstępnej decyzji I: w 114 i 116 jest jeden cel. H166: nie wiadomo, kto zapewnił zwolnienie. H168: nie wiadomo, czy przewodnik oczekiwał Fiksera, gdy wysiadał. W 131 nie ma pewności co do dawnego stanowiska Dantego (H155). 133 rozstrzyga, kto i kiedy dostaje autograf. |

### Jak sprawdzono zapis i historię

- Dla kolejnych commitów treści porównano bloki `:::zapis`, dawne wpisy historii i zastąpione wiersze opracowań, interpretacji i kwerend. Bloki nienaruszone. Z 493 zastąpionych wierszy 492 miały dosłowne brzmienie w historii. Jeden wyjątek to korekta zapisu `wozicie nas”, liczbie` → `Wozicie nas”, w liczbie` (`podziemny-korytarz`, `b9f7558`, zapis 159). Późniejsza zmiana sensu w `9c2476f` zachowuje już wersję po korekcie i zmianę oceny 60 → 45. Nie odtwarzano błędu językowego jako osobnego odczytania.
- Na 185 kartach w różnicy końcowej wykryto 574 nowe lub zmienione niepuste wiersze w tych trzech warstwach poza historią. Wydzielono polskie cudzysłowy od czterech znaków. Z 362 przytoczeń 339 odnaleziono w archiwach po zdjęciu znaczników linków i ujednoliceniu odstępów. Kolejne 18 po uwzględnieniu wielkości liter, zagnieżdżonych cudzysłowów i podpisów między kolejnymi kwestiami. Zweryfikowano m.in. sąsiadujące kwestie Gregora, Faust, Hermann i Kromer. Pięć pozostałych to odmienione nazwy związane z Trzewikami, przekłady nazw Peccatulum i E.G.O Don Quixote oraz niewypowiedziane „żegnaj” na karcie Saude. Nie są przedstawiane jako kwestie mówione. To przesiew zmienionej prozy, nie gwarancja bezbłędności wszystkich dawnych omówień. `npm run zapis` sprawdza osobno zapis źródłowy.
- Sześć kwerend sieci: [II](2026-12-12-petla-ii-siec.md) 309, [III](2026-12-12-petla-iii-siec.md) 221, [IV](2026-12-12-petla-iv-siec.md) 174, [V](2026-12-12-petla-v-siec.md) 109, [V dodatkowa](2026-12-12-petla-v-dopelnienie.md) 120, [VI](2026-12-12-petla-vi-siec.md) 183. Razem 376 różnych kart, w tym wszystkie 185 zmienionych. Żadnego otwartego węzła w tych raportach.

## Porównanie wydań i poprawka grafu

Rozpakowano indeksy obu wydań i porównano metadane oraz treść każdej z 517 kart samodzielnego wydania z indeksem i odpowiadającym plikiem JSON powłoki. Zgodne. Porównano kolejność, pytanie i pewność każdego bloku z indeksem. Każda z 275 kotwic ma dokładnie jeden cel na odpowiedniej karcie. Komentarze bez oceny nie trafiają do spisu.

Weryfikacja 10 265 skierowanych odsyłaczy dała 7335 różnych par po połączeniu obu kierunków. Sprawdzono też 7110 różnych połączeń wikilinkami i ich odwrotności. Funkcja dostarczająca powiązania do panelu zwracała wszystkie oczekiwane pary **oraz 120 nadmiarowych**: 112 dopasowań tagu i 8 pola `rodzaj` do identyfikatora karty. Źródłem obu kierunków jest teraz ta sama funkcja co w statystykach. Po korekcie: zero braków i zero nadmiarowych par. Przywrócono grupę E.G.O w panelu encji. [Test integralności](../../test/integralnosc.test.js) porównuje cały graf i sprawdza odsyłacze do E.G.O w kolumnie bocznej. Licznik odsyłaczy nie musiał się zmienić: od początku nie liczył tagów.

Testy 102/102. Zapis, przyszłość, obie kompilacje i kontrola długości bez błędów i ostrzeżeń. Powłoka 702,5 KB, wydanie jednoplikowe 2236,2 KB. Porównano odpowiedzi podglądu na porcie 3000 z plikami powłoki i kart Kontroli, Lodowego zamku oraz Agamemnona. Wynik CI dla bieżącego commita dostępny w [PR #14](https://github.com/szybkoiwyraznie-rgb/lcdb/pull/14/checks).
