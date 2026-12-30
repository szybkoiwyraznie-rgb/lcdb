# Sprawdzone lekcje i pułapki (`LESSONS.md`)

Ten plik zbiera wnioski z prowadzenia bliźniaczych kronik (`wwm`, `srw`) oraz specyficzne pułapki świata **Limbus Company**. Dopisuj tu wyłącznie reguły, które zapobiegają powtarzalnym klasom błędów.

---

## 1. Pułapki merytoryczne i bezspoilerowe

### 1.1. Zakaz „proroczych hipotez” z pamięci modelu o przyszłych Pieśniach
- **Pułapka:** Model zna dalsze Pieśni (*Canto*), wiki *Limbus Company*, *Library of Ruina* i *Lobotomy Corporation* oraz zakończenia powieści pierwowzorów (np. *Skrzydeł* Yi Sanga, *Przemiany* Kafki, *Zbrodni i kary*, *Demiana*, *Moby Dicka*, *Wichrowych Wzgórz*, *Don Kichota*, *Snu czerwonego pawilonu*, *Obcego*, *Pieśni o Rolandzie*, *Odysei*). Pokusa, by zapisać przyszły zwrot fabularny jako rzekomą hipotezę `{{model pewnosc=45}}`, niszczy sens kroniki równie skutecznie jak jawny spoiler.
- **Zasada:** Hipoteza `{{model pewnosc=NN}}` może wynikać **wyłącznie z przesłanek obecnych w rozegranych dotąd scenach**. Jeśli wniosek nie da się obronić wskazanym zdaniem lub detalem z poznanych scen, nie wolno go pisać — niezależnie od podanego procentu pewności (ADR 0006, 0008).

### 1.2. Pierwowzór literacki oświetla teraźniejszość sceny, nie przyszłość postaci
- **Pułapka:** Streszczanie całej fabuły pierwowzoru literackiego w karcie `konteksty/` zdradza strukturę przyszłego *Canto* danego Grzesznika.
- **Zasada:** W `content/konteksty/` opisuj wyłącznie te motywy, cytaty, imiona i obrazy pierwowzoru, które **już pojawiły się** w rozegranych scenach (np. epigraf rozdziału, herb i dewiza Grzesznika, konkretny dialog). Gdy w późniejszym rozdziale dojdą nowe wątki literackie, rozbuduj kartę kontekstu dopiero wtedy (ADR 0011).
- **Źródła encyklopedyczne też spoilerują.** Hasła o powieściach (np. en.wikipedia) streszczają w pierwszym akapicie także zakończenie, a hasła o pierwowzorach bywają zakończone wzmianką o samej *Limbus Company* (np. „prawdziwe imię” Grzesznika). Z kwerendy bierz tylko dane wydania, imiona, cytaty otwarcia i fakty z początku utworu, które mają odbicie w scenach. Każdą kartę pierwowzoru zamykaj w `{{model` zdaniem, że dalsze losy bohatera zostaną opisane dopiero, gdy dotrze do nich opowieść.

### 1.2a. `{{dostawa :::zapis}}` na karcie kontekstu to ciągły fragment archiwum
- **Pułapka:** Wybranie z archiwum dwóch-trzech kwestii przedzielonych innymi wierszami (albo ucięcie wiersza akt w połowie) zatrzymuje build: „cytat :::zapis nie jest dosłownym fragmentem żadnego archiwum” (ADR 0017).
- **Zasada:** Blok `:::zapis` kopiuj jako ciągły ciąg pełnych wierszy archiwum. Pojedyncze kwestie spoza tego ciągu przytaczaj w `{{opracowanie` jako cytaty w cudzysłowie, z odsyłaczem do sceny.

### 1.3. Paczki z Dysku Google zawierają więcej niż rozegrano
- **Pułapka:** Paczki pomocnicze na Dysku Google (np. archiwa zbieracza `LC_DANE_*.zip` albo zbiory czytanek) obejmują wszystkie pliki obecne w instalacji gry, także nierozpoczęte rozdziały.
- **Zasada:** Rozpakowuj paczki wyłącznie w katalogu tymczasowym poza repozytorium (`/tmp/...`) i otwieraj **tylko** te pliki, które właściciel jawnie wskazał jako rozegrane w danej dostawie. Nigdy nie indeksuj ani nie kopiuj hurtem reszty paczki.

### 1.4. Karty Tożsamości (*Identities*) i *E.G.O* mają dwie warstwy — bierzemy tylko opowieść
- **Pułapka:** Pliki profilowe Grzeszników i Tożsamości łączą akta biograficzne, monologi i opowieści ze Światów Lustrzanych (*Uptie Story*) z tabelkami statystyk, odporności, monet i obrażeń.
- **Zasada:** Do kroniki trafia wyłącznie warstwa fabularna i światotwórcza (biografie, relacje z organizacjami w Światach Lustrzanych, natura *E.G.O* i Anomalii). Liczby obrażeń, rzuty monetą, sloty umiejętności i żargon ulepszeń pomijamy całkowicie — ich obecność złapie `test/jezyk.test.js` (ADR 0012, 0013).

### 1.5. Scena to wydarzenie fabularne, nie techniczny węzeł `S001B`
- **Pułapka:** Pliki gry dzielą rozdział na dziesiątki drobnych węzłów *przed walką* i *po walce* (`<!-- S001B -->`, `<!-- S001A -->`), czasem liczących po dwa zdania. Tworzenie osobnej strony sceny dla każdego węzła poszatkowałoby kronikę na nieczytelne okruchy.
- **Zasada:** Jedna karta w `content/sceny/` obejmuje **jedno spójne wydarzenie** (wspólne miejsce, czas i ciąg rozmowy — często łącząc część przed starciem i po starciu w dwie podsekcje `###` wewnątrz `## Treść sceny`). Brama `MIN_ELEMENTOW_SCENY = 4` blokuje mikrosceny (ADR 0009).

### 1.5a. Część „po walce” bywa osobnym wydarzeniem — wtedy dziel etap na sceny `a`/`b`
- **Pułapka:** Mechaniczne łączenie całego etapu w jedną kartę (bo „to samo miejsce”) daje kolosa, w którym dwie różne konfrontacje mieszają się w jednej analizie. W LC_0_1 część przed walką kończy się kontraktem i rozkazem, a część po walce to klęska przybyszów i interwencja nowej postaci.
- **Zasada:** Gdy po znaczniku `*— Po walce —*` zaczyna się nowe rozstrzygające wydarzenie, utwórz drugą scenę z numerem z literą (`0-1a`, `0-1b` — sortowanie `Intl.Collator` z `numeric: true` porządkuje je poprawnie). Krótkie węzły nadal łączymy (1.5).

### 1.5b. Skrót karty encji na kafelku pochodzi z opracowania, nie z cytatu
- **Pułapka:** Karta zaczynająca się od `{{dostawa` z wielowierszowym `:::zapis` dawała na liście sklejony, nieczytelny skrót z surowymi znacznikami (`:::zapis Pantera: …`), a test integralności zgłaszał „niewyrenderowany blok :::zapis”.
- **Zasada:** `wytnijStreszczenieZBlokow` (w `tools/build.mjs`) bierze najpierw warstwy `{{opracowanie` z boksu `## Opis` (u postaci `## Portret`) i wycina bloki `:::zapis`. Cytat otwierający kartę może więc stać na początku — skrót i tak powstanie z akapitu opracowania.

### 1.6. Rewizja hipotezy wymaga `interpretacje:` z dosłownym `poprzednio`
- **Pułapka:** Nadpisanie starego bloku `{{model pewnosc=…}}` nowym wnioskiem bez śladu kasuje pamięć o tym, jak opowieść zwodziła lub odsłaniała karty.
- **Zasada:** Przed zmianą merytoryczną interpretacji skopiuj jej dotychczasowe brzmienie **słowo w słowo** do pola `interpretacje:` (`fragment: <tytuł sekcji ##>`, `poprzednio: |`). Silnik sam wyrenderuje pod tą sekcją zwijany blok *Poprzednia wersja* (ADR 0007).


### 1.6a. Jedna hipoteza — jedna karta
- **Pułapka:** To samo pytanie `{{model pewnosc=…}}` zapisane naraz w analizie sceny i na karcie wątku pojawia się w widoku `#/hipotezy` dwa razy. Przy następnej rewizji łatwo poprawić tylko jedną kopię.
- **Zasada:** Hipotezę zapisuj raz, na karcie, której dotyczy najszerzej (zwykle wątek albo pojęcie). Scena odsyła do niej wikilinkiem w `{{opracowanie}}`. Przykład: wycie głodnego Mefiego żyje tylko w wątku `czego-laknie-mephistopheles`.

### 1.6b. Kwerenda powiązań po dostawie: hipotezy się dogasz, nie multiplikuje
- **Pułapka:** Sesja dokleja po jednej hipotezie do każdej nowej sceny „na odhaczenie", a potem je porzuca — dostawa wnosi nową wiedzę o temacie, a stare hipotezy tego tematu gniją z nieaktualną pewnością. Druga pułapka: nowa hipoteza obok starej, która pyta o to samo.
- **Zasada:** Hipoteza powstaje tylko tam, gdzie pytanie naprawdę zostało otwarte i coś przewiduje (ADR 0006); to samo pytanie żyje raz, na najszerszej karcie (1.6a). Po każdej dostawie sesja biegnie `npm run kwerenda -- --od <commit-przed-dostawą>` i **na każdym węźle listy** zapisuje werdykt w `docs/audits/…kwerenda…md`: aktualizację (z `interpretacje:` wg 1.6) albo „bez zmian". Kwerenda obejmuje wszystkie rodzaje treści (nie tylko hipotezy), a hipotezy-roszczenia działają w obie strony: gdy zmienia się temat hipotezy, roszcząca karta też wchodzi na listę. DONE dostawy = `--sprawdz` zwraca kod 0 — pełne domknięcie sieci (punkt stały); edycje z przeglądu wymagają ponowienia kwerendy (`--zapisz` dopisuje tylko nowe węzły). Scena bez otwartej kwestii nie dostaje hipotezy „na ilość": ustaloną fabułę piszemy w `{{opracowanie}}` (ADR 0033).

