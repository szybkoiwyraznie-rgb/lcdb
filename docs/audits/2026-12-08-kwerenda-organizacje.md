# Kwerenda powiązań po dostawie (2026-12-08)

Zakres zmian: `od d227675` · zmienione karty: `biuro-trzonowiec`, `kciuk`, `klan-kurokumo`, `n-corp`, `nagel-und-hammer`, `r-corp`, `srodkowy-palec`, `stowarzyszenie-hana`, `stowarzyszenie-seven`, `stowarzyszenie-zwei`, `skrzydla`, `stowarzyszenia-i-biura`, `poludniowa-sekcja-6-stowarzyszenia-zwei-sinclair` · głębokość: 1 (ADR 0033).

Werdykt na **każdym** węźle wypełnia znamiona DONE dostawy. Węzły z hipotezami wymagają jawnej decyzji:
aktualizacja (z `interpretacje:` wg ADR 0007) albo „bez zmian — dostawa nic nie zmienia w tym temacie”.

- [x] `biuro-trzonowiec` — frakcja, dystans 0 (zmiana)
    **Werdykt:** PRZEJRZANO — zlecenie „od samego R Corp.” dostało link do nowej karty; reszta karty bez zmian.

- [x] `kciuk` — frakcja, dystans 0 (zmiana)
    - hipoteza pewnosc=55: „Czy Środkowy Palec stoi w porządku syndykatów pod Kciukiem?”
    **Werdykt:** PRZEJRZANO — nowa karta frakcji: władza przez dyscyplinę, rangi syndykatów (kumicho–wakashu), sankcja cielesna, występowanie wyłącznie w tle Tożsamości, hipoteza o Środkowym Palcu (55).

- [x] `klan-kurokumo` — frakcja, dystans 0 (zmiana)
    - hipoteza pewnosc=50: „Czy Klan Kurokumo i rodzina Środkowego Palca mają wspólny szczyt?”
    **Werdykt:** PRZEJRZANO — wzmianka o Kciuku dostała link [[kciuk]]; treść karty bez zmian.

- [x] `n-corp` — frakcja, dystans 0 (zmiana)
    - hipoteza pewnosc=85: „Czy N Corp. jest jednym z 26 Skrzydeł Miasta?”
    - hipoteza pewnosc=45: „Dlaczego Outis kojarzy przywiązanie do pamiątki po zmarłej z N Corp.?”
    - hipoteza pewnosc=45: „Dlaczego N Corp. wysłało ludzi tam, gdzie jedzie wyprawa?”
    **Werdykt:** PRZEJRZANO — sekcja `## Inkwizytorzy` odsyła teraz do karty `nagel-und-hammer`; hierarchia Młotów opisana na nowej karcie, tu zostaje widok od strony Skrzydła.

- [x] `nagel-und-hammer` — frakcja, dystans 0 (zmiana)
    - hipoteza pewnosc=45: „Czy Nagel und Hammer to zakon, oddział Skrzydła, czy osobna organizacja?”
    **Werdykt:** PRZEJRZANO — nowa karta frakcji: godło, dwa oblicza (oddział na drodze do Calw i hierarchia Młotów w lustrze), rozkazy Surowych i Dostojnych Inkwizytorów, pytanie o status organizacji (45).

- [x] `r-corp` — frakcja, dystans 0 (zmiana)
    - hipoteza pewnosc=40: „Czym R Corp. różni się od innych Skrzydeł, które kronika już zna?”
    **Werdykt:** PRZEJRZANO — nowa karta Skrzydła: zleceniodawca najwyższej rangi, miara uznania biura, granica wiedzy (brak Gniazda i Osobliwości), pytanie o profil Skrzydła (40).

- [x] `srodkowy-palec` — frakcja, dystans 0 (zmiana)
    - hipoteza pewnosc=55: „Czy Środkowy Palec stoi w porządku syndykatów pod Kciukiem?”
    **Werdykt:** PRZEJRZANO — wzmianka o Kciuku dostała link; hipoteza o miejscu Palca w porządku syndykatów została powtórzona na karcie `kciuk` z tym samym pytaniem, więc tu bez zmian treści (LESSONS 1.6b — nie dublujemy pytań; na `kciuk` stoi wersja pełniejsza).

- [x] `stowarzyszenie-hana` — frakcja, dystans 0 (zmiana)
    - hipoteza pewnosc=70: „Czy Stowarzyszenie Hana stoi ponad wszystkimi pozostałymi Stowarzyszeniami Miasta?”
    **Werdykt:** PRZEJRZANO — nowa karta: oś porządku Fikserów, kontrola stopni i licencji, egzaminy oddane Stowarzyszeniom, granica wiedzy (nikt z Hany się nie pojawił), hipoteza 70 przeniesiona z `stowarzyszenia-i-biura` w pełniejszym brzmieniu.

