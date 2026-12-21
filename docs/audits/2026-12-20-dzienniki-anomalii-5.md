# Audyt dostawy: dzienniki anomalii 5

Źródło: Google Drive `dzienniki_anomalii_5.md` (ID `1wwbkkckU5n65iecfqAAyBDk7hCp6CeRe`), odczytane w całości; kopia robocza jest w ignorowanym przez Git `google_drive/`. Zawiera siedem wpisów: trzy pod nagłówkiem **Stuk-puk? Tańcz!**, dwa przy **Zamarzającym niewolniku z kopalni**, po jednym przy **Peccatulum Superbiae** i **Peccatulum Luxuriae**. Zarchiwizowano je w `rozgrywka/zapisy/2026-12-20-285-dzienniki-anomalii-akta.md` i umieszczono na kartach docelowych. Porównanie źródła z archiwum po normalizacji białych znaków potwierdziło 3/3, 2/2, 1/1 i 1/1 wpisów.

## 5a — właściwe karty i wspólne Kompendium

- **Stuk-puk? Tańcz!** — trzy wpisy i ich opracowanie są na karcie `content/anomalie/stuk-puk-tancz.md`, w sekcji `## Opis`, zgodnie z ADR 0026. Źródło ma nagłówek „Stuk-puk? Tańcz!”, lecz wewnętrzny identyfikator `T-04-10-06-b` nazywa „Chcesz oberwać? Boleśnie?”. Oba oznaczenia zachowano na kartach `stuk-puk-tancz` i `chcesz-oberwach-bolesnie`; nie rozstrzygnięto, czy chodzi o tę samą Anomalię ani czy opis dotyczy istoty z Montowni. Wpis stwierdza wspólny stan bytu w kształcie puszki i owiniętych osobników, ale nie utożsamiono ich z Czarującymi lub Opętanymi Różowymi Trzewikami.
- **Baba Jaga** — `F-02-10-18-b · Baba Jaga-B` przypisano Zamarzającemu niewolnikowi; źródło mówi, że Drżący z zimna niewolnik z kopalni dzieli z nim jeden wpis Kompendium. `F-02-10-18-a · Baba Jaga-A` przypisano Wybudzonemu sąsiadowi; jego wpis również dzieli Kompendium z Zamarzającym niewolnikiem, a Powstały sąsiad — z Wybudzonym. Oba teksty Baba Jagi umieszczono po jednym razie na karcie `zamarzajacy-niewolnik-z-kopalni`; karta `wybudzony-sasiad` wyjaśnia relację i odsyła do wspólnego miejsca, bez duplikowania cytatów.
- **Peccatulum Superbiae** i **Peccatulum Luxuriae** — po jednym wpisie, odpowiednio na własnych kartach. Refleksję o kole przypisano autorowi, nie Anomalii. Przy Luxuriae zachowano nierozstrzygnięte „…Bo nie pierwszy raz widzę takie spojrzenie”: zapis nie wskazuje, kto jest obserwatorem ani co zna z wcześniejszego doświadczenia.

## 5b — postacie i granice odczytania

- Wpis o lodowym niewolniku potwierdza dopiskiem, że po rozbiciu głowy Sinclair został później przywrócony przez Kierownika. Karty Dantego i Sinclaira odnotowują skutek, nie domyślają się użycia zegara ani przeżyć Sinclaira.
- Końcowa wypowiedź w dzienniku Stuk-puk? Tańcz! zwraca się do Sinclaira po imieniu po tym, jak wstążka oplata Hong Lu; odpowiedź Hong Lu na jego stronie zachowuje jego ocenę „wyjątkowego doświadczenia”. Źródło nie wyjaśnia, co uruchomiło wstążkę.
- Wpis Baba Jaga-B wspomina rodzinne strony, gdzie sople miały wyrastać nawet na ludziach zamarzających podczas snu. Zestawiono to na karcie Rodion z jej wcześniejszą wzmianką o mrozie, ale nie przypisano jej autorstwa wpisu. Wzmianki w tym samym dzienniku o Gregu, Fauście i „Barwnym Fikserze” pozostają w cytacie; nie opisują ich działań ani nie uzasadniają nowych wniosków na kartach tych postaci.
- Etykiety `TETH`/`ZAYIN` i nagłówkowe pola źródła nie zostały przeniesione do prozy jako nowe ustalenia. Dwa zapisy Baba Jagi ani wygląd opisany w dzienniku nie przesądzają, jak powstały te istoty.

## 5c — Lodowa Goleń i Różowe Pożądanie

Archiwa wyposażenia już zawierają jawne przypisania katalogowe: `2026-12-19-277-lodowa-golen-ego.md` opisuje Lodową Goleń Rodion jako `TETH · Baba Jaga` i „Wyłączny Sprzęt E.G.O Rodion”; `2026-12-18-273-rozowe-pozadanie-ego.md` opisuje Różowe Pożądanie Ishmael jako `TETH · Różowe Trzewiki` i „Wyłączny Sprzęt E.G.O Ishmael”. Źródło 5 dostarcza dwóch wpisów oznaczonych Baba Jaga-A/B i powiązanych z nazwami wariantów, a źródło 4 wiąże wspólny dziennik Czarujących i Opętanych Różowych Trzewików z rodziną Różowych Trzewików.

To dowód **przypisania katalogowego na poziomie rodziny Anomalii**, nie tylko podobieństwo nazwy ani sam tag: wartości `tagi_karty` na kartach E.G.O są odwzorowaniem nagłówków archiwalnych. Nie wynika z tego, który konkretny wariant był źródłem danego E.G.O, jak je pozyskano ani że znaleziono je w filii. Te rozróżnienia dopisano do obu kart E.G.O i do pojęcia [[ego|E.G.O]]. Pytanie o przejście wyposażenia z filii w E.G.O Grzeszników pozostaje otwarte.

## Granica, kwerenda i kontrole

`rozgrywka/postep.json` pozostał bez zmian; granica nadal wynosi `propozycja-pracy`. Nie użyto archiwum przyszłości. Kwerenda ADR 0033 objęła 87 węzłów (46 z hipotezami); wszystkie mają uzasadniony werdykt, a `npm run kwerenda -- --sprawdz docs/audits/2026-12-20-kwerenda-dzienniki-anomalii-5.md` zakończyło się wynikiem **87 zamkniętych, 0 otwartych**.

Po uzupełnieniu dwóch cytatów Baba Jagi końcowe kontrole przeszły: `npm run zapis` — pokrycie wszystkich siedmiu wpisów archiwum 285; porównanie źródło–archiwum — 7/7; `npm test` — 109/109; `npm run przyszlosc -- --sprawdz` — zaliczone; `npm run build` — zaliczone (164 sceny, 50 postaci, 11 873 powiązania); `npm run dlugosc` — 0 uwag i 0 przekroczonych limitów; `git diff --check` — zaliczone.
