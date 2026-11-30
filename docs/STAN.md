# Stan – 30.11.2026

## Stan na 30.11.2026 (social: pierwsza rolka gotowa, wzorzec formatu; sekcje niżej są starsze – tam, gdzie się różnią, obowiązuje ta)
Aktualizacja na polecenie właściciela (30.11). Zmiany tylko w `social/`, `docs/STAN.md` i plikach rolki; kod strony bez zmian.

| Co | Gdzie | Efekt |
|---|---|---|
| Rolka „gęstość zaludnienia” | PR #765 (czeka na scalenie) | 53,1 s, 9:16, 30 fps; mapa jako oś z najazdami, tabela i wykresy, finał: strona faktografia.eu ze scrollem; głos „Faktografia lektor v2” (eleven_v3) |
| Wzorzec formatu | `social/ROLKI.md` §6.11, `social/rolki/2026-11-30-mapa-gestosc.*` | kolejne rolki to kopia wejścia z nowym skryptem |
| Dwa pliki wyjściowe | `rolka.mp4`, `rolka-bez-podkladu.mp4` | bez podkładu na TikTok i IG (modny, cichy dźwięk dodany w aplikacji), z podkładem na X i jako zapas |
| Wytyczne | `social/ZASADY.md`, `ROLKI.md`, `GMINY.md`, `2026-11-30.md` | źródło GUS bez „Dane: GUS.” w głosie; jednostka w głosie raz; mapa nie szarzeje; dźwięk z aplikacji zamiast „bez modnych utworów” |

**Decyzje właściciela (30.11):** #765 scalony; wymowa odsłuchana, jest dobra; plan ElevenLabs (droższy) ma licencję komercyjną; **na razie brak planów marketingowych na kolejne dni** (właściciel planuje przebudowę), więc Gmina #1, mapa 4:5 i karuzela nie są w toku. Tydzień z `social/2026-11-30.md` zostaje jako szkic do wznowienia. Po 2–3 filmach porównać zasięg z dźwiękiem z aplikacji i bez.


## Stan na 28.11.2026 (SEO W35 S14–S17 scalone; sekcje niżej są starsze – tam, gdzie się różnią, obowiązuje ta)
Plan i rutyna: `docs/SEO-AUTOMAT.md`. Scalone na polecenie właściciela (28.11, „scalaj wszystkie”); lint, typecheck, build lokalnie zielone, testy zadań zielone (pełny przebieg lokalnie: 3–4 testy `ui-global-legend-all` przekraczały limit 10 s przy obciążeniu, osobno przechodzą). CI testów w chwili scalania jeszcze trwało – **do sprawdzenia na `main`**.

| Co | PR | Efekt |
|---|---|---|
| W35-S14 mapa do Google | #724 | `seo-sitemap-submit.yml`: po wdrożeniu produkcji PUT mapy do Search Console + status w podsumowaniu (wymaga konta usługi z uprawnieniem „Pełne” – nadane 28.11) |
| W35-S15 kontrola indeksowania | #722 | raport tygodniowy: obracana próbka 150 adresów, kursor i `coverage` w `gsc-state`, flaga spadku > 20 pp |
| W35-S16 strażnik treści | #725 | `seo-live-check.yml`: po wdrożeniu i raz na dobę; problem = zgłoszenie `seo-alert` |
| W35-S17 IndexNow | #723 | pełna lista adresów przy pierwszym przebiegu + harmonogram dobowy |

**Do zrobienia przez właściciela:** w Actions uruchomić ręcznie „SEO – IndexNow” i „SEO – sitemap” (Run workflow); sprawdzić, czy zgłoszenia `seo-alert` nie ma; test na żywo `sitemap.xml` w GSC wyszedł zielony 28.11. Uwaga: skaner sekretów mógł zgłosić publiczny klucz IndexNow w historii #723 – nie jest sekretem.

## Stan na 23.11.2026 (SEO W25 S01–S13 i „Odkrycia” W26 F01–F06 scalone; sekcje niżej są starsze – tam, gdzie się różnią, obowiązuje ta)
Scalone autonomicznie na polecenie właściciela (22.11, „bądź decyzyjny”). Przed scaleniem każdego PR: `pnpm lint`, `typecheck`, `test`, `build` (audyt SEO) lokalnie zielone; e2e danej fali uruchomione lokalnie. Pełne e2e w CI na `main` od wcześniej czerwone / przekracza 20 min – **do sprawdzenia**.

