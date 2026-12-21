# Audyt dostawy: Dzienniki Anomalii 8

Źródło: Google Drive `dzienniki_anomalii_8.md`, ID `1fT4OAP_iBjgOFVzqSelGeTXUbvEAw2EL`, 2 482 B. Pobrano cały plik przez `download_file`; lokalna kopia robocza znajduje się w ignorowanym przez Git `google_drive/dzienniki_anomalii_8.md`. Rozmiar pobrania zgadza się z metadanymi. Plik ma 38 wierszy i 37 zakończeń CRLF (ostatni wiersz bez znaku końca wiersza). Archiwum: `rozgrywka/zapisy/2026-12-20-288-dzienniki-anomalii-akta.md`.

## Zakres i metadane

Źródło ma dwa nagłówki:

- **Dron filmujący K Corp.** — cechy `K Corp.`, klasa `ZAYIN`; źródło stwierdza, że w danych gry brak dziennika. Nie utworzono fikcyjnego wpisu ani cytatu dla drona.
- **Spiżowy Byk - Łzawiący** — cechy `—`, klasa `TETH`, identyfikator `M-01-11-07-tear`; jeden wpis obserwacji, czternaście punktów i trzy końcowe, niepodpisane kwestie.

Cechy, klasy, identyfikator i informacja o braku dziennika są metadanymi nagłówków. Zachowałem je w komentarzach HTML archiwum, poza treścią wpisu i pokryciem ADR 0017; nie przeniosłem klas ani identyfikatora do prozy jako nowych ustaleń fabularnych.

## Wierne archiwum i właściwe karty

Pełny wpis Spiżowego Byka umieszczono w archiwum 288 i w sekcji `### Dziennik obserwacji` jego karty (`content/anomalie/spizowy-byk-lzawiacy.md`). Porównanie źródła, archiwum i cytatu na karcie potwierdziło identyczność tekstu po jedynej normalizacji zakończeń CRLF do LF. Zostawiono źródłowe spacje końcowe w punktach listy, które pełnią funkcję łamania wiersza.

Obserwator widzi sinawą rdzę i wzory przypominające ślady rozżarzenia; stop miedzi i cynku jest jego przypuszczeniem, nie wynikiem pomiaru. Także ludzki kształt wewnątrz Byka pozostaje hipotezą. Raport opisuje rozgrzane ciało, oparzenia, gaz lub parę przy głowie, gwałtowne ruchy, przygniatanie Grzeszników i atak czegoś przypuszczalnie ludzkiego. Wzmianka o przygnębieniu i krótkim bezruchu nie rozstrzyga mechanizmu. Po rozkazie zniszczenia głowy obserwator nie widzi już domniemanej postaci w walce; nie ustala, co się z nią stało.

Zapis przy Byku dodaje, że drony K Corp. fotografują Grzeszników i że obserwator widzi pobudzenie Anomalii przy kolejnych zdjęciach, a wraz z tym trudniejszą walkę. Sam zastrzega, że nie zna przyczyny ani mechanizmu; jego prośba o zniszczenie dronów nie dowodzi, że to one wywołują zachowanie Byka. W końcowych kwestiach nie wskazano autorów ani adresata. Nie przypisałem ich Gregorowi, Faust ani innemu Grzesznikowi; „Faust się tym zajmie” nie określa, czym dokładnie.

Na karcie Drona (`content/przeciwnicy/dron-filmujacy-k-corp.md`) dodano opracowanie obserwacji z dziennika przy Byku, bez cytowania jej jako raportu samego drona — zgodnie z ADR 0026. Otwarty wątek `content/watki/kamery-w-gniezdzie.md` uwzględnia fotografowanie Grzeszników i reakcję Byka, ale pozostawia bez odpowiedzi pytanie o odbiorcę i cel nagrań. W `content/konteksty/boska-komedia.md` dopisano ostrożne zestawienie domniemanej ludzkiej postaci z motywem człowieka w spiżowym byku: raport nie potwierdza tożsamości postaci ani źródła krzyku. `content/co-nowego.md` streszcza dostawę. Nie zmieniano postępu fabuły.

## Kwerenda i granica

Kwerenda ADR 0033 obejmuje cztery bezpośrednio zmienione karty — Spiżowego Byka, Drona filmującego, wątku kamer i kontekstu *Boskiej komedii* — oraz wszystkie ich węzły w zasięgu. Audyt `docs/audits/2026-12-20-kwerenda-dzienniki-anomalii-8.md` zamyka **37 węzłów, 0 otwartych**. Powiązane karty postaci, scen, miejsca i frakcji pozostawiono bez zmian tam, gdzie źródło nie dodawało wiadomości ani nie rozstrzygało istniejących pytań.

`rozgrywka/postep.json` pozostał bez zmian; źródło nie dodaje sceny, dialogu ani nowej granicy opowieści. Nie użyto archiwum przyszłości.

## Kontrole

- `npm run zapis` — zaliczone; 516 bloków cytatów sprawdzonych, a każdy wiersz archiwum akt 281–288 ma pokrycie na karcie encji.
- `npm run kwerenda -- --sprawdz docs/audits/2026-12-20-kwerenda-dzienniki-anomalii-8.md` — zaliczone; 37 zamkniętych, 0 otwartych.
- Niezależne porównanie źródła, archiwum i cytatu 288 — zgodność po normalizacji CRLF do LF; jeden wpis i wszystkie trzy końcowe kwestie zachowane.
- `npm test` — 109/109.
- `npm run build` i `npm run build:single -- --out /tmp/lcdb-single.html` — zaliczone; 164 sceny, 50 postaci, 11 873 powiązania.
- `npm run dlugosc` — 0 uwag, 0 przekroczonych limitów.
- `npm run przyszlosc -- --sprawdz` — zaliczone; żaden czekający wpis nie wszedł do kart kroniki.
- `git diff --check` zwraca kod 2 z powodu 122 celowych spacji końcowych w blokach `:::zapis` pięciu śledzonych kart (`czworonozna-bestia.md`, `rosolek-a-k-a-bongi.md`, `spizowy-byk-lzawiacy.md`, `wijaca-sie-bestia.md`, `n-corp.md`) — w tym 13 nowych łamań wiersza z tego wpisu. Archiwum 288 zachowuje ponadto 13 takich spacji źródłowych w nowym, nieśledzonym pliku; cytaty i archiwum porównano niezależnie, poza nimi nie wykryto diagnostyk.
