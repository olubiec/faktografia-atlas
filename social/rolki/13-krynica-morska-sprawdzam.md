# 13 – Sprawdzam: Krynica Morska (zapas)

**Zapas** na dzień „Sprawdzam”: publikujesz tę rolkę tylko wtedy, gdy do dnia wcześniej nikt nie poda gminy w komentarzu (wtedy robisz rolkę-odpowiedź wg `SPOLECZNOSC.md` §2a, a ta idzie na kolejny wolny dzień). To **nie jest** odpowiedź na komentarz – nie podpisuj jej tak (`PUBLIKACJA.md` §3).

| Pole | Treść |
|---|---|
| Rama / filar | Sprawdzam Twoją gminę / Sprawdzam / Rekordy |
| Formuła hooka | Ekstremum + twist |
| Data publikacji | 2026-12-13 (niedziela), 19:30 |
| Wskaźnik i poziom | `population`, gmina (rok 2025) – wskaźnik zmienia się od sceny |
| **Teza** | „Tu mieszka” / „tylko 1127 osób” → na końcu „Którą gminę sprawdzić następną?” |
| Progi kartogramu | 3000 / 5000 / 10000 / 20000 |
| Liczby – sprawdzone w `public/data` | `population` 2210011 = 1127 (najmniej z 2479 gmin); `library-readers-per-1000` 560 (1.); `income-per-capita` 25 666,85 zł (2.). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | najmniejsza gmina ma rekord czytelników i drugi budżet na mieszkańca |
| Uwaga do mapy i tezy | Uwaga do `TEMATY.md` #10: Krynica Morska to najmniej ludna **gmina**, ale nie „najmniejsze miasto” – w gminach miejsko-wiejskich są mniejsze miasta. W rolce mówimy „najmniej ludna gmina”. |
| Pytanie końcowe | „Którą gminę sprawdzić następną? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Krynica Morska |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 28,1 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 63)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Sprawdziłem gminę Krynica Morska na Mierzei Wiślanej: mieszka tu tylko tysiąc sto dwadzieścia siedem osób. | Krynica Morska | Krynica Morska | 1 127 mieszkańców, gmina Krynica Morska | population |
| 2 | To najmniej ludna gmina w całej Polsce. | – | Krynica Morska | 1 127 mieszkańców, gmina Krynica Morska | population |
| 3 | A jednocześnie ma najwięcej czytelników bibliotek w kraju: pięćset sześćdziesiąt na tysiąc mieszkańców. | – | Krynica Morska | 560 czytelników bibliotek na 1000 mieszkańców, Krynica Morska | library-readers-per-1000 |
| 4 | Dochody budżetu gminy to prawie dwadzieścia sześć tysięcy złotych na mieszkańca, drugi wynik w Polsce. | – | Krynica Morska | 25 667 zł dochodu budżetu gminy na mieszkańca, Krynica Morska | income-per-capita |
| 5 | Najpewniej to zasługa turystów i letników. | – | Krynica Morska | 25 667 zł dochodu budżetu gminy na mieszkańca, Krynica Morska | income-per-capita |
| 6 | Którą gminę sprawdzić następną? Napisz w komentarzu. | powrót do sceny 1 | Krynica Morska | faktografia.eu (adres zamiast liczby) | population |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Sprawdziłem gminę Krynica Morska: najmniej mieszkańców w Polsce, a najwięcej czytelników bibliotek i drugi najwyższy budżet na mieszkańca.
Którą gminę sprawdzić następną?
Dane: GUS, Bank Danych Lokalnych, 2025. Przyczyna to hipoteza.

#polska #ciekawostki #mierzejawiślana #krynicamorska #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 2); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `13-krynica-morska-sprawdzam.json`.
