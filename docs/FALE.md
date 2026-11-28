# Fale zadań – jak je prowadzi Claude
Zadania wykonują sesje Claude, a scala właściciel. Dawne pętle (Jules Loop, Orkiestra) i stare plany fal są w historii git.

## Układ
- Zadanie = plik `tasks/W<fala>-<id>-<nazwa>.md` (wzór: `tasks/SZABLON.md`). Numer fali jest w nazwie pliku, osobnej listy fal nie ma.
- Zadania jednej fali nie dzielą plików i nie zależą od siebie, więc idą równolegle.
- Pomysły i zadania na później: jedna lista `tasks/POMYSLY.md`. Przed startem rozpisuje się je na nowo według szablonu.
- Zrobione pliki zadań się usuwa (zostają w historii git); stan opisuje `docs/STAN.md`.

## Przebieg fali
1. **Sesja startowa** (prompt startowy): wrzuca pliki fali na `main`, potem dla każdego `tasks/W<N>-*.md` uruchamia osobną sesję Claude (`create_session`) i kończy. Nie wykonuje zadań sama.
2. **Sesja zadania**: czyta swój jeden plik, pracuje na gałęzi `claude/<id>` od `origin/main`, zgodnie z `AGENTS.md`, otwiera PR `[W<N>-<id>]` z „Po ludzku”. Nie scala.
3. **Właściciel**: ogląda podgląd Vercel, scala zielone PR-y (lub odsyła z uwagą), potem puszcza następną falę.
4. **Po fali** Claude aktualizuje `docs/STAN.md`, usuwa zrobione pliki zadań i podaje listę do kontroli właściciela.

## Kontrola w sesji zadania
- Zakres: `git diff --name-only origin/main...HEAD` tylko z „Zmieniaj” i „Wymagane”.
- Usunięcia: `git diff --name-status --diff-filter=D origin/main...HEAD` puste.
- Aktualizacja gałęzi: tylko `git merge origin/main`.
- Zielone `pnpm lint && pnpm typecheck && pnpm test && pnpm build`, e2e z `@S<n>` w nazwie, jeśli zadanie je ma.

## Zasady stałe (przeniesione z dawnego WORKFLOW.md)
- **Jedno źródło prawdy na temat.** Nie trzymamy kilku planów ani starych instrukcji w repo – stare wersje są w historii git.
- **`docs/STAN.md` do ok. 100 linii** (pilnuje test `docs-no-conflict-markers`); starsze wpisy przenosimy do `docs/STAN-ARCHIWUM.md`.
- **`AGENTS.md` krótko** (ok. 30–80 linii) – za długi plik model ignoruje. `CLAUDE.md` ma jedną linię `@AGENTS.md`.
- **Bramka fali:** następna fala dopiero po zielonym CI na `main` po scaleniu poprzedniej. Dwa zadania jednej fali nie dotykają tego samego pliku.
- **Research to wsparcie, nie źródło prawdy.** Raport (Deep Research, Haiku, inny model) przed decyzją przechodzi weryfikację: maks. 10 kluczowych twierdzeń, każde POTWIERDZONE (z otwartym linkiem) / NIEPOTWIERDZONE / SPRZECZNE; osobno: czy pakiet istnieje w rejestrze, licencja, data wydania. Raport z sesji bez dostępu do sieci odrzucamy w całości.
- **Czego unikać:** długich instrukcji i wielu planów naraz; scalania bez zielonego CI i obejrzenia podglądu; narzędzi i ustawień podanych przez AI bez sprawdzenia w dokumentacji; automatów „na zapas”; własnego kodu tam, gdzie jest gotowy pakiet lub usługa; elementu bez sprawdzonej licencji i wpisu w `docs/ELEMENTY.md`.
- **Tablica „Kalendarium danych”:** jedno zgłoszenie z etykietą `kalendarium`, które robot (`calendar-board.yml`) tylko nadpisuje; właściciel przypina je raz ręcznie. Liczby zna tylko robot z plików danych.
