# S10 – Tytuły rankingów słowami, których ludzie szukają
Cel: tytuł i H1 strony rankingu mówią potocznie, o co chodzi („Bezrobocie w województwach 2025 – ranking GUS”), zamiast urzędowej nazwy ze skrótami („Przeciętna pow. użytkowa mieszkania na osobę – ranking województw”). Dziś „bezrobocie w województwach” jest na pozycji 52, choć ranking istnieje (docs/SEO.md §1, D19).
Zmieniaj: src/core/seo/ranking-page.ts, src/core/seo/ranking-title.ts (nowy: wybór tytułu i H1 przeniesiony z ranking-page.ts, który ma limit linii), tests/unit/w40-ranking-search-titles.test.ts, tasks/W40-S10-tytuly-rankingow-slowami-wyszukiwarki.md
Wymagane: tests/unit/w40-ranking-search-titles.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/SEO.md D11 i D19, src/core/seo/ranking-page.ts (`buildRankingPage`: `h1`, `title`), src/core/seo/title-names.ts
Zadanie:
- Nowy plik `ranking-title.ts` (tu przenosisz też dotychczasowy wybór tytułu z `buildRankingPage`): potoczna nazwa tematu dla wskaźnika (bez skrótów typu „pow.”, „REGON”, „os.”), najwyżej 28 znaków, żeby tytuł zmieścił się w 65 znakach także dla „warmińsko-mazurskie”.
- Wzór: „<temat> w województwach|powiatach|gminach <rok> – ranking GUS”; ranking gmin w województwie: „<temat> w gminach, woj. <nazwa> <rok> – ranking GUS”, a gdy za długi – krótsze warianty, wszystkie z „GUS” i rokiem.
- H1 = tytuł (D11). Opis (meta description) i zdania wprowadzające bez zmian (pilnują ich testy W39-S01).
- Wskaźniki, których H1 pilnują istniejące testy (lesistość i gęstość zaludnienia – s10; czytelnicy bibliotek – F04 wymaga pełnej nazwy w H1), zostają przy dotychczasowym wzorze.
Gotowe, gdy:
- test: ranking województw stopy bezrobocia ma tytuł i H1 „Bezrobocie w województwach <rok> – ranking GUS”;
- test: na 380 stronach każdy tytuł ≤ 65 znaków i różny; strony z nazwą potoczną mają tytuł = H1, rok i „GUS”, bez „pow.” i „REGON”;
- test: adresy (slugi) rankingów bez zmian (np. `/ranking/stopa-bezrobocia-rejestrowanego/wojewodztwa`);
- test: ranking bez danych (brak roku) ma tytuł bez roku, nadal z „GUS”;
- istniejące testy s10, W39-S01 i audyt przechodzą bez zmian.
Nie ruszaj: src/core/seo/slug.ts, src/core/seo/sentences.ts, istniejących testów, `config/indicators.json`.
Jedno zadanie = 1 zachowanie, 1–4 pliki, 50–150 linii.
Tytuł PR zaczyna się od `[W40-S10]`; opis ma „Po ludzku”.
