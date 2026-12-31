# 0026. Przeciwnicy i Anomalie na osobnych stronach: dwa nowe typy i dwa działy

Status: przyjęta (2026-11-30)

> **Adnotacja (ADR 0045):** listy i pola wyliczane grupują się po rozdziałach (`rozdzialy`), nie po epizodach.

## Kontekst

Do Etapu 1-11 zestawienia przeciwników (ADR 0019) przyniosły dziewiętnaście imion: czterech chuliganów, dziewięciu Rozbitych Żołnierzy, dawnego dyrektora z G Corp., trzy rodzaje Peccatulum, Jabłko Hebanowej Królowej i Lalkę z Gliny Zagłady. ADR 0019 p. 6 kazał wpisywać je na kartę grupy, do której należą. W praktyce wyszły z tego trzy długie karty: `frakcje/szczury` (chuligani etap po etapie), `frakcje/rozbici-zolnierze` (żołnierze etap po etapie) i `pojecia/anomalie` (osobna sekcja `##` na każde stworzenie z filii). Każdy kolejny etap wydłużał je o następny akapit. Nie dało się otworzyć strony jednego przeciwnika, zobaczyć, gdzie walczył, ani do niego odesłać.

Właściciel zdecydował (2026-11-30): przeciwnicy i Anomalie dostają dwa główne typy stron, kafle na stronie głównej i osobną stronę każdego przeciwnika, bo będzie ich coraz więcej.

## Decyzja

1. **Dwa nowe typy (ADR 0003, 0004):**
   - `przeciwnik` w `content/przeciwnicy/`, trasa `#/przeciwnik/<slug>`, lista `#/przeciwnicy`: ludzie i inne istoty z zestawień (chuligani, żołnierze, dyrektor);
   - `anomalia` w `content/anomalie/`, trasa `#/anomalia/<slug>`, lista `#/anomalie`: Anomalie oraz Zniekształcenia (jako podtyp w katalogu), a także istoty, które zestawienie podpisuje jako walkę z Anomalią albo które opowieść nazywa Anomalią. Karty zachowują w opisie rozróżnienia terminologiczne używane w świecie przedstawionym.
   Karta pojęcia `pojecia/anomalie` zostaje i opisuje, czym są Anomalie w ogóle (jądro, protokół, L Corp.) oraz prowadzi do stron Anomalii i Zniekształceń.
2. **Jedna karta na jeden byt z zestawienia.** `tytul` karty to jego nazwa w mianowniku, dokładnie tak jak w zestawieniu (`Były Szef Wydziału G Corp.`). Jeśli istnieje karta `przeciwnik` lub `anomalia` o tej nazwie, zestawienie wskazuje właśnie ją; sama zbieżność tytułu z kartą `postac` nie dowodzi tożsamości. Gdy nie ma dedykowanej karty przeciwnika, a nazwa należy do opisanej już postaci, korzystamy z jej karty `postac` zamiast tworzyć duplikat typu `przeciwnik` lub `anomalia`.
3. **Stały szkielet (brama `sprawdzSzkieletPrzeciwnika`):** tylko te sekcje `##`, tylko w tej kolejności:
   1. `Opis` *(obowiązkowa)*: kim albo czym jest i co mówi o nim opowieść;
   2. *(silnik)* „W skrócie”: metryka, pierwsze starcie, liczba etapów i nazwy ciosów zebrane z zestawień;
   3. `Ciosy`: nazwy ciosów i zdolności w mianowniku, opisane słowami — typ obrażeń, liczba monet w ataku, efekt i ewentualny rezonans nazwy z przeciwnikiem (ADR 0019 p. 7);
   4. `Starcia` *(obowiązkowa)*: podsekcje `### <oznaczenie rozdziału>` jak `Podróż` postaci (ADR 0023, 0024). Pod każdą silnik dokłada zwiniętą listę etapów z zestawień, z epizodem i ciosami użytymi w tym etapie;
   5. `Nazwa`: znaczenie imienia (`{{model}}`, `{{kwerenda}}`).
   Dosłownych `{{dostawa}}` nie stawiamy na kartach przeciwników. Słowa ze scen cytujemy w tekście, z linkiem do sceny. Na kartach Anomalii sekcja `Opis` może zawierać krótkie, dosłowne cytaty z dzienników obserwacji zarchiwizowanych jako `…-dzienniki-anomalii-akta.md`; cytat musi być sprawdzalny wobec archiwum. Interpretacja pozostaje osobnym blokiem `{{opracowanie}}`.