### 1.7. Wskazówki walki: nazwy tak, mechanika nie
- **Pułapka:** Objaśnienia sterowania wyglądają na czystą mechanikę i łatwo je wyrzucić w całości — a to w nich po raz pierwszy padają nazwy „Grzesznicy” i „Kierownik”, których dialog Etapu 0-1 nie używa. Odwrotny błąd: wkleić je do treści sceny, razem z „panelem dowodzenia” i „umiejętnościami”.
- **Zasada:** Archiwizuj je osobno (`…-wskazowki.md`), nie wiąż z żadną sceną, a do kart przenoś tylko nazwy, tytuły i obrazy — z jawnym źródłem w zdaniu i z pierwszeństwem fabuły, gdy ta powie coś innego (ADR 0016).
- Bywa, że wskazówki etapu to sama mechanika (Etap 0-2: Starcia i Monety; Etap 0-3: Poczytalność, Oszołomienie, Panika). Wtedy archiwizujemy je w całości i nie przenosimy na karty niczego.

### 1.8. Akta Grzeszników to nie scena i nie wskazówki
- **Pułapka:** Akta przychodzą w tym samym pliku co fabuła etapu, więc kusi, żeby dokleić je do sceny (choć nikt ich w scenie nie czyta) albo potraktować jak wskazówki i zostawić poza kroniką. Drugi błąd: streścić je głosem kroniki, jakby oceny firmy były faktami.
- **Zasada:** Archiwizuj je osobno (`…-akta.md`), cytuj każdy wiersz dosłownie na karcie postaci w `## Akta Grzesznika`, a w opracowaniu pisz „według akt…”. Numer z akt idzie do `numer_grzesznika`. Gdy akta wymuszają zmianę wcześniejszego wniosku (np. roli postaci), zapisz ją w `interpretacje:` (ADR 0017).
### 1.9. Piosenka to nie scena, nie wskazówki i nie akta
- **Pułapka:** Tekst piosenki (`BgmLyrics_*`) przychodzi w tym samym pliku co fabuła i wskazówki. Kusi, by dokleić go do ostatniej sceny (bo „autobus rusza”), wrzucić do archiwum wskazówek (bo to „nie dialog”) albo nazwać aktami. Drugi błąd: czytać piosenkę jak przepowiednię i wyciągać z niej, co się dopiero stanie.
- **Zasada:** Osobne archiwum `…-piosenka.md`, cały tekst w jednym `:::zapis` na karcie epizodu, a w opracowaniu tylko zestawienia z rozegranymi scenami (ADR 0018). Wiersz metadanych `*(plik `…`)*` zostaje w archiwum, ale nie trafia na kartę — brama pokrycia go pomija.

### 1.10. Zestawienie przeciwników: nazwy tak, liczby nigdy
- **Pułapka:** Zestawienie przeciwników („deploymenty misji”) to w dziewięciu dziesiątych tabele: punkty zdrowia, szybkość, moce, monety, odporności. Kusi, by przepisać je na kartę („wytrzymały, ale wolny”) albo zacytować tabelę w `:::zapis`. Drugi błąd: pominąć cały dodatek jako mechanikę i zgubić jedyne źródło imion przeciwników. Trzeci: odmienić nazwy („walczy Nieudolną Rąbanką”) — wtedy brama nazw ich nie znajdzie.
- **Zasada:** Archiwum `…-przeciwnicy.md`. Na kartach tylko kto, ilu, w którym etapie i jak nazywają się jego ciosy. Każda nazwa przynajmniej raz w mianowniku, bez cudzysłowu („jego cios to Nieudolna Rąbanka, czyli cięcie”); poza tym odmieniona (2.12). Przynależność do grupy zapisujemy jako `{{model}}`, a grzechu przypisanego umiejętności nie przenosimy, bo to koszt w walce (ADR 0019).

### 1.11. Nazwa pliku dostawy nic nie mówi
- **Pułapka:** Dzielić dostawę na archiwa według nazwy pliku („`_wskazowki`”, „`dodatek`”) albo ręcznie, na oko. Właściciel nie nazywa plików w szczególny sposób: `LC_3_5.txt` może zawierać fabułę, tutorial, dwie piosenki, przeciwników i coś zupełnie nowego.
- **Zasada:** `npm run dostawa -- /tmp/lc/<plik>`. Rodzaj każdej sekcji rozpoznaje się po treści. `nieznany` to sygnał do zatrzymania się i decyzji (nowe ADR), a nie do wrzucenia bloku do fabuły (ADR 0020).
### 1.12. Rozdział czyta się z nagłówka, a nowy blok rozszerza silnik, nie omija go
- **Pułapka:** Gdy narzędzie zgłasza `nieznany`, wkleić blok do archiwum fabuły albo zapisać go ręcznie z wymyśloną końcówką. Rozdział podawać na pamięć, a w Canto szukać etapów tylko pod `##`.
- **Zasada:** Przy LC_1_1 „Notatki Dantego” dostały własny rodzaj `notatki` (ADR 0021): regułę w `dostawa.js`, końcówkę w `registry.js`, pokrycie w `sprawdz-zapis.mjs` i test. Dopiero potem `--zapisz`. Slug rozdziału narzędzie bierze z nagłówka „# Limbus Company — Canto I: …” (`rozdzialDostawy`), a etapy rozpoznaje pod `##` i pod `###`. Rozpoznanie rodzaju nie rozstrzyga jednak, czy blok należy już do rozegranej części. Notatki z LC_1_1 właściciel wycofał, bo w fabule pojawiają się później. Przy materiale świata, który nie jest fabułą, pytaj, czy jego miejsce w opowieści już nadeszło.
- **Sprawdź plan przed `--zapisz`:** w LC_1_2 samouczek był oddzielony znacznikiem `--- TUTORIAL ---`, a nie nagłówkiem, i narzędzie wrzuciło go do fabuły. Jeśli sekcja fabuły zawiera „Naciśnij”, „Kliknij” i podobne polecenia, to brakuje reguły granicy. Uzupełnij `GRANICA_RE` i test, zanim zapiszesz archiwa.
- **To samo w LC_1_3:** narzędzie uznało całą dostawę za jedno zestawienie przeciwników, bo fabuła, przeciwnicy i wskazówki stały pod tym samym `### Etap 1-3 · Pokład autobusu`, bez żadnego `# …`. Powtórzony nagłówek etapu jest teraz granicą bloku, a blok wskazówek bez nagłówka rozpoznaje się po poleceniach sterowania (ADR 0020). Zawsze porównaj plan z budową pliku: jedna sekcja na całą dostawę z fabułą to znak, że brakuje reguły.
- **LC_1_4:** blok wskazówek o ustawieniach ekranu walki nie miał ani jednego polecenia i wyszedł jako `nieznany`. Gdy treść to wyraźnie znany rodzaj, czyli objaśnienie gry, a nie nowy materiał świata, nie piszemy nowego ADR. Poszerzamy regułę rozpoznania (tu słownictwo interfejsu: „przycisk”, „ekran”) i dopisujemy test.
- **LC_1_5:** `## Katalog Identity` (pierwsza Tożsamość Yi Sanga) wpadł do zestawienia przeciwników, bo też ma tabele umiejętności. Plan nie zgłosił błędu, bo nie było sekcji `nieznany`. Pomyłkę widać dopiero po zakresie wierszy, który obejmował dwa różne materiały. To nowy materiał świata (głos postaci), więc dostał nowe ADR 0022 i rodzaj `tozsamosc`, a nie poszerzenie reguły. Kwestie cytujemy bez etykiet sytuacji z ekranu gry.

### 1.13. Karta Grzesznika rośnie w głąb rozdziału, a nie w nowe boksy
- **Pułapka:** Dopisywać do karty Grzesznika nowy boks `##` na każdą scenę, z tytułem wziętym z kwestii („Krew na ciuchach”, „Skrzydło nie Skrzydło”). Po pięciu etapach Ishmael miała 11 boksów, w tym jednoakapitowe i jednocytatowe. Opis na górze się starzał, a Tożsamość z 21 kwestiami rozsadzała stronę. Właściciel nazwał to „grochem z kapustą”.
- **Zasada:** Stały szkielet (ADR 0023): `Portret` → `Akta Grzesznika` → `Podróż` z `### <oznaczenie rozdziału>` → `Relacje` → `Pierwowzór`. Nowa scena to akapit w podsekcji jej rozdziału. Portret przepisujemy, gdy zmienia się obraz postaci, i zostawiamy przy tym ślad w `interpretacje:`. Tożsamość to osobna strona `content/tozsamosci/`. Dosłowne bloki ze scen nie wracają na kartę Grzesznika, bo żyją na stronie sceny; na karcie cytujemy w tekście. Brama `sprawdzSzkieletGrzesznika` zatrzyma build przy każdym nowym boksie spoza szkieletu.
- **Przy przepisywaniu:** usunięcie sekcji psuje wpisy `interpretacje:` z `fragment:` wskazującym tę sekcję. Przepnij je na sekcję, do której trafiła treść (tu `Grzesznik` → `Podróż`). Sprawdź też, czy każdy wiersz akt i każda hipoteza `{{model}}` przeżyły przeprowadzkę (`npm run zapis`, `git diff --stat`).

### 1.14. Każda postać rośnie jak Grzesznik, nie tylko dwunastka
- **Pułapka:** ADR 0023 uporządkował tylko karty Grzeszników, a pozostałe postacie zostawił „przy dotychczasowym układzie boksów”. Już w połowie Canto I Vergilius miał dziesięć luźnych boksów („Przewodnik”, „Zasada pierwsza”, „Paliwo”, „Deser”…), Dante czternaście, a lista scen stała osobno na dole jako płaska „W opowieści”. Znów „groch z kapustą”, tylko na innych stronach.
- **Zasada:** Każda karta `postac` ma stały szkielet. Grzesznik: ADR 0023. Pozostali: `Portret` → `Podróż` z `### <oznaczenie rozdziału>` → `Relacje` → `W notatkach Dantego` → `Imię` (ADR 0024, brama `sprawdzSzkieletPostaci`). Nowa scena to akapit w podsekcji jej rozdziału, nowa postać od razu dostaje szkielet. Dosłowne `{{dostawa}}` wolno postawić tylko w notatkach Dantego. Słowa ze scen cytujemy w tekście, bo ich dosłowny zapis żyje na stronie sceny.
- **Przy przepisywaniu:** tak jak w 1.13 przepnij `interpretacje[].fragment` na nową sekcję (tu `Opis` → `Portret`, `Przeczucie Charon` → `Podróż`). Zachowaj każdą hipotezę `{{model}}` razem z jej `pytanie`, bo z niego powstaje kotwica w kolumnie bocznej.

