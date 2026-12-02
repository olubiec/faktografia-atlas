# 06 – Sprawdzam: Rewal (zapas)

**Zapas** na dzień „Sprawdzam”: publikujesz tę rolkę tylko wtedy, gdy do dnia wcześniej nikt nie poda gminy w komentarzu (wtedy robisz rolkę-odpowiedź wg `SPOLECZNOSC.md` §2a, a ta idzie na kolejny wolny dzień). To **nie jest** odpowiedź na komentarz – nie podpisuj jej tak (`PUBLIKACJA.md` §3).

| Pole | Treść |
|---|---|
| Rama / filar | Sprawdzam Twoją gminę / Sprawdzam / Kasa |
| Formuła hooka | Kontrast (prawie jedna firma na dwie osoby) |
| Data publikacji | 2026-12-05 (sobota), 19:30 |
| Wskaźnik i poziom | `regon-per-10k`, gmina (rok 2025) – wskaźnik zmienia się od sceny |
| **Teza** | „Tu na dwie osoby” / „prawie jedna firma” → na końcu „Którą gminę sprawdzić następną?” |
| Progi kartogramu | 800 / 1000 / 1300 / 2000 |
| Liczby – sprawdzone w `public/data` | `regon-per-10k` 3205072 = 4591 (1. w zachodniopomorskim; w Polsce wyżej jest tylko Karpacz, którego nie używamy – skok w rejestrze w 2013 r.); 2002 = 2947; Warszawa 3209; `income-per-capita` 24 258,51 zł (3. w Polsce). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | turyści i pensjonaty (hipoteza) |
| Uwaga do mapy i tezy | Scena 4 przełącza mapę na dochody gmin, ostatnia wraca do firm. |
| Pytanie końcowe | „Którą gminę sprawdzić następną? Napisz w komentarzu.” |
| Lokalizacja posta (IG) | Rewal |
| Podgląd generatora | przechodzi kontrolę (1.12, `--podglad`): 29,0 s szacunku; prawdziwy lektor przy tempie 1,08 wychodzi zwykle o ok. 10% krócej |

## Sceny i skrypt lektora (słowa: 65)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa |
|---|---|---|---|---|---|
| 1 | Sprawdziłem gminę Rewal nad morzem: na dziesięć tysięcy mieszkańców przypada tu ponad cztery i pół tysiąca firm. | Rewal | Rewal | 4 591 firm na 10 tys. mieszkańców, gmina Rewal | regon-per-10k |
| 2 | To najwięcej w zachodniopomorskim i dużo więcej niż w Warszawie. | – | Rewal | 3 209 firm na 10 tys. mieszkańców w Warszawie | regon-per-10k |
| 3 | W dwa tysiące drugim roku było ich tu niecałe trzy tysiące. | – | Rewal | 2 947 firm na 10 tys. mieszkańców, gmina Rewal, 2002 | regon-per-10k |
| 4 | Dochody gminy to ponad dwadzieścia cztery tysiące złotych na mieszkańca, trzeci wynik w Polsce. | – | Rewal | 24 259 zł dochodu budżetu gminy na mieszkańca, Rewal | income-per-capita |
| 5 | Najpewniej to zasługa turystów i pensjonatów. | – | Rewal | 24 259 zł dochodu budżetu gminy na mieszkańca, Rewal | income-per-capita |
| 6 | Którą gminę sprawdzić następną? Napisz w komentarzu. | powrót do sceny 1 | Rewal | faktografia.eu (adres zamiast liczby) | regon-per-10k |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
Sprawdziłem gminę Rewal: prawie jedna firma na dwie osoby i trzeci najwyższy budżet gminy na mieszkańca w Polsce.
Którą gminę sprawdzić następną?
Dane: GUS, Bank Danych Lokalnych, 2025. Firmy = podmioty w rejestrze REGON.

#polska #ciekawostki #morze #rewal #faktografia
```
**X:** rolka idzie na X następnego dnia o 9:00, wpisy w folderze dnia (`tresci/tydzien-2026-12-01/<dzień>/x/x.md`).

**Przypięty komentarz (TikTok, IG):** „Kto zna Rewal – z czego Waszym zdaniem bierze się tyle firm? A jeśli chcesz, żebym sprawdził Twoją gminę, napisz jej nazwę.”

Plik dla generatora: `06-rewal-sprawdzam.json`.
