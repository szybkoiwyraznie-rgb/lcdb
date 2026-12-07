# Audyt jakości — Canto II, etapy 2-1–2-5

**Zakres:** archiwa 055–066, z uwzględnieniem scen, zestawień przeciwników, czterech dostaw Tożsamości LCB oraz kart encji bezpośrednio powiązanych z wydarzeniami. Audyt opiera się wyłącznie na plikach w `rozgrywka/zapisy/` i obecnej wiedzy do `ostatnia_scena: kontrola`; granica fabuły nie została przesunięta.

## Werdykt zakresu

W pięciu dostawach fabularnych nie stwierdzono pominiętych kwestii, które wymagałyby nowej sceny ani brakujących kart dla jawnie nazwanych postaci, miejsc, frakcji lub pojęć. Przypisanie archiwów 055, 057, 060, 062 i 065 do sześciu scen 2-1–2-5 jest spójne z podziałem wydarzeń i sprawdzane przez `npm run zapis`. Zestawienia przeciwników 058, 063 i 066 są odrębnymi źródłami danych walki; nie dopisują fabuły i są obsługiwane przez istniejące karty epizodów oraz karty przeciwników zgodnie z ADR 0019/0026. Dostawy 056, 059, 061 i 064 odpowiadają kartom LCB Rodion, Sinclaira, Outis i Gregora; nie stanowią dodatkowych scen Canto II.

Weryfikacja potwierdziła szczególnie:

- **055 / 2-1 — „Gniazdo rozpusty”:** napięcie po nieudanej wyprawie, cel w J Corp., reakcję Rodion, zadanie odzyskania Gałęzi z podziemi kasyna i ostrzeżenie Faust o kolejnych grupach znajdują odzwierciedlenie w scenie, wątku Rodion oraz kartach J Corp. i Złotych Gałęzi. Jej reakcja nie jest w kronice przedstawiana jako wiedza o konkretnym, nierozstrzygniętym jeszcze epizodzie z przeszłości.
- **057 / 2-2 — „Punkt zbiórki”:** plan trzech wejść i trzech czwórek, wspólna operacja z LCC oraz rozmowa w lombardzie mają odpowiednie zapisy na scenie i epizodzie. Wycena głowy Dantego pozostaje bez wymyślonej kwoty; obyczaj J Corp. jest opisany w osobnej karcie.
- **060 / 2-3a–b:** plan turnieju, przebrania, środki nasenne i Black Card są rozdzielone od wydarzeń w lombardzie. Faust objaśnia Moc Życzeń oraz pochodzenie zabezpieczeń J Corp.; karta pojęcia i karta frakcji odsyłają do tej sceny. Rodion reaguje na Jurodiwych, a ich hasło i lokalny sposób działania są zapisane na karcie frakcji bez przypisywania niezidentyfikowanym zbirом przynależności.
- **062 / 2-4 — „Zemsta Tingtangowców”:** odwet za guza najmłodszego, zamknięte lombardy i tyrada Outis są odnotowane w scenie, epizodzie, karcie Outis i karcie gangu. Niepewne odczytania jej przechwałek pozostają oznaczone jako hipotezy.
- **065 / 2-5 — „Przebrania za tingtangowców”:** napływ kolejnych ludzi gangu, próba Don Quixote, wskazanie wieży z aut i plan B Saude znajdują odzwierciedlenie w scenie, epizodzie oraz kartach Saude, Effiego i gangu. Nie dopisano identyfikacji pogłoski o „ludzkim zapachu”, której dostawa jeszcze nie wyjaśnia.

## Potwierdzone doprecyzowanie

W analizie sceny „Zaułki mają własne prawa” i opisie gangu Tingtang żądanie zbira wydania „tamtego” było utożsamione wprost z Mocą Życzeń. W źródle 060 obiekt pozostaje nienazwany: Gregor pyta, co to jest, a Faust wyjaśnia technologię J Corp., ale nie mówi, że właśnie ten przedmiot jest Mocy Życzeń. Kolejne dostawy potwierdzają, że gang dysponuje maszyną/Kanistrem związanym z Mocą Życzeń, lecz nie ustalają bezpośrednio, czy jest to przedmiot żądany przez zbira w lombardzie. Dlatego opis zmieniono tak, by zachować tę różnicę i nie zamieniać mocnego skojarzenia w fakt.

Zmiany objęły `content/sceny/zauki-maja-wlasne-prawa.md` i `content/frakcje/gang-tingtang.md`. Bloki `:::zapis` pozostały nietknięte.

## Kwestie otwarte

- Czym dokładnie było „tamto”, którego Tingtangowiec zażądał od właściciela lombardu — źródło 060 nie rozstrzyga.
- Czy żądanie z lombardu miało bezpośredni związek z późniejszym Kanistrem życzeń — na razie istnieje zbieżność tematyczna, nie jawne potwierdzenie.
- Echa literackie i kulturowe wymagają zbiorczego przeglądu etapu 6; sam materiał 055–066 nie uzasadnia dodania nowej karty kontekstu w tym etapie.
- Wstępne hipotezy dotyczące Charon, Hong Lu i planu operacyjnego pozostawiono bez zmiany: nie pojawił się nowy dowód, który zmuszałby do rewizji. Ich wartość i sąsiedztwo hipotez należy ocenić w etapie 7.

## Uwagi długości

Build kończy się poprawnie, bez przekroczeń limitu, lecz powtarza dwie wcześniejsze uwagi ADR 0027 dla `lodowy-zamek`:

- cała strona: **16 320 znaków**, próg uwagi 14 400, limit 21 600;
- podsekcja „Lodowy zamek, w którym śpią sąsiedzi”: **9 174 znaki**, próg uwagi 7 200, limit 10 800.

Nie skracałem tekstu. Propozycja do osobnego przeglądu: sprawdzić, czy materiał z tej podsekcji zawiera odrębne wydarzenie, które można rozdzielić na osobną scenę zgodnie z archiwami; jeśli nie, pozostawić kartę bez sztucznego podziału i nie zmieniać jej wyłącznie dla zejścia poniżej progu.

## Zakres zmian i granice

Nie zmieniano archiwów źródłowych, nazw plików ani `rozgrywka/postep.json`; nie dopisywano treści spoza rozegranej historii. Nie dodano zależności. Nie stwierdzono potrzeby utworzenia nowych kart encji dla tego fragmentu. Kwerenda powiązań ADR 0033 została domknięta na **42 węzłach (42/42)**. Semantyczna kompletność całego Canto II, kwerendy literackie oraz ocena dodatkowych Tożsamości pozostają osobnymi etapami roadmapy.
