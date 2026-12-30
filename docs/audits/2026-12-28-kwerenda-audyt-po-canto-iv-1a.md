# Kwerenda powiązań po dostawie (2026-12-28)

Zakres zmian: `od 78d89eb` · zmienione karty: `faust`, `hong-lu`, `ishmael`, `kromer`, `ryoshu`, `sinclair`, `vergilius` · głębokość: 1 (ADR 0033).

Werdykt na **każdym** węźle wypełnia znamiona DONE dostawy. Węzły z hipotezami wymagają jawnej decyzji:
aktualizacja (z `interpretacje:` wg ADR 0007) albo „bez zmian — dostawa nic nie zmienia w tym temacie”.

Wynik ręcznego przeglądu: **88 węzłów**, w tym 52 z hipotezami. Zakres: dopisane wpisy Podróży finałowych (sceny 179–182) i podsekcja Canto IV Kromer wobec stanu sprzed tej sesji. Sąsiedzi dostają werdykt „bez zmian” tam, gdzie dopisany wpis o sąsiedzie nie zmienia ich tematu ani hipotez; hipotezy węzłów z dystansu 1 zostaną zweryfikowane merytorycznie w Etapie 4 roadmapy audytu po Canto IV.

- [x] `faust` — postac, dystans 0 (zmiana) — werdykt: aktualizacja: dopisano wpis Podróży z Wymazania pamięci — Faust przekazuje odpowiedź Alfonso w sprawie zabójców Shrenne, proponuje umowę o poufności i przekłada pytanie Dantego do Vergiliusa; hipotezy karty bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `hong-lu` — postac, dystans 0 (zmiana) — werdykt: aktualizacja: dopisano wpis Podróży z Docierania — Hong Lu rozwija myśl o listach Yi Sanga przeznaczonych dla wszystkich złączonych losem i nazywa je prośbą o pomoc; hipotezy karty bez zmian, wpis nie rozstrzyga żadnej z nich
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `ishmael` — postac, dystans 0 (zmiana) — werdykt: aktualizacja: dopisano wpis Podróży z Wymazania pamięci — protest Ishmael przeciw przedstawieniu Dongranga wyłącznie jako samowolnego pracownika; hipotezy karty bez zmian
    - hipoteza pewnosc=55: „Co tak drażni Ishmael, kiedy wypytuje Yuri o kontrakt?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `kromer` — postac, dystans 0 (zmiana) — werdykt: aktualizacja: dopisano podsekcję Podróży „Canto IV” — głos Kromer wraca wyłącznie w paszy audiowizualnej Dongranga w Pąku, nie jako powrót postaci; hipotezy 80% (zamiar po przemianie) i 45% (płonąca rezydencja) bez zmian, pasza ich nie rozstrzyga
    - hipoteza pewnosc=80: „Czy po przemianie Kromer nadal realizuje własny zamiar?”
    - hipoteza pewnosc=45: „Czy Kromer była w płonącej rezydencji, gdy Guido walczył na dziedzińcu?”
    - hipoteza pewnosc=80: „Czy Kromer z Calw przywołuje Franza Kromera z [[demian|Demiana]]?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `ryoshu` — postac, dystans 0 (zmiana) — werdykt: aktualizacja: dopisano wpis Podróży z Wymazania pamięci — groźba Ryōshū wobec Alfonso, że pokroi go na drobne kawałki, jeśli tknie jej wspomnień; hipotezy karty bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `sinclair` — postac, dystans 0 (zmiana) — werdykt: aktualizacja: dopisano wpis Podróży z Docierania — urwana kwestia Sinclaira o Yi Sangu („Z panem Yi Sangiem jest coraz…”), po której głos przejmuje Hong Lu; hipotezy karty bez zmian
    - hipoteza pewnosc=80: „Co znajduje ujście w tańcu Sinclaira?”
    - ostatnia interpretacje: 2026-12-17 00:25

