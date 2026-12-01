# 17 – Sprawdzam: Sierakowice (zapas)

**Zapas** na dzień „Sprawdzam”: publikujesz tę rolkę tylko wtedy, gdy do dnia wcześniej nikt nie poda gminy w komentarzu (wtedy robisz rolkę-odpowiedź wg `SPOLECZNOSC.md` §2a, a ta idzie na kolejny wolny dzień). To **nie jest** odpowiedź na komentarz – nie podpisuj jej tak (`PUBLIKACJA.md` §3).

| Pole | Treść |
|---|---|
| Rama / filar | Sprawdzam Twoją gminę / Sprawdzam |
| Formuła hooka | Ekstremum w województwie |
| Data publikacji | 2026-12-17 (czwartek), 19:30 |
| Wskaźnik i poziom | `natural-increase`, gmina (rok 2025) – wskaźnik zmienia się od sceny |
| **Teza** | „Najwyższy przyrost” / „naturalny na Pomorzu” → na końcu „Wiecie, skąd tyle urodzeń?” |
| Progi kartogramu | -6 / -4 / -2 / 0 |
| Liczby – sprawdzone w `public/data` | `natural-increase` 2205042 = 6,82 na 1000 (1. w pomorskim, 3. w Polsce); 2307 z 2479 gmin (93%) ma przyrost ujemny; `population` 1995 = 14 853, 2025 = 21 233. BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | w 93 gminach na 100 jest odwrotnie |
| Uwaga do mapy i tezy | Od sceny 4 mapa ludności, ostatnia scena wraca do przyrostu. |
| Pytanie końcowe | „Kto jest stąd: wiecie, skąd tyle urodzeń?” |
| Lokalizacja posta (IG) | Sierakowice |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 28,6 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 64)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Sprawdziłem gminę Sierakowice na Kaszubach: na tysiąc mieszkańców urodzeń jest tu prawie o siedem więcej niż zgonów. | Sierakowice | Sierakowice | 6,8 urodzeń więcej niż zgonów na 1000 mieszkańców, Sierakowice | natural-increase |
| 2 | To najlepszy wynik na Pomorzu i trzeci w Polsce. | – | Sierakowice | 6,8 urodzeń więcej niż zgonów na 1000 mieszkańców, Sierakowice | natural-increase |
| 3 | W dziewięćdziesięciu trzech gminach na sto jest odwrotnie: więcej ludzi umiera, niż się rodzi. | Polska | Sierakowice | 6,8 urodzeń więcej niż zgonów na 1000 mieszkańców, Sierakowice | natural-increase |
| 4 | W tysiąc dziewięćset dziewięćdziesiątym piątym roku mieszkało tu niecałe piętnaście tysięcy osób. | Sierakowice | Sierakowice | 14 853 mieszkańców gminy Sierakowice w 1995 roku | population |
| 5 | Dziś ponad dwadzieścia jeden tysięcy. | – | Sierakowice | 21 233 mieszkańców gminy Sierakowice dziś | population |
| 6 | Kto jest stąd: wiecie, skąd tyle urodzeń? | powrót do sceny 1 | Sierakowice | faktografia.eu (adres zamiast liczby) | natural-increase |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Sprawdziłem gminę Sierakowice na Kaszubach: najwyższy przyrost naturalny na Pomorzu, a w 93 gminach na 100 w Polsce więcej ludzi umiera, niż się rodzi.
Wiecie, skąd tyle urodzeń?
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #kaszuby #demografia #sierakowice #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 3); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `17-sierakowice-sprawdzam.json`.
