# Format: pytanie z danych (propozycja, 1.12)

Status: przyjęte 1.12 (04 zrobione według tej struktury). Lektor do kolejnych rolek quizowych (05, 11, 12, 18, 19) tylko za zgodą na limit ElevenLabs.

## Co poszło nie tak w 04
- „To czy to” z dwoma miastami wygląda na pojedynek, a tego zabraniają wytyczne (żadnego „miasto kontra miasto”).
- „Trafiłeś?” jest w rodzaju męskim i brzmi jak przynęta.
- „Jakie pytanie zadać następnym razem?” to pusta prośba o komentarz, która nic nie wnosi.
- „Napisz swoją odpowiedź w komentarzu” to ta sama przynęta.

## Zasada
Jedna rolka zadaje jedno pytanie, pokazuje trzy odpowiedzi i w tej samej rolce wyjaśnia wynik. Widz ma się czegoś dowiedzieć, a nie tylko zgadywać.

Dlaczego jedno pytanie, a nie kilka:
- Przy 20–25 s na pytanie, mapę, odpowiedź i wyjaśnienie zostaje po 6–8 s. To za mało, żeby odczytać mapę.
- Kilka pytań pod rząd zamienia się w test, a liczby przestają zapadać w pamięć.
- Serię 3–5 pytań lepiej zrobić jako karuzelę na IG (slajd z pytaniem, potem slajd z odpowiedzią). Ta karuzela może korzystać z tych samych danych co rolki.

## Trzy warianty (wszystkie z trzema odpowiedziami, nie z dwiema)
1. **Które z trzech miejsc** (główny wariant)
   - Widz dostaje trzy gminy albo powiaty z różnych regionów i jeden wskaźnik.
   - Przykład: „Gdzie las zajmuje największą część gminy: A, B czy C?”
   - Trzy miejsca zamiast dwóch: wynik nie wygląda na wygraną jednego miasta z drugim.
2. **Ile**
   - Jedno miejsce, jeden wskaźnik i trzy możliwe wartości.
   - Przykład: „Jaką część mieszkańców Bełchatowa stanowią osoby 65+: 14%, 19% czy 24%?”
3. **Wtedy czy dziś**
   - To samo miejsce w dwóch latach i trzy możliwe kierunki zmiany: wzrost, spadek albo bez zmian.
   - Ten wariant nadaje się do danych z długim szeregiem.

## Przebieg rolki (ok. 22 s)
| Czas | Ekran | Lektor |
|---|---|---|
| 0–3 s | Teza jako pytanie, mapa Polski z trzema zakreślonymi miejscami, etykiety A/B/C bez liczb | Pytanie w jednym zdaniu |
| 3–6 s | Pasek odliczania 3 s nad liczbą, mapa bez wartości | „A, B czy C?” (cisza na odliczanie) |
| 6–12 s | Mapa się koloruje, przy etykietach pojawiają się liczby, poprawna odpowiedź zakreślona | Odpowiedź z liczbą |
| 12–19 s | Zbliżenie na wynik, liczba duża | Jedno lub dwa zdania wyjaśnienia (dlaczego tak jest), bez ocen |
| 19–22 s | Mapa całej Polski dla tego wskaźnika | Rzeczowe zamknięcie (niżej) |

## Język
- **Pytanie** jest rzeczowe i pełne: „Gdzie las zajmuje największą część gminy?”
  - Nie: „Zgadniesz?”, „Mało kto wie”, „Nie uwierzysz”, „To czy to?”.
- **Odpowiedź** to sama liczba i miejsce, bez „Brawo” i bez „Trafiłeś?”.
- **Zamknięcie** wskazuje, co widz może zrobić z własnymi danymi. Zmieniamy je z rolki na rolkę, żeby kolejne filmy nie kończyły się tym samym zdaniem. Dwa typy, na zmianę:
  1. **Wskazanie danych:** „Sprawdź swój powiat na faktografia.eu.” (jednostka jak w rolce: powiat, gminę, miasto, województwo). Nie „sprawdź swoje dane”. Adres jest tylko w haśle nad mapą, bez drugiego napisu niżej.
  2. **Zaproszenie do komentarza z konkretem:** „Napisz w komentarzu, jak wypada Twoja gmina.” Jednostka dopasowana do rolki (miasto, powiat, gmina albo województwo), zgodnie z poziomem danych w rolce.
  - Nie: „Zgadniesz?”, „Trafiłeś?”, „Jakie pytanie następnym razem?”, „Napisz swoją odpowiedź”. Komentarz ma dotyczyć danych widza, a nie oceny odpowiedzi.
  - Co najwyżej co druga rolka z rzędu kończy się zaproszeniem do komentarza. Pozostałe kończą się wskazaniem danych albo faktem (np. średnia dla Polski).
  - Zakończenie z faktem: „Średnia dla Polski to 30%.”
- **Formy** są bezosobowe albo w liczbie mnogiej. Bez rodzaju gramatycznego widza.
- **Tytuł** w opisie posta to temat, a nie zagadka.
  - Przykład: „Lesistość gmin w Polsce: trzy przykłady”.

## Ekran końcowy
- Jeden napis z adresem (hasło nad mapą), nie dwa. Dolny blok „faktografia.eu / sprawdź swoją gminę na mapie” został usunięty z generatora 1.12.
- Mapa przed odsłoną ma granice województw takie jak powiatów (patrz `ROLKA.md`).

## Generator (stan 1.12)
- ✅ Etykiety A/B/C przed odsłoną, pasek odliczania (tylko w ostatniej scenie przed odsłoną), `przyrostek` w liczbie (np. „%”).
- Po zdaniu „Trzy sekundy na typ.” w lektorze musi być ok. 3 s ciszy. Na razie wklejana ręcznie do `lektor.mp3` (04); do zrobienia: pole pauzy w JSON-ie sceny.
- Do sprawdzenia przy kolejnej rolce: czytelność liczb przy etykietach po odsłonie.

## Wpływ na plan 2–7.12
- **04:** ✅ przerobione 1.12 na wariant 1 (Kraków, Łódź, Wrocław).
- **11 (Gdańsk–Gdynia), 18 (Poznań–Łódź):** ten sam problem pojedynku. Proponuję je przerobić na wariant 1 albo 3.
- **05, 12, 19 („zgadnij”):** zmieniamy nazwę na „pytanie”, a scenariusze piszemy według tej struktury.
- Nazwy plików zostają (robocze, nie trafiają na ekran).
