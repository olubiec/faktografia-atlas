# 09 – Bytom: ubył co czwarty mieszkaniec (Było–jest)

| Pole | Treść |
|---|---|
| Rama / filar | Było–jest / Polska podzielona |
| Formuła hooka | Dawniej vs dziś |
| Data publikacji | **zapas** (bez terminu; 9.12 zajmuje rolka 22 – więcej aut niż mieszkańców). Spadek ludności to temat wrażliwy dla mieszkańców – tylko z kontekstem, nigdy jako „wymierające miasto” |
| Wskaźnik i poziom | `population`, gmina (rok 2025) |
| **Teza** | „Ubył tu co czwarty” / „mieszkaniec” → na końcu „Jak zmieniła się Twoja gmina?” |
| Progi kartogramu | 5000 / 10000 / 20000 / 50000 |
| Liczby – sprawdzone w `public/data` | `population` 2462011: 2002 = 192 597, 2025 = 144 598 (−47 999, −24,9%). Największy spadek procentowy wśród gmin, które w 2002 r. miały ponad 100 tys. mieszkańców (dalej Zabrze −22,5%, Sosnowiec −21,0%). Najwięcej ludzi w liczbach bezwzględnych straciła Łódź (−145 244). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | część spadku to korekta po spisie 2021 (skok 2019→2020), ale trend trwa od 1995 r. (226 810) |
| Uwaga do mapy i tezy | Teza bez cyfr: generator wymaga, by liczba w tezie była pokazana w scenach, a 48 tys. nie jest wartością z danych (to różnica). Dlatego „Ubył tu co czwarty mieszkaniec” zamiast „Ubyło tu 48 tysięcy osób” z `SERIE.md`. |
| Pytanie końcowe | „Jak zmieniła się Twoja gmina? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Bytom |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 28,5 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 64)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | W dwa tysiące drugim roku Bytom miał ponad sto dziewięćdziesiąt dwa tysiące mieszkańców. | Bytom | Bytom | 192 597 mieszkańców Bytomia w 2002 roku | population |
| 2 | Dziś ma niecałe sto czterdzieści pięć tysięcy. | – | Bytom | 144 598 mieszkańców Bytomia dziś | population |
| 3 | Ubyło prawie czterdzieści osiem tysięcy osób, czyli co czwarty mieszkaniec. | – | Bytom | 144 598 mieszkańców Bytomia dziś | population |
| 4 | To największy spadek wśród miast, które miały wtedy ponad sto tysięcy mieszkańców. | – | Bytom | 144 598 mieszkańców Bytomia dziś | population |
| 5 | Część różnicy to poprawka po ostatnim spisie powszechnym, ale ludzi ubywa tu od lat. | – | Bytom | 144 598 mieszkańców Bytomia dziś | population |
| 6 | Jak zmieniła się Twoja gmina? Napisz w komentarzu. | powrót do sceny 1 | Bytom | faktografia.eu (adres zamiast liczby) | population |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Bytom stracił od 2002 roku prawie 48 tysięcy mieszkańców – co czwartego. To największy spadek wśród miast, które miały wtedy ponad 100 tysięcy ludzi.
Jak zmieniła się Twoja gmina?
Dane: GUS, Bank Danych Lokalnych, 2025. Część spadku to korekta po spisie powszechnym 2021.

#polska #ciekawostki #demografia #bytom #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 2); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `09-bytom-ludnosc.json`.
