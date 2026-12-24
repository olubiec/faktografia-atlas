# Social media – Faktografia

Filmy o Polsce w liczbach na TikToka (główny) i Instagram (ten sam plik). Tu są zasady, plan, pliki filmów i wyniki.

## Co tu jest
| Plik / folder | Po co | Kiedy otwierasz |
|---|---|---|
| [`MATERIALY.md`](MATERIALY.md) | **lista wszystkich filmów ze statusem: co poszło, a co nie** | po każdej publikacji (zmieniasz status) |
| [`PLAN.md`](PLAN.md) | filmy dzień po dniu (teraz: 24.12–16.01) | codziennie |
| [`ZASADY.md`](ZASADY.md) | wszystkie zasady: treść, język, opis, głos, generator | przed nagraniem i publikacją |
| [`WYNIKI.md`](WYNIKI.md) + [`wyniki.csv`](wyniki.csv) | statystyki i wnioski | 48 h po publikacji, w niedzielę |
| [`materialy/`](materialy/) | pliki filmów (JSON dla generatora) i opisy, jeden folder na paczkę filmów. Foldery sprzed 28.12 to **archiwum** w starym wyglądzie: nie wzorujemy się na nich | przy renderze i publikacji |
| [`marka/`](marka/) | zdjęcie profilowe, baner, szablony relacji | rzadko |
| [`wiedza/`](wiedza/) | tło: ton i pozycjonowanie, bank tematów, gotowe odpowiedzi na komentarze, pomysły na wzrost poza algorytmem | przy planowaniu |

## Statusy w `MATERIALY.md`
✅ poszło · 🟡 gotowe, nie poszło · ✏️ szkic · ⛔ porzucone · ❓ sprawdzić (nie wiemy – potwierdź w TikTok Studio)

## Jak zrobić film (5 kroków)
1. Weź temat z [`PLAN.md`](PLAN.md) (albo z `wiedza/TEMATY.md`) i sprawdź go testem z `ZASADY.md` §4.
2. Skopiuj JSON filmu z tej samej serii (`materialy/tydzien-28.12-10.01/`), dodaj nowy do folderu bieżącej paczki, a wiersz ze statusem ✏️ do `MATERIALY.md`.
3. Nagraj głos i wyrenderuj **tylko generatorem `olubiec/rolki`** (`ZASADY.md` §8). Gotowy film → status 🟡.
4. Opublikuj według `ZASADY.md` §7 (opis z `materialy/<tydzień>/OPISY.md`) → status ✅.
5. Po 48 h dopisz wiersz do `wyniki.csv`.

**Wideo, nagrania i obrazy nie trafiają do git** (Dysk Google albo folder `wyjscie/` generatora).

## Stare rzeczy
23.12.2026 skrócono `wiedza/` do tego, co nadal obowiązuje. Stare plany, scenariusze, porzucone rolki (T01–T24, 08–24), wpisy na X i dawne wytyczne usunięto 22.12.2026 przy porządkach. Są w historii git (wszystko sprzed tej zmiany). Co z nich poszło, a co nie – zapisane w `MATERIALY.md`.
