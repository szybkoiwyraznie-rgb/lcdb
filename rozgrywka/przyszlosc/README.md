# Archiwum przyszłości (`rozgrywka/przyszlosc/`)

Miejsce na materiał, który dotarł z dostawą, ale **wyprzedza opowieść** — jak wpisy Notatek Dantego datowane na 984.5.29 o Peryferiach i Wielkim Jeziorze, gdy wyprawa stoi jeszcze na punkcie kontrolnym K Corp. (ADR 0034).

- Ten katalog nie jest czytany przez `npm run build` ani przez podgląd. Nic stąd nie trafia na stronę.
- Wpisów stąd **nie cytujemy** w `content/` — ani w `:::zapis`, ani w prozie, ani w hipotezach — dopóki opowieść do nich nie dojdzie.
- Wpis wypuszczamy, gdy scena albo archiwum dowiedzie, że opowieść już tam jest: wtedy wchodzi dosłownie na kartę w `## W notatkach Dantego` (ADR 0021), a plik dostaje `stan: wypuszczone`.

## Plik wpisu

```yaml
---
typ: przyszlosc
wpis: 1
haslo: Peryferia
zrodlo: rozgrywka/zapisy/2026-12-07-124-canto-iii-unikajacy-notatki.md
data_w_opowiesci: "984.5.29"
powod: "Wyprawa nie wyszła jeszcze z Miasta i nie stanęła na Peryferiach."
warunek: "Scena albo zapis pokazują Peryferia albo wyprawę poza Miastem."
stan: czeka
utworzono: 2026-12-07
---

## Zapis

(dosłowny wpis, wiersz w wiersz jak w dostawie)
```

Po wypuszczeniu dochodzą `karta: <slug>` i `wypuszczono: RRRR-MM-DD`, a `stan` zmienia się na `wypuszczone`. Plik zostaje — to ślad, skąd wzięła się treść na karcie.

## Przegląd

```bash
npm run przyszlosc            # spis wpisów i kontrola: czy któryś nie wyciekł do content/
npm run przyszlosc -- --sprawdz
```

Spis czytamy na starcie sesji i po każdej nowej scenie (ADR 0034 p. 6).
