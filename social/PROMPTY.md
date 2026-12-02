# Gotowe polecenia dla Claude

Wklejasz polecenie do nowej sesji Claude Code w repo `faktografia-atlas` (gałąź z aktualnym `social/`). Claude czyta pliki z `social/` sam – nie trzeba niczego tłumaczyć od nowa ani wklejać starych rozmów. Pola w `{ }` uzupełniasz. Do produkcji (§2, §3, §7) sesja potrzebuje **obu** repozytoriów: `faktografia-atlas` i `faktografia-rolki` – zaznacz je przy starcie sesji.

## 1. Piątek – przegląd i plan tygodnia
```
Przeczytaj social/README.md i pliki, które wskazuje. Zrób przegląd z WYNIKI.md §3 na podstawie social/wyniki.csv {+ zrzuty statystyk w załączniku}.
Potem zaplanuj 5 rolek na tydzień od {RRRR-MM-DD} według cyklu z PUBLIKACJA.md §2 (to tydzień {A/B}, nr tygodnia {N}).
Tematy z TEMATY.md §3 (nieużyte) lub z komentarzy: {miejsca z komentarzy albo „brak”}.
Każdą liczbę sprawdź w public/data. Dla każdej rolki utwórz brief social/rolki/NN-nazwa.md wg BRIEF.md, łącznie z pakietem publikacji.
Na koniec: tabela tygodnia (dzień, godzina, filar, teza) i lista rzeczy do sprawdzenia w BDL. Zatwierdź i wypchnij.
```

## 2. Poniedziałek – produkcja
```
Przeczytaj social/PRODUKCJA.md i ROLKA.md. Dla briefów {NN, NN, …} z social/rolki:
1) utwórz pliki JSON wg PRODUKCJA.md §4,
2) zrób podgląd każdej rolki (node src/render.js … --podglad w repo faktografia-rolki) i popraw błędy kontroli, zanim cokolwiek nagrasz,
3) nagraj lektora w ElevenLabs (język z ROLKA.md §2, głos i ustawienia z ROLKA.md §6; najpierw próba nowych nazw jednym zdaniem; jedno nagranie na rolkę; pilnuj limitów z PRODUKCJA.md §7), zapisz jako wyjscie/NN-nazwa/lektor.mp3 i wyrenderuj,
4) pokaż mi zrzuty klatek 0 s, środek i koniec w rozmiarze telefonu,
5) wrzuć gotowe pliki tam, gdzie mówi PRODUKCJA.md §5, i dopisz do słownika wymowy w ROLKA.md nowe nazwy.
```

## 3. Poprawka jednej rolki
```
Rolka {NN}: {co poprawić, np. „za szybko w 3. zdaniu”, „teza za długa”}.
Popraw tylko to. Jeśli zmienia się tekst lektora – nagraj tylko zmienione zdanie (PRODUKCJA.md §7 pkt 3).
```

## 4. Opisy na platformy (gdy brief jest gotowy)
```
Dla rolki social/rolki/{NN-nazwa}.md przygotuj teksty do wklejenia wg PLATFORMY.md §3 i §4: TikTok, Instagram (jedno zdanie + hashtagi) i wpis na X. Bez pytań, bez źródła, bez przypiętego komentarza. Każdy w osobnym bloku kodu.
```

## 5. Wyniki po 48 h
```
Statystyki rolki {NN} w załączniku (zrzuty z TikTok/IG/X). Dopisz wiersze do social/wyniki.csv (osobno na platformę, utrzymanie = średni czas ÷ długość). Napisz jednym zdaniem, czy rolka jest powyżej mediany.
```

## 6. Komentarze
```
Komentarze pod rolką {NN}: {wklejone}. Zaproponuj krótkie odpowiedzi wg SPOLECZNOSC.md §1–§2 (bez liczb w tekście). Miejsca z komentarzy wypisz w kolejności zgłoszeń – to kolejka odpowiedzi filmem (§2a).
```

## 7. Zmiana wyglądu generatora (rzadko)
```
W repo faktografia-rolki zmień {co, np. „napisy o 10% większe”}. Zmień też social/ROLKA.md §3–§5, żeby opis i kod się zgadzały. Pokaż kadry 0 s, środek i koniec rolki 01 (--podglad) przed i po.
```

## 9. Odpowiedź filmem – ktoś napisał miejsce
```
Widz {nick} na {platforma} napisał miejsce {nazwa}. Zrób film-odpowiedź wg SPOLECZNOSC.md §2a (niezależny od rolki, pod którą padła nazwa):
uruchom node src/gmina.js "{nazwa}" w repo faktografia-rolki, wybierz tezę (pokaż mi 2–3 propozycje z liczbami), zrób JSON w social/rolki/, podgląd, lektor (jedno nagranie), render.
Daj mi jedno zdanie do opisu (miejsce + najciekawsza liczba) – to samo pod filmem na TikToku, IG i X.
```

## 10. Wpisy na X na kolejne dni
```
Przeczytaj social/PLATFORMY.md §4 i social/X.md. Dopisz do X.md wpisy na {N} dni (3 dziennie, wszystkie formaty), każdą liczbę sprawdź w public/data (źródło zapisz w pliku jako podpowiedź „Gdy ktoś zapyta”, nie do publikacji). Dla rankingów zrób pliki social/grafiki/*.json i wyrenderuj PNG (src/grafika.js). Pokaż mi grafiki.
```

## 8. Jednorazowo – biblioteka
```
Przygotuj w Canvie: zdjęcie profilowe, baner X 1500 × 500 i 3 szablony relacji IG wg SPOLECZNOSC.md §4 (paleta z ROLKA.md §3 – jasne tło jak strona).
```