- [x] `stowarzyszenie-seven` — frakcja, dystans 0 (zmiana)
    **Werdykt:** PRZEJRZANO — karta wskazuje teraz Zwei i Hanę obok siebie; treść bez zmian.

- [x] `stowarzyszenie-zwei` — frakcja, dystans 0 (zmiana)
    - hipoteza pewnosc=50: „Czym Zwei zajmuje się poza egzaminowaniem kandydatów?”
    **Werdykt:** PRZEJRZANO — nowa karta: credo tarczy, dwustopniowy egzamin, miejsce w hierarchii pod Haną, występowanie w dwóch Tożsamościach jednej sekcji, pytanie o specjalność (50).

- [x] `skrzydla` — pojecie, dystans 0 (zmiana)
    - hipoteza pewnosc=95: „Czy „Skrzydło” to miano wielkiej korporacji, takiej jak L Corp.?”
    - ostatnia interpretacje: 2026-12-03 12:00
    **Werdykt:** PRZEJRZANO — usunięte zdanie „piąta nazwa nie ma jeszcze własnej karty”, R Corp. dostało link; karta nie twierdzi już czegoś nieprawdziwego.

- [x] `stowarzyszenia-i-biura` — pojecie, dystans 0 (zmiana)
    - hipoteza pewnosc=70: „Czy Stowarzyszenie Hana stoi ponad wszystkimi pozostałymi Stowarzyszeniami Miasta?”
    **Werdykt:** PRZEJRZANO — Hana i Zwei dostały linki w prozie; hipoteza o Hanie zostaje, bo pełniejsze brzmienie stoi teraz na karcie frakcji (bez duplikatu treści).

- [x] `poludniowa-sekcja-6-stowarzyszenia-zwei-sinclair` — tozsamosc, dystans 0 (zmiana)
    **Werdykt:** PRZEJRZANO — karta Tożsamości wskazuje teraz [[stowarzyszenie-zwei]] i [[stowarzyszenie-hana]]; opis i kwestie bez zmian.

- [x] `gniazda` — dzielnica, dystans 1 (↳ skrzydla)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `zaulki` — dzielnica, dystans 1 (↳ skrzydla)
    - hipoteza pewnosc=95: „Czy Zaułki są przeciwieństwem Gniazda?”
    - ostatnia interpretacje: 2026-12-03 19:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `etap-filia-d-02` — epizod, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=45: „Czy piosenka mówi głosem Grzeszników?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `gniazdo-k-corp` — epizod, dystans 1 (↳ n-corp)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `d-corp` — frakcja, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=50: „Czy D Corp. to korporacja, do której należy Dystrykt 4?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `g-corp` — frakcja, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=95: „Czy G Corp. upadło tak jak L Corp.?”
    - hipoteza pewnosc=95: „Czy weterani z robaczymi głowami to dawni pracownicy G Corp.?”
    - ostatnia interpretacje: 2026-12-01 12:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `j-corp` — frakcja, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=90: „Czy J Corp. to korporacja, do której należy Dystrykt 10?”
    - ostatnia interpretacje: 2026-12-03 19:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `k-corp` — frakcja, dystans 1 (↳ r-corp)
    - hipoteza pewnosc=60: „Czy K Corp. zajmuje się krwią i leczeniem?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `limbus-company` — frakcja, dystans 1 (↳ poludniowa-sekcja-6-stowarzyszenia-zwei-sinclair)
    **Werdykt:** PRZEJRZANO — H Corp. pozostaje bez karty zgodnie z ADR 0035 (jedna wzmianka); karta bez zmian.

- [x] `lobotomy-corporation` — frakcja, dystans 1 (↳ n-corp)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `anomalie` — pojecie, dystans 1 (↳ skrzydla)
    - hipoteza pewnosc=80: „Czy Anomalie zostały w filiach po Lobotomy Corporation?”
    - hipoteza pewnosc=55: „Czy podział Anomalii na pięć klas obowiązuje także dziś?”
    - ostatnia interpretacje: 2026-12-04 09:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `biale-noce-i-ciemne-dni` — pojecie, dystans 1 (↳ skrzydla)
    - hipoteza pewnosc=60: „Czym były Białe Noce i Ciemne Dni oraz dlaczego Gniazdo L wciąż nie ma nowego Skrzydła?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `dzierzaca` — pojecie, dystans 1 (↳ n-corp)
    **Werdykt:** PRZEJRZANO — doktryna Dzierżącej jest tłem karty `nagel-und-hammer`; karta pojęcia bez zmian.

