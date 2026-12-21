# Działy treści kroniki (`content/`)

Każdy podkatalog w `content/` odpowiada dokładnie **jednemu typowi karty** (ADR 0003, 0004). Nazwa pliku `<slug>.md` musi być identyczna z polem `slug:` we frontmatterze YAML, a pole `typ:` musi zgadzać się z katalogiem.

---

## Mapa jedenastu działów

| Katalog | `typ` | Co opisuje w świecie *Limbus Company* |
|---|---|---|
| `rozdzialy/` | `rozdzial` | Główne części podróży: Prolog, kolejne Pieśni (*Canto*), Interludia (*Intervallo*) oraz krótkie opowieści poboczne |
| `epizody/` | `epizod` | Zamknięte etapy i przystanki wewnątrz rozdziału (w tym wspomnienia, światy lustrzane i zapisy obserwacji) |
| `sceny/` | `scena` | Pojedyncze wydarzenia fabularne: dosłowny tekst w `:::zapis`, analiza z odsyłaczami `↦` do treści oraz konteksty |
| `watki/` | `watek` | Nici fabularne, obietnice, konflikty i nierozstrzygnięte pytania biegnące przez wiele scen |
| `postacie/` | `postac` | Grzesznicy (z opcjonalnym `numer_grzesznika: 1–13`), przewodnicy, pracownicy LCB, zabójcy, mieszkańcy Miasta, inne istoty |
| `frakcje/` | `frakcja` | Korporacje i Skrzydła Miasta, stowarzyszenia, biura, warsztaty, syndykaty, wydziały Limbus Company, rody |
| `dzielnice/` | `dzielnica` | Geografia wielkiej skali: Dystrykty Miasta (`numer_dzielnicy: 1–26`), Gniazda, Zaułki i inne obszary |
| `miejsca/` | `miejsce` | Konkretne miejsca: autobus *Mephistopheles*, ciemny las, stacje, budynki, warsztaty |
| `konteksty/` | `kontekst` | Pierwowzory literackie, mitologiczne, filozoficzne i religijne (*Boska komedia*, *Eneida*, statek Tezeusza…) — wyłącznie w zakresie motywów już obecnych w poznanych scenach |
| `tozsamosci/` | `tozsamosc` | Tożsamości Grzeszników zapożyczone z Lustra: opis i słowa dosłownie, nazwy ciosów, bez liczb (pola `grzesznik`, `kolejnosc`, `zapis`, `przypisanie` — ADR 0022, 0023, 0039) |
| `przeciwnicy/` | `przeciwnik` | Przeciwnicy z pełnych zestawień, którzy nie mają własnej karty postaci: Opis, Ciosy, Starcia, Nazwa; etapy i epizody wylicza build (ADR 0026) |
| `anomalie/` | `anomalia` | Anomalie i Zniekształcenia, których nie obejmuje istniejąca karta postaci; opisy zachowują rozróżnienie używane w opowieści (ADR 0026) |
| `pojecia/` | `pojecie` | Zjawiska i pojęcia świata poznane w opowieści: kontrakt z Dantem, cofanie zegara, Lustro, Tożsamości, prawa i tabu Miasta |

Dodatkowo plik **`content/co-nowego.md`** prowadzi zwięzły dziennik nowych odsłon opowieści wyświetlany na stronie głównej i pod trasą `#/co-nowego` (ADR 0014). Strona dziennika pokazuje 5 najnowszych wpisów, a starsze trafiają do części archiwum po 8 wpisów (`#/co-nowego/archiwum/<n>`, ADR 0028). Plik zostaje jeden, najnowszy wpis na górze.

---

## Gdzie szukać pełnych reguł

- Pełny wykaz pól, słowników zamkniętych, warstw pochodzenia i historii interpretacji: [`../docs/guides/SCHEMAT_DANYCH.md`](../docs/guides/SCHEMAT_DANYCH.md).
- Instrukcja obróbki nowej dostawy scena po scenie: [`../docs/guides/PRZEPLYW_SCENY.md`](../docs/guides/PRZEPLYW_SCENY.md).
- Zaślepka techniczna została usunięta przy pierwszej prawdziwej dostawie (LC_0_1, 2026-11-27); wszystkie karty opisują już prawdziwą opowieść.
