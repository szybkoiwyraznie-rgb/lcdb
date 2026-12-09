# 0034. Archiwum przyszłości: materiał wyprzedzający opowieść poza bazą, z procedurą przeglądu

Status: przyjęta (2026-12-07)

## Kontekst

Dostawa LC_3_4-5 przyniosła „Notatki Dantego” z wpisami datowanymi na 984.5.29 — o Peryferiach i Wielkim Jeziorze, czyli o rzeczach, do których opowieść w rozegranym zakresie jeszcze nie doszła. ADR 0021 p. 8 kazał takie wpisy po prostu pominąć: „Notatki, które przychodzą z dostawą przed swoim miejscem w opowieści, nie są archiwizowane. Blok wycofany przez właściciela nie zostawia śladu ani w archiwum, ani na kartach.” Właściciel (2026-12-07) zmienił tę zasadę: materiał ma być zachowany, żeby nie trzeba było go później odtwarzać, ale **nie wolno go cytować w bazie**, dopóki opowieść tam nie dojdzie. Ma też istnieć miejsce w repozytorium, którego nie widzi strona, i procedura, po której kolejna sesja rozpoznaje, że czas już nadszedł.

Pominięcie zostawiało jeszcze jeden problem: `npm run zapis` liczy pokrycie wierszy archiwum notatek, więc niewykorzystany wpis blokował bramę albo kusił, żeby wcisnąć go na kartę „na zapas”. Archiwum przyszłości rozwiązuje oba kłopoty naraz, bo taki wpis wychodzi z archiwum objętego pokryciem.

## Decyzja

1. **Miejsce.** Katalog `rozgrywka/przyszlosc/` — poza `content/` i poza `rozgrywka/zapisy/`. Build i strona go nie czytają (ADR 0001: `dist/` powstaje tylko z `content/`, `rozgrywka/zapisy/`, `rozgrywka/postep.json` i `content/co-nowego.md`), więc nic stamtąd nie trafia do podglądu ani do `build:single`.
2. **Jednostka.** Jeden wpis = jedno hasło notatek (albo jedna inna porcja materiału), plik `NNN-<slug>.md` z frontmatterem: `typ: przyszlosc`, `wpis` (liczba), `haslo`, `zrodlo` (ścieżka archiwum, z którego wpis pochodzi), `data_w_opowiesci` (data wpisu, np. `"984.5.29"`), `powod` (dlaczego jeszcze nie wolno), `warunek` (co w opowieści musi się wydarzyć, żeby wypuścić), `stan` (`czeka` albo `wypuszczone`), `utworzono`, a po wypuszczeniu `karta` (slug karty, na której wpis stanął) i `wypuszczono`.
3. **Treść.** W sekcji `## Zapis` wpis stoi **dosłownie** — te same wiersze, które przyszły w dostawie. Wolno dopisać `## Notatka` z jednym–dwoma zdaniami dla przyszłej sesji: czego wpis dotyczy i czego nie wolno z niego wywnioskować.
4. **Wyprowadzka z archiwum.** Wpis przyszłościowy wycinamy z pliku `…-notatki.md` w `rozgrywka/zapisy/` i przenosimy tu w całości. Archiwum notatek zostaje dosłowne w zakresie, który do opowieści należy, a `npm run zapis` nie żąda pokrycia tego, co i tak nie może stanąć na karcie.
5. **Zakaz w bazie.** Wpis w stanie `czeka` nie może pojawić się w `content/` — ani w `:::zapis`, ani w prozie, ani jako nazwa hasła czy hipoteza. Pilnuje tego `npm run przyszlosc` (każdy wiersz wpisu porównany z treścią wszystkich kart) i test `test/przyszlosc.test.js`.
6. **Procedura przeglądu** (`npm run przyszlosc` + lektura):
   - start sesji i każda dostawa: sesja czyta spis wpisów (`npm run przyszlosc` wypisuje tabelę `wpis / hasło / stan / warunek`);
   - po każdej nowej scenie pyta o każdy wpis `czeka`: czy opowieść dotarła już do jego `warunku`;
   - gdy dotarła: wpis wchodzi na właściwą kartę w `## W notatkach Dantego` (dosłownie, ADR 0021), a plik dostaje `stan: wypuszczone`, `karta:` i `wypuszczono:` — plik zostaje w archiwum jako ślad;
   - gdy nie dotarła: nic się nie zmienia, wpis czeka dalej.
7. **Wypuszczenie to zdarzenie fabuły, nie techniczne.** Wpis wypuszczamy wtedy, gdy scena albo archiwum dowodzi, że opowieść jest już w tym miejscu (postać mówi o Peryferiach, wyprawa rusza na Wielkie Jezioro). Sama data w notatkach nie wystarcza, bo Dante zapisuje z wyprzedzeniem.

## Konsekwencje

- Materiał z przyszłości nie ginie i nie blokuje bram; leży w jednym miejscu, z jawnym warunkiem wypuszczenia.
- Archiwum przyszłości rośnie i jest przeglądane co sesję; `npm run przyszlosc` jest jedynym miejscem, w którym wolno ten tekst wypisać.
- `docs/guides/PRZEPLYW_SCENY.md` krok 1 i `rozgrywka/README.md` opisują wyprowadzkę wpisów; `AGENTS.md` nakazuje lekturę spisu przy starcie.
- ADR 0021 p. 8 traci moc w części „nie są archiwizowane” — zastępuje go ta decyzja; reszta ADR 0021 (pokrycie, miejsce cytatu, pierwszeństwo fabuły) obowiązuje bez zmian.

## Uzupełnienie (2026-12-09, LC_3_15)

Notatki jednej dostawy mogą należeć do dwóch miejsc naraz. Wpis rozdziela się wtedy **na wierszu**: część, która opisuje rzeczy widoczne w rozegranej opowieści, zostaje w `rozgrywka/zapisy/…-notatki.md` i wolno ją cytować na karcie; reszta — zwłaszcza to, o czym Dante pisze „nie wiem, czy powinienem to zapisywać” — przenosi się w całości tutaj, z `warunek` i `stan: czeka`. Kryterium jest wiedza bohaterów, nie data wpisu ani hasło: zapiski o pociskach HP i ampułkach idą na kartę K Corp., a zapiski o Płaczącym Czymś i Zaperyferiach zostają w archiwum przyszłości (LESSONS 2.32).