- [x] `fikserzy` — pojecie, dystans 1 (↳ biuro-trzonowiec)
    - hipoteza pewnosc=95: „Co oznacza miano Barwnego Fiksera przy przydomku Szkarłatne Spojrzenie?”
    **Werdykt:** PRZEJRZANO — hierarchia Stowarzyszeń opisana teraz na kartach Zwei i Hany; tu zostaje opis zawodu i stopni.

- [x] `herezja` — pojecie, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=50: „Kogo N Corp. naprawdę nazywa heretykami?”
    **Werdykt:** PRZEJRZANO — karta pojęcia wskazuje Inkwizycję; treść bez zmian.

- [x] `miasto-i-gniazda` — pojecie, dystans 1 (↳ n-corp)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `osobliwosc` — pojecie, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=60: „Co łączy pociski HP K Corp. ze zdolnością Dantego?”
    - hipoteza pewnosc=60: „Po co K Corp. handluje leczeniem, jeśli jego Osobliwość sama leczy pracowników?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `syndykaty` — pojecie, dystans 1 (↳ kciuk)
    - hipoteza pewnosc=60: „Czy syndykat różni się czymś od Stowarzyszenia i biura Fikserów?”
    **Werdykt:** PRZEJRZANO — Kciuk jest pierwszym nazwanym Palcem z kartą; karta syndykatów bez nowej sekcji, bo mówi o kategorii, nie o rodzinie.

- [x] `tozsamosci` — pojecie, dystans 1 (↳ n-corp)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `aya` — postac, dystans 1 (↳ stowarzyszenia-i-biura)
    **Werdykt:** bez zmian — postać z Prologu.

- [x] `dante` — postac, dystans 1 (↳ nagel-und-hammer)
    - hipoteza pewnosc=40: „Czy utrata pamięci Dantego jest ceną kontraktu, a nie tylko skutkiem zegarowej głowy?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `don-quixote` — postac, dystans 1 (↳ n-corp)
    **Werdykt:** bez zmian — postać występuje tylko w tle Nowych kart organizacji.

- [x] `effie` — postac, dystans 1 (↳ n-corp)
    **Werdykt:** bez zmian — postać nie występuje w tej zmianie.

- [x] `faust` — postac, dystans 1 (↳ n-corp)
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** bez zmian — cytat o Nagel und Hammer jest już na jej karcie.

- [x] `gregor` — postac, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=95: „Czy Gregor walczył w wojnie Gniazd?”
    - ostatnia interpretacje: 2026-12-01 22:00
    **Werdykt:** bez zmian — karta bez zmian.

- [x] `heathcliff` — postac, dystans 1 (↳ n-corp)
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** bez zmian — karta bez zmian.

- [x] `hong-lu` — postac, dystans 1 (↳ klan-kurokumo)
    **Werdykt:** PRZEJRZANO — Kciuk jest tłem jego Tożsamości; karta bez zmian.

- [x] `hopkins` — postac, dystans 1 (↳ skrzydla)
    - hipoteza pewnosc=65: „Czy Hopkins zaplanował zdradę przed wejściem do filii?”
    - hipoteza pewnosc=50: „Czy Hopkins raportuje komuś spoza biura?”
    - ostatnia interpretacje: 2026-11-30 23:30
    **Werdykt:** PRZEJRZANO — „Biuro Fikserów” wciąż bez karty: to nazwa ogólna, nie organizacja (ADR 0035 p. 2).

- [x] `ishmael` — postac, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=55: „Dlaczego Ishmael od początku jest wroga wobec Yuri?”
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** bez zmian — karta bez zmian.

- [x] `meursault` — postac, dystans 1 (↳ srodkowy-palec)
    **Werdykt:** PRZEJRZANO — Środkowy Palec jako drugi Palec w kronice; karta bez zmian.

- [x] `outis` — postac, dystans 1 (↳ biuro-trzonowiec)
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** bez zmian — karta bez zmian.

- [x] `rodion` — postac, dystans 1 (↳ n-corp)
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** bez zmian — karta bez zmian.

- [x] `ryoshu` — postac, dystans 1 (↳ stowarzyszenie-seven)
    **Werdykt:** bez zmian — karta bez zmian.

- [x] `saude` — postac, dystans 1 (↳ n-corp)
    **Werdykt:** bez zmian — postać nie występuje w tej zmianie.

- [x] `siegfried` — postac, dystans 1 (↳ n-corp)
    **Werdykt:** PRZEJRZANO — „Klub Znamienitych Fikserów z Gniazd” zostaje bez karty (jedna wzmianka, ADR 0035 p. 2); karta bez zmian.

- [x] `sinclair` — postac, dystans 1 (↳ stowarzyszenie-zwei)
    **Werdykt:** PRZEJRZANO — jego Tożsamość wskazuje teraz kartę Zwei; karta postaci bez zmian.

