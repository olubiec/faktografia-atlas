# S12 – Karty „Co wyróżnia” na stronie miejsca wyglądają jak na stronie startowej
Cel: statyczna strona miejsca pokazuje przy każdej karcie ten sam prosty obrazek co aplikacja (od 13.12.2026): dwa słupki z podpisem i liczbą (wobec typowego miejsca, zmiana w 10 lat, na tle sąsiadów) albo skalę „najmniej – najwięcej” z kropką (na tle kraju), a tytułem karty jest nazwa wskaźnika. Dziś karta ma tylko nagłówek „{wskaźnik} – {miejsce}”, duży tekst i zdanie.
Zmieniaj: src/core/seo/highlight-page.ts, tests/unit/w41-unit-page-highlight-visual.test.ts
Wymagane: tests/unit/w41-unit-page-highlight-visual.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: src/view/highlights/HighlightContext.tsx (wzór: `Bars`, `Scale`), src/core/seo/highlight-page.ts (`highlightsHtml`), docs/STYL.md
Zadanie:
- W `highlightsHtml` dla każdej karty dopisz HTML z klasami Tailwind z tokenów: dla M/Z/S dwa wiersze „podpis … liczba” z paskiem (`div` z szerokością w %, przy wartości ujemnej bez pasków), dla K/R/T skalę z kropką i podpisami „najmniej” / „najwięcej”. Tekst wyłącznie przez `escapeHtml`; obrazek z `role="img"` i `aria-label` ze zdaniem.
- Logikę pozycji i wierszy wydziel do funkcji czystej w tym samym pliku (testowalna bez DOM).
Gotowe, gdy:
- test: karta M daje dwa wiersze (miejsce i „typowa gmina”) z szerokościami 100% i ≈ ratio⁻¹; karta Z – wiersze z latami; karta K z miejscem 1 – kropka na brzegu „najwięcej”;
- test: w HTML nie ma `<script`, `style` zawiera tylko `width:`/`left:` w %;
- `pnpm build` bez nowych błędów audytu; strona największa nadal < limitu z audytu.
Nie ruszaj: src/core/seo/page-template.ts, src/core/seo/unit-page.ts, istniejących testów.
Tytuł PR zaczyna się od `[W41-S12]`; opis ma „Po ludzku”.
