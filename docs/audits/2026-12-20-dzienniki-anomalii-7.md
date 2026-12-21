# Audyt dostawy: Dzienniki Anomalii 7

Źródło: Google Drive `dzienniki_anomalii_7.md`, ID `1JPvXGay7fND-ruSUFBcFvGpdacdM98yV`. `download_file` pobrał do `google_drive/dzienniki_anomalii_7.md` pełne 8 135 B, zgodne z rozmiarem pliku w Drive; źródło ma 138 zakończeń CRLF. Nie używałem konektorowego `read_file`. Archiwum: `rozgrywka/zapisy/2026-12-20-287-dzienniki-anomalii-akta.md`.

## Kontrola poprzednich dostaw 1–5

Ponownie pobrałem przez `download_file` aktualne źródła 1–5. W każdym rozmiar pobrania zgadza się z rozmiarem z metadanych Drive. Porównałem po kolei treść każdego `**Wpis N**` z odpowiadającym archiwum; normalizowałem tylko zakończenia CRLF do LF i końcowe spacje w wierszach. Nagłówki i metadane katalogowe nie są treścią dzienników.

| Plik | ID źródła | bajty: Drive / pobranie | wpisy: źródło / archiwum | wynik |
|---|---|---:|---:|---|
| `dzienniki_anomalii_1.md` | `1trmcM4fLtkPiVYVdOGSi-NHR095yLErz` | 6 422 / 6 422 | 6 / 6 | Pełna zgodność po normalizacji |
| `dzienniki_anomalii_2.md` | `1QXmnPlF3Skh0eMi-gJgGZ7iiVRi_cnax` | 6 455 / 6 455 | 6 / 6 | Pełna zgodność po normalizacji |
| `dzienniki_anomalii_3.md` | `1LSjUqZTTlXe8GS4-tZf5WKlW5IOF-K6y` | 3 753 / 3 753 | 3 / 3 | Pełna zgodność po normalizacji |
| `dzienniki_anomalii_4.md` | `18yQc8dPLn5nNNw_J12F_I5pgIN5SENUm` | 5 882 / 5 882 | 6 / 6 | Pełna zgodność po normalizacji |
| `dzienniki_anomalii_5.md` | `1wwbkkckU5n65iecfqAAyBDk7hCp6CeRe` | 5 424 / 5 424 | 7 / 7 | Jedna różnica kapitalizacji w archiwum i cytacie została poprawiona; po poprawce pełna zgodność |

W pierwszym porównaniu źródła 5 jedyna różnica tekstowa to `kosa śmierci` w archiwum i na karcie wobec źródłowego `kosa Śmierci`. Poprawiłem wielką literę w archiwum 285 i `content/anomalie/zamarzajacy-niewolnik-z-kopalni.md`; nie brakowało żadnego wiersza. Łącznie 28 wpisów z dostaw 1–5 jest obecnych w archiwach. Nie znalazłem śladów ucięcia treści przez `read_file`.

## Kontrola przypisania wpisów 281–287

Niezależnie od bramy `npm run zapis` sprawdziłem lokalizację wpisów względem nagłówków ich dostaw. Brama potwierdza dosłowność i pokrycie archiwum, ale sama nie rozpoznaje właściciela wpisu.

| Archiwum | Karty z cytatami lub wspólnym wpisem | Wynik kontroli |
|---|---|---|
| 281 | Peccatulum Gulae, Pigritiae, Irae oraz Jabłko Hebanowej Królowej — każda na własnej karcie Anomalii | Zgodne z nagłówkami źródła |
| 282 | Gliniana Lalka Zagłady i Kalendarz Zagłady — każdy komplet na właściwej karcie | Zgodne |
| 283 | Złote Jabłko — trzy wpisy na własnej karcie | Zgodne |
| 284 | Wspólne dzienniki Silniejszego? Serio? i Czarujących Różowych Trzewików na kartach prowadzących; Peccatulum Morositatis na własnej karcie | Warianty odsyłają do wspólnych wpisów, zgodnie z nagłówkami źródła |
| 285 | Stuk-puk? Tańcz!, wspólny dziennik Zamarzającego niewolnika i wymienionych wariantów oraz osobne wpisy Peccatulum Superbiae i Luxuriae | Zgodne; źródło wyraźnie odsyła warianty do tego samego wpisu Kompendium, a karta Wybudzonego sąsiada wskazuje kartę wspólnego cytatu |
| 286 | Dzienniki Czworonożnej i Wijącej się Bestii na ich kartach Anomalii; dziennik Inkwizytorów na karcie N Corp. | Zgodne z ADR 0026: karty przeciwników odsyłają do opracowania wspólnego dziennika, a dosłowne bloki pozostają na karcie Anomalii lub frakcji |
| 287 | Kromer na karcie N Corp.; Rosołek, Tata Bongi i Ostry Tata Bongi na własnych kartach | Cztery wpisy Taty i Ostrego Taty były błędnie przeniesione na kartę Rosołka; trafiły na własne karty. Wpis 2 Ostrego Taty zachowuje powtórzenie raportu o koszu zgodnie ze źródłem |