### 1.15. Druga część misji przychodzi bez nagłówka etapu
- **Pułapka:** LC_1_11b to dalszy ciąg etapu 1-11 bez żadnego nagłówka. Fabułę od zestawienia przeciwników dzieliło tylko `---`. Plan `npm run dostawa` skleił więc 383 wiersze fabuły i przeciwników w jedną sekcję `przeciwnicy` (test `##### Umiejętność:` wygrywa z kwestiami), z nazwą bez etapu. Build i tak by ją zatrzymał, bo brama ADR 0019 wymagała `### Etap`.
- **Zasada:** Plan czytamy wiersz po wierszu, zanim padnie `--zapisz` (1.12): sprawdzamy, czy pierwszy i ostatni wiersz każdej sekcji to faktycznie początek i koniec bloku. Samotne `---` jest granicą miękką, a etap bierze się z ostatniej rozegranej sceny (ADR 0020 p. 8). Archiwum zostaje dosłowne, bez dopisanego nagłówka.

### 1.16. Trzecia część misji przynosi pełne zestawienie przeciwników
- **Pułapka:** Etap 1-11 przyszedł w trzech częściach, każda z własnym `--- DEPLOYMENT ---`. Pierwsze dwa zestawienia były cząstkowe i miały własną numerację spotkań („Spotkanie 1” w LC_1_11a to w pełnym spisie czwarta walka). Karta etapu, pisana według nich, twierdziła, że zestawienie nie wymienia walk z weteranami G Corp. Trzecie zestawienie (LC_1_11c) wymieniło je jako pierwsze trzy spotkania.
- **Zasada:** Pełne zestawienie etapu zastępuje cząstkowe, gdy właściciel tak poleci (ADR 0025): stare archiwa `…-przeciwnicy.md` usuwamy `git rm`, nowe zapisujemy dosłownie pod kolejnym numerem, a luki w numeracji nie zapełniamy. Przed usunięciem sprawdzamy, czy każda stara nazwa jest w nowym archiwum. Potem przepisujemy karty według pełnego spisu. Zdania o tym, czego zestawienie „nie wymienia”, piszemy ostrożnie, bo kolejna część misji może je uzupełnić.


### 1.17. Brama języka nie zakazuje zwykłych słów
- **Pułapka:** Lista zakazanych słów obejmowała „właściciel”, „baza”, „plik”, „dostawa”, „gracz”, „moneta”, „rzadkość” i inne zwykłe słowa. W LC_1_11c zdanie Gregora „Właściciel mieszkania naciskał o czynsz” nie mogło paść w analizie, więc zastąpiono je omówieniem. Podobnie „dostawał” wpadało w zakaz „dostawy”, bo `\b` w wyrażeniach JS nie traktuje „ł” jako litery.
- **Zasada:** Brama (ADR 0012 p. 3–4) łapie tylko terminy techniczne i żargon mechaniki, które nie mają innego znaczenia. Gdy test zakazuje normalnego słowa, poprawiamy test, a nie tekst. Cytatów nie przeinaczamy pod test.

### 1.18. Przeciwnik ma własną stronę, a frakcja tylko odsyła
- **Pułapka:** Opisy chuliganów, Rozbitych Żołnierzy i Anomalii rosły w sekcjach kart frakcji i pojęcia. Przy każdym etapie trzeba było szukać jednego przeciwnika w kilku miejscach, a karta Szczurów i karta Anomalii puchły z każdą dostawą. Nowe imię z zestawienia łatwo było pominąć.
- **Zasada:** Każde imię z pełnego zestawienia ma kartę w `content/przeciwnicy/` albo `content/anomalie/` o tytule równym temu imieniu (ADR 0026). Build tego pilnuje i sam wylicza etapy, ciosy i epizody karty z archiwów `…-przeciwnicy.md`, więc na karcie piszemy tylko opracowanie. Karta frakcji czy pojęcia mówi o grupie i odsyła do kart pojedynczych przeciwników, nie powtarza ich opisów. Hipotezę o konkretnym przeciwniku zapisujemy na jego karcie.

### 1.19. Strona puchnie po akapicie, więc długość mierzy build
- **Pułapka:** Tożsamości (ADR 0023) i przeciwnicy (ADR 0026) dostali osobne strony dopiero wtedy, gdy właściciel zauważył, że karty Grzeszników, Szczurów, Rozbitych Żołnierzy i Anomalii są nieczytelne. Każda sesja dopisywała „tylko jeden akapit” i nikt nie widział całości.
- **Zasada:** Build mierzy widoczny tekst każdej strony, sekcji `##` i podsekcji `###` (ADR 0027). Po przekroczeniu progu uwagi ostrzega, a po przekroczeniu limitu się zatrzymuje. Uwagę zgłaszamy właścicielowi z propozycją podziału. Limit znaczy: zmieniamy strukturę, a nie skracamy tekst pod próg.

### 1.20. Podział wyświetlania, nie treści
- **Pułapka:** Pierwsze uwagi długości (Podróż Gregora w Canto I, dziennik) kusiły, żeby rozbić pliki: osobny plik na rozdział Podróży, osobny plik archiwum dziennika. Wtedy każda dostawa musiałaby pilnować, do którego pliku dopisać, a hipotezy i wpisy `interpretacje:` straciłyby swoje sekcje.
- **Zasada:** Źródło zostaje jedno (`## Podróż` z `### <rozdział>`, jeden `co-nowego.md`), a dzieli je build (ADR 0028): karta pokazuje zajawki i odsyła do podstron rozdziałów, dziennik pokazuje najnowsze wpisy i części archiwum. Zajawkę wylicza silnik z pierwszego akapitu, więc ten akapit ma wprowadzać w rolę postaci w rozdziale. Hipoteza spod `### <rozdział>` sama prowadzi na podstronę.

