# 0025. Pełne zestawienie przeciwników etapu zastępuje wcześniejsze cząstkowe

Status: przyjęta (2026-11-30)

## Kontekst

Etap 1-11 („Filia D-02”) przyszedł w trzech dostawach: LC_1_11a, LC_1_11b i LC_1_11c. Każda miała własną sekcję `--- DEPLOYMENT ---` i każda trafiła do osobnego archiwum przeciwników:

- `2026-11-30-041-…-etap-1-11-przeciwnicy.md` (LC_1_11a): tylko jedno spotkanie z Peccatulum Obżarstwa, nazwane „Spotkanie 1”;
- `2026-11-30-044-…-etap-1-11-przeciwnicy.md` (LC_1_11b): trzy spotkania, w tym walka z Jabłkiem Hebanowej Królowej, bez nagłówka etapu.

Dostawa LC_1_11c przyniosła zestawienie całego lochu: dziesięć spotkań po kolei, według pięter i sektorów, z miejscami („Hol Zespołu Kontroli”, „Korytarz izolatek 1”…). Obejmuje wszystko, co było w 041 i 044, i do tego walki z Rozbitymi Żołnierzami, z Byłym Szefem Wydziału G Corp. i z Lalkami z Gliny Zagłady. Numeracja spotkań w 041 i 044 była cząstkowa i nie zgadza się z pełną: walka z Peccatulum Obżarstwa była tam „Spotkaniem 1”, a w pełnym zestawieniu jest czwarta.

Właściciel polecił: cała sekcja DEPLOYMENT z LC_1_11c zastępuje analogiczne sekcje z LC_1_11a i LC_1_11b, a tamte trzeba usunąć.

Dotąd archiwum w `rozgrywka/zapisy/` było nietykalne (AGENTS.md, ADR 0009, 0019, 0020 p. 6). Trzy archiwa przeciwników jednego etapu byłyby jednak trzema sprzecznymi wersjami tego samego spisu walk.

## Decyzja

1. **Zastąpienie, nie scalanie.** Gdy nowsza dostawa przynosi pełne zestawienie przeciwników etapu, które obejmuje wcześniejsze, cząstkowe zestawienia tego etapu, i właściciel tak poleci, wcześniejsze archiwa przeciwników usuwamy z drzewa (`git rm`). Nowe archiwum zapisujemy dosłownie, jak każde inne (`npm run dostawa -- … --zapisz`). Nie sklejamy ani nie poprawiamy starych plików.
2. **Tylko przeciwnicy.** Wyjątek dotyczy wyłącznie archiwów `…-przeciwnicy.md`. Archiwa fabuły, akt, piosenek, notatek i Tożsamości zostają nietykalne, bo cytują je bloki `:::zapis` na kartach. Z archiwum przeciwników na karty trafiają tylko nazwy (ADR 0019), więc żaden blok `:::zapis` na nim nie wisi.
3. **Numery się nie powtarzają.** Nowe archiwum dostaje kolejny wolny numer (tu 047). Numery usuniętych plików (041, 044) zostają wolne. Luka w numeracji jest celowa, a stare wersje zostają w historii Gita.
4. **Przed usunięciem sprawdzamy nazwy.** Każda nazwa przeciwnika i umiejętności ze starych archiwów musi występować w nowym. Wtedy brama nazw (`npm run zapis`, ADR 0019 p. 4) nic nie traci. W LC_1_11c brakujących nazw nie było.
5. **Karty idą za pełnym zestawieniem.** Opisy przeciwników na kartach epizodu, frakcji i pojęć przepisujemy według nowego archiwum: kolejność spotkań, piętra, miejsca i nowe nazwy.

## Konsekwencje

- W `rozgrywka/zapisy/` etap 1-11 ma jedno archiwum przeciwników: `2026-11-30-047-canto-i-nieprzynalezny-etap-1-11-przeciwnicy.md`.
- Zdanie z karty etapu „Starcia z weteranami G Corp. zestawienie nie wymienia” przestało być prawdą. Pełne zestawienie wymienia trzy walki z Rozbitymi Żołnierzami w Holu Zespołu Kontroli i przepisaliśmy kartę.
- AGENTS.md (krok 3) wskazuje ten wyjątek przy zasadzie nietykalności archiwów. Domyślnie archiwum dalej jest nietykalne: bez polecenia właściciela kolejne cząstkowe zestawienie trafia do nowego pliku obok starych.
