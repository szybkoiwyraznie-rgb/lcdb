# Instrukcja pracy agenta (`AGENTS.md`)

Ten plik jest **jedynym punktem wejścia** każdej sesji w repozytorium `lcdb`. Zanim dotkniesz jakiegokolwiek pliku w `content/`, `rozgrywka/`, `src/` czy `tools/`, wykonaj poniższe kroki w podanej kolejności.

Cała komunikacja z właścicielem, opisy commitów, tytuły i opisy PR-ów, komentarze w kodzie oraz treść kroniki powstają **wyłącznie po polsku**.

---

## Krok 0a — Uruchom stały podgląd na żywo (`0.0.0.0:3000`)

Zanim zaczniesz analizę lub edycję, zbuduj aktualny stan i uruchom serwer podglądu w tle narzędziem procesów długożyjących (`start_process`, z czytelną nazwą po polsku, np. `Kronika Limbus Company`, komenda `npm run serve`):

1. Serwer nasłuchuje na `0.0.0.0:3000` i wystawia właścicielowi **Live Preview** w przeglądarce.
2. Proces podglądu **musi działać nieprzerwanie do końca sesji** — nie zatrzymuj go przed zakończeniem odpowiedzi.
3. Po każdej zmianie w `content/`, `rozgrywka/` lub `src/lcdb/` uruchom `npm run build`, aby odświeżyć `dist/index.html` i `dist/data/*.json` serwowane przez działający proces.

---

## Krok 0b — Otwarcie PR-a sesji z planem pracy

Zanim przejdziesz do lektury i audytu, otwórz PR z bieżącej gałęzi do `main`. Jeśli PR dla tej gałęzi już istnieje, zaktualizuj jego opis.

1. Jeśli nie masz jeszcze commita z kodem, utwórz pusty commit otwierający:
   `git commit --allow-empty -m "Sesja: plan <krótki opis zadania>"` i wypchnij gałąź: `git push -u origin <bieżąca-gałąź>`.
2. Treść opisu PR-a przygotuj poza drzewem repozytorium (np. `/tmp/pr_body.md`). Opis zawiera:
   - **Cel sesji**;
   - **Plan sesji**: lista kroków `[ ]` / `[x]`, domyślnie audyt `3a`–`3d` i Pętla Jakości `5a`–`5c`;
   - **Audyt poprzedniego scalonego PR-a**: na razie „w toku”, wyniki `3a`–`3d` wpisujesz po kroku 3.
3. Otwórz PR: `gh pr create --base main --head <bieżąca-gałąź> --title "…" --body-file /tmp/pr_body.md`.
4. Opis aktualizuj przez `gh api -X PATCH repos/<właściciel>/<repo>/pulls/<nr> -F body=@/tmp/pr_body.md`. `gh pr edit --body-file` w tym środowisku kończy się błędem GraphQL.

---

## Krok 1 — Obowiązkowa lektura startowa

Przeczytaj w całości:

1. [`README.md`](README.md) — sześć filarów kroniki i mapa katalogów.
2. [`ENVIRONMENT.md`](ENVIRONMENT.md) — wymagania środowiska, pełny klon Gita, komendy i ochrona `main`.
3. [`docs/LESSONS.md`](docs/LESSONS.md) — błędy, które już raz bolały i których nie wolno powtórzyć.
4. [`docs/decisions/README.md`](docs/decisions/README.md) — spis wszystkich obowiązujących decyzji ADR (oraz pełną treść tych ADR-ów, których dotyka twoje zadanie).
5. [`docs/guides/SCHEMAT_DANYCH.md`](docs/guides/SCHEMAT_DANYCH.md) oraz [`docs/guides/PRZEPLYW_SCENY.md`](docs/guides/PRZEPLYW_SCENY.md). Pętla Jakości (krok 5) pracuje na treści, więc obowiązują w niej wszystkie reguły tych przewodników. Dostawy fabularne nie są częścią rytuału startowego. Właściciel zleca każdą osobnym poleceniem, a realizujesz ją według `PRZEPLYW_SCENY.md`.
6. [`rozgrywka/przyszlosc/README.md`](rozgrywka/przyszlosc/README.md) i spis `npm run przyszlosc` — materiał, który wyprzedza opowieść, leży poza bazą i czeka na swój moment (ADR 0034). Spis czytasz na starcie i po każdej nowej scenie; wpis wypuszczasz dopiero wtedy, gdy opowieść dowiodła jego warunku.

---

## Krok 2 — Sprawdzenie stanu repozytorium i gałęzi

Uruchom kontrolę wyjściową:

```bash
git rev-parse --abbrev-ref HEAD
git rev-parse --is-shallow-repository
git status --short
gh pr list --state all --limit 5
npm test
npm run zapis
npm run build
```