Wspólne wpisy z dostaw 284–286 pozostają w jednym miejscu, gdy źródło samo oznacza je jako wspólny wpis/Kompendium, a pozostałe karty zawierają odsyłacz lub opracowanie. Nie są to osobne, pominięte raporty. Jedynym znalezionym przypadkiem, w którym wpisy z osobnych nagłówków źródła znalazły się na karcie innej Anomalii, była dostawa 7. Po korekcie wszystkie cztery nagłówki źródła 287 mają cytaty w odpowiadających im sekcjach kart.

## Zakres źródła 7

Źródło zawiera cztery nagłówki i osiem wpisów: trzy pod **Kromer**, jeden pod **Rosołek a.k.a. Bongi**, dwa pod **Tata Bongi** i dwa pod **Ostry Tata Bongi**. Pełną treść zachowano w archiwum 287. Dosłowne cytaty umieszczono zgodnie z ADR 0026: wpisy Kromer na karcie frakcji N Corp. (źródłowy nagłówek wymienia N Corp. i Fanatyka N Corp.), wpis Rosołka na jego karcie, a wpisy Taty i Ostrej postaci na ich osobnych kartach Anomalii. Kromer ma jedną kartę postaci; jej ciało zmienia się w Canto III, ale sama Kromer pozostaje tą samą osobą i nadal mówi do Sinclaira. Tata Bongi i Ostry Tata Bongi pozostają osobnymi, nazwanymi bytami na osobnych kartach Anomalii. Wpis 2 Ostrej postaci zaznacza, że starcie przebiegło tak samo jak wcześniej, po czym w całości powtarza raport o koszu z wpisu Taty Bongiego; powtórzenie zachowano na karcie Ostrej postaci zgodnie ze źródłem, ale nie traktuje się go jako niezależnego potwierdzenia.

