# Schemat danych kroniki (`docs/guides/SCHEMAT_DANYCH.md`)

Autorytatywny opis struktury plików w `content/`, dozwolonych pól frontmattera, słowników zamkniętych, warstw pochodzenia i historii interpretacji egzekwowanych przez `src/lcdb/registry.js`, `src/lcdb/markdown.js` oraz `tools/content-loader.mjs`.

Każda niezgodność z tym schematem przerywa `npm run build` i `npm test`.

---

## 1. Zasady ogólne plików kart

1. **Jeden typ na katalog (ADR 0003):**
   - `content/rozdzialy/<slug>.md` → `typ: rozdzial`
   - `content/epizody/<slug>.md` → `typ: epizod`
   - `content/sceny/<slug>.md` → `typ: scena`
   - `content/watki/<slug>.md` → `typ: watek`
   - `content/postacie/<slug>.md` → `typ: postac`
   - `content/frakcje/<slug>.md` → `typ: frakcja`
   - `content/dzielnice/<slug>.md` → `typ: dzielnica`
   - `content/miejsca/<slug>.md` → `typ: miejsce`
   - `content/konteksty/<slug>.md` → `typ: kontekst`
   - `content/pojecia/<slug>.md` → `typ: pojecie`
   - `content/tozsamosci/<slug>.md` → `typ: tozsamosc`
   - `content/ego/<slug>.md` → `typ: ego`
   - `content/przeciwnicy/<slug>.md` → `typ: przeciwnik`
   - `content/anomalie/<slug>.md` → `typ: anomalia`
2. **Jedna przestrzeń nazw `slug`:** każdy `slug` jest unikalny w całej kronice, pasuje do wzorca `^[a-z0-9]+(?:-[a-z0-9]+)*$` (małe litery ASCII, cyfry, myślniki) i zgadza się z nazwą pliku `<slug>.md`.
3. **Ścisły podzbiór YAML we frontmatterze (ADR 0002):** wartości zawierające `:` lub `#` (poza pełnymi adresami `http(s)://…` i skalarami blokowymi `|`) muszą być ujęte w cudzysłów `"…"`. Nieznane pole frontmattera jest błędem buildu.

---

## 2. Pola wspólne wszystkich trzynastu typów

| Pole | Wymagane | Kształt | Znaczenie |
|---|---|---|---|
| `typ` | tak | słownik `TYPY_STRON` | Tożsamość karty zgodna z katalogiem |
| `slug` | tak | `SLUG_RE` | Unikalny identyfikator zgodny z nazwą pliku |
| `tytul` | tak | tekst | Polski tytuł czytelniczy karty |
| `tytul_kr` | nie | tekst | Oryginalny zapis koreański / hanja (np. `수감자`, `황금가지`) |
| `tytul_en` | nie | tekst | Oficjalny zapis angielski z lokalizacji gry (np. `Selva Oscura`, `Golden Bough`) |
| `tagi` | nie | tablica slugów ASCII | Motywy przewodnie łączące karty w widoku `#/tagi` |
| `zrodla` | nie | tablica URL `http(s)` | Dodatkowe odsyłacze źródłowe strony |
| `utworzono` | nie | `RRRR-MM-DD` | Kalendarzowa data założenia karty |
| `interpretacje` | nie | lista obiektów | Historia zrewidowanych interpretacji (zob. p. 6) |

---

## 3. Pola szczegółowe i słowniki zamknięte według typu