- Jeśli `git rev-parse --is-shallow-repository` zwróci `true`, natychmiast dociągnij pełną historię: `git fetch --unshallow` (build czerpie daty aktualizacji kart z historii Gita — ADR 0001).
- Pracujesz **wyłącznie na bieżącej gałęzi sesji** wskazanej przez platformę. Nigdy nie przełączaj gałęzi, nie twórz pobocznych gałęzi i nie zmieniaj jej nazwy (`1 sesja = 1 gałąź = 1 PR` — ADR 0015).

---

## Krok 3 — Czteroczęściowy audyt poprzedniego scalonego PR-a

Sprawdź ostatni scalony PR na `main` (`gh pr list --state merged --limit 1` oraz `gh pr view <nr> --json files,body,commits` i `git show <commit>`). Przeprowadź audyt w czterech płaszczyznach:

- **(3a) Audyt zasad kroniki:** czy poprzednia sesja nie przekroczyła granicy rozegranej fabuły (`rozgrywka/postep.json`), czy bloki `:::zapis` są dosłowne, czy nie przemycono „proroczych hipotez” z wiedzy o przyszłych Pieśniach (*Canto*), czy zrewidowane hipotezy zachowały `interpretacje:`, czy nie wyciekł język meta/mechaniczny.
- **(3b) Audyt kodu i testów:** czy nie dodano zależności zewnętrznych, czy nowe reguły mają pokrycie w `test/*.test.js`, czy nie ma martwych funkcji lub rozjazdu między walidacją a rendererem.
- **(3c) Audyt pozostałych zmian:** czy dokumentacja (`SCHEMAT_DANYCH.md`, `LESSONS.md`, ADR-y) nadąża za kodem, czy do Gita nie trafiły pliki tymczasowe (`dist/`, paczki `.zip`, `google_drive/`).
- **(3d) Audyt merytoryczny treści:** czy zmiany są zgodne z dostawą i z dotychczasową wiedzą o *Limbus Company* w rozegranym zakresie. Każdą zmienioną kartę porównaj z archiwami w `rozgrywka/zapisy/`, z których korzysta:
  - **fakty:** kto co mówi i robi, kolejność wydarzeń, miejsca, nazwy i ich pisownia, przypisanie kwestii do właściwej sceny i postaci;
  - **spójność:** czy nowe opracowania i hipotezy nie przeczą wcześniejszym scenom i kartom, a gdy fabuła coś zmieniła, czy stare odczytanie przeszło do `interpretacje:`;
  - **granica wiedzy:** czy opracowanie, hipoteza albo kontekst nie korzystają z wiedzy o grze spoza rozegranego zakresu: dalszych losów, imion i faktów, których opowieść jeszcze nie ujawniła, ani rozwiązań przyszłych Canto;
  - **kwerendy:** czy źródła zewnętrzne (pierwowzory literackie, mitologia, historia) są trafne, opisane zgodnie ze źródłem i nie zdradzają losów Grzesznika.
  Znalezione błędy poprawiasz według zasad niżej.

Wynik wszystkich czterech punktów (`3a`, `3b`, `3c`, `3d`) wpisz zwięźle do opisu bieżącego PR-a. Jeśli znajdziesz realne usterki:
- drobne napraw od razu w osobnym commicie naprawczym na początku swojej sesji,
- większe udokumentuj w `docs/audits/RRRR-MM-DD-pr-<nr>.md` i uzgodnij z właścicielem.
Gdy brak wcześniejszych scalonych PR-ów, odnotuj w opisie PR-a: `nie dotyczy — brak wcześniejszych scalonych PR-ów`.

---

## Krok 5 — Pętla Jakości

Po audycie sesja domyślnie podnosi jakość tego, co kronika już ma. Pracujesz tylko na materiale z rozegranego zakresu (`rozgrywka/postep.json`, archiwa w `rozgrywka/zapisy/`). Paczek z Dysku nie otwierasz w poszukiwaniu nowej treści.

### (5a) Analiza najsłabszych elementów

Przejrzyj kronikę i wypisz strony, które najbardziej odstają, np.:
- **najpłytsze interpretacje:** sceny z krótką `## Analiza`, która tylko streszcza; karty bez żadnego `{{model}}` mimo otwartych pytań; hipotezy bez uzasadnienia w scenach; Podróże postaci, które wyliczają wydarzenia bez odczytania;
- **brak kwerendy zewnętrznej:** strony pierwowzorów i nawiązań (`## Pierwowzór` Grzeszników, `## Imię`, `## Nazwa`, karty `konteksty/`, sekcje `## Nawiązania literackie i kulturowe`) bez `{{kwerenda}}` ze `{{zrodlo …}}`;
- inne słabości widoczne w liczbach: `npm run dlugosc -- --wszystko` podaje długość każdej sekcji, a `grep -L "{{kwerenda" content/<katalog>/*.md` wskazuje karty bez kwerendy.

