# 0030. Boks hipotezy podaje własne pytanie

Status: przyjęta (2026-12-02)

## Kontekst

Hipoteza bywa nazwana wszędzie wokół — na stronie głównej w sekcji *Otwarte interpretacje*, w przekrojowym widoku `#/hipotezy`, w listach bocznych scen i encji — ale sam fioletowy boks pokazywał wyłącznie etykietę pochodzenia, plakietkę pewności i uzasadnienie. Czytelnik skaczący kotwicą `#hip-…` widział treść bez pytania, które ta treść waży; nazwa była dostępna w każdym miejscu poza miejscem, w którym leżała hipoteza.

## Decyzja

1. Każdy blok `{{model pewnosc=NN pytanie="…"}}` renderuje `pytanie=` jako nagłówek `<h4>` w wierszu plakietek boksu (wzorzec `.naglowek-fragmentu`) — boks zawsze przedstawia, co opisuje.
2. `pytanie=` jest obowiązkowe dla interpretacji (`{{model pewnosc=…}}` bez nazwy zatrzymuje build) i przysługuje wyłącznie tej warstwie — na innych pochodzeniach jest błędem.
3. Nazwa w boksie jest tym samym tekstem, który pokazują strona główna, `#/hipotezy` i listy boczne: jedno źródło prawdy, atrybut `pytanie=`.

## Konsekwencje

- Skacząc do `#hip-…` z dowolnej listy, czytelnik od razu widzi pytanie, nie samą treść uzasadnienia.
- Treść pytań wchodzi do indeksu wyszukiwarki razem z tekstem boksu.
- Autor hipotezy dostaje bramę wymuszającą nazwę — interpretacja bez pytania nie przejdzie audytu.