| Status | Praca | PR | Co dało |
|---|---|---|---|
| ✅ scalone | W25-S01, S02, S04, S13 robots, prawdziwe 404, dane strukturalne, adres na kartach | (fala S-1) | podstawy techniczne SEO |
| ✅ scalone | W25-S03 meta, kanoniczne adresy, obrazek OG | #653 | `src/core/seo/site.ts`, `public/og/faktografia.png` |
| ✅ scalone | W25-S05 adresy miejsc (slugi) | #654 | `/wojewodztwo/…`, `/powiat/…`, `/gmina/…` |
| ✅ scalone | W25-S06 model strony miejsca | #655 | zdania z danych, profil 12 wskaźników |
| ✅ scalone | W25-S07 generator stron miejsc | #656 | 2809 stron statycznych (396 indeksowanych; gminy `noindex` – `config/seo.json`, decyzja D7) |
| ✅ scalone | W25-S08 strażnik jakości SEO | #657 | audyt przy `pnpm build`; błąd = czerwony build |
| ✅ scalone | W25-S09 linki wewnętrzne | #659 | „Strona miejsca →” w profilu, `/miejsca`, link w stopce |
| ✅ scalone | W25-S10 strony rankingów | #662 | 381 stron `/ranking/…` (41 indeksowanych) |
| ✅ scalone | W25-S11 IndexNow | #661 | workflow `seo-indexnow.yml` |
| ✅ scalone | W25-S12 raport Search Console | #663 | workflow `seo-weekly.yml` (wymaga sekretów GSC) |
| ✅ scalone | W26-F01 silnik faktów | #660 | `public/data/facts/*`, `facts-start.json`; przegląd 50 gmin: `docs/research/F01-przeglad-faktow.md` |
| ✅ scalone | W26-F02 start „Odkrycia” | #667 | zamiast „Przykładów”: Twoje miejsce (3 fakty), Odkrycie dnia, 4 zestawienia, Twoja okolica, Twój bliźniak |
| ✅ scalone | W26-F03 fakty na stronach miejsc | #665 | sąsiedzi, bliźniak, lead z faktami (3 fakty na 81% stron) |
| ✅ scalone | W26-F04 tematy i zestawienia | #666 | 7 stron `/temat/…`, 26 `/zestawienie/…`, `/zestawienia`; krótsze tytuły rankingów (108 ostrzeżeń → 0) |
| ✅ scalone | W26-F05 nowe dane GUS, kalendarz, lokalizacja | #668 | robot otwiera PR „Nowe dane GUS” na każdy nowy rok wskaźnika (bez automatycznego scalania); kalendarz tematów; „Użyj mojej lokalizacji” |
| ✅ scalone | W26-F06 sygnały Search Console | #664 | `trendBoost`, „Tematy do rozważenia” (workflow `gsc-trend-boost.yml`) |
| ✅ main | poprawki po fali | 07d780d, d568050 | test ścieżki S1a sprawdza „Odkrycia”; `vercel.json`: `geolocation=(self)` (tylko nasza domena; kamera i mikrofon dalej wyłączone) |

**Do sprawdzenia przez właściciela:** `/` na telefonie – sekcja „Odkrycia”: wpisz miejscowość → 3 fakty, „Zmień miejsce”, „Użyj mojej lokalizacji” (przeglądarka zapyta o zgodę); `/gmina/<nazwa>`, `/powiat/…`, `/ranking/…`, `/temat/…`, `/zestawienia`, `/miejsca`; czy zdania faktów brzmią naturalnie (próbka 50 gmin w `docs/research/F01-przeglad-faktow.md`).

**Do zrobienia przez właściciela:** workflow „Update snapshots” (zmienił się start i stopka); sekrety Search Console dla `seo-weekly.yml` i `gsc-trend-boost.yml`; zgłoszenie `sitemap.xml` w Search Console.

**Znane ograniczenia:** audyt ma 1 ostrzeżenie – zdanie „F2: najniższa w województwie” na 37% stron (próg 30%); wymaga osobnego zadania w silniku faktów (zmiana wagi 0.7→0.6 dała tylko 35%). Strony „Nowe dane GUS” pojawią się dopiero po pierwszym PR robota. Kalendarz tematów liczy miesiąc z dnia przebiegu robota.

**Dalej:** F-3 (listy po S10) i zadanie na różnorodność zdań F2.


