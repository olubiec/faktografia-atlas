# Testy: co zmieniamy, w jakiej kolejności i jak decydujemy (od 14.12)

Powód: statystyki TikToka z 8–11.12 (9 filmów, ok. 3,8 tys. wyświetleń, +10 obserwujących). Diagnoza: `WYNIKI.md` §0. Ten plik ma pierwszeństwo przed kolejką testów w `WYNIKI.md` §2 i przed „Godzinami” w `PUBLIKACJA.md` §4.

## 1. Najważniejszy wniosek
**Zasady były dobre, tylko ich nie stosowaliśmy.** `ROLKA.md` każe robić rolki 12–15 s z ruchem od pierwszej klatki, a filmy z 8–11.12 miały 30–74 s i zaczynały się statyczną mapą. Rolka 01 (22 s) miała średnio 9,2 s oglądania, czyli 42%. Żaden film z 8–11.12 nie przekroczył 32%.
Dlatego wracamy do zasad i trzymamy je stale (§2).

**Zmiana 13.12 (decyzja właściciela): tydzień 14–21.12 to 3 rolki dziennie.** Przy 24 rolkach testujemy trzy zmienne naraz w układzie krzyżowym (§3): godzinę, hook i długość. Układ jest w `PLAN-14-21-12.md` §1 i §3.

## 2. Stałe, czyli czego nie ruszamy w trakcie testu
Każda rolka od 14.12 spełnia wszystko z tej listy, chyba że akurat ten punkt jest zmienną tygodnia.

| # | Stała | Wartość | Skąd |
|---|---|---|---|
| S1 | Długość | **15–20 s**, quiz z odliczaniem najwyżej 22 s (w tyg. 1 zmienna: 15 s albo 25 s) | 30 s miało najlepsze wyniki, 74 s najgorsze; rolka 01 (22 s) miała 42% |
| S2 | Pierwsza sekunda | kamera jedzie i lektor mówi od 0,0 s; tytuł duży (min. 1/4 szerokości ekranu na linię), maks. 8 słów | widzowie odpadali po 0:01 („Polska, która rośnie…”) |
| S3 | Liczba | kluczowa liczba albo pytanie quizu na ekranie przed 3. s; odpowiedź quizu ok. 6 s (rolka 15 s) albo 9 s (rolka 25 s) | odpowiedź na końcu długiego filmu = nikt jej nie widzi |
| S4 | Skala | pytanie o całą Polskę albo o znane miejsca; jedna gmina tylko jako odpowiedź, nie jako temat (w tyg. 1 wyjątek: 3 rolki L jako obserwacja) | 3 najlepsze filmy to Polska albo znane nazwy; Solec, Rewal i Ząbki stanęły na ok. 200–250 |
| S5 | Tempo | tyg. 1: **3 rolki dziennie** o stałych porach; dalej według wyników | 8 i 9.12 po 3 filmy dziennie odbierały sobie widzów, ale były długie i wychodziły o przypadkowych godzinach. Teraz sprawdzamy to w porządku, z hamulcem (`PLAN-14-21-12.md` §6) |
| S6 | Godzina | tyg. 1: **13:00 / 17:30 / 21:00** (±10 min); potem zwycięska godzina | najlepsze filmy poszły o 13:11, 13:28 i 17:38 |
| S7 | Lokalizacja | w quizie **bez lokalizacji** (albo „Polska”); w tezie miejsce z rolki | 10.12 lokalizacja „Dubicze Cerkiewne” zdradzała odpowiedź quizu |
| S8 | Opis | 1. linijka: pytanie albo teza innymi słowami; 2. linijka: „Dane: GUS, BDL, 2025”; 3–5 hashtagów (`PUBLIKACJA.md` §5) | – |
| S9 | Koniec | rolka kończy się liczbą (`ROLKA.md` „Długość i tempo” p. 4); w quizie odpowiedź + jedno zdanie kontekstu | – |
| S10 | Komentarze | odpowiedź na **każdy** w ciągu 2 h, z liczbą z `public/data` | pod „Najwięcej seniorów?” 3 komentarze bez odpowiedzi |

Rolka, która łamie stałą (np. ma 40 s), **nie liczy się do testu**. Wpisz ją do `wyniki.csv` z uwagą „poza testem”.

## 3. Kalendarz zmiennych
**Tydzień 1 (14–21.12): 3 rolki dziennie, trzy zmienne naraz.** Układ krzyżowy: każda godzina ma po 2 rolki A15, A25, B15 i B25. Grafik: `PLAN-14-21-12.md` §3.

