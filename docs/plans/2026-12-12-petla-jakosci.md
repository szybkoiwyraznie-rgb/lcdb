# Roadmapa Pętli Jakości — druga runda po 4-6

**Zamknięto I–VII. Granica pozostaje na 4-6.** Punkt odniesienia `3ef94da`: 329 hipotez na 251 kartach, 133 sceny, 45 postaci. Ostatnia scena: „Strona czterdziesta druga”. Nie przesuwamy postępu, nie zmieniamy archiwów 001–234 i nie sięgamy po dalszą fabułę. Poprzednia runda: [Calw](../audits/2026-12-12-petla-calw.md) i [powiązania](../audits/2026-12-12-petla-powiazania.md).

Po przerwie przeczytaj [instrukcję](../../AGENTS.md), sprawdź granicę i ostatni zapis poniżej. Zacznij od pierwszej niezakończonej pozycji. Jeśli przybyły sceny, rozdziel ustalenia do 4-6 od nowej dostawy. Nie przeliczaj identyfikatorów starego audytu po zmianie liczby pytań.

## Kolejność i kryteria zakończenia

- [x] **I. Hipotezy przekrojowo.** Spisać wszystkie 329 pytań z kartą i pewnością. Zestawić powtórzenia, sprzeczne przesłanki i różnice ocen, zwłaszcza kontrakt, Gałęzie, wiedzę Faust i Dantego. Każde pytanie otrzymuje decyzję: pozostaje, korekta, rozstrzygnięte albo konkretny etap dalszej lektury. Zmiany uzasadnić materiałem, nie średnią procentów. Porównać wynik z indeksem.
- [x] **II. Powrót do pierwszych rozdziałów.** Przeczytać kolejno Prolog, Canto I i II. Zestawić pamięć i pozycję Dantego, działania Faust, napastników, przewodnika, wojnę Gregora, obietnice i konkurencję o Gałęzie z późniejszymi scenami. Odnotować zakres lektury, poprawić karty w obu kierunkach. Nie przypisywać bohaterom późniejszej wiedzy.
- [x] **III. Relacje.** Przejrzeć portrety i podróże całej obsady. Szczególnie Gregor–Rodion, Ishmael–Heathcliff, Don–Sinclair, Faust–Dante, Outis–Dante, Vergilius–Charon i Yi Sang wobec grupy. Dla każdej osi porównać co najmniej dwie sytuacje i perspektywy obu stron lub wskazać brak podstaw do wniosku o zmianie.
- [x] **IV. Powracające motywy.** Ból, człowieczeństwo, pamięć, wolna wola, gwiazdy i światło, głód i pożeranie, odrodzenie, wina i odpowiedzialność. Dla każdego wskazać sceny, różnicę lub kontrprzykład i decyzję: połączenie istniejących kart, nowy wątek albo rezygnacja. Podobieństwo nie dowodzi wspólnego mechanizmu.
- [x] **V. Literatura i kultura.** Przemiana, Zbrodnia i kara, Demian, Boska komedia. Sprawdzić źródła i zestawić nie tylko analogie, ale też odwrócenia ról i symboli. Oddzielić kwerendę ze źródłem od własnej interpretacji. Nie przewidywać dalszej fabuły na podstawie książki.
- [x] **VI. Redakcja.** Wyszukać analizy streszczające zamiast wyjaśniać, powtarzane akapity, słabe cytaty, nadmierną pewność, schematyczny język i zbędne linki. Zestawić listę kandydatów z decyzjami i poprawić najgorsze przypadki. Zachować potrzebne różnice perspektywy.
- [x] **VII. Kontrola końcowa.** Porównać zmienione twierdzenia z archiwami, indeks z pytaniami, odsyłacze w obu kierunkach i poprzednie wersje z historią. Zamknąć lub jawnie opisać pozostałe wątpliwości. Sprawdzić oba wydania, zapis, przyszłość, testy, długość, podgląd i CI.

## Przekazanie między sesjami

Każdą porcję zapisz w dzienniku: zakres, audyt, wynik, następny krok. Przy zmianie odczytania zachowaj dosłowną poprzednią wersję w `interpretacje:` (ADR 0007); `:::zapis` pozostaje nienaruszony. Widoczne zmiany odnotuj w „Co nowego”. Po każdej porcji `npm test && npm run zapis && npm run build`, osobny commit i push na bieżącą gałąź. Przy zamykaniu sesji zastosuj krok 6 instrukcji, także w połowie etapu.

