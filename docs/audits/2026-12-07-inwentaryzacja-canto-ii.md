# Inwentaryzacja źródeł — Canto II i dodatkowe Tożsamości

**Stan początkowy etapu 1.** To rejestr zakresu i obecnego przypisania archiwów; nie jest jeszcze werdyktem o kompletności wiedzy. Weryfikacja wierszy przez `npm run zapis` nie wykrywa brakujących odczytań, relacji ani kontekstów — te będą rozstrzygane w etapach 2–7.

## Zakres i baseline

- `rozgrywka/postep.json`: `ostatnia_scena: kontrola`; granica pozostaje bez zmian.
- Archiwa 055–113: **59 plików** — 20 fabularnych, 18 zestawień przeciwników, 10 Tożsamości (4 LCB + 6 dodatkowych), 9 encyklopedii, 1 wskazówkowe i 1 piosenka.
- Istniejące sceny z numerem 2-x: **27**; od 2-1 do 2-19h.
- Dodatkowe Tożsamości z bezpośredniego zakresu właściciela: **6 w Canto II** (093, 096, 099, 102, 106, 109) oraz najnowsza dodatkowa Tożsamość **119** (Heathcliff, Canto III), kontrolowana pod kątem kompletności.
- Baseline `npm run zapis`: wszystkie 119 obecnych archiwów przechodzą cytowanie, nazwy przeciwników i Tożsamości. To techniczne pokrycie, nie zamknięcie analizy semantycznej.

## Mapa archiwów 055–113

