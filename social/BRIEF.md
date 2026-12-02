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
| **Teza** (maks. 8 słów, 2 linijki, na górze od 0 s) | linijka 1 / linijka 2 |
| Tytuł i podtytuł w głowie | „Gęstość zaludnienia.” / „Osoby na km², gminy, 2025” |
| Progi kartogramu (4) | np. 50 / 100 / 200 / 500 |
| Główna liczba – sprawdzona | wartość z `public/data` = wartość w BDL? tak / nie |
| Punkt odniesienia | mediana / kraj / znane miejsce |
| Porównanie „do poczucia” | … (inne miejsce, średnia, „razy więcej” – `ROLKA.md` §2) |
| Odpowiedź na hook pada w | ok. N s |
| Twist / „dlaczego” | … (źródło: … / hipoteza) |
| Pytanie końcowe | … |
| Sceny | zdanie → kamera, zakreślenie, etykiety, liczba pod mapą (tabela poniżej) |
| Zakreślone na czerwono | jedno miejsce na scenę |
| Opis – linijka 1 / 2 / 3 | … |
| Hashtagi (3–5) | … |
| Lokalizacja posta | … |
| Test tej rolki (jeśli jest) | jedna zmienna: … |
| Godzina publikacji | TikTok i IG 19:30 (test 7:30); wpis na X wg `X.md` (`PLATFORMY.md` §7) |
| Post na X (1. zdanie = teza z liczbą) | … |

## Sceny i skrypt lektora (40–75 słów, liczby słowami, polska składnia – `ROLKA.md` §2)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą |
|---|---|---|---|---|
| 1 | … | miejsce z tezy | … | … |
| … | | | | |
| ost. | „Którą gminę sprawdzić następną? Napisz w komentarzu.” | powrót do sceny 1 | | |

## Pakiet publikacji (`PLATFORMY.md` §3)
TikTok / Instagram:
    {opis 1} / {pytanie} / Dane: GUS, Bank Danych Lokalnych, {rok}. / #… #… #…
X: post (teza z liczbą + kontekst) i pierwsza odpowiedź (źródło + jedno zdanie kontekstu, bez linku)
Przypięty komentarz (TikTok, IG): „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”
```

Plik dla generatora: `rolki/NN-nazwa.json` (`PRODUKCJA.md` §4) – Claude robi go z briefu.

## Checklista przed publikacją
Rolka idzie na profil dopiero, gdy wszystko jest odhaczone.

**Treść**
- [ ] Teza to pełne zdanie (albo zdanie z „Tu…” przy zakreślonym miejscu), maks. 8 słów, czytelna na miniaturze w siatce profilu.
- [ ] Skrypt przeczytany na głos: brzmi po polsku, bez kalk z angielskiego (`ROLKA.md` §2).
- [ ] Test stołu: ktoś spoza projektu powiedział „serio?”.
- [ ] Jedna główna liczba, sprawdzona w danych (`public/data`) i w BDL, z rokiem.
- [ ] Liczba zaokrąglona uczciwie; poziom („wśród powiatów”) powiedziany, jeśli rekord nie dotyczy wszystkich poziomów.
- [ ] Porównanie do czegoś znanego widzowi – przeliczone.
- [ ] Odpowiedź na hook pada przed 15. sekundą.
- [ ] Twist lub „dlaczego” w końcówce – ze źródłem albo oznaczony jako hipoteza.
- [ ] Brak zakazanych zwrotów, wielkich liter, przesady i kpiny z miejsca.

**Obraz i dźwięk**
- [ ] Pierwsza klatka: teza + mapa na miejscu z tezy, kółko korekty, liczba pod mapą; kamera już jedzie.
- [ ] Wygląd strony (`ROLKA.md` §3), wszystko w strefach (`ROLKA.md` §4); okładka czytelna w kadrze 3:4.
- [ ] Wymowa nazw odsłuchana; napisy automatyczne włączone w aplikacji, na X wgrany `napisy.srt`.
- [ ] TikTok / IG: dodany dźwięk z trendów (instrumentalny, 5–10%), lektor zrozumiały bez słuchawek (`PLATFORMY.md` §2).
- [ ] Źródło „GUS, Bank Danych Lokalnych, RRRR” i legenda widoczne przez cały film.
- [ ] Długość 18–30 s; ostatnia klatka zbliżona do pierwszej.

**Publikacja**
- [ ] Pytanie do widza na końcu rolki i w 2. linijce opisu.
- [ ] TikTok / IG: 3–5 hashtagów, przypięty komentarz; IG: lokalizacja = miejsce z rolki.
- [ ] X: post bez linku, link w pierwszej odpowiedzi.
- [ ] Oznaczenie treści AI (głos) – TikTok zawsze, IG gdy pyta (`PLATFORMY.md` §1).
- [ ] Zaplanowane: IG w aplikacji, X na x.com, TikTok w aplikacji (albo wersja robocza z godziną w kalendarzu).
- [ ] Wiersz w `wyniki.csv` zaplanowany na +48 h.