- [x] `vergilius` — postac, dystans 0 (zmiana) — werdykt: aktualizacja: dopisano wpis Podróży z Wymazania pamięci — „Niech tak będzie” wobec gróźb Ryōshū i zapowiedzi wymazania oraz zdanie o powinności Kierownika na pokładzie autobusu; hipotezy o Vergiliusie bez zmian
    - hipoteza pewnosc=55: „Czy Vergilius z góry zna związek każdego Grzesznika z trasą?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `zaulki` — dzielnica, dystans 1 (↳ hong-lu) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ hong-lu) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `biuro-trzonowiec` — frakcja, dystans 1 (↳ sinclair) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ sinclair) nie zmienia tematu tej karty; hipotezy (1, pewności 55) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=55: „Czy Biuro i Stocznia to dwa wydziały jednego Trzonowca, czy dwie instytucje o tej samej nazwie?”

- [x] `g-corp` — frakcja, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (1, pewności 90) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=90: „Czy weterani z robaczymi głowami to dawni pracownicy G Corp.?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `limbus-company` — frakcja, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `lobotomy-corporation` — frakcja, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty; hipotezy (1, pewności 50) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=50: „Czy wieża, która pojawiła się w miejscu siedziby głównej L Corp., ma związek z jej upadkiem?”

- [x] `n-corp` — frakcja, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; hipotezy (1, pewności 50) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=50: „Dlaczego Outis przy masce Ayi wspomina N Corp.?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `nagel-und-hammer` — frakcja, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `p-corp` — frakcja, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; hipotezy (1, pewności 45) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=45: „Czy umowa z P Corp. miała coś wspólnego z tym, co spotkało rodzinę Sinclaira?”

- [x] `stowarzyszenie-seven` — frakcja, dystans 1 (↳ ryoshu) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ryoshu) nie zmienia tematu tej karty; hipotezy (1, pewności 35) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=35: „Czy Seven i Dieci naprawdę współpracują, czy tylko się przenikają?”

- [x] `szczury` — frakcja, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty; hipotezy (2, pewności 80, 65) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=80: „Czy zbiry z trzech starć Prologu to Szczury?”
    - hipoteza pewnosc=65: „Czy zbiry z Zaułków Dystryktu 4 to również Szczury?”
    - ostatnia interpretacje: 2026-12-01 13:00

- [x] `boska-komedia` — kontekst, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `demian` — kontekst, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `don-kichot` — kontekst, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `faust-goethego` — kontekst, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty

- [x] `maly-ksiaze` — kontekst, dystans 1 (↳ sinclair) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ sinclair) nie zmienia tematu tej karty

- [x] `moby-dick` — kontekst, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty

- [x] `obraz-piekla` — kontekst, dystans 1 (↳ ryoshu) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ryoshu) nie zmienia tematu tej karty

- [x] `sen-czerwonego-pawilonu` — kontekst, dystans 1 (↳ hong-lu) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ hong-lu) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `statek-tezeusza` — kontekst, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty

- [x] `sublimacja-psychologia` — kontekst, dystans 1 (↳ sinclair) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ sinclair) nie zmienia tematu tej karty

- [x] `calw` — miejsce, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; hipotezy (2, pewności 35, 70) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=35: „Czy nowy tunel biegnie śladem dawnego szybu?”
    - hipoteza pewnosc=70: „Czy Calw z opowieści bierze nazwę z rodzinnego miasta Hessego?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `ciemny-las` — miejsce, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty

- [x] `filie-l-corp` — miejsce, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `mephistopheles` — miejsce, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (1, pewności 40) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=40: „Co znaczy „wyłącznie dla nas” w ustach Faust?”
    - ostatnia interpretacje: 2026-11-28 22:00

