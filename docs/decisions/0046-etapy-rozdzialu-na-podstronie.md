# 0046. Etapy i walki rozdziału na osobnej podstronie, zestawione z archiwów

Status: przyjęta (2026-12-31)

## Kontekst

Walki przeciwników były opisywane w dwóch miejscach naraz: szczegóły na scenach bitewnych (sekcja `## Przeciwnicy` sceny) i lista etap · scena · nazwy na rozdziale. Scena i etap to dwie różne rzeczy: jedna scena może mieć kilka walk, a walka może nie mieć sceny. Przypisanie walk do scen dało 28 scen na 100+ walk, więc reszta została bez miejsca. Właściciel zdecydował, że scena nie niesie walk, a etapy mają własną stronę dla każdego rozdziału.

Dane już są w repozytorium: 83 archiwa `…-przeciwnicy.md` w `rozgrywka/zapisy/` z numerem dostawy i datą. Każdy blok z nagłówkiem etapu to jedna walka (130 walk w siedmiu rozdziałach z walkami).

## Decyzja

1. **Podstrona etapów rozdziału** `#/rozdzial/<slug>/etapy` (trasa trzeciego segmentu, jak `#/postac/<slug>/<rozdział>` z ADR 0028). Pokazuje etapy rozdziału w kolejności numeru (1-2 przed 1-10), a w każdym etapie walki w porządku numeru dostawy. Przy walce: numer dostawy, data, tytuł walki (gdy różni się od tytułu etapu) i nazwy przeciwników jako linki do kart.
2. **Źródło to wyłącznie archiwum.** Build (`etapyRozdzialow` w `registry.js`) zbiera walki z `rozgrywka/zapisy/` i zapisuje je w indeksie (`etapy[<rozdział>]`). Nikt nie przepisuje walk ręcznie, więc kolejność i liczba zgadzają się z dostawami.
3. **Scena nie ma sekcji `## Przeciwnicy`.** Usunięto 28 takich sekcji dopisanych w `f8dbdd0`.
4. **Rozdział** ma sekcję `## Przeciwnicy` z samymi nazwami (linki do kart, w kolejności pierwszego pojawienia się) i odsyłacz do podstrony „Etapy i walki”. Lista nazw zostaje, bo reguła ADR 0019 wymaga, by każda nazwa z archiwum padała na jakiejś karcie.
5. **Etap nie jest sceną.** Etap ma numer i tytuł z archiwum; scena ma `numer_sceny` z opowieści. Podstrona nie linkuje do scen.

## Konsekwencje

- Nowa trasa `#/rozdzial/<slug>/etapy` (`render-etapy.js`); odsyłacz na stronie rozdziału jest tylko wtedy, gdy rozdział ma walki.
- Podstrona nie jest w `content/`, więc nie podlega `dlugosc.js` ani `zapis`. Jej treść to wyłącznie zestawienie z archiwów.
- ADR 0031 (listy po rozdziałach) i 0043 (scena etapu w zestawieniu) dostają uzupełnienia; zakres tych decyzji zawęża się do nazw na rozdziale.
- Tytuł „Dance Time” jest spolszczony do „Pora tańca” zgodnie z nagłówkiem Przebiegu rozdziału Canto I (`SPOLSZCZENIA_TYTULOW_ETAPOW`).

## Uzupełnienie 2026-12-31 — rozdział bez sekcji `## Przeciwnicy`

Punkt 4 powyżej przestał obowiązywać w commicie `fc4799b`: lista nazw na stronie rozdziału dublowała boksy Przeciwnicy oraz Anomalie i Zniekształcenia w kolumnie, więc sekcję usunięto. Odsyłacz do podstrony „Etapy i walki” pozostaje w boksie etapów rozdziału. Nazwy z archiwów nadal muszą padać na kartach (ADR 0019), a boksy pokazują je z kart.
