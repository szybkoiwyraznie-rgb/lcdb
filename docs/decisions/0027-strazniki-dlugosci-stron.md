# 0027. Strażnik długości stron: próg uwagi, limit i podział zamiast puchnięcia

Status: przyjęta (2026-12-01)

## Kontekst

Kronika rośnie z każdą dostawą. Nowa scena dopisuje akapit do `Podróży` każdej postaci, która w niej występuje (ADR 0023, 0024), karta pojęcia dostaje kolejną sekcję, a dziennik „Co nowego” kolejny wpis (ADR 0014). Dwa razy skończyło się to podziałem dopiero wtedy, gdy strony były już nieczytelne. Tożsamości wyszły z kart Grzeszników na osobne strony (ADR 0023). Przeciwnicy i Anomalie wyszli z kart Szczurów, Rozbitych Żołnierzy i Anomalii (ADR 0026). Obie decyzje zapadły dopiero po tym, jak właściciel zauważył, że karty puchną.

Właściciel zażyczył sobie (2026-12-01) sygnału, który pojawi się sam, gdy strona przekroczy ustaloną długość w znakach. Ma to zapobiec sytuacji, w której karta (np. Fikserów) rośnie w nieskończoność, bo każda sesja dopisuje „tylko jeden akapit”.

## Decyzja

1. **Co mierzymy.** Znaki widocznego tekstu: wyrenderowany HTML ciała karty bez znaczników, bez etykiet pochodzenia („opracowanie”, „model”…) i ze ściśniętymi spacjami (`tekstWidoczny` w `src/lcdb/dlugosc.js`). Części, które silnik dokłada sam (backlinki, „W skrócie”, lista starć), się nie liczą. Pomiar ma trzy poziomy:
   - **strona:** całe ciało karty albo cały dziennik `content/co-nowego.md`;
   - **sekcja:** jeden boks `## …`;
   - **podsekcja:** jedno `### …` w boksie, np. `### Canto I` w `Podróży`.
   Raport przelicza znaki na strony znormalizowane (1 800 znaków ze spacjami).
2. **Progi** (`PROGI`):

   | Poziom | Uwaga | Limit |
   |---|---|---|
   | strona karty (poza sceną) | 18 000 (10 str.) | 27 000 (15 str.) |
   | strona sceny | 14 400 (8 str.) | 21 600 (12 str.) |
   | dziennik „Co nowego” | 18 000 (10 str.) | 36 000 (20 str.) |
   | sekcja `##` | 10 800 (6 str.) | 16 200 (9 str.) |
   | podsekcja `###` | 7 200 (4 str.) | 10 800 (6 str.) |

3. **Próg uwagi ostrzega.** Build przechodzi, ale wypisuje każdą uwagę (`⚠ …`). Sesja wymienia te uwagi w raporcie dla właściciela i w opisie PR-a, razem z propozycją podziału. Pełny raport z procentem limitu daje `npm run dlugosc` (`--wszystko` pokazuje każdy pomiar).
4. **Limit zatrzymuje build** (`Build zatrzymany … przekroczony limit długości`). Wtedy nie dopisujemy dalej. Proponujemy właścicielowi podział, np.:
   - nowy typ stron z działem na stronie głównej (jak ADR 0023, 0026);
   - osobne podstrony jednej karty, np. `Podróż` rozdział po rozdziale;
   - archiwum starszych wpisów, np. dziennika;
   - podział sceny na dwie według wydarzeń (ADR 0009).
   Do czasu decyzji wolno najwyżej dopisać wyjątek do `WYJATKI` (klucz jak w komunikacie: `slug`, `slug › Sekcja`, `slug › Sekcja › Podsekcja`; pola `limit`, opcjonalnie `uwaga`, `powod`, `decyzja`). Wyjątek wymaga polecenia właściciela z datą. Test sprawdza, że ma powód, decyzję i rzeczywiście podnosi limit.
5. **Nie skracamy treści pod próg.** Wycinanie cytatów, ściskanie analizy czy przenoszenie zdań do mowy zależnej tylko po to, żeby zmieścić się w limicie, jest obchodzeniem bramy (LESSONS 1.17, 1.19). Długość jest sygnałem do zmiany struktury, a nie do zmiany tekstu.

## Konsekwencje

- Pierwsze uwagi (2026-12-01): `gregor › Podróż › Canto I` (8 548 znaków, 4,7 str.) i `co-nowego` (22 922 znaków, 12,7 str.). Obie są zgłoszone właścicielowi jako pierwsze kandydatury do podziału.
- Progi są w jednym miejscu (`src/lcdb/dlugosc.js`). Zmiana progu to zmiana tego ADR.
- Obie pierwsze uwagi rozwiązał podział z ADR 0028: Podróż postaci w jednym rozdziale jest osobną podstroną (próg `podroz`), a dziennik ma stronę najnowszych wpisów i części archiwum, mierzone osobno.
- Build zwraca `ostrzezenia` i `dlugosci`. Test `test/dlugosc.test.js` pilnuje pomiaru, progów, wyjątków i tego, że build mierzy każdą kartę.
