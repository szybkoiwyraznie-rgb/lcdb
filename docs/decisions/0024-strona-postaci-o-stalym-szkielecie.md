# 0024. Strona każdej postaci o stałym szkielecie, nie tylko Grzesznika

Status: przyjęta (2026-11-29)

## Kontekst

ADR 0023 dał stronom Grzeszników stały szkielet. Pozostałe postacie zostawił przy starym układzie: boksy `##` w kolejności z karty i płaska lista „W opowieści” na dole. Po rozdziale i pół karty znów rozrosły się przez dopisywanie:

- Vergilius miał dziesięć boksów („Szkarłatne Spojrzenie”, „W autobusie”, „W drodze”, „Przewodnik”, „Zasada pierwsza”, „Paliwo”, „Gość”, „Deser”…);
- Dante miał czternaście;
- Charon miała osiem, z tytułami wziętymi z kwestii („Brum-brum”, „Brzuszek Mefiego pełny”).

Opis na górze się starzał. Tego, co postać robiła w którym rozdziale, nie było widać, bo lista scen stała osobno. Właściciel ocenił: „groch z kapustą”, a to dopiero początek opowieści. Poprosił o uporządkowanie stron postaci tak jak stron Grzeszników, z jasnymi sekcjami i chronologią.

## Decyzja

1. **Szkielet strony postaci.** Karta `postac` bez `rola: grzesznik` ma tylko te sekcje `##`, tylko w tej kolejności (`SEKCJE_POSTACI`):
   1. `Portret` *(obowiązkowa)* — jedna synteza: kim jest, jak mówi, jaką ma rolę. Gdy opowieść dokłada fakty, przepisujemy Portret z wpisem `interpretacje:` (ADR 0007). Nie dopisujemy nowych boksów.
   2. *(silnik)* „W skrócie” — metryka karty (rola, przydział, miana, przynależność, pierwsze pojawienie się).
   3. `Podróż` *(obowiązkowa)* — podsekcje `### <oznaczenie rozdziału>` w kolejności rozdziałów, tak jak u Grzesznika (ADR 0023 p. 1.4). Pod każdą silnik dokłada zwiniętą listę scen z udziałem postaci w tym rozdziale. Osobny boks „W opowieści” znika.
   4. `Relacje` — akapity `**[[slug|Imię]].** …`.
   5. `W notatkach Dantego` — dosłowne wpisy notatek o tej postaci (ADR 0021), gdy nadejdą.
   6. `Imię` — źródło imienia (`{{model}}`/`{{kwerenda}}`), odpowiednik `Pierwowzoru` Grzesznika.

   Brama `sprawdzSzkieletPostaci` zatrzymuje build, gdy:
   - pojawi się sekcja spoza szkieletu;
   - sekcje stoją poza kolejnością;
   - brakuje Portretu lub Podróży;
   - podsekcja Podróży nie jest oznaczeniem rozdziału albo stoi poza kolejnością;
   - blok `{{dostawa}}` stoi poza notatkami Dantego. Słowa ze scen cytujemy w tekście cudzysłowem, a dosłowny zapis żyje na stronie sceny.

   Obowiązek sekcji `Opis` nie dotyczy już żadnej postaci.
2. **Wspólna brama.** `sprawdzSzkieletGrzesznika` i `sprawdzSzkieletPostaci` korzystają z jednej funkcji. Różnią się tylko listą sekcji i sekcją, w której wolno postawić `{{dostawa}}` (akta albo notatki Dantego).
3. **Renderer.** `renderPostac` (`src/lcdb/render-postac.js`) układa szkielet i korzysta z tej samej `podrozHtml` co strona Grzesznika. Spis „Na tej stronie” i powiązania stoją w kolumnie bocznej jak dotąd. `renderEncja` obsługuje dalej pozostałe typy (frakcje, miejsca, wątki…).

## Konsekwencje

- Od ADR 0028 Podróż każdej postaci wyświetla się jako spis rozdziałów z zajawkami, a całość rozdziału na podstronie `#/postac/<slug>/<slug-rozdziału>`.
- Siedem kart przepisano do szkieletu: Dante, Vergilius, Charon, Yuri, Pantera, Lew, Wilk. Wszystkie hipotezy `{{model}}` (z `pytanie`) i wszystkie źródła `{{kwerenda}}` zostały. Dosłowne bloki `:::zapis` ze scen zastąpiły cytaty w tekście z linkiem do sceny. Wpisy `interpretacje:` przepięto: Vergilius `Opis` → `Portret`, Charon `Przeczucie Charon` → `Podróż`.
- Kolejna scena z udziałem postaci dopisuje zdanie albo akapit do `### <rozdział>` w jej Podróży. Portret poprawiamy tylko wtedy, gdy fakt zmienia obraz postaci. Relację dopisujemy, gdy rodzi się nowa więź.
- Nowa postać od razu dostaje `Portret` i `Podróż` z podsekcją rozdziału, w którym się pojawia.
- Szkielet Grzesznika (ADR 0023) nie zna jeszcze sekcji `W notatkach Dantego`. Gdy pierwsza notatka będzie dotyczyć Grzesznika, trzeba dopisać ją do `SEKCJE_GRZESZNIKA` osobną decyzją.