- [x] `anomalie` — pojecie, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (2, pewności 55, 50) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=55: „Czy podział Anomalii na pięć klas obowiązuje także dziś?”
    - hipoteza pewnosc=50: „Czy „potwór” to kategoria biologiczna, czy potoczna?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `aspekt` — pojecie, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (2, pewności 60, 70) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=60: „Czy zatarte słowo, które Dante „ryje” w lesie, to właśnie Aspekt?”
    - hipoteza pewnosc=70: „Czy propozycja, o której Vergilius mówi „kilka dni temu”, to obietnica Faust z pierwszego dnia w autobusie?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `cofanie-zegara` — pojecie, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty

- [x] `dzierzaca` — pojecie, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty

- [x] `ego` — pojecie, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty; hipotezy (2, pewności 35, 30) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=35: „Czy skorodowanie nośnika zabija samo z siebie?”
    - hipoteza pewnosc=30: „Czy E.G.O zdobywane w filiach staje się potem E.G.O Grzeszników?”
    - ostatnia interpretacje: 2026-12-17 01:15

- [x] `enkefalina` — pojecie, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `fikserzy` — pojecie, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty; hipotezy (1, pewności 75) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=75: „Czy barwa oznacza rangę poza numerowaną skalą?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `glebia-jazni` — pojecie, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; hipotezy (1, pewności 70) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=70: „Czy drzwi przed właścicielem Baru u Eunbong prowadzą do jego Głębi Jaźni?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `herezja` — pojecie, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `kontrakt-z-dantem` — pojecie, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (1, pewności 40) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=40: „Czy łańcuch rozkazu to ten sam łańcuch, który Dante poczuł przy zawarciu kontraktu?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `lustro` — pojecie, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `noc-walpurgii` — pojecie, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (2, pewności 45, 60) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=45: „Czy Noc Walpurgii to pora, czy wydarzenie organizowane?”
    - hipoteza pewnosc=60: „Skąd nazwa Noc Walpurgii?”

- [x] `osobliwosc` — pojecie, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty; hipotezy (2, pewności 65, 70) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=65: „Jaką rolę w ratowaniu Dantego odegrały znajomości w K Corp.?”
    - hipoteza pewnosc=70: „Czy Shrenne mówiła o cenie uzdrawiania?”
    - ostatnia interpretacje: 2026-12-18 23:59

- [x] `protezy` — pojecie, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; hipotezy (1, pewności 80) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=80: „Czy Sinclair boi się utraty bliskości bardziej niż samej protezy?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `skrzydla` — pojecie, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `tozsamosci` — pojecie, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty

- [x] `tylne-drzwi` — pojecie, dystans 1 (↳ ryoshu) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ryoshu) nie zmienia tematu tej karty; hipotezy (1, pewności 75) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=75: „Czym jest Korytarz, o którym mówi Ryōshū?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `zegarowa-glowa` — pojecie, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (1, pewności 45) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=45: „Czy zegarowa głowa była sposobem na ukrycie czegoś przed napastnikami?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `zlote-galezie` — pojecie, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (1, pewności 40) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=40: „Czy Złota Gałąź spełnia życzenia?”
    - ostatnia interpretacje: 2026-12-21 23:59

- [x] `znieksztalcenie` — pojecie, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:55

- [x] `charon` — postac, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `saude` — postac, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; hipotezy (1, pewności 50) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=50: „Co Saude miała na myśli, mówiąc „żeby kiedyś wpadł się przywitać”?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `wilk` — postac, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty

- [x] `yuri` — postac, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty; hipotezy (1, pewności 85) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=85: „Czy to z biurem Fikserów Yuri chciała przedłużyć kontrakt?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `wijacy-sie-inkwizytor` — przeciwnik, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty; hipotezy (1, pewności 40) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=40: „Czy Wijący się Inkwizytor jest tym, co zostało z Inkwizytora po Korozji E.G.O?”

