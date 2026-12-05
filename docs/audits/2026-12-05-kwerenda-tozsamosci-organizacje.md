# Kwerenda powiązań po dostawie (2026-12-05)

Zakres zmian: `od 01790ad` · zmienione karty: `stowarzyszenie-seven`, `fikser-biura-trzonowiec-yi-sang`, `lcb-grzesznik-don-quixote`, `lcb-grzesznik-faust`, `lcb-grzesznik-gregor`, `lcb-grzesznik-heathcliff`, `lcb-grzesznik-hong-lu`, `lcb-grzesznik-ishmael`, `lcb-grzesznik-meursault`, `lcb-grzesznik-outis`, `lcb-grzesznik-rodion`, `lcb-grzesznik-ryoshu`, `lcb-grzesznik-sinclair`, `lcb-grzesznik-yi-sang`, `ocalala-pracownica-lobotomy-corporation-faust`, `poludniowa-sekcja-6-stowarzyszenia-seven-ryoshu`, `sredni-mlot-n-corp-don-quixote` · głębokość: 1 (ADR 0033).

Werdykt na **każdym** węźle wypełnia znamiona DONE dostawy. Węzły z hipotezami wymagają jawnej decyzji:
aktualizacja (z `interpretacje:` wg ADR 0007) albo „bez zmian — dostawa nic nie zmienia w tym temacie”.

## Decyzje przeglądu (organizacje Tożsamości)

- **Zakres przeglądu:** nowe pole `frakcje` w schemacie Tożsamości (uzupełnienie ADR 0003, SCHEMAT_DANYCH §3.11) i dopisanie organizacji 16 kartom: dwanaście LCB Grzeszników → Limbus Company, Fikser Biura Trzonowiec → Biuro Trzonowiec, Ocalała pracownica Lobotomy Corporation → Lobotomy Corporation, Średni Młot → N Corp., Południowa Sekcja 6 → Stowarzyszenie Seven.
- **Źródło przynależności:** nazwa i lustrzana historia Tożsamości (archiwa 093/096/099/102) — przynależność LCB wynika z nazwy „LCB Grzesznik”, pozostałe padają w tytułach Tożsamości i ich historiach. Żadnych nowych twierdzeń o świecie poza przeniesieniem tych nazw do jawnego pola.
- **Zaktualizowano merytorycznie:** utworzono kartę `stowarzyszenie-seven` (materiał z archiwum 102 i z karty Stowarzyszeń i biur). Pozostałe karty bez zmian treści — dopisek to jawnie zapisana więź, nie nowe fakty.
- **Silnik:** filtr „Organizacja” na liście Tożsamości (`POLA_FILTRU`); strony frakcji zyskują odsyłacze do Tożsamości z automatycznego grafu (ADR 0010).
- **Bramki:** build 345.1 KB (59 scen, 34 postaci, 5479 powiązań), testy 78/78, bramka `zapis` ✓.
- **Kaskada:** 64 węzły — 17 zmienionych + sąsiedzi dystansu 1.

- [x] `stowarzyszenie-seven` — frakcja, dystans 0 (zmiana)
  **Werdykt:** UTWORZONO — nowa karta frakcji z materiału archiwum 102 (historia służby Ryōshū w Południowej Sekcji 6) i karty Stowarzyszeń i biur (zasada „Seven zbiera informacje, ale swoich nikomu nie oddaje”); karta bez hipotez.

- [x] `fikser-biura-trzonowiec-yi-sang` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [biuro-trzonowiec]` — przynależność z nazwy i historii Tożsamości; treść merytoryczna bez zmian.

- [x] `lcb-grzesznik-don-quixote` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.
    - hipoteza pewnosc=50: „Czy Don Quixote ma w sobie więcej gniewu, niż pokazuje?”

- [x] `lcb-grzesznik-faust` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.
    - hipoteza pewnosc=40: „Czy gwiazdy, które Faust obserwowała, łączą się z gwiazdą Dantego?”
    - hipoteza pewnosc=45: „Czy słowa Faust odwracają zakład bohatera Goethego?”

- [x] `lcb-grzesznik-gregor` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.
    - hipoteza pewnosc=45: „Czy słowa Gregora o wycięciu wspomnień dotyczą wojny dawnego G Corp.?”

- [x] `lcb-grzesznik-heathcliff` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.

- [x] `lcb-grzesznik-hong-lu` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.
    - hipoteza pewnosc=50: „Czy Hong Lu pochodzi z rodu, w którym walczono o władzę lub spadek?”

- [x] `lcb-grzesznik-ishmael` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.

- [x] `lcb-grzesznik-meursault` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.
    - hipoteza pewnosc=45: „Czy Meursault nie wie, za co jest Grzesznikiem?”

- [x] `lcb-grzesznik-outis` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.
    - hipoteza pewnosc=40: „Czy Outis ma wobec Kierownika własny plan, o którym nie mówi?”

- [x] `lcb-grzesznik-rodion` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.
    - hipoteza pewnosc=60: „Czy kwestie Rodion to głos kogoś, kto traktuje życie jak zakład?”

- [x] `lcb-grzesznik-ryoshu` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.
    - hipoteza pewnosc=60: „Czy Bezkrytyczna sztuka to credo Ryōshū?”

- [x] `lcb-grzesznik-sinclair` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.
    - hipoteza pewnosc=55: „Czy kwestie Sinclaira to głos chłopca, który boi się, że jest nie na miejscu?”

- [x] `lcb-grzesznik-yi-sang` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [limbus-company]` — przynależność z nazwy LCB Grzesznik; treść merytoryczna bez zmian; hipoteza karty (jeśli jest) staje bez rewizji.
    - hipoteza pewnosc=55: „Czy Yi Sang trafił do autobusu z własnej woli?”

