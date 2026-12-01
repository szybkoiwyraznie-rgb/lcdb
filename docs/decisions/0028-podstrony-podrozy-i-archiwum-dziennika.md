# 0028. Podróż postaci na podstronach rozdziałów, dziennik z archiwum

Status: przyjęta (2026-12-01)

## Kontekst

Pierwszy raport strażnika długości (ADR 0027) zgłosił dwie uwagi: `gregor › Podróż › Canto I` (8 548 znaków, 4,7 str.) i `co-nowego` (22 922 znaków, 12,7 str.). Blisko progu były też Podróże Yuri i Dantego w Canto I. Obie struktury rosną z każdą dostawą: każda scena dopisuje akapit do Podróży postaci, które w niej występują (ADR 0023, 0024), a każda odsłona dopisuje wpis do dziennika (ADR 0014). Właściciel zatwierdził (2026-12-01, „wdrażaj”) oba podziały zaproponowane w raporcie, od razu dla wszystkich postaci.

## Decyzja

1. **Podróż na podstronach.** Treść `## Podróż` w `content/postacie/<slug>.md` się nie zmienia: dalej ma podsekcje `### <oznaczenie rozdziału>` (ADR 0023, 0024). Zmienia się sposób wyświetlania:
   - **karta postaci** pokazuje w boksie „Podróż” spis rozdziałów. Przy każdym jest oznaczenie (odsyłacz do podstrony), tytuł rozdziału, zajawka (pierwszy akapit przycięty do 360 znaków na granicy zdania albo słowa), odsyłacz „Cała Podróż: Canto I →” z liczbą akapitów i zwinięta lista scen z udziałem;
   - **podstrona** `#/postac/<slug>/<slug-rozdziału>` pokazuje całą Podróż w tym rozdziale, listę scen, odsyłacze do poprzedniego i następnego rozdziału i powrót do karty. Grzesznik ma na niej swój pasek (ADR 0023), a w menu podświetla się dział „Grzesznicy”;
   - rozdział ze scenami, ale bez podsekcji w Podróży, stoi na karcie bez odsyłacza. Jego podstrona pokazuje tylko listę scen.

   Podział robi `src/lcdb/podroz.js` (`podzielPodroz`, `zajawkaPodrozy`). Zajawka jest wyliczana, nie pisana: autor nie musi utrzymywać dwóch wersji tekstu.
2. **Hipotezy z Podróży prowadzą na podstronę.** Build zapisuje przy hipotezie spod `## Podróż / ### <oznaczenie>` pole `podstrona` ze slugiem rozdziału (`podstronaPodrozy`). Odsyłacze z listy interpretacji, ze strony głównej i z bocznej listy karty prowadzą wtedy pod `#/postac/<slug>/<rozdział>#<kotwica>`.
3. **Dziennik z archiwum.** `content/co-nowego.md` zostaje jednym plikiem, z najnowszym wpisem na górze (PRZEPLYW_SCENY). Build dzieli go na wpisy `## RRRR-MM-DD — …` (`src/lcdb/dziennik.js`):
   - **strona `#/co-nowego`** pokazuje 5 najnowszych wpisów (`NAJNOWSZYCH`) i spis archiwum z zakresem dat i tytułami wpisów;
   - **archiwum** `#/co-nowego/archiwum/<n>` składa się z części po 8 wpisów (`WPISOW_NA_CZESC`), numerowanych od najstarszej. Część 1 zaczyna się od pierwszego wpisu dziennika. Numer raz nadanej pełnej części się nie zmienia. Wpis, który spada ze strony głównej dziennika, trafia do najnowszej, niepełnej części;
   - `data/co-nowego.json` ma kształt `{najnowszeHtml, liczbaWpisow, archiwum: [{numer, zakres, liczba, tytuly, html}]}`. Skrót na stronie głównej (`coNowegoHtml`) się nie zmienia.

   Archiwum dzielimy według liczby wpisów, a nie według Canto ani miesięcy. Canto I ma już 14 wpisów, a dostawy przychodzą po kilka dziennie, więc taki podział dałby części bardzo nierównej długości.
4. **Pomiar długości idzie za podziałem** (zmiana ADR 0027):
   - Podróż postaci w jednym rozdziale to osobna strona `slug › Podróż › <oznaczenie>` (rodzaj `podroz`, próg jak dla sceny: uwaga 14 400, limit 21 600 znaków). Czyta się ją za jednym razem, jak scenę;
   - na karcie postaci boks „Podróż” liczy się jako wstęp, oznaczenia i zajawki;
   - `co-nowego` to strona najnowszych wpisów, a każda część archiwum jest mierzona osobno (`co-nowego › Archiwum <n>`, progi dziennika).

## Konsekwencje

- Po wdrożeniu (2026-12-01) build nie zgłasza żadnej uwagi. Najdłuższa podstrona Podróży, `gregor › Podróż › Canto I`, zajmuje 40% limitu (4,7 str.).
- Nowa scena dopisuje się do `### <rozdział>` w Podróży jak dotąd. Gdy wraz z nowym Canto przybędzie rozdział, karta dostanie kolejną pozycję spisu, a postać kolejną podstronę. Nic nie trzeba dopisywać ręcznie.
- Gdy podstrona Podróży przekroczy próg uwagi, kolejnym krokiem będzie podział rozdziału według etapów. Wymaga to osobnej decyzji właściciela.
- Trasy: `#/postac/<slug>/<slug-rozdziału>` (nazwa widoku `podroz`) i `#/co-nowego/archiwum/<n>` (`co-nowego-archiwum`). Trzeci segment przyjmuje tylko typ `postac`. Dla innych typów i nieznanego rozdziału zwracamy 404.
