# Kwerenda powiązań po dostawie (2026-12-05)

Zakres zmian: `od 485ff70` · zmienione karty: `chcesz-oberwach-bolesnie`, `jestem-mocarny-naprawde`, `peccatulum-irae`, `peccatulum-pigritiae`, `silniejszy-serio`, `filia-j-03`, `kopalnia-pod-kasynem-poziom-1`, `kopalnia-pod-kasynem-poziom-2`, `dante`, `faust`, `meursault`, `sinclair`, `wesola-piosenka` · głębokość: 1 (ADR 0033).

Werdykt na **każdym** węźle wypełnia znamiona DONE dostawy. Węzły z hipotezami wymagają jawnej decyzji:
aktualizacja (z `interpretacje:` wg ADR 0007) albo „bez zmian — dostawa nic nie zmienia w tym temacie”.

- [x] `chcesz-oberwach-bolesnie` — anomalia, dystans 0 (zmiana)
    - hipoteza pewnosc=70: „Czy istota, która wyszła z kontenerów, to ta sama, która czeka w Montowni podzespołów?”
    **Werdykt:** PRZEJRZANO — karta nowa z dostawy: główne starcie piętra, punkt wyboru maszyny i hipoteza o tożsamości istoty z kontenerów (pewnosc 70) na karcie; po uwadze właściciela usunięto kwerendy z wiki gry — wiedza o grze tylko z dostaw (LESSONS 2.15).

- [x] `jestem-mocarny-naprawde` — anomalia, dystans 0 (zmiana)
        **Werdykt:** PRZEJRZANO — karta nowa z dostawy: ciosy i starcia z zestawienia; hipoteza o nazwie usunięta po uwadze właściciela — kwerenda sieciowa nie niesie wiedzy o grze (LESSONS 2.15).

- [x] `peccatulum-irae` — anomalia, dystans 0 (zmiana)
    **Werdykt:** PRZEJRZANO — dopisano Spotkanie 9 „Linia produkcyjna 2” w Starciach; reszta karty bez zmian.

- [x] `peccatulum-pigritiae` — anomalia, dystans 0 (zmiana)
    **Werdykt:** PRZEJRZANO — dopisano Spotkanie 8 „Linia produkcyjna 1” w Starciach; reszta karty bez zmian.

- [x] `silniejszy-serio` — anomalia, dystans 0 (zmiana)
        **Werdykt:** PRZEJRZANO — karta nowa z dostawy: ciosy i starcia z zestawienia; hipoteza o nazwie usunięta po uwadze właściciela — kwerenda sieciowa nie niesie wiedzy o grze (LESSONS 2.15).

- [x] `filia-j-03` — epizod, dystans 0 (zmiana)
    **Werdykt:** PRZEJRZANO — dopisano scenę Wesoła piosenka, miejsce poziom -2, akapit streszczenia i sekcję Przeciwnicy.

- [x] `kopalnia-pod-kasynem-poziom-1` — miejsce, dystans 0 (zmiana)
    **Werdykt:** PRZEJRZANO — dopisano w opracowaniu odsyłacz do poziomu -2 (kontenery „ruszyły z wesołą piosenką”).

- [x] `kopalnia-pod-kasynem-poziom-2` — miejsce, dystans 0 (zmiana)
    **Werdykt:** PRZEJRZANO — karta nowa z dostawy: fabuła poziomu dosłownie, opis poziomu i wydarzeń (automat, maszyna).

- [x] `dante` — postac, dystans 0 (zmiana)
    - hipoteza pewnosc=40: „Czy utrata pamięci Dantego jest ceną kontraktu, a nie tylko skutkiem zegarowej głowy?”
    **Werdykt:** PRZEJRZANO — dopisano akapit Podróży (rozkaz ucieczki). Hipoteza o utracie pamięci: bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `faust` — postac, dystans 0 (zmiana)
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** PRZEJRZANO — dopisano akapit Podróży (wniosek o kopaniu tuneli na dobre i produkcji wzmocnionych ludzi).

