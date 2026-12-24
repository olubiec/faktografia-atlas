# Społeczność – rozmowa z widzami

Gotowe odpowiedzi i sprostowania. Obowiązujące zasady: [`../ZASADY.md`](../ZASADY.md) §7 i §10. Skrócone 23.12.2026, pełna wersja z 2.12 jest w historii git.

## 1. Zasady rozmowy
- Odpowiadamy w pierwszej godzinie, krótko i po ludzku. Polubienie wystarczy, gdy nie ma czego dodać.
- Źródło podajemy tylko, gdy ktoś zapyta.
- Komentarzy nigdy nie wymyślamy.
- Nie kupujemy obserwujących ani polubień i nie wysyłamy masowych wiadomości.

## 2. Gotowe odpowiedzi (do przerobienia, nie kopiowania 1:1)
| Sytuacja | Odpowiedź |
|---|---|
| Ktoś podał miejsce | Polubienie i „Zrobię o tym film.” Miejsce trafia do planu; gdy film wyjdzie, odpisujemy, że już jest. |
| „Skąd te dane?” | „GUS, Bank Danych Lokalnych, {rok}.” |
| Pytanie o stronę | „faktografia.eu – mapa wszystkich gmin, za darmo.” |
| „U mnie jest inaczej” | „GUS liczy {jak liczy, np. zameldowanych}, więc może się różnić od tego, co widać na co dzień.” |
| „To przez {przyczyna}” | „Możliwe. Dane pokazują, co jest, ale nie dlaczego.” |
| Wskazany błąd, **mamy rację** | „Sprawdziłem jeszcze raz: {liczba}, GUS, {rok}. Różnica może wynikać z innego roku albo definicji.” |
| Wskazany błąd, **widz ma rację** | §3 – sprostowanie |
| „To głos z AI?” | „Tak, lektor to głos syntetyczny. Liczby pochodzą z GUS.” |
| Komentarz polityczny | Bez odpowiedzi albo „Pokazujemy tylko liczby.” |
| Hejt, wulgaryzmy, spam | Bez odpowiedzi. Ukryj lub usuń, przy powtórce zablokuj. |
| Pochwała | „Dzięki.” |

## 3. Sprostowania
1. Zgłoszenie błędu → „Dzięki, sprawdzam w danych GUS, wrócę dziś.”
2. Błąd w liczbie albo nazwie → **w ciągu 24 h** przypięty komentarz: „Sprostowanie: {co było źle}, poprawnie {co}. Dzięki, {nick}.”
3. Błąd zmienia główną liczbę → film ukrywamy („Tylko ja” na TikToku, archiwum na Instagramie) i wrzucamy poprawiony.
4. Wpis w `wyniki.csv` (kolumna `uwagi`: „sprostowanie”) i jedna linijka w `ZASADY.md`, jeśli błąd mógłby się powtórzyć.

**Filmów nie usuwamy**, także słabych. Najwyżej ukrywamy: statystyki zostają do porównań.

## 4. Film o miejscu z komentarza
To zwykły film (bez „Odpowiedz filmem”), w serii „Jedno miejsce”. Temat może być inny niż w filmie, pod którym padła nazwa.
1. W repo `olubiec/rolki`: `node src/gmina.js "<nazwa>"` pokazuje wszystkie wskaźniki z miejscem w Polsce i województwie oraz wartością z pierwszego roku.
2. Wybierz **jeden kontrast**: rekord, dużą zmianę w czasie albo różnicę względem sąsiada. Sama ludność nikogo nie obchodzi.
3. Skok w jednym roku to zwykle zmiana w rejestrze. Sprawdź go przed użyciem.
4. Słaby wynik pokazujemy obok mocnego. Nie wyśmiewamy miejsca.
