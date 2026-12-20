# 0042. Cechy przeciwników jako dane kontekstowe, bez etykiet i filtrów

Status: przyjęta (2026-12-20)

## Kontekst

Właściciel będzie przekazywał cechy (tagi) przeciwników, analogiczne do danych o Tożsamościach. Mają one pomagać w precyzyjniejszym opracowaniu danego przeciwnika i weryfikowaniu jego miejsca w świecie, ale nie mają trafiać wprost do widocznego opisu ani stawać się filtrem.

## Decyzja

1. Karta `przeciwnik` może przechowywać `tagi_karty` jako listę niepustych, niepowtarzających się nazw podanych przez właściciela. Pole jest oddzielone od redakcyjnych `tagi`, które służą nawigacji po kronice.
2. `tagi_karty` pozostaje metadanymi źródłowymi: nie renderujemy ich na karcie, nie tworzymy z nich filtrów ani widocznych etykiet.
3. Cechy są przesłankami do indywidualnej analizy. Same nie dowodzą sceny, przynależności, motywu ani zdarzenia. Widoczny opis, wniosek lub hipoteza wymaga potwierdzenia w źródłach z rozegranego zakresu; nie przepisujemy listy cech do prozy.
4. Pole jest opcjonalne, bo starsze karty i źródła mogą go nie mieć. Brak cech nie upoważnia do ich zgadywania.

## Konsekwencje

- Rejestr dopuszcza `tagi_karty` na kartach przeciwników, a przewodnik odróżnia je od nawigacyjnych `tagi`.
- Przekazane cechy mogą wspierać interpretację już udokumentowanych wydarzeń, ale nie zmieniają granicy fabuły ani nie zastępują źródeł narracyjnych.
- Anomalie mają odrębne źródło wzbogacenia — dzienniki obserwacji — i nie są objęte tym polem decyzji.
