# 20 – Sprawdzam: Podkowa Leśna (zapas)

**Zapas** na dzień „Sprawdzam”: publikujesz tę rolkę tylko wtedy, gdy do dnia wcześniej nikt nie poda gminy w komentarzu (wtedy robisz rolkę-odpowiedź wg `SPOLECZNOSC.md` §2a, a ta idzie na kolejny wolny dzień). To **nie jest** odpowiedź na komentarz – nie podpisuj jej tak (`PUBLIKACJA.md` §3).

| Pole | Treść |
|---|---|
| Rama / filar | Sprawdzam Twoją gminę / Sprawdzam / Rekordy |
| Formuła hooka | Ekstremum |
| Data publikacji | 2026-12-20 (niedziela), 19:30 |
| Wskaźnik i poziom | `median-age`, gmina (rok 2025) – wskaźnik zmienia się od sceny |
| **Teza** | „Tu mediana wieku” / „to 49 lat” → na końcu „Którą gminę sprawdzić następną?” |
| Progi kartogramu | 41 / 43 / 44 / 46 |
| Liczby – sprawdzone w `public/data` | `median-age` 1405021 = 49 (1. w Polsce; dane od 2023); `share-65plus` 2003 = 16,1%, 2025 = 28,6%; `forest-cover` 77,2% (1. na Mazowszu). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | najstarsza mediana wieku, ale najwięcej lasu na Mazowszu |
| Uwaga do mapy i tezy | Wskaźnik zmienia się dwa razy (seniorzy, las), ostatnia scena wraca do mediany wieku. |
| Pytanie końcowe | „Którą gminę sprawdzić następną? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Podkowa Leśna |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 25,4 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 56)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Sprawdziłem gminę Podkowa Leśna pod Warszawą: połowa mieszkańców ma tu czterdzieści dziewięć lat albo więcej. | Podkowa Leśna | Podkowa Leśna | 49 lat – mediana wieku, gmina Podkowa Leśna | median-age |
| 2 | To najwyższa mediana wieku w Polsce. | – | Podkowa Leśna | 49 lat – mediana wieku, gmina Podkowa Leśna | median-age |
| 3 | W dwa tysiące trzecim roku seniorów było tu szesnaście procent. | – | Podkowa Leśna | 16,1 % mieszkańców w wieku 65+, Podkowa Leśna, 2003 | share-65plus |
| 4 | Dziś to prawie dwadzieścia dziewięć procent. | – | Podkowa Leśna | 28,6 % mieszkańców w wieku 65+, Podkowa Leśna, 2025 | share-65plus |
| 5 | Za to las zajmuje tu ponad trzy czwarte powierzchni, najwięcej na Mazowszu. | – | Podkowa Leśna | 77,2 % powierzchni pod lasem, gmina Podkowa Leśna | forest-cover |
| 6 | Którą gminę sprawdzić następną? Napisz w komentarzu. | powrót do sceny 1 | Podkowa Leśna | faktografia.eu (adres zamiast liczby) | median-age |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Sprawdziłem gminę Podkowa Leśna: najwyższa mediana wieku w Polsce i najwięcej lasu na Mazowszu.
Którą gminę sprawdzić następną?
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #ciekawostki #mazowsze #podkowaleśna #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 3); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `20-podkowa-lesna-sprawdzam.json`.
