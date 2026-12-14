# S11 – Ranking „przeciętna powierzchnia użytkowa 1 mieszkania” (BDL 60572) dla województw i powiatów
Cel: pytanie „w którym województwie według GUS przeciętna powierzchnia użytkowa mieszkania jest największa?” (243 wyświetlenia tygodniowo w Search Console) trafia na ranking tej zmiennej, a nie na ranking powierzchni „na osobę”.
Zmieniaj: tasks/W41-S11-ranking-powierzchnia-mieszkania.md, config/seo.json, scripts/data/fetch-values.mjs, tests/unit/w41-s11-library-ranking.test.ts, tests/unit/s07-sitemap.test.ts, src/core/seo/ranking-page.ts, src/core/seo/ranking-template.ts, scripts/seo/build-pages.mjs, public/data/values/b60572.json
Wymagane: tests/unit/w41-s11-library-ranking.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/SEO.md (§2 wnioski z 14.12, §3 D13 i D19, §4 S-7), src/core/seo/ranking-page.ts, scripts/data/fetch-values.mjs
Decyzja: D13 (zatwierdzona 13.12.2026) – wpis w `config/seo.json` i zmiany w skryptach danych potrzebne do tej jednej zmiennej. Wartości pobiera wyłącznie robot („Fetch data” w GitHub Actions); żadnego API GUS w kodzie strony ani z sesji.
Zadanie:
- Etap 1 (konfiguracja i robot): w `config/seo.json` lista `libraryRankings` z jednym wpisem `b60572` (bdlVarId 60572, nazwa, jednostka m², poziomy woj i pow: `minLevel: "pow"`, temat do tytułu „Powierzchnia mieszkania”, lider „Największe mieszkania”, `seeAlso: ["dwelling-area-per-person"]`). `scripts/data/fetch-values.mjs` pobiera te zmienne obok `config/indicators.json` (bez gmin) do `public/data/values/b60572.json`. Mapa i profil bez zmian (zmienna nie trafia do `config/indicators.json`).
- Jeśli `public/data/values/b60572.json` jeszcze nie ma: PR opisuje, który workflow uruchomić, i sesja się zatrzymuje. Po scaleniu danych na main ta sama gałąź (`git merge origin/main`) robi etap 2.
- Etap 2 (strony): strony `/ranking/<slug>/wojewodztwa` i `/ranking/<slug>/powiaty` z tym samym układem co pozostałe rankingi (tabela, mapa, wyjaśnienie, okruszki), bez rankingu gmin.
Gotowe, gdy:
- `config/seo.json` ma dokładnie jeden wpis `libraryRankings` dla `b60572` (bdlVarId 60572, minLevel `pow`), a `indexGminy` zostaje `false`.
- Lista robota (funkcja w `fetch-values.mjs`) zawiera wszystkie wskaźniki z `config/indicators.json` i `b60572`; `--only=b60572` zostawia tylko ją; dla `b60572` robot pyta BDL wyłącznie o poziomy 2 i 5 (sprawdzone na zmyślonym `fetchFn`, bez sieci).
- Tytuł strony województw: „Powierzchnia mieszkania w województwach <rok> – ranking GUS” (powiaty: „… w powiatach …”), ≤ 65 znaków.
- Opis zaczyna się od „Największe mieszkania: <lider> – <wartość> m² (GUS, <rok>)”, 70–160 znaków.
- Ranking „na osobę” (`dwelling-area-per-person`, ten sam poziom) i nowa strona linkują do siebie w sekcji „Zobacz też”.
- Nie powstaje strona rankingu gmin dla `b60572`; budowa przechodzi także bez pliku `public/data/values/b60572.json` (wtedy stron po prostu nie ma).
Nie ruszaj: config/indicators.json, mapy i profilu, `.github/workflows/`, istniejących asercji (wyjątek: `s07-sitemap` sprawdza całe `config/seo.json` – dopisany klucz `libraryRankings` wymusza rozszerzenie oczekiwanego obiektu; `indexGminy: false` zostaje).
Tytuł PR zaczyna się od `[W41-S11]`; opis ma „Po ludzku”.