### 3.1. `rozdzial` (`content/rozdzialy/`)
- **Obowiązkowe sekcje `##`:** `Streszczenie`.
- **Pola własne:**
  - `numer` *(wymagane, liczba całkowita ≥ 1, ciągła od 1)* — kolejność rozdziału w kronice.
  - `oznaczenie` *(opcjonalne, tekst)* — np. `"Prolog"`, `"Pieśń I"`, `"Interludium I"`.
  - `rodzaj_rozdzialu` *(opcjonalne)* — słownik `RODZAJE_ROZDZIALU`: `prolog`, `canto`, `intervallo`, `opowiadanie`, `inne`.
  - `tytul_oboczny` *(opcjonalne, tekst)* — podtytuł lub dewiza rozdziału.
  - `czas_akcji` *(opcjonalne, tekst)* — czas w kalendarzu Miasta, np. `"984-01"`.
  - `status` *(opcjonalne)* — słownik `STATUSY`: `rozegrane`, `w-toku`, `nierozpoczete`.
  - Relacje: `epizody` (`epizod[]`), `watki` (`watek[]`), `dzielnice` (`dzielnica[]`), `frakcje` (`frakcja[]`), `postacie` (`postac[]`), `nastepny` (`rozdzial`).

### 3.2. `epizod` (`content/epizody/`)
- **Obowiązkowe sekcje `##`:** `Streszczenie`.
- **Pola własne:**
  - `rozdzial` *(wymagane, slug `rozdzial`)* — nadrzędny rozdział.
  - `kolejnosc` *(wymagane, liczba całkowita ≥ 1, ciągła wewnątrz rozdziału)*.
  - `rodzaj` *(opcjonalne)* — słownik `RODZAJE_EPIZODU`: `glowny`, `poboczny`, `wspomnienie`, `lustro`, `obserwacja`, `spotkanie`.
  - `status` *(opcjonalne)* — `rozegrane`, `w-toku`, `nierozpoczete`.
  - `etapy_bez_fabuly` *(opcjonalne, lista numerów etapów, np. `["2-11"]`)* — etapy, których gra nie wyposażyła w żadną fabułę; walkę dokumentuje wtedy sekcja `## Przeciwnicy` epizodu, a bramka granicy (ADR 0008, 0019) zwalnia taki etap z wymogu rozegranej sceny. Deklaracja działa tylko, gdy epizod ma `status: rozegrane` i jego `rozdzial` zgadza się z rozdziałem zestawienia (uzupełnienie ADR 0019, LC_2_10-11).
  - Relacje: `sceny` (`scena[]`), `postacie` (`postac[]`), `dzielnice` (`dzielnica[]`), `frakcje` (`frakcja[]`), `miejsca` (`miejsce[]`), `watki` (`watek[]`), `konteksty` (`kontekst[]`), `pojecia` (`pojecie[]`).

### 3.3. `scena` (`content/sceny/`)
- **Obowiązkowe sekcje `##`:** `Treść sceny`, `Analiza` (oraz dowolne dodatkowe sekcje `##`, np. `Nawiązania literackie i kulturowe`).
- **Pola własne:**
  - `epizod` *(wymagane, slug `epizod`)*.
  - `numer_sceny` *(wymagane, niepusty tekst, np. `"0-1"`, `"1-3"`)*.
  - `kolejnosc` *(wymagane, liczba całkowita ≥ 1, ciągła globalnie od 1 do `ostatnia_scena` w `rozgrywka/postep.json` — ADR 0008)*.
  - `streszczenie` *(wymagane, jedno–dwa zdania opisu wydarzenia)*.
  - `zapis` *(wymagane, ścieżka do pliku w `rozgrywka/zapisy/*.md` — ADR 0009)*.
  - `sekcje_analizy` *(opcjonalne, wymagane gdy `## Analiza` ma podsekcje `###`)* — tablica par `"Podsekcja analizy → Podsekcja treści"` budująca skoki `↦`.
  - Relacje: `postacie`, `dzielnice`, `miejsca`, `frakcje`, `watki`, `konteksty`, `pojecia`.
- **Rozmiar minimalny:** bloki `:::zapis` sceny muszą liczyć łącznie co najmniej `4` elementy dialogu/narracji (`MIN_ELEMENTOW_SCENY`).

