# W40-T01 – dopasowanie testów e2e do obecnego wyglądu

Zgoda właściciela (14.12): „Dopasuj, masz zgodę” – wolno zmieniać istniejące testy e2e,
które opisują stary wygląd. Kodu strony nie zmieniamy.

Zmieniaj: `tests/e2e/*.spec.ts`, `src/view/Header.tsx` (tylko napis przycisku wyszukiwania – zgoda właściciela z 14.12), ten plik.

Gotowe, gdy:
- testy logo sprawdzają 40 px na telefonie i 48 px na komputerze (STYL §4);
- test tytułu strony startowej przyjmuje „Faktografia” z hasłem;
- lokatory „Pokaż wszystkie”, „Pokaż na mapie”, „Kopiuj link” wskazują jeden przycisk
  (karty wyróżników i nagłówek mają własne);
- testy, które wykazują prawdziwy błąd strony (np. dostępność), NIE są osłabiane –
  trafiają do opisu PR jako osobne zadania.
