# 0012. Kronika nie mówi o sobie ani żargonem mechanicznym — automatyczna brama języka

Status: przyjęta (2026-11-25)

## Kontekst

Kronika tworzona przez kolejne sesje agentów łatwo nasiąka żargonem warsztatowym („w tej bazie”, „w najnowszej dostawie właściciel przesłał plik”, „dodano wpis”) albo językiem gry jako programu („gracz klika na ekranie”, „postać z banera gacha po Uptie III zadaje obrażenia ze skilla 2”). Oba rejestry niszczą spójność czytelniczą dziennika podróży.

## Decyzja

1. Cały widoczny tekst kroniki (karty w `content/`, dziennik `content/co-nowego.md`, opisy widoków i przewodnik `#/o-bazie`) pisany jest z wnętrza świata opowieści i refleksji literackiej.
2. Zestaw `test/jezyk.test.js` renderuje wszystkie trasy kroniki, wycina z nich dosłowne cytaty źródłowe `<div class="zapis-tekst">` i sprawdza widoczny tekst pod kątem zakazanych wyrażeń meta, technicznych i growo-mechanicznych. Naruszenie przerywa `npm test` oraz CI.
3. *(Poprawka 2026-11-30.)* Brama zakazuje tylko terminów, które poza warsztatem nie mają innego znaczenia: angielskich nazw narzędzi (`markdown`, `frontmatter`, `commit`…), żargonu gacha (`gacha`, `uptie`, `threadspin`, `pasywka`) i rachunków walki z zestawień (`HP`, `SP`, „sloty akcji”, „moc bazowa”, „fala 2”, „odporność ×2”…).
4. *(Poprawka 2026-11-30.)* Zwykłych polskich słów brama nie zakazuje, nawet jeśli bywają też słowami warsztatu albo gry: „właściciel”, „baza”, „plik”, „dostawa”, „agent”, „wpis”, „repozytorium”, „gracz”, „rozgrywka”, „interfejs”, „kliknąć”, „baner”, „moneta”, „morale”, „rzadkość”, „ulepszenie”, „rezonans”. Każde z nich pada w setkach zwykłych kontekstów, także w słowach postaci („Właściciel mieszkania naciskał o czynsz”). Sztywny zakaz zmuszał do przeinaczania cytatów. O to, by kronika nie mówiła o sobie, dba redakcja, a nie lista słów. Test `brama języka przepuszcza zwykłe polskie słowa` pilnuje, by takie zakazy nie wróciły.

## Konsekwencje

- Styl kroniki pozostaje jednolity niezależnie od tego, ile kolejnych sesji dopisuje nowe rozdziały.
- Brama nie zastępuje osądu: zdanie o samej kronice („w tej bazie dodano wpis”) trzeba wyłapać przy redakcji, bo słowa w nim są zwykłe.
