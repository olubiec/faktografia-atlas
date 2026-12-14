# S13 – Ranking z sekcją „Co ciekawego w tym rankingu”, różną dla każdego wskaźnika
Cel: strona rankingu to dziś opis, mapa i długa tabela – na każdej stronie ten sam układ. Nad tabelą pojawiają się 3–4 obserwacje policzone z danych tego rankingu: przewaga lidera nad drugim miejscem (gdy ≥ 20%), największy skok w górę i w dół w 10 lat, województwo z największym rozrzutem, miejsce „na przekór” (np. najwyżej w województwie, które jako całość jest nisko). Obserwacja tylko wtedy, gdy przekracza próg – stąd każda strona ma inny zestaw.
Zmieniaj: src/core/seo/ranking-insights.ts (nowy), src/core/seo/ranking-template.ts, tests/unit/w42-ranking-insights.test.ts
Wymagane: tests/unit/w42-ranking-insights.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/SEO.md D11–D12, src/core/seo/ranking-page.ts, src/core/facts/tone-guard.ts
Zadanie: czysta funkcja `rankingInsights(values, units, years)` → lista `{ kind, sentence, teryt[] }`; w szablonie sekcja z listą zdań i linkami do stron miejsc. Zdania z liczbą, rokiem i „GUS”, ton jak w słowniku tonu.
Gotowe, gdy:
- test na nagranych wartościach dwóch wskaźników daje różne zestawy obserwacji;
- test: lider z przewagą 5% nie daje zdania o przewadze;
- `pnpm build`: audyt bez nowych błędów, `template-share` nie rośnie.
Nie ruszaj: ranking-page.ts (opis meta), istniejących testów.
Tytuł PR zaczyna się od `[W42-S13]`; opis ma „Po ludzku”.
