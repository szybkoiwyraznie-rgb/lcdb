# Audyt po Canto IV — Etap 6: Kontrola końcowa

**Wynik: inwentarz przeliczony i zestawiony z Etapem 0; wszystkie kwerendy rundy kompletne (kod 0); braków wzmianki zero; bramki zielone; CI zielone.** Audyt po Canto IV (Etapy 0–6 roadmapy `docs/plans/2026-12-28-audyt-po-canto-iv.md`) zamknięty bez ruszania granicy fabuły (`rozgrywka/postep.json` nadal `gdzies-w-gniezdzie-k-corp`) i bez dodawania kart — liczba kart jest identyczna jak na starcie.

## Zestawienie z inwentarzem Etapu 0

| pozycja | Etap 0 | stan końcowy | komentarz |
|---|---:|---:|---|
| karty łącznie | 669 | **669** | wg typów identycznie: scena 182, przeciwnik 90, tozsamosc 69, postac 50, pojecie 47, frakcja 45, epizod 38, ego 36, anomalia 34, kontekst 22, miejsce 22, watek 18, dzielnica 9, rozdzial 7; loader widzi 669 stron |
| hipotezy `{{model pewnosc=…}}` | 313 | **314** | 313 oryginalnych zweryfikowanych w Etapie 4 (3 rewizje, 310 bez zmian, 0 wycofań); +1 nowa w Etapie 5 (`samjo` 70%) |
| bloki `{{model}}` bez pewności | 145 | **146** | +1 blok w sekcji Imię Dongranga (Etap 5); jeden blok kontekstu Złotej Gałęzi zaktualizowany w Etapie 4.12 |
| Tożsamości | 69 (57 z historią, 12 domyślnych) | **69 bez zmian** | bramka `zapis` pilnuje Historii i Słowa (69/69) |
| dzienniki Anomalii | 28/34 (26 własnych + 2 współdzielone; 6 bez) | **bez zmian** | Etap 3: archiwa sześciu Anomalii bez dziennika nie zawierają niewykorzystanej prozy obserwacyjnej |
| dzienniki przeciwników | 3 | **bez zmian** | autorstwa zweryfikowane w Etapie 3 |
| sekcje Nazwa/Imię — anomalie | 24 (13 z kwerendą) | **24 (13)** | pozostałe 11 to polskie nazwy opisowe z sekcjami `{{opracowanie}}` (Etap 5, tura A) |
| sekcje Nazwa — ego | 6/36 (wszystkie z kwerendą) | **10/36 (wszystkie z kwerendą)** | +4 w Etapie 5 (`galaz-drzewa-poznania`, `to-pathos-mathos`, `kraina-zludzen`, `la-sangre-de-sancho`) |
| sekcje Imię — postacie | 16 (13 z kwerendą) | **18 (16)** | +Dongrang, +Samjo; bez kwerendy celowo: `bezlitosna-poborczyni-podatkow` (epitet samoopisowy) i `mieszkaniec-dystryktu-25` (opowieść nie zna imienia) |
| sekcje Nazwa — przeciwnicy | 43 (0 z kwerendą) | **43 (0)** | polskie epitety opisowe; jedyne obce słowo (mariachi) dostało kwerendę na karcie frakcji `los-mariachis` |
| sekcje Nazwa — frakcje | 6 (5 z kwerendą) | **7 (7)** | kwerenda Koła dopisana w Etapie 5; +`los-mariachis` |
| sekcje Nazwa — miejsca | 3 (1 z kwerendą) | **3 (2)** | kwerenda Mephistophelesa dopisana; Bar u Eunbong bez (Eunbong wyjaśnione sceną) |
| archiwa zapisu | 329 | **329** | `npm run zapis`: 486 kontroli ✓, 0 ✗, kod 0 |

## Kwerendy rundy (ADR 0033, `--sprawdz` kod 0, przeliczone na HEAD)

| plik | węzły | wynik |
|---|---:|---|
| `…-kwerenda-audyt-po-canto-iv-1a.md` | 88 | kompletna |
| `…-kwerenda-audyt-po-canto-iv-1.md` | 106 | kompletna |
| `…-kwerenda-audyt-po-canto-iv-14-16.md` | 60 | kompletna (narzędzie odnotowuje 1 checkbox poza bieżącym domknięciem sieci — nadgorliwy, bez wpływu na kompletność) |
| `…-kwerenda-audyt-po-canto-iv-3.md` | 6 | kompletna |
| `…-kwerenda-audyt-po-canto-iv-4.md` | 58 | kompletna |
| `…-kwerenda-audyt-po-canto-iv-5.md` | 85 | kompletna |

(Charakterystykę pełnej kwerendy PR #21 — 403/403 — zostawia bez zmian raport `docs/audits/2026-12-28-pr-21.md`; Etap 2 świadomie bez kwerendy, bo bez edycji treści.)

## Kontrola braków wzmianki (ADR 0036, skan całego katalogu)

Na 669 stronach loadera: **braki wzmianki o członkach frakcji: 0; braki wzmianki o powiązaniach z pól `frakcja/frakcje/dzielnica/dzielnice/siedziba`: 0** (funkcje `czlonkowieBezWzmianki`/`powiazaniaBezWzmianki` z `src/lcdb/kwerenda.js`).

## Bramki

- `npm test` — **109/109** (pełny przebieg; testów 109, porażek 0).
- `npm run zapis` — **kod 0** (486 ✓, 0 ✗, 329 archiwów).
- `npm run build` i `npm run build:single` — bez błędów (182 sceny, 50 postaci, **12 755 powiązań**; powłoka 772,6 KB, całość 2 838,9 KB).
- `npm run przyszlosc -- --sprawdz` — **czysty** (żaden czekający wpis: 2, 3, 7, 8 — nie pada w kartach; wypuszczone 1, 4, 6, 9).
- `npm run dlugosc` — przekroczeń **0**, uwagi **6** (ten sam zbiór co na starcie audytu):
  - `kolo-dziewieciu-we-wspomnieniach` [strona] 17 266 znaków (80% limitu) + sekcja „Treść sceny” 11 649 + podsekcja „???” 7 398;
  - `pak` sekcja „Treść sceny” 11 002 + podsekcja „Sala projekcyjna” 8 640;
  - `sala-projekcyjna` podsekcja „Sala projekcyjna” 7 614.
  
  Propozycja podziału (bez skracania treści, dopiero na polecenie właściciela — ADR 0027/0028): najpierw `kolo-dziewieciu-we-wspomnieniach` (strona jako całość jest najbliżej uwagi), potem podsekcje sal projekcyjnych w `pak` i `sala-projekcyjna`, które opisują tę samą przestrzeń dwukrotnie z różnych scen.
- CI: „Testy i build” dla PR #22 — **pass 2m45s** (commit zamykający Etap 5); commit zamykający Etap 6 zmienia wyłącznie dokumentację (niniejszy raport i roadmapę), a jego CI potwierdzono przed oddaniem sesji (status w opisie PR-a).

## Domknięcie

Raporty rundy: Etap 0 inwentarz, Etapy 1.1–1.6 (dziennik roadmapy + kwerendy 1a/1/14-16), Etap 2 (raport bez edycji treści), Etap 3 (raport + kwerenda), Etap 4 (raport 313 hipotez + kwerenda), Etap 5 (raport tur A–E + kwerenda), niniejszy Etap 6. Dziennik roadmapy i opis PR-a #22 zaktualizowane przy zamknięciu.
