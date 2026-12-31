# 0031. Listy Przeciwników i Anomalii grupowane po rozdziałach

Status: przyjęta (2026-12-02)

> **Adnotacja (ADR 0045):** grupowanie po rozdziałach przejęło miejsce grupowania po epizodach, które zostało usunięte.

## Kontekst

Działy Przeciwników i Anomalii (ADR 0026) wyrastały kartę po karcie: najpierw kilku zbirów, potem weterani, wreszcie Tingtangowcy. Lista tych kart rosła jako jedna płaska siatka wielkich boksów alfabetycznie — przy kilkudziesięciu pozycjach przestawała mówić, w której części opowieści kogo spotkaliśmy. Właściciel (2026-12-02) poprosił o grupowanie „po Canto”, a nie o luźną listę.

Dane do grupowania już istnieją: karta przeciwnika albo Anomalii dostaje ze zestawień etapy `starcia[]` z rozdziałem każdego epizodu, w którym stanęła do walki (ADR 0010, 0026). Nie trzeba ani nowych pól frontmattera, ani tagów — wystarczy odczytać to, co relacja już niesie.

## Decyzja

1. **Grupowanie po rozdziałach.** Listy `#/przeciwnicy` i `#/anomalie` dzielą karty na sekcje po rozdziałach opowieści. Kolejność grup wg `numer` rozdziału (Prolog → Canto I → Canto II → …). Nagłówek grupy to link do strony rozdziału (`oznaczenie` + `tytul`) z liczbą kart.
2. **Źródło prawdy: `starcia[].rozdzial`.** Karta walczyła w kilku rozdziałach — pokazuje się w każdym z nich (Bystry zbir: Prolog, Canto I i Canto II). Karta bez przypisanego rozdziału ląduje w ostatniej grupie „Poza rozdziałami”; jeśli grupa jest pusta, nie renderuje się.
3. **Filtry przed grupowaniem.** Pasek filtrów (np. Frakcja) zawęża listę najpierw, potem przeliczane są grupy — filtr i grupowanie nie przeszkadzają sobie. Przy okazji: filtr Frakcji na listach przeciwników wskazuje pole `frakcje` (l. mnoga), w którym karty naprawdę trzymają przynależności — dotychczasowe `frakcja` nie trafiało w żadną kartę i pasek się nie pojawiał.
4. **Poza zakresem.** Grupowanie dotyczy wyłącznie tych dwóch list. Pozostałe listy działają jak dotąd (jedna siatka), a strony kart przeciwników i anomalii nie zmieniają się.

## Konsekwencje

- `renderLista` ma dwa tryby: płaski (domyślny) i grupowany — sterowany zbiorem `GRUPOWANE_PO_ROZDZIALACH`, żeby nowe typy nie dziedziczyły grupowania przez przypadek.
- Test w `test/trasy.test.js` pilnuje kolejności grup, powtórzeń karty w kilku rozdziałach, kompletności pokrycia oraz tego, że pozostałe listy zostają płaskie.
- Tagi `canto-i` / `canto-ii` na kartach pozostają motywami do filtrowania i wyszukiwania — nie są źródłem grupowania (mogą być nieobecne, np. na kartach Anomalii).

## Uzupełnienie 2026-12-31 — etapy na osobnej podstronie (ADR 0046)

Listy na rozdziale zawierają już tylko nazwy przeciwników i Anomalii (linki do kart), bez etapów i scen. Walki etap po etapie są na podstronie `#/rozdzial/<slug>/etapy`, zbudowanej z archiwów przeciwników.
