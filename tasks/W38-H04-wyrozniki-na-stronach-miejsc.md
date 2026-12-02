# H04 – Wyróżniki na statycznych stronach miejsc (tytuł z najlepszego faktu, opis, treść, linki, dane strukturalne)
Status: **wdrożone** 02.12.2026 na gałęzi `claude/cool-cori-nxespz`. Plik zostaje jako specyfikacja. Krótkie formy w dopełniaczu w `config/highlights.json` → `phrases` (pole `indicators` ma tylko wskaźniki główne – wpis zmiennej biblioteki zmieniłby jej kategorię i wagę). Szablony wyróżników w audycie jako `H-{szablon}:{wskaźnik}`. Sekcja HTML w `highlight-page.ts` (`highlightsHtml`), bo `page-template.ts` jest przy limicie linii. Gminy dalej `noindex` – indeksowanie partiami (najpierw > 10 tys. mieszkańców) to zadanie B4 po ≥ 4 tygodniach obserwacji.
Cel: każda strona `/wojewodztwo/…`, `/powiat/…`, `/gmina/…` pokazuje to samo, co panel na stronie startowej i w profilu: tytuł i opis z najmocniejszego wyróżnika, sekcję „Co wyróżnia {miejsce}” w HTML bez JS (te same karty z `highlightCards()`), linki do rankingów, sąsiadów i podobnych miejsc oraz wyróżniki w danych strukturalnych – pod frazy „{miejsce} + {temat}”.
Zmieniaj: src/core/seo/highlight-page.ts, src/core/seo/unit-page.ts, src/core/seo/page-template.ts, src/core/seo/audit.ts, scripts/seo/build-pages.mjs, config/highlights.json, tests/unit/w38-h04-highlight-seo.test.ts
Wymagane: tests/unit/w38-h04-highlight-seo.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §6–§9 i §11, docs/SEO-AUTOMAT.md §11, docs/SEO.md §3 (D7, D8, D10), src/core/seo/unit-page.ts, src/core/seo/fact-lead.ts, src/core/seo/page-template.ts, src/core/seo/sentences.ts (`pageTitle`, `pageDescription`), src/core/seo/audit.ts, src/core/seo/html.ts, scripts/seo/build-pages.mjs, src/core/highlights/cards.ts, codec.ts, sentences.ts (gotowe – nie zmieniaj), tests/fixtures/highlights/shard-12.json

Zadanie:
1. `highlight-page.ts` (nowy): z kart jednostki buduje
   - `highlightTitle` (≤ 65 znaków) z pierwszego wyróżnika innego niż T/P: M – „{Nazwa}: {4,8 raza więcej} {phrase} niż w typowej gminie”; K1 – „{Nazwa}: najwięcej {phrase} wśród {N} gmin”; R/Kr – „{Nazwa}: {Temat} {wartość} – {k}. wynik w Polsce”; Z – „{Nazwa}: {Temat} {+88%} od {rok0}”. `phrase` z `config/highlights.json` (wskaźniki główne) albo nazwa wskaźnika w formie krótkiej; za długi albo powtórzony na innej stronie → `null` (fallback `pageTitle`);
   - `highlightDescription` (120–160 znaków): zdanie faktu głównego + drugi wyróżnik (skrócony) + „Dane GUS {rok}.”;
   - model sekcji kart (nagłówek „{Temat} – {nazwa}”, liczba, zdanie, źródło, link do rankingu tylko gdy strona rankingu istnieje);
   - „Podobne pod względem {temat}”: do 3 jednostek tego samego poziomu z tym samym faktem głównym (wskaźnik + typ + kierunek), najpierw to samo województwo, tylko istniejące adresy;
   - `additionalProperty` (`PropertyValue`: `name`, `value`, `unitText`).
2. `config/highlights.json`: tylko nowe wpisy `phrase` (krótka forma w dopełniaczu) dla zmiennych biblioteki, które są faktem głównym na ≥ 1% stron poziomu (lista z raportu robota). Nic poza `phrase`.
3. `unit-page.ts`: gdy `ctx.highlights` jest podane – tytuł i opis z `highlight-page.ts` (fallback: `pageTitle` / `pageDescription`), pole `highlights` w modelu, szablony wyróżników (`highlightTemplate`) dopisane do `templates` (audyt). Bez `ctx.highlights` model identyczny jak dziś.
4. `page-template.ts`: `<section aria-labelledby="wyrozniki"><h2>Co wyróżnia {nazwa}</h2>` przed tabelą „Dane GUS”, karty jako `<article>` z `<h3>`; wszystkie teksty przez `escapeHtml`/`escapeAttr`; tylko klasy już używane w szablonie; `additionalProperty` w `Place` JSON-LD.
5. `audit.ts`: ostrzeżenia „ten sam fakt główny (wskaźnik + typ) na > 15% stron poziomu” i „strona indeksowana z < 4 wyróżnikami”; unikalność tytułów i opisów jak dziś (błąd).
6. `build-pages.mjs`: wczytuje `public/data/highlights/<WW>.json` (jak pliki faktów) i przekazuje do modelu strony; mapa strony i `lastmod` bez zmian. Gminy dalej `noindex` – indeksowanie partiami (najpierw > 10 tys. mieszkańców) to osobne zadanie B4 po ≥ 4 tygodniach obserwacji (KONCEPT §11.6).

Gotowe, gdy:
- Test (fixture `shard-12.json`): tytuł powiatu tatrzańskiego zaczyna się od „Powiat tatrzański:”, ma ≤ 65 znaków i liczbę z faktu głównego; opis ma 120–160 znaków i zawiera „2025”.
- Test: tytuł Wieliczki z faktu głównego ≤ 65 znaków; dla faktu bez krótkiej formy i za długiego tytułu – fallback `pageTitle`.
- Test: strona z wyróżnikami ma jeden `<h2>` „Co wyróżnia …” i tyle `<article>`, ile kart; nazwy i zdania zescapowane (test z nazwą zawierającą `<`).
- Test: link karty do rankingu tylko, gdy adres rankingu jest w zbiorze istniejących stron; „Podobne pod względem…” nie linkuje do siebie i ma ≤ 3 pozycje.
- Test: JSON-LD `Place` ma `additionalProperty` z `PropertyValue` dla każdego wyróżnika z wartością liczbową.
- Test: bez `ctx.highlights` wynik `buildUnitPage` jest identyczny jak przed zmianą (istniejące testy `s06-unit-page`, `f03-unit-page`, `s08-seo-audit` przechodzą bez zmian).
- Test: audyt zgłasza ostrzeżenie, gdy ten sam fakt główny jest na > 15% stron poziomu.
- `pnpm build`: audyt bez błędów, strony gmin w limicie 80 KB; w PR liczba ostrzeżeń audytu przed i po (cel: „F2: najniższa” znika) i 5 przykładowych tytułów.
Nie ruszaj: `src/core/seo/sentences.ts`, `fact-lead.ts`, `config/seo.json` (gminy dalej `noindex`), `src/core/highlights/*`, plików ekranu, workflow, istniejących testów (jeśli przeszkadzają – opisz w PR i zatrzymaj się).
Tytuł PR zaczyna się od `[W38-H04]`; opis ma „Po ludzku” (`/powiat/tatrzanski`, `/gmina/wieliczka-…`, `/wojewodztwo/malopolskie`: co widać w karcie przeglądarki i w źródle strony).
