# Wyniki – co działa, a co nie

Liczby są w [`wyniki.csv`](wyniki.csv): jeden wiersz na film i platformę, wpisany **48 h po publikacji**. Kolumna `nr` = `id` z [`MATERIALY.md`](MATERIALY.md).

**Brakuje statystyk od 12.12** (filmy K1, N10–N24). Do uzupełnienia z TikTok Studio – patrz „Do potwierdzenia” w `MATERIALY.md`.

## 1. Diagnoza 8–11.12 (TikTok, 9 filmów, ok. 3,8 tys. wyświetleń, +10 obserwujących)
| id | Film | Długość | Wyświetlenia | Obejrzany % | Do końca |
|---|---|---|---|---|---|
| 30 | Gdzie w Polsce najwięcej seniorów? | 30 s | 704 | **32%** | 8,9% |
| 27 | Wieliczka buduje więcej niż Kraków | 43 s | 655 | **29%** | 2,8% |
| 05 | Gdzie najwięcej lasu? | 51 s | 756 | **26%** | 4,1% |
| 26 | Najstarsza gmina | 46 s | 254 | 23% | 4,4% |
| 25 | Ząbki w liczbach | 57 s | 253 | 18% | 4,3% |
| 31 | Dobrodzień: pół gminy w lesie | 45 s | 312 | 18% | 4,1% |
| 29 | Rewal: firma na dwie osoby | 50 s | 204 | 17% | 0,9% |
| 28 | Solec nad Wisłą | 52 s | 255 | 15% | 1,4% |
| 32 | Polska, która rośnie i która znika | 74 s | 200 | 14% | 2,8% |

Dla porównania: rolka 01 (22 s, 1.12) – 371 wyświetleń, 41% obejrzanego czasu.

**Wnioski (hipotezy, próba jest mała):**
1. **Granica to ok. 25% obejrzanego czasu.** Filmy powyżej dostały 650–760 wyświetleń, poniżej utknęły na 200–310.
2. **Krótsze wygrywają.** Najkrótszy film miał najlepszy wynik, najdłuższy najgorszy.
3. **Pierwsza sekunda decyduje:** statyczna mapa i mały tytuł = widz odpada po 0:01.
4. **Wygrywają pytania o całą Polskę i znane nazwy.** Wyjątek: Dobrodzień – 19 udostępnień (ktoś rozesłał lokalnie).
5. **Quiz zbiera komentarze** (ludzie wpisują typy). Lokalizacja posta nie może zdradzać odpowiedzi.
6. **3 filmy dziennie w przypadkowych godzinach** odbierały sobie widzów → od 24.12 jeden film dziennie o 17:30.

## 2. Co mierzymy (w kolejności ważności)
| Metryka | Jak liczyć | Cel na styczeń |
|---|---|---|
| **Obejrzany %** | średni czas ÷ długość | 25%+, potem 40% |
| Udostępnienia + zapisy na 100 wyświetleń | z TikTok Studio | 1+, potem 3 |
| Komentarze na film | – | 3+ |
| Wyświetlenia (mediana na film) | – | 500+ |
| Nowi obserwujący na tydzień | – | 10+, potem 100 |

Porównujemy **medianę**, nie średnią. Jeden film, który „wystrzeli” albo padnie, niczego nie rozstrzyga.

## 3. Jak decydujemy (co niedzielę, 30 min)
1. Uzupełnij `wyniki.csv` za filmy sprzed 48 h (osobno TikTok i IG).
2. Porównaj serie (`ZASADY.md` §5). Przy mniej niż 8 filmach w serii wynik to kierunek, nie werdykt.
3. Seria z medianą udostępnień i obserwujących na 100 wyświetleń **1,5 raza lepszą** od reszty przez 2 tygodnie → dostaje dwa razy więcej miejsc w planie.
4. Seria najsłabsza 2 tygodnie z rzędu → wypada.
5. Film **2 razy lepszy od mediany** → w ciągu 3 dni kontynuacja (ta sama seria, inne miejsce).
6. Wnioski → jedna linijka tutaj, plan na kolejny tydzień → [`PLAN.md`](PLAN.md).

## 4. Kolumny `wyniki.csv`
`nr` (id z MATERIALY), `data`, `platforma`, `filar`, `formula`, `teza`, `dlugosc_s`, `wyswietlenia`, `sredni_czas_s`, `utrzymanie_proc` (obejrzany %), `do_konca_proc`, `udostepnienia`, `zapisy`, `komentarze`, `obserwujacy`, `uwagi` (godzina, nazwa dźwięku, „sprostowanie”), `test`.
