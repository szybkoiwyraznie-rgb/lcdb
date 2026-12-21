# Audyt dostawy: Dzienniki Anomalii 6

Źródło: Google Drive `dzienniki_anomalii_6.md`, ID `1fZolCjizL4tHKhYLxX0GwLW4Cp8YtIpq` (8 415 B). Odczytano pełny plik: 153 wiersze z zakończeniami CRLF. Archiwum kroniki: `rozgrywka/zapisy/2026-12-20-286-dzienniki-anomalii-akta.md`.

## Zakres źródła

Plik opisuje trzy dzienniki, po trzy wpisy każdy:

- **Prący naprzód Inkwizytor** — wspólny wpis z **Inkwizytorem, w Którym Jest Wszystko**;
- **Pełzający Inkwizytor** — wspólny wpis z **Czworonożną Bestią**;
- **Wijąca się Bestia** — wspólny wpis z **Wijącym się Inkwizytorem**.

Każdy wspólny zapis umieszczono tylko raz: dziennik dwóch Inkwizytorów znajduje się w sekcji „Dziennik obserwacji” karty N Corp., a dzienniki Pełzającego Inkwizytora z Czworonożną Bestią oraz Wijącej się Bestii z Wijącym się Inkwizytorem — na kartach wiodących Anomalii. Powiązane karty przeciwników zawierają opracowania i odsyłacze, bez duplikowania pełnych cytatów. Opisy dotyczą ciał i zachowań zaobserwowanych podczas walki; nie wyjaśniają pochodzenia tych istot, ich związku z Korozją E.G.O ani rzekomej nieśmiertelności. „Korozja Anomalii”, klasy zagrożenia i identyfikatory katalogowe to metadane źródłowe. Nie przeniesiono ich jako nowych twierdzeń fabularnych.

W wymianie z pierwszego dziennika ktoś zwraca się do Heathcliffa po imieniu, więc jego karta odnotowuje wyłącznie to bezpośrednie odniesienie. Anonimowego autorstwa pozostałych kwestii nie rozstrzygnięto: zwrot do „Greg~” nie wskazuje autora, a określenie „białowłosa” nie wystarcza do wskazania Faust. Nie utożsamiono też bezimiennego „robaczego jegomościa” z Gregorem ani Heathcliffem; późniejsze wezwanie Heathcliffa nie rozstrzyga, do kogo odnosi się wcześniejsze „jego ręka”. W dzienniku Wijącej się Bestii nie ustalono, kto wypowiada odpowiedź o wykonywaniu rozkazów ani co Dante na nią odpowiedział.

## Archiwum i ADR 0017

Archiwum 286 zachowuje źródłową kolejność. Porównanie wiersz po wierszu potwierdziło, że po usunięciu komentarza proweniencyjnego i odwinięciu komentarzy metadanych sekwencja 153 wierszy jest identyczna ze źródłem; znormalizowano jedynie zakończenia CRLF do LF. Osiemnaście wierszy metadanych (cechy, klasy, identyfikatory i adnotacje o współdzielonych wpisach) pozostaje zachowanych znak w znak w komentarzach HTML, poza tekstem dzienników i cytowaniem na kartach. To samo rozróżnienie między metryką nagłówka a treścią wpisu opisano przy wcześniejszych paczkach.

`npm run zapis` zalicza archiwum 286 i potwierdza pokrycie cytatami wszystkich wierszy treści akt. Brama pomija komentarze HTML, dlatego sam wynik narzędzia nie stanowi sprawdzenia tych 18 wierszy metadanych; ich zachowanie potwierdziło osobne porównanie źródło–archiwum. Nie przypisano metadanych do prozy ani nie przedstawiono ich jako wypowiedzi obserwatorów.

## Wpływ na karty

- `content/anomalie/czworonozna-bestia.md` i `content/przeciwnicy/pelzajacy-inkwizytor-n-corp.md`: wspólny opis ciała, wybierania osłabionych celów i doświadczenia anonimowej autorki; bez ustalania jej tożsamości ani związku ognia z pochodzeniem Bestii.
- `content/anomalie/wijaca-sie-bestia.md` i `content/przeciwnicy/wijacy-sie-inkwizytor.md`: wspólny zapis o wężach i uduszonej, lecz nadal poruszającej się istocie; obserwacja nie została zamieniona w twierdzenie o nieśmiertelności.
- `content/frakcje/n-corp.md` oraz karty trzech Inkwizytorów: opis wspólnego zapisu o mięśniach i oczach; zachowano różnicę między pierwszym błędnym rozpoznaniem „gliny” a późniejszą obserwacją. Wnioski autora, że rozgniecione skupiska nie odrastają, a chwytający atak chyba zniknął, opisano jako przypuszczenia, nie pewniki. Na karcie N Corp. wymiana imiennie zwraca się do Heathcliffa.
- `content/postacie/dante.md` notuje anonimową wdzięczność za przywrócenie do życia i prośbę o miejsce z tyłu, bez przypisywania autorstwa ani odpowiedzi Dantemu. `content/postacie/heathcliff.md` odnotowuje, że w wymianie zwrócono się do niego po imieniu; sąsiednich, nieoznaczonych kwestii nie przypisuje mu.
- `content/co-nowego.md` streszcza dostawę bez rozstrzygania otwartych pytań.

Nie dodano nowej hipotezy tylko po to, by powtórzyć otwarte pytania. Wcześniejsze pytania o pochodzenie Inkwizytorów, Korozję E.G.O, klasyfikację Anomalii i pamięć Dantego pozostały otwarte; kwerenda wskazała je do jawnego przeglądu.

## Kwerenda i granica

Kwerenda ADR 0033 od `5717a3f` obejmuje 14 bezpośrednio zmienionych kart (dziewięć związanych z dziennikami i pięć analiz scen), 108 węzłów, w tym 52 z hipotezami. Każdy węzeł ma uzasadniony werdykt; `npm run kwerenda -- --sprawdz docs/audits/2026-12-20-kwerenda-dzienniki-anomalii-6.md` potwierdza **108 zamkniętych, 0 otwartych**. `rozgrywka/postep.json` bez zmian; materiały z archiwum przyszłości nie zostały użyte.

## Kontrole

- `npm test` — 109/109.
- `npm run zapis` — zaliczone; 507 bloków `:::zapis` sprawdzonych, w tym pełne pokrycie archiwum 286.
- `npm run przyszlosc -- --sprawdz` — zaliczone; żaden czekający wpis nie wszedł do kart.
- `npm run build` i `npm run build:single -- --out /tmp/lcdb-single.html` — zaliczone; 164 sceny, 50 postaci, 11 878 powiązań.
- `npm run dlugosc` — 0 uwag i 0 przekroczonych limitów.
- `git diff --check` kończy się kodem 2 z 70 ostrzeżeniami o źródłowych podwójnych spacjach na końcach cytowanych wierszy w trzech blokach `:::zapis`; zachowano je jako znaczniki łamania wiersza. Cytaty zweryfikowano przez `npm run zapis` i niezależne porównanie ze źródłem; nie ma innych diagnostyk.