### 3.4. `watek` (`content/watki/`)
- **Obowiązkowe sekcje `##`:** `Opis`.
- **Pola własne:**
  - `rodzaj_watku` *(opcjonalne)* — słownik `RODZAJE_WATKU`: `glowny`, `poboczny`, `osobisty`, `motyw`, `tajemnica`, `polityczny`, `egzystencjalny`, `inne`.
  - `stan` *(opcjonalne)* — słownik `STANY_WATKU`: `otwarty`, `w-toku`, `zawieszony`, `zamkniety`.
  - Relacje: `postacie`, `sceny`, `rozdzialy`, `epizody`, `frakcje`, `konteksty`, `pojecia`.

### 3.5. `postac` (`content/postacie/`)
- **Obowiązkowe sekcje `##`:** `Portret` i `Podróż`. Każda postać ma stały szkielet: Grzesznik (`rola: grzesznik`) według ADR 0023, pozostałe według ADR 0024 (niżej).
- **Pola własne:**
  - `rola` *(opcjonalne)* — słownik `ROLE_POSTACI`: `grzesznik`, `protagonista`, `przewodnik`, `sojusznik`, `antagonista`, `drugoplanowa`, `narrator`, `istota`, `inne`.
  - `numer_grzesznika` *(opcjonalne, liczba całkowita `1`–`13`)* — numer więźnia/Grzesznika LCB — zgodnie z aktami Grzeszników (np. Yi Sang = `1`, Faust = `2`, Gregor = `12`; ADR 0017).
  - `przydzial` *(opcjonalne, tekst)* — funkcja lub stanowisko w świecie opowieści.
  - `pseudonim` *(opcjonalne, tekst lub tablica tekstów)* — przydomki, tytuły, wcześniejsze miana.
  - `pierwowzor` *(opcjonalne, tekst bez dwukropka)* — jednowierszowy literacki pierwowzór pokazywany w galerii Grzeszników i w aktach (np. `Gregor Samsa — bohater „Przemiany” Kafki`; ADR 0023).
  - Relacje pojedyncze: `pierwsze_wystapienie` (`scena`), `frakcja` (`frakcja`), `dzielnica` (`dzielnica`).
  - Relacje mnogie: `frakcje`, `dzielnice`, `miejsca`, `watki`, `konteksty`, `pojecia`.
- **Szkielet strony Grzesznika (ADR 0023, brama `sprawdzSzkieletGrzesznika`).** Karta z `rola: grzesznik` ma **tylko** te sekcje `##`, **tylko** w tej kolejności (`SEKCJE_GRZESZNIKA`):
  1. `Portret` *(obowiązkowa)* — jedna synteza: kim jest i jak mówi. Przepisywana (z wpisem `interpretacje:`), gdy opowieść dokłada fakty — nie dopisujemy nowych boksów.
  2. `Akta Grzesznika` — dosłowny cytat akt (`{{dostawa}}` z `:::zapis`) i krótkie opracowanie. Silnik pokazuje ją jako boks „Akta” razem z metryką. **Tylko tu** wolno postawić blok `{{dostawa}}`; słowa ze scen cytujemy w tekście cudzysłowem i linkiem do sceny.
  3. *(silnik)* „Tożsamości” — galeria stron `tozsamosc` z `grzesznik:` wskazującym tę kartę, w kolejności `kolejnosc`.
  4. `Podróż` *(obowiązkowa)* — podsekcje `### <oznaczenie rozdziału>` (`### Prolog`, `### Canto I`…; dokładnie pole `oznaczenie` rozdziału, w kolejności rozdziałów). Każda to krótka opowieść o roli postaci w tym rozdziale, z linkami do scen i kluczowymi słowami w tekście. Na karcie silnik pokazuje przy każdej podsekcji zajawkę (pierwszy akapit, przycięty), odsyłacz do podstrony `#/postac/<slug>/<slug-rozdziału>` z całą treścią i zwiniętą listę scen z udziałem postaci w tym rozdziale (ADR 0028). Pierwszy akapit podsekcji ma więc wprowadzać w rolę postaci w rozdziale.
  5. `Relacje` — akapity `**[[slug|Imię]].** …` o tym, jak postać odnosi się do innych.
  6. `Pierwowzór` — literackie źródło imienia (`{{model}}` / `{{kwerenda}}`).