- [x] `bezkresne-wzgorze-trupow` — scena, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; hipotezy (2, pewności 55, 60) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=55: „Czy Kromer naprawdę „przejrzała” Sinclaira, czy tylko dobrze zagrała?”
    - hipoteza pewnosc=60: „Czy Sinclair wyjawił tajemnicę z dumy, czy ze strachu?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `code-purple` — scena, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (2, pewności 55, 65) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=55: „Czy urzędnik uznał zapowiedź Don Quixote za próbę uwolnienia zatrzymanych?”
    - hipoteza pewnosc=65: „Czym są Thrombocyte i Leukocyte wezwane przez urzędnika?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `cudze-wspomnienia` — scena, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; hipotezy (3, pewności 60, 90, 50) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=60: „Co Ishmael wie o dawnym G Corp.?”
    - hipoteza pewnosc=90: „Czy weterani z ulicy należą do tej samej grupy co strażnicy filii?”
    - hipoteza pewnosc=50: „Czy Gregor ma własne życzenie związane ze Złotą Gałęzią?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `czas-ktory-da-sie-cofnac` — scena, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `czys-gotow-dzielic-bol` — scena, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; hipotezy (1, pewności 85) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=85: „Czy zginęli Heathcliff, Ishmael i Ryōshū?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `dwunastu-grzesznikow` — scena, dystans 1 (↳ hong-lu) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ hong-lu) nie zmienia tematu tej karty; hipotezy (1, pewności 70) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=70: „Czy głos, który woła „Jakżem długo na ciebie czekała!”, należał do Don Quixote?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `inwazja-siegfrieda` — scena, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; hipotezy (1, pewności 40) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=40: „Kim był Dante, zanim stracił pamięć?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `kontrakt-w-ciemnym-lesie` — scena, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (1, pewności 70) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=70: „Czy zatarte słowa *** w mowie Dantego to wspomnienia gasnące na bieżąco?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `nucenie` — scena, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; hipotezy (2, pewności 50, 45) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=50: „Czy Charon już w drodze do Gniazda nuci świąteczną piosenkę?”
    - hipoteza pewnosc=45: „Dlaczego Vergilius urywa zwierzenia o Charon?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `podkladka-pod-ramen` — scena, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (1, pewności 70) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=70: „Czy Dante widzi coś, czego sam gospodarz już nie pamięta?”

- [x] `pozoga` — scena, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; hipotezy (1, pewności 85) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=85: „Co Kromer miała na myśli, mówiąc „Tak było zawsze”?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `przybycie-demiana` — scena, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `rachunek-za-awanture` — scena, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty

- [x] `sublimacja` — scena, dystans 1 (↳ sinclair) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ sinclair) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `swieta-noc` — scena, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `wigilia` — scena, dystans 1 (↳ sinclair) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ sinclair) nie zmienia tematu tej karty; ostatnia interpretacja bez zmian
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `zemsta-tingtangowcow` — scena, dystans 1 (↳ sinclair) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ sinclair) nie zmienia tematu tej karty; hipotezy (2, pewności 45, 35) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=45: „Czy Outis naprawdę uważa pozostałych Grzeszników za odpady?”
    - hipoteza pewnosc=35: „Czy Outis przecenia własną samowystarczalność u boku Kierownika?”

- [x] `agent-porzadkowy-2-poziomu-w-corp-hong-lu` — tozsamosc, dystans 1 (↳ hong-lu) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ hong-lu) nie zmienia tematu tej karty; hipotezy (1, pewności 55) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=55: „Czy spokój Hong Lu jest obojętnością, czy czymś gorszym?”

- [x] `lcb-grzesznik-ishmael` — tozsamosc, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty

- [x] `poludniowa-sekcja-5-stowarzyszenia-shi-ishmael` — tozsamosc, dystans 1 (↳ ishmael) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ishmael) nie zmienia tematu tej karty; hipotezy (2, pewności 50, 50) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=50: „Czy Ishmael w tej Tożsamości boi się, że jej życie już takie zostanie?”
    - hipoteza pewnosc=50: „Dlaczego Ishmael nie weszła do gabinetu, skoro usłyszała, że dyrektorka broni jej i kolegów?”

