# 0019. Zestawienia przeciwników (dodatek do każdej misji): osobne archiwum, z którego na karty trafiają tylko nazwy

Status: przyjęta (2026-11-28); nazwa pliku dostawy z kontekstu nieaktualna — zob. 0020; p. 6 (gdzie piszemy imiona przeciwników) zmieniony przez 0026; p. 7 (opis ciosów: typ, monety, rezonans — bez kolorów grzechów) uzupełniona (2026-12-03)

> **Adnotacja (ADR 0045):** „epizod” w tym ADR czytaj jako rozdział. Etapy bez fabuły deklaruje rozdział (`etapy_bez_fabuly`).

## Kontekst

Od LC_0_4 właściciel dołącza do każdej misji nowy rodzaj dostawy: plik `LC_dodatek_<zakres>.txt` (pierwszy: `LC_dodatek_0-2_0-4.txt`, „Prolog — deploymenty misji”). Dla każdego etapu podaje:

- skład starcia (`- **Fala N:** Nazwa ×k (poz. p); …`);
- dla każdego przeciwnika nagłówek `#### Nazwa` i tabelę parametrów (poziom, punkty zdrowia, szybkość, sloty akcji, progi oszołomienia, poczytalność, typ paniki, odporności), efekty niskiego morale i paniki;
- jego umiejętności `##### Umiejętność: Nazwa` z tabelą (grzech, typ obrażeń, moc bazowa, moc monety, monety, cele).

Prawie wszystko to rachunki walki, które ADR 0013 p. 3 każe pomijać całkowicie. W zestawieniu są jednak trzy rzeczy, których fabuła nie mówi, a które należą do świata:

1. **kto** stanął przeciw Grzesznikom — imiona przeciwników („Chuligan Liczący Liczby”, „Ostry Chuligan”, „Wygłodniały Chuligan”). Dialog mówi tylko o „Szczurach” i „ulicznych opryszkach”, a w Etapie 0-4 w ogóle nie nazywa przeciwników;
2. **ilu** ich było i **w którym etapie**;
3. **jak walczą** — nazwy ciosów („Nieudolna Rąbanka”, „Skolcone Pchnięcie”, „Słabiutkie Uderzenie”, „Obuch”) i rodzaj broni (cięcie, kłucie, obuch). To obrazy świata, nie liczby.

Żaden istniejący rodzaj archiwum nie pasuje. To nie scena (ADR 0009), nie sterowanie walką (ADR 0016), nie tekst do zacytowania w całości jak akta (ADR 0017) czy piosenka (ADR 0018). Cytowanie tabel na kartach przemyciłoby mechanikę do kroniki.

## Decyzja

1. **Archiwum:** zestawienie zapisujemy dosłownie (z nagłówkami i tabelami) w osobnym pliku `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<slug>-przeciwnicy.md`, np. `2026-11-28-011-prolog-selva-oscura-etapy-0-2-0-4-przeciwnicy.md`. Jeden plik na jeden dodatek. Silnik rozpoznaje rodzaj `przeciwnicy` (`czyArchiwumPrzeciwnikow`, `rodzajArchiwum`).
2. **Nie jest sceną:** scena wskazująca je w `zapis:` zatrzymuje build (`sprawdzWiernoscSceny`).
3. **Nie podlega pokryciu wierszami ani cytatom.** Tabel i liczb nie cytujemy nigdzie, także w `:::zapis`.
4. **Brama nazw (`npm run zapis`):** silnik rozbiera archiwum (`rozbierzPrzeciwnikow`) i wymaga, by każda nazwa przeciwnika i każda nazwa umiejętności padła dosłownie, w mianowniku i z zachowaniem wielkości liter, w treści którejś karty (`brakujaceNazwyPrzeciwnikow`). Nazwy piszemy jak nazwy własne: wielką literą i bez cudzysłowu (Ostry Chuligan). Poza tym jednym mianownikiem nazwa odmienia się zgodnie ze zdaniem („tnie Zamachem”; LESSONS 2.12). Dzięki temu żaden dodatek nie przepada niewykorzystany.
5. **Brama granicy (`npm run build`):** każdy nagłówek `### Etap N · Tytuł` musi mieć rozegraną scenę o `numer_sceny` równym `N` albo `N` z literą (`0-4a`). Inaczej build się zatrzymuje (`sprawdzGranicePrzeciwnikow`; ADR 0008). Dodatek z etapem, którego jeszcze nie opracowano, czeka, aż etap zostanie opracowany.
6. **Gdzie i jak piszemy:**
   - **karta frakcji** (lub innej encji, do której należą przeciwnicy): sekcja `## <nazwa grupy>` z imionami przeciwników i ich ciosów w mianowniku, opisanymi słowami („jego cios to Skolcone Pchnięcie, czyli pchnięcie, które kłuje”);
   - **karta epizodu:** sekcja `## Przeciwnicy` — kto i ilu stanęło przeciw Grzesznikom w tym etapie, wpleciony w to, co mówią sceny przed walką i po niej;
   - przynależność przeciwników do grupy, której zestawienie nie nazywa, oraz związki między starciami to `{{model pewnosc=…}}`. Fakty z zestawienia w `{{opracowanie}}` podajemy z jawnym źródłem („w zestawieniu przeciwników…”).
