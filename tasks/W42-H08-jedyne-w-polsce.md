# H08 – „Jedyna gmina w Polsce, która…”: wyróżnik z połączenia dwóch skrajności
Cel: każde miejsce ma coś naprawdę swojego. Nowy typ wyróżnika J: miejsce jest w skrajnych 10% dwóch niepowiązanych wskaźników (|r| < 0,3) i takich jednostek w Polsce jest najwyżej 3 („Jedna z 2 gmin w Polsce, w których jednocześnie jest najwięcej przedszkolaków i najmniej zgonów na 1000 mieszkańców”). Typ J dostaje wagę jak K i tę samą korektę powszechności.
Zmieniaj: src/core/highlights/combos.ts (nowy), src/core/highlights/select.ts, src/core/highlights/types.ts, tests/unit/w42-highlight-combos.test.ts
Wymagane: tests/unit/w42-highlight-combos.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build; raport robota jak w H07
Przeczytaj najpierw: docs/KONCEPT-WYROZNIKI.md §3–§5, src/core/highlights/correlation.ts, select.ts
Zadanie: kandydaci J liczeni po wyborze mocnych kandydatów (para z wybranych K/R danego miejsca + każdy inny skrajny wskaźnik; bez pełnego iloczynu par). Zdanie i karta J w osobnym zadaniu (sentences.ts) – tutaj tylko rekord i dobór.
Gotowe, gdy:
- test: na danych testowych miejsce skrajne w A i B, gdzie tylko 2 jednostki mają oba, dostaje J; para skorelowana (|r| ≥ 0,3) – nie;
- czas robota wyróżników rośnie najwyżej o 30% (podaj w PR);
- w PR odsetek gmin z co najmniej jednym J.
Nie ruszaj: sentences.ts, cards.ts, istniejących testów.
Tytuł PR zaczyna się od `[W42-H08]`; opis ma „Po ludzku”.
