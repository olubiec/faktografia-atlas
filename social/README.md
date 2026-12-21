# Social media – Faktografia (od 30.11.2026)

> **Filmy renderujemy TYLKO generatorem z repo [`olubiec/rolki`](https://github.com/olubiec/rolki)** (decyzja 21.12, po tym, jak filmy na 21–27.12 zrobiono najpierw własnym skryptem: ciemne tło, inny krój, napisy w obrazie – do kosza). Żadnych własnych rendererów (PIL, ffmpeg-owe nakładki, Canva). Najnowsza wersja generatora jest na gałęzi `claude/zagadka-odliczanie` (zawiera ciągłe nagranie, brak źródła na ekranie, odliczanie w zagadce i szablon `src/k1.js` dla liczby dnia bez mapy); `main` tego repo jest starszy.
> - Klon obok tego repo: `git clone https://github.com/olubiec/rolki ../rolki && git -C ../rolki checkout claude/zagadka-odliczanie`
> - Film z mapą: `node src/render.js ../faktografia-atlas/social/rolki/<tydzień>/<NN-nazwa>.json --lektor <nagranie.mp3> [--podglad] [--kadry 3,9,15] [--wyjscie DIR]`
> - Liczba dnia GUS bez mapy (F4): `node src/k1.js <plik.json> [--podglad]`, nagranie w `wyjscie/<nr>-<slug>/lektor.mp3`
> - Sceny dzielimy polem `wycinek` z czasami słów nagrania (wycinki ciągłe = dźwięk bez cięć). Wzór: `rolki/15-21-12/` i `rolki/21-27-12/`.
> - Zanim cokolwiek nagrasz lub wyrenderujesz, przeczytaj `PLAN-15-21-12.md` (głos, generator, opisy) i `ROLKA.md` §3–§5 (wygląd).

**Jedno zdanie:** pokazujemy **odkrycia, nie tematy** – każda rolka to jedna teza, jedna liczba z GUS i jedna mapa, napisana na ekranie od pierwszej klatki.

Ten folder zastępuje wszystkie wcześniejsze wytyczne (stary format „mała analiza”, 53 s, „Mapa tygodnia”, „Gmina na życzenie”). **Wygląd i sposób mówienia pierwszej rolki zostają** (decyzja 30.11 wieczór, `ROLKA.md`): rolka wygląda jak strona. Stare pliki są tylko w historii git (do commita `c601543`). **Gdy coś poza tym folderem mówi inaczej, obowiązuje ten folder.**

- `grafiki/marka/` – zdjęcie profilowe, baner X, 3 szablony relacji (opis: ROLKA.md)
- **`PLAN-14-21-12.md` – plan na 14–21.12 po statystykach 8–11.12: 3 rolki dziennie (13:00, 17:30, 21:00), test godziny, hooka A/B i długości naraz; `TESTY.md` – stałe, kalendarz zmiennych do 17.01, reguły decyzji** (zacznij tutaj; diagnoza: `WYNIKI.md` §0)
- **`SCENARIUSZE-14-21-12.md` – 24 rolki na 14–21.12: lektor scena po scenie, co na mapie, opisy, tytuły YouTube, gotowe odpowiedzi na komentarze; pliki dla generatora w `rolki/14-21-12/`**
- `PLAN-2-7-12.md` – plan dzień po dniu na 2–7.12 (od 2.12: rolka wieczorem, wpisy na X rano dzień później, rolka na X następnego dnia o 9:00)** (historia)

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
| `SERIE.md` | ramy rolek (robocze nazwy, nigdy na ekranie: Rekord, Było–jest, Sprawdzam, To czy to? / Zgadnij, Absurdy w danych, Mit) i plan rolek na 1–21.12 ze sprawdzonymi liczbami i kolumną „Gotowe” | co tydzień |
| `SPOLECZNOSC.md` | odpowiedzi na komentarze, sprostowania, relacje IG, kamienie milowe | codziennie |
| `PRODUKCJA.md` | narzędzia (generator `faktografia-rolki`, ElevenLabs, Canva), przebieg tygodnia, wejście generatora, limity | przy produkcji |
| `PROMPTY.md` | gotowe polecenia dla Claude na każdy krok | zawsze, gdy zaczynasz sesję |
| `WYNIKI.md` | metryki, testy, przegląd piątkowy, plan 30/60/90 | po publikacji i w piątek |
| `BRIEF.md` | szablon jednej rolki + checklista przed publikacją | kopiujesz do `rolki/` dla każdej rolki |
| `wyniki.csv` | arkusz wyników (wiersz na rolkę) | +48 h po publikacji |
| `rolki/` | briefy rolek (`NN-krotka-nazwa.md`) i pliki dla generatora (`NN-krotka-nazwa.json`); **gotowe 01–24** (cały plan 1–21.12). Rolki „Sprawdzam” 03, 06, 10, 13, 17, 20 to zapas na dzień bez komentarza; 09, 14, 15 – zapas bez terminu (ich dni zajęły 22–24). Spis niżej | – |
| `tresci/` | **treści do publikacji po dniach**: tygodnie (`tydzien-…/dzien/`) i `zapas/`; w dniach: rolka, grafiki, story, karuzela, opisy, x (opis: `tresci/README.md`) | – |
| `grafiki/` | pliki JSON grafik rankingów na X i karuzele (PNG robi generator), `x-01` … `x-06` | – |

## Spis rolek (`rolki/`)
Nazwy ram w nazwach plików są robocze – nie pojawiają się na ekranie ani w lektorze. Odpowiedź na każde pytanie pada w tej samej rolce.

| Nr | Data | Rama (robocza) | Teza / pytanie na ekranie | Plik |
|---|---|---|---|---|
| 01 | wt 1.12 | Rekord | „Tu mieszkają 4 osoby na km²” | `01-gestosc-remake` |
| 02 | śr 2.12 | Było–jest | „Tu seniorów było 5%, dziś 24%” | `02-belchatow-seniorzy` |
| 03 | zapas (pn 7.12?) | Sprawdzam | „Wieliczka buduje najwięcej w Małopolsce” | `03-wieliczka-sprawdzam` |
| 04 | czw 3.12 | To czy to? | „Gdzie więcej mieszkań: Kraków czy Wrocław?” | `04-to-czy-to-krakow-wroclaw` |
| 05 | pt 4.12 | Zgadnij | „Gdzie w Polsce jest najwięcej lasu?” | `05-zgadnij-las` |
| 06 | sob 5.12 | Sprawdzam | „Tu na dwie osoby prawie jedna firma” | `06-rewal-sprawdzam` |
| 07 | nd 6.12 | Mit | „Najwięcej zarabia się w Warszawie? Nie.” | `07-mit-place` |
| 08 | wt 8.12 | Rekord | „Tu 36% mieszkańców to seniorzy” | `08-rekord-seniorzy` |
| 22 | śr 9.12 | Absurdy w danych | „Tu jest więcej aut niż mieszkańców” | `22-absurd-auta` |
| 10 | czw 10.12 (zapas) | Sprawdzam | „Tu co drugi czyta w bibliotece” | `10-sucha-beskidzka-sprawdzam` |
| 11 | pt 11.12 | To czy to? | „Gdzie więcej seniorów: Gdańsk czy Gdynia?” | `11-to-czy-to-gdansk-gdynia` |
| 12 | sob 12.12 | Zgadnij | „Gdzie śpi najwięcej turystów na mieszkańca?” | `12-zgadnij-turysci` |
| 13 | nd 13.12 (zapas) | Sprawdzam | „Tu mieszka tylko 1127 osób” | `13-krynica-morska-sprawdzam` |
| 23 | pn 14.12 | Absurdy w danych | „Dwie gminy, jedna nazwa: przedszkola 173% i 20%” | `23-absurd-przedszkola` |
| 24 | wt 15.12 | Absurdy w danych | „Najwięcej seniorów wśród powiatów ma Sopot” | `24-absurd-sopot` |
| 16 | śr 16.12 | Było–jest | „Tu buduje się 11 razy więcej” | `16-lesznowola-mieszkania` |
| 17 | czw 17.12 (zapas) | Sprawdzam | „Najwyższy przyrost naturalny na Pomorzu” | `17-sierakowice-sprawdzam` |
| 18 | pt 18.12 | To czy to? | „Gdzie więcej czytelników: Poznań czy Łódź?” | `18-to-czy-to-poznan-lodz` |
| 19 | sob 19.12 | Zgadnij | „Gdzie jest najwięcej m² na osobę?” | `19-zgadnij-mieszkania` |
| 20 | nd 20.12 (zapas) | Sprawdzam | „Tu mediana wieku to 49 lat” | `20-podkowa-lesna-sprawdzam` |
| 21 | pn 21.12 | Mit | „Wieś się wyludnia? Nie każda.” | `21-mit-wies` |
| 09 | zapas | Było–jest | „Ubył tu co czwarty mieszkaniec” (tylko z kontekstem) | `09-bytom-ludnosc` |
| 14 | zapas | Mit | „Najmniej bezrobotnych w Warszawie? Nie.” | `14-mit-bezrobocie` |
| 15 | zapas | Rekord | „Ta gmina ma 35 tys. zł na osobę” | `15-rekord-kleszczow` |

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
