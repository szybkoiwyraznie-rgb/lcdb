# Audyt jakości — Canto II, etapy 2-6–2-18

**Zakres:** archiwa 068–096 (fabuła 068, 071, 074, 077, 080, 084, 087, 091, 094; zestawienia 069, 072, 075, 078, 081, 085, 088, 092, 095; encyklopedie 070, 073, 076, 079, 082, 083, 089, 090; wskazówki 086; Tożsamości 093 i 096). Podstawa: wyłącznie `rozgrywka/zapisy/`; granica `ostatnia_scena: kontrola` bez zmian.

## Werdykt zakresu

Dziesięć scen 2-6–2-18 ma poprawne przypisanie archiwów i pełne, dosłowne bloki `:::zapis`. Wszyscy mówcy z tych archiwów mają odpowiednie strony: postacie (Saude, Effie, Szef Ekipy Tieqiu, Aida, Sonya, Hermann) oraz przeciwnicy i Anomalie zgodnie z ADR 0019/0026. Jedynymi anonimowymi głosami pozostają epizodyczni „Goście kasyna 1/2” (etykieta *Frajer*) i „Szlochający gość kasyna” (klient J Corp.) — nie są to imiona ze świata, więc nie wymagają kart.

## Znalezione i naprawione usterki

### Relacje frakcji nie obejmowały epizodów Canto II

Karty frakcji deklarowały `epizody` tylko z pierwszej połowy rozdziału, przez co organizacje obecne na wyższych piętrach kasyna nie były z nimi połączone w grafie:

| Karta | Dodane epizody | Uzasadnienie w archiwum |
|---|---|---|
| `ekipa-tieqiu` | `ozor`, `wejscie-zawodniczki`, `stoj-no` | 091 (ozór), 094 (stół licytacji, prasa) |
| `los-mariachis` | `porywajacy-taniec`, `wejscie-zawodniczki`, `stoj-no`, `zwyciezca` | 084 (kult tańca), 094 (Aida, mariachi na sali) |
| `lcc` | `performans`, `powitanie`, `ozor`, `zwyciezca` | 077, 087, 091, 094 (Saude i Effie obecni) |
| `j-corp` | `performans`, `powitanie`, `porywajacy-taniec` | 077, 087, 084 (ochrona i sale kasyna) |

### Poprawki językowe (bez zmiany `:::zapis`)

- `sceny/gdzies-w-zauolkach`: „w konfesjonału” → „w konfesjonale”; „Zleceniedawcą” → „Zleceniodawczynią”; „raczyszka” → „rachuba”.
- `sceny/rola-szefa`: „brakiem Mocu Życzeń” i „zakaz Mocu Życzeń” → dopełniacz „Mocy Życzeń”; „ciska Rodionę w fotel” → „zbija Rodionę z tropu”.
- `sceny/sublimacja`: „spis salowych balów” → „spis tanecznych możliwości”.
- `postacie/bezlitosna-poborczyni-podatkow`, `postacie/mieszkaniec-dystryktu-25`: „W konfesjonału” → „W konfesjonale”.

## Sprawdzone i uznane za poprawne

- **2-8 / 074:** jackpot, dokumenty ochrony, Faust o szczęściu i „brak planu staje się planem” — zgodne z archiwum; hipoteza o naklejkach ma wpis `interpretacje:` (korekta 2026-12-05) i nie wymaga dalszej zmiany.
- **2-9a–c / 077:** performans Ryōshū, upadek żyrandola, roztrzaskana ruletka i wątek Mocy Życzeń odwzorowane; hipotezy o stracie zapasów i o wyrzeczeniu się planów przez Saude pozostają uzasadnione.
- **2-10 / 080:** U.K. i hipoteza 40 o „zasadach” poziomu 2 ma wpis `interpretacje:` z 2026-12-04 (etap 2-12 obniżył pewność z 55 do 40) — bez zmian.
- **2-13 / 087 i 2-15 / 091:** Ekipa Tieqiu i jej „ozór” opisane zgodnie; scena „Diabelski ozór” oddaje odwrócenie ról i akceptację Saude.
- **2-16–2-18 / 094:** zasady Aidy, protezowy Szef Tieqiu, powrót Sonyi, zakład va banque, śmierć w prasie i „Nie wnoszę sprzeciwu” zgodne z archiwum; hipotezy o celu Rodion i o metodzie Hermann pozostają aktualne.
- **Zestawienia 069–095:** każda nazwa pada na karcie (brama ADR 0019/0026 przechodzi); brak nazw bez pokrycia.
- **Tożsamości 093 i 096:** opisy, kwestie i nazwy zacytowane; brak braków wymagających uzupełnienia w tym etapie (ocena głębi w etapie 7).

## Kwestie otwarte

- Echa literackie i kulturowe tych scen (piniata, madżong, „proletariusze” Sonyi, prasa ze złomowiska) czekają na zbiorczy przegląd etapu 6.
- Głębia dodatkowych Tożsamości oraz skrótowość analiz `zdemolowane-kasyno` i `serdeczne-powitanie` — do oceny w etapie 7.

## Bramy i długość

`npm test` 78/78, `npm run zapis` ✓, `npm run build` ✓. Uwagi długości bez zmian: `lodowy-zamek` — strona 16 320 znaków (próg uwagi 14 400), podsekcja „Lodowy zamek, w którym śpią sąsiedzi” 9 174 znaki (próg 7 200); limitu nie przekroczono. Kwerenda powiązań ADR 0033 domknięta na 65 węzłach (punkt stały).

## Pomysły na silnik (5d — bez wdrażania)

Zapisane wyłącznie jako obserwacje z pracy nad treścią; nic z tego nie zostało zaimplementowane.

1. **Kontrola kolizji slugów między typami.** Kontekst `sublimacja` kolidował ze sceną `sublimacja`; builder zgłosił to dopiero przy walidacji relacji (`ma typ "scena", oczekiwano "kontekst"`), po zapisaniu pliku. Przydałby się osobny niezmiennik: „slug unikalny w całym `content/`”.
2. **Niedomknięte bloki `{{opracowanie}}`.** Dwa razy zdarzyło się, że doklejany akapit zjadł zamykające `}}`; build przechodził, a render scalał akapity. Niezmiennik „liczba `{{x` = liczba `}}`” na plik dałby natychmiastowy sygnał.
3. **Kotwica do wstawek.** Dopisywanie akapitów do istniejących sekcji odbywało się przez dopasowanie tekstu — przy zmianie sformułowania trzeba szukać nowej kotwicy. Marker w rodzaju `<!-- koniec: Analiza -->` usunąłby kruchość.
4. **Raport „karta bez cytatu”** — lista kart, w których każde `{{opracowanie}}` odwołuje się do sceny, ale żadne nie zawiera cytatu w cudzysłowie. Dziś takie karty wyłapuje się ręcznie.

Wszystkie cztery to kandydaci do ADR, nie do bieżącej sesji.