7. **Czego nie bierzemy nigdy:** poziomów, punktów zdrowia, szybkości, slotów akcji, progów oszołomienia, poczytalności, efektów morale i paniki, odporności i mnożników, mocy bazowej i mocy monety, celów, fal ani wartości grzechu. Kolorów grzechów nie wymieniamy — nie wnosi nic (wskazówka właściciela, 2026-12-03). W `Ciosy` zdolność opisujemy wyłącznie: nazwą w mianowniku, typem obrażeń (cięcie, przebicie, uderzenie, obrona), liczbą ciosów w ramach jednego ataku (monety — wyjątek od ADR 0013 p. 3 na polecenie właściciela), nakładanym efektem, o ile zestawienie go podaje, oraz — ewentualnie — tym, jak nazwa rezonuje z opisem, charakterystyką albo fabułą przeciwnika („Podcięcie gardła — cięcie, jedna moneta”; „Wygłodniały bije słabo — stąd «Słaby cios» w nazwie”). Efekty zdolności stałych opisujemy skutkiem w słowach, bez liczb. Brama języka (ADR 0012, `test/jezyk.test.js`) dostaje wzorce tego słownictwa.
8. **Hierarchia:** zestawienie jest słabszym źródłem niż dialog i narracja (jak wskazówki, ADR 0016 p. 5). Jeśli fabuła nazwie przeciwników inaczej, wygrywa fabuła, a wcześniejszy wniosek przechodzi do `interpretacje:` (ADR 0007).
9. **Inne treści w dodatku:** jeśli przyszły dodatek przyniesie blok innego rodzaju (np. akta, piosenkę, wskazówki), wydzielamy go do archiwum właściwego rodzaju. Archiwum `-przeciwnicy.md` zawiera tylko zestawienia.

## Konsekwencje

- Kronika wie, z kim Grzesznicy walczyli w każdym etapie, także gdy dialog tego nie mówi. Mechanika nadal nie przecieka do treści.
- Każdy dodatek zostawia ślad na kartach. Pilnuje tego brama nazw, tak jak pokrycie akt i piosenek.
- Archiwum zachowuje komplet liczb, więc późniejsza decyzja może z nich skorzystać bez nowej dostawy.

## Uzupełnienie (LC_2_10-11, 2026-12-04): etap bez fabuły

Dostawa LC_2_10-11 przyniosła pierwszy etap, którego gra w ogóle nie wyposażyła w dialog: Etap 2-11 „U.K. 2" to wyłącznie zestawienie starć (czterej Wesoły mariachi, potem czterej Żwawy). Punkt 5 („etap musi mieć rozegraną scenę") i punkt 2 („to nie scena") zawiesiłyby wtedy build na zawsze — fabuła dla takiego etapu nigdy nie nadejdzie, a scena opierająca się na zestawieniu jest zakazana (pokrycie wierszami wymusiłoby cytowanie tabel).

Rozstrzygnięcie: etap bez fabuły zostaje **bez sceny**, a jego walkę dokumentuje karta **rozegranego epizodu** w sekcji `## Przeciwnicy` (punkt 6). Bramka granicy zwalnia taki etap, gdy epizod tego samego rozdziału deklaruje go jawnie w frontmatterze: `etapy_bez_fabuly: ["2-11"]` — deklaracja działa tylko przy `status: rozegrane` i zgodnym rozdziale (`sprawdzGranicePrzeciwnikow`, `starciaZZestawien`). Mapowanie zestawień na epizody i rozdziały idzie wtedy przez deklarację zamiast przez scenę; `postep.ostatnia_scena` pozostaje na ostatniej scenie z dialogiem. Zestawienie, które przyjdzie dla etapu, którego fabuła dopiero nadejdzie, nadal zatrzymuje build — deklaracji nie wpisujemy „na zapas".

## Uzupełnienie — 2026-12-12, Intervallo I

- Wiersze fal uzupełniają nazwy pominięte w opisach, także dla wsparcia. Odmiany pozostają na jednej karcie. Brak nagłówka etapu w lochu pozwala odczytać także pojedynczy numer z `-etap-9-przeciwnicy.md`. W epizodzie przeplatanym etapami bez fabuły starcia porządkuje numer etapu.
- Wydarzenia z alternatywnymi odpowiedziami w zestawieniu lochu można przytoczyć w całości na karcie miejsca. Nie wybieramy jednej drogi ani nie tworzymy z wariantów następujących po sobie scen. Fabuła pozostaje w osobnym archiwum.