| Zmienna | Wersje | Próba | Dlaczego |
|---|---|---|---|
| Z1 godzina | 13:00 · 17:30 · 21:00 | po 8 | jedyny ślad z danych to 13:xx i 17:38; 21:00 to wieczorny szczyt, którego nie znamy |
| Z2 hook | A = pytanie-quiz · B = teza z liczbą | po 12 | 2 z 3 najlepszych filmów to pytania; nie wiemy, czy wygrało pytanie, czy temat |
| Z3 długość | 15 s · 25 s | po 12 | 30 s miało najlepszy wynik, ale nic krótszego nie sprawdziliśmy |
| obserwacja | P1–P3: powtórki Rewal, Dobrodzień, „Polska, która rośnie i która znika” | 3 | czy przegrał temat, czy wykonanie (porównanie z oryginałem) |
| obserwacja | L: jedna gmina vs reszta | 3 | czy temat lokalny dostaje mniej przy tej samej formie |

**22–24.12:** bez nowych rolek. Przegląd w śr 23.12 (§5).

**Od 25.12** (do ustalenia na przeglądzie 23.12; w tej kolejności, po jednej zmiennej na tydzień, przy 2–3 rolkach dziennie):
1. Zmienna, w której tyg. 1 dał remis, w czystym teście A/B.
2. **Liczba rolek dziennie: 1 vs 3.** Porównujemy wyświetlenia **na rolkę** i obserwujących **na dzień** z tygodniem 1.
3. **Lektor vs dźwięk z trendów + napisy.**
4. **Okładka:** tytuł-pytanie vs sama liczba.
5. **Skala:** Polska vs jedna gmina + wysyłka do lokalnej grupy na FB (test Dobrodzienia: 19 udostępnień).

Sylwester (31.12) bez rolek.

## 4. Co mierzymy (wiersz w `wyniki.csv` po 48 h)
Z ekranu „Analiza” w TikToku: wyświetlenia, średni czas, % obejrzanych do końca, polubienia, komentarze, udostępnienia, zapisy, nowi obserwujący. Do tego:
- **obejrzany %** = średni czas ÷ długość (kolumna `utrzymanie_proc`) – **główna miara testu**,
- **% po 3 s** – odczyt z wykresu utrzymania (kolumna `uwagi`, np. „3s=48%”),
- **% z „Dla Ciebie”** – źródła ruchu (kolumna `uwagi`, np. „FYP=91%”),
- kolumna `test`: tydzień, godzina, hook i długość, np. `T1-1300-A15`; powtórki z dopiskiem `-P`, gminy lokalne `-L` (np. `T1-1730-B25-L`).

## 5. Jak rozstrzygamy
Porównujemy **medianę**, nie średnią.
- **Wygrywa** wersja, której mediana obejrzanego % jest wyższa o **co najmniej 5 pp**, a mediana wyświetleń nie jest niższa. Wtedy staje się stałą od następnego tygodnia.
- **Różnica poniżej 5 pp** = remis. Zostaje wersja z większą liczbą komentarzy, bo komentarze dają tematy na kolejne rolki.
- **Jedna rolka, która wystrzeli** (ponad 3× mediany), nie rozstrzyga testu. Dostaje jednak kontynuację w ciągu 7 dni (`WYNIKI.md` §2, recykling).
- Przy trzech zmiennych naraz każdą liczymy osobno na całej próbie: mediana 8 rolek dla każdej godziny, 12 rolek dla A i B, 12 dla 15 i 25 s. Godzina wygrywa także wtedy, gdy ma o co najmniej 30% wyższą medianę wyświetleń przy obejrzanym % nie niższym niż 3 pp.
- Przegląd w piątek (`WYNIKI.md` §3). Pierwszy przegląd testu: **śr 23.12** (po 48 h od rolek z 21.12).

## 6. Cele na koniec testów (17.01)
| Miara | 8–11.12 (mediana) | Cel |
|---|---|---|
| Obejrzany % | 18% | **≥ 35%** |
| % do końca | 4,1% | ≥ 15% |
| Wyświetlenia | 255 | ≥ 600 |
| Komentarze na rolkę | 3–8 (znane tylko dla 3 najlepszych) | ≥ 5 |
| Nowi obserwujący na tydzień | +10 przez 4 dni | ≥ 25 |

## 7. Platformy w czasie testów
- **TikTok** – jedyne miejsce testów. Liczby bierzemy tylko stąd.
- **Instagram** – decyzja 13.12: bez osobnej pracy. Ta sama rolka jako kopia (bez relacji, bez osobnych opisów) albo wcale. Wyników z IG nie analizujemy.
- **YouTube Shorts** – od 14.12 ta sama rolka jako kopia, plik bez zmian. Koszt prawie zerowy, a Shorts daje drugi „pierwszy test” temu samemu filmowi. Wyniki zapisujemy, ale nie rozstrzygają testu.
- **X** – bez zmian (`X.md`).
