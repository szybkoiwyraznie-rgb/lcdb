# Pętla Jakości — audyt i wzbogacenia (2026-12-28)

Zakres: materiał już rozegrany do `gdzies-w-gniezdzie-k-corp` (182 sceny). `rozgrywka/postep.json` nie był przesuwany.

## 5a — najsłabsze elementy

Kontrole inwentaryzacyjne: wszystkie 182 sceny mają `## Analiza`, a wszystkie karty `content/konteksty/` mają co najmniej jedną kwerendę zewnętrzną. Najkrótsze analizy (widoczny tekst `## Analiza`, mediana 1769 znaków) to: `wieczor-romantechniki` (516), `gwar-w-drodze` (530), `spelniona-umowa` (583), `napad` (593), `kuchnia-przetrwania` (636) i `wiek-czlowieka` (659). Pierwsza z nich po najkrótszych — `gwar-w-drodze` — była już wzbogacona w Pętli z 2026-12-20 i pozostaje krótka z wyboru; `napad` świadomie pominięto, bo jego analiza już rozdziela relację Samjo, przypuszczenie Outis i warunkowe „jeśli” Faust. Do enrichcji wybrano więc trzy najkrótsze analizy, w których zapis pozwala rozdzielić to, co tekst mieszał:

- **„Wieczór Romantechniki”** — analiza mówiła ogólnie o „wspomnieniu”, nie rozdzielając przywoływanej rozmowy z Dongrangiem i Dongbaek (kwestie ze znakami zapytania) od głosu Yi Sanga z teraźniejszości.
- **„Spełniona umowa”** — jedno zdanie zestawiało spełnienie warunków umowy z pytaniem o jej treść; Samjo treści nie podaje (przeciera okulary), a poganianie Ryōshū skrótami ginęło w streszczeniu.
- **„Kuchnia przetrwania”** — ostatnie zdania nie nazywały pomocników przy stanowiskach ani strony, od której słychać gaszenie papierosa.

Osobny, konkretny deficyt wykryła kwerenda: 5 węzłów z brakami wzmianki (ADR 0036) — karty frakcji milczały o własnych nowych istotach i miejscach. To one trafiły do wzbogaceń obok analiz. Dla porządku: karty bez żadnego `{{model}}` ani `{{kwerenda}}` (19 postaci, 84 przeciwników, 15 Anomalii w puli kandydatów) nie są automatycznie usterkami — hipotezy nie są obowiązkowe (ADR 0033 pkt 7), a przeciwnicy drobni opisują fakty starć bez otwartego pytania; puli nie uzupełniano „na ilość”.

## 5b — braki względem archiwów

- Zestawienia przeciwników finału (archiwa 345, 341 i wcześniejsze lochowe) mają karty dla każdej nazwy — `npm run zapis` pilnuje tego pokrycia (ADR 0019). Nie znaleziono postaci, frakcji ani miejsca z finału bez karty.
- Sang Yi i Aseah pozostają bez kart postaci: materiałem są wyłącznie sceny Głębi Jaźni i wystąpienie w kwadratowym pokoju, za mało na samodzielną kartę (por. audyt `2026-12-21-audyt-glebia-jazni-yi-sanga.md`). Ich kwestie żyją w analizach scen.
- Sekcja „Wezwanie z zarządu” na karcie K Corp. urywała się przed finałem („Nie wiadomo, co Alfons chce mu powiedzieć”), choć finał pokazuje Alfonso wprost — domknięto ją sceną wymazania pamięci. Przy okazji sprostowano pisownię imienia (archiwa: „Alfonso”).
- Pytania otwarte bez hipotezy celowo zostawiono otwartymi tam, gdzie źródła nie dają przesłanki: treść umowy z K Corp. (Samjo jej nie podaje), pochodzenie skwierczenia papierosów w kuchni, przedmiot wyboru Dongbaek. Żadnej z tych kwestii nie domknięto nową hipotezą.

## 5c — wybrane wzbogacenia

- **Brakujące wzmianki frakcji (5 węzłów):** wikilink do Zaułków na karcie gangu Tingtang; sekcje „Podniesieni przez Złotą Gałąź” i „Dongrang w Głębi Jaźni” na karcie K Corp.; sekcja „Kamelia Dongbaek” na karcie Sojuszu (Ślepy Deszcz-Kamelia ze Starymi Parasolami, rozkwitła Kamelia z kwiatami, odrodzony Czerwony Arkusz Marile’a); akapit o anomaliach lochu 4-54 na karcie dawnego L Corp.; zdjęcie deklaracji N Corp. z karty Wyobrażonego Poborcy, który jest ciałem obcym pod przebraniem poborcy.
- **„Wieczór Romantechniki”** rozdziela warstwy: przywoływana rozmowa (Dongrang wypomina zarwaną noc, Dongbaek przypomina o jedzeniu, Yi Sang nazywa dzieło Lustrem) i głos Yi Sanga z teraźniejszości, który po latach nie umie rozdzielić żalu i wzruszenia.
- **„Spełniona umowa”** oddziela spełnienie warunków (Meursault i Dongrang, Gałąź zabrana „sprzed nosa”) od nieujawnionej treści umowy; unikanie Samjo opisano jego własnym gestem z narracji, a poprawkę Ryōshū wobec tłumaczeń Sinclaira zachowano w kolejności zapisu.
- **„Kuchnia przetrwania”** nazywa pomocników (kura dla Ryōshū od Sinclaira, puszka otwierana przez Yi Sanga na prośbę Gregora: „Uczynię tak”) i przypisuje gaszenie papierosa jedynie stronie Gregora, skąd je słychać; samo skwierczenie pozostaje bez wyjaśnienia, a wspólne milczenie kucharzy — faktem zapisu.
- Zmiany odnotowano wpisem na górze `content/co-nowego.md` (2026-12-28). Do porcji treści uruchomiono kwerendę ADR 0033 (`docs/audits/2026-12-28-kwerenda-pr-21.md`, 403 węzły, werdykty zamknięte); edycje poprawek imienia Alfonso objęto tą samą kwerendą po scaleniu nowych węzłów.

## Kontrole

`npm test` — 109/109; `npm run zapis` — kod 0 (329 archiwów); `npm run przyszlosc -- --sprawdz` — czysty; `npm run build` i `npm run build:single -- --out /tmp/lcdb-single.html` — bez błędów (182 sceny, 50 postaci, 12 703 powiązania); `npm run dlugosc` — przekroczeń 0, uwagi 6 (bez zmian: `kolo-dziewieciu-we-wspomnieniach` strona/sekcja/podsekcja `???`, `pak` sekcja i podsekcja „Sala projekcyjna”, `sala-projekcyjna` podsekcja); `npm run kwerenda -- --sprawdz docs/audits/2026-12-28-kwerenda-pr-21.md` — 403 zamknięte, kod 0. Propozycja podziału dla uwag długości bez zmian z poprzednich raportów: najpierw `kolo-dziewieciu-we-wspomnieniach` (strona na 80% limitu), potem podsekcje scen `pak`/`sala-projekcyjna` — podział na polecenie właściciela, nigdy skracanie treści pod próg.