- [x] `ocalala-pracownica-lobotomy-corporation-faust` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [lobotomy-corporation]` — przynależność z nazwy i historii Tożsamości; treść merytoryczna bez zmian.

- [x] `poludniowa-sekcja-6-stowarzyszenia-seven-ryoshu` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [stowarzyszenie-seven]` — przynależność z nazwy i historii Tożsamości; treść merytoryczna bez zmian.

- [x] `sredni-mlot-n-corp-don-quixote` — tozsamosc, dystans 0 (zmiana)
  **Werdykt:** PRZEJRZANO (organizacje): dopisano `frakcje: [n-corp.]` — przynależność z nazwy i historii Tożsamości; treść merytoryczna bez zmian.

- [x] `biuro-trzonowiec` — frakcja, dystans 1 (↳ fikser-biura-trzonowiec-yi-sang)
  **Werdykt:** bez zmian — karta zyskuje tylko odsyłacz od Tożsamości z dopisanym polem `frakcje`; treść bez zmian.

- [x] `g-corp` — frakcja, dystans 1 (↳ lcb-grzesznik-gregor)
  **Werdykt:** bez zmian — dopisek organizacji tożsamości LCB nic nie zmienia w temacie G Corp.; hipotezy o upadku G Corp. i weteranach (95) stają.
    - hipoteza pewnosc=95: „Czy G Corp. upadło tak jak L Corp.?”
    - hipoteza pewnosc=95: „Czy weterani z robaczymi głowami to dawni pracownicy G Corp.?”
    - ostatnia interpretacje: 2026-12-01 12:00

- [x] `limbus-company` — frakcja, dystans 1 (↳ lcb-grzesznik-don-quixote)
  **Werdykt:** bez zmian — karta zyskuje tylko odsyłacze od dwunastu Tożsamości LCB; treść bez zmian.

- [x] `lobotomy-corporation` — frakcja, dystans 1 (↳ ocalala-pracownica-lobotomy-corporation-faust)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie upadłego Skrzydła.

- [x] `n-corp` — frakcja, dystans 1 (↳ sredni-mlot-n-corp-don-quixote)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w doktrynie N Corp.; hipotezy (85, 45) stają.
    - hipoteza pewnosc=85: „Czy N Corp. jest jednym z 26 Skrzydeł Miasta?”
    - hipoteza pewnosc=45: „Dlaczego Outis kojarzy przywiązanie do pamiątki po zmarłej z N Corp.?”

- [x] `demian` — kontekst, dystans 1 (↳ lcb-grzesznik-sinclair)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `don-kichot` — kontekst, dystans 1 (↳ lcb-grzesznik-don-quixote)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `faust-goethego` — kontekst, dystans 1 (↳ lcb-grzesznik-faust)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `lustro-yi-sanga` — kontekst, dystans 1 (↳ lcb-grzesznik-yi-sang)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `moby-dick` — kontekst, dystans 1 (↳ lcb-grzesznik-ishmael)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `obcy` — kontekst, dystans 1 (↳ lcb-grzesznik-meursault)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `obraz-piekla` — kontekst, dystans 1 (↳ lcb-grzesznik-ryoshu)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `odyseja` — kontekst, dystans 1 (↳ lcb-grzesznik-outis)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `przemiana` — kontekst, dystans 1 (↳ lcb-grzesznik-gregor)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `sen-czerwonego-pawilonu` — kontekst, dystans 1 (↳ lcb-grzesznik-hong-lu)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `wichrowe-wzgorza` — kontekst, dystans 1 (↳ lcb-grzesznik-heathcliff)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `zbrodnia-i-kara` — kontekst, dystans 1 (↳ lcb-grzesznik-rodion)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w opracowaniu pierwowzoru.