4. **Starcia liczy silnik.** Build rozbiera wszystkie archiwa `…-przeciwnicy.md` (`starciaZZestawien`): etap łączy ze sceną o tym numerze, scenę z epizodem, a epizod z rozdziałem. Wynik trafia do karty reprezentującej byt jako `starcia` i `epizody`. Jeśli jest nią istniejąca karta postaci, etapy pojawiają się przy odpowiednim rozdziale jej `Podróży`, bez tworzenia drugiej karty. Strona epizodu nadal pokazuje swoich przeciwników w kolumnie bocznej (ADR 0010).
5. **Brama kart (`sprawdzKartyPrzeciwnikow`, zatrzymuje build):**
   - każda nazwa z zestawień wskazuje dokładnie jedną kartę `przeciwnik`, `anomalia` albo istniejącą kartę `postac` o tym tytule;
   - dwie karty reprezentujące byty ze starć nie noszą tego samego tytułu;
   - każdy rozdział walki ma podsekcję w `## Starcia`, a przy istniejącej karcie postaci — w `## Podróż`. Nowy rozdział wymaga uzupełnienia właściwej karty, nie tworzenia duplikatu.
6. **Zmiana ADR 0019 p. 6:** imiona bytów z zestawień i ich ciosów opisujemy na ich kartach; gdy wpis dotyczy znanej postaci, korzystamy z jej karty `postac`. Karta frakcji opisuje grupę i odsyła do kart członków. Karta epizodu nadal ma sekcję `## Przeciwnicy` (kto i ilu w tym etapie). Brama nazw z ADR 0019 p. 4 działa bez zmian.
7. **Przynależność:** pole `frakcja` stawiamy tylko wtedy, gdy przynależność jest pewna (Rozbity Żołnierz → `rozbici-zolnierze`, dyrektor → `g-corp`). Przynależność domniemaną (chuligani i Szczury) zapisujemy jako `frakcje` z omówieniem i hipotezą na karcie frakcji.
8. **Na stronie głównej** są dwa nowe kafle: „Przeciwnicy” i „Anomalie”.

## Konsekwencje

- Każdy byt z zestawienia ma jeden adres i stronę z całą historią starć; znane postacie pozostają na własnych kartach. Karty frakcji i pojęć przestają rosnąć z każdym etapem.
- Nowa nazwa w zestawieniu zatrzymuje build, dopóki nie wskaże właściwej karty. Żaden byt nie przepadnie ani nie otrzyma drugiej strony tylko z powodu przemiany.
- Lista etapów i ciosów na karcie nie wymaga ręcznej aktualizacji, a opis w `Starciach` lub `Podróży` musi nadążać za rozdziałami.
- Gdy opowieść inaczej sklasyfikuje istotę (np. powie, że Peccatulum nie są Anomaliami), kartę przenosimy między katalogami, a wcześniejszy wniosek zapisujemy w `interpretacje:` (ADR 0007).

## Uzupełnienie — 2026-12-12, Latarnia

Anomalia nazwana w historii Tożsamości może mieć kartę z sekcją `## W Światach Lustrzanych` po `Starciach` i przed `Nazwą`. Wymagany jest w niej link do Tożsamości. Gdy nie doszło do starcia załogi, ta sekcja zastępuje `Starcia`, a lista pokazuje kartę poza rozdziałami. Po pojawieniu się w zestawieniu nadal obowiązuje podsekcja właściwego rozdziału.

## Uzupełnienie — 2026-12-20, Zniekształcenia w katalogu Anomalii

Kategoria katalogowa `anomalia` obejmuje także Zniekształcenia. Wewnątrz tej kategorii nadal zapisujemy, czy źródło nazywa byt Anomalią czy Zniekształceniem; nie zacieramy różnic mechanizmu ani sposobu, w jaki bohaterowie odróżniają oba zjawiska. Odrębnie nazwane byty, które nie mają własnej karty postaci, otrzymują własną kartę w `content/anomalie/`; nie tworzymy jednak nowej karty dla przemienionej formy tej samej, znanej postaci.

W Canto III Kromer przechodzi Zniekształcenie, lecz nadal mówi do Sinclaira po imieniu i realizuje swój zamiar. Jej ciało się zmienia, tożsamość nie: przed przemianą i po niej jest jedną postacią na karcie `content/postacie/kromer.md`. Jej starcie pozostaje w `Podróży` tej karty; nie ma osobnej strony `kromer-boss`.
