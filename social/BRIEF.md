# Brief rolki – szablon

Kopiuj do `rolki/NN-krotka-nazwa.md` (NN = kolejny numer). Wypełnione pola = gotowe do renderu.

```markdown
# NN – [krótka nazwa]

| Pole | Treść |
|---|---|
| Filar | Kasa / Mit / Rekordy / Polska podzielona / Sprawdzam |
| Formuła hooka | (ZASADY.md §3) |
| Data publikacji | RRRR-MM-DD, okno: rano / wieczór |
| Wskaźnik i poziom | `id-wskaznika`, gminy / powiaty / województwa |
| Rok danych | 2025 |
| **Belka** (maks. 10 słów, 2 linijki) | linijka 1 / linijka 2 |
| **Etykieta** (jedna liczba) | „wartość jednostka · miejsce” |
| Główna liczba – sprawdzona | wartość z `public/data` = wartość w BDL? tak / nie |
| Punkt odniesienia | mediana / kraj / znane miejsce |
| Porównanie „do poczucia” | … (z przeliczeniem) |
| Odpowiedź na hook pada w | ok. N s |
| Twist / „dlaczego” | … (źródło: … / hipoteza) |
| Pytanie końcowe | … |
| Kamera | kadr 0 s → … → kadr końcowy (≈ kadr 0 s) |
| Bohater na czerwono | … |
| Opis – linijka 1 / 2 / 3 | … |
| Hashtagi (3–5) | … |
| Lokalizacja posta | … |
| Test tej rolki (jeśli jest) | jedna zmienna: … |
| Godzina publikacji | 7:30 / 19:30 (`PLATFORMY.md` §6) |
| Tytuł Shorts (maks. 60 znaków) | … |
| Słowa akcentu w napisach | … (na czerwono) |
| Podkład | spokojny-01 / ciekawski-01 / pojedynek-01 / brak |

## Skrypt lektora (45–75 słów, liczby słowami – `ROLKA.md` §4)
1. …

## Pakiet publikacji (`PLATFORMY.md` §2)
TikTok / Instagram:
    {opis 1} / {pytanie} / Dane: GUS, Bank Danych Lokalnych, {rok}. / #… #… #…
Shorts: tytuł + opis z adresem faktografia.eu
Przypięty komentarz: „Napisz swoją gminę – sprawdzę ją w kolejnym filmie.”
```

Plik dla generatora: `rolki/NN-nazwa.json` (`PRODUKCJA.md` §4) – Claude robi go z briefu.

## Checklista przed publikacją
Rolka idzie na profil dopiero, gdy wszystko jest odhaczone.

**Treść**
- [ ] Belka to pełne zdanie z tezą, maks. 10 słów, czytelna na miniaturze w siatce profilu.
- [ ] Test stołu: ktoś spoza projektu powiedział „serio?”.
- [ ] Jedna główna liczba, sprawdzona w danych (`public/data`) i w BDL, z rokiem.
- [ ] Liczba zaokrąglona uczciwie; poziom („wśród powiatów”) powiedziany, jeśli rekord nie dotyczy wszystkich poziomów.
- [ ] Porównanie do czegoś znanego widzowi – przeliczone.
- [ ] Odpowiedź na hook pada przed 15. sekundą.
- [ ] Twist lub „dlaczego” w końcówce – ze źródłem albo oznaczony jako hipoteza.
- [ ] Brak zakazanych zwrotów, wielkich liter, przesady i kpiny z miejsca.

**Obraz i dźwięk**
- [ ] Pierwsza klatka: mapa przybliżona na bohatera, kolor akcentu, ruch od 0 s.
- [ ] Belka, etykieta i napisy w strefach bezpiecznych (`ROLKA.md` §3); okładka czytelna w kadrze 3:4.
- [ ] Lektor + napisy, słowo kluczowe w kolorze akcentu; wymowa nazw odsłuchana.
- [ ] Źródło „GUS, BDL · dane za RRRR” widoczne przez cały film.
- [ ] Długość 18–30 s; ostatnia klatka zbliżona do pierwszej.

**Publikacja**
- [ ] Pytanie do widza na końcu rolki i w 2. linijce opisu.
- [ ] Lokalizacja posta = miejsce z rolki, 3–5 hashtagów, przypięty komentarz.
- [ ] Oznaczenie treści AI (głos) – TikTok zawsze, IG gdy pyta (`PLATFORMY.md` §1).
- [ ] Zaplanowane w TikTok Studio, Meta Business Suite i YouTube Studio na tę samą godzinę.
- [ ] Wiersz w `wyniki.csv` zaplanowany na +48 h.
