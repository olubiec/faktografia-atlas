# Gdzie co jest – mapa repozytorium

## Foldery
- `src/` – kod strony: `src/core` to czysta logika (liczenie, dane, adresy), `src/view` to ekrany i przyciski (React).
- `public/` – pliki podawane wprost przeglądarce: dane GUS (`public/data`), granice map (`public/geo`), logo, ikony.
- `tests/` – testy: `tests/unit` (szybkie, Vitest), `tests/e2e` (klikanie w prawdziwej przeglądarce, Playwright), `tests/fixtures` (nagrane odpowiedzi GUS).
- `scripts/` – programy uruchamiane poza stroną: pobieranie danych GUS (`data`), mapy (`geo`), SEO (`seo`), zrzuty ekranu (`shots.mjs`).
- `data/` – pomocnicze dane robota (części wskaźników), czytane przez skrypty.
- `config/` – ustawienia treści: lista wskaźników, kolory i kroje (`tokens.json`), tematy, SEO.
- `docs/` – dokumenty opisane niżej.
- `social/` – marketing w mediach społecznościowych: strategia, zasady rolek, bank tematów, plan publikacji, wyniki (start: `social/README.md`).
- `tasks/` – zadania dla sesji Claude: `SZABLON.md` (wzór zadania), `POMYSLY.md` (lista na później) i pliki bieżących zadań `W<fala>-<id>-*.md` (zrobione się usuwa).
- `.github/` – automaty GitHuba (testy, pobieranie danych, SEO) i szablon opisu PR.

## Dokumenty w `docs/`
- `PRODUKT.md` – co budujemy i co widzi użytkownik; przy ekranach ma pierwszeństwo.
- `STAN.md` – gdzie jesteśmy teraz: co działa, co do sprawdzenia, decyzje (do ok. 100 linii).
- `STAN-ARCHIWUM.md` – starsze wpisy przeniesione ze STAN.md.
- `STYL.md` – wygląd: kolory, kroje, odstępy, zasady rysowania.
- `ARCHITEKTURA.md` – z czego zbudowana jest strona, warstwy, dane i kontrakty plików.
- `FALE.md` – jak Claude prowadzi zadania i fale, zasady stałe.
- `ELEMENTY.md` – rejestr wszystkiego z zewnątrz (pakiety, dane, usługi) z licencjami.
- `INSPIRACJE.md` – cudze projekty, z których wolno brać pomysły (z licencją).
- `SEO.md` – strategia widoczności w wyszukiwarkach; `SEO-AUTOMAT.md` – automaty SEO i codzienna rutyna.
- `KONCEPT-ODKRYCIA.md`, `KONCEPT-ODKRYCIA-V2.md` – jak działają „Odkrycia” (fakty o miejscach); cytowane w kodzie.
- `KONCEPT-WYROZNIKI.md` – „wyróżniki miejsca”: algorytm 4–8 najciekawszych faktów dla każdej gminy, powiatu i województwa (panel w profilu, treść i tytuły stron miejsc pod SEO).
- `data-sources.md` – skąd są mapy i dane; `data-report.md` – raport kompletności danych (generuje skrypt); `data/bdl-mapping.md` – jak kody GUS przekładamy na TERYT.
- `research/` – raporty, na które powołują się kod lub testy: przegląd faktów (`F01-…`) i wyróżników (`H02-…`), generowane skryptami; `u/U08.md` (ścieżki użytkownika, cytowane w testach e2e).

Stare plany, prompty, zrzuty i zrobione zadania usunięto 28.11.2026 i 11.12.2026 – są w historii git.
