# Social media – Faktografia (od 30.11.2026)

**Jedno zdanie:** pokazujemy **odkrycia, nie tematy** – każda rolka to jedna teza, jedna liczba z GUS i jedna mapa, napisana na ekranie od pierwszej klatki.

Ten folder zastępuje wszystkie wcześniejsze wytyczne (stary format „mała analiza”, 53 s, „Mapa tygodnia”, „Gmina na życzenie”). **Wygląd i sposób mówienia pierwszej rolki zostają** (decyzja 30.11 wieczór, `ROLKA.md`): rolka wygląda jak strona. Stare pliki są tylko w historii git (do commita `c601543`). **Gdy coś poza tym folderem mówi inaczej, obowiązuje ten folder.**

## Pliki – w kolejności czytania
| Plik | Po co | Kiedy otwierasz |
|---|---|---|
| `MARKETING.md` | **plan marketingowy na start i 3 miesiące**: obietnica, persony, pętla zaangażowania, playbooki 7 platform (TikTok, IG, Shorts, X, Facebook, LinkedIn, Wykop/Reddit), wzrost poza algorytmem, KPI z regułami decyzji, kto co robi, kryzysy, plan na styczeń | na start; co miesiąc przy decyzjach |
| `STRATEGIA.md` | diagnoza, pozycjonowanie, ton, czego uczymy się od innych | raz; wracasz przy zmianie kierunku |
| `ZASADY.md` | 10 zasad ciekawości, granice, formuły hooków, język liczb i nazw | przy każdej tezie |
| `ROLKA.md` | szablon czasowy, **język lektora**, wygląd strony, ruch, głos, dźwięk, plik | przy każdym scenariuszu i renderze |
| `TEMATY.md` | 5 filarów, proporcje, bank tematów **ze sprawdzonymi liczbami** | przy planowaniu tygodnia |
| `PUBLIKACJA.md` | rytm, serie, opis, hashtagi, dystrybucja | przy planowaniu i publikacji |
| `PLATFORMY.md` | TikTok i Instagram (rolki), X (wpisy) – co gdzie wpisać, dźwięk z trendów, planowanie, szablony tekstów | przy każdej publikacji |
| `X.md` | bank wpisów na X ze sprawdzonymi liczbami: tygodnie 1–3 (1–21.12) i bank bez terminu | codziennie (X) |
| `SERIE.md` | 6 ram rolek (Rekord, Było–jest, Sprawdzam, Pojedynek, Zgadnij, Mit) i plan rolek na 1–21.12 ze sprawdzonymi liczbami i kolumną „Gotowe” | co tydzień |
| `SPOLECZNOSC.md` | odpowiedzi na komentarze, sprostowania, relacje IG, kamienie milowe | codziennie |
| `PRODUKCJA.md` | narzędzia (generator `faktografia-rolki`, ElevenLabs, Canva), przebieg tygodnia, wejście generatora, limity | przy produkcji |
| `PROMPTY.md` | gotowe polecenia dla Claude na każdy krok | zawsze, gdy zaczynasz sesję |
| `WYNIKI.md` | metryki, testy, przegląd piątkowy, plan 30/60/90 | po publikacji i w piątek |
| `BRIEF.md` | szablon jednej rolki + checklista przed publikacją | kopiujesz do `rolki/` dla każdej rolki |
| `wyniki.csv` | arkusz wyników (wiersz na rolkę) | +48 h po publikacji |
| `rolki/` | briefy rolek (`NN-krotka-nazwa.md`) i pliki dla generatora (`NN-krotka-nazwa.json`); **gotowe 01–21** (cały plan 1–21.12). Rolki „Sprawdzam” 03, 06, 10, 13, 17, 20 to zapas na dzień bez komentarza | – |
| `grafiki/` | pliki JSON grafik rankingów na X i karuzele (PNG robi generator), `x-01` … `x-06` | – |

## Jak zaplanować jedną rolkę (6 kroków)
1. **Temat** – weź następny z cyklu w `PUBLIKACJA.md` §2 i tezę z banku w `TEMATY.md` (albo nową, sprawdzoną zasadami 1–2).
2. **Liczba** – sprawdź ją w `public/data/values/<wskaźnik>.json` (lub w BDL, jeśli wskaźnika nie ma u nas – patrz `TEMATY.md` §4). Jeśli dane nie potwierdzają tezy, **zmieniasz tezę, nie dane**.
3. **Brief** – skopiuj `BRIEF.md` do `rolki/NN-nazwa.md`, wypełnij tezę, sceny, porównanie, twist i pytanie końcowe.
4. **Scenariusz** – według szablonu czasowego z `ROLKA.md` §1 (18–30 s).
5. **Checklista** – wszystkie punkty z `BRIEF.md` §Checklista odhaczone, łącznie z testem stołu na osobie spoza projektu.
6. **Po publikacji** – po 48 h dopisz wiersz do `wyniki.csv`; w piątek przegląd (`WYNIKI.md` §3).

## Co poprawiono względem dokumentu „nowy plan marketingowy” (30.11)
Treść dokumentu jest tu w całości, z tymi zmianami:
- **Rotacja filarów była sprzeczna z proporcjami** (stały dzień na filar = po 20%, a Kasa miała mieć 30%). Teraz: cykl 2 tygodni / 10 rolek, który daje dokładnie 30/20/20/15/15 (`PUBLIKACJA.md` §2).
- **„Sprawdzam Twoją gminę” w czwartek nie zadziała bez komentarzy** (dziś 0–1 na rolkę). Dodany plan zastępczy na pierwsze tygodnie.
- **Bank tematów sprawdzony na naszych danych** (GUS BDL, rok 2025). Kilka tez okazało się mocniejszych niż w szkicu (np. najgęściej zaludnione miejsce w Polsce to Ząbki, nie Warszawa), kilka trzeba było zmienić, a 5 wymaga danych, których jeszcze nie mamy.
- **Teza na górze ekranu:** maks. 8 słów, 2 linijki (wcześniej „belka”, maks. 10 słów).
- **Źródło jednoznacznie:** „Źródło: GUS, Bank Danych Lokalnych, 2025”, czyli rok danych, nie rok publikacji.
- **Metryka utrzymania także w %** (średni czas ÷ długość), bo długość rolek się różni; próg płatnej promocji opiera się na niej.
- Dopisane z poprzednich ustaleń, które nadal obowiązują: głos lektora, strefy bezpieczne, nazwy jednostek po ludzku, zaokrąglanie, informacja o głosie syntetycznym.
