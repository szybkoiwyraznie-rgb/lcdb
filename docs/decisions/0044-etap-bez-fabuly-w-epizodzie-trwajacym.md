# 0044. Etap bez fabuły w epizodzie trwającym działa po przejściu etapu

Status: przyjęta (2026-12-29)

## Kontekst

Uzupełnienie ADR 0019 (LC_2_10-11) pozwala etapowi bez dialogu obejść się bez sceny, gdy epizod tego samego rozdziału deklaruje go w `etapy_bez_fabuly` — ale deklaracja działała wyłącznie przy `status: rozegrane`.

Przy dostawie Intervallo II (etapy 4–6) etap 5 „Pora zbierać złom!” przyszedł wyłącznie jako zestawienie przeciwników, w środku epizodu Łachy złomu, który trwa dalej (`status: w-toku`). Dialog dla etapu 5 nigdy nie nadejdzie, a sceny 4 i 6 epizodu są już rozegrane — mimo to fallback nie przypinał starć do epizodu ani rozdziału, więc nowy przeciwnik etapu lądował w grupie „Poza rozdziałami” na liście Przeciwników, a deklaracja na epizodzie trwającym byłaby martwa.

## Decyzja

1. W `starciaZZestawien` i `sprawdzGranicePrzeciwnikow` deklaracja `etapy_bez_fabuly` działa także na epizodzie `w-toku`, gdy epizod ma już scenę o numerze wyższym niż deklarowany etap (w bramce granicy: scenę rozegraną, czyli objętą `postep.ostatnia_scena`). Opowieść świadomie przeszła ten etap bez dialogu.
2. Dla epizodu `rozegrane` obowiązuje dotychczasowa zasada bez zmian, a deklaracja etapu, który ma własną scenę, nadal jest zabroniona (ADR 0037).
3. Numer etapu porównuje się po parach `[główny, poboczny]` (`5`, `2-11`, `2-14`), zgodnie z numeracją `numer_sceny`.

## Konsekwencje

- Etap bez dialogu w środku trwającego epizodu przypina starcia do epizodu i rozdziału od razu, bez czekania na zamknięcie epizodu; `postep.ostatnia_scena` zostaje na ostatniej scenie z dialogiem.
- Deklaracji nadal nie wolno wpisywać „na zapas”: epizod trwający potrzebuje sceny po etapie, więc zestawienie wyprzedzające fabułę dalej zatrzymuje bramkę granicy.
- Regresję trzyma test w `test/silnik.test.js` (przypadek pozytywny z późniejszą sceną i negatywny bez niej).
