# Pętla Jakości — audyt i wzbogacenia (2026-12-20)

Zakres: materiał już rozegrany do `propozycja-pracy`, w tym bieżące sceny i Dzienniki Anomalii. `rozgrywka/postep.json` nie był przesuwany.

## 5a — najsłabsze elementy

Szeroki skan nagłówków znalazł 51 sekcji bez `{{kwerenda}}` ani `{{model}}`: 41 kart przeciwników, 5 Anomalii i 3 postaci (razem 49 kandydatów w przyjętym zakresie), jedną sekcję „Imię na szyldzie” w karcie miejsca `bar-u-eunbong` oraz jeden fałszywy traf — nagłówek wpisu archiwalnego w `content/co-nowego.md`. Osobne kontrole wykazały 164/164 scen z `## Analiza` i 22/22 kart `content/konteksty/` z co najmniej jedną kwerendą zewnętrzną. Lista 49 to materiał do dalszego wyboru, nie 49 braków fabularnych: sam nagłówek nie dowodzi, że każda pozycja wymaga osobnej analizy.

Do natychmiastowego wzbogacenia wybrano pięć analiz scen, w których można było doprecyzować to, co mówi rozegrany zapis, bez sięgania po przyszłe treści:

- **„Tak wygląda sztuka”** — dotychczasowa analiza odnotowywała precyzję rzutu, lecz słabiej rozdzielała trafienie w mocowanie, reakcję ochroniarzy i nierozstrzygnięty cel Ryōshū.
- **„Uciekający świadek”** — relację o płonących i tarzających się ludziach należało oddzielić od przyczyny ich stanu i tożsamości sprawcy.
- **„Koniec pętli”** — meldunek Faust o zwycięstwie, pamięć Dantego o śmierciach i nierozstrzygnięty los ludzi, o których Sinclair pytał przed walką, wymagały osobnych zdań.
- **„Niewygodne pytania”** — późniejsza rozmowa o współpracy działów mogła zostać odczytana jak odpowiedź Vergiliusa na pytanie, którego Faust mu nie przekazała.
- **„Gwar w drodze”** — analiza oddawała szept Sinclaira i Dantego, ale słabiej czytała opowieść Rodion jako bieżącą rozmowę całej załogi.

## 5b — braki względem archiwów

- Trzy dzienniki z paczki 6 mają karty prowadzące i dosłowne zapisy; wspólnych Kompendiów nie zduplikowano na stronach wariantów. Karty Dantego i Heathcliffa dopowiadają wyłącznie jawnie związane z nimi miejsca dialogu.
- Wpisy nie tworzą podstaw do osobnej karty anonimowego autora ani do utożsamienia „Greg~” z Gregorem lub „białowłosej” z Faust. „Robaczy jegomość” również pozostaje bez identyfikacji: imienne wezwanie Heathcliffa nie rozstrzyga, do kogo odnosi się wcześniejsza „jego ręka”.
- Nagłówkowe cechy, klasy i identyfikatory nie są nowymi faktami fabularnymi; pozostawiono je jako metadane źródłowe. Pytania o pochodzenie Inkwizytorów i ich związek z Korozją E.G.O pozostają nierozstrzygnięte. Wątpliwość autorki, że stworzenia „nawet nie umierają”, jest zachowana jako jej obserwacja, nie ustalenie; zapis o powrocie do życia nie wyjaśnia mechanizmu.
- Weryfikacja sieci ADR 0033 objęła także pośrednie karty i hipotezy: audyt paczki 6 ma 108/108 werdyktów, a wcześniejszy audyt jakości `docs/audits/2026-12-20-kwerenda-petla-jakosci.md` — 114/114. Przegląd nie ujawnił nowej brakującej karty ani wątku, który należałoby dopisać bez wyjścia poza zakres źródeł.

## 5c — wybrane wzbogacenia

- **„Tak wygląda sztuka”** odróżnia cios w mocowanie żyrandola od ataku na ludzi, podaje kolejność ich reakcji i nie przesądza, czy Ryōshū chciała odstraszyć ochronę, czy pokazać precyzję.
- **„Uciekający świadek”** zachowuje tylko to, co mężczyzna widział; nie przypisuje napastnikowi bezpośredniego podpalenia ani każdej z obserwowanych reakcji.
- **„Koniec pętli”** zestawia zwycięski meldunek z kosztem zapamiętanym przez Dantego, nie rozstrzygając losu mieszkańców.
- **„Niewygodne pytania”** stwierdza, że Faust pomija zaczepkę Dantego; reakcja Vergiliusa na nią pozostaje poza rozmową słyszaną przez Kierownika.
- **„Gwar w drodze”** oddziela opowieść Rodion o własnym zagraniu od bieżących odpowiedzi załogi: Niko komentuje automaty, Heathcliff dopytuje, a Sinclair i Dante szepczą o niezadowoleniu Ryōshū. Nie dopisuje nowych faktów o przeszłości.
- Zmiany odnotowano w nowym wpisie `content/co-nowego.md`. Do każdej porcji zmian treści uruchomiono odpowiednią kwerendę; jej werdykty zachowują pytania, których źródła nie rozstrzygają.

## Kontrole

`npm test` — 109/109; `npm run zapis` — zaliczone; `npm run przyszlosc -- --sprawdz` — zaliczone; `npm run build` i `npm run build:single -- --out /tmp/lcdb-single.html` — zaliczone (164 sceny, 50 postaci, 11 878 powiązań); `npm run dlugosc` — 0 uwag i 0 przekroczonych limitów. `npm run kwerenda -- --sprawdz` potwierdza 108 zamkniętych węzłów dla paczki 6 i 114 dla wcześniejszego audytu Pętli Jakości.

Długi wykaz 49 kandydackich kart pozostaje poza wybraną porcją 5c; nie oznacza to, że mają być automatycznie uzupełniane. Najpierw trzeba ocenić ich wartość i dostępność źródeł.