- [x] `anomalie` — pojecie, dystans 1 (↳ ocalala-pracownica-lobotomy-corporation-faust)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie Anomalii; hipoteza o filiach (80) staje.
    - hipoteza pewnosc=80: „Czy Anomalie zostały w filiach po Lobotomy Corporation?”
    - ostatnia interpretacje: 2026-12-04 09:00

- [x] `biale-noce-i-ciemne-dni` — pojecie, dystans 1 (↳ ocalala-pracownica-lobotomy-corporation-faust)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie; hipoteza (60) staje.
    - hipoteza pewnosc=60: „Czym były Białe Noce i Ciemne Dni oraz dlaczego Gniazdo L wciąż nie ma nowego Skrzydła?”

- [x] `cofanie-zegara` — pojecie, dystans 1 (↳ lcb-grzesznik-yi-sang)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie cofania czasu.

- [x] `dzierzaca` — pojecie, dystans 1 (↳ sredni-mlot-n-corp-don-quixote)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie Dzierżącej.

- [x] `fikserzy` — pojecie, dystans 1 (↳ stowarzyszenie-seven)
  **Werdykt:** bez zmian — hipoteza o Barwnym Fikserze (80) staje; karta Fikserów bez dopisku.
    - hipoteza pewnosc=80: „Co oznacza miano Barwnego Fiksera przy przydomku Szkarłatne Spojrzenie?”

- [x] `lustro` — pojecie, dystans 1 (↳ lcb-grzesznik-yi-sang)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie luster.
    - ostatnia interpretacje: 2026-11-28 17:00

- [x] `skrzydla` — pojecie, dystans 1 (↳ fikser-biura-trzonowiec-yi-sang)
  **Werdykt:** bez zmian — hipoteza o Skrzydle (95) staje; dopisek organizacji niczego nie dopowiada.
    - hipoteza pewnosc=95: „Czy „Skrzydło” to miano wielkiej korporacji, takiej jak L Corp.?”
    - ostatnia interpretacje: 2026-12-03 12:00

- [x] `stowarzyszenia-i-biura` — pojecie, dystans 1 (↳ stowarzyszenie-seven)
  **Werdykt:** bez zmian — zasada Seven już na karcie; nowa frakcja tylko dopełnia odsyłacze.

- [x] `tozsamosci` — pojecie, dystans 1 (↳ fikser-biura-trzonowiec-yi-sang)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie Tożsamości.

- [x] `zegarowa-glowa` — pojecie, dystans 1 (↳ lcb-grzesznik-ryoshu)
  **Werdykt:** bez zmian — hipoteza (45) staje; dopisek organizacji niczego nie dopowiada.
    - hipoteza pewnosc=45: „Czy zegarowa głowa była sposobem na ukrycie czegoś przed napastnikami?”

- [x] `don-quixote` — postac, dystans 1 (↳ lcb-grzesznik-don-quixote)
  **Werdykt:** bez zmian — galeria Tożsamości Grzesznika bez zmian; dopisek wiąże karty organizacyjnie, treść nienaruszona.

- [x] `faust` — postac, dystans 1 (↳ lcb-grzesznik-faust)
  **Werdykt:** bez zmian — galeria Tożsamości bez zmian; dopisek organizacji niczego nie dopowiada w Podróży.
    - ostatnia interpretacje: 2026-11-27 21:00

- [x] `gregor` — postac, dystans 1 (↳ lcb-grzesznik-gregor)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie wojny G Corp.; hipoteza (95) staje.
    - hipoteza pewnosc=95: „Czy Gregor walczył w wojnie Gniazd?”
    - ostatnia interpretacje: 2026-12-01 22:00

- [x] `heathcliff` — postac, dystans 1 (↳ lcb-grzesznik-heathcliff)
  **Werdykt:** bez zmian — galeria Tożsamości bez zmian; dopisek organizacji niczego nie dopowiada w Podróży.
    - ostatnia interpretacje: 2026-11-27 21:00

- [x] `hong-lu` — postac, dystans 1 (↳ lcb-grzesznik-hong-lu)
  **Werdykt:** bez zmian — galeria Tożsamości Grzesznika bez zmian; dopisek wiąże karty organizacyjnie, treść nienaruszona.

- [x] `ishmael` — postac, dystans 1 (↳ lcb-grzesznik-ishmael)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie; hipoteza o wrogości wobec Yuri (55) staje.
    - hipoteza pewnosc=55: „Dlaczego Ishmael od początku jest wroga wobec Yuri?”
    - ostatnia interpretacje: 2026-11-27 21:00

- [x] `meursault` — postac, dystans 1 (↳ lcb-grzesznik-meursault)
  **Werdykt:** bez zmian — galeria Tożsamości Grzesznika bez zmian; dopisek wiąże karty organizacyjnie, treść nienaruszona.

