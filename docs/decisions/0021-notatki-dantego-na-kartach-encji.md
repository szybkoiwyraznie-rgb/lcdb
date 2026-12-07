# 0021. Notatki Dantego: osobne archiwum, w całości zacytowane na kartach haseł

Status: przyjęta (2026-11-28)

## Kontekst

ADR 0013 p. 1 uznał *Notatki Dantego* za pełnoprawne źródło `{{dostawa}}` i `{{opracowanie}}`, ale nie powiedział, jak je archiwizować. W dostawie LC_1_1 pojawiły się po raz pierwszy jako blok `# Limbus Company — Notatki Dantego (encyklopedia świata)`. Mają hasła `## Miasto`, `## Limbus Company`, `## Gniazda`, a pod nimi datowane wpisy `### Zapiski #N - 984.4.20` z punktami pisanymi przez Dantego. Narzędzie `npm run dostawa` (ADR 0020) słusznie oznaczyło ten blok jako `nieznany`.

Po przygotowaniu kart właściciel wycofał ten blok z dostawy LC_1_1. Notatki pojawiają się w fabule dopiero później, więc umieszczenie ich przy etapie 1-1 złamałoby chronologię. Usunięto archiwum notatek i wszystkie wynikające z niego zmiany w kartach. Reguły silnika zostają na moment, w którym notatki naprawdę padną w opowieści.

Notatki to tekst świata, nie mechanika. Mówią głosem Dantego i są przypisane do haseł: miejsc, frakcji, pojęć. Z każdą misją mogą rosnąć o nowe wpisy.

## Decyzja

1. **Rozpoznanie:** sekcja z nagłówkiem `# …` zawierającym słowo „Notatki” ma rodzaj `notatki` (`rozpoznajRodzajSekcji`).
2. **Archiwum:** zapisujemy ją dosłownie w osobnym pliku `rozgrywka/zapisy/RRRR-MM-DD-NNN-<rozdział>-notatki.md` (`czyArchiwumNotatek`, `rodzajArchiwum` → `notatki`).
3. **Nie jest sceną:** scena wskazująca archiwum notatek w `zapis:` zatrzymuje build (`sprawdzWiernoscSceny`).
4. **Pełne pokrycie** (jak akta, ADR 0017): każdy wiersz poza nagłówkami `#` musi być dosłownie zacytowany w `:::zapis` na którejś karcie. Pilnuje tego `npm run zapis`. Wierność cytatów sprawdza `sprawdzWiernoscCytatow`.
5. **Gdzie:** każdy wpis cytujemy na karcie encji, której dotyczy hasło. `## Limbus Company` trafia na [[limbus-company]], `## Gniazda` na [[gniazda]], `## Miasto` na pojęcie [[miasto]]. Gdy hasło nie ma karty, zakładamy ją. Sekcja na karcie nazywa się `## W notatkach Dantego`. Cytat obejmuje nagłówek wpisu (`### Zapiski #N - data`), żeby data została przy treści.
6. **Jak piszemy:** pod cytatem `{{opracowanie}}` ujmuje wpis jako zdanie Dantego („Dante zapisuje, że…”), a nie jako prawdę o świecie. Dante sam zaznacza niepewność („chyba”, „Chyba?”), a kronika ją zachowuje. Rozbieżności między notatkami a fabułą idą do `{{model}}`. Jeśli fabuła powie później coś innego, wygrywa fabuła (ADR 0007).
7. **Powtórzenia:** jeśli kolejna dostawa powtórzy wcześniejsze wpisy, archiwizujemy cały blok dosłownie. Pokrycie liczone wierszami nie wymaga ponownego cytowania wierszy, które już są na kartach. Na karty dopisujemy tylko nowe wpisy.
8. **Chronologia:** notatki trafiają do kroniki dopiero razem z rozegranym momentem fabuły, w którym się pojawiają (ADR 0008). *(Zmienione przez [0034](0034-archiwum-przyszlosci.md): wpis, który wyprzedza opowieść, nie ginie i nie wchodzi na karty — czeka w `rozgrywka/przyszlosc/` z warunkiem wypuszczenia. Blok wycofany przez właściciela zostaje w archiwum, dopóki opowieść do niego nie dojdzie.)*

## Konsekwencje

- Encyklopedia Dantego rośnie na kartach haseł razem z podróżą. Każde zdanie jest przy tym przypisane do jego daty i jego niepewności.
- Silnik zna sześć rodzajów archiwów: `fabula`, `wskazowki`, `akta`, `piosenka`, `przeciwnicy` i `notatki`.
