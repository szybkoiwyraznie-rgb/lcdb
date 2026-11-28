# 0018. Teksty piosenek: osobne archiwum, w całości zacytowane na kartach encji

Status: przyjęta (2026-11-28)

## Kontekst

Dostawa LC_0_4 zawiera, obok fabuły Etapu 0-4 i wskazówek do walki, blok „Piosenka: Pv” z wierszem metadanych `*(plik `BgmLyrics/BgmLyrics_Pv.json`, 22 wierszy)*` i 22 wersami tekstu. Piosenka towarzyszy opowieści (zaczyna się od słów „Już odjeżdżamy, wrrum-wrrum. Kierunek — piekło”, a etap kończy się odjazdem autobusu), ale:

- nie jest sceną: nie śpiewa jej żadna postać w zapisie i nie ma miejsca ani czasu akcji (ADR 0009);
- nie jest wskazówką do walki: to w całości treść świata, a nie mechanika (ADR 0016);
- nie jest aktami: nie mówi głosem firmy ani o konkretnym Grzeszniku (ADR 0017), więc końcówka `-akta.md` myliłaby przyszłe sesje.

Zasada pokrycia z ADR 0017 (każdy wiersz dosłownie na którejś karcie) pasuje do piosenki idealnie. Zmienia się tylko jedno: wiersz metadanych źródła nie jest tekstem utworu i nie powinien trafiać do kroniki.

## Decyzja

1. **Archiwum:** tekst piosenki zapisujemy dosłownie, razem z nagłówkiem i wierszem metadanych, w osobnym pliku `rozgrywka/zapisy/RRRR-MM-DD-<nr>-<slug>-piosenka.md` (`czyArchiwumPiosenki`). Silnik zna cztery rodzaje archiwów (`rodzajArchiwum`): `fabula`, `akta`, `piosenka` i `wskazowki`.
2. **Nie jest sceną:** scena wskazująca archiwum piosenki w `zapis:` zatrzymuje build (`sprawdzWiernoscSceny`).
3. **Jest w całości na kartach:** każdy wers (poza nagłówkami `#` i wierszem metadanych `*(plik `…`, …)*` — `METADANE_PIOSENKI_RE`) musi być dosłownie zacytowany w bloku `:::zapis` na którejś karcie encji. Pilnuje tego `npm run zapis` (`niepokryteWierszeKart`). Wierność cytatu sprawdza istniejąca brama `sprawdzWiernoscCytatow` (ADR 0017 p. 4).
4. **Gdzie:** domyślnie na karcie epizodu, w którym piosenka się pojawia, w sekcji `## Pieśń …`. Jeśli kiedyś piosenkę zaśpiewa postać w scenie, wers w scenie należy do archiwum fabuły, a karta piosenki pozostaje bez zmian.
5. **Jak piszemy:** cytat w `{{dostawa}}`; pod nim `{{opracowanie}}` zestawia obrazy piosenki tylko z tym, co już się wydarzyło, a domysły (np. czyim głosem mówi piosenka) idą do `{{model pewnosc=…}}`. Tekst piosenki nie jest narratorem: nie wolno z niego wyprowadzać przyszłych zdarzeń (ADR 0006).

## Konsekwencje

- Teksty utworów są w kronice widoczne słowo w słowo, bez sztucznych scen.
- Techniczny wiersz metadanych zostaje w archiwum (nietykalność dostawy), ale nie zaśmieca kart.
- Kod pokrycia akt i piosenek jest wspólny (`niepokryteWierszeKart`), a różnice ogranicza jeden wzorzec.
