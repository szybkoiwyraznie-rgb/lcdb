# 0022. Katalog Tożsamości Grzeszników: osobne archiwum, na karcie Grzesznika opis i kwestie dosłownie, a z reszty tylko nazwy

Status: przyjęta (2026-11-28)

## Kontekst

LC_1_5 („Yuri”) przyniosła nową sekcję. Właściciel opisał ją jako „pierwsze ID Grzesznika”. Po fabule i zestawieniu przeciwników idzie blok `## Katalog Identity`:

- tabela z rzadkością, sezonem, grzechem i słowami kluczowymi;
- nagłówek `### 0 LCB Grzesznik — Yi Sang` i jednowierszowy opis `> Pierwsza Tożsamość Yi Sanga`;
- tabela parametrów (punkty zdrowia, szybkość, odporności, progi, data aktualizacji);
- umiejętności `#### Umiejętność N (×k): Nazwa`, obrona `#### Obrona: Nazwa` i dwie zdolności stałe `#### Pasywka …: Nazwa` z tabelami i efektami;
- `#### Kwestie`: 21 wypowiedzi Grzesznika w formie `- **Sytuacja:** słowa`.

Silnik nie znał tej sekcji. Przy podziale (ADR 0020) dokleił ją do zestawienia przeciwników, bo zawiera tabele umiejętności.

Część materiału to świat i postać: imię Tożsamości, opis, nazwy ciosów i przede wszystkim kwestie, czyli głos Yi Sanga („W pewnej chwili po prostu przestałem biec i sam uwięziłem się w tym autobusie.”). Reszta to rachunki walki, które ADR 0013 p. 3 każe pomijać. Etykiety sytuacji („Wybór do składu”, „Wejście na etap”, „Zwycięstwo EX CLEAR”) to język ekranu gry (ADR 0012), a nie świata.

Żaden istniejący rodzaj nie pasuje w całości. Od akt (ADR 0017) bierzemy dosłowne cytaty, a od zestawień przeciwników (ADR 0019) bramę nazw i zakaz liczb.

## Decyzja

1. **Granica sekcji.** Nagłówek `## Katalog …` zaczyna nową sekcję dostawy. `## Katalog Identity` (lub `## Katalog Tożsamości`) to rodzaj `tozsamosc`. Każdy inny katalog, np. E.G.O, to `nieznany`, więc wymaga osobnej decyzji (ADR 0020 p. 4). Samotne separatory `---` na brzegach sekcji nie należą do żadnego archiwum.
2. **Archiwum.** Blok zapisujemy dosłownie jako `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<tożsamość>-tozsamosc.md`, np. `…-024-lcb-grzesznik-yi-sang-tozsamosc.md`. Gdy blok zawiera kilka Tożsamości, nazwa brzmi `…-katalog-tozsamosc.md`. Silnik rozpoznaje rodzaj: `czyArchiwumTozsamosci`, `rodzajArchiwum` → `tozsamosc`.
3. **Nie jest sceną.** Scena wskazująca to archiwum zatrzymuje build (`sprawdzWiernoscSceny`).
4. **Pokrycie dosłowne (`npm run zapis`).** Na karcie encji w `:::zapis` musi się znaleźć:
   - każdy wiersz opisu `> …`;
   - słowa każdej kwestii, ale bez etykiety sytuacji (`wierszeTozsamosciDoKart`).

   Cytat samych słów jest dosłownym fragmentem archiwum, więc przechodzi kontrolę wierności (ADR 0017). Kolejne kwestie mogą stać w jednym bloku, jedna pod drugą, w kolejności archiwum. Kontrola wierności porównuje je też z wierszami do kart bez etykiet (`tekstyCytatow`).
