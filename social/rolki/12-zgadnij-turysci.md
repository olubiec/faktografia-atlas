# 12 – Zgadnij (robocza nazwa): gdzie śpi najwięcej turystów

| Pole | Treść |
|---|---|
| Rama / filar | Zgadnij / Rekordy |
| Formuła hooka | Zgadnij |
| Data publikacji | 2026-12-12 (sobota), 7:30 (test godziny) |
| Wskaźnik i poziom | `tourist-nights-per-1000`, powiat (rok 2025) |
| **Teza** | „Gdzie śpi najwięcej” / „turystów na mieszkańca?” → na końcu „Jaki był Twój typ? Napisz w komentarzu.” |
| Progi kartogramu | 500 / 1000 / 2000 / 10000 |
| Liczby – sprawdzone w `public/data` | `tourist-nights-per-1000` (powiaty): kołobrzeski 81 629,81, tatrzański 63 739,08, karkonoski 60 969,67; mediana 875. BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | nie Tatry, tylko Kołobrzeg; 82 noclegi na mieszkańca vs niecały jeden w typowym powiecie |
| Uwaga do mapy i tezy | Scena 1 w trybie `zagadka` (generator): mapa neutralna, wartości i legenda jako „?”, pasek odliczania pod tezą; lektor kończy ją słowami „Zatrzymaj i wpisz typ.”. Odpowiedź w tej samej rolce. Tatry w 2. zdaniu jako fałszywy trop. |
| Pytanie końcowe | „Jaki był Twój typ? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Kołobrzeg |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`, z trybem `zagadka`): 29,0 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 65)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Który powiat ma najwięcej noclegów turystów w przeliczeniu na mieszkańca? Zatrzymaj i wpisz typ. | Polska | – | – | tourist-nights-per-1000, **zagadka** |
| 2 | Tatry to dobry trop, ale powiat tatrzański jest dopiero drugi: prawie sześćdziesiąt cztery tysiące na tysiąc mieszkańców. | powiat tatrzański | – / powiat tatrzański 63 739 | 63 739 noclegów turystów na 1000 mieszkańców, powiat tatrzański | tourist-nights-per-1000 |
| 3 | Pierwszy jest powiat kołobrzeski nad morzem: ponad osiemdziesiąt jeden tysięcy. | powiat kołobrzeski | powiat kołobrzeski / powiat kołobrzeski 81 630 | 81 630 noclegów turystów na 1000 mieszkańców, powiat kołobrzeski | tourist-nights-per-1000 |
| 4 | Na każdego mieszkańca przypada tam prawie osiemdziesiąt dwa noclegi w roku. | – | powiat kołobrzeski / powiat kołobrzeski 81 630 | 81 630 noclegów turystów na 1000 mieszkańców, powiat kołobrzeski | tourist-nights-per-1000 |
| 5 | W typowym powiecie to niecały jeden nocleg na osobę. | Polska | – / powiat kołobrzeski 81 630 | 81 630 noclegów turystów na 1000 mieszkańców, powiat kołobrzeski | tourist-nights-per-1000 |
| 6 | Jaki był Twój typ? Napisz w komentarzu. | powrót do sceny 1 | – | faktografia.eu (adres zamiast liczby) | tourist-nights-per-1000 |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Który powiat ma najwięcej noclegów turystów na mieszkańca? Podpowiedź: to nie Tatry. Odpowiedź w filmie.
Jaki był Twój typ? Napisz w komentarzu.
Dane: GUS, Bank Danych Lokalnych, 2025.

#polska #ciekawostki #turystyka #kołobrzeg #faktografia
```
**X:** wpisy z tego dnia w `X.md` (tydzień 2); rolka na X tylko, jeśli to najlepsza rolka tygodnia.

**Przypięty komentarz (TikTok, IG):** „Napisz swoją gminę – odpowiem liczbą z GUS, a wybrane gminy sprawdzę w osobnym filmie.”

Plik dla generatora: `12-zgadnij-turysci.json`.