- [x] `outis` — postac, dystans 1 (↳ lcb-grzesznik-outis)
  **Werdykt:** bez zmian — galeria Tożsamości bez zmian; dopisek organizacji niczego nie dopowiada w Podróży.
    - ostatnia interpretacje: 2026-11-27 21:00

- [x] `rodion` — postac, dystans 1 (↳ lcb-grzesznik-rodion)
  **Werdykt:** bez zmian — galeria Tożsamości bez zmian; dopisek organizacji niczego nie dopowiada w Podróży.
    - ostatnia interpretacje: 2026-11-27 21:00

- [x] `ryoshu` — postac, dystans 1 (↳ stowarzyszenie-seven)
  **Werdykt:** bez zmian — galeria Tożsamości Grzesznika bez zmian; dopisek wiąże karty organizacyjnie, treść nienaruszona.

- [x] `sinclair` — postac, dystans 1 (↳ lcb-grzesznik-sinclair)
  **Werdykt:** bez zmian — galeria Tożsamości Grzesznika bez zmian; dopisek wiąże karty organizacyjnie, treść nienaruszona.

- [x] `yi-sang` — postac, dystans 1 (↳ fikser-biura-trzonowiec-yi-sang)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie; hipoteza o jabłku (30) staje.
    - hipoteza pewnosc=30: „Czy „Jabłko jedno spadło” odnosi się do właśnie dopełnionego kontraktu?”
    - ostatnia interpretacje: 2026-11-27 21:00

- [x] `cudze-wspomnienia` — scena, dystans 1 (↳ lcb-grzesznik-hong-lu)
  **Werdykt:** bez zmian — dopisek organizacji Tożsamości nic nie zmienia w odczytaniu sceny; cztery hipotezy (60, 70, 50, 50) stają.
    - hipoteza pewnosc=60: „Co Ishmael wie o dawnym G Corp.?”
    - hipoteza pewnosc=70: „Czy żołnierze z owadzimi głowami to dawni pracownicy G Corp.?”
    - hipoteza pewnosc=50: „Dlaczego weterani znają twarz Gregora?”
    - hipoteza pewnosc=50: „Czy Gregor ma własne życzenie związane ze Złotą Gałęzią?”

- [x] `czys-gotow-dzielic-bol` — scena, dystans 1 (↳ lcb-grzesznik-don-quixote)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w odczytaniu; hipotezy (70, 50) stają.
    - hipoteza pewnosc=70: „Kto zginął w kłótni?”
    - hipoteza pewnosc=50: „Czy gwiazdy na „niebie” Dantego to ta sama gwiazda, o którą pytała Pantera, i ta z hasła kontraktu?”

- [x] `dwunastu-grzesznikow` — scena, dystans 1 (↳ lcb-grzesznik-hong-lu)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w odczytaniu; hipoteza (70) staje.
    - hipoteza pewnosc=70: „Czy głos, który woła „Jakżem długo na ciebie czekała!”, należał do Don Quixote?”

- [x] `kontrakt-w-ciemnym-lesie` — scena, dystans 1 (↳ lcb-grzesznik-faust)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w odczytaniu; hipoteza (70) staje.
    - hipoteza pewnosc=70: „Czy zatarte słowa *** w mowie Dantego to wspomnienia gasnące na bieżąco?”

- [x] `to-byl-moj-wybor` — scena, dystans 1 (↳ lcb-grzesznik-ryoshu)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w odczytaniu; hipoteza (60) staje.
    - hipoteza pewnosc=60: „Czy Sinclair żałuje wyboru, do którego się przyznaje?”

- [x] `gdzie-jest-gwiazda` — watek, dystans 1 (↳ lcb-grzesznik-don-quixote)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie gwiazdy; hipotezy (55, 50) stają.
    - hipoteza pewnosc=55: „Czy „gwiazda”, o którą pyta Pantera, to konkretna rzecz lub osoba, której szukają zleceniodawcy zabójców?”
    - hipoteza pewnosc=50: „Czy gwiazda prawdy jest tą samą gwiazdą, o którą pytała Pantera?”

- [x] `kim-sa-przybysze-z-autobusu` — watek, dystans 1 (↳ lcb-grzesznik-faust)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie przybyszów; hipoteza (85) staje.
    - hipoteza pewnosc=85: „Czy przybycie autobusu po Dantego było zaplanowane?”
    - ostatnia interpretacje: 2026-11-27 21:00

- [x] `utracona-pamiec-dantego` — watek, dystans 1 (↳ lcb-grzesznik-yi-sang)
  **Werdykt:** bez zmian — dopisek organizacji nic nie zmienia w temacie pamięci; hipotezy (60, 70) stają.
    - hipoteza pewnosc=60: „Czy to zawarcie kontraktu ostatecznie odebrało Dantemu przeszłość?”
    - hipoteza pewnosc=70: „Czy Dante sprzed utraty pamięci miał własny zamiar związany z Aspektem?”