- **Szkielet strony pozostałych postaci (ADR 0024, brama `sprawdzSzkieletPostaci`).** Karta `postac` bez `rola: grzesznik` ma **tylko** te sekcje `##`, **tylko** w tej kolejności (`SEKCJE_POSTACI`):
  1. `Portret` *(obowiązkowa)* — synteza: kim jest, jak mówi, jaką ma rolę. Przepisywana (z wpisem `interpretacje:`), a nie uzupełniana nowymi boksami.
  2. *(silnik)* „W skrócie” — metryka karty.
  3. `Podróż` *(obowiązkowa)* — podsekcje `### <oznaczenie rozdziału>` jak u Grzesznika: na karcie zajawka, odsyłacz do podstrony rozdziału i zwinięta lista scen (ADR 0028).
  4. `Relacje` — akapity `**[[slug|Imię]].** …`.
  5. `W notatkach Dantego` — dosłowne wpisy notatek (ADR 0021). **Tylko tu** wolno postawić blok `{{dostawa}}`; słowa ze scen cytujemy w tekście.
  6. `Imię` — źródło imienia (`{{model}}` / `{{kwerenda}}`).

### 3.11. `tozsamosc` (`content/tozsamosci/`)
Osobna strona jednej Tożsamości Grzesznika (ADR 0022, 0023). Na stronie Grzesznika jest tylko kafelek w galerii „Tożsamości”; opis, nazwy i słowa stoją tutaj. Strona pokazuje pasek jej Grzesznika (skróty, wszystkie jego Tożsamości, poprzedni i następny Grzesznik).
- **Obowiązkowe sekcje `##`:** `Opis` (dosłowny opis z archiwum, nazwy ciosów, zasłony i zdolności stałych w tekście), `Słowa` (kwestie w blokach `:::zapis`, pogrupowane w podsekcje `###`).
- **Pola własne:**
  - `grzesznik` *(wymagane)* — relacja pojedyncza do `postac` z `rola: grzesznik`.
  - `kolejnosc` *(wymagane, liczba całkowita ≥ 1)* — porządek Tożsamości tego Grzesznika na liście (1 = pierwsza w kolejności przybierania); **nigdzie nie jest wypisywany jako liczebnik** — liczebnik z katalogu gier jest daną meta (LESSONS 2.14, właściciel 2026-12-07), a karta i strona Tożsamości mówią po prostu „Tożsamość”.
  - `zapis` *(wymagane)* — ścieżka archiwum `rozgrywka/zapisy/…-tozsamosc.md`.
  - `przypisanie` *(wymagane)* — moment wejścia Tożsamości do gry, według katalogu z dwoma spolszczeniami z ADR 0039: `Standard` (podstawa, dostępna od początku) albo nazwa sezonu z numerem, np. `Season 1: Orientation`, `Season 2: Reminiscence [Specjalne Wydarzenie Listy Obecności]`, `Season 2: Reminiscence [M.O.R.Z.E.]`, `Season 3: Bon Voyage`. Napędza filtr „Przypisanie" listy Tożsamości i wiersz metryki na stronie Tożsamości (ADR 0039).
  - `streszczenie` *(opcjonalne, tekst)* — jedno zdanie do kafelka w galerii.
  - Relacje mnogie: `frakcje` (organizacja, z której pochodzi Tożsamość lustrzanego świata — LCB, biuro Fikserów, korporacja albo stowarzyszenie; napędza filtr „Organizacja" listy Tożsamości), `watki`, `konteksty`, `pojecia`.

### 3.12. `ego` (`content/ego/`)
- `typ_ego` (wymagane): `ZAYIN`, `TETH`, `HE`, `WAW`, `ALEPH` (wielkie litery, jak w nagłówkach katalogu). Służy do filtrowania; pole `typ` pozostaje równe `ego`.
Osobna strona jednego podstawowego E.G.O Grzesznika (ADR 0041). Na stronie Grzesznika jest kafelek w galerii „E.G.O"; opis, kwestie i szkielet Przebudzenia stoją tutaj. Strona pokazuje pasek jej Grzesznika (skróty, Tożsamości, E.G.O, poprzedni i następny Grzesznik).

`npm run zapis` i build porównują osobno każdą kartę z wpisem o tym samym tytule we wskazanym archiwum. W `## Kwestie` cytujemy w `{{dostawa` i `:::zapis` wszystkie wiersze Aktywacji, Wyzwolenia i E.G.O w szale, z etykietami w kolejności katalogu.
- **Obowiązkowe sekcje `##`:** `Opis` (czym jest Przebudzenie, co mówi o Grzeszniku, nazwy Przebudzenia i Pasywki w tekście), `Kwestie` (słowa Aktywacji i Wyzwolenia w bloku `:::zapis`).
- **Pola własne:**
  - `grzesznik` *(wymagane)* — relacja pojedyncza do `postac` z `rola: grzesznik`;
  - `kolejnosc` *(wymagane, liczba całkowita ≥ 1)* — porządek E.G.O tego Grzesznika; nigdzie nie wypisywany jako liczebnik;
  - `zapis` *(wymagane)* — ścieżka archiwum `rozgrywka/zapisy/…-ego.md`;
  - `przypisanie` *(wymagane)* — moment wejścia do gry, dosłownie jak podaje katalog (`Standard` i nazwy wydarzeń, ADR 0039);
  - `streszczenie` *(opcjonalne, tekst)* — jedno zdanie do kafelka;
  - Relacje mnogie: `frakcje`, `watki`, `konteksty`, `pojecia`.

### 3.13. `przeciwnik` (`content/przeciwnicy/`) i 3.14. `anomalia` (`content/anomalie/`)
Każdy byt z zestawień ma jedną kartę. Istniejąca karta `przeciwnik` lub `anomalia` o tej nazwie jest przypisana do zestawienia; sama zbieżność tytułu z kartą `postac` nie dowodzi tożsamości. Jeśli nie ma dedykowanej karty przeciwnika, a nazwa należy do opisanej już postaci, starcia i ich etapy trafiają na jej stronę `postac`, w sekcję `Podróż` (ADR 0026). Pozostali ludzie i istoty z zestawień (chuligani, żołnierze, dyrektor) otrzymują typ `przeciwnik`; `anomalia` obejmuje wspólny katalog Anomalii oraz Zniekształceń (jako podtypu katalogowego), a także istoty, które zestawienie lub opowieść klasyfikuje jako Anomalie. Typ katalogowy nie zastępuje terminologii świata: każda karta zachowuje to, jak źródło nazywa dany byt i co odróżnia go od innych. Pojęcia objaśniają osobno `pojecia/anomalie` i `pojecia/znieksztalcenie`.

Kromer jest jedną postacią przed przemianą i po niej. Jej ciało zmienia się w Canto III, ale opowieść nadal pokazuje tę samą osobę; pozostaje więc na karcie `content/postacie/kromer.md`, a nie dostaje duplikatu typu `anomalia`.

Na karcie przeciwnika można przechowywać `tagi_karty` — listę dosłownych cech/klasyfikacji przekazanych przez właściciela. Są to dane kontekstowe, nie tagi nawigacyjne: nie są renderowane jako etykiety ani używane jako filtry. Służą do uważniejszego opracowania zachowania, przynależności i miejsca przeciwnika w opowieści, wyłącznie w zestawieniu z rozegranymi źródłami (ADR 0042).
- **`tytul`** to nazwa bytu w mianowniku, dokładnie jak w zestawieniu. Brama `sprawdzKartyPrzeciwnikow` wybiera kartę `przeciwnik`/`anomalia`, jeśli istnieje; w przeciwnym razie wykorzystuje istniejącą kartę `postac` o dokładnym tytule. Build zatrzymuje się, gdy nie ma żadnej pasującej karty albo gdy dwa byty przypisane do zestawień mają ten sam tytuł.
- **Szkielet (brama `sprawdzSzkieletPrzeciwnika`).** Tylko te sekcje `##`, tylko w tej kolejności (`SEKCJE_PRZECIWNIKA`):
  1. `Opis` *(obowiązkowa)*: kim albo czym jest i co mówi o nim opowieść;
  2. *(silnik)* „W skrócie”: metryka, pierwsze starcie, liczba etapów i nazwy ciosów z zestawień;
  3. `Ciosy`: nazwy ciosów i zdolności w mianowniku, typ obrażeń, liczba monet w ataku, efekt i ewentualny rezonans nazwy (ADR 0019 p. 7);
  4. `Starcia` *(obowiązkowa poza poniższym wyjątkiem)*: podsekcje `### <oznaczenie rozdziału>` (dokładnie pole `oznaczenie` rozdziału, w kolejności rozdziałów). Każdy rozdział walki musi mieć swoją podsekcję `Starcia`, a jeśli byt jest istniejącą postacią — w jej `Podróży`. Pod każdą silnik dokłada zwiniętą listę etapów z epizodem i ciosami;
  5. `W Światach Lustrzanych` (tylko `anomalia`): opis spotkania z odsyłaczem do Tożsamości. Jeśli to jedyne źródło i nie ma starcia w wyprawie, pomiń `Starcia`.
  6. `Nazwa`: znaczenie imienia (`{{model}}` / `{{kwerenda}}`).
  Bloku `{{dostawa}}` nie stawiamy na tych stronach wcale; słowa ze scen cytujemy w tekście.
- **Pola własne:**
  - `streszczenie` *(opcjonalne, tekst)*: jedno–dwa zdania do kafelka na liście;
  - Relacje pojedyncze: `frakcja` (`frakcja`), tylko gdy przynależność jest pewna;
  - Relacje mnogie: `frakcje`, `postacie`, `dzielnice`, `miejsca`, `watki`, `konteksty`, `pojecia`.
- **Pola wyliczane przez build** (nie wpisujemy ich ręcznie): `starcia` (etapy z zestawień: `etap`, `epizod`, `rozdzial`, `ciosy`) i `epizody` (epizody tych etapów; dzięki nim strona epizodu wskazuje przeciwników, Anomalie i Zniekształcenia, a istniejąca postać zachowuje te dane na swojej karcie).

### 3.6. `frakcja` (`content/frakcje/`)
- **Obowiązkowe sekcje `##`:** `Opis`.
- **Pola własne:**
  - `rodzaj` *(opcjonalne)* — słownik `RODZAJE_FRAKCJI`: `skrzydlo`, `korporacja`, `stowarzyszenie`, `biuro`, `syndykat`, `wydzial`, `warsztat`, `ugrupowanie`, `rodzina`, `inne`.
  - `skrot` *(opcjonalne, tekst)* — np. `"LCB"`, `"LCCA"`, `"D Corp."`, `"Zwei"`.
  - Relacje pojedyncze: `siedziba` (`miejsce`), `dzielnica` (`dzielnica`).
  - Relacje mnogie: `dzielnice`, `postacie`, `watki`, `konteksty`, `epizody`, `pojecia`.

### 3.7. `dzielnica` (`content/dzielnice/`)
- **Obowiązkowe sekcje `##`:** `Opis`.
- **Pola własne:**
  - `rodzaj` *(opcjonalne)* — słownik `RODZAJE_DZIELNICY`: `dzielnica`, `gniazdo`, `zaulki`, `obrzeza`, `ruiny`, `jezioro`, `obszar`, `inne`.
  - `numer_dzielnicy` *(opcjonalne, liczba całkowita `1`–`26`)* — numer Dzielnicy Miasta odpowiadający literom A–Z.
  - `region` *(opcjonalne, tekst)* — położenie w skali Miasta (np. północna / wschodnia część Miasta).
  - Relacje pojedyncze: `frakcja` (`frakcja`, np. zarządzające Skrzydło), `rozdzial` (`rozdzial`).
  - Relacje mnogie: `frakcje`, `postacie`, `miejsca`, `watki`.

### 3.8. `miejsce` (`content/miejsca/`)
- **Obowiązkowe sekcje `##`:** `Opis`.
- **Pola własne:**
  - `rodzaj` *(opcjonalne, niepusty tekst swobodny)* — np. `autobus`, `podziemna filia`, `kasyno`, `stacja kolejowa`.
  - Relacje pojedyncze: `dzielnica` (`dzielnica`), `frakcja` (`frakcja`).
  - Relacje mnogie: `postacie`, `watki`, `konteksty`, `pojecia`.

### 3.9. `kontekst` (`content/konteksty/`)
- **Obowiązkowe sekcje `##`:** `Opis`.
- **Pola własne:**
  - `rodzaj` *(opcjonalne)* — słownik `RODZAJE_KONTEKSTU`: `powiesc`, `opowiadanie`, `poemat`, `dramat`, `ksiega`, `mitologia`, `filozofia`, `religia`, `historia`, `gra`, `termin`, `inne`.
  - `dzielo` *(opcjonalne, tekst)*, `autor` *(opcjonalne, tekst)*, `rok` *(opcjonalne, liczba lub tekst)*.
  - Relacje mnogie: `postacie`, `frakcje`, `miejsca`, `pojecia`, `watki`.

### 3.10. `pojecie` (`content/pojecia/`)
- **Obowiązkowe sekcje `##`:** `Opis`.
- **Pola własne:**
  - `rodzaj` *(opcjonalne)* — słownik `RODZAJE_POJECIA`: `anomalia`, `ego`, `osobliwosc`, `zjawisko`, `lustro`, `przedmiot`, `bron`, `wydarzenie`, `prawo`, `obyczaj`, `inne`.
  - Relacje mnogie: `postacie`, `dzielnice`, `frakcje`, `miejsca`, `watki`, `konteksty`.

---

## 4. Cztery pochodzenia informacji i hipotezy wewnątrz boksów (ADR 0005, 0006)

Każdy boks otwierany jest nagłówkiem `## Tytuł sekcji`, a każdy akapit, lista, tabela lub cytat wewnątrz boksu **musi** leżeć wewnątrz bloku pochodzenia otwieranego osobną linią `{{pochodzenie …` i zamykanego osobną linią `}}`:

1. **`{{dostawa`** — dosłowne słowa z materiału opowieści (w tym bloki `:::zapis … :::`, cytaty z *Notatek Dantego*, akt Grzeszników i logów obserwacyjnych).
2. **`{{opracowanie`** — streszczenie i wnioski wynikające bezpośrednio i jednoznacznie z poznanych scen. Także nazwy i tytuły świata wzięte ze wskazówek towarzyszących walce — zawsze z jawnym wskazaniem tego źródła w zdaniu (ADR 0016). Także streszczenie akt Grzeszników — jako zdanie firmy („według akt…”), pod dosłownym cytatem (ADR 0017). Także zestawienie obrazów piosenki z tym, co już się wydarzyło, pod dosłownym cytatem jej tekstu (ADR 0018). Także imiona przeciwników i ich ciosów z zestawień przeciwników, w mianowniku, bez żadnych liczb (ADR 0019).
3. **`{{kwerenda`** — twierdzenie zewnętrzne (literackie, historyczne, językowe) potwierdzone sprawdzonym źródłem. **Wymaga** co najmniej jednej dyrektywy inline:
   ```markdown
   {{kwerenda
   Treść sprawdzona w źródle. {{zrodlo tytul="Tytuł źródła" adres="https://…" data="2026-11-25"}}
   }}
   ```
4. **`{{model`** *(bez `pewnosc=`)* — niesporne, ogólne tło literackie lub kulturowe z wiedzy modelu niewymagające przypisu ani szacowania prawdopodobieństwa.
5. **`{{model pewnosc=NN pytanie="…"`** *(gdzie `NN` to liczba całkowita `0`–`100`)* — **interpretacja / hipoteza** (kolor fioletowy), automatycznie zbierana w widoku `#/hipotezy`:
   - `80–100` — wysoka pewność (mocne przesłanki w kilku miejscach tekstu),
   - `50–79` — średnia pewność (najspójniejsze odczytanie dotychczasowych poszlak),
   - `1–49` — niska pewność (ostrożne pytanie lub jedna z kilku równoprawnych możliwości),
   - `pytanie=` jest obowiązkowe i staje się nagłówkiem samego boksu — ta sama nazwa, którą pokazują strona główna, `#/hipotezy` i listy boczne (ADR 0030).

Bloków pochodzenia nie wolno zagnieżdżać jeden w drugim; w obrębie jednego boksu `##` układa się je kolejno pod sobą.

---

## 5. Wikilinki

W treści warstw (poza blokiem `:::zapis`, który jest nietykalnym cytatem z archiwum) encje łączymy wikilinkami:

- `[[slug]]` — wstawia link z domyślnym tytułem docelowej karty,
- `[[slug|odmieniona nazwa w zdaniu]]` — wstawia link z podaną etykietą polską.

Martwy wikilink do nieistniejącego sluga zatrzymuje build.

---

## 6. Historia interpretacji (`interpretacje:` — ADR 0007)

Gdy nowa scena zmusza do zmiany wcześniejszego wniosku lub hipotezy, dopisz wpis do pola `interpretacje:` we frontmatterze karty:

```yaml
interpretacje:
  - data: "2026-11-26 18:40"
    fragment: Analiza
    zmiana: Rozmowa w autobusie wykluczyła dobrowolny udział najemników.
    pewnosc_poprzedniego: 55
    pewnosc: 85
    poprzednio: |
      Dosłowne brzmienie zastąpionego akapitu hipotezy przed korektą.
```

- Pole `fragment` musi dokładnie odpowiadać tytułowi istniejącej sekcji `## <fragment>` na tej karcie.
- Silnik automatycznie wyrenderuje pod tą sekcją zwijany blok `<details class="historia-interpretacji">` z nagłówkiem *Poprzednia wersja*.

### Tagi fabularne Tożsamości i E.G.O

`tagi_karty` to lista nazw w pisowni katalogu, niezależna od redakcyjnych slugów `tagi`. Rozdziel pola wiersza pod tytułem po `·`, a nazwy tagów po przecinkach. Dla Tożsamości najpierw jest przypisanie, potem tagi (`Standard · Fikserzy, Stowarzyszenie Liu`). Dla E.G.O najpierw typ, potem opcjonalne tagi, na końcu przypisanie (`TETH · Bazylizupa · Season 1: Orientation [Hell’s Chicken]`). W archiwum zachowaj oryginalną interpunkcję. W filtrze obie pisownie apostrofu w Hell's Chicken wskazują ten sam sezon. Przy starszych zapisach bez tych danych nie zgaduj tagów. Uzupełnienia od gracza (2026-12-16): Spalona Dziewczynka — Płomień Czwartej Zapałki, Obolały Miś — Gwóźdź Klątwy. Tag sam nie potwierdza spotkania w fabule.

Na karcie E.G.O pokaż nazwę fabularną jako śródtytuł w Opisie. Jeśli kwestie dają podstawę do przypuszczeń, rozwiń je w bloku model, oddzielnie od faktów. Na kartach Tożsamości wykorzystuj tagi wyłącznie jako tło. W żadnym z katalogów nie twórz z nich filtrów.
