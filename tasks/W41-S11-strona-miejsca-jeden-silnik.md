# S11 – Strona miejsca bez sprzecznych zdań z dwóch silników
Cel: wstęp strony miejsca opowiada o tym, co naprawdę wyróżnia to miejsce. Dziś strona `/miasto/bialystok` ma pod H1 siedem zdań ze starego silnika faktów (F1–F9), m.in. „Najlepsze miejsce w kraju: „Ludność korzystająca z kanalizacji” – 13. miejsce na 380” i „Najsłabsze miejsce w kraju: … 276. miejsce”, a dopiero niżej karty wyróżników z innymi faktami. Na powiecie garwolińskim „najlepsze miejsce” to 41. na 380.
Zmieniaj: src/core/seo/unit-page.ts, src/core/seo/fact-lead.ts, tests/unit/w41-unit-page-lead.test.ts
Wymagane: tests/unit/w41-unit-page-lead.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §9, docs/SEO.md D11, src/core/seo/unit-page.ts, src/core/seo/fact-lead.ts
Zadanie:
- Wstęp = 1 zdanie o ludności i zmianie (zostaje) + najwyżej 2 zdania z dwóch najmocniejszych wyróżników (te same rekordy co karty, `highlightSentence`), bez powtórzenia faktu, który jest kartą główną.
- Zdania „Najlepsze/Najsłabsze miejsce w kraju” tylko gdy miejsce jest w pierwszych albo ostatnich 10% jednostek poziomu; inaczej ich nie ma.
- Gdy plik wyróżników nie ma tej jednostki – dotychczasowy wstęp (fallback bez zmian).
Gotowe, gdy:
- test na nagranym pliku wyróżników: wstęp ma ≤ 3 zdania, drugie i trzecie pochodzą z wyróżników jednostki;
- test: „Najlepsze miejsce w kraju” z miejscem 41 na 380 nie pojawia się, z miejscem 3 na 380 – tak;
- `pnpm build`: audyt bez nowych błędów; w PR wklej wstęp 3 stron przed i po.
Nie ruszaj: src/core/seo/page-template.ts, src/core/seo/highlight-page.ts, istniejących testów.
Tytuł PR zaczyna się od `[W41-S11]`; opis ma „Po ludzku”.
