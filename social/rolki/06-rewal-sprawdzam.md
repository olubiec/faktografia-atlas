# 06 – Sprawdzam: Rewal (zapas)

> **Wersja 2 (8.12):** nowy tekst i scenariusz pod nowy format i głos Mikail są w `PLAN-9-15-12.md` (§3–4). Poniżej wersja 1 nagrana 2.12; JSON zmieniamy po nowym nagraniu.

**Zapas** na dzień „Sprawdzam”: publikujesz tę rolkę tylko wtedy, gdy do dnia wcześniej nikt nie poda gminy w komentarzu (wtedy robisz rolkę-odpowiedź wg `SPOLECZNOSC.md` §2a, a ta idzie na kolejny wolny dzień). To **nie jest** odpowiedź na komentarz – nie podpisuj jej tak (`PUBLIKACJA.md` §3).

| Pole | Treść |
|---|---|
| Rama / filar | Sprawdzam Twoją gminę / Sprawdzam / Kasa |
| Formuła hooka | Kontrast (prawie jedna firma na dwie osoby) |
| Data publikacji | 2026-12-05 (sobota), 19:30 |
| Wskaźnik i poziom | `regon-per-10k`, gmina (rok 2025) – wskaźnik zmienia się od sceny |
| **Teza** | „Tu na dwie osoby” / „prawie jedna firma” (do końca, bez pytania) |
| Progi kartogramu | 800 / 1000 / 1300 / 2000 |
| Liczby – sprawdzone w `public/data` | `regon-per-10k` 3205072 = 4591 (1. w zachodniopomorskim; w Polsce wyżej jest tylko Karpacz, którego nie używamy – skok w rejestrze w 2013 r.); 2002 = 2947; Warszawa 3209; `income-per-capita` 24 258,51 zł (3. w Polsce). BDL: **do potwierdzenia** przed nagraniem |
| Twist / „dlaczego” | turyści i pensjonaty (hipoteza) |
| Uwaga do mapy i tezy | Scena 3 przełącza mapę na dochody gmin. Zdanie „To drugi wynik w Polsce, po Karpaczu.” nagrane, ale wycięte (Karpacz ma skok w rejestrze w 2013 r.). |
| Lokalizacja posta (IG) | Rewal |
| Render | 2.12: lektor ElevenLabs (jedno nagranie, 341 znaków), tempo 1,08, rolka 16,0 s |

## Sceny i skrypt lektora (słowa: 47; nagranie 2.12, rolka 16,0 s, bez pytania na końcu – decyzja 2.12)
| # | Lektor | Kamera | Zakreślenie / etykiety | Liczba pod mapą | Mapa / tryb | Wycinek z lektor.mp3 (s) |
|---|---|---|---|---|---|---|
| 1 | W gminie Rewal nad morzem na dziesięć tysięcy mieszkańców przypada ponad cztery i pół tysiąca firm. | Rewal | Rewal | firm na 10 tys. mieszkańców, gmina Rewal |   | 0–4.89 |
| 2 | W dwa tysiące drugim roku było ich tu niecałe trzy tysiące. |  |  | firm na 10 tys. mieszkańców, gmina Rewal, 2002 (rok 2002) |   | 7.14–10.44 |
| 3 | Dochody gminy to ponad dwadzieścia cztery tysiące złotych na mieszkańca, trzecie miejsce w kraju. |  |  | zł dochodu budżetu gminy na mieszkańca, Rewal | income-per-capita  | 10.56–15.4 |
| 4 | Najpewniej to zasługa turystów i pensjonatów. |  |  | – |   | 15.51–18.13 |

Napisy (`napis`) są w JSON-ie – te same zdania z cyframi.

## Pakiet publikacji
**TikTok / Instagram**
```
W gminie Rewal nad morzem na 10 tys. mieszkańców przypada 4591 firm, prawie jedna na dwie osoby.

#polska #rewal #morze #ciekawostki #faktografia
```
**X:** rolka idzie na X następnego dnia o 9:00, wpisy w folderze dnia (`tresci/tydzien-2026-12-01/<dzień>/x/x.md`).

Plik dla generatora: `06-rewal-sprawdzam.json`.
