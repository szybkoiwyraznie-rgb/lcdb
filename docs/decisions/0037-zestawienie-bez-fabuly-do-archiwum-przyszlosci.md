# 0037. Zestawienie bez fabuły zostaje w archiwum przyszłości, nie w archiwum walki

Status: przyjęta (2026-12-08)

## Kontekst

Dostawa LC_3_11-12 przyniosła fabułę tylko do etapu 3-11, a zestawienie przeciwników do dwóch etapów: 3-11 i 3-12. Plik `2026-12-08-142-…-etapy-3-11-3-12-przeciwnicy.md` jest więc dwoisty — pierwsza połowa opisuje walkę, która już się rozegrała, druga („Inkwizytorzy 3”) walkę, do której opowieść jeszcze nie doszła.

Archiwum przeciwników objęte jest bramami ADR 0008 i 0019: każdy etap zestawienia musi mieć rozegraną scenę albo jawną deklarację `etapy_bez_fabuly`, a każda nazwa przeciwnika musi paść na karcie i mieć `### <rozdział>` w `## Starcia`. Wycięcie etapu 3-12 z pliku, żeby bramy przeszły, łamie ADR 0025 (pełne zestawienie zastępuje cząstkowe — archiwum ma zostać dosłowne) i ADR 0034 (materiał, który wyprzedza opowieść, ma być zachowany, nie wyrzucony). Wpisanie etapu 3-12 do `etapy_bez_fabuly` też nie wchodzi w grę: ta deklaracja znaczy „etap nie ma fabuły”, a nie „fabuła jeszcze nie przyszła”.

## Decyzja

1. **Jednostka.** Etap zestawienia, którego scena jeszcze nie istnieje i który nie jest zadeklarowany jako `etapy_bez_fabuly`, trafia w całości — z tabelami, opisami i pasywkami — do `rozgrywka/przyszlosc/NNN-<slug>.md` (ADR 0034 p. 2 i 3), pod hasłem `Etap X-Y · <nazwa etapu>`.
2. **Archiwum zostaje dosłowne w swoim zakresie.** Plik w `rozgrywka/zapisy/` zawiera dokładnie te etapy, do których opowieść doszła — nic nie jest zmieniane ani streszczane, tylko zakres się kończy. Nagłówek archiwum i jego numeracja nie zmieniają się.
3. **Karty przeciwników bez sceny nie powstają.** Przeciwnik, który występuje wyłącznie w oczekującym etapie, nie dostaje karty, dopóki scena się nie rozegra — inaczej karta nie miałaby `starcia[].rozdzial` i lista Przeciwników (ADR 0031) pokazałaby grupę „Poza rozdziałami”, a nazwa stopnia weszłaby do bazy bez pokrycia w opowieści.
4. **Nazwy przenoszą się razem z walką.** Kiedy dostawa przyniesie scenę etapu, wpis wypuszczamy zgodnie z ADR 0034 p. 6–7: dosłowny tekst wraca do pliku w `rozgrywka/zapisy/`, karty powstają, `starcia` wypełniają się z zestawienia, a plik w archiwum przyszłości dostaje `stan: wypuszczone` i `karta:`.
5. **Bramy działają bez wyjątku.** `npm run build`, `npm run zapis` i `npm run przyszlosc -- --sprawdz` przechodzą na tym układzie bez nowych wyjątków w kodzie: plik w `rozgrywka/przyszlosc/` nie jest czytany przez build, a archiwum walki zawiera wyłącznie etapy rozegrane.

## Konsekwencje

- Dostawa, która przynosi zestawienie szersze niż fabuła, nie zmusza do wyboru między „bramy czerwone” a „materiał wyrzucony”.
- Archiwum przyszłości obejmuje teraz także walkę, nie tylko notatki Dantego — `npm run przyszlosc` pokazuje w tabeli, którego etapu brakuje i czego trzeba, żeby go wypuścić.
- Cena: przez jedną lub kilka dostaw karty przeciwników trzeciej fali nie istnieją, choć ich nazwy są już znane. To stan przejściowy i widoczny w tabeli archiwum, a nie luka w bazie.

## Odesłania

- `docs/guides/PRZEPLYW_SCENY.md` — krok o zestawieniach przeciwników odsyła tutaj.
- ADR 0008, 0019, 0025, 0031, 0034 — obowiązują bez zmian; ta decyzja opisuje przypadek, w którym wchodzą naraz.
