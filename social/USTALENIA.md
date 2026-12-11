# Ustalenia – kierunek i zasady (stan na 11.12.2026)

Krótka ściąga ze wszystkich decyzji właściciela z 8–10.12. Szczegóły są w podlinkowanych plikach. **Gdy coś w starszych plikach (`STRATEGIA.md`, `ZASADY.md`, `PUBLIKACJA.md`, `SERIE.md`, `PLAN-2-7-12.md`) mówi inaczej, obowiązuje ten plik, a po nim `FORMAT.md` i `PLAN-TIKTOK.md`.**

## 1. Kierunek (pozycjonowanie)
- **Odchodzimy od krótkich, losowych ciekawostek.** Same pojedyncze fakty bez kontekstu nie interesują ludzi i niczego nie uczą. Filmy mają być na poziomie: najpierw pytanie, potem kontekst i wyjaśnienie, na końcu „co z tego wynika” (`FORMAT.md` §1–3).
- **Faktografia to Polska policzona, pokazana na mapie i wyjaśniona.** Gmina widza, jego region, różnice między miejscami i ich przyczyny.
- **Główne osie:**
  1. **Twoja miejscowość.** To koncept z największym potencjałem na viral i rozwijamy go bez sztywnych ram (`PLAN-TIKTOK.md` §4).
  2. **Polityka na faktach, nie na emocjach.** Obiektywne dane dla kontekstu, bez ocen i bez stron (`FORMAT.md` F5, `PLAN-TIKTOK.md` §5).
  3. **Liczba dnia z GUS.** Filmy w dniu premiery danych (kalendarz w `PLAN-9-15-12.md` §1). Robot, który tego samego dnia pobiera dane na stronę, czeka jako GUS-M01 w `tasks/POMYSLY.md`. Najpierw trzeba sprawdzić źródła API GUS.
- **Mocno eksperymentujemy:** formaty F1–F9, długości od 15 do 90 s, sposób mówienia. Wnioski wyciągamy z wyników z dłuższego okresu, nie po jednym filmie (`FORMAT.md` §10, `PLAN-TIKTOK.md` §7, `WYNIKI.md`).

## 2. Platformy i rytm
- **TikTok jest główny, a ten sam plik idzie na Instagram.** Publikujemy 2–3 filmy dziennie, zwykle o 12:30, 17:30 i 20:00.
- **X odkładamy na później.** Tam lepiej idą wpisy pisane (z grafiką albo bez). Wrócimy do niego, gdy TikTok będzie miał wyniki i opracujemy plan.
- Rytm dnia, tygodnia i miesiąca jest poglądowy, nie trzymamy się go kurczowo (`FORMAT.md` §9).

## 3. Treść filmu
- **To zwykłe filmy.** Bez „Pytaliście”, bez „odpowiadam na komentarz” i bez „Odpowiedz filmem”. Prośby z komentarzy trafiają do planu jako zwykłe filmy. Pod komentarzem można odpisać, że film już jest.
- **Każdy film ma lektora.** Wyjątkiem jest jawnie zaplanowany test bez lektora. Quiz „zgadnij” też ma lektora (decyzja 10.12).
- **Na ekranie i w lektorze nie podajemy źródła.** Bez „dane GUS” i bez „według GUS”, podajemy tylko rok.
- **Quiz:** odpowiedź pada w filmie. Nigdy nie umieszczamy jej w opisie ani w lokalizacji.
- **Wymowa:** mówimy „po sześćdziesiątym piątym roku życia”, a nie „po sześćdziesiątce piątce” ani „sześćdziesiąt pięć plus”. Liczby w tekście lektora zapisujemy słowami.
- **Sprawdzamy, czy liczba ma sens w rzeczywistości.** Przykład: gminy bez lasu nie istnieją, więc najniższe wartości opisujemy jako „prawie bez lasu”.

## 4. Opis i publikacja
- **Do 5 hashtagów:** 2 tematyczne i stałe `#ciekawostki #polska #mapa`. Bez `#faktografia`.
- W opisie nie piszemy „Dane: GUS” ani nie podajemy źródła.
- Lokalizację oznaczamy w filmach o miejscu, a w quizach nie.
- Opis to jedno albo dwa krótkie zdania: pytanie lub teza i zachęta do komentarza („A u ciebie?”).

## 5. Głos i produkcja
- **Głos: Mikail** (ElevenLabs, voice_id `emx2zGfwHEge0NfDgmgA`, model `eleven_v4`), wariant **„A naturalny”** bez znaczników. Brzmi jak zwykły chłopak przed mikrofonem, nie jak lektor. Próbki są w `glosy-proby/`.
- **Na film robimy jedno nagranie i nie powtarzamy generowania.** Gdy coś nie gra, poprawiamy cięcia albo scenę, a nie nagranie.
- **Oddechy i cięcia:** naturalne pauzy zostają, tempo jest dobre. Nie może być słychać urwanych oddechów ani podwojonych oddechów. Sceny tniemy w połowie przerwy między słowami (pole `wycinek`).
- Generator jest w prywatnym repo `olubiec/rolki`, pliki scen w `rolki/NN-nazwa.json`, a przebieg pracy w `PRODUKCJA.md`. Przed nagraniem robimy darmowy podgląd (`--podglad`), a po renderze sprawdzamy klatki.
- Subagentów używamy oszczędnie.

## 6. Gdzie jesteśmy
- **Opublikowane lub gotowe:** las – zgadnij (wersja 2) i rolki 25–32 (8–10.12). Lista jest w `PLAN-9-15-12.md` §2.
- **Następne:**
  - **pt 11.12:** R04 Kraków, Łódź czy Wrocław (12:30), N3 Gdańsk i Gdynia z Szemudem (17:30), N6 dochody gmin (20:00).
  - **nd 13.12:** A3 Mosina.
  - Pełny plan do 15.12 jest w `PLAN-9-15-12.md`, zarys do 23.12 też tam.
- **Do zrobienia poza filmami:** sprawdzić źródła API GUS do robota GUS-M01. Wymaga dopuszczenia hostów `api.stat.gov.pl`, `api-dbw.stat.gov.pl` i `bdl.stat.gov.pl` w sieci sesji.
