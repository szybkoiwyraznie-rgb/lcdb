# 0035. Próg karty dla nazwanej organizacji: dwa niezależne źródła albo pole relacji

Status: przyjęta (2026-12-08)

## Kontekst

Kronika nazywa w prozie dziesiątki organizacji, których nigdy nie pokazuje w scenie. Do tej pory decyzja „czy założyć kartę” była uznaniowa: Stowarzyszenie Seven dostało kartę przy okazji Tożsamości Ryōshū, a Stowarzyszenie Zwei — mimo że weszło do kroniki tą samą drogą (historia Tożsamości Sinclaira) i ma tyle samo materiału — zostało bez strony przez kilka dostaw. Właściciel zauważył to przy LC_3_10 i polecił domknąć wszystkie luki naraz (Zwei, Hana, Kciuk, Nagel und Hammer).

Problem jest realny, a nie estetyczny: nazwa bez karty nie ma relacji, więc nie wchodzi do grafu i nie trafia do kwerendy powiązań (ADR 0033). Karta `pojecia/skrzydla` pisała wprost „piąta nazwa nie ma jeszcze własnej karty”, choć od tygodni wskazywały na nią dwie inne karty. Z drugiej strony karta tworzona z jednego zdania zamienia kronikę w spis haseł bez treści — a `docs/audits/2026-12-07-audyt-petla-2-7.md` słusznie odmówił karty dla *Gry śmierci*.

## Decyzja

1. **Nazwana organizacja (stowarzyszenie, biuro, syndykat, Skrzydło, oddział, związek) dostaje własną kartę `content/frakcje/<slug>.md`, gdy spełnia co najmniej jeden z warunków:**
   - ma własne fakty w **dwóch niezależnych źródłach** — np. hasło encyklopedii plus historia Tożsamości, albo dwie różne sceny;
   - występuje w **polu relacji** innej karty (`frakcje`, `postacie`, `pojecia`) — wtedy bez karty zostaje martwy link albo zgubiona krawędź grafu.
2. **Źródłem nie jest** pojedyncza wzmianka w cudzej prozie ani jedno zdanie dialogu. Taka organizacja zostaje **sekcją `##` na karcie nadrzędnej** (np. oddział na karcie firmy) z odsyłaczem do miejsca, w którym pada.
3. **Karta nie wymaga sceny.** Wystarczy materiał z encyklopedii, Akt, Notatek Dantego albo Opowieści Tożsamości (ADR 0013, 0022) — ale karta musi powiedzieć, **skąd** wie: sekcja `## W Światach Lustrzanych`, `## W notatkach Dantego` albo zdanie „opowieść nie pokazała dotąd nikogo z tej organizacji”.
4. **Karta mówi też, czego nie wiadomo.** Każda organizacja bez sceny dostaje akapit granicy wiedzy („nie wiadomo, w którym Gnieździe siedzi, czym jest jego Osobliwość”), a nie domysł przebrany za fakt.
5. **Wpięcie jest częścią karty.** Zakładając kartę organizacji, dopisz linki w kartach, które już o niej mówią (pojęcie nadrzędne, frakcja-matka, karty Tożsamości). Martwy wikilink i„nazwa bez karty” to ten sam błąd z dwóch stron.
6. **Slug sprawdzaj przed założeniem** (`ls content/*/`) — jedna przestrzeń nazw dla wszystkich typów (LESSONS 2.19).

## Konsekwencje

- Domknięte karty: `stowarzyszenie-zwei`, `stowarzyszenie-hana`, `kciuk`, `nagel-und-hammer`, `r-corp`.
- `n-corp` traci monopol na Inkwizytorów: sekcja `## Inkwizytorzy` zostaje jako widok od strony Skrzydła, ale szczegóły (hierarchia Młotów, rozkazy, pancerze) przenoszą się na kartę `nagel-und-hammer`.
- H Corp. pozostaje bez karty: jedno wspomnienie o udziałowcu w anegdocie Hong Lu nie spełnia progu — mieszka na karcie `limbus-company` i w scenie `kontrola`.
- Klub Znamienitych Fikserów pozostaje bez karty (jedna wzmianka), zgodnie z punktem 2.
- Krok 4 `docs/guides/PRZEPLYW_SCENY.md` dostaje odesłanie do tego progu, żeby przy kolejnej dostawie nie trzeba było wracać do uznaniowości.
