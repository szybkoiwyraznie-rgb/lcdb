# 0040. Jedna nawigacja: belka na podstronach, kafle na stronie głównej

Status: przyjęta (2026-12-10)

## Kontekst

Kronika miała dwie nawigacje o różnych zestawach. Górna belka niosła 13 pozycji (`Chronologia`, `Rozdziały`, `Grzesznicy`, `Wątki`, `Postacie`, `Frakcje`, `Przeciwnicy`, `Anomalie`, `Dzielnice`, `Miejsca`, `Konteksty`, `Pojęcia`, `Interpretacje`), a strona główna — 15 kafli z czterema działami, których belka nie miała (`Epizody`, `Sceny`, `Tożsamości`, dodatkowo `Interpretacje` jako osobny kafel). Ten sam dział bywał więc dostępny z jednego miejsca, a z drugiego nie, zależnie od tego, gdzie stał czytelnik.

Właściciel polecił uporządkować to bez dublowania (2026-12-10): **oba miejsca mają mieć ten sam zestaw linków — sumę obu dotychczasowych — a strona główna nie ma belki, tylko kafle; podstrony nie mają kafli, tylko belkę.**

## Decyzja

1. **Jedno źródło prawdy: `MENU` w `render.js`.** Każda pozycja niesie `href`, `etykieta`, `klucz` (podświetlenie w belce), `typ` (liczba na kaflu, klasa CSS), `opis` (podpis kafla) i `grupa` (rozwijane menu w belce). Z tej listy powstaje i belka, i kafle — nie da się ich rozjechać, bo nie ma drugiej listy.
2. **Zestaw jest sumą obu dawnych: 17 działów.** Płaska lista w kolejności czytania: szkielet opowieści (Chronologia, Rozdziały, Epizody, Sceny, Wątki), ludzie i organizacje (Grzesznicy, Tożsamości, Postacie, Frakcje), zagrożenia (Przeciwnicy, Anomalie), świat (Dzielnice, Miejsca, Konteksty, Pojęcia), odczytania (Interpretacje, Motywy).
3. **Strona główna nie ma górnej belki.** Skrypt ustawia `hidden` na kontenerze nagłówka i nie wstawia do niego nawigacji. Widok główny to hero, kafle, dziennik i sekcje.
4. **Podstrony nie mają kafli działów.** Mają wyłącznie belkę. Kafle to element strony głównej, nie komponent wielokrotnego użytku.
5. **Belka grupuje pozycje w pięć rozwijanych menu** (`Opowieść`, `Ludzie`, `Zagrożenia`, `Świat`, `Odczytania`). Powód jest policzalny: 17 płaskich linków to około 1800 px przy dostępnych 1240 px, więc belka zawijałaby się do dwóch–trzech linii i zjadała pół ekranu, zwłaszcza na telefonie. Grupa otwiera się klikiem, najechaniem (`@media (hover: hover)`) i fokusem klawiatury (`:focus-within`), a grupa zawierająca bieżącą stronę jest wyróżniona.
6. **Funkcje belki nie giną ze strony głównej.** Przełącznik motywu i odsyłacz do szukania przenoszą się do stopki, która stoi na każdej stronie; na stronie głównej formularz szukania jest dodatkowo w hero. Przełącznik działa przez `data-przelacznik-motywu`, bo w dokumencie są teraz dwa takie przyciski i `id` nie może się powtarzać.
7. **Liczba na kaflu mówi, ile jest pozycji w dziale.** Dla działów bez własnych kart liczy się to, co kafla dotyczy: Chronologia — opowiedziane sceny, Motywy — liczba motywów, Interpretacje — liczba odczytań, Postacie — bez Grzeszników (mają własny dział, ADR 0023).

## Konsekwencje

- Nowy dział dodaje się w jednym miejscu (`MENU`), a pojawia się i w belce (w swojej grupie), i w kaflach — bez ryzyka, że jedno miejsce zostanie zapomniane.
- Test `każda pozycja MENU oraz każdy kafel strony głównej prowadzi do żywego widoku` porównuje zbiory: kafle muszą być dokładnie równe `MENU`, bez dubli i bez braków.
- Test `strona główna nie ma górnej belki, a podstrony mają tylko belkę` pilnuje liczby pozycji, braku dubli i tego, że skrypt ukrywa belkę na widoku głównym.
- Menu ma teraz 17 pozycji zamiast 13 — działów `Epizody`, `Sceny`, `Tożsamości` i `Motywy` nie trzeba już szukać po omacku.