- [x] `sonya` — postac, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=60: „Czy Jurodiwi wiedzą, że ich przywódca pracuje dla N Corp.?”
    **Werdykt:** bez zmian — postać nie występuje w tej zmianie.

- [x] `vergilius` — postac, dystans 1 (↳ stowarzyszenia-i-biura)
    - hipoteza pewnosc=90: „Czy Vergilius zna przeszłość Grzeszników?”
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** bez zmian — karta bez zmian.

- [x] `yi-sang` — postac, dystans 1 (↳ biuro-trzonowiec)
    - hipoteza pewnosc=30: „Czy „Jabłko jedno spadło” odnosi się do właśnie dopełnionego kontraktu?”
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** PRZEJRZANO — zlecenie R Corp. dostało link; karta bez zmian.

- [x] `yuri` — postac, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=70: „Czy kontrakt Yuri zawarła z Limbus Company?”
    - ostatnia interpretacje: 2026-12-01 22:00
    **Werdykt:** PRZEJRZANO — „pióro upadłego Skrzydła” w biurze Fikserów; biuro nadal bez karty (nazwa ogólna).

- [x] `code-purple` — scena, dystans 1 (↳ skrzydla)
    - hipoteza pewnosc=75: „Czym jest strefa Zaułków za szklaną ścianą punktu kontrolnego?”
    - hipoteza pewnosc=70: „Dlaczego odpowiedź Don Quixote naruszyła Tabu K185?”
    - hipoteza pewnosc=65: „Czym są Thrombocyte i Leukocyte wezwane przez urzędnika?”
    **Werdykt:** bez zmian — scena z etapu 3-2.

- [x] `im-wiecej-w-nich-zycia` — scena, dystans 1 (↳ skrzydla)
    - hipoteza pewnosc=60: „Czy Grzesznicy wiedzieli, czym karmi się Mephistopheles, zanim Dante zapytał?”
    - ostatnia interpretacje: 2026-11-28 23:30
    **Werdykt:** bez zmian — scena z Canto I.

- [x] `porzucone-robactwo` — scena, dystans 1 (↳ skrzydla)
    - hipoteza pewnosc=60: „Czy owadzie głowy weteranów to skutki uboczne zabiegu?”
    **Werdykt:** bez zmian — scena z Canto I.

- [x] `mlodszy-brat-srodkowego-palca-meursault` — tozsamosc, dystans 1 (↳ klan-kurokumo)
    - hipoteza pewnosc=70: „Czy lojalność Młodszego Brata jest uczuciem, czy regułą?”
    - hipoteza pewnosc=55: „Czy Księga zemsty Środkowego Palca i kary Kurokumo to jeden porządek Palców?”
    - hipoteza pewnosc=60: „Czy reguła rodziny Środkowego Palca z konfesjonału to ta sama pamięć, którą niesie Tożsamość?”
    **Werdykt:** PRZEJRZANO — karta Tożsamości zostaje bez zmian; hipoteza o Kciuku stoi teraz na karcie Kciuka.

- [x] `inkwizycja-n-corp` — watek, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=55: „Czy Inkwizycja N Corp. działa w Calw na własną rękę?”
    - hipoteza pewnosc=40: „Dlaczego Inkwizycja uznała za heretyka właśnie Dantego?”
    **Werdykt:** PRZEJRZANO — wątek zyskuje kartę frakcji jako zaplecze; treść wątku bez zmian.

- [x] `kim-jest-vergilius` — watek, dystans 1 (↳ stowarzyszenie-zwei)
    - hipoteza pewnosc=70: „Czy Vergilius prowadzi wyprawę w imieniu Limbus Company?”
    - hipoteza pewnosc=95: „Czy Vergilius jest Barwnym Fikserem?”
    - ostatnia interpretacje: 2026-12-06 20:10
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `polujacy-na-zlote-galezie` — watek, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=70: „Co znaczy „cały pęk” Gałęzi?”
    - hipoteza pewnosc=55: „Czy Hermann wie o zegarze Dantego?”
    - hipoteza pewnosc=45: „Po co N Corp. wysłało ludzi na miejsce wyprawy?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `przeszlosc-rodion` — watek, dystans 1 (↳ srodkowy-palec)
    - hipoteza pewnosc=95: „Co łączyło Rodion z Jurodiwymi i dlaczego ucina rozmowę na ich temat?”
    - ostatnia interpretacje: 2026-12-06 18:50
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `umowa-grzesznikow` — watek, dystans 1 (↳ n-corp)
    - hipoteza pewnosc=45: „Co zawiera umowa, którą Grzesznicy podpisali z firmą?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `wojna-gniazd` — watek, dystans 1 (↳ kciuk)
    - hipoteza pewnosc=60: „Czy Wojna Dymna to ta sama wojna, którą Gniazda toczyły ze sobą?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.