### Dziennik

- 2026-12-12 — plan zapisany. Audyt odnosi się do stanu po pierwszej Pętli, nie do początku PR #14.
- 2026-12-12 — [I: 329 decyzji](../audits/2026-12-12-petla-ii-hipotezy.md). 23 pytania wycofane, 7 zmienionych, indeks 306/306. W II sprawdzić zwłaszcza H054–055, H084, H092, H112, H165, H313–314 i H329. Identyfikatory odnoszą się do stanu sprzed korekt.
- 2026-12-12 — [IIa: Prolog](../audits/2026-12-12-petla-ii-lektura.md). Następnie IIb (Canto I), IIc (Canto II). H329 dotyczy innego pościgu niż w Prologu. W IIb zacznij od 012, przejdź przez filię D-02 do 052 i sprawdź 054.
- 2026-12-12 — [IIb: Canto I](../audits/2026-12-12-petla-ii-lektura.md). 31 scen, indeks 301/301. IIc: 055–113, szczególnie wersja Faust o planowanej porażce, kompetencje Before, wejście do kasyna i rezonans. W VI odróżnić komentarze `{{model` bez pewności od pytań indeksu.
- 2026-12-12 — [IIc: Canto II](../audits/2026-12-12-petla-ii-lektura.md). Zakończono II. [Sieć I–II](../audits/2026-12-12-petla-ii-siec.md) 309/309. Indeks 294/294. W III zacząć od porównania rozdziałów portretów i podróży z relacjami, nie od dopisywania scen. W V przy Jurodiwym oddzielić zlecenie od niepotwierdzonej zapłaty.
- 2026-12-12 — [IIIa: siedem osi relacji](../audits/2026-12-12-petla-iii-relacje.md). Korekty na 12 kartach postaci, w dwóch scenach i wątku przewodnika. Indeks 292/292. Etap III otwarty: dalsze pary i lista pytań w audycie.
- 2026-12-12 — [IIIb: obsada i decyzje](../audits/2026-12-12-petla-iii-relacje.md). Zamknięto III, [sieć](../audits/2026-12-12-petla-iii-siec.md) 221/221, indeks 289/289. W IV zacząć od bólu i człowieczeństwa (154, 157, 164, 172, 202, 226, 232). Przy pamięci rozdzielić świadectwa Dantego, Charon i przewodnika, w tym H312.
- 2026-12-12 — [IV: osiem motywów](../audits/2026-12-12-petla-iv-motywy.md). Dwa nowe wątki, 6 wycofań i 10 korekt, indeks 283/283. [Sieć](../audits/2026-12-12-petla-iv-siec.md) 174/174. W V zacząć od gwiazdy w Boskiej komedii i od pytania Demiana o strach. Nie przypisywać bohaterom wiedzy z pierwowzoru.
- 2026-12-12 — [V: literatura i kultura](../audits/2026-12-12-petla-v-literatura.md). Cztery pierwowzory, dwie bajki i trzy zakończenia. Wycofano 7 pytań, skorygowano 6, indeks 276/276, [sieć](../audits/2026-12-12-petla-v-siec.md) 109/109. W VI zacząć od powtarzalnych streszczeń w analizach scen i dawnych zapowiedzi w opracowaniach. Oddzielać prozę od zapisów i historii.
- 2026-12-12 — [V: dopełnienie literackie](../audits/2026-12-12-petla-v-dopelnienie.md). Mały Książę, Agamemnon i Księga Rodzaju. Dalsza lektura snu Baoyu, Piekła XXVII i Cervantesa I.7 oraz I.22. Sieć 120/120, indeks 276/276. VI pozostaje następnym etapem.
- 2026-12-12 — [VI: redakcja](../audits/2026-12-12-petla-vi-redakcja.md). 34 karty, H167 wycofano, 275/275 w indeksie, [sieć](../audits/2026-12-12-petla-vi-siec.md) 183/183. VII: porównać oba wydania, historię i wszystkie pytania od początku drugiej rundy.
- 2026-12-12 — [VII: kontrola końcowa](../audits/2026-12-12-petla-vii-kontrola.md). Zgodne wydania, 275 pytań, 7335 par. Wyeliminowano dopasowania tagów i rodzaju karty do identyfikatorów, uzupełniono grupę E.G.O. Testy 102/102. Druga runda zakończona bez zmiany postępu.
