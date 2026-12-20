# Audyt dostawy: dzienniki anomalii 3

Źródło: Google Drive `dzienniki_anomalii_3.md`, ID `1LSjUqZTTlXe8GS4-tZf5WKlW5IOF-K6y` (3753 B), odczytane w tej sesji. Plik zawiera nagłówek Płonącej Glinianej Lalki z informacją, że dzieli dziennik z Glinianą Lalką Zagłady, oraz trzy wpisy z dziennika Złotego Jabłka. Wpisy mówią wprost o Gregorze i jego obserwacjach. Tekst zarchiwizowano w `rozgrywka/zapisy/2026-12-20-283-dzienniki-anomalii-akta.md`; wszystkie trzy wpisy zacytowano dosłownie na karcie Złotego Jabłka.

## 5a — słabe ogniwa

- Karta [[zloty-jablko|Złotego Jabłka]] opisywała dotąd przebieg starcia i pożarcie Yuri, lecz nie miała osobistego zapisu Gregora o złotej aurze, trudnym do wyjaśnienia przymusie ani czerwiu przybierającym kształt twarzy.
- [[gregor|Podróż Gregora]] wspominała już jego walkę o Yuri i odrośnięcie ręki, ale nie obejmowała głosu z dziennika ani jego reakcji na czerwie.
- Scena [[jednym-kosem|Jednym kęsem]] opisywała, jak Gregor bez słowa atakuje owoc, nie zestawiała tego z jego późniejszym wyznaniem, że już przy pierwszym spotkaniu czuł, jakby coś ciągnęło go do rozcięcia jabłka.

## 5b — braki wobec dostawy

- **Wpis 1:** wygląd owocu z perspektywy Gregora; niechęć do jabłek i niezrozumiały przymus ich rozcięcia; decyzja o odwrocie z braku informacji; uwagi załogi o formie raportów.
- **Wpis 2:** trudność zakończenia walki mimo kolejnych ataków; złota aura, która znika, gdy owoc zdaje się dochodzić do siebie; ostrożne przypuszczenie Gregora o związku aury z regeneracją.
- **Wpis 3:** pęknięcie wnętrza, wystrzelenie gałęzi, pochwycenie Yuri i niepewność Gregora, czy owoc ją pożarł; czerwie zbierające się w kształt twarzy; odczuwane pokrewieństwo z robakiem i gniew; przerwanie zapisu oraz uwaga o reakcji czerwia na papieros.
- W nagłówku źródła Płonąca Gliniana Lalka ma własne oznaczenie klasy, ale odsyła do tego samego dziennika co Gliniana Lalka Zagłady. Nie zawiera oddzielnych wpisów o niej. Nie dopisano jej karty nowych ustaleń ani nie przeniesiono oznaczeń klas z nagłówków do prozy.

## 5c — wzbogacenia i wnioski

- Wszystkie trzy wpisy znalazły się dosłownie na karcie Złotego Jabłka w osobnych blokach `:::zapis`. Opracowanie rozdziela obserwację Gregora od jego przypuszczeń: zniknięcie aury **może** oznaczać kres regeneracji, ale zapis tego nie rozstrzyga.
- Na karcie Złotego Jabłka zapisano, że Gregor nie wie, co stało się z Yuri ani czym jest twarz z czerwi. Zbieżności wystrzelenia gałęzi z obecnością Złotej Gałęzi nie potraktowano jako dowodu, że chodzi o ten sam przedmiot. Wzmiankę o pokrewieństwie pozostawiono jako odczucie Gregora, nie wyjaśnienie natury czerwi.
- Na Podróży Gregora w Canto I ujęto jego przymus rozcięcia owocu, obserwację aury i utratę spokoju. W scenie „Jednym kęsem” połączono to z jego atakiem na Anomalię, ale nie przypisano przymusowi przyczyny.
- Na Podróży Faust dodano jej wyraźnie opisaną decyzję o przerwaniu zapisu Gregora. Anonimowym uwagom nie przypisano dalej idącego autorstwa.
- Nie zmieniono otwartych pytań o tożsamość twarzy, los Yuri, źródło przymusu Gregora, naturę czerwi ani związek gałęzi z poszukiwaną Złotą Gałęzią. Nie powstała nowa hipoteza.

## Granica, powiązania i kontrole

`rozgrywka/postep.json` pozostał bez zmian; ostatnia scena to nadal `propozycja-pracy`. Sprawdzenie kart, archiwów i pytań powiązanych zamknięto w `docs/audits/2026-12-20-kwerenda-dzienniki-anomalii-3.md`: 41/41 węzłów ma uzasadniony werdykt; poza czterema kartami bezpośrednio wzbogaconymi w tej porcji pozostałe nie wymagają zmian. Wpisy z archiwum przyszłości nie zostały użyte.

Kontrole końcowe po zmianach: `npm test` zaliczone (109/109), `npm run zapis` zaliczone (w tym wszystkie wiersze archiwum 283), `npm run przyszlosc -- --sprawdz` zaliczone, `npm run build` i `npm run build:single -- --out /tmp/lcdb-single.html` zaliczone. `npm run dlugosc`: 0 uwag i 0 przekroczonych limitów.