- [x] `meursault` — postac, dystans 0 (zmiana)
    **Werdykt:** PRZEJRZANO — dopisano akapit Podróży (pomiar kontenerów).

- [x] `sinclair` — postac, dystans 0 (zmiana)
    **Werdykt:** PRZEJRZANO — dopisano akapit Podróży (przeczucia i pytanie o strażników).

- [x] `wesola-piosenka` — scena, dystans 0 (zmiana)
    - hipoteza pewnosc=65: „Czemu od poziomu -2 nie ma strażników?”
    - hipoteza pewnosc=60: „Czym jest wesoła piosenka kontenerów?”
    **Werdykt:** PRZEJRZANO — scena nowa z dostawy; dwie hipotezy (strażnicy od poziomu -2, wesoła piosenka) i Nawiązania (film Game of Death z Bruce’em Lee) na karcie.

- [x] `dystrykt-10` — dzielnica, dystans 1 (↳ kopalnia-pod-kasynem-poziom-1)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `dystrykt-4` — dzielnica, dystans 1 (↳ dante)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `g-corp` — frakcja, dystans 1 (↳ faust)
    - hipoteza pewnosc=95: „Czy G Corp. upadło tak jak L Corp.?”
    - hipoteza pewnosc=95: „Czy weterani z robaczymi głowami to dawni pracownicy G Corp.?”
    - ostatnia interpretacje: 2026-12-01 12:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `j-corp` — frakcja, dystans 1 (↳ chcesz-oberwach-bolesnie)
    - hipoteza pewnosc=90: „Czy J Corp. to korporacja, do której należy Dystrykt 10?”
    - ostatnia interpretacje: 2026-12-03 19:00
    **Werdykt:** bez zmian — dostawa pogłębia tylko kopalnię pod kasynem; o samym J Corp. nic nowego.

- [x] `limbus-company` — frakcja, dystans 1 (↳ dante)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `lobotomy-corporation` — frakcja, dystans 1 (↳ chcesz-oberwach-bolesnie)
    **Werdykt:** bez zmian — aberracja You Must Be Happy to pochodzenie anomalii fabryki; nic nowego o samym Skrzydle.

- [x] `szczury` — frakcja, dystans 1 (↳ dante)
    - hipoteza pewnosc=80: „Czy zbiry z trzech starć Prologu to Szczury?”
    - hipoteza pewnosc=65: „Czy zbiry z Zaułków Dystryktu 4 to również Szczury?”
    - ostatnia interpretacje: 2026-12-01 13:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `boska-komedia` — kontekst, dystans 1 (↳ dante)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `demian` — kontekst, dystans 1 (↳ sinclair)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `faust-goethego` — kontekst, dystans 1 (↳ faust)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `obcy` — kontekst, dystans 1 (↳ meursault)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `statek-tezeusza` — kontekst, dystans 1 (↳ faust)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `ciemny-las` — miejsce, dystans 1 (↳ dante)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `filie-l-corp` — miejsce, dystans 1 (↳ peccatulum-irae)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `mephistopheles` — miejsce, dystans 1 (↳ dante)
    - hipoteza pewnosc=40: „Co znaczy „wyłącznie dla nas” w ustach Faust?”
    - ostatnia interpretacje: 2026-11-28 22:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `wieza-samochodow` — miejsce, dystans 1 (↳ sinclair)
    - hipoteza pewnosc=55: „Kto w Zaułkach Dystryktu 10 skupuje organy spłukanych hazardzistów?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `anomalie` — pojecie, dystans 1 (↳ chcesz-oberwach-bolesnie)
    - hipoteza pewnosc=80: „Czy Anomalie zostały w filiach po Lobotomy Corporation?”
    - ostatnia interpretacje: 2026-12-04 09:00
    **Werdykt:** bez zmian — rodzina z fabryki wpisana na karty anomalii; samo pojęcie bez zmian.