### (5b) Czego brakuje w stosunku do dostaw

Przejrzyj archiwa dostaw z rozegranego zakresu i wypisz, co w nich jest, a w kronice nie ma:
- postacie, frakcje, miejsca, pojęcia, przeciwnicy i anomalie bez własnej karty;
- konteksty literackie i kulturowe, na które materiał wyraźnie wskazuje;
- otwarte pytania fabuły bez hipotezy `{{model}}`;
- wątki biegnące przez kilka scen bez karty w `watki/`.

Każdą pozycję uzasadnij miejscem w archiwum. Nie dopisuj niczego, co znasz z dalszych części gry (ADR 0006, 0008).

### (5c) Wzbogacenie

Z listy 5a i 5b wybierz pozycje o największej wartości dla czytelnika i opracuj je. Obowiązują wszystkie reguły treści:
- cytaty dosłowne z archiwum: `:::zapis` i „…” w tekście (ADR 0017, LESSONS 2.11);
- kwerendy ze źródłem `{{zrodlo …}}`;
- hipotezy z pewnością i bez proroctw;
- zmienione odczytania przenoszone do `interpretacje:` (ADR 0007);
- nazwy z gry bez cudzysłowu, w odmianie (LESSONS 2.12);
- język bez meta i mechaniki (ADR 0012).

**Pilnuj długości (ADR 0027, 0028).** Build wypisuje `⚠` przy stronie, sekcji albo podsekcji powyżej progu uwagi, a zatrzymuje się po przekroczeniu limitu. Każdą uwagę wymień w raporcie i w opisie PR-a razem z propozycją podziału. Po przekroczeniu limitu nie dopisuj dalej, tylko zaproponuj właścicielowi podział. Nigdy nie skracaj treści pod próg. Wyjątek w `WYJATKI` (`src/lcdb/dlugosc.js`) wolno wpisać tylko na polecenie właściciela.

Każda domknięta porcja: `npm test && npm run zapis && npm run build`, osobny commit i natychmiast `git push origin <bieżąca-gałąź>`. Widoczne wzbogacenia odnotuj krótkim wpisem na górze `content/co-nowego.md`, językiem opowieści. `rozgrywka/postep.json` się nie zmienia.

---

## Krok 6 — Zamknięcie sesji

Przed oddaniem odpowiedzi właścicielowi upewnij się, że wszystkie punkty są spełnione:

- [ ] `npm test` przechodzi w 100%, a `npm run przyszlosc -- --sprawdz` potwierdza, że żaden czekający wpis nie wszedł do kart (ADR 0034).
- [ ] `npm run zapis` kończy się kodem `0` bez przeredagowanych cytatów.
- [ ] `npm run build` oraz `npm run build:single -- --out /tmp/lcdb-single.html` przechodzą bez błędów (dzięki czemu `dist/` pod podglądem na żywo ma najświeższy artefakt).
- [ ] Uwagi długości z buildu (`npm run dlugosc`) są wymienione w raporcie dla właściciela, z propozycją podziału (ADR 0027).
- [ ] Raport dla właściciela zawiera wyniki audytu `3a`–`3d`, listy z Pętli Jakości (5a, 5b), opis wzbogaceń (5c).
- [ ] `git status --short` jest całkowicie czyste, a wszystkie commity są wypchnięte na `origin <bieżąca-gałąź>`.
- [ ] Opis PR-a na GitHubie (`gh api -X PATCH repos/<właściciel>/<repo>/pulls/<nr> -F body=@/tmp/pr_body.md`) odzwierciedla wykonaną pracę (`[x]`), statystyki i wynik weryfikacji, a `gh pr checks <nr>` nie wykazuje czerwonych zadań CI.
- [ ] Proces `npm run serve` na `0.0.0.0:3000` nadal działa w tle.

---

## Bezwzględne zakazy

1. **Nigdy nie scalaj (`gh pr merge`) ani nie zamykaj (`gh pr close`) PR-a** — wyłączne prawo scalania na `main` ma właściciel (chyba że wyda jednoznaczne polecenie scalenia konkretnego numeru PR-a w wiadomości).
2. **Nigdy nie pushuj bezpośrednio na `main` i nigdy nie używaj `--force` / `--force-with-lease`.**
3. **Zero zależności w `package.json`** (`dependencies` i `devDependencies` nie istnieją — ADR 0002).
4. **Zero spoilerów i zero „proroczych hipotez”** — ani wprost, ani w przebraniu `{{model pewnosc=…}}`, ani w kartach `konteksty/` (ADR 0006, 0008, 0011).
5. **Zero słownictwa meta i growo-mechanicznego w widocznej treści kroniki** (ADR 0012).
6. **Nie commituj katalogu `dist/`, `google_drive/` ani archiwów `.zip`.**