| Nr | Rodzaj | Archiwum | Obecne przypisanie / sposób walidacji |
|---:|---|---|---|
| 055 | Scena / fabuła | `2026-12-02-055-canto-ii-niekochajaca-etap-2-1.md` | sceny/gniazdo-rozpusty |
| 056 | Tożsamość | `2026-12-02-056-grzesznik-lcb-rodion-tozsamosc.md` | tozsamosci/lcb-grzesznik-rodion |
| 057 | Scena / fabuła | `2026-12-02-057-canto-ii-niekochajaca-etap-2-2.md` | sceny/punkt-zbiorki |
| 058 | Przeciwnicy | `2026-12-02-058-canto-ii-niekochajaca-etap-2-2-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 059 | Tożsamość | `2026-12-02-059-grzesznik-lcb-sinclair-tozsamosc.md` | tozsamosci/lcb-grzesznik-sinclair |
| 060 | Scena / fabuła | `2026-12-02-060-canto-ii-niekochajaca-etap-2-3.md` | sceny/plan-na-lyzeczce<br>sceny/zauki-maja-wlasne-prawa |
| 061 | Tożsamość | `2026-12-02-061-grzesznik-lcb-outis-tozsamosc.md` | tozsamosci/lcb-grzesznik-outis |
| 062 | Scena / fabuła | `2026-12-02-062-canto-ii-niekochajaca-etap-2-4.md` | sceny/zemsta-tingtangowcow |
| 063 | Przeciwnicy | `2026-12-02-063-canto-ii-niekochajaca-etap-2-4-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 064 | Tożsamość | `2026-12-02-064-grzesznik-lcb-gregor-tozsamosc.md` | tozsamosci/lcb-grzesznik-gregor |
| 065 | Scena / fabuła | `2026-12-02-065-canto-ii-niekochajaca-etap-2-5.md` | sceny/przebrania-za-tingtangowcow |
| 066 | Przeciwnicy | `2026-12-02-066-canto-ii-niekochajaca-etap-2-5-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 067 | Encyklopedia | `2026-12-02-067-miasto-i-gniazda-encyklopedia.md` | Cytaty rozproszone po kartach encji (ADR 0032); mapowanie ręczne w etapie 6 |
| 068 | Scena / fabuła | `2026-12-03-068-canto-ii-niekochajaca-etap-2-6.md` | sceny/wejscie-do-kasyna |
| 069 | Przeciwnicy | `2026-12-03-069-canto-ii-niekochajaca-etap-2-6-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 070 | Encyklopedia | `2026-12-03-070-skrzydla-encyklopedia.md` | Cytaty rozproszone po kartach encji (ADR 0032); mapowanie ręczne w etapie 6 |
| 071 | Scena / fabuła | `2026-12-03-071-canto-ii-niekochajaca-etap-2-7.md` | sceny/koszule-tingtangowcow |
| 072 | Przeciwnicy | `2026-12-03-072-canto-ii-niekochajaca-etap-2-7-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 073 | Encyklopedia | `2026-12-03-073-lobotomy-corporation-encyklopedia.md` | Cytaty rozproszone po kartach encji (ADR 0032); mapowanie ręczne w etapie 6 |
| 074 | Scena / fabuła | `2026-12-03-074-canto-ii-niekochajaca-etap-2-8.md` | sceny/jackpot-w-kasynie |
| 075 | Przeciwnicy | `2026-12-03-075-canto-ii-niekochajaca-etap-2-8-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 076 | Encyklopedia | `2026-12-03-076-zlote-galezie-encyklopedia.md` | Cytaty rozproszone po kartach encji (ADR 0032); mapowanie ręczne w etapie 6 |
| 077 | Scena / fabuła | `2026-12-04-077-canto-ii-niekochajaca-etap-2-9.md` | sceny/roztrzaskana-ruletka<br>sceny/tak-wyglada-sztuka<br>sceny/zdemolowane-kasyno |
| 078 | Przeciwnicy | `2026-12-04-078-canto-ii-niekochajaca-etap-2-9-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 079 | Encyklopedia | `2026-12-04-079-anomalie-encyklopedia.md` | Cytaty rozproszone po kartach encji (ADR 0032); mapowanie ręczne w etapie 6 |
| 080 | Scena / fabuła | `2026-12-04-080-canto-ii-niekochajaca-etap-2-10.md` | sceny/ukrece-kark |
| 081 | Przeciwnicy | `2026-12-04-081-canto-ii-niekochajaca-etapy-2-10-2-11-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 082 | Encyklopedia | `2026-12-04-082-e-g-o-encyklopedia.md` | Cytaty rozproszone po kartach encji (ADR 0032); mapowanie ręczne w etapie 6 |
| 083 | Encyklopedia | `2026-12-04-083-enkefalina-encyklopedia.md` | Cytaty rozproszone po kartach encji (ADR 0032); mapowanie ręczne w etapie 6 |
| 084 | Scena / fabuła | `2026-12-04-084-canto-ii-niekochajaca-etap-2-12.md` | sceny/sublimacja |
| 085 | Przeciwnicy | `2026-12-04-085-canto-ii-niekochajaca-etap-2-12-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 086 | Wskazówki | `2026-12-04-086-canto-ii-niekochajaca-etap-2-12-wskazowki.md` | Archiwum pomocnicze, nie podstawa scen (ADR 0016) |
| 087 | Scena / fabuła | `2026-12-04-087-canto-ii-niekochajaca-etap-2-13.md` | sceny/serdeczne-powitanie |
| 088 | Przeciwnicy | `2026-12-04-088-canto-ii-niekochajaca-etapy-2-13-2-14-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 089 | Encyklopedia | `2026-12-04-089-fikserzy-encyklopedia.md` | Cytaty rozproszone po kartach encji (ADR 0032); mapowanie ręczne w etapie 6 |
| 090 | Encyklopedia | `2026-12-04-090-stowarzyszenia-i-biura-encyklopedia.md` | Cytaty rozproszone po kartach encji (ADR 0032); mapowanie ręczne w etapie 6 |
| 091 | Scena / fabuła | `2026-12-05-091-canto-ii-niekochajaca-etap-2-15.md` | sceny/diabelski-ozor |
| 092 | Przeciwnicy | `2026-12-05-092-canto-ii-niekochajaca-etap-2-15-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 093 | Tożsamość | `2026-12-05-093-fikser-biura-trzonowiec-yi-sang-tozsamosc.md` | tozsamosci/fikser-biura-trzonowiec-yi-sang |
| 094 | Scena / fabuła | `2026-12-05-094-canto-ii-niekochajaca-etapy-2-16-2-18.md` | sceny/nie-wnosze-sprzeciwu<br>sceny/rola-szefa<br>sceny/va-banque |
| 095 | Przeciwnicy | `2026-12-05-095-canto-ii-niekochajaca-etap-2-18-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 096 | Tożsamość | `2026-12-05-096-ocalala-pracownica-lobotomy-corporation-faust-tozsamosc.md` | tozsamosci/ocalala-pracownica-lobotomy-corporation-faust |
| 097 | Scena / fabuła | `2026-12-05-097-canto-ii-niekochajaca-etap-2-19.md` | sceny/kawalek-papieru |
| 098 | Przeciwnicy | `2026-12-05-098-canto-ii-niekochajaca-etap-2-19-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 099 | Tożsamość | `2026-12-05-099-sredni-mlot-n-corp-don-quixote-tozsamosc.md` | tozsamosci/sredni-mlot-n-corp-don-quixote |
| 100 | Scena / fabuła | `2026-12-05-100-canto-ii-niekochajaca-etap-2-19.md` | sceny/przypadek-i-tyle |
| 101 | Przeciwnicy | `2026-12-05-101-canto-ii-niekochajaca-etap-2-19-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 102 | Tożsamość | `2026-12-05-102-poludniowa-sekcja-6-stowarzyszenia-seven-ryoshu-tozsamosc.md` | tozsamosci/poludniowa-sekcja-6-stowarzyszenia-seven-ryoshu |
| 103 | Scena / fabuła | `2026-12-05-103-canto-ii-niekochajaca-etap-2-19.md` | sceny/wesola-piosenka |
| 104 | Przeciwnicy | `2026-12-05-104-canto-ii-niekochajaca-etap-2-19-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 105 | Przeciwnicy | `2026-12-06-105-canto-ii-niekochajaca-etap-2-19-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 106 | Tożsamość | `2026-12-06-106-mlodszy-brat-srodkowego-palca-meursault-tozsamosc.md` | tozsamosci/mlodszy-brat-srodkowego-palca-meursault |
| 107 | Scena / fabuła | `2026-12-06-107-canto-ii-niekochajaca-etap-2-19.md` | sceny/coraz-zimniej |
| 108 | Przeciwnicy | `2026-12-06-108-canto-ii-niekochajaca-etap-2-19-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |
| 109 | Tożsamość | `2026-12-06-109-wakashu-klanu-kurokumo-hong-lu-tozsamosc.md` | tozsamosci/wakashu-klanu-kurokumo-hong-lu |
| 110 | Scena / fabuła | `2026-12-06-110-canto-ii-niekochajaca-etap-2-19.md` | sceny/lodowy-zamek<br>sceny/na-pokladzie-mephistophelesa<br>sceny/wnetrze-lodowego-zamku |
| 111 | Piosenka | `2026-12-06-111-ending-song-piosenka.md` | Tekst końcowy na epizodzie Filia J-03 (ADR 0018) |
| 112 | Scena / fabuła | `2026-12-06-112-canto-ii-niekochajaca-etap-2-19.md` | sceny/gdzies-w-zauolkach |
| 113 | Przeciwnicy | `2026-12-06-113-canto-ii-niekochajaca-etap-2-19-przeciwnicy.md` | Nazwy i zestawienia: walidacja ADR 0019/0026; karty do mapowania przy audycie etapu |

## Mapa scen Canto II

| Scena | Karta | Archiwum fabularne |
|---|---|---:|
| 2-1 | `gniazdo-rozpusty` | 055 |
| 2-2 | `punkt-zbiorki` | 057 |
| 2-3a | `plan-na-lyzeczce` | 060 |
| 2-3b | `zauki-maja-wlasne-prawa` | 060 |
| 2-4 | `zemsta-tingtangowcow` | 062 |
| 2-5 | `przebrania-za-tingtangowcow` | 065 |
| 2-6 | `wejscie-do-kasyna` | 068 |
| 2-7 | `koszule-tingtangowcow` | 071 |
| 2-8 | `jackpot-w-kasynie` | 074 |
| 2-9a | `tak-wyglada-sztuka` | 077 |
| 2-9b | `zdemolowane-kasyno` | 077 |
| 2-9c | `roztrzaskana-ruletka` | 077 |
| 2-10 | `ukrece-kark` | 080 |
| 2-12 | `sublimacja` | 084 |
| 2-13 | `serdeczne-powitanie` | 087 |
| 2-15 | `diabelski-ozor` | 091 |
| 2-16 | `rola-szefa` | 094 |
| 2-17 | `va-banque` | 094 |
| 2-18 | `nie-wnosze-sprzeciwu` | 094 |
| 2-19 | `kawalek-papieru` | 097 |
| 2-19b | `przypadek-i-tyle` | 100 |
| 2-19c | `wesola-piosenka` | 103 |
| 2-19d | `coraz-zimniej` | 107 |
| 2-19e | `lodowy-zamek` | 110 |
| 2-19f | `wnetrze-lodowego-zamku` | 110 |
| 2-19g | `na-pokladzie-mephistophelesa` | 110 |
| 2-19h | `gdzies-w-zauolkach` | 112 |

## Dodatkowe Tożsamości — karty do pełnego audytu

| Archiwum | Tożsamość | Karta |
|---:|---|---|
| 093 | Fikser Biura Trzonowiec — Yi Sang | `tozsamosci/fikser-biura-trzonowiec-yi-sang.md` |
| 096 | Ocalała pracownica Lobotomy Corporation — Faust | `tozsamosci/ocalala-pracownica-lobotomy-corporation-faust.md` |
| 099 | Średni Młot N Corp. — Don Quixote | `tozsamosci/sredni-mlot-n-corp-don-quixote.md` |
| 102 | Południowa Sekcja 6 Stowarzyszenia Seven — Ryōshū | `tozsamosci/poludniowa-sekcja-6-stowarzyszenia-seven-ryoshu.md` |
| 106 | Młodszy Brat Środkowego Palca — Meursault | `tozsamosci/mlodszy-brat-srodkowego-palca-meursault.md` |
| 109 | Wakashu Klanu Kurokumo — Hong Lu | `tozsamosci/wakashu-klanu-kurokumo-hong-lu.md` |
| 119 | Południowa Sekcja 4 Stowarzyszenia Seven — Heathcliff | `tozsamosci/poludniowa-sekcja-4-stowarzyszenia-seven-heathcliff.md` |

## Wstępne wskaźniki jakości (kandydaci, nie ostateczne braki)

- Tylko dwie karty scen mają własną warstwę `{{kwerenda}}` (`lodowy-zamek`, `wesola-piosenka`); jedynie `lodowy-zamek` deklaruje kartę kontekstu w frontmatterze. Pozostałe echa mogą być poprawnie ujęte na kartach postaci/kontekstów — trzeba to sprawdzić przed dopisaniem nowych kart.
- Wśród kart dodatkowych Tożsamości nie ma lokalnych `{{kwerenda}}`; to nie jest samo w sobie błąd, bo informacje o grze muszą pochodzić z dostawy, a źródła zewnętrzne służą wyłącznie kontekstom spoza gry. Sprawdzić, czy ich historie rzeczywiście odsyłają do nieopracowanych pierwowzorów.
- Najkrótsze analizy scen Canto II według `npm run dlugosc -- --wszystko`: `zdemolowane-kasyno` (~0,4 strony), `serdeczne-powitanie` (~0,5), `nie-wnosze-sprzeciwu` (~0,6), `tak-wyglada-sztuka` i `przypadek-i-tyle` (~0,7). Audyt etapu 7 oceni głębię, nie samą długość.
- Dodatkowe Tożsamości mają rozpiętość długości około 2,6–6,3 strony. Najkrótsza jest `poludniowa-sekcja-6-stowarzyszenia-seven-ryoshu` (~2,6 strony); należy ocenić ją wraz z `Opis`, `Słowa` i `Historia`, nie skracać/dopisywać wyłącznie dla objętości.

## Ograniczenie tego etapu

Na tym etapie nie stwierdzam, że treści są kompletne ani że brakuje konkretnych kart. Etapy 2–5 porównają fabułę i jej encje porcjami, etap 6 przejdzie wszystkie potencjalne echa literackie, a etap 7 uszereguje i naprawi najsłabsze encje. Każde potwierdzone uzupełnienie otrzyma własny commit oraz kwerendę powiązań ADR 0033.
