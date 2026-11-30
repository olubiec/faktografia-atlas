# Gotowe polecenia dla Claude

Wklejasz polecenie do nowej sesji Claude Code w repo `faktografia-atlas` (gałąź z aktualnym `social/`). Claude czyta pliki z `social/` sam – nie trzeba niczego tłumaczyć od nowa ani wklejać starych rozmów. Pola w `{ }` uzupełniasz.

## 1. Piątek – przegląd i plan tygodnia
```
Przeczytaj social/README.md i pliki, które wskazuje. Zrób przegląd z WYNIKI.md §3 na podstawie social/wyniki.csv {+ zrzuty statystyk w załączniku}.
Potem zaplanuj 5 rolek na tydzień od {RRRR-MM-DD} według cyklu z PUBLIKACJA.md §2 (to tydzień {A/B}, nr tygodnia {N}).
Tematy z TEMATY.md §3 (nieużyte) lub z komentarzy: {miejsca z komentarzy albo „brak”}.
Każdą liczbę sprawdź w public/data. Dla każdej rolki utwórz brief social/rolki/NN-nazwa.md wg BRIEF.md, łącznie z pakietem publikacji.
Na koniec: tabela tygodnia (dzień, godzina, filar, belka) i lista rzeczy do sprawdzenia w BDL. Zatwierdź i wypchnij.
```

## 2. Poniedziałek – produkcja
```
Przeczytaj social/PRODUKCJA.md i ROLKA.md. Dla briefów {NN, NN, …} z social/rolki:
1) utwórz pliki JSON wg PRODUKCJA.md §4,
2) nagraj lektora w ElevenLabs (głos i ustawienia z ROLKA.md §4; najpierw próba nowych nazw jednym zdaniem; jedno nagranie na rolkę; pilnuj limitów z PRODUKCJA.md §7),
3) wyrenderuj rolki generatorem z repo {faktografia-rolki},
4) pokaż mi zrzuty klatek 0 s, środek i koniec w rozmiarze telefonu,
5) wrzuć gotowe pliki tam, gdzie mówi PRODUKCJA.md §5, i dopisz do słownika wymowy w ROLKA.md nowe nazwy.
```

## 3. Poprawka jednej rolki
```
Rolka {NN}: {co poprawić, np. „za szybko w 3. zdaniu”, „belka za długa”}.
Popraw tylko to. Jeśli zmienia się tekst lektora – nagraj tylko zmienione zdanie (PRODUKCJA.md §7 pkt 3).
```

## 4. Opisy na platformy (gdy brief jest gotowy)
```
Dla rolki social/rolki/{NN-nazwa}.md przygotuj teksty do wklejenia wg PLATFORMY.md §2: TikTok, Instagram, tytuł i opis Shorts, Facebook, przypięty komentarz. Każdy w osobnym bloku kodu.
```

## 5. Wyniki po 48 h
```
Statystyki rolki {NN} w załączniku (zrzuty z TikTok/IG/YouTube). Dopisz wiersze do social/wyniki.csv (osobno na platformę, utrzymanie = średni czas ÷ długość). Napisz jednym zdaniem, czy rolka jest powyżej mediany.
```

## 6. Komentarze
```
Komentarze pod rolką {NN}: {wklejone}. Zaproponuj odpowiedzi wg SPOLECZNOSC.md §1–§2, sprawdzając każdą liczbę w public/data. Miejsca z komentarzy dopisz jako kandydatów do „Sprawdzam Twoją gminę” w briefie następnego tygodnia.
```

## 7. Jednorazowo – generator (zrobić raz)
```
Utwórz prywatne repo faktografia-rolki z generatorem rolek wg social/PRODUKCJA.md §2 i §4 oraz social/ROLKA.md §1–§6 (repo faktografia-atlas jako źródło danych, granic, tokenów i logo). Wejście: social/rolki/NN.json, wyjście: pliki z ROLKA.md §5. Test na social/rolki/01-gestosc-remake.json – pokaż klatki 0 s, środek i koniec.
```

## 8. Jednorazowo – biblioteka
```
Wygeneruj w ElevenLabs Music 3 podkłady po 35 s wg PRODUKCJA.md §6 (najpierw sprawdź licencję w planie) i zapisz w repo generatora.
Przygotuj w Canvie: zdjęcie profilowe, baner YouTube i 3 szablony relacji IG wg SPOLECZNOSC.md §4 (paleta z ROLKA.md §2).
```
