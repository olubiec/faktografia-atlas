# 10 – Sprawdzam: Sucha Beskidzka (zapas)

**Zapas** na dzień „Sprawdzam”: publikujesz tę rolkę tylko wtedy, gdy do dnia wcześniej nikt nie poda gminy w komentarzu (wtedy robisz rolkę-odpowiedź wg `SPOLECZNOSC.md` §2a, a ta idzie na kolejny wolny dzień). To **nie jest** odpowiedź na komentarz – nie podpisuj jej tak (`PUBLIKACJA.md` §3).

| Pole | Treść |
|---|---|
| Rama / filar | Sprawdzam Twoją gminę / Sprawdzam / Rekordy |
| Formuła hooka | Ekstremum |
| Data publikacji | 2026-12-10 (czwartek), 19:30 |
| Wskaźnik i poziom | `library-readers-per-1000`, gmina (rok 2025) |
| **Teza** | „Tu co drugi” / „czyta w bibliotece” → na końcu „Wiecie, skąd tylu czytelników?” |
| Progi kartogramu | 70 / 100 / 150 / 250 |
| Liczby – sprawdzone w `public/data` | `library-readers-per-1000` 1215021 = 507 (1. w Małopolsce, 2. w Polsce), 2002 = 317, mediana gmin 105 (4,8 raza mniej), Krynica Morska 560 (1.). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | wyżej jest tylko Krynica Morska – zapowiedź rolki 13 |
| Uwaga do mapy i tezy | Jeden wskaźnik przez całą rolkę. |
| Pytanie końcowe | „Kto jest z Suchej: wiecie, skąd tylu czytelników? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Sucha Beskidzka |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 28,9 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 65)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Sprawdziłem gminę Sucha Beskidzka: na tysiąc mieszkańców przypada tu ponad pięćset czytelników bibliotek publicznych. | Sucha Beskidzka | Sucha Beskidzka | 507 czytelników bibliotek na 1000 mieszkańców, Sucha Beskidzka | library-readers-per-1000 |
| 2 | To najwięcej w Małopolsce i drugi wynik w Polsce. | – | Sucha Beskidzka | 507 czytelników bibliotek na 1000 mieszkańców, Sucha Beskidzka | library-readers-per-1000 |
| 3 | W dwa tysiące drugim roku było ich tu nieco ponad trzystu na tysiąc osób. | – | Sucha Beskidzka | 317 czytelników na 1000 mieszkańców, Sucha Beskidzka, 2002 | library-readers-per-1000 |
| 4 | W typowej gminie czytelników jest prawie pięć razy mniej. | – | Sucha Beskidzka | 507 czytelników na 1000 mieszkańców, Sucha Beskidzka, 2025 | library-readers-per-1000 |
| 5 | Więcej ma tylko Krynica Morska nad Zalewem Wiślanym. | Krynica Morska | Krynica Morska | 560 czytelników na 1000 mieszkańców, Krynica Morska | library-readers-per-1000 |
| 6 | Kto jest z Suchej: wiecie, skąd tylu czytelników? Napisz w komentarzu. | powrót do sceny 1 | Sucha Beskidzka | faktografia.eu (adres zamiast liczby) | library-readers-per-1000 |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Sprawdziłem gminę Sucha Beskidzka: co drugi mieszkaniec korzysta z biblioteki publicznej. To najwięcej w Małopolsce.
Wiecie, skąd tylu czytelników?
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #ciekawostki #biblioteka #suchabeskidzka #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 2); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `10-sucha-beskidzka-sprawdzam.json`.
