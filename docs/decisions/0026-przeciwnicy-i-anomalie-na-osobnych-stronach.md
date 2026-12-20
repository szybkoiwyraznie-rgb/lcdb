# 0026. Przeciwnicy i Anomalie na osobnych stronach: dwa nowe typy i dwa działy

Status: przyjęta (2026-11-30)

## Kontekst

Do Etapu 1-11 zestawienia przeciwników (ADR 0019) przyniosły dziewiętnaście imion: czterech chuliganów, dziewięciu Rozbitych Żołnierzy, dawnego dyrektora z G Corp., trzy rodzaje Peccatulum, Jabłko Hebanowej Królowej i Lalkę z Gliny Zagłady. ADR 0019 p. 6 kazał wpisywać je na kartę grupy, do której należą. W praktyce wyszły z tego trzy długie karty: `frakcje/szczury` (chuligani etap po etapie), `frakcje/rozbici-zolnierze` (żołnierze etap po etapie) i `pojecia/anomalie` (osobna sekcja `##` na każde stworzenie z filii). Każdy kolejny etap wydłużał je o następny akapit. Nie dało się otworzyć strony jednego przeciwnika, zobaczyć, gdzie walczył, ani do niego odesłać.

Właściciel zdecydował (2026-11-30): przeciwnicy i Anomalie dostają dwa główne typy stron, kafle na stronie głównej i osobną stronę każdego przeciwnika, bo będzie ich coraz więcej.

## Decyzja

1. **Dwa nowe typy (ADR 0003, 0004):**
   - `przeciwnik` w `content/przeciwnicy/`, trasa `#/przeciwnik/<slug>`, lista `#/przeciwnicy`: ludzie i inne istoty z zestawień (chuligani, żołnierze, dyrektor);
   - `anomalia` w `content/anomalie/`, trasa `#/anomalia/<slug>`, lista `#/anomalie`: Anomalie i istoty, które zestawienie podpisuje jako walkę z Anomalią albo które opowieść nazywa Anomalią.
   Karta pojęcia `pojecia/anomalie` zostaje i opisuje, czym są Anomalie w ogóle (jądro, protokół, L Corp.), z listą odsyłaczy do stron poszczególnych Anomalii.
2. **Jedna karta na jedno imię z zestawienia.** `tytul` karty to nazwa przeciwnika w mianowniku, dokładnie tak jak w zestawieniu (`Były Szef Wydziału G Corp.`).
3. **Stały szkielet (brama `sprawdzSzkieletPrzeciwnika`):** tylko te sekcje `##`, tylko w tej kolejności:
   1. `Opis` *(obowiązkowa)*: kim albo czym jest i co mówi o nim opowieść;
   2. *(silnik)* „W skrócie”: metryka, pierwsze starcie, liczba etapów i nazwy ciosów zebrane z zestawień;
   3. `Ciosy`: nazwy ciosów i zdolności w mianowniku, opisane słowami — typ obrażeń, liczba monet w ataku, efekt i ewentualny rezonans nazwy z przeciwnikiem (ADR 0019 p. 7);
   4. `Starcia` *(obowiązkowa)*: podsekcje `### <oznaczenie rozdziału>` jak `Podróż` postaci (ADR 0023, 0024). Pod każdą silnik dokłada zwiniętą listę etapów z zestawień, z epizodem i ciosami użytymi w tym etapie;
   5. `Nazwa`: znaczenie imienia (`{{model}}`, `{{kwerenda}}`).
   Dosłownych `{{dostawa}}` nie stawiamy na kartach przeciwników. Słowa ze scen cytujemy w tekście, z linkiem do sceny. Na kartach Anomalii sekcja `Opis` może zawierać krótkie, dosłowne cytaty z dzienników obserwacji zarchiwizowanych jako `…-dzienniki-anomalii-akta.md`; cytat musi być sprawdzalny wobec archiwum. Interpretacja pozostaje osobnym blokiem `{{opracowanie}}`.
4. **Starcia liczy silnik.** Build rozbiera wszystkie archiwa `…-przeciwnicy.md` (`starciaZZestawien`): etap łączy ze sceną o tym numerze, scenę z epizodem, a epizod z rozdziałem. Wynik trafia do karty jako `starcia` i `epizody`. Dzięki temu strona epizodu pokazuje w kolumnie bocznej przeciwników tego etapu, choć nikt tego nie wpisał ręcznie (ADR 0010).
5. **Brama kart (`sprawdzKartyPrzeciwnikow`, zatrzymuje build):**
   - każde imię przeciwnika z zestawień ma własną kartę `przeciwnik` albo `anomalia` o tym tytule;
   - dwie karty przeciwników nie noszą tego samego tytułu;
   - jeśli według zestawień przeciwnik walczy w danym rozdziale, jego karta ma w `## Starcia` podsekcję tego rozdziału. Nowy etap z tym samym przeciwnikiem w nowym rozdziale wymusza więc dopisanie karty.
6. **Zmiana ADR 0019 p. 6:** imiona przeciwników i ich ciosów piszemy przede wszystkim na ich własnych kartach. Karta frakcji opisuje grupę i odsyła do kart członków. Karta epizodu nadal ma sekcję `## Przeciwnicy` (kto i ilu w tym etapie). Brama nazw z ADR 0019 p. 4 działa bez zmian.
7. **Przynależność:** pole `frakcja` stawiamy tylko wtedy, gdy przynależność jest pewna (Rozbity Żołnierz → `rozbici-zolnierze`, dyrektor → `g-corp`). Przynależność domniemaną (chuligani i Szczury) zapisujemy jako `frakcje` z omówieniem i hipotezą na karcie frakcji.
8. **Na stronie głównej** są dwa nowe kafle: „Przeciwnicy” i „Anomalie”.

## Konsekwencje

- Każdy przeciwnik ma adres, pod który można odesłać, i jedną stronę z całą historią starć. Karty frakcji i pojęcia przestają rosnąć z każdym etapem.
- Nowy przeciwnik w zestawieniu zatrzymuje build, dopóki nie dostanie karty. Żaden nie przepadnie, tak jak przy bramie nazw z ADR 0019.
- Lista etapów i ciosów na karcie nie wymaga ręcznej aktualizacji, a opowieść w `Starciach` musi nadążać za rozdziałami.
- Gdy opowieść inaczej sklasyfikuje istotę (np. powie, że Peccatulum nie są Anomaliami), kartę przenosimy między katalogami, a wcześniejszy wniosek zapisujemy w `interpretacje:` (ADR 0007).

## Uzupełnienie — 2026-12-12, Latarnia

Anomalia nazwana w historii Tożsamości może mieć kartę z sekcją `## W Światach Lustrzanych` po `Starciach` i przed `Nazwą`. Wymagany jest w niej link do Tożsamości. Gdy nie doszło do starcia załogi, ta sekcja zastępuje `Starcia`, a lista pokazuje kartę poza rozdziałami. Po pojawieniu się w zestawieniu nadal obowiązuje podsekcja właściwego rozdziału.
