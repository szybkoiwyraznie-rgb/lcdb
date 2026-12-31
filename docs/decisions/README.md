# Rejestr decyzji architektonicznych (`docs/decisions/`)

Zapis kluczowych rozstrzygnięć technicznych, redakcyjnych i procesowych rządzących kroniką **Limbus Company** (`lcdb`).

Każda przyjęta decyzja pozostaje trwałą częścią historii projektu: jeśli późniejsze ustalenie zmienia wcześniejszą zasadę, tworzymy nowy plik `00NN-*.md`, a w starszym zmieniamy jedynie linię `Status:` na `zastąpiona przez 00NN`.

---

## Spis decyzji

| Nr | Decyzja | Status |
|---|---|---|
| [0001](0001-powloka-i-drzewo-danych.md) | Powłoka HTML ze spakowanym indeksem i leniwe drzewo danych `dist/data/` | przyjęta (2026-11-25) |
| [0002](0002-wlasny-markdown-i-zero-zaleznosci.md) | Własny parser frontmattera i markdownu, Node ≥ 22, zero zależności zewnętrznych | przyjęta (2026-11-25) |
| [0003](0003-jeden-typ-na-katalog.md) | Jeden typ karty na katalog i zamknięty słownik pól ze swobodą sekcji oraz motywów | przyjęta (2026-11-25) |
| [0004](0004-opowiesc-przed-mechanika.md) | Opowieść przed mechaniką: dziesięć fabułocentrycznych typów świata *Limbus Company* i układ 3:1 | przyjęta (2026-11-25) |
| [0005](0005-jeden-boks-wiele-warstw-pochodzenia.md) | Jeden boks z neutralnym tytułem i czterema kolorami pochodzenia informacji | przyjęta (2026-11-25) |
| [0006](0006-hipotezy-z-pewnoscia-bez-prorokowania.md) | Hipotezy z jawną pewnością `0–100%` oraz zakaz prorokowania z przyszłych Pieśni | przyjęta (2026-11-25) |
| [0007](0007-historia-interpretacji.md) | Zachowywanie zastąpionych odczytań w polu `interpretacje:` i renderowanie *Poprzedniej wersji* | przyjęta (2026-11-25) |
| [0008](0008-twarda-granica-fabuly.md) | Twarda granica poznanej fabuły w `rozgrywka/postep.json` | przyjęta (2026-11-25) |
| [0009](0009-scena-jedno-wydarzenie-i-wiernosc-zapisu.md) | Scena jako jedno wydarzenie fabularne i automatyczna kontrola dosłowności `:::zapis` | przyjęta (2026-11-25) |
| [0010](0010-relacje-jako-graf-dwukierunkowy.md) | Relacje encji jako automatycznie odwracany graf dwukierunkowy | przyjęta (2026-11-25) |
| [0011](0011-konteksty-literackie-i-kulturowe.md) | Konteksty literackie, mitologiczne i filozoficzne bez wyprzedzania losów Grzeszników | przyjęta (2026-11-25) |
| [0012](0012-kronika-nie-mowi-o-sobie.md) | Kronika nie mówi o sobie ani żargonem mechanicznym — automatyczna brama języka | przyjęta (2026-11-25) |
| [0013](0013-notatki-logi-i-swiaty-lustrzane-to-lore.md) | Notatki Dantego, logi Anomalii, akta Grzeszników i Światy Lustrzane jako materiał opowieści bez rachunków walki | przyjęta (2026-11-25) |
| [0014](0014-dziennik-i-jak-czytac-kronike.md) | Dziennik *Ostatnio opowiedziane* (`co-nowego.md`) oraz przewodnik *Jak czytać kronikę* | przyjęta (2026-11-25) |
| [0015](0015-sesja-galaz-pr-i-podglad.md) | Rytuał sesji: jedna sesja = jedna gałąź = jeden PR, stały podgląd na żywo i audyt poprzednika | przyjęta (2026-11-25); p. 3 zastąpiony przez [0029](0029-rytual-sesji-audyt-i-petla-jakosci.md) |
| [0016](0016-wskazowki-walki-jako-zrodlo-nazw.md) | Wskazówki towarzyszące walce: osobne archiwum, z którego bierzemy tylko nazwy i obrazy świata | przyjęta (2026-11-27); p. 1 zastąpiony przez [0020](0020-dostawa-mieszana.md) |
| [0017](0017-akta-grzesznikow-na-kartach-encji.md) | Akta Grzeszników: osobne archiwum, w całości zacytowane na kartach encji | przyjęta (2026-11-27) |
| [0018](0018-piosenki-na-kartach-encji.md) | Teksty piosenek: osobne archiwum, w całości zacytowane na kartach encji | przyjęta (2026-11-28) |
| [0019](0019-zestawienia-przeciwnikow.md) | Zestawienia przeciwników (dodatek do każdej misji): osobne archiwum, z którego na karty trafiają tylko nazwy | przyjęta (2026-11-28); p. 6 zmieniony przez [0026](0026-przeciwnicy-i-anomalie-na-osobnych-stronach.md) |
| [0020](0020-dostawa-mieszana.md) | Dostawa mieszana: jeden plik na misję, rozdzielany na archiwa według treści sekcji (`npm run dostawa`) | przyjęta (2026-11-28) |
| [0021](0021-notatki-dantego-na-kartach-encji.md) | Notatki Dantego: osobne archiwum, w całości zacytowane na kartach haseł | przyjęta (2026-11-28) |
| [0022](0022-tozsamosci-grzesznikow-na-kartach-encji.md) | Katalog Tożsamości Grzeszników: osobne archiwum, na karcie Grzesznika opis i kwestie dosłownie, a z reszty tylko nazwy | przyjęta (2026-11-28) |
| [0023](0023-strona-grzesznika-i-osobne-tozsamosci.md) | Strona Grzesznika o stałym szkielecie, Tożsamości na osobnych stronach i dział „Grzesznicy” | przyjęta (2026-11-28) |
| [0024](0024-strona-postaci-o-stalym-szkielecie.md) | Strona każdej postaci o stałym szkielecie, nie tylko Grzesznika | przyjęta (2026-11-29) |
| [0025](0025-pelne-zestawienie-zastepuje-czastkowe.md) | Pełne zestawienie przeciwników etapu zastępuje wcześniejsze cząstkowe (na polecenie właściciela) | przyjęta (2026-11-30) |
| [0026](0026-przeciwnicy-i-anomalie-na-osobnych-stronach.md) | Przeciwnicy i Anomalie na osobnych stronach: dwa nowe typy, dwa działy i brama „każdy przeciwnik ma kartę” | przyjęta (2026-11-30) |
| [0027](0027-strazniki-dlugosci-stron.md) | Strażnik długości stron: próg uwagi, limit i podział zamiast puchnięcia (`npm run dlugosc`) | przyjęta (2026-12-01) |
| [0028](0028-podstrony-podrozy-i-archiwum-dziennika.md) | Podróż postaci na podstronach rozdziałów, dziennik z archiwum | przyjęta (2026-12-01) |
| [0029](0029-rytual-sesji-audyt-i-petla-jakosci.md) | Rytuał sesji: PR na starcie, audyt w czterech częściach i Pętla Jakości | przyjęta (2026-12-01) |
| [0030](0030-boks-hipotezy-podaje-wlasne-pytanie.md) | Boks hipotezy podaje własne pytanie: `pytanie=` jako nagłówek boksu i obowiązkowa nazwa interpretacji | przyjęta (2026-12-02) |
| [0031](0031-listy-przeciwnikow-i-anomalii-grupowane-po-rozdzialach.md) | Listy Przeciwników i Anomalii grupowane po rozdziałach ze `starcia[].rozdzial` | przyjęta (2026-12-02) |
| [0032](0032-sekcja-encyklopedia-w-dostawie.md) | Sekcja ENCYKLOPEDIA w dostawie: nowy rodzaj archiwum, treść na karcie pojęcia | przyjęta (2026-12-02) |
| [0033](0033-kwerenda-powiazan-po-dostawie.md) | Kwerenda powiązań po dostawie: deklaracje i roszczenia, iteracja do punktu stałego, DONE po werdyktach na każdym węźle (`npm run kwerenda`) | przyjęta (2026-12-04) |
| [0034](0034-archiwum-przyszlosci.md) | Archiwum przyszłości: materiał wyprzedzający opowieść leży poza bazą, z warunkiem wypuszczenia i przeglądem co sesję (`npm run przyszlosc`) | przyjęta (2026-12-07) |
| [0035](0035-prog-karty-dla-organizacji.md) | Próg karty dla nazwanej organizacji: dwa niezależne źródła albo pole relacji; jedna wzmianka zostaje sekcją na karcie nadrzędnej | przyjęta (2026-12-08) |
| [0036](0036-kwerenda-mowi-czego-brakuje.md) | Kwerenda mówi, czego brakuje na karcie: członkostwo dwukierunkowe, wypisane braki wzmianek i brama domykająca katalog | przyjęta (2026-12-08) |
| [0037](0037-zestawienie-bez-fabuly-do-archiwum-przyszlosci.md) | Brak fabuły w dostawie to deklaracja: deployment etapu bez fabuły wchodzi do bazy w całości (`etapy_bez_fabuly`) | przyjęta (2026-12-08) |
| [0038](0038-trzy-kategorie-danych-o-tozsamosci.md) | Trzy kategorie danych o Tożsamości: ciosy i nazwy, odzywki, fabuła Tożsamości — każda w swojej sekcji, fabuła nigdy jako scena Canto | przyjęta (2026-12-10) |
| [0039](0039-przypisanie-tozsamosci.md) | Przypisanie Tożsamości: moment wejścia do gry (`Standard`, `Season N: …`) jako wymagane pole, filtr listy i metryka strony | przyjęta (2026-12-10) |
| [0040](0040-jedna-nawigacja.md) | Jedna nawigacja: `MENU` jako wspólne źródło belki i kafli; strona główna bez belki, podstrony bez kafli, belka w pięciu rozwijanych grupach | przyjęta (2026-12-10) |
| [0041](0041-ego-jako-typ-strony.md) | E.G.O jako typ strony: osobne karty `content/ego/`, archiwum `…-ego.md`, szkielet `Opis`/`Kwestie`, brama dosłowności i rząd E.G.O w pasku Grzesznika | przyjęta (2026-12-12) |
| [0042](0042-cechy-przeciwnikow-jako-kontekst.md) | Cechy przeciwników jako dane kontekstowe, bez etykiet i filtrów | przyjęta (2026-12-20) |
| [0043](0043-scena-etapu-w-rozdziale-zestawienia.md) | Scena etapu zestawienia wybierana jest w rozdziale nazwanym w archiwum | przyjęta (2026-12-28) |
| [0044](0044-etap-bez-fabuly-w-epizodzie-trwajacym.md) | Etap bez fabuły w epizodzie trwającym działa po przejściu etapu | zastąpiona przez 0045 |
| [0045](0045-epizod-usuniety-jednostka-rozdzial.md) | Epizod nie jest jednostką fabularną: sceny leżą bezpośrednio w rozdziale | przyjęta (2026-12-30) |
| [0046](0046-etapy-rozdzialu-na-podstronie.md) | Etapy i walki rozdziału na osobnej podstronie, zestawione z archiwów; scena bez walk | przyjęta (2026-12-31) |
