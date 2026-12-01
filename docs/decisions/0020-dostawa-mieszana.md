# 0020. Dostawa mieszana: jeden plik na misję, rozdzielany na archiwa według treści sekcji

Status: przyjęta (2026-11-28); uzupełniona 2026-11-28 — granicą bloku jest też znacznik `--- NAZWA ---` (LC_1_2) oraz powtórzony nagłówek etapu (LC_1_3); nagłówek `## Katalog …` zaczyna sekcję Tożsamości (LC_1_5, ADR 0022); uzupełniona 2026-11-30 — samotne `---` jako granica miękka i etap domyślny dostawy bez nagłówka etapu (LC_1_11b, p. 8)

## Kontekst

ADR 0016 zakładał, że wskazówki do walki przychodzą „osobnym plikiem (np. `LC_0_1_wskazowki.txt`) albo po znaczniku `*— Wskazówki —*`”. ADR 0019 opisywał zestawienia przeciwników jako plik `LC_dodatek_<zakres>.txt`. Właściciel wyjaśnił jednak (2026-11-28), że nie będzie nadawał plikom szczególnych nazw. Dostawa to zwykle jeden plik na misję, np. `LC_3_5.txt`, a w nim różne sekcje: fabuła, tutoriale, piosenki, przeciwnicy i inne.

Dotychczasowe dostawy (LC_0_3, LC_0_4, dodatek 0-2–0-4) mają powtarzalną budowę. Fabuła idzie na początku (`### Etap N · Tytuł`, czasem pod nagłówkiem `# Limbus Company — <rozdział>`). Po niej następują bloki z nagłówkiem pierwszego stopnia `# Limbus Company — <rodzaj>` („Teksty z misji (tutorial bojowy)”, „Akta Grzeszników (…)”, „Prolog — deploymenty misji”) albo nagłówkiem `## Piosenka: <tytuł>` z wierszem metadanych `*(plik `BgmLyrics/…`)*`. Ręczny podział tych dostaw dał archiwa 006–011.

## Decyzja

1. **Nazwa pliku dostawy nic nie znaczy.** Rodzaj materiału rozpoznajemy po treści sekcji, nigdy po nazwie pliku. Nazwy z ADR 0016 p. 1 i z kontekstu ADR 0019 to tylko przykłady historyczne.
2. **Granice sekcji:** każdy nagłówek pierwszego stopnia (`# …`) i każdy nagłówek `## Piosenka: …` zaczyna nową sekcję. Wszystko przed pierwszą granicą to pierwsza sekcja. Nową sekcję zaczyna też nagłówek etapu (`## Etap N · …` / `### Etap N · …`), który w bieżącej sekcji już padł. Tak zbudowana jest dostawa LC_1_3: fabuła, przeciwnicy i wskazówki, każdy blok pod tym samym `### Etap 1-3 · Pokład autobusu`, bez nagłówków pierwszego stopnia. Różne etapy w jednym bloku (np. zestawienie przeciwników 0-2–0-4) nie dzielą go.
3. **Rozpoznanie rodzaju** (`rozpoznajRodzajSekcji` w `src/lcdb/dostawa.js`), w tej kolejności:
   - `## Piosenka: …` → `piosenka` (ADR 0018);
   - nagłówek `# …` ze słowami „tutorial”, „Teksty z misji” albo „wskazówki” → `wskazowki` (ADR 0016);
   - nagłówek ze słowem „deployment” albo „przeciwnicy”, albo w treści nagłówki `##### Umiejętność:` → `przeciwnicy` (ADR 0019);
   - nagłówek ze słowem „Akta” → `akta` (ADR 0017);
   - w treści kwestie `**Postać:**` albo znaczniki `*— Przed walką —*` / `*— Po walce —*` → `fabula`;
   - bez kwestii i bez narracji `> …`, za to z poleceniami sterowania („naciśnij”, „kliknij”, „dotknij”, „dotknięcie”, „przeciągnij”) albo słownictwem interfejsu („przycisk…”, „ekran…”) → `wskazowki` (blok wskazówek bez nagłówka: LC_1_3, a w LC_1_4 objaśnienie ustawień ekranu walki bez żadnego polecenia);
   - wszystko inne → `nieznany`.