- [x] `aspekt` — pojecie, dystans 1 (↳ dante)
    - hipoteza pewnosc=60: „Czy zatarte słowo, które Dante „ryje” w lesie, to właśnie Aspekt?”
    - hipoteza pewnosc=70: „Czy propozycja, o której Vergilius mówi „kilka dni temu”, to obietnica Faust z pierwszego dnia w autobusie?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `cofanie-zegara` — pojecie, dystans 1 (↳ dante)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `ego` — pojecie, dystans 1 (↳ dante)
    - hipoteza pewnosc=75: „Czy E.G.O to coś, co zostało po technologii L Corp.?”
    - hipoteza pewnosc=65: „Czy E.G.O zdobywane w filiach staje się potem E.G.O Grzeszników?”
    - ostatnia interpretacje: 2026-12-04 19:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `enkefalina` — pojecie, dystans 1 (↳ dante)
    - ostatnia interpretacje: 2026-11-28 23:30
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `fikserzy` — pojecie, dystans 1 (↳ dante)
    - hipoteza pewnosc=80: „Co oznacza miano Barwnego Fiksera przy przydomku Szkarłatne Spojrzenie?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `kontrakt-z-dantem` — pojecie, dystans 1 (↳ dante)
    - hipoteza pewnosc=75: „Czy kontrakt daje Dantemu władzę nad życiem i śmiercią przybyszów?”
    - hipoteza pewnosc=40: „Czy łańcuch rozkazu to ten sam łańcuch, który Dante poczuł przy zawarciu kontraktu?”
    - ostatnia interpretacje: 2026-11-27 18:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `lustro` — pojecie, dystans 1 (↳ dante)
    - ostatnia interpretacje: 2026-11-28 17:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `tozsamosci` — pojecie, dystans 1 (↳ dante)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `zegarowa-glowa` — pojecie, dystans 1 (↳ dante)
    - hipoteza pewnosc=45: „Czy zegarowa głowa była sposobem na ukrycie czegoś przed napastnikami?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `zlote-galezie` — pojecie, dystans 1 (↳ dante)
    - hipoteza pewnosc=55: „Czy Złota Gałąź spełnia życzenia?”
    - hipoteza pewnosc=60: „Czy Złota Gałąź pod kasynem leży w podziemiach dawnej filii L Corp., czy trafiła tam z innego miejsca?”
    - ostatnia interpretacje: 2026-12-05 21:30
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `gregor` — postac, dystans 1 (↳ peccatulum-irae)
    - hipoteza pewnosc=95: „Czy Gregor walczył w wojnie Gniazd?”
    - ostatnia interpretacje: 2026-12-01 22:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `hong-lu` — postac, dystans 1 (↳ peccatulum-irae)
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `ishmael` — postac, dystans 1 (↳ peccatulum-irae)
    - hipoteza pewnosc=55: „Dlaczego Ishmael od początku jest wroga wobec Yuri?”
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `yuri` — postac, dystans 1 (↳ peccatulum-irae)
    - hipoteza pewnosc=70: „Czy kontrakt Yuri zawarła z Limbus Company?”
    - ostatnia interpretacje: 2026-12-01 22:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `dwunastu-grzesznikow` — scena, dystans 1 (↳ meursault)
    - hipoteza pewnosc=70: „Czy głos, który woła „Jakżem długo na ciebie czekała!”, należał do Don Quixote?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `jackpot-w-kasynie` — scena, dystans 1 (↳ dante)
    - hipoteza pewnosc=30: „Czy przypadkowy jackpot na pierwszym poziomie zużył naklejki życzeń potrzebne na najwyższym piętrze?”
    - hipoteza pewnosc=80: „Jak drużyna dotrze teraz do Złotej Gałęzi, skoro plan infiltracji upadł na pierwszym poziomie?”
    - ostatnia interpretacje: 2026-12-05 22:10
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `jeszcze-jedno-pietro-nizej` — scena, dystans 1 (↳ faust)
    - hipoteza pewnosc=60: „Czy „Faust wie wszystko” znaczy po prostu, że Faust ma dostęp do wiedzy firmy?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `kontrakt-w-ciemnym-lesie` — scena, dystans 1 (↳ dante)
    - hipoteza pewnosc=70: „Czy zatarte słowa *** w mowie Dantego to wspomnienia gasnące na bieżąco?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `koszule-tingtangowcow` — scena, dystans 1 (↳ dante)
    - hipoteza pewnosc=45: „Kim są ludzie z plotek o ludzkim zapachu, z którymi tingtangowcy mylą Grzeszników?”
    - hipoteza pewnosc=70: „Dlaczego Effie każe Dantemu przykleić naklejkę życzeń jeszcze przed wejściem do kasyna?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `roztrzaskana-ruletka` — scena, dystans 1 (↳ faust)
    - hipoteza pewnosc=60: „Ile straciła drużyna przez roztrzaskaną ruletkę?”
    - hipoteza pewnosc=70: „Co zmienia wyrzeczenie się planów przez Saude?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `zemsta-tingtangowcow` — scena, dystans 1 (↳ dante)
    - hipoteza pewnosc=45: „Czy Outis naprawdę uważa pozostałych Grzeszników za odpady?”
    - hipoteza pewnosc=35: „Czy Outis przecenia własną samowystarczalność u boku Kierownika?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `lcb-grzesznik-meursault` — tozsamosc, dystans 1 (↳ meursault)
    - hipoteza pewnosc=45: „Czy Meursault nie wie, za co jest Grzesznikiem?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `czego-laknie-mephistopheles` — watek, dystans 1 (↳ faust)
    - hipoteza pewnosc=65: „Czy wycie, które Dante słyszy po przebudzeniu, to płacz głodnego Mefiego?”
    - hipoteza pewnosc=95: „Czy Mefi musi jeść ludzi żywych?”
    - ostatnia interpretacje: 2026-11-28 23:30
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `gdzie-jest-gwiazda` — watek, dystans 1 (↳ dante)
    - hipoteza pewnosc=55: „Czy „gwiazda”, o którą pyta Pantera, to konkretna rzecz lub osoba, której szukają zleceniodawcy zabójców?”
    - hipoteza pewnosc=50: „Czy gwiazda prawdy jest tą samą gwiazdą, o którą pytała Pantera?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `kim-jest-vergilius` — watek, dystans 1 (↳ dante)
    - hipoteza pewnosc=65: „Czy Vergilius prowadzi wyprawę w imieniu Limbus Company?”
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `kim-sa-przybysze-z-autobusu` — watek, dystans 1 (↳ dante)
    - hipoteza pewnosc=85: „Czy przybycie autobusu po Dantego było zaplanowane?”
    - ostatnia interpretacje: 2026-11-27 21:00
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.

- [x] `skarb-u-kresu-piekla` — watek, dystans 1 (↳ kopalnia-pod-kasynem-poziom-1)
    - hipoteza pewnosc=70: „Czy skarb, który według Vergiliusa „u kresu Piekła czeka”, to gałąź?”
    - hipoteza pewnosc=85: „Czy gałąź, którą przewodnik kazał zdobyć Dantemu, to Złote Gałęzie z filii L Corp.?”
    **Werdykt:** bez zmian — zejście kontynuuje poszukiwanie, bez nowych przesłanek o samym Skarbie.

- [x] `utracona-pamiec-dantego` — watek, dystans 1 (↳ dante)
    - hipoteza pewnosc=60: „Czy to zawarcie kontraktu ostatecznie odebrało Dantemu przeszłość?”
    - hipoteza pewnosc=70: „Czy Dante sprzed utraty pamięci miał własny zamiar związany z Aspektem?”
    **Werdykt:** bez zmian — dostawa nic nie zmienia w tym temacie.