### 1.21. Widoki mówią o świecie i fabule, nigdy o procesie powstawania
- **Pułapka:** Wpisy „Co nowego", karty i sekcje `zmiana:` wdrażały warsztatowy język redakcji — „dostawa przynosi", „materiały", „hipotezy", „wzrosła pewność", „zrewidowana wersja", odsyłacze do decyzji redakcji. Baza opowiadała wtedy o sobie zamiast o świecie i fabule (właściciel 2026-12-04: „TO JEST ZAKAZANE").
- **Zasada:** Wszelka widoczna proza mówi wyłącznie o świecie, fabule i objaśnieniach; język procesu (dostawy, materiały, hipotezy, pewność, rewizje, ADR) zostaje w LESSONS, decyzjach redakcji i audytach — nigdy w widokach. Przeredagowania: „hipotezy"→„pytania", „wzrosła pewność, że X"→„X najpewniej…", „rozstrzygnięta hipoteza"→„teraz wiadomo, że…", „dostawa przynosi"→„objaśnienia dopowiadają". Bramka `test/jezyk.test.js` pilnuje wzorców na wyrenderowanych widokach; czasownik „dostawać" (= otrzymywać) oraz „materiał" w każdej formie, w tym „materiały" i „materiałów", należą do języka świata i przechodzą (decyzja właściciela 2026-12-30: zakaz tego wzorca wycofano, bo są to zwykłe słowa). Uwaga techniczna: `\b` w JS bez flagi `u` nie kończy słowa po polskich literach — polskie wzorce pisz z lookaroundami `(?<![\p{L}\p{N}])…(?![\p{L}\p{N}])` i flagą `u`.

---

## 2. Pułapki techniczne silnika i środowiska

### 2.1. Konwencje zapisu Limbus Company w `:::zapis`
- W blokach `:::zapis` wklejaj tekst z `rozgrywka/zapisy/*.md` **bez żadnych poprawek** (nawet razem z `<!-- S001B -->` i `\<…>`).
- Renderer sam ukrywa komentarze `<!-- … -->` i zdejmuje backslash sprzed nawiasów mowy zegara Dantego (`\<…>` → `<…>`), natomiast `sprawdzWiernoscSceny` porównuje surową zawartość `:::zapis` z plikiem archiwum. Ręczne skasowanie komentarza lub `\` w `:::zapis` bez zmiany archiwum zerwie dosłowność podciągu!
- **Słowa zatarte `***`** (np. `**Ja** (***): … gdy ryję ***…`) to część opowieści — wymazane fragmenty pamięci Dantego. Renderer chroni każde samodzielne `***` (`ZATARTE_RE`) przed regułami pogrubienia i kursywy i wyświetla je jako wyciszone `<span class="zatarte">`; wcześniej dwa takie miejsca w jednej linii sklejały się w fałszywe `<strong>`/`<em>`. Nie zamieniaj ich na `\*\*\*` ani inne znaki.

### 2.1a. Czytanki mają dialog bez pustych linii i końce linii CRLF
- Polskie czytanki z Dysku Google zapisują cały etap przed starciem jako jeden ciąg kwestii oddzielonych pojedynczym `\n` i przychodzą z końcami linii `\r\n`. Przy archiwizacji w `rozgrywka/zapisy/` zamieniamy wyłącznie `CRLF → LF` (wymóg `.gitattributes`; porównanie dosłowności i tak normalizuje białe znaki) — żadnych innych zmian.
- Ten sam ciąg kwestii wolno pociąć na kilka bloków `:::zapis` w kolejnych podsekcjach `###` lub w dwóch scenach. Pokrycie archiwum `npm run zapis` liczy się wierszami (`niepokryteWierszeZapisu`), więc cięcie w środku „akapitu” nie daje fałszywych alarmów.

### 2.2. Kreska pionowa `|` w tabelach markdown i wikilinkach
- Wewnątrz tabeli markdown wikilink z etykietą `[[slug|etykieta]]` działa bez uciekania, bo `podzielKomorki` rozpoznaje parę `[[…]]`. Zwykły znak `|` w tekście komórki poprzedź ukośnikiem `\|`.

### 2.3. Jeden wspólny zasięg sklejonego JS w `dist/index.html`
- `tools/build.mjs` skleja wszystkie moduły `src/lcdb/*.js` w jeden skrypt przeglądarkowy. Dwie funkcje lub stałe o tej samej nazwie na najwyższym poziomie dwóch modułów wywołają twardy błąd `assertNoNameCollisions`, a cykliczny import — błąd `collectModules`. Trzymaj pomocniki dat w `czas.js`, a unikalne nazwy pomocników lokalnych poprzedzaj kontekstem modułu.

### 2.4. Płytki klon Gita (`shallow clone`) gubi daty kart
- Na starcie świeżej sesji środowisko klonuje repozytorium płytko (`--depth=1`). Zawsze sprawdzaj `git rev-parse --is-shallow-repository` i w razie `true` wykonaj `git fetch --unshallow` przed pierwszym buildem.

### 2.5. Podgląd na żywo czyta `dist/`, a brakujący `/data/*.json` daje 404
- Po każdej edycji plików w `content/` uruchom `npm run build` — w przeciwnym razie nowa karta istnieje w indeksie lub kodzie, lecz przeglądarka dostanie `404` przy próbie pobrania `data/<slug>.json`.

### 2.6. Części tytułowe (`.naglowek-strony`, `.hero`) wypełniają pełną szerokość kontenera
- Nigdy nie nakładaj ograniczenia `max-width` w `ch` ani wąskich `px` na `.wstep`, `.hero-opis`, `.hero-szukaj` czy `.szukaj-formularz`, ani `display: inline-block` na `.hero-granica`. W układzie o szerokości `1240px` ograniczenie `72ch` / `540px` ściska całą część tytułową do lewej połowy ekranu i zostawia prawą połowę pustą. Szerokość wstępu i paska wyszukiwania zawsze wyznacza pełna szerokość kontenera (`max-width: none; width: 100%`).

### 2.7. Prawej kolumny bocznej nie przyklejamy (`position: sticky`)
- **Pułapka:** `.kolumna-boczna` miała `position: sticky; top: 4.5rem`. Na stronach z długą listą powiązań (Vergilius, Faust: kilkadziesiąt chipów, wątki, epizody, motywy) kolumna jest wyższa niż okno. Przyklejona stała w miejscu, a jej dolna część była nieosiągalna, bo strona przewijała się dalej, a kolumna nie.
- **Zasada:** Kolumna boczna przewija się razem ze stroną (`position: static`) na każdej podstronie. Nie wracamy do `sticky` ani nie zastępujemy go `max-height` z własnym paskiem przewijania. Do skoków po stronie służą spis „Na tej stronie” i pasek Grzesznika na górze treści. Przypięty zostaje tylko górny pasek nawigacji, bo jest niski.

### 2.8. Wskazówki bez nagłówka etapu dziedziczą etap poprzedniej sekcji
- **Pułapka:** W LC_1_9 blok `--- TUTORIAL ---` miał tylko wiersz miejsca, bez `### Etap 1-9 · …`. `npm run dostawa` proponował wtedy nazwę `…-036-canto-i-nieprzynalezny-wskazowki.md`, bez etapu, inną niż dla wszystkich wcześniejszych archiwów wskazówek.
- **Zasada:** `rozdzielDostawe` przypisuje sekcji wskazówek bez własnego etapu etapy najbliższej poprzedzającej sekcji, która je ma (flaga `etapyOdziedziczone`). Nazwa brzmi wtedy `…-etap-1-9-wskazowki.md`. Archiwum nadal jest dosłowne, bo zmienia się tylko proponowana nazwa. Test: „wskazówki bez własnego nagłówka etapu dziedziczą etap poprzedniej sekcji (LC_1_9)”.

### 2.9. `slugify` zdejmuje znaki diakrytyczne spoza polskiego alfabetu (makrony, akcenty)
- **Pułapka:** W LC_1_10 Tożsamość „LCB Grzesznik — Ryōshū” dostała od `npm run dostawa` slug `lcb-grzesznik-ry-sh`. `slugify` zamieniał „ō” i „ū” na myślniki, bo znał tylko polskie litery. Archiwum i karta nie pasowały wtedy do slugu postaci `ryoshu`.
- **Zasada:** `slugify` po zamianie polskich liter rozkłada tekst do NFD i usuwa znaki łączące (`\u0300–\u036f`), więc „Ryōshū” daje `ryoshu`, a „Mephistophélès” daje `mephistopheles`. Test w `test/silnik.test.js` pilnuje obu przypadków. Przed zapisem archiwów zawsze trzeba przejrzeć slugi w planie `npm run dostawa`.

### 2.10. Nazwa archiwum Tożsamości idzie za nagłówkiem, a slug karty za serią
- **Pułapka:** W LC_1_11a nagłówek brzmiał „### 0 Grzesznik LCB — Meursault”, w odwrotnej kolejności niż u poprzednich Grzeszników. `npm run dostawa` nazwał więc archiwum `…-042-grzesznik-lcb-meursault-tozsamosc.md`, a karty serii mają slugi `lcb-grzesznik-*`.
- **Zasada:** Archiwum zostaje pod nazwą z narzędzia, bo jest dosłowne i wiąże je z kartą pole `zapis:`. Karta dostaje slug serii (`lcb-grzesznik-meursault`) i tytuł „LCB Grzesznik”, a odwrotną kolejność słów odnotowuje w Opisie jako cytat „Grzesznik LCB”. Dzięki temu nazwa pada na karcie (ADR 0022). Ostatni wiersz pliku bywa bez znaku końca linii, więc kwestie zawsze czytamy z archiwum, a nie z podglądu `sed`.

### 2.11. W cudzysłowie tylko dosłowna forma z archiwum, odmianę daje mowa zależna
- **Pułapka:** Poza `:::zapis` opracowania wplatały kwestie w zdanie i odmieniały je pod składnię, np. Podły weteran „nazywa go »zdrajcą«”, choć w archiwum pada wołacz „Ty zdrajco…”, albo Faust „zdążył ukryć głowę” zamiast „zdążył pan ukryć głowę”. Brama ADR 0017 sprawdza tylko bloki `:::zapis`, więc takie cytaty przechodziły testy, a czytelnik brał je za słowa postaci.
- **Zasada:** W „…” wolno umieścić tylko ciągły fragment archiwum z jego fleksją, osobą i liczbą. Gdy zdanie wymaga innej formy, przeredagować je tak, by cytat pasował („Faust mówi: »…«”), albo przejść na mowę zależną bez cudzysłowu. Tłumaczenia angielskich nazw z gry piszemy kursywą (*ciało augmentowane*), nie w cudzysłowie. Poprawki robi się ręcznie, zdanie po zdaniu, bo odmiana wymaga osądu. Masowa zamiana (sed) pomyliłaby np. narzędnik z wołaczem. Pola `poprzednio: |` zostają bez zmian, bo zapisują dawny stan.

### 2.12. Nazwy z gry bez cudzysłowu, w odmianie
- **Pułapka:** Nazwy przeciwników, ciosów, zdolności, E.G.O, Tożsamości i przydomki (Ostry Chuligan, Zamach, Worek na Zwłoki, LCB Grzesznik, Upadłe Skrzydło, Szkarłatne Spojrzenie, Różowa, Werg) stały w cudzysłowie. Gdy zdanie wymagało innego przypadku, powstawały twory w rodzaju „Upadłym Skrzydłem” — cudzysłów udawał cytat, a w archiwum takiej formy nie ma (2.11). Z kolei trzymanie się mianownika w cudzysłowie łamało składnię („weterani „Upadłe G Corp.””).
- **Zasada:** Nazwy z gry traktujemy jak nazwy własne: wielka litera, bez cudzysłowu, odmiana według zdania („Ishmael nazywa L Corp. Upadłym Skrzydłem”, „Obdarty tnie Zamachem i Rozcięciem”). Brama nazw (ADR 0019 p. 4, ADR 0022 p. 5) wymaga tylko, by każda nazwa padła gdzieś na karcie w mianowniku, dosłownie i z tą samą wielkością liter. Cudzysłów zostaje dla dosłownych słów postaci, tytułów scen i dzieł oraz dla wyrazu przywołanego jako wyraz („słowo „Aspekt””, „przedstawia się jako „Fikserka””). Nazwę z przecinkiem lub wykrzyknikiem (Un, Deux; Dla Sprawiedliwości!) wplatamy tak, by interpunkcja nazwy nie zlała się ze zdaniem.

### 2.13. Karta Tożsamości wymienia też zdolności stałe z katalogu
- **Pułapka:** Katalog Tożsamości (LC_2_15) niesie poza ciosami także zdolności, które Tożsamość ma zawsze. Karta Fiksera Biura Trzonowiec opisała tylko ciosy i Gardę, a `npm run zapis` wyłapał po wypchnięciu, że nazwy W takich chwilach… i Sprzątanie bałaganu nie padają na karcie (ADR 0022) — CI stanęło, choć lokalnie `npm test` był zielony.
- **Zasada:** Po wstawieniu karty z katalogu Tożsamości uruchom `npm run zapis` **przed** pushem (CI urywa się na tym kroku; testy go nie obejmują). Każdą nazwę zdolności stałej wplatamy w Opis konwencją kart LCB — „Dwie zdolności, które ma zawsze, nazywają się X i Y” — krótko, światowo i bez słowa „pasywka”, którego brama języka (właściciel 2026-12-04) nie przepuszcza.

### 2.14. Liczebniki tożsamości z katalogu gry są daną meta
- **Pułapka:** Katalog Tożsamości przynosi linie w rodzaju „> Czwarta Tożsamość Don Quixote”, a karty brały z nich pole `kolejnosc` (Yi Sang „Piąta” przy dwóch kartach, Faust „Trzecia”, Don Quixote „Czwarta”) — numeracja z gry liczyła tożsamości, których baza jeszcze nie ma, i pola się nie zgadzały.
- **Zasada (właściciel 2026-12-05):** `kolejnosc` tożsamości = liczba kart tożsamości tej postaci w kronice: LCB Grzesznik ma 1, każda następna wchodzi jako 2, 3…, bez oglądania się na numerację z gry. Linie „> N-ta Tożsamość…” to meta: usuwamy je ze źródła dostawy, z archiwum i z karty, a w prozie, streszczeniach i cytatach liczebnik porządkowy z katalogu nie pada — każda nowa tożsamość jest po prostu kolejną. Poprawka 2026-12-05 objęła (na wyraźne polecenie właściciela — wyjątek od nietykalności archiwów) źródła LC_2_15/LC_2_16-18/LC_2_19a na Dysku, archiwa 093, 096 i 099 oraz karty Fiksera, Fausta i Młota wraz z rozdziałem i Co nowego.

### 2.15. Kwerenda sieciowa tylko dla kontekstów literackich; o grze wiadomo tylko tyle, co z dostaw
- **Pułapka:** Karty trzech Anomalii fabryki (poziom -2 kopalni) gadały o procesie powstawania kroniki zamiast o świecie: o „przekładzie”, „oryginale”, „zestawieniu walki”, o angielskich nazwach rodziny anomalii z wiki i growym „bossie”. Właściciel zwrócił uwagę dwukrotnie (2026-12-05): po pierwsze — zero meta o procesie, po drugie — informacje o samej grze Limbus Company wolno brać wyłącznie z dostaw, a sieciowe źródła służą tylko inspiracjom i kontekstom literacko-kulturowym spoza gry.
- **Zasada (właściciel 2026-12-05):** Niczego o grze — nazw istot, ich pochodzenia, statusu, rodzin anomalii — nie czerpiemy z sieci; jedynym źródłem wiedzy o grze jest dostawa (archiwa w `rozgrywka/zapisy/`). `{{kwerenda}}` z `{{zrodlo …}}` piszemy tylko dla kontekstów literackich i kulturowych spoza gry (np. film *Game of Death* przy śpiewie „The Game of Death!”). Na kartach nie pada „przekład”, „oryginał”, „zestawienie” ani „boss”; dwuznaczność nazw wyrażamy językiem świata — np. ta sama przyśpiewka Ale frajda!! w piosence kontenerów i w ciosach istoty z Montowni podzespołów mówi sama za siebie.

### 2.16. Aktualizacja danych gry może zmienić nazwy zdolności — poprawka tylko na polecenie właściciela
- **Pułapka:** Nazwy zdolności Tożsamości z katalogu gry potrafią się zmienić wraz z aktualizacją danych (2026-12-05: w Południowej Sekcji 6 Stowarzyszenia Seven Umiejętność 1 „Cięcie” zyskała nazwę Slash, a Umiejętność 3 „Zamaszyste cięcie” — Swash; reszta tabeli bez zmian). Karta i archiwum trzymały stare brzmienie, a brama `npm run zapis` porównuje nazwy z archiwum z kartą — poprawiać trzeba obie strony razem.
- **Zasada (właściciel 2026-12-05):** Po komunikacie właściciela diffujemy jego fragment z archiwum i poprawiamy **tylko zmienione linie** — nagłówki umiejętności w archiwum (to wyjątek od nietykalności archiwów, jak w 2.14) oraz wzmianki nazw na karcie Tożsamości i wszędzie indziej, gdzie pada nazwa. Kolumny „Typ”, liczb i pozostałych wierszy nie ruszamy. Przed pushem: `npm run zapis` (pokrycie nazw), testy i build.

### 2.17. Kwerenda nie widzi więzi czysto tekstowych — sąsiedztwo tematyczne przegląda się ręcznie
- **Pułapka (właściciel 2026-12-06):** Kwerenda powiązań (ADR 0033) biegnie po grafie z pól-relacji i wikilinków **tylko z warstw `{{model`** — wikilinki w `{{opracowanie` nie tworzą krawędzi. Dostawa LC_2_19e (Wakashu Klanu Kurokumo) opowiadała o hierarchii pod Palcem — Kciukiem, ale karty `wakashu-klanu-kurokumo-hong-lu` i `klan-kurokumo` nie deklarowały więzi ze Środkowym Palcem, więc kwerenda „63 węzły, punkt stały” ominęła `srodkowy-palec` i `mlodszy-brat-srodkowego-palca-meursault` — a to właśnie tam nowa wiedza najbardziej przystawała. Właściciel wytknął: przegląd miał dotyczyć całego brzmienia stron sąsiadów, nie tylko ich hipotez.
- **Zasada (właściciel 2026-12-06):** Po każdej dostawie, zanim kwerenda uzna punkt stały: (1) greppem po treści dostawy znajdź nazwy, które pada w starszych kartach („Kciuk”, „Palec”…), i przejrzyj te strony **całościowo** — czy nowe fakty coś zmieniają w ich brzmieniu; (2) jeśli więź jest hipotezą, zapisz ją w `{{model pewnosc=…}}` z wikilinkami do obu stron — dopiero wtedy graf ją zapamięta; (3) dopiero potem `--sprawdz` i DONE. „Punkt stały” znaczy: pokryta sieć deklaratywna **plus** ręczne sąsiedztwo tematyczne.

### 2.18. Błąd językowy w dostawie poprawiamy, a nie opisujemy
- **Pułapka:** W archiwum 103 istota fabryki była podpisana „Chcesz w łeb? Bolaśnie?” — słowa *bolaśnie* w polszczyźnie nie ma (poprawnie *boleśnie*). Karta i scena cytowały literówkę dosłownie, a w hipotezie `{{model}}` opisano różnicę między tą formą a „Chcesz oberwać? Boleśnie?” jako osobne zjawisko. Właściciel (2026-12-07): *„nie ma takiego słowa w języku polskim jak «bolaśnie». Takie rzeczy się poprawia, a nie opisuje”*.
- **Zasada:** Rażący błąd językowy w dostawie (literówka, nieistniejące słowo, oczywista odmiana błędu) poprawiamy w archiwum i we wszystkich cytujących go kartach — na polecenie właściciela, jako wyjątek od nietykalności archiwów (podobnie jak w 2.14). Hipotezy opisują **różnice sensu między nazwami** (np. „Chcesz w łeb?” i „Chcesz oberwać?” to dwie różne groźby), nigdy różnice ortograficzne po jednej stronie. Dosłowność `:::zapis` znaczy „nie przeredagowuj”, nie „przepisuj cudzy błąd”.

### 2.19. Slug epizodu i slug frakcji dzielą jedną przestrzeń nazw — kolizja blokuje kartę
- **Pułapka (2026-12-07):** Epizod trzeciego Canto zapisano jako `content/epizody/k-corp.md`, a firma K Corp. nie ma własnej karty frakcji. Build odrzuca każdą kartę, która w relacji `frakcje` wskaże `k-corp` („ma typ «epizod», oczekiwano «frakcja»”), więc nowe karty miejsca i dzielnicy musiały zostać bez tej relacji, a K Corp. wskazują wikilinkiem do epizodu. Slug jest jeden na całą kronikę — katalog nie rozróżnia typów.
- **Zasada:** Zakładając kartę, sprawdź `ls content/*/` pod kątem sluga, zanim go użyjesz. Kolizji nie da się obejść relacją — wymaga decyzji właściciela (zmiana sluga starszej karty albo nowy slug dla nowej) i wpisu w `interpretacje:` tam, gdzie zmienia się adres strony.

### 2.20. Kolizję sluga rozstrzyga właściciel jednym zdaniem — agent nie pyta
- **Poprawka do 2.19 (właściciel 2026-12-07):** *„Nie wiem czemu sam nie potrafiłeś podjąć decyzji. Albo jednemu albo drugiemu daj jakiś inny slug, co za różnica.”* Zgłoszenie kolizji jako pytania do właściciela było zbędne: obie strony konfliktu mają równoważne rozwiązanie, a wybór nie zmienia treści ani adresów w żadnym istotnym miejscu poza samą nazwą.
- **Zasada:** Gdy build blokuje kolizję sluga, decyduj sam: zmień slug **nowszej** karty (mniej powiązań, mniej historii) i przenieś odwołania, a starszą zostaw na miejscu. Zmianę odnotuj w `interpretacje:` tylko wtedy, gdy strona miała już własne wpisy historii, i w raporcie dla właściciela — jednym zdaniem, nie pytaniem.

### 2.21. Materiał z przyszłości nie ginie i nie wchodzi na karty — czeka w archiwum przyszłości
- **Pułapka (2026-12-07):** dostawa LC_3_4-5 przyniosła Notatki Dantego datowane na 984.5.29 — o Peryferiach i Wielkim Jeziorze, czyli o wyprawie, do której opowieść jeszcze nie doszła. ADR 0021 p. 8 kazał taki blok pominąć, więc materiał albo przepadał, albo — przez pokrycie wierszy w `npm run zapis` — kusił, żeby wcisnąć go na kartę „na zapas”. Właściciel: *„Jeśli jakieś informacje z notatek Dantego są z przyszłości to zapisz je, ale nie cytuj w bazie.”*
- **Zasada:** wpis wyprzedzający opowieść wycinamy z archiwum notatek w całości i przenosimy do `rozgrywka/przyszlosc/` jako osobny plik z `warunek` wypuszczenia (ADR 0034). Katalog leży poza `content/`, więc build i podgląd go nie widzą; `npm run przyszlosc -- --sprawdz` pilnuje, żeby żaden czekający wiersz nie padł w karcie. Wypuszczamy dopiero wtedy, gdy scena albo zapis dowiodą warunku — data w notatkach nie wystarcza, bo Dante pisze z wyprzedzeniem.
- **Przegląd:** spis czytamy na starcie sesji i po każdej nowej scenie (krok 5a `PRZEPLYW_SCENY.md`). Wypuszczony wpis zostawia w pliku ślad: `stan: wypuszczone`, `karta`, `wypuszczono`.

### 2.22. Scena bez dialogu nie ma archiwum — zestawienie przeciwników deklaruje etap na epizodzie
- **Pułapka (2026-12-07):** zestawienie LC_3_4-5 obejmuje etapy 3-4 („Tabu”) i 3-5 („Tabu 2”), ale dostawa ma fabułę tylko dla 3-4; 3-5 to sama walka. Bramka granicy (ADR 0008/0019) zatrzymała build na „etap 3-5 nie ma rozegranej sceny”.
- **Zasada:** etap bez dialogu zostaje bez sceny, a jego walkę dokumentuje sekcja `## Przeciwnicy` **rozegranego** epizodu tego rozdziału, który deklaruje go w `etapy_bez_fabuly` (uzupełnienie ADR 0019 z LC_2_10-11). `postep.ostatnia_scena` wskazuje wtedy ostatnią scenę z dialogiem, a nie ostatni etap zestawienia.

### 2.23. Liczebnik Tożsamości nie wraca — ani w prozie, ani w numeracji silnika
- **Pułapka (właściciel 2026-12-07, drugie zgłoszenie):** zasada 2.14 usunęła liczebnik z kart z katalogu, ale karta nowej Tożsamości Rodion zaczynała się od „Trzecia Tożsamość Rodion prowadzi ją do N Corp.”, karta Zastępcy kierownika LCCB miała „Druga Tożsamość Ishmael”, a silnik dalej wypisywał „Pierwsza Tożsamość” nad każdą kartą i „Piąta Tożsamość” w boczkach, po których liczebnik wyciekał na `#/frakcje`. Właściciel: *„Znów do tożsamości wpisałeś ZAKAZANY numer kolejny tożsamości!!!!”*.
- **Zasada:** karta mówi „Tożsamość” albo „kolejna Tożsamość”; nigdy liczebnik porządkowy — także w streszczeniach, boczku strony i numeracji generowanej przez silnik. `kolejnosc` służy wyłącznie porządkowaniu listy i nie jest nigdzie wypisywane. Pilnuje tego brama języka (`ZAKAZANE_WZORCE`: „liczebnik + Tożsamość”), a wiersze `> N-ta Tożsamość …` usuwamy z archiwów katalogu przy każdej okazji (wyjątek od nietykalności archiwów jak w 2.14).

### 2.24. Notatki Dantego: najpierw porównanie z kartami, potem cytat
- **Pułapka (2026-12-07):** dostawa LC_3_7 przyniosła hasła `## LCB` i `## Grzesznicy`, których karty nie było, oraz powtórzone wpisy `## Limbus Company` z LC_3_1. Archiwum zapisano przez `npm run dostawa` w całości, więc `npm run zapis` żądał pokrycia wierszy, które już stały na karcie firmy — a nowa karta `lcb` cytowała hasło, którego w archiwum nie było, i build zatrzymywała brama wierności.
- **Zasada:** po archiwizacji notatek porównaj każde hasło z istniejącymi kartami: (1) wpisy powtórzone zostają w archiwum i tylko na starej karcie — nie kopiuj ich do nowej; (2) nowe hasło dostaje kartę i cytat **z nagłówkiem `## <Hasło>`**, bo brama `sprawdzWiernoscCytatow` porównuje cały blok z archiwum; (3) jeśli to samo hasło ma wpisy w dwóch miejscach, trzymaj w archiwum jeden ciągły blok, a karty cytują tylko swoje wiersze. Kolejność: najpierw karty, potem `npm run zapis`, na końcu build.

## 2.25. Notatki wyprzedzające opowieść i człowieka, który ich jeszcze nie spotkał

- **Objaw (LC_3_8, 2026-12-07).** Archiwum notatek przyniosło hasło `## LCC` z czterema zapiskami (984.4.20), a w ostatnim wierszu — „…Effie i Saude zginęli podczas operacji.” W tej samej dostawie scena 3-8 pokazuje oboje żywych przed punktem kontrolnym. Gdyby wiersz został w archiwum notatek, `npm run zapis` żądałby jego cytatu na karcie, a cytat byłby spoilerem i kłamstwem wobec sceny.
- **Zasada.** Wpis (albo pojedynczy wiersz wpisu), którego treść wyprzedza scenę, wycinamy z `…-notatki.md` i przenosimy do `rozgrywka/przyszlosc/` z `warunkiem` (ADR 0034 p. 4). Nie wolno go zostawić „na potem” w archiwum ani złagodzić w cytacie.
- **Drugi przypadek: hasło opisuje wydarzenia, których Dante jeszcze nie przeżył.** Zapiski o LCC (984.4.20) mówią: „Nie spotkałem ich jeszcze osobiście” i „Współpracowałem z Effiem i Saude” — a scena 3-8 to pierwsze spotkanie LCC w Canto III. Data notatek jest wcześniejsza niż scena, ale treść już ją zakłada. Rozstrzygnięcie: **scena ma pierwszeństwo (ADR 0007)**, więc sprzeczność opisujemy w `{{model}}` albo `{{opracowanie}}` („Dante notuje z wyprzedzeniem”), a nie przycinamy cytatu.
- **Trzeci przypadek: hasło z dwoma zapiskami, z których tylko druga wyprzedza.** Notatki o Mephistophelesie (984.5.17 i 984.5.29) trzymamy w jednym wpisie archiwum przyszłości, bo druga mówi o przeobrażeniu w statek, którego scena jeszcze nie pokazała; wypuszczamy **oba naraz**, gdy statek się pojawi.
- **Pułapka techniczna.** `npm run przyszlosc -- --sprawdz` porównuje wiersze czekających wpisów z treścią kart. Wpis o LCC zawiera słowo „zginęli”, więc nie wolno go cytować ani parafrazować na karcie; kartę LCC piszemy tak, żeby o śmierci nie wspominała ani jednym słowem.

## 2.26. Notatki z datą wcześniejszą niż scena — kiedy wypuszczać z archiwum przyszłości

- **Objaw (LC_3_9, 2026-12-08).** Archiwum przyszłości trzymało wpis `003-mephistopheles` z zapiskami z 984.5.17 i 984.5.29. Kolejna dostawa przyniosła notatki z 984.5.18–19 o **Lochach Lustra** — mechanice używanej od Canto I (Tylne Drzwi, moc silnika, koszt Enkefaliny). Data jest późniejsza niż rozegrane sceny, ale treść nie wyprzedza opowieści.
- **Zasada.** O wypuszczeniu decyduje `warunek` z wpisu, nie data. Zapiski o Lochach weszły na kartę `tozsamosci`, a wpis `003` czeka dalej — tylko na przeobrażenie w statek. W pliku wpisu dopisujemy wtedy zdanie o „częściowym wycieku” i o tym, co jeszcze zostało do udowodnienia.
- **Pułapka.** Wpis czekający porównujemy z kartami po **każdym** wierszu (`npm run przyszlosc`). Jeśli wypuszczamy część hasła, reszta zostaje w `## Zapis` i dalej obowiązuje zakaz cytowania — nie wycinamy połowy wpisu „dla porządku”, tylko opisujemy w `## Notatka`, co już przeszło.
- **Druga pułapka: powtórzone hasło.** Notatki o Złotych Gałęziach (984.4.26 i 984.5.3) przyszły drugi raz. Archiwum zapisujemy w całości (`…-136-…-notatki.md`), ale na karcie cytujemy **cały blok raz**, bo karta wcześniej nie miała sekcji `## W notatkach Dantego` — nie dublujemy zapisków, które już stoją gdzie indziej (LESSONS 2.24).

## 2.27. Tabele walki z katalogu Tożsamości nie idą do kroniki

- **Objaw (LC_3_10, 2026-12-08).** Katalog Tożsamości przyszedł razem z tabelami parametrów (HP, Moc bazowa, Monety). Wklejenie ich w `:::zapis` na kartę `tozsamosc` przeszło bramę dosłowności, ale wywaliło bramę języka: „HP”, „Moc bazowa”, „EX CLEAR” to zakazane parametry i etykiety ekranu gry. Wcześniejsze karty Tożsamości cytują **tylko kwestie i opis**, nie tabele.
- **Zasada.** Z katalogu Tożsamości cytujemy: opis, kwestie, historię. Tabele umiejętności streszczamy prozą („Okładanie i Obezwładnienie nakładają Drżenie”), bez liczb, statusów i nazw typów ciosów z tabeli.
- **Objaw pokrewny.** „Pasywka” i statusy typu „Wzrost Mocy Ataku” są zakazane również w prozie opracowania — pisać „zdolność działająca sama”, „bije mocniej”.
- **Brama dosłowności a archiwum.** Jeśli z archiwum Tożsamości nie da się zacytować wszystkich wierszy bez tabel, to nie błąd karty: `npm run zapis` wymaga cytatu **każdego** wiersza, więc archiwum trzeba przyciąć przy dostawie (`--zapisz` bierze sekcję w całości) albo świadomie zaakceptować `✗` w tej pozycji — dotąd zawsze kończyło się przycięciem.

## 2.28. Nazwa w cudzej historii nie tworzy karty — ale dwie wzmianki już tak

- **Objaw (2026-12-08, LC_3_10).** Stowarzyszenie Zwei weszło do kroniki historią Tożsamości Sinclaira, a ja wpisałem je tylko w relacje tej karty. [[Stowarzyszenie Seven]] miało kartę od tygodni z tego samego rodzaju materiału. Właściciel zapytał wprost: „czemu nie stworzyłeś stron dla Stowarzyszeń, których przedstawicieli już mamy?”. Audyt wykazał pięć takich organizacji: Zwei, Hana, Kciuk, Nagel und Hammer, R Corp. — każda z materiałem, żadna z relacją, więc każda poza grafem i poza kwerendą.
- **Zasada:** próg karty organizacji to **dwa niezależne źródła albo pole relacji** (ADR 0035). Jedna wzmianka zostaje sekcją na karcie nadrzędnej. Karta bez sceny musi wskazać źródło (Światy Lustrzane, Notatki) i osobnym akapitem powiedzieć, czego opowieść jeszcze nie mówi.
- **Pułapka:** zakładając kartę organizacji, dopisz linki w kartach, które już o niej mówiły — inaczej powstaje „nazwa bez karty” z drugiej strony, a karta `skrzydla` nadal będzie pisać „piąta nazwa nie ma jeszcze własnej karty”.

## 2.29. Karta frakcji musi wymienić wszystkie swoje Tożsamości — inaczej gubi połowę materiału

- **Objaw (2026-12-08).** Karta `nagel-und-hammer` mówiła o Młotach jako instytucji i cytowała Don Quixote oraz Inkwizytora z Canto III, ale ani razu nie wspomniała [[Średniego Młota N Corp. · Rodion]] — choć to właśnie z jej historii pochodzą najważniejsze zdania o awansie za pobożność („Bo byłam najpobożniejsza spośród Małych!”) i o Faust-Dzierżącej („Proszę tak uczynić.”). Właściciel zauważył brak linku z karty Tożsamości.
- **Zasada:** karta frakcji wymienia **każdą** Tożsamość, która deklaruje ją w `frakcje:` — inaczej jednostronna relacja gubi się w czytaniu (graf ją zna, czytelnik nie). Pilnuje tego nowy test w `test/integralnosc.test.js`.
- **Ta sama klasa błędu przy nowych kartach:** `limbus-company` nie wymieniała ani jednej z czternastu Tożsamości swoich Grzeszników, a `lobotomy-corporation` — Ocalałej pracownicy Faust. Obie dostały sekcję `## W Światach Lustrzanych`.
- **Diagnoza przy okazji:** brak jest systemowy, nie jednostkowy — dlatego zamiast poprawić jedną kartę, sprawdzam całą bazę skryptem (Tożsamości × frakcje) i dokładam bramę.

## 2.30. Kwerenda sprawdzała sąsiedztwo, nie treść — i dlatego przepuściła pustą kartę

- **Objaw (2026-12-08).** Właściciel zapytał, czemu karta Nagel und Hammer milczy o Rodion. Kwerenda po LC_3_10 odwiedziła wprawdzie `n-corp` i samą Tożsamość, ale nie `nagel-und-hammer` — a węzły, które trafiły na listę, dostawały werdykt „PRZEJRZANO — bez zmian” bez pytania, czego karta nie mówi.
- **Przyczyna pierwsza: asymetria członkostwa.** Przynależność deklarowała karta członka (`frakcje:`), a karta organizacji nie dostawała krawędzi zwrotnej. Nowa Tożsamość nie pojawiała się więc w sąsiedztwie swojej frakcji. Naprawa: `czyCzlonkostwo` w `src/lcdb/kwerenda.js` — symetria dla Postaci, Tożsamości, Przeciwników i Anomalii; sceny, epizody i wątki zostają skierowane (ADR 0036).
- **Przyczyna druga: lista bez pytania.** Kwerenda wypisuje teraz `brak wzmianki o członkach frakcji` i `brak wzmianki o powiązaniach z pól` (`czlonkowieBezWzmianki`, `powiazaniaBezWzmianki`). Węzeł z takim dopiskiem nie może dostać werdyktu „bez zmian”.
- **Skala, jaką to odsłoniło:** 50 kart-deklaracji bez wzmianki w prozie — 15 Anomalii L Corp., 18 członków J Corp., 9 postaci i cała obsada Limbus Company, 4 ochroniarzy K Corp., a także osiem miejsc, które nie mówiły, w jakiej dzielnicy leżą, i dwie dzielnice bez swojego Skrzydła.
- **Wniosek:** bramy mają pytać „czy karta mówi to, co deklaruje?”, nie „czy karta leży obok zmiany?”. Sama krawędź w grafie nie jest treścią — dopiero zdanie w prozie jest.

## 2.31. Deployment bez fabuły to etap bez fabuły — nie materiał z przyszłości

- **Objaw (LC_3_11-12, 2026-12-08).** Zestawienie przeciwników objęło etapy 3-11 i 3-12, a w pliku była fabuła tylko dla 3-11. Sesja uznała, że fabuła 3-12 „jeszcze nadejdzie”, odłożyła etap do `rozgrywka/przyszlosc/` i wstrzymała kartę nowego przeciwnika. Właściciel: *„jeśli przesyłam ci deployment sceny, ale nie przesyłam fabuły to znaczy, że ta scena nie ma fabuły — możesz treść deploymentu wykorzystywać, bo nie będzie tej fazy w fabule”*.
- **Zasada:** brak bloku fabuły w dostawie jest **deklaracją**, nie luką do uzupełnienia. Taki etap dopisujesz do `etapy_bez_fabuly` rozegranego epizodu (ADR 0019 p. 6) i od razu korzystasz z całej treści deploymentu: karta każdego przeciwnika z `### <rozdział>` w `## Starcia`, akapit w `## Przeciwnicy` epizodu, wzmianka na karcie frakcji. Żadnego czekania na scenę i żadnego wpisu w archiwum przyszłości (ADR 0037).
- **Rozróżnienie, które trzeba trzymać:** `rozgrywka/przyszlosc/` jest dla treści, które wyprzedzają opowieść **w czasie** (notatki Dantego o miejscach, do których wyprawa nie doszła — ADR 0034). Deployment bez fabuły żadnego czasu nie wyprzedza — jego moment to etap, którego w grze po prostu nie opowiedziano.
- **Koszt błędu:** jeden wpis w archiwum przyszłości do wycofania, jedna karta do napisania od zera i jedno kłamstwo w prozie („jeszcze nadejdzie”), którego nikt nie miał szansy wychwycić, dopóki właściciel nie sprostował.
- **Domknięcie procesu:** `npm run dostawa` wypisuje teraz każdy etap zestawienia bez sceny (`etapyBezFabuli`, wykrywanie w `src/lcdb/dostawa.js`, test w `test/silnik.test.js`). Lista jest widoczna zaraz po rozpakowaniu — przy pierwszej dostawie z zestawieniem szerszym niż fabuła nie trzeba już zgadywać, czy etap czeka, czy go nie ma.
- **Pierwszy przebieg był fałszywy (LC_3_13-14):** wykrywanie patrzyło tylko na karty scen w bazie, więc dostawa z fabułą 3-13 i zestawieniem 3-13/3-14 zgłosiła **oba** etapy jako bez fabuły — bo karta sceny 3-13 jeszcze nie istniała. Poprawka: etap z sekcji `fabula` **tej samej dostawy** nigdy nie jest etapem bez fabuły. Wniosek ogólny: narzędzie czytające bazę musi najpierw uwzględnić materiał, który właśnie rozpakowuje.

## 2.32. Notatki Dantego dzielą się na dwie warstwy — i to nie po dacie, nie po temacie, a po wiedzy bohaterów

- **Objaw (LC_3_15, 2026-12-09).** Dostawa przyniosła trzy zapiski o K Corp. z jednego ciągu dat: #1–#2 o pociskach i ampułkach, #3–#5 o Płaczącym Czymś, Zaperyferiach i produkcji ampułek z łez. Wszystkie mówią „ja” Dantego i wszystkie wyglądają na materiał do karty. Właściciel uprzedził jednak wprost: *„duża część należy raczej do Archiwum Przyszłości niż na zwykłe strony”*.
- **Kryterium, które się sprawdziło:** nie data i nie hasło, a **co wiedzą bohaterowie**. Zapiski #1–#2 mówią o rzeczach, które wyprawa widziała na własne oczy (rany ochroniarzy, ampułki), więc wolno je cytować na karcie Skrzydła. Zapiski #3–#5 mówią o źródle Osobliwości, o którym w autobusie nikt nie wie — Dante sam pisze, że „wszystkim wymazano pamięć i w tym autobusie nikt poza mną tego nie pamięta” — więc idą do `rozgrywka/przyszlosc/` (ADR 0034).
- **Granica jest miękka i trzeba ją zapisać w prozie.** Trzecia zapiska (#3) zaczyna się od dronów filmujących cierpiących — fakt widoczny w Gnieździe — a kończy zdaniem „miało to swój powód”, którego treść jest już z przyszłości. Taki wpis rozcina się **na wierszu**: widoczna część zostaje w archiwum notatek, reszta przenosi się w całości. Na karcie wolno powiedzieć, że Dante sam się wahał, czy to zapisywać — nie wolno zdradzić, czego się dowiedział.
- **Nie zgaduj, nie łagodź.** Kuszące „technologie spożywcze oparte na Osobliwości” i „drony” to nie zapowiedź Płaczącego Czegoś na karcie — dopóki opowieść nie pokaże źródła, karta K Corp. mówi tylko o pociskach, ampułkach i dronach. `npm run przyszlosc -- --sprawdz` porównuje każdy wiersz wpisu z całą treścią kart i wyłapie wyciek.
- **Koszt błędu w drugą stronę:** gdyby całe notatki weszły na kartę, kronika zdradziłaby czytelnikowi fabułę, której Grzesznicy nie znają; gdyby całe poszły do archiwum, karta K Corp. straciłaby to, co o Skrzydle mówi sama opowieść.

## 2.33. „3_14” w prośbie właściciela to nie zawsze etap 3-14

- **Objaw (LC_3_15, 2026-12-09).** Prośba brzmiała „zwróć uwagę na dokończenie sceny 3_14, które poprzednio umknęło”. W pliku dostawy nie było osobnego etapu 3-14 — była fabuła 3-13 z blokiem `*— Po walce —*`, a 3-14 to etap bez fabuły. Dokończenie dotyczyło więc sceny 3-13 (`swieta-noc`), nie nowej sceny.
- **Zasada:** numer w prośbie traktuj jako wskazówkę, nie jako klucz. Sprawdź, gdzie w pliku dostawy leży brakujący blok, i dopisz go do sceny, której archiwum jest w nim cytowane. Nowa scena powstaje tylko wtedy, gdy dostawa ma własną sekcję fabuły z własnym numerem.
- **Druga pułapka tej samej dostawy:** przy przenoszeniu bloków między archiwami łatwo podmienić plik treści 3-13 na plik 3-15 i wskazać `zapis:` na nieistniejący plik. Po każdej zmianie numerów archiwów uruchom `npm run zapis` — brama „brak archiwum zapisu” wyłapie to od razu.

## 2.34. Blok `{{model}}` domknięty jednym `}` chowa się przed walidatorem, ale nie przed czytelnikiem

- **Objaw (LC_3_16, 2026-12-09).** Cztery nowe bloki `{{model pewnosc=… pytanie="…"}` zostały domknięte pojedynczym `}` zamiast `}}`. Brama zgłosiła tylko „fragment treści bez pochodzenia — zaznacz blokiem…”, bez wskazania, o który blok chodzi, a oko czytało treść jako poprawną, bo nagłówek się zgadzał.
- **Dlaczego to groźne:** niedomknięty blok wygląda w pliku jak zamknięty. `nazwaBlokuOtwarcia` zwraca wtedy `null`, więc parser widzi zwykły akapit — z pytaniem i treścią — i traci informację, że to hipoteza z pewnością. Cicha utrata pochodzenia jest gorsza niż błąd składni.
- **Jak to złapać szybko:** przy każdym nowym bloku `{{model}}` sprawdź `grep -n '{{model' — linia musi kończyć się `"` (bez `}`), a domknięcie `}}` stać w osobnej linii. Diagnostykę „który blok?” najprościej zrobić renderem przyrostowym: dla `n = 1…N` renderuj pierwsze `n` linii sekcji i wypisz te, po których liczba problemów rośnie.
- **Wniosek:** walidator nie zastąpi nawyku — nowy blok `{{model}}` kosztuje jedno `grep` i jedno spojrzenie na domknięcie.

## 2.35. Miejsce po upadłym Skrzydle to nie „świeża katastrofa” — notatki podają mechanizm, a nie datę

- **Objaw (LC_3_16, 2026-12-09).** Karta Białych Nocy miała blok `{{model pewnosc=60}}` twierdzący, że katastrofa była „najpewniej bardzo świeża — być może związana z samą technologią energetyczną L Corp.”. Notatki z 984.4.28 mówią dokładniej: snop światła z siedziby głównej, splajtowanie, wieża, która zniknęła, i zasypanie wszystkich filii.
- **Pokusa, której trzeba unikać:** podmienić stary blok po cichu. To interpretacja z hipotezą i pewnością — należy jej się `interpretacje:` (ADR 0007), a stary tekst zostaje w zwijanym *Poprzednia wersja*.
- **Co faktycznie się zmieniło:** mechanizm (światło → splajtowanie → wieża → zasypanie filii) jest teraz znany, ale data i przyczyna nie. Pewność rośnie ostrożnie (60 → 70), bo Dante powtarza cudze opowieści („ponoć”, „mówią”), a nie widział żadnego z tych zdarzeń.
- **Wniosek:** nowa notatka może **zawęzić** hipotezę bez jej rozstrzygania. Zawężenie też jest zmianą interpretacji i wymaga wpisu w `interpretacje:`, nawet gdy brzmienie sekcji prawie się nie zmienia.

## 2.36. Historia Tożsamości to nie scena Canto — trzy kategorie materiału wyglądają podobnie

- **Objaw (LC_3_22, 2026-12-10).** Fabułę Tożsamości Faust i Yi Sanga (odpowiednio: dowodzenie ochroną z terminala, nauka kolegi z Sekcji) zapisałem jako sceny Canto III — z numerami `3-22b` i `3-20b`, wpisem w `sceny:` epizodu i w `postep.json`. Właściciel: „Wstawiłeś historię Tożsamości Faust do fabuły Canto III. Jaki to ma związek???”.
- **Dlaczego to trudne do zauważenia:** materiał o Tożsamości przychodzi w trzech rodzajach o podobnej formie (dialog z narracją, wypowiedzi mówiących postaci) i tylko jeden z nich jest fabułą rozdziału. Blok historii ma nagłówek `## <Tożsamość>: historia <postać>` i wygląda jak każda inna scenka z archiwum.
- **Rozstrzygnięcie:** czy w bloku dzieje się coś, co zmienia bieg wyprawy (autobus, trasa, decyzje Grzeszników)? Jeśli nie — to materiał Tożsamości, nie scena. Fabuła Tożsamości idzie do sekcji `## Historia` karty Tożsamości i **nigdy** nie dostaje numeru etapu ani wpisu w `postep.json` (ADR 0038).
- **Drugi objaw tej samej pomyłki:** archiwum etapu zawierające wyłącznie fabułę Tożsamości (LC_3_20/3_21). Wtedy nie ma czego wpisać jako scenę etapu — cały blok jest materiałem Tożsamości, a etap nie ma fabuły (ADR 0037).
- **Trzy kategorie i ich miejsca:** (a) ciosy i nazwy → `## Opis`, bez tabel i liczb (ADR 0022 p. 7); (b) odzywki → `## Słowa`; (c) fabuła Tożsamości → `## Historia`.
- **Wniosek:** nowy materiał o Tożsamości dziel **przed** zapisem, nie po. Zły podział kosztuje przenumerowanie scen, wpis w `postep.json` i przepinanie odwołań w kartach frakcji.

## 2.37. Rozwijane menu: szczelina pod przyciskiem zjada kliknięcia

- **Objaw (2026-12-10).** Po grupowaniu belki w rozwijane menu (ADR 0040) właściciel zgłosił: „jak najeżdżam np. na Ludzie albo na Zagrożenia to rozwija mi się dane menu, ale jak zjeżdżam niżej, żeby kliknąć w konkretną opcję to menu znika”.
- **Przyczyna.** Panel miał `top: calc(100% + 0.35rem)`. Ten odstęp to **puste miejsce, które nie należy do grupy** — kursor wjeżdżał w nie, `:hover` grupy przestawał działać i panel znikał, zanim kursor dotarł do listy.
- **Naprawa.** Panel przylega (`top: 100%`), a odstęp wizualny robi `margin-top` plus przezroczysty `::before` nad marginesem, który łapie kursor jako część grupy.
- **Drugi błąd, ukryty za pierwszym.** Gdy panel otwierało samo `:hover`, klik w przycisk **nie mógł go zamknąć**: kursor stał nad grupą, więc `:hover` trzymał panel widoczny mimo usunięcia klasy. Naprawa: `:not(.zamknieta):hover` i `:not(.zamknieta):focus-within` — świadome zamknięcie ma pierwszeństwo, a `zamknieta` zdejmuje `mouseout` po opuszczeniu grupy.
- **Trzeci błąd przy okazji.** Nasłuchy `document.addEventListener` dopinane w funkcji odświeżania mnożyły się z każdą nawigacją. Delegacja zdarzeń należy do jednorazowej inicjalizacji, nigdy do pętli renderowania.
- **Wniosek:** przy każdym menu rozwijanym sprawdź trzy rzeczy — czy między przyciskiem a panelem nie ma martwej szczeliny, czy zamknięcie klikiem wygrywa z `:hover`/`:focus-within` i czy nasłuchy nie są dopinane w pętli.

## 2.38. Organizacja i rozmówca Tożsamości (2026-12-12)

- Filtr organizacji wskazuje miejsce pracy tej wersji postaci. Sprawdź podpisy mówiących, przedstawienie się i tagi. Gdy brakuje karty organizacji, dodaj ją zamiast przypisywać Fiksera do Limbus Company. Sprawdź też dosłowną nazwę sezonu, nie kopiuj wydarzenia z sąsiedniej karty.
- Rozdzielaj wypowiedzi od historii. Sam zwrot „Kierowniku” nie podaje imienia ani nie umieszcza słuchacza w zdarzeniach z dziennika. Nazwa E.G.O może powtarzać nazwę Anomalii. O tym, kto się kim opiekuje, mówi tekst dziennika.

## 2.39. Widoczność hipotez i kompletność historii (2026-12-12)

Sam poprawny cytat nie dowodzi, że na karcie znalazła się cała historia. Na kartach Ishmael z Shi i Rodion z Zwei (191 i 195) zamiast tekstu został `$hist`. Build i `npm run zapis` porównują teraz historię wraz z nagłówkiem z właściwym archiwum, także gdy historia ma osobny plik (125 i 126). Nie kopiuj historii do sceny.

Sprawdzaj domknięcia warstw przed renderowaniem, na wszystkich typach kart. Pojedynczy nawias zamykający lub cztery zamiast dwóch potrafił ukryć następne pytanie w indeksie, mimo że było widoczne w źródle. Składnia wewnątrz `:::zapis` pozostaje dosłowna.

## 2.40. Przypis w poprzedniej wersji (2026-12-12)

- **Pułapka:** dosłowny akapit kwerendy w `interpretacje[].poprzednio` zawiera także `{{zrodlo …}}`. Po zmianach w „Wesołej piosence” test wszystkich tras wykrył surową dyrektywę, choć sam build przechodził.
- **Zasada:** nie obcinać przypisu z archiwalnego brzmienia. W widoku historii pokazać tytuł, datę i adres jako tekst dawnego źródła, bez włączania go do aktualnych przypisów i bez renderowania HTML z cytatu. Regresja w `test/silnik.test.js` obejmuje dwa źródła, kolejność atrybutów i znaki specjalne.

## 2.41. Tag nie jest relacją (2026-12-12)

- **Pułapka:** `kasyno` jest i tagiem, i identyfikatorem epizodu. Przeglądanie wszystkich pól karty w obu kierunkach dodawało do powiązań również trafienia w `tagi` i `rodzaj`. Wszystkie odsyłacze były klikalne, więc sam test tras tego nie wykrywał.
- **Zasada:** kierunek i odwrotność wyznaczać z `odsylaczeStrony` (ADR 0010). Sprawdzać równość zbiorów, nie tylko obecność oczekiwanych celów. Po dodaniu typu karty sprawdzać również listę grup w kolumnie bocznej: brakowało na niej E.G.O, choć relacje istniały w danych. Regresja w `test/integralnosc.test.js`.

## 2.42. Numer etapu nie jest globalny — zestawienie dopasowuje scenę w swoim rozdziale

- **Objaw (Intervallo II, etapy 1–2, 2026-12-28).** Scena numer „2” nowej dostawy przejęła etap 2 zestawień Intervallo I: ochroniarze punktu kontrolnego K Corp. zaczęli według zestawień walczyć w Intervallo II i karty wywaliły bramę `### <rozdział>` w `## Starcia`. Dopasowanie etapu do sceny (`scenaEtapu` w `starciaZZestawien`) brało pierwszą scenę o numerze z całej kroniki.
- **Rozstrzygnięcie (ADR 0043).** Gdy ścieżka archiwum zestawienia nazywa rozdział (slug w nazwie pliku), scenę etapu wybiera się spośród scen tego rozdziału; brak sceny o numerze w nazwanym rozdziale zwraca `null` i działa fallback `etapy_bez_fabuly` — i to właśnie fallback wcześniej obsługiwał Etap 2 Intervallo I (etap bez dialogu, ochroniarze punktu kontrolnego).
- **Pułapki.** (a) Nie obchodzić kolizji numeracją scen na siłę („4.5-2”) ani deklaracją `etapy_bez_fabuly` przy etapie mającym fabułę — sceny Intervallo noszą numery „1”, „2”, …, a pole znaczy wyłącznie brak dialogu (ADR 0037). (b) Slug rozdziału w ścieżce trzeba łapać tokenem z granicami, nie gołym `includes` — `canto-i` jest podciągiem `canto-ii-…`.

## 2.43. Etap bez dialogu w trwającym epizodzie potrzebuje późniejszej sceny, nie zamknięcia epizodu

Deklaracja `etapy_bez_fabuly` działała tylko na epizodach `rozegrane`. Gdy etap bez dialogu przyszedł w środku trwającego epizodu (Intervallo II, etap 5), jego starcia nie przypinały się do rozdziału, a nowy przeciwnik lądował „poza rozdziałami”. Od ADR 0044 deklaracja działa też w epizodzie `w-toku`, o ile epizod ma już scenę o wyższym numerze — opowieść przeszła etap, dialogu nie będzie. Bez późniejszej sceny deklaracja zostaje martwa, więc bramka nadal zatrzymuje zestawienia wyprzedzające fabułę.