- **Kromer** — trzy wpisy są zacytowane na karcie frakcji N Corp. w podsekcji `### Wpisy pod nagłówkiem Kromer`; jej jedyna karta postaci (`content/postacie/kromer.md`) obejmuje zarówno wydarzenia sprzed przemiany, jak i Zniekształcenie na Bezkresnym Wzgórzu Trupów. Canto III jasno pokazuje ciągłość: nadal zwraca się do Sinclaira po imieniu, sięga po monetę i mówi o wspólnej przyszłości. Wpisy źródła 7 same nie opisują przemiany. Pierwszy głos wspomina miecz i tylko przypuszcza, że Kromer ćwiczyła szermierkę; autor pisze, że nigdy z nią nie walczył i słabo zna sposób walki N Corp. Kolejne wpisy opisują unieruchomienie ciała po gwizdzie, strach i gotowość, by stawić jej czoło. Autorzy i dopiski nie są podpisani; nie przypisano ich Sinclairowi ani innemu Grzesznikowi.
- **Rosołek a.k.a. Bongi** — wpis jest zacytowany na karcie Anomalii w `## Opis`; opracowanie zachowuje opis wyglądu, zapachu, wrażeń smakowych i zębów. Pytanie rozmówcy o jedzenie kur podczas walki nie potwierdza, że narrator je spożywał ani że są bezpieczne. Don Quixote pada z imienia w niepodpisanej wymianie, ale zapis nie ustala autora głównego tekstu ani tożsamości rozmówców. `content/postacie/don-quixote.md` odnotowuje tę aluzję, nie przypisując jej autorstwa ani jedzenia rosołków.
- **Tata Bongi** — oba raporty są zacytowane na osobnej karcie Anomalii `content/anomalie/tata-bongi.md`, obok opisu i hipotezy o tożsamości Zniekształcenia. Pierwszy raport przytacza meldunek Faust o Zniekształceniu, opisuje wrażenie funkcji dowódcy i przedstawia kosz jako przypuszczalne źródło kurczaków. Drugi relacjonuje, że po rozerwaniu kosza obiekt przestał wytwarzać podobnych do kurczaków pachołków i nie uzupełniał sił. Źródło nie wymienia właściciela Baru u Eunbong ani nie dowodzi, że jest Tatą Bongim; jego karta postaci pozostaje osobna, a utożsamienie jest hipotezą, nie potwierdzonym wpisem przeciwnika. Formy gramatyczne i niepodpisany dopisek o zadowoleniu Faust nie identyfikują autorki ani autora komentarza.
- **Ostry Tata Bongi** — oba wpisy są zacytowane na osobnej karcie Anomalii `content/anomalie/ostry-tata-bongi.md`. Niepodpisany głos przypuszcza, że obiekt stał się silniejszy, i opisuje zmianę wyglądu podczas wściekłości oraz więcej dymu; źródło nie wyjaśnia przyczyny. Drugi wpis przytacza cały wcześniejszy raport o koszu. To powtórzenie obecne w źródle, a nie niezależne potwierdzenie.

Metadane nagłówków (cechy, klasy zagrożenia i identyfikatory) zachowałem w komentarzach HTML w archiwum 287, poza cytowaniem wpisów i poza analizą jako nowych ustaleń fabularnych. Treść wpisów oraz ich kolejność przeniesiono, normalizując zakończenia CRLF do LF.

## Granica

`rozgrywka/postep.json` pozostał bez zmian; ostatnia rozegrana scena nadal ma slug `propozycja-pracy`. Źródło 7 nie dopisało nowej sceny ani zmiany postępu gry i nie używa archiwum przyszłości. Kwerenda ADR 0033 po scaleniu Kromer do jednej karty obejmuje 9 kart i 99 węzłów; wszystkie mają werdykt w `docs/audits/2026-12-20-kwerenda-dzienniki-anomalii-7.md`.

## Kontrole

- Niezależne porównanie pobranych źródeł 1–5 oraz 7 z archiwami: wszystkie wpisy zgodne po zadeklarowanej normalizacji (28/28 dla źródeł 1–5; 8/8 dla źródła 7). Jedyna wykryta wcześniej różnica kapitalizacji w źródle 5 została poprawiona.
- `npm run zapis` — zaliczone; 515 bloków `:::zapis` sprawdzonych względem archiwów, pełne pokrycie archiwów 281–287.
- Walidacje ADR 0033: źródło 5 — 87 zamkniętych, źródło 6 — 108, źródło 7 — 99, pętla jakości — 114, „nie wnoszę sprzeciwu” — 22; każda kwerenda ma 0 otwartych węzłów.
- `npm test` — 109/109.
- `npm run przyszlosc -- --sprawdz` — zaliczone; żaden czekający wpis z archiwum przyszłości nie wszedł do kart.
- `npm run build` i `npm run build:single -- --out /tmp/lcdb-single.html` — zaliczone; 164 sceny, 50 postaci, 11 873 powiązania.
- `npm run dlugosc` — 0 uwag i 0 przekroczonych limitów.
- `git diff --check` zgłasza 109 końcowych spacji w śledzonych plikach — zachowane znaczniki łamania wiersza w blokach `:::zapis` w `content/anomalie/czworonozna-bestia.md`, `content/anomalie/rosolek-a-k-a-bongi.md`, `content/anomalie/wijaca-sie-bestia.md` i `content/frakcje/n-corp.md`. Dwie nowe karty Taty zawierają dodatkowo 36 źródłowych znaczników tego samego rodzaju; `git diff --check` ich nie pokazuje, bo pliki są jeszcze nieśledzone. Poza cytatami nie znaleziono diagnostyk.
