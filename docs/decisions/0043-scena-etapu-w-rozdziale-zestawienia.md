# 0043. Scena etapu zestawienia wybierana jest w rozdziale nazwanym w archiwum

Status: przyjęta (2026-12-28)

> **Adnotacja (ADR 0045):** scena etapu wskazuje rozdział polem `rozdzial`; epizod jako pośrednik usunięty.

## Kontekst

Numery etapów powtarzają się między rozdziałami: Intervallo I i Intervallo II mają etapy 1, 2, … (w grze każdy rozdział numeruje etapy od początku).

Silnik budujący `starcia` z zestawień przeciwników (`starciaZZestawien`) dopasowywał etap do sceny wyłącznie po numerze `numer_sceny` i brał pierwszą pasującą scenę z całej kroniki. Przy dostawie Intervallo II (etapy 1–2) scena numer „2” z nowej dostawy przejęła etap 2 zestawień Intervallo I: ochroniarze punktu kontrolnego K Corp. zaczęli „walczyć” w Intervallo II, a ich karty przestały przechodzić bramę podsekcji `### <rozdział>` w `## Starcia` (ADR 0026).

Nazwa każdego archiwum zestawienia niesie jednak slug rozdziału (np. `…-intervallo-ii-m-o-r-z-e-etap-2-przeciwnicy.md`), a istniejący fallback `etapy_bez_fabuly` już z niej korzysta (ADR 0019, uzupełnienie LC_2_10-11).

## Decyzja

1. Przy dopasowaniu sceny etapu z zestawienia silnik najpierw zawęża kandydatury do scen, których epizod należy do rozdziału nazwanego w ścieżce archiwum (slug rozdziału jako osobny token ścieżki).
2. Gdy ścieżka nazywa rozdział, a żadna scena tego rozdziału numeru etapu nie ma, dopasowanie zwraca `null` i działa dotychczasowy fallback `etapy_bez_fabuly` — bez łapania sceny innego rozdziału o tym samym numerze.
3. Gdy ścieżka nie nazywa żadnego znanego rozdziału (historyczne nazwy archiwów), obowiązuje dotychczasowe dopasowanie globalne po numerze.

## Konsekwencje

- Rozdziały o powtarzalnych numerach etapów (kolejne Intervallo, Minis) nie kolidują w grafie starć; sceny mogą nosić numery „1”, „2”, … jak w Intervallo I.
- Nie wolno obchodzić kolizji deklaracją `etapy_bez_fabuly` przy etapie, który ma fabułę — pole znaczy wyłącznie etap bez dialogu (ADR 0037).
- Regresję trzyma test w `test/silnik.test.js` (kolizja numerów etapów między rozdziałami oraz przypadek bez sceny w nazwanym rozdziale).

## Uzupełnienie 2026-12-31 — etap nie jest sceną (ADR 0046)

Zestawienie przeciwników nie wskazuje już sceny: walki etapu idą na podstronę etapów rozdziału, a scena nie niesie walk. Przypisanie etapu do sceny służy tylko do łączenia etapu z rozdziałem (`starciaZZestawien`).
