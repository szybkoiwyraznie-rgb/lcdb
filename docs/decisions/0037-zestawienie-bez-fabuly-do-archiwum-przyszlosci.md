# 0037. Brak fabuły w dostawie to deklaracja, nie brak wiedzy: deployment wchodzi do bazy w całości

Status: przyjęta (2026-12-08)

> **Adnotacja (ADR 0045):** deklaracja `etapy_bez_fabuly` wiąże się z rozdziałem, nie z epizodem.

## Kontekst

Dostawa LC_3_11-12 przyniosła zestawienie przeciwników do dwóch etapów (3-11 i 3-12) i fabułę tylko do 3-11. Sesja odczytała to jako „fabuła etapu 3-12 jeszcze nadejdzie” i odłożyła etap do archiwum przyszłości (ADR 0034), a kartę nowego przeciwnika wstrzymała. **Właściciel sprostował (2026-12-08):** *„jeśli przesyłam ci deployment sceny, ale nie przesyłam fabuły to znaczy, że ta scena nie ma fabuły”*. Decyzja sesji była więc błędna na poziomie odczytu dostawy: brak dialogu w pliku nie jest zapowiedzią późniejszego dialogu, tylko informacją, że tej fazy w grze nie ma i nie będzie.

Do tej pory ten przypadek obsługiwał ADR 0019 p. 6 (etap zapisany w `etapy_bez_fabuly` epizodu). Nie mówił jednak, co z **treścią** deploymentu takiego etapu: czy wolno z niego korzystać, czy tylko odnotować, że etap istnieje. W efekcie sesja wolała odłożyć materiał „na później”, niż użyć go bez fabuły.

## Decyzja

1. **Brak fabuły jest deklaracją.** Deployment (zestawienie przeciwników, katalog Tożsamości, tabele walki) bez towarzyszącego bloku fabuły znaczy: **ta faza nie ma fabuły**. Nie czekamy na nią, nie odkładamy jej do archiwum przyszłości i nie piszemy, że „jeszcze nadejdzie”.
2. **Deklaracja na epizodzie.** Etap trafia do `etapy_bez_fabuly` rozegranego epizodu tego rozdziału (ADR 0019 p. 6) — tak jak etap 3-12 w `gniazdo-k-corp`.
3. **Treść deploymentu jest w pełni używalna.** Nazwy przeciwników, ich umiejętności, pasywki i liczebność wchodzą do bazy bez czekania na scenę: karta przeciwnika z sekcją `### <rozdział>` w `## Starcia`, akapit w `## Przeciwnicy` karty epizodu i wzmianka na karcie frakcji — z zaznaczeniem, że etap rozgrywa się wyłącznie jako walka. Deployment jest pełnoprawnym źródłem, nie zapowiedzią.
4. **Bramy bez wyjątków.** `sprawdzGranicePrzeciwnikow` (ADR 0008, 0019), `starciaZZestawien` i `sprawdzKartyPrzeciwnikow` (ADR 0026) przechodzą na tym układzie bez zmian w kodzie: deklaracja daje rozdział i epizód, karta daje tytuł, a lista Przeciwników grupuje po rozdziale.
5. **Narzędzie wskazuje deklaracje.** `npm run dostawa` wypisuje po rozpakowaniu dostawy każdy etap zestawienia, dla którego nie ma sceny: `✓ etapy 3-12 → dopisz do etapy_bez_fabuly epizodu „gniazdo-k-corp”`. Etap już obsłużony (zarchiwizowane zestawienie z tym etapem) i etap z deklaracją nie wracają w kolejnych dostawach. Wykrywanie siedzi w `etapyBezFabuli` (`src/lcdb/dostawa.js`), a test w `test/silnik.test.js` pilnuje wszystkich przypadków. Fabuła **z tej samej dostawy** liczy się nawet wtedy, gdy scena nie ma jeszcze karty — bez tego LC_3_13-14 zgłosiła fałszywie etapy 3-13 i 3-14, bo karty sceny jeszcze nie było.
6. **Archiwum przyszłości dotyczy tylko materiału fabularnego.** `rozgrywka/przyszlosc/` zostaje dla treści, które wyprzedzają opowieść w **czasie** (notatki Dantego o miejscach, do których wyprawa nie doszła — ADR 0034). Deploymentu tam nie odkładamy, bo nie ma czego wypuszczać: jego moment to etap bez fabuły, a nie późniejsza scena.

## Konsekwencje

- Materiał z etapu bez fabuły nie czeka w zawieszeniu i nie znika — od razu opisuje świat, walkę i hierarchię wroga.
- Znika klasa błędu z LC_3_11-12: „etap bez sceny potraktowany jak etap z przyszłości”, która kosztowała nas wpis w archiwum przyszłości i wstrzymaną kartę.
- Cena: karta przeciwnika z etapu bez fabuły nie ma sceny, do której można odesłać — jej `## Starcia` mówi wprost, że walka jest wszystkim, co o etapie wiadomo, zamiast udawać fabułę.

## Odesłania

- ADR 0008, 0019 (p. 6), 0026 — obowiązują bez zmian; ta decyzja mówi, jak czytać dostawę, a nie jak zmieniać bramy.
- ADR 0034 — zakres zawężony do materiału fabularnego (p. 6 wyżej).
- `docs/guides/PRZEPLYW_SCENY.md` krok 1 (zestawienia przeciwników) i krok 7, `rozgrywka/README.md`, `docs/LESSONS.md` 2.31.
