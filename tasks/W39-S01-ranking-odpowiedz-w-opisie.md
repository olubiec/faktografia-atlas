# S01 – Strona rankingu odpowiada na pytanie „gdzie najwięcej” już w wynikach Google
Cel: opis strony rankingu (meta description) podaje lidera i jego wartość, czyli odpowiedź na pytanie typu „w którym województwie … jest największa”. Ma to podnieść klikalność z wyników wyszukiwania.
Zmieniaj: src/core/seo/ranking-page.ts, tests/unit/w39-ranking-leader-description.test.ts
Wymagane: tests/unit/w39-ranking-leader-description.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: docs/SEO.md §2 i §3 (D8: zero tekstu z AI, tylko szablony i liczby), src/core/seo/ranking-page.ts (title, `descriptions`, `lead`), src/core/seo/audit.ts

Dane z Search Console (28 dni do 13.12.2026): 4,68 tys. wyświetleń, 54 kliknięcia (CTR ok. 1,2%). Najwięcej daje `/ranking/przecietna-pow-uzytkowa-mieszkania-na-osobe/wojewodztwa`: 1770 wyświetleń i 16 kliknięć, w tym 613 wyświetleń w przeglądzie od AI. Najczęstsze zapytania to warianty „w którym województwie według GUS przeciętna powierzchnia użytkowa mieszkania jest największa”.
Dziś pierwszy wariant opisu (z liderem i ostatnim miejscem) zwykle przekracza 160 znaków, więc wygrywa ogólny: „…Miejsca, wartości i mediana.” Odpowiedzi w nim nie ma.

Zadanie:
- Nowy pierwszy wariant opisu, krótszy, z samą odpowiedzią: „Najwięcej: <lider> – <wartość> (GUS, <rok>). Ranking <N> <jednostek> <gdzie> według wskaźnika „<krótka nazwa>”.” Wybór przez istniejące `pick(…, DESC_MAX)`, a obecne warianty zostają jako zapasowe.
- Kierunek bierz z istniejącego `asc` (`higherIsBetter === false`): wtedy 1. miejsce ma najniższą wartość, więc piszemy „Najmniej: …”, w innym razie „Najwięcej: …”. Liczby wyłącznie z wiersza `first` (ten sam format co tabela).
- `lead` zostaje bez zmian (już nazywa lidera w drugim zdaniu).

Gotowe, gdy:
- test: dla rankingu województw z nagranych danych (`tests/fixtures`) opis zaczyna się od „Najwięcej: <nazwa lidera> – <wartość>”, ma 70–160 znaków i zawiera rok;
- test: dla wskaźnika z `higherIsBetter: false` (np. stopa bezrobocia) opis zaczyna się od „Najmniej: …”;
- test: dla rankingu gmin w województwie z długą nazwą wskaźnika opis nadal mieści się w 160 znakach (zapasowy wariant, gdy nowy się nie mieści);
- test: ranking bez danych dla poziomu („GUS nie podaje…”) ma opis bez zmian;
- `pnpm build`: audyt SEO bez nowych błędów, a ostrzeżenie `template-share` nie rośnie. Jeśli rośnie, opisz w PR i zatrzymaj się.
- W PR wklej opis dla `/ranking/przecietna-pow-uzytkowa-mieszkania-na-osobe/wojewodztwa` przed i po.

Nie ruszaj: istniejących testów (`s10-ranking-page.test.ts` itd.; jeśli któryś sprawdza dokładny tekst opisu, opisz to w PR i zatrzymaj się), `config/*`, src/core/seo/ranking-template.ts, scripts/seo/*.
Jedno zadanie = 1 zachowanie, 1–4 pliki, 50–150 linii.
Tytuł PR zaczyna się od `[W39-S01]`; opis ma „Po ludzku”.
