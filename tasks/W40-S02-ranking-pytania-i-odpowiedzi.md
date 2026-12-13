# S02 – Ranking odpowiada na pytania poboczne: najmniej, średnio w Polsce, zmiana od 2015
Cel: strona rankingu ma sekcję „Pytania i odpowiedzi”, w której każda odpowiedź jest jednym zdaniem z liczbą, rokiem i „GUS”. Wyszukiwarka i AI dostają gotowe odpowiedzi na pytania cząstkowe (docs/SEO.md D11, D12).
Zmieniaj: src/core/seo/ranking-page.ts, src/core/seo/ranking-template.ts, tests/unit/w40-ranking-answers.test.ts
Wymagane: tests/unit/w40-ranking-answers.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/SEO.md §1, §2, §3a (D8, D11, D12), src/core/seo/ranking-page.ts (`lead`, `first`, `last`, mediana), src/core/seo/ranking-template.ts, src/core/seo/audit.ts
Zadanie:
- W modelu rankingu (`buildRankingPage`) dodaj pole `answers: { q: string; a: string }[]` (2–4 pozycje, liczone wyłącznie z danych):
  1. „Które <województwo/powiat/gmina> ma najwięcej / najwyższą …?” → lider z wartością i rokiem (kierunek według wartości, nie według `higherIsBetter`).
  2. „Które ma najmniej …?” → ostatni z wartością.
  3. „Ile wynosi … w Polsce (mediana <jednostek>)?” → mediana, ta sama co w `lead`.
  4. Tylko gdy w danych jest rok 2015 i ostatni rok dla co najmniej 90% jednostek: „Gdzie … wzrosło najbardziej od 2015 r.?” → jednostka z największą zmianą (różnica w jednostce wskaźnika, przy % w punktach procentowych).
- Pytania z szablonu dla każdego wskaźnika (krótka nazwa z `shortIndicatorName`); odpowiedź zawsze z „(GUS, <rok>)”.
- W szablonie: sekcja `<section id="pytania">` z `<h2>Pytania i odpowiedzi</h2>`, każde pytanie jako `<h3>`, odpowiedź jako `<p>`, po tabeli. **Bez JSON-LD `FAQPage`** (D12). Tekst przez istniejące funkcje ucieczki HTML.
- Strona bez danych dla poziomu („GUS nie podaje…”) nie ma tej sekcji.
Gotowe, gdy:
- test: ranking województw z nagranych danych ma 3–4 odpowiedzi; pierwsza zawiera nazwę i wartość lidera z tabeli oraz rok, druga ostatniego;
- test: odpowiedź 4 pojawia się tylko, gdy są dane z 2015 r. dla ≥ 90% jednostek (dwa przypadki: z danymi i bez);
- test: wyrenderowany HTML ma `<section id="pytania">`, nie ma `FAQPage`, a znaki `<`, `&` w nazwach są zakodowane;
- test: ranking bez danych nie ma sekcji;
- `pnpm build`: audyt SEO bez nowych błędów; budżet wagi strony rankingu powiatów (największej) nadal przechodzi. W PR podaj wagę przed i po.
Nie ruszaj: istniejących testów (jeśli któryś pilnuje dokładnego HTML rankingu i się psuje – opisz w PR i zatrzymaj się), `config/*`, scripts/seo/*, opisu meta (to W39-S01).
Jedno zadanie = 1 zachowanie, 1–4 pliki, 50–150 linii.
Tytuł PR zaczyna się od `[W40-S02]`; opis ma „Po ludzku”.
