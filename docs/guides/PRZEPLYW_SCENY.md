# Przepływ obróbki dostawy (`docs/guides/PRZEPLYW_SCENY.md`)

Przewodnik krok po kroku pokazujący, jak w kolejnych sesjach przetwarzać nowe porcje rozegranej historii **Limbus Company** — bez utraty szczegółów, bez naruszenia dosłowności i bez ryzyka spoilera.

Dostawę realizujesz tylko wtedy, gdy właściciel zleci ją osobnym poleceniem i wskaże rozegrany zakres. Nie jest częścią domyślnego rytuału sesji z `AGENTS.md`, którego krok 5 to Pętla Jakości (ADR 0029).

---

## 1. Postacie dostaw od właściciela

Nowy materiał od właściciela może przyjść w jednej lub kilku postaciach:

1. **Czytanki fabularne** (wklejone w czacie lub udostępnione na Dysku Google, np. pliki z `czytanki_EN` / polskie przekłady rozdziałów) — zawierają nagłówek rozdziału, czas i miejsce (`*rok 984-01 · D Corp. · District 4*`), etapy (`### Etap 0-1`), identyfikatory węzłów (`<!-- S001B -->`), znaczniki `*— Przed walką —*` / `*— Po walce —*`, kwestie mówców oraz mowę zegara Dantego `\<…>`.
2. **Archiwa zbieracza danych gry** (`LC_DANE_<data>_<id>.zip` z Dysku Google) — zawierają raporty zmian SHA-256 i surowe pliki lokalizacyjne (`StoryData`, `PersonalityVoice`, `AbnormalityGuides`, `DanteNote`, `EGOVoice`).
3. **Karty Grzeszników, Tożsamości ze Światów Lustrzanych (*Identities*) oraz *E.G.O*** — zawierają akta więźnia, opowieści Tożsamości i wypowiedzi postaci obok tabelek bojowych.
4. **Zrzuty ekranu, własne notatki właściciela lub pytania interpretacyjne.**
5. **Wskazówki towarzyszące walce** — objaśnienia sterowania z etapów (w dostawie zwykle blok „# Limbus Company — Teksty z misji (tutorial bojowy)”). Archiwizujemy je osobno jako `…-wskazowki.md` i bierzemy z nich wyłącznie nazwy, tytuły i obrazy świata — nigdy mechanikę (ADR 0016).
6. **Akta Grzeszników** — dokumenty świata, w których firma przedstawia Kierownikowi Grzeszników (np. blok „Akta Grzeszników (introdukcje)” w LC_0_2). Archiwizujemy je osobno jako `…-akta.md`; nie są sceną, ale każdy ich wiersz trafia dosłownie na kartę encji (ADR 0017).
7. **Teksty piosenek** — utwory towarzyszące opowieści (np. blok „Piosenka: Pv” w LC_0_4, z wierszem metadanych `*(plik `BgmLyrics/…`)*`). Archiwizujemy je osobno jako `…-piosenka.md`; nie są sceną, a każdy wers trafia dosłownie na kartę encji, zwykle epizodu, w sekcji `## Pieśń …` (ADR 0018).
8. **Zestawienia przeciwników** — blok „# Limbus Company — … — deploymenty misji”: skład starć, parametry i umiejętności przeciwników w etapach. Archiwizujemy je osobno jako `…-przeciwnicy.md`. Na karty trafiają wyłącznie nazwy: kto, ilu, w którym etapie i jak nazywają się jego ciosy. Liczb nie przenosimy nigdzie (ADR 0019).
9. **Notatki Dantego** — blok „# Limbus Company — Notatki Dantego (encyklopedia świata)”: hasła (`## Miasto`, `## Limbus Company`, `## Gniazda`…) z datowanymi wpisami `### Zapiski #N - data`. Archiwizujemy je osobno jako `…-notatki.md`; nie są sceną, a każdy wpis trafia dosłownie na kartę encji, której dotyczy (ADR 0021).
10. **Katalog Tożsamości** — blok `## Katalog Identity` z nagłówkiem `### 0 LCB Grzesznik — Yi Sang`, opisem `> …`, tabelami walki, umiejętnościami i kwestiami (`#### Kwestie`, `- **Sytuacja:** słowa`; pierwszy w LC_1_5). Archiwizujemy go osobno jako `…-tozsamosc.md`. Nie jest sceną. Opis i słowa kwestii trafiają dosłownie na osobną stronę Tożsamości (`content/tozsamosci/`, ADR 0023), a imię Tożsamości i nazwy ciosów wymieniamy na kartach. Liczb, statusów ani etykiet sytuacji nie przenosimy (ADR 0022).
11. **Encyklopedia świata** — blok poprzedzony znacznikiem `--- ENCYKLOPEDIA ---` albo samodzielny blok `### Tytuł` (inny niż `### Etap`) złożony wyłącznie z cytatów `> …` (pierwszy w LC_2_5). Archiwizujemy go osobno jako `…-encyklopedia.md`. Nie jest sceną, a każdy wiersz (poza znacznikiem i nagłówkami) trafia dosłownie w `:::zapis` na kartę encji będącej właścicielem tematu — pojęcie lub frakcję (ADR 0032).

**Forma dostawy (ADR 0020).** Nazwa pliku nic nie znaczy. Zwykle to jeden plik na misję (np. `LC_3_5.txt`), w którym po fabule następują bloki rodzajów 5–11 i inne. Granicą bloku jest nagłówek `# …`, `## Piosenka: …`, znacznik `--- NAZWA ---` (np. `--- TUTORIAL ---` w LC_1_2 albo `--- ENCYKLOPEDIA ---` w LC_2_5) nagłówek `## Katalog …` (Tożsamości, ADR 0022) albo nagłówek etapu, który w bieżącym bloku już padł (LC_1_3: fabuła, przeciwnicy i wskazówki, każdy pod tym samym `### Etap 1-3 · …`). Blok wskazówek bez nagłówka rozpoznaje się po poleceniach sterowania („dotknij”, „kliknij”, „naciśnij”). Pierwszy krok sesji to `npm run dostawa -- /tmp/lc/<plik>`. Narzędzie wypisuje sekcje, rozpoznany rodzaj, etapy i proponowane nazwy archiwów, a `--zapisz` zapisuje te archiwa. Sekcja `nieznany` nie jest zgadywana: nowy rodzaj materiału wymaga decyzji i nowego ADR, a potem reguły w `src/lcdb/dostawa.js`.

### Żelazna reguła pracy z paczkami na Dysku Google
Paczka na Dysku Google (np. zbiór wszystkich 36 czytanek albo pełny zrzut `LC_DANE_*.zip`) niemal zawsze zawiera pliki wybiegające daleko poza miejsce, do którego właściciel dotarł w grze!
- Pobieraj i rozpakowuj paczki **wyłącznie w `/tmp/...` poza drzewem repozytorium** (a jeśli konektor zapisze plik w `google_drive/`, natychmiast przenieś go do `/tmp/` i usuń `google_drive/`).
- Otwieraj **wyłącznie** pliki odpowiadające rozdziałom i etapom, które właściciel jawnie wskazał jako rozegrane. Nie przeglądaj przyszłych plików „dla kontekstu”.

---

## 2. Pierwsza prawdziwa dostawa — zaślepka usunięta

Startowa zaślepka techniczna (`rozgrywka/zapisy/zaslepka-001.md` i 11 kart z tagiem `zaslepka`) została usunięta przy pierwszej prawdziwej dostawie (LC_0_1 — Prolog *Selva Oscura*, Etap 0-1, 2026-11-27). Kontrola `grep -rl zaslepka content/ rozgrywka/` ma zwracać pustą listę; testy zależne od treści wskazują teraz na prawdziwe karty (`kontrakt-w-ciemnym-lesie`, `dante`).

---

## 3. Siedem kroków obróbki każdej porcji scen

### Krok 1 — Zarchiwizuj surowy zapis w `rozgrywka/zapisy/`
- Zapisany plik archiwum jest od tej chwili nietykalny. Jedyny wyjątek: na polecenie właściciela pełne zestawienie przeciwników etapu zastępuje wcześniejsze cząstkowe (ADR 0025).
- Zapisz rozegrany tekst w `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<slug>.md` dokładnie w brzmieniu źródłowym (nie poprawiaj literówek oryginału, nie usuwaj `<!-- S001B -->` ani `\<…>`).
- Wskazówki towarzyszące walce zapisz dosłownie w osobnym pliku `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<slug>-wskazowki.md`. Żadna scena nie wskazuje go w `zapis:` (build to zatrzyma), a `npm run zapis` nie wymaga jego pokrycia. Nazwy i obrazy świata, które z nich wynikają, wpisz do kart jako `{{opracowanie}}` z jawnym źródłem („w objaśnieniach towarzyszących pierwszemu starciu…”), a zbieżności obrazów jako `{{model pewnosc=…}}` (ADR 0016).
- Akta Grzeszników zapisz dosłownie w osobnym pliku `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<slug>-akta.md`. Żadna scena nie wskazuje go w `zapis:`. Każdy wiersz akt (poza nagłówkami) zacytuj dosłownie w `:::zapis` na karcie encji — zwykle w sekcji `## Akta Grzesznika` danej postaci, z `{{opracowanie}}` streszczającym akta jako zdanie firmy. `npm run zapis` wypisze każdy niezacytowany wiersz, a build zatrzyma każdy cytat na karcie, który nie jest dosłownym fragmentem archiwum (ADR 0017).
- Tekst piosenki zapisz dosłownie (z nagłówkiem i wierszem metadanych) w osobnym pliku `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<slug>-piosenka.md`. Żadna scena nie wskazuje go w `zapis:`. Każdy wers zacytuj w jednym bloku `:::zapis` na karcie epizodu (`## Pieśń …`), a pod nim w `{{opracowanie}}` zestaw obrazy piosenki wyłącznie z tym, co już się wydarzyło; domysły tylko w `{{model pewnosc=…}}` (ADR 0018).
- Zestawienie przeciwników zapisz dosłownie w osobnym pliku `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<slug>-przeciwnicy.md` (np. `…-etap-0-5-przeciwnicy.md`). Żadna scena go nie wskazuje. Każdy byt wymieniony w zestawieniu ma własną stronę (ADR 0026): nowy dostaje kartę `content/przeciwnicy/<slug>.md` (`typ: przeciwnik`) albo `content/anomalie/<slug>.md` (`typ: anomalia`) z `tytul` równym nazwie z zestawienia, w mianowniku. Drugi katalog obejmuje także nazwane formy Zniekształceń, lecz karta nadal zachowuje terminologię źródła. Szkielet: `Opis` → `Ciosy` → `Starcia` (`### Prolog`, `### Canto I`…) → `Nazwa`. W `Ciosy` zdolność opisujemy w mianowniku: typ obrażeń i liczbę ciosów w ataku (monety), ewentualnie nakładany efekt oraz rezonans nazwy z opisem lub fabułą przeciwnika — bez kolorów grzechów i bez parametrów walki (ADR 0019 p. 7). Znany przeciwnik dostaje akapit w podsekcji rozdziału w `Starciach`. Listę etapów i ciosów dokłada silnik. Nazwy przeciwników i umiejętności piszemy wielką literą, bez cudzysłowu. Na karcie grupy (np. `content/frakcje/szczury.md`) wystarczy odsyłacz do nowego członka. Na karcie epizodu dopisz sekcję `## Przeciwnicy`: kto i ilu stanęło przeciw Grzesznikom, w powiązaniu z tym, co mówią sceny przed walką i po niej. Przynależność do grupy, której zestawienie nie nazywa, zapisz w `{{model}}`. `npm run zapis` wypisze każdą nazwę bez wzmianki, a `npm run build` zatrzyma zestawienie z etapem bez rozegranej sceny (ADR 0019) i przeciwnika bez karty albo bez podsekcji rozdziału w `Starciach` (ADR 0026). Gdy dostawa przynosi deployment etapu bez towarzyszącej fabuły, ten etap **nie ma fabuły** — dopisz go do `etapy_bez_fabuly` epizodu i korzystaj z całej treści zestawienia (karty przeciwników, `## Przeciwnicy` epizodu, wzmianki na kartach frakcji). Nie odkładaj go do archiwum przyszłości i nie czekaj na scenę (ADR 0037). `npm run dostawa` wypisuje takie etapy po rozpakowaniu (`✓ etapy 3-12 → dopisz do etapy_bez_fabuly epizodu „…”) — to lista deklaracji do wpisania, nie ostrzeżenie.
- Notatki Dantego zapisz dosłownie w osobnym pliku `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<slug>-notatki.md`. Żadna scena go nie wskazuje (build to zatrzyma). **Wpis, który wyprzedza opowieść** (data albo treść mówi o miejscach i sprawach, do których fabuła jeszcze nie doszła), wycinasz z archiwum notatek w całości i przenosisz do `rozgrywka/przyszlosc/` jako osobny wpis `NNN-<slug>.md` z polem `warunek` (ADR 0034) — nie cytujesz go w bazie i nie zostawiasz w archiwum, bo `npm run zapis` żądałby pokrycia. Każde hasło zacytuj razem z nagłówkami `### Zapiski #N - data` w `:::zapis` na karcie encji, której dotyczy, w sekcji `## W notatkach Dantego`. **Wpis może pęknąć na wierszu:** część widoczna w rozegranej opowieści zostaje w archiwum i na karcie, reszta idzie do `rozgrywka/przyszlosc/` (ADR 0034, uzupełnienie 2026-12-09); kryterium jest wiedza bohaterów, nie data (LESSONS 2.32). Brakującą kartę (np. `pojecia/miasto`) utwórz. W `{{opracowanie}}` pisz „Dante zapisuje, że…” i zachowuj jego niepewność („chyba”). Rozbieżności z fabułą idą do `{{model}}`, a fabuła ma pierwszeństwo (ADR 0007). Powtórzone w kolejnej dostawie notatki archiwizuj w całości, ale cytuj tylko nowe wpisy. `npm run zapis` wypisze każdy niezacytowany wiersz (ADR 0021).
- Katalog Tożsamości zapisz dosłownie w osobnym pliku `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<tożsamość>-tozsamosc.md`. Żadna scena go nie wskazuje. Utwórz stronę `content/tozsamosci/<imię>-<grzesznik>.md` (`typ: tozsamosc`, `grzesznik`, `kolejnosc`, `zapis`, `streszczenie`; ADR 0023). Podaj też `przypisanie` — moment wejścia Tożsamości do gry, dosłownie z katalogu (`Standard` albo `Season N: Nazwa`; ADR 0039), bo bez niego build staje. W `## Opis` zacytuj w `:::zapis` opis `> …`, a w `## Słowa` — słowa każdej kwestii bez etykiety sytuacji, pogrupowane według sytuacji nazwanych językiem świata („na powitanie”, „w boju”, „po zwycięstwie”). Imię Tożsamości i nazwy ciosów, obrony i zdolności wymień jak nazwy własne, bez cudzysłowu i w odmianie (LESSONS 2.12), i opisz słowami. Odczytania kwestii zapisz w `{{model pewnosc=…}}`, bez wybiegania poza fabułę. `npm run zapis` wypisze każdy niezacytowany wiersz i każdą nazwę bez wzmianki (ADR 0022). **Fabuła Tożsamości** (fragment z życia tej wersji postaci, nagłówek `## <Tożsamość>: historia <postać>`) idzie do sekcji `## Historia` karty Tożsamości — **nie jest sceną**: bez numeru etapu, bez wpisu w `sceny:` epizodu i w `postep.json`. Najpierw sprawdź, czy blok zmienia bieg wyprawy; jeśli nie zmienia, to materiał Tożsamości (ADR 0038, LESSONS 2.36).
- Encyklopedię świata zapisz dosłownie w osobnym pliku `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<slug>-encyklopedia.md`. Żadna scena go nie wskazuje. Każdy wiersz (poza znacznikiem `--- ENCYKLOPEDIA ---` i nagłówkami) zacytuj w `:::zapis` na karcie encji będącej właścicielem tematu (pojęcia lub frakcji), a pod nim dodaj `{{opracowanie}}` w języku świata przedstawionego (bez wyrażeń „encyklopedia gry” czy „na karcie”). `npm run zapis` wypisze każdy niezacytowany wiersz (ADR 0032).
- Jeżeli dostawa jest po angielsku lub koreańsku, w `rozgrywka/zapisy/` i w blokach `:::zapis` trzymaj **dosłowny oryginał dostawy**, natomiast tytuł karty, `streszczenie`, podsekcje `###`, `## Analiza` i karty encji pisz po polsku (cytując kluczowe zwroty i podając `tytul_en` / `tytul_kr`). Jeżeli właściciel dostarczył polską czytankę — cały `:::zapis` jest w tym przekładzie.

### Krok 2 — Wyznacz granice scen (wydarzenie, nie węzeł techniczny)
- Przeczytaj zarchiwizowany fragment i podziel go na **wydarzenia fabularne** (wspólne miejsce, ciągły czas, jedna rozmowa lub konfrontacja — ADR 0009).
- Drobne węzły przed walką i po walce rozgrywające się w tym samym miejscu łącz w jedną kartę `scena`, rozdzielając jej etapy czytelnymi podsekcjami `###` wewnątrz `## Treść sceny`.
- Gdy część „po walce” jest pełnym, osobnym wydarzeniem (nowa konfrontacja, nowa postać, inny rozstrzygający moment), dziel etap na dwie sceny o numerach z literą (`0-1a`, `0-1b`) — tak jak Etap 0-1: kontrakt i pierwszy rozkaz, potem klęska i interwencja nieznajomego.
- Nadaj każdej nowej scenie kolejny, ciągły `kolejnosc` (`N + 1`, `N + 2`, …).

### Krok 3 — Utwórz karty scen, epizodu i rozdziału
- W `content/rozdzialy/` utwórz lub uzupełnij rozdział (`numer`, `oznaczenie`, `rodzaj_rozdzialu`, `czas_akcji`).
- W `content/epizody/` utwórz lub uzupełnij epizod (`rozdzial`, `kolejnosc`, `rodzaj`).
- W `content/sceny/<slug>.md`:
  - w `## Treść sceny` wstaw warstwę `{{dostawa` z podsekcjami `###` i dosłownymi blokami `:::zapis`,
  - w `## Analiza` opisz przebieg, stawki, relacje i nowe poszlaki w `{{opracowanie` (z parami `sekcje_analizy: ["Podsekcja analizy → Podsekcja treści"]`), a otwarte pytania wyodrębnij w osobnej warstwie `{{model pewnosc=NN pytanie="…"}}`,
  - jeśli w scenie pobrzmiewa wyraźne echo literackie lub kulturowe, dodaj sekcję `## Nawiązania literackie i kulturowe` (`{{kwerenda` ze `{{zrodlo …}}` lub `{{model`).

### Krok 4 — Zaktualizuj graf encji świata i wątków
Przejrzyj każdą postać, frakcję, dzielnicę, miejsce, pojęcie i wątek występujące w nowych scenach:
- Dla nowych bytów załóż karty we właściwych katalogach (`postacie/`, `frakcje/`, `dzielnice/`, `miejsca/`, `pojecia/`, `watki/`, `konteksty/`).
- Nazwaną organizację (stowarzyszenie, biuro, syndykat, Skrzydło, oddział) zakładasz jako kartę `frakcje/`, gdy ma własne fakty w dwóch niezależnych źródłach albo występuje w polu relacji innej karty; jedna wzmianka w cudzej prozie zostaje sekcją `##` na karcie nadrzędnej (ADR 0035). Karta bez sceny musi powiedzieć, skąd wie (`## W Światach Lustrzanych`, `## W notatkach Dantego`) i czego nie wiadomo.
- Dla istniejących kart dopisz nowe fakty potwierdzone w scenie (w `{{dostawa` lub `{{opracowanie`), nie kasując wiedzy o tym, jak postać lub zjawisko wyglądało wcześniej.
- Postać ma stały szkielet: Grzesznik `Portret` → `Akta Grzesznika` → `Podróż` → `Relacje` → `Pierwowzór` (ADR 0023), każda inna postać `Portret` → `Podróż` → `Relacje` → `W notatkach Dantego` → `Imię` (ADR 0024). Nowa scena dopisuje akapit do podsekcji `### <oznaczenie rozdziału>` w `Podróży`, a nie nowy boks. Pierwszy akapit podsekcji jest zajawką na karcie (ADR 0028). Dosłowne `{{dostawa}}` wolno postawić tylko w aktach albo w notatkach Dantego. Pilnują tego bramy `sprawdzSzkieletGrzesznika` i `sprawdzSzkieletPostaci`.
- Przy materiałach pozadialogowych (*Notatki Dantego*, *Logi obserwacyjne Anomalii*, *Akta Grzeszników*, *Opowieści Tożsamości ze Światów Lustrzanych*, *E.G.O*) wydobądź biografię, prawa świata i symbolikę, **odrzucając wszelką mechanikę liczbową** (ADR 0013).

### Krok 5 — Kwerenda powiązań i rewizja hipotez (`interpretacje:`)
Zbudowane karty zmieniają wiedzę o tematach, o których mówią inne karty. Od każdej zmiany biegnie kwerenda powiązań (ADR 0033):
```bash
npm run kwerenda -- --od <commit-przed-dostawą> --zapisz docs/audits/RRRR-MM-DD-kwerenda-<temat>.md
```
- Lista obejmuje (domyślnie jeden krok od każdej zmiany) karty osiągalne po powiązaniach deklaratywnych: pola-relacji i wikilinki z hipotez. Węzły strukturalne (rozdział, epizod, wątek) wymagają sprawdzenia same, ale nie rozszerzają zasięgu.
- **Członkostwo biegnie w obie strony** (ADR 0036): nowa Tożsamość, Przeciwnik albo Anomalia z polem `frakcje:` wciąga na listę swoją organizację, a zmiana karty frakcji — wszystkich swoich członków. Karta organizacji ma mówić o ludziach i istotach, które opowieść już pokazała, nie tylko o instytucji.
- **Węzeł z dopiskiem „brak wzmianki o członkach frakcji” albo „brak wzmianki o powiązaniach z pól” nie może dostać werdyktu „bez zmian”** — trzeba dopisać akapit albo uzasadnić w audycie, dlaczego karta świadomie milczy.
- **Na każdym węźle** zapisz werdykt w pliku audytu (zamknij pole `- [ ]`). Węzły z hipotezami albo `interpretacje:` wymagają werdyktu jawnego: aktualizacji albo „bez zmian — dostawa nic nie zmienia w tym temacie". Pozostałe mogą mieć werdykt grupowy z uzasadnieniem wspólnym.
- Jeśli nowa scena rozstrzygnęła, zawęziła lub obaliła wcześniejszy blok `{{model pewnosc=…}}`, najpierw przekopiuj jego **dosłowne dotychczasowe brzmienie** do listy `interpretacje:` we frontmatterze (`data: "RRRR-MM-DD GG:MM"`, `fragment: "<Tytuł sekcji ##>"`, `zmiana: "…"`, `pewnosc_poprzedniego: …`, `poprzednio: |`), a dopiero potem zaktualizuj treść sekcji (ADR 0007).
- Hipotezy nie są obowiązkowe: scena bez otwartej kwestii do przewidzenia nie dostaje hipotezy „na ilość". Nowa hipoteza obok starej, która pyta o to samo — zamiast rewidować starą — to błąd (LESSONS 1.6b).
- Gdy przegląd stwierdzi, że dostawa zmienia kolejny węzeł, edytuj go i **ponów kwerendę** od nowego commitu — sieć pogłębia się tylko tam, gdzie zmiana faktycznie zaszła.
- Znamiona DONE wypełnia dopiero `npm run kwerenda -- --sprawdz docs/audits/<plik>.md` z kodem 0: żaden węzeł nie zostaje bez werdyktu, a domknięcie sieci od zapisanego zakresu zmian jest pokryte w całości (punkt stały). Ponowne `--zapisz` na tym samym pliku dopisuje tylko nowe węzły i zachowuje nadane werdykty.

### Krok 5a — Przegląd archiwum przyszłości
Po kwerendzie, a przed przesunięciem granicy, przejrzyj spis wpisów czekających (`npm run przyszlosc`). Dla każdego pytaj, czy opowieść dowiodła już jego `warunek`: scena mówi o tym miejscu, wyprawa tam dotarła, decyzja zapadła. Wypuszczony wpis wchodzi dosłownie na właściwą kartę w `## W notatkach Dantego` (ADR 0021), a plik dostaje `stan: wypuszczone`, `karta:` i `wypuszczono:` — zostaje w archiwum jako ślad. Wpis, którego warunek nie zaszedł, czeka dalej: nie wolno go cytować „na próbę” (ADR 0034 p. 5).

### Krok 6 — Przesuń granicę fabuły i dopisz dziennik
- Ustaw `ostatnia_scena` w `rozgrywka/postep.json` na slug ostatniej opracowanej sceny.
- Dopisz na samej górze `content/co-nowego.md` nową sekcję `## RRRR-MM-DD — <Tytuł odsłony>` z wikilinkami do nowych scen, postaci i wątków (czystym językiem opowieści: piszemy o tym, co wydarzyło się w świecie, a nie o tym, co dopisano do kroniki). Starsze wpisy build sam przenosi do archiwum (ADR 0028); nie przenosimy ich ręcznie.

### Krok 7 — Przepuść wszystkie bramy i wypchnij commit
```bash
npm test
npm run zapis
npm run przyszlosc -- --sprawdz
npm run build
```
Sprawdź w oknie `npm run zapis`, czy w opracowanym pliku z `rozgrywka/zapisy/` nie zostały przypadkiem pominięte wiersze dialogu lub narracji (pokrycie liczone jest **wierszami**, bo czytanki zapisują całe ciągi kwestii bez pustych linii — `niepokryteWierszeZapisu`). Po pełnym opracowaniu archiwum narzędzie wypisuje `✓ … każdy wiersz archiwum należy do którejś sceny`. Sprawdź też uwagi długości (`⚠` w buildzie, pełny raport `npm run dlugosc`, ADR 0027). Każdą wymień w raporcie z propozycją podziału. Po przekroczeniu limitu nie dopisuj dalej, a treści nigdy nie skracaj pod próg. Gdy komplet bram świeci na zielono — zrób commit i natychmiast `git push`.
