# Wyniki, testy, plan 30/60/90

## 0. Diagnoza 8–11.12 (TikTok, 9 filmów)
Wiersze w `wyniki.csv`. Razem ok. 3,8 tys. wyświetleń i +10 obserwujących. **Od 14.12 testy prowadzi `TESTY.md`. Ma pierwszeństwo przed §2 niżej.**

| Film | Długość | Wyświetlenia | Obejrzany % | Do końca |
|---|---|---|---|---|
| Gdzie w Polsce najwięcej seniorów? | 30 s | 704 | **32%** | 8,9% |
| Wieliczka buduje więcej niż Kraków | 43 s | 655 | **29%** | 2,8% |
| Gdzie najwięcej lasu? | 51 s | 756 | **26%** | 4,1% |
| Najstarsza gmina | 46 s | 254 | 23% | 4,4% |
| Ząbki w liczbach | 57 s | 253 | 18% | 4,3% |
| Dobrodzień: pół gminy w lesie | 45 s | 312 | 18% | 4,1% |
| Rewal: firma na dwie osoby | 50 s | 204 | 17% | 0,9% |
| Solec (odpowiedź na komentarz) | 52 s | 255 | 15% | 1,4% |
| Polska, która rośnie i która znika | 74 s | 200 | 14% | 2,8% |

Wnioski:
1. **Granica to ok. 25% obejrzanego czasu.** Trzy filmy powyżej tej granicy dostały 650–760 wyświetleń. Wszystkie poniżej utknęły w pierwszej paczce widzów (200–310).
2. **Filmy były 2–5 razy za długie** w stosunku do `ROLKA.md` (12–15 s). Najkrótszy miał najlepszy wynik, najdłuższy najgorszy. Rolka 01 (22 s) miała 42%.
3. **Pierwsza sekunda:** statyczna mapa i mały tytuł. Przy 74 s większość odpadła po 0:01.
4. **Skala:** wygrały pytania o całą Polskę i znane nazwy. Tematy o jednej mniej znanej gminie stanęły. Wyjątek to Dobrodzień: 19 udostępnień przy 312 wyświetleniach, czyli ktoś rozesłał go lokalnie (test 5 w `TESTY.md`).
5. **Tempo:** 8 i 9.12 po 3 filmy dziennie. Filmy odbierały sobie widzów, a godziny były przypadkowe (9:21–22:01).
6. **Quiz działa na komentarze:** pod seniorami ludzie wpisywali typy (Kołobrzeg, Nowy Targ). Odpowiedzi nie było. Lokalizacja posta („Dubicze Cerkiewne”) zdradzała odpowiedź.
7. **Próba jest mała** (9 filmów). To są hipotezy do testu, nie pewniki.

## 1. Metryki – w kolejności lejka
Nie patrzymy na obserwujących, dopóki nie działa pierwsza sekunda.

| Metryka | Teraz (30.11) | Cel 30 dni | Cel 90 dni | Co mówi |
|---|---|---|---|---|
| **Średni czas oglądania** | 1 s | 5–6 s | 10+ s | Czy hook zatrzymuje |
| **Utrzymanie** = średni czas ÷ długość | ok. 2% (1 s z 53 s) | 25% | 40–50% | To samo, niezależnie od długości rolki |
| Udostępnienia + zapisy na 100 wyświetleń | 0 | 1 | 3 | Czy treść jest warta przekazania |
| Komentarze na rolkę | 0–1 | 3 | 15 | Czy pytanie końcowe działa |
| Wyświetlenia – mediana na rolkę | ok. 80–160 | 500 | 3 000 | Efekt dwóch pierwszych |
| Nowi obserwujący na tydzień | 0 | 10 | 100 | Czy profil przekonuje |

Cele są robocze: po 4 tygodniach ustawiamy je od nowa według własnej mediany. Porównujemy **medianę**, nie średnią – jedna rolka, która „wystrzeli”, nie zmienia oceny formatu.

## 2. Jak testujemy
- **Jedna zmienna naraz.** Ta sama mapa i dane, dwie różne tezy, publikowane w różne dni o tej samej porze. Porównujemy utrzymanie.
- Kolejka testów (po jednym na tydzień, od tygodnia 2): teza-pytanie vs teza-twierdzenie · napisy wtopione w obraz vs napisy automatyczne platformy · formuła „Zgadnij” vs „Kontrast” · dźwięk z trendów vs sam lektor (`PLATFORMY.md` §2) · 20 s vs 30 s · rano vs wieczór (§4 w `PUBLIKACJA.md`).
- **Arkusz po każdej rolce:** `wyniki.csv`, wiersz +48 h po publikacji, osobno dla każdej platformy.
- **Recykling:** rolka 2× lepsza niż mediana dostaje kontynuację lub wersję dla innego miejsca w ciągu 7 dni.

Kolumny `wyniki.csv`: `nr, data, platforma, filar, formula, teza, dlugosc_s, wyswietlenia, sredni_czas_s, utrzymanie_proc, do_konca_proc, udostepnienia, zapisy, komentarze, obserwujacy, uwagi`.

## 3. Przegląd co piątek (15 minut)
1. Top 2 i bottom 2 rolki tygodnia według utrzymania. Co miały wspólnego (filar, formuła, miejsce, pierwsza klatka)?
2. Jeden wniosek → jedna zmiana w briefach na przyszły tydzień.
3. Lista miejsc z komentarzy → do „Sprawdzam Twoją gminę”.
4. Plan 5 rolek + 2 w zapasie (`PUBLIKACJA.md` §1).

## 4. Plan 30/60/90 dni (start: 1.12.2026)
1. **Dni 1–30 (do 30.12): naprawiamy pierwszą sekundę.** Teza od pierwszej klatki w wyglądzie strony (decyzja 30.11 wieczór). ok. 20 rolek z banku. **Remake rolki o gęstości jako pierwszy test** (`rolki/01-gestosc-remake.md`, porównanie przed/po). Profil: nowe bio z obietnicą, przypięte 3 najlepsze rolki (po 2 tygodniach).
2. **Dni 31–60 (do 29.01): skalujemy, co działa.** Rezygnujemy z 1–2 najsłabszych formuł lub filarów (filar „Kasa” zostaje, dopóki nie przegra 3 razy z rzędu z medianą). Pełna seria „Sprawdzam Twoją gminę” i quizy „To czy to?” (odpowiedź zawsze w tej samej rolce). Pierwsze wysyłki do lokalnych grup i portali.
3. **Dni 61–90 (do 28.02): budujemy markę.** Stałe dni serii, które widzowie znają. Współpraca lub duet z kontem z tej niszy. Jeśli utrzymanie przekracza 40% – test małej płatnej promocji najlepszej rolki.

**Kryterium zmiany kierunku:** jeśli po 30 rolkach średni czas oglądania jest nadal **poniżej 3 s**, problem jest w formacie (głos, wygląd), a nie w tematach. Wtedy testujemy format z twarzą prowadzącego w rogu ekranu.