## Stan na 21.11.2026 (fala 1 etapu C i „Jedna mapa” scalone; sekcje niżej są starsze – tam, gdzie się różnią, obowiązuje ta)
`main` = commit ccc3ab1 ([M7] #613). Fala 1 etapu C (PLAN-FALE-C.md (historia git)) jest scalona; fale 2–4 czekają na polecenie właściciela. Wygląd i zachowanie na telefonie: „do sprawdzenia” przez właściciela na faktografia.eu.

| Status | Praca | PR / commit | Co dało |
|---|---|---|---|
| ✅ scalone | W24-C01 „Wybierz dane”: okno na cały ekran, bez „Moich wskaźników” na mapie, dolny pasek wyżej; potem bez grupy „Najważniejsze” | 1ba51f7, 2c5fd20 | wskaźniki w grupach z biblioteki |
| ✅ scalone | W24-C02 wejście do mapy: lekkie przybliżenie, kod mapy ładowany przed przejściem | 12c9bd2, a760015 | koniec „zamknij i otwórz” |
| ✅ scalone | W24-C03 audyt układu | 1c805f5 | raport C03-audyt-ukladu.md (historia git) (zasłonięcia, powtórzenia, moduły wspólne) |
| ✅ scalone | „Jedna mapa” M1–M7 (PLAN-JEDNA-MAPA.md (historia git)) | #605–#613 | wspólny kadr plakatu i mapy, sygnał gotowości mapy, dojazd kamery, dotyk w tle startu, okładka z płynnym przejściem kolorów, mapa otwiera się ze wskaźnikiem z tła |

**Do sprawdzenia przez właściciela:** `/` → „Otwórz mapę” kilka razy w różnych momentach animacji (bez skoku i zmiany kolorów); stuknięcie w województwo w tle; „Wybierz dane” na telefonie i komputerze; dolny pasek na telefonie.

**Znane ograniczenia:** zrzuty pikselowe do odświeżenia workflowem „Update snapshots” (uruchamia właściciel, po fali 1); znane czerwone testy niezwiązane z tą pracą: jednostkowe `indicator-panel-basic`, `indicator-panel-my`, e2e `map-zoom-out`, `path-s3`; pełne `pnpm test:e2e` nie było uruchomione dla M7. Opcjonalnie, tylko za zgodą: jedna trwała scena mapy dla `/` i `/mapa` zamiast okładki (`mapCover.ts`), jeśli skoki wrócą.

**Fala 4 (21.11, w PR, niescalone):** B14 sprzątanie #626 (+ osobny PR usuwający trasy `/biblioteka`), C09 strażnik układu #627 (+ osobny PR z poprawkami 6 błędów układu). Po scaleniu: „Update snapshots”.

**Dalej:** fala 2 (B13, C04) po wpisaniu „Zakres potwierdzony” na podstawie raportu C03.

- Sekcja „Stan na 20.11.2026” (fala W4 QC, #556–#571) przeniesiona do `docs/STAN-ARCHIWUM.md` 28.11.2026.
- Sekcja 18.11.2026 (FIX6, W2-FIX7, lista „Do zrobienia”) i decyzje z 26–28.10.2026 przeniesione do `docs/STAN-ARCHIWUM.md` 21.11.2026.
- Starsze sekcje (Co działa, Sesja teraz, Plan, Przypomnienia, Znane problemy / dług – stan z 28.10) przeniesione do `docs/STAN-ARCHIWUM.md` 20.11.2026 (U00).

## Decyzje (najnowsze na górze, 1 linia, kto)
- 22.11.2026 · **SEO:** strategia `docs/SEO.md` (diagnoza, decyzje D1–D9, rutyna, narzędzia); zadania W25-S01…S12 (dziś zrobione); `W18-P04` skreślone (zastąpione przez S03) (Claude, na polecenie właściciela)
- 22.11.2026 · **SEO, D1:** domena główna faktografia.eu potwierdzona (faktografia.pl zajęta przez kogoś innego – karty udostępniania ją drukują, naprawa W25-S13); właściciel podpiął Search Console, Bing, przekierowanie www i sekret `GSC_SERVICE_ACCOUNT` (Claude, na polecenie właściciela)
- 21.11.2026 · **Plan odchudzony:** po B01–B07 w kolejce tylko B13 i B14 (zmniejszone); B08–B12, B15, U03b, U11b odłożone do `tasks/POMYSLY.md`; zadania historyczne w historii git (Claude, na polecenie właściciela „usuńmy zbędne, odłóżmy na przyszłość”)
- 21.11.2026 · **Etap C rozplanowany** (PLAN-FALE-C.md (historia git)): 4 fale, zadania W24-C01…C09 + B13/B14 dostosowane: okno „Wybierz dane” na cały ekran, „Moje wskaźniki” tylko w Porównaj, płynne wejście do mapy, audyt i wspólne moduły okien/menu/stopki, strona `/` według STYL, testy-strażnicy (Claude, na polecenie właściciela)
- 20.11.2026 · **W4 scalona do `main` (#556–#570) mimo nieukończonego CI** (na polecenie właściciela „scalaj”); pasek +/− zoomu usunięty (#571, na polecenie właściciela); `.gitignore` dla `.claude/worktrees/` nadal czeka na decyzję (Claude, z polecenia właściciela)
- 18.11.2026 · **D1–D10 z PLAN-POPRAWEK.md (historia git) zatwierdzone** (decyzja oddana Claude przez właściciela); zgoda na zmianę **tylko miejsca kliknięcia** w testach mobilnych dla FIX7 (`s15-mobile`, `mobile-tooltip`, `profile-mobile`), bez zmiany asercji; scalanie dokumentacji bez sprawdzania kodu (Ty)
- Starsze wpisy (21–25.10.2026), „Pomiar fal” (F1–F13) i szczegóły F8–F14: `docs/STAN-ARCHIWUM.md`; fale Q/P: `docs/FALE.md`.
