# 0045. Epizod nie jest jednostką fabularną: sceny leżą bezpośrednio w rozdziale

Status: przyjęta (2026-12-30)

## Kontekst

Hierarchia kroniki miała cztery poziomy: rozdział → epizod → scena. Właściciel stwierdził, że epizod nic nie wnosi do gry i jest traktowany bardzo niespójnie: w jednych Canto to kilkanaście krótkich kart (Canto II — 19 epizodów), w innych jeden epizod obejmuje cały rozdział (Canto III, Canto IV, Intervallo I). Pole `rodzaj` (`glowny`, `poboczny`, `wspomnienie`…) i status `w-toku`/`rozegrane` na epizodzie dublowały to, co już mówi rozdział i granica `postep.json`.

Etapy (`numer_sceny`, zestawienia przeciwników) zostają — niosą informacje o potyczkach i numerują sceny w obrębie rozdziału.

## Decyzja

1. **Epizod znika jako typ strony.** Katalog `content/epizody/`, typ `epizod`, pola `rodzaj`, `status` i `kolejnosc` epizodu oraz słownik `RODZAJE_EPIZODU` przestają istnieć. Pole `status` znika także z rozdziału: właściciel rozstrzygnął, że oba pola (`status` i `rodzaj`) nie przechodzą dalej. Granicę pilnuje wyłącznie `rozgrywka/postep.json`, a deklaracja `etapy_bez_fabuly` działa, gdy w tym samym rozdziale po etapie jest już rozegrana scena.
2. **Sceny wiszą pod rozdziałem.** Scena dostaje pole `rozdzial:` (slug rozdziału, wymagane) zamiast `epizod:`. Canto, Intervallo, Minis i Prolog są jedynymi grupami fabularnymi.
3. **Deklaracja `etapy_bez_fabuly` i sekcja `## Przeciwnicy` przechodzą na rozdział.** Etap nadal jest jednostką zestawień: deklaracja „ta faza nie ma fabuły” (ADR 0037) i wpis w `etapy_bez_fabuly` należą do rozdziału, a bramy granicy (ADR 0008, 0019) porównują numer etapu w obrębie rozdziału.
4. **Treść epizodów trafia do rozdziałów bez dublowania.** Streszczenia i fragmenty pieśni przenosimy do strony rozdziału jako `## Przebieg` (podsekcje `### <tytuł dawnego epizodu>`). Zdania powtarzające to, co już stoi na stronie rozdziału lub na kartach scen, usuwamy. Sekcje `## Przeciwnicy` są zastępowane sekcją `## Starcia` rozdziału generowaną z zestawień, chyba że wnoszą fakt spoza zestawienia.
5. **Pola-relacje.** `epizody` na kartach frakcji, wątków i `rozdzial` zamienia się na `rozdzialy` (lista rozdziałów, w których byt występuje). Pola `miejsca`, `konteksty` i `pojecia` dopuszczalne są także na rozdziale.
6. **Granica fabuły bez zmian.** `rozgrywka/postep.json` (`ostatnia_scena`) pozostaje twardą granicą; sceny są porządkowane po `kolejnosc` globalnie, a etap w rozdziale po `numer_sceny`.
7. **Stare decyzje.** ADR 0044 (etap w epizodzie trwającym) zostaje zastąpiony przez tę decyzję. ADR 0043 zachowuje regułę wyboru sceny przez rozdział. W ADR 0019, 0026, 0031 i 0037 słowo „epizod” czytamy jako „rozdział”.

## Konsekwencje

- Mniej poziomów nawigacji i mniej kart do utrzymania; rozdział jest jedynym miejscem, w którym czytelnik widzi przebieg.
- Starcia z zestawień wiążą się z rozdziałem bezpośrednio, bez pośredniego epizodu.
- Ryzyko: strony rozdziałów rosną. Długość pilnuje ADR 0027 — po przekroczeniu limitu build się zatrzymuje, a podział proponujemy właścicielowi.
- Numer sceny musi być unikalny w obrębie rozdziału, nie w epizodzie.

## Uzupełnienie 2026-12-31 — brak sekcji Przebieg

Punkt 4 powyżej (streszczenia i pieśni jako `## Przebieg`) przestał obowiązywać. Strona rozdziału ma stały układ: `## Streszczenie` (przegląd całego rozdziału), potem `## Nawiązania literackie i kulturowe` tylko wtedy, gdy rozdział je ma, i `## Pieśń końcowa` tylko wtedy, gdy rozdział ma pieśń. Szczegóły zostają na stronach scen.