4. **Sekcja nieznana zatrzymuje zapis.** Nie zgadujemy. Nowy rodzaj materiału, np. osiągnięcia, opisy przedmiotów czy logi, wymaga decyzji i nowego ADR, tak jak piosenka (0018) i przeciwnicy (0019). Dopiero potem dopisujemy regułę do `rozpoznajRodzajSekcji`.
5. **Narzędzie:** `npm run dostawa -- /tmp/lc/<plik>` wypisuje plan. Pokazuje sekcje z numerami wierszy, rodzaj, etapy i proponowaną nazwę archiwum `RRRR-MM-DD-NNN-<slug>[-<rodzaj>].md` z kolejnym numerem. Sekcje, które już leżą w archiwum, oznacza jako „już zarchiwizowane”. Opcja `--zapisz` zapisuje archiwa i nigdy nie nadpisuje istniejących. Opcja `--rozdzial <slug>` jest potrzebna, gdy misja otwiera nowy rozdział. Domyślnie narzędzie bierze rozdział ostatniej rozegranej sceny.
6. **Dosłowność:** sekcja trafia do archiwum bez zmian. Usuwamy tylko znaki `\r`, BOM oraz puste wiersze na początku i końcu. Test silnika skleja istniejące archiwa 004, 008–011 w jedną dostawę z końcami linii Windows i sprawdza, czy podział oddaje je dosłownie i z właściwymi nazwami.
8. **Dostawa bez nagłówka etapu (LC_1_11b, uzupełnienie 2026-11-30).** Misja bywa dzielona na dwie dostawy. Druga część (LC_1_11b) zaczyna się od razu od `*— Po walce —*`, a zestawienie przeciwników otwiera `**Spotkanie 2**`. Żaden blok nie ma nagłówka `### Etap N · …` ani `# …`, a fabułę od przeciwników oddziela tylko samotna linia `---`.
   - **Granica miękka:** samotne `---` dzieli dostawę tylko wtedy, gdy bloki po obu stronach są różnego rodzaju (`rozpoznajRodzajSekcji`). Kreska między dwoma kawałkami fabuły, przeciwników czy wskazówek niczego nie dzieli i zostaje w archiwum dosłownie. Dotąd `---` stało wyłącznie na brzegach bloków, więc wcześniejsze dostawy dzielą się tak samo (narzędzie oznacza LC_1_8–LC_1_11a jako „już zarchiwizowane”).
   - **Etap domyślny:** sekcja fabuły, przeciwników albo wskazówek bez własnego nagłówka dziedziczy etap poprzedniej sekcji z nagłówkiem (jak wskazówki LC_1_9). Gdy w całej dostawie nie ma żadnego nagłówka etapu, bierze etap ostatniej rozegranej sceny (`numer_sceny` bez litery, np. `1-11c` → `1-11`) albo wartość opcji `--etap N-M`. Sekcja dostaje flagę `etapyOdziedziczone`, a nazwę z etapem (`…-etap-1-11.md`, `…-etap-1-11-przeciwnicy.md`).
   - **Archiwum zostaje dosłowne:** nie dopisujemy brakującego nagłówka. Przeciwnicy spod nagłówka `####` bez etapu trafiają do etapu bez numeru, a jego numer czyta się z nazwy archiwum (`etapZNazwyArchiwum`). Brama granicy fabuły (ADR 0019 p. 5) działa więc nadal. Archiwum przeciwników bez nagłówka i bez etapu w nazwie zatrzymuje build.
9. **Pusty znacznik (LC_1_11d, uzupełnienie 2026-12-01).** W LC_1_11d znacznik `--- IDs ---` stoi sam, tuż nad nagłówkiem `# Limbus Company — Ishmael: Identity`. Bez treści dawał osobną sekcję `nieznany` i zatrzymywał zapis. Znacznik, po którym w tej samej sekcji nic nie stoi, a dalej jest jeszcze jakaś sekcja, to tylko etykieta następnego bloku. `rozdzielDostawe` go pomija. Wierszy dostawy nie usuwamy ręcznie. Znacznik na samym końcu dostawy wciąż jest sekcją nieznaną (p. 4). Test w `test/silnik.test.js` sprawdza oba przypadki.
10. **Warianty przeciwników w nagłówkach (LC_1_11e, uzupełnienie 2026-12-01).** Zestawienie Canto I wprowadziło nagłówki w postaci `#### Zbir-rachmistrz (wariant 2)` — ten sam przeciwnik w innej odmianie statystyk, opisany osobno. `(wariant N)` to etykieta odmiany, nie część nazwy: `rozbierzPrzeciwnikow` obcina ją z `p.nazwa`, więc karty, brama nazw (ADR 0019 p. 4) i brama kart (ADR 0026) operują na nazwie bazowej, a wystąpienia wariantów scalają się w jednym etapie. Krotność ciosu `(×N)` po nazwie umiejętności obcina się tak samo jak dotąd (p. 6 poprzednich uzupełnień — UMIEJETNOSC_RE). Test: `test/silnik.test.js`.
7. **Granica fabuły bez zmian:** dostawa może obejmować tylko rozegrany zakres (AGENTS.md, ADR 0008). Plan pokazuje etapy każdej sekcji, a build zatrzymuje zestawienie przeciwników z etapem bez rozegranej sceny (ADR 0019 p. 5).

## Konsekwencje

- Właściciel wysyła dostawy pod dowolną nazwą. Sesja zaczyna od `npm run dostawa`, zamiast dzielić plik ręcznie.
- Rodzaje archiwów i ich zasady (ADR 0016–0019) pozostają bez zmian. Zmienia się tylko sposób rozpoznania, skąd pochodzi materiał.
- Każdy nowy rodzaj sekcji jest widoczny od razu (`nieznany`, kod wyjścia 2), a nie ląduje po cichu w fabule.