- [x] `pomoc-kuchenna-r-p-m-gregor` — tozsamosc, dystans 1 (↳ ryoshu) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ryoshu) nie zmienia tematu tej karty; hipotezy (1, pewności 55) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=55: „Czy Gregor naprawdę chce przejąć lokal po Ryōshū?”

- [x] `szef-kuchni-r-p-m-ryoshu` — tozsamosc, dystans 1 (↳ ryoshu) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ryoshu) nie zmienia tematu tej karty; hipotezy (1, pewności 75) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=75: „Czy człowiek-składnik jest dla Ryōshū materiałem dzieła, które ma ją wprowadzić do Ośmiu?”

- [x] `szef-los-mariachis-sinclair` — tozsamosc, dystans 1 (↳ sinclair) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ sinclair) nie zmienia tematu tej karty

- [x] `zastepca-kierownika-lccb-ryoshu` — tozsamosc, dystans 1 (↳ ryoshu) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ ryoshu) nie zmienia tematu tej karty; hipotezy (1, pewności 55) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=55: „Czy ta Tożsamość jest dla Ryōshū degradacją, czy ulgą?”

- [x] `czego-laknie-mephistopheles` — watek, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (1, pewności 65) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=65: „Czy wycie, które Dante słyszy po przebudzeniu, to płacz głodnego Mefiego?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `gdzie-jest-gwiazda` — watek, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (2, pewności 45, 50) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=45: „Czy Pantera szukał gwiazdy w konkretnym miejscu?”
    - hipoteza pewnosc=50: „Czy w filii Dante odnalazł gwiazdę, o którą pytał Pantera?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `inkwizycja-n-corp` — watek, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; hipotezy (2, pewności 55, 75) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=55: „Czy kierownictwo N Corp. zleciło Kromer sąd w Calw?”
    - hipoteza pewnosc=75: „Kto ma prawo obiecywać powrót do życia?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `kim-jest-vergilius` — watek, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; hipotezy (1, pewności 45) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=45: „Czy to piosenka Charon odbiera Vergiliusowi ochotę do zabawy?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `kim-sa-przybysze-z-autobusu` — watek, dystans 1 (↳ faust) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ faust) nie zmienia tematu tej karty; hipotezy (1, pewności 90) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=90: „Czy przybycie autobusu po Dantego było zaplanowane?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `kto-poslal-zwierzeta` — watek, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; hipotezy (1, pewności 70) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=70: „Czy napastnicy szukali właśnie Dantego?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `polujacy-na-zlote-galezie` — watek, dystans 1 (↳ kromer) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ kromer) nie zmienia tematu tej karty; hipotezy (3, pewności 85, 55, 65) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=85: „Co znaczy „cały pęk” Gałęzi?”
    - hipoteza pewnosc=55: „Czy Hermann wie o zegarze Dantego?”
    - hipoteza pewnosc=65: „Czy N Corp. wysłało ludzi właśnie po Gałąź?”
    - ostatnia interpretacje: 2026-12-12 23:59

- [x] `skarb-u-kresu-piekla` — watek, dystans 1 (↳ vergilius) — werdykt: bez zmian: dopisany wpis Podróży sąsiada (↳ vergilius) nie zmienia tematu tej karty; hipotezy (3, pewności 70, 85, 75) pozostają nierozstrzygnięte i bez zmian
    - hipoteza pewnosc=70: „Czy skarb, który według Vergiliusa „u kresu Piekła czeka”, to gałąź?”
    - hipoteza pewnosc=85: „Czy gałąź, którą przewodnik kazał zdobyć Dantemu, to Złote Gałęzie z filii L Corp.?”
    - hipoteza pewnosc=75: „Dlaczego w lodzie widać właśnie sąsiadów Rodion?”
    - ostatnia interpretacje: 2026-12-12 23:59
