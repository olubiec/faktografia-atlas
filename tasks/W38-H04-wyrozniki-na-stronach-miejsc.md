# H04 – Wyróżniki na statycznych stronach miejsc (tytuł, opis, treść, linki, dane strukturalne)
Cel: każda strona `/wojewodztwo/…`, `/powiat/…`, `/gmina/…` ma unikalny tytuł i opis z faktu głównego, sekcję „Co wyróżnia {miejsce}” w HTML bez JS, linki do rankingów, sąsiadów i podobnych miejsc oraz wyróżniki w danych strukturalnych – pod frazy „{miejsce} + {wskaźnik}”.
Zmieniaj: src/core/seo/highlight-page.ts, src/core/seo/unit-page.ts, src/core/seo/page-template.ts, src/core/seo/audit.ts, scripts/seo/build-pages.mjs, tests/unit/w38-h04-highlight-seo.test.ts
Wymagane: tests/unit/w38-h04-highlight-seo.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §6 i §9, docs/SEO-AUTOMAT.md §11, docs/SEO.md §3 (D7, D8, D10), src/core/seo/unit-page.ts, src/core/seo/fact-lead.ts, src/core/seo/page-template.ts, src/core/seo/sentences.ts (`pageTitle`, `pageDescription`), src/core/seo/audit.ts, src/core/seo/html.ts, scripts/seo/build-pages.mjs, src/core/highlights/codec.ts i sentences.ts (z H02), config/highlights.json (`phrases`)

Zadanie:
1. `highlight-page.ts` (nowy): z wyróżników jednostki buduje `highlightTitle` (≤ 65 znaków, forma krótka z `phrases`, np. „Wieliczka: 4,8 razy więcej nowych mieszkań niż w typowej gminie”; za długi → `null`), `highlightDescription` (120–160 znaków: zdanie faktu głównego + drugi wyróżnik + „Dane GUS {rok}.”), model sekcji kart (nagłówek „{Temat} – {nazwa}”, liczba, zdanie, źródło, link do rankingu tylko gdy strona rankingu istnieje), linki „Podobne pod względem {temat}” (do 3 jednostek tego samego poziomu z tym samym faktem głównym: wskaźnik + typ + kierunek; najpierw to samo województwo, potem punkty; tylko istniejące adresy) i `additionalProperty` (`PropertyValue`: `name`, `value`, `unitText`).
2. `unit-page.ts`: gdy `ctx.highlights` jest podane – tytuł i opis z `highlight-page.ts` (fallback: dotychczasowe `pageTitle` / `pageDescription`), pole `highlights` w modelu strony, szablony wyróżników dopisane do `templates` (audyt). Bez `ctx.highlights` model jest identyczny jak dziś.
3. `page-template.ts`: sekcja `<section aria-labelledby="wyrozniki"><h2>Co wyróżnia {nazwa}</h2>` przed tabelą „Dane GUS”, karty jako `<article>` z `<h3>`; wszystkie teksty przez `escapeHtml`/`escapeAttr`; tylko klasy już używane w szablonie (Tailwind ich nie zgubi); `additionalProperty` w obiekcie `Place` JSON-LD.
4. `audit.ts`: ostrzeżenia „ten sam fakt główny (wskaźnik + typ) na > 15% stron poziomu” i „strona indeksowana z < 4 wyróżnikami”; unikalność tytułów i opisów działa jak dziś (błąd).
5. `build-pages.mjs`: wczytuje `public/data/highlights/<WW>.json` (jak pliki faktów) i przekazuje do modelu strony; mapa strony i `lastmod` bez zmian.

Gotowe, gdy:
- Test: dla powiatu tatrzańskiego z `tests/fixtures/highlights/shard-12.json` (z H02) tytuł zaczyna się od „Powiat tatrzański:” i ma ≤ 65 znaków, opis ma 120–160 znaków i zawiera „63 739” oraz „2025”.
- Test: strona z wyróżnikami ma dokładnie jeden `<h2>` „Co wyróżnia …” i tyle `<article>`, ile wyróżników; wszystkie nazwy i zdania są zescapowane (test z nazwą zawierającą `<`).
- Test: link karty do rankingu pojawia się tylko, gdy adres rankingu jest w zbiorze istniejących stron; „Podobne pod względem…” nie linkuje do siebie i ma ≤ 3 pozycje.
- Test: JSON-LD `Place` ma `additionalProperty` z `PropertyValue` dla każdego wyróżnika z wartością liczbową.
- Test: bez `ctx.highlights` wynik `buildUnitPage` jest identyczny jak przed zmianą (istniejące testy `s06-unit-page`, `f03-unit-page`, `s08-seo-audit` przechodzą bez zmian).
- Test: audyt zgłasza ostrzeżenie, gdy ten sam fakt główny jest na > 15% stron poziomu.
- `pnpm build`: audyt bez błędów, strony gmin w limicie 80 KB; w PR liczba ostrzeżeń audytu przed i po (cel: ostrzeżenie „F2: najniższa” znika) i 5 przykładowych tytułów.
Nie ruszaj: `src/core/seo/sentences.ts`, `fact-lead.ts`, `config/seo.json` (gminy dalej `noindex` – decyzja D7/D10), `src/core/highlights/*`, plików ekranu, workflow, istniejących testów (jeśli przeszkadzają – opisz w PR i zatrzymaj się).
Tytuł PR zaczyna się od `[W38-H04]`; opis ma „Po ludzku” (które strony otworzyć na podglądzie, np. `/powiat/tatrzanski`, `/gmina/wieliczka-…`, `/wojewodztwo/opolskie`; co zobaczyć w karcie przeglądarki i w źródle strony).