5. **Brama nazw (`npm run zapis`).** Imię Tożsamości i nazwa każdej umiejętności, obrony i zdolności stałej (`rozbierzTozsamosci`) musi paść dosłownie w treści którejś karty (`brakujaceNazwyTozsamosci`). Nazwy piszemy bez cudzysłowu, wielką literą, a poza tym jednym mianownikiem w odmianie wymaganej przez zdanie, jak przy ADR 0019 (LESSONS 2.12).
6. **Gdzie i jak piszemy.** *(Miejsce zmienione przez ADR 0023: każda Tożsamość ma osobną stronę `content/tozsamosci/`, z sekcjami `## Opis` i `## Słowa`. Reszta punktu obowiązuje.)* Na karcie Grzesznika tworzymy sekcję `## Tożsamość „<nazwa>”` z opisem, nazwami ciosów opisanymi słowami i kwestiami pogrupowanymi według sytuacji w języku świata, np. „na powitanie”, „w rozmowie z Dantem”, „w boju”, „po zwycięstwie”, „w porażce”. Odczytania kwestii (co mówią o postaci i jej przeszłości) idą do `{{model pewnosc=…}}` i nie wybiegają poza poznaną fabułę (ADR 0006, 0008). Kwestie i opis to głos postaci, a nie wydarzenie, więc nie zmieniają przebiegu opowieści.
7. **Czego nie bierzemy nigdy.** Pomijamy rzadkość, sezon, grzechy, rezonans, słowa kluczowe i statusy (np. „Zatonięcie”, „Wrażliwość”), parametry, odporności, progi, moce, monety, cele, poziomy ulepszeń i datę aktualizacji (ADR 0013 p. 3, ADR 0019 p. 7). Nie bierzemy też etykiet sytuacji z ekranu gry. Brama języka (ADR 0012) obejmuje to słownictwo.
8. **Hierarchia.** Katalog jest słabszym źródłem niż dialog i narracja, tak jak wskazówki i zestawienia (ADR 0016 p. 5, ADR 0019 p. 8). Sprzeczność z fabułą rozstrzyga fabuła (ADR 0007).

## Konsekwencje

- Każda Tożsamość zostawia na karcie Grzesznika jego głos i nazwy ciosów, a mechanika do kroniki nie przecieka.
- Archiwum zachowuje komplet liczb na wypadek przyszłej decyzji.
- Kolejne katalogi (E.G.O, inne Tożsamości) silnik rozpozna albo zatrzyma jako `nieznany`, zamiast doklejać je po cichu do innego archiwum.

## Uzupełnienie (LC_1_6, 2026-11-29)

Od LC_1_6 zbieracz poprzedza katalog tytułem pierwszego stopnia, np. `# Limbus Company — Faust: Identity` nad `## Katalog Identity`. Taki samotny tytuł nie jest osobną sekcją `nieznany`. Należy do bloku, który zapowiada, i trafia do jego archiwum (`rozdzielDostawe`). O rodzaju sekcji rozstrzyga wtedy nagłówek bloku (`rozpoznajRodzajSekcji`). To ten sam rodzaj materiału, więc nie ma nowego ADR. Test: `Katalog Tożsamości (ADR 0022)` w `test/silnik.test.js`.

W LC_1_7 tytuł `# Limbus Company — Don Quixote: Identity` stoi bez `## Katalog Identity` pod spodem. Tytuł pierwszego stopnia kończący się na „: Identity” (albo „: Tożsamości”, „: Tożsamość”) sam rozpoznaje katalog Tożsamości (`TYTUL_TOZSAMOSCI_RE`). Inne tytuły `# …` dalej przechodzą przez zwykłe reguły, a nierozpoznane zatrzymują sesję.

## Uzupełnienie (LC_2_16-18, 2026-12-05)

Katalog Tożsamości Faust przyszedł bez nagłówka tytułującego — sekcja otwiera się wprost kartą „### 00 Ocalała pracownica Lobotomy Corporation — Faust”, a nie „# Limbus Company — Faust: Identity” (LC_1_6/LC_1_7) ani „## Katalog Identity”. Rozpoznawanie brało taką sekcję za fabułę (kwestie z historii biograficznej). Dołączył trzeci sygnał katalogu: pierwsza linia sekcji o kształcie `### NN <tytuł> — <Grzesznik>` (NN = dwucyfrowa rzadkość). Nagłówki etapów (`### Etap N · …`) i karty przeciwników (`#### Nazwa`) tego kształtu nie mają, więc pomyłka im nie grozi.
