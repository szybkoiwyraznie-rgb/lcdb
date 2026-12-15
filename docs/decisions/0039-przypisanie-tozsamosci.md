# 0039. Przypisanie Tożsamości: moment wejścia do gry jako pole i filtr

Status: przyjęta (2026-12-10)

## Kontekst

Katalog Tożsamości podaje przy każdej z nich, kiedy weszła do gry: `Standard` dla podstawy dostępnej od początku albo nazwa sezonu z numerem — `Season 1: Orientation`, `Season 2: Reminiscence [Special Attendance Check Event]`, `Season 3: Bon Voyage`.

Do tej pory ta informacja nie miała gdzie mieszkać. Karty Tożsamości niosą trzy kategorie danych (ADR 0038): ciosy i nazwy, odzywki i fabułę Tożsamości. Przypisanie nie jest żadną z nich — nie mówi nic o charakterze Tożsamości ani o jej historii, tylko o tym, **kiedy gracz mógł ją pierwszy raz zobaczyć**. Właściciel poprosił o nowy filtr listy Tożsamości, który pozwoli przeglądać katalog po momencie wejścia, i zapowiedział, że każda nowa Tożsamość będzie tę informację zawierać (2026-12-10).

## Decyzja

1. **Nowe pole `przypisanie`** na karcie `tozsamosc`, wymagane jak `grzesznik`, `kolejnosc` i `zapis`. Puste albo brakujące zatrzymuje build.
2. **Wartość jest dosłowna, nie znormalizowana.** Pole trzyma to, co podaje katalog, znak w znak — `Standard` pisany wielką literą, sezony jako `Season N: Nazwa`, także z dopiskiem w nawiasach kwadratowych (`[Special Attendance Check Event]`). Nie skracamy, nie tłumaczymy i nie rozbijamy na osobne pola `sezon` i `nazwa`: nazwy sezonów są nazwami własnymi, a tłumaczenie ich na polski zacierałoby różnicę między sezonem a dodatkiem.
3. **Filtr „Przypisanie"** na liście Tożsamości, obok filtra „Organizacja". Oba działają niezależnie i łączą się w zapytaniu (`#/tozsamosci?przypisanie=Standard&frakcje=stowarzyszenie-seven`).
4. **Kolejność na pasku filtra jest chronologiczna:** `Standard` pierwszy (podstawa, dostępna od początku), potem sezony po numerze, na końcu wszystko inne alfabetycznie. Alfabetyczna kolejność stawiałaby `Standard` między sezonami, co czyta się gorzej niż porządek wejścia.
5. **Przypisanie widać na karcie i na stronie.** Kafelek listy dokłada je do metryki (pod Grzesznikiem), a nagłówek strony Tożsamości — obok etykiety „Tożsamość" i imienia Grzesznika. Strona Tożsamości nie ma tabeli metryki (`renderTozsamosc` buduje nagłówek i boksy), więc pole idzie do `meta` nagłówka.
6. **Pole nie wchodzi do prozy kart.** Przypisanie jest daną meta o grze, nie o świecie (ADR 0012). Nie piszemy o nim w `## Opis`, `## Słowa` ani `## Historia` — stoi wyłącznie we frontmatterze i w metryce interfejsu.

## Konsekwencje

- Uzupełniono 26 kart: 19 `Standard`, 5 `Season 1: Orientation`, 1 `Season 2: Reminiscence [Special Attendance Check Event]`, 1 `Season 3: Bon Voyage`.
- Nowa Tożsamość bez `przypisanie` nie przejdzie buildu, więc przy każdej kolejnej dostawie trzeba je podać razem z `grzesznik`, `kolejnosc` i `zapis`.
- Test `lista Tożsamości filtruje się wg przypisania` pilnuje, że każda Tożsamość deklaruje przypisanie, że filtr zwraca właściwe karty i że łączy się z filtrem organizacji.
- Brama języka (ADR 0012) nie zakazuje `Standard` ani `Season N` — to nazwy własne katalogu, nie żargon mechaniki.

## Wyjątek z 2026-12-12 — dwa wydarzenia sezonu 2

Na życzenie właściciela w kartach i filtrach obowiązują dwa spolszczenia punktu 2:

- `Season 2: Reminiscence [Special Attendance Check Event]` → `Season 2: Reminiscence [Specjalne Wydarzenie Listy Obecności]`;
- `Season 2: Reminiscence [S.E.A]` → `Season 2: Reminiscence [M.O.R.Z.E.]`.

Archiwa pozostają dosłowne. Kontrola przypisania i obsługa dawnych odsyłaczy korzystają z tej samej reguły `nazwaPrzypisania`. Pozostałe nazwy nie zmieniają się.
