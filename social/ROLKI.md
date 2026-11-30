# Rolki z kodu strony: format, styl, elementy

Specyfikacja dla generatora rolek (TikTok, IG Reels, X wideo). Rolka ma wyglądać jak **nagranie ekranu Faktografii, tylko spokojniej**: ta sama kalka, ten sam granat, ten sam czerwony długopis.
Źródło stylu: `docs/STYL.md` i `config/tokens.json`. Ten plik mówi tylko, jak przełożyć je na pion 9:16. Jeśli coś się tu kłóci ze STYL.md, wygrywa STYL.md.

Kod generatora mieszka w osobnym, prywatnym repo (AGENTS.md: „Nigdy – kodu generatora serii slajdów”). Z tego repo bierze tylko **tokeny, fonty, logo, granice i dane**.

## 1. Zasada nadrzędna: prosto, nie irytująco
- **Jedna myśl na rolkę, jedna liczba na ekran, jedno zakreślenie na ekran.**
- Ruch tylko wtedy, gdy coś wyjaśnia (najazd na gminę, przelanie koloru). Żadnego ruchu „dla energii”.
- Widz bez dźwięku ma zrozumieć wszystko z ekranu. Widz bez obrazu – wszystko z lektora.
- Rytm: nowy obraz co **3–6 s**, liczba stoi na ekranie tyle, ile trwa zdanie, które o niej mówi (orientacyjnie ok. 2 s), długość rolki wynika z treści i może być bardzo różna; podane czasy służą tylko orientacji i nigdy nie ograniczają treści (nie tniemy analizy, żeby zmieścić się w czasie).
- **Kadr nie jest pusty.** W każdym kadrze poza planszą tytułową i końcową są co najmniej **dwa elementy**: mapa lub wykres **oraz** liczba, ranking, tabelka albo porównanie (sekcja 6.8). Jedna liczba na ekran zostaje, ale obok niej jest kontekst, a nie biała kartka.
- **Każda liczba ma punkt odniesienia:** średnia kraju, województwa albo sąsiad (sekcja 6.3).

**Nie robimy (najczęstsze rzeczy, które irytują):** sygnały, gongi, „klikanie” i dzwonki (brzmią jak zapowiedź na dworcu), napisy wyskakujące słowo po słowie, „karaoke” kolorowanie słów, emoji w napisach, zoom-uderzenia i trzęsienie kadru, dźwięki „whoosh/ding” przy każdym cięciu, pasek postępu, migające tło, gradienty, poświaty, cienie, zaokrąglone ramki, przejścia 3D, licznik „tykający” przez kilka sekund, wersaliki.

## 2. Plik
| Parametr | Wartość |
|---|---|
| Wymiar | 1080 × 1920 (9:16), ten sam plik na TikTok, IG i X |
| Klatki | 30 fps |
| Długość | wg treści, bez sztywnego limitu (orientacyjnie 20–30 s; Mapa tygodnia dłużej: mapa, rankingi, wykres) |
| Wideo | H.264, MP4, ok. 10–15 Mb/s, bez znaku wodnego |
| Dźwięk | AAC 48 kHz stereo; całość ok. **−14 LUFS**, szczyty ≤ −1 dBTP |
| Okładka | osobny PNG 1080 × 1920 (sekcja 7) |

## 3. Siatka i strefy bezpieczne
Interfejs TikToka i Instagrama zasłania górę, dół i prawą krawędź. Bierzemy część wspólną obu platform:

```
 0 ┌───────────────────────────┐
   │ góra: 220 px – tylko tło  │  (nazwa konta, naklejka z komentarzem widza)
220├──┬─────────────────────┬──┤
   │60│  STREFA TREŚCI      │120  (prawa: ikony polubień)
   │  │  900 × 1280 px      │  │
1500├──┴─────────────────────┴──┤
   │ dół: 420 px – tylko tło   │  (opis, dźwięk, przyciski)
1920└───────────────────────────┘
```
- Liczby, napisy, nazwy, logo: **tylko w strefie treści** (x 60–960, y 220–1500).
- Mapa i tło mogą wychodzić poza strefę – to tylko obraz.
- Siatka 4 px jak na stronie; odstępy ze skali `space` × 2: **8, 16, 24, 32, 48, 64, 96, 128** px.
- Wyrównanie do lewej krawędzi strefy (x = 60). Wyśrodkowanie tylko na planszy tytułowej i końcowej.
- Przy filmie „Odpowiedz filmem” TikTok kładzie naklejkę z komentarzem u góry – dlatego pierwsze 300 px strefy (y 220–520) zostawiamy puste przez pierwsze 3 s.

## 4. Kolory
Tylko tokeny z `config/tokens.json`, **motyw jasny** dla wszystkich rolek (jasna kalka wyróżnia się w ciemnym feedzie i jest spójna z pierwszym wrażeniem strony).

| Element | Token |
|---|---|
| Tło kadru | `kalka` |
| Karty, plansze, podkład napisów | `arkusz` + ramka `linia` |
| Tekst, kontur Polski, liczby | `tusz` |
| Źródło, jednostki, drugi plan | `olowek` |
| Zakreślenie, wybrana gmina | `korekta` (drobny tekst: `korektaTekst`) |
| Kartogram | `data.sequential` (5 klas) albo `data.diverging` (ochra ↔ granat) |
| Brak danych | `arkusz` z kropkami `linia` |

- Czerwony = „patrz tutaj”. Najwyżej **jedna** czerwona rzecz w kadrze (wybrana gmina **albo** kółko wokół liczby, nie oba naraz).
- Ochra tylko na ujemnej stronie skali dywergentnej.
- Nigdy czerni, bieli #FFF, gradientów ani zdjęć w tle.

## 5. Typografia
Krój **Atkinson Hyperlegible Next** (z `@fontsource`), liczby w kolumnach **Atkinson Hyperlegible Mono**. Skala strony × 2,5 (zaokrąglona do 4 px) – na telefonie wygląda jak strona w powiększeniu:

| Rola | px | Waga | Interlinia | Gdzie |
|---|---|---|---|---|
| Duża liczba | **188** | 800 | 1,0 | karta liczby; `tabular-nums` |
| Tytuł (nazwa gminy, teza) | 96 | 800 | 1,05 | plansza tytułowa; tracking −0,02em |
| Nagłówek karty | 76 | 700 | 1,1 | 1 zdanie nad liczbą |
| Tekst karty, jednostka | 60 | 500 | 1,3 | „mieszkańców na km²” |
| Napisy lektora | **52** | 700 | 1,25 | sekcja 6.5 |
| Etykieta na mapie | 44 | 500 | 1,2 | nazwa gminy przy obrysie |
| Źródło, rok | 32 | 400 | 1,4 | `olowek` |

- Najwyżej **3 rozmiary tekstu w jednym kadrze**.
- Liczby po polsku z `src/core/format`: spacja tysięcy, przecinek dziesiętny („12 480”, „3,7%”).
- **Zaokrąglamy do tego, co da się zapamiętać.** Na ekranie liczba całkowita (gęstość 345,5 → „346”), a gdy chodzi o „coś w okolicy”, słowo: „ok.”, „prawie”, „ponad”, „blisko”. Przecinek tylko tam, gdzie zaokrąglenie zmieniłoby sens (np. 1,2%). W lektorze zawsze zaokrąglone: „prawie trzysta pięćdziesiąt osób na kilometr”, nigdy „trzysta czterdzieści pięć i pół”. Pełna wartość zostaje w danych i w opisie.
- Zakazy jak na stronie: bez wersalików, bez „eyebrow”, bez kropek między metadanymi, bez kursywy i kolorowania pojedynczych słów, bez szeryfu (poza logo).

## 6. Elementy (klocki, z których składa się każda rolka)

### 6.1 Plansza tytułowa (0–2 s)
Tło `kalka`, na środku strefy: tytuł 96 px („Gmina [nazwa]”; **bez etykiety serii typu „Mapa tygodnia”**, brzmi sztucznie: tytuł to sam temat), pod nim 44 px `olowek` („woj. [X]”). Pod spodem cienka czerwona kreska jak podkreślenie w logo (szer. 240 px, grubość 6 px). **Logo 128 px wysokości** nad tytułem (sekcja 6.6). **Bez sygnału dźwiękowego**: start to lektor od razu albo podkład wchodzący miękko (narastanie 0,5 s). **To jest też pierwsza klatka**, więc musi być czytelna bez ruchu.

### 6.2 Mapa
- Granice z TopoJSON z repo (`public/geo`), rysowane jako **SVG** (prościej i ostrzej niż WebGL w renderze wideo).
- Szczelina między jednostkami 3 px w kolorze `arkusz`, kontur Polski 4 px `tusz`. **Bez podkładu ulic.**
- Wybrana gmina: obrys **6 px `korekta`** + ręczny owal (rough.js) – tak jak na stronie.
- Reszta kraju przy najeździe na **jedną** jednostkę: krycie 35% (jak „wyblakła” reszta na stronie). **To wyjątek tylko dla najazdu.**
- **Grupa jednostek** („73 powiaty poniżej 50 osób na km²”) **nie dostaje filtra rozjaśniającego**. Mapa zostaje w pełnych kolorach, a grupę zaznaczamy obrysem `tusz` 3 px i licznikiem przy mapie. Rozjaśnianie reszty sugeruje „przybliżone miejsce”, a tu żadne miejsce nie jest wybrane.
- **Nazwy jednostek mówimy i piszemy po ludzku:** miasta to „Warszawa”, „Kraków” (nie „powiat Warszawa”). Zwykły powiat to po prostu **„powiat”**: powiat „ziemski” to najczęstszy typ (314 z 380), więc **nie używamy słowa „ziemski”** ani „na prawach powiatu” na ekranie i w głosie (widz tego nie zna). Gdy trzeba je odróżnić: „powiaty” i „miasta” (ewentualnie „powiaty bez miast”). Słowo „powiat” przy nazwie tylko gdy to konieczne („powiat bieszczadzki”), potem „tutaj”, „w Bieszczadach”, „tam”.
- **Mapa tygodnia pokazuje też województwa:** pełna mapa 16 województw w kartogramie, zanim padnie rekord powiatu (sekcja 10).
- Legenda: 5 prostokątów 48 × 24 px + wartości 32 px, w lewym dolnym rogu strefy treści. Zawsze z rokiem.

### 6.3 Karta liczby
Arkusz na mapie: tło `arkusz` (krycie 96%, bez rozmycia), ramka 2 px `linia`, promień 0, bez cienia, szerokość 900 px, padding 48 px.
Układ od góry: nagłówek 76 px (1 zdanie, maks. 2 linie) → **liczba 188 px** → jednostka 60 px `olowek` → **wiersz porównania** (60 px `olowek`: „Średnia w Polsce: 123”) → źródło 32 px („GUS, BDL, 2024, dane dla gminy”).
Jedna karta = jedna liczba główna. Druga liczba główna = druga karta (cięcie). Wiersz porównania (średnia kraju, województwa, sąsiad) jest obowiązkowy i nie liczy się jako druga liczba. Wartość porównania z `public/data`, ten sam rok i poziom.
Karta nie zasłania całej mapy: mapa zostaje widoczna obok lub nad kartą (sekcja 6.8).

### 6.4 Zakreślenie (korekta)
`rough-notation` z tokenów `annotation`: kolor `korekta`, grubość **6 px** (2,5 × 2,4), 2 przebiegi, rysowanie **600 ms**. Typy: kółko wokół liczby, podkreślenie kluczowego słowa w nagłówku. Pojawia się **0,5 s po** liczbie, nigdy razem z nią. Jedno na kadr.

### 6.5 Napisy lektora
- Po **frazach**, nie po słowach: maks. 2 linie, maks. ok. 32 znaki w linii, każda fraza min. 1,2 s na ekranie.
- 52 px, waga 700, `tusz` na pasku `arkusz` (padding 16 × 24 px, ramka 2 px `linia`). Bez obrysów liter i cieni.
- Pozycja: dolny skraj strefy treści (dół paska na y = 1480), wyrównane do lewej.
- Gdy na ekranie jest karta liczby, napisy chowamy (liczba sama mówi), wracają po cięciu. Wyjątek: gdy lektor mówi coś, czego nie ma na karcie (np. gdzie leżą takie powiaty).
- Źródło słychać w ostatnim zdaniu lektora (sekcja 6.9), ale ostatni napis na ekranie go nie powtarza: „GUS” jest na ekranie tylko na pasku.
- Czas fraz z sygnatur czasowych ElevenLabs (odpowiedź „with timestamps”), żeby nie ustawiać ręcznie.

### 6.6 Logo i podpis
- `public/brand/faktografia-logo-granat.svg`, **wysokość 128 px** (poprzednie 64 px było za małe na telefonie). Na planszy tytułowej i końcowej wyśrodkowane nad tytułem lub pod nim, na okładce w lewym górnym rogu strefy (x 60, y 240).
- W środku rolki **mała stała sygnatura**: logo 56 px w prawym górnym rogu strefy treści (y 240), bez animacji. Wideo wrzucone dalej przez widzów nadal wskazuje autora.
- Źródło i rok są na każdej karcie (6.3) i przy legendzie (6.2); dodatkowo stały pasek źródła (6.9).

### 6.7 Plansza końcowa (ostatnie 3–4 s)
Mapa powiatu z podświetloną gminą (lub cała Polska), na dole strefy: **„Sprawdź swoje miejsce lub swoją gminę na faktografia.eu”** (60 px, 500, adres 76 px 700). Logo 128 px. Bez sygnału, bez „obserwuj!”, bez strzałek. Zaproszenie do komentarza („Napisz swoją gminę – odpowiem filmem”) idzie do przypiętego komentarza i opisu na TikToku (GMINY.md), a nie na planszę końcową.

Obok adresu 1–2 podpowiedzi „co dalej”: inny wskaźnik z atlasu, który pasuje do tematu (np. po gęstości: „zobacz też: odsetek osób po 65. roku życia”), 44 px `olowek`.

### 6.8 Wykresy, rankingi, tabelki, zależności
Rolka z liczbą i samą mapą jest za uboga. Z klocków poniżej **każda Mapa tygodnia ma co najmniej pięć** (zestaw: ANALIZY.md §3), a każda Gmina na życzenie co najmniej jeden. Wszystko SVG, kolory z tokenów (`data.sequential`, `tusz`, `olowek`), bez cieni i zaokrągleń.

| Klocek | Wygląd | Kiedy |
|---|---|---|
| **Ranking** | 5 słupków poziomych (największe i najmniejsze), etykieta 44 px, wartość 60 px, słupek `data.sequential`, wyróżniony `korekta` | po rekordzie: „najgęściej / najrzadziej” w województwach lub powiatach |
| **Tabelka** | 3–5 wierszy × 2–3 kolumny, linie `linia` 2 px, liczby `tabular-nums`, 52 px | porównanie z średnią, sąsiadami, województwem |
| **Zależność** | wykres punktowy: każdy punkt to jednostka, oś X = wskaźnik tematu, oś Y = drugi wskaźnik z atlasu (np. gęstość × odsetek osób 65+), prosta trendu `olowek`, 2–3 punkty z etykietą | gdy chcemy pokazać „co z tego wynika”; opis jednym zdaniem, bez udawania przyczynowości („tam, gdzie… jest zwykle…”) |
| **Zmiana w czasie** | linia 2002–rok bieżący: Polska + 2 skrajne województwa, oś z rokiem i jednostką | gdy wskaźnik ma szereg; pokazuje „było / jest” |
| **Rozkład** | 5 słupków = liczba powiatów w klasach legendy | „większość w środku, skrajności to wyjątki” |
| **Mapa 16 województw** | pełny kartogram województw, legenda 5 klas, średnia kraju zaznaczona na legendzie | zawsze w Mapie tygodnia, przed powiatami |

- Drugi wskaźnik do zależności bierzemy **wyłącznie z atlasu i biblioteki GUS** (`public/data/values` to tylko start, pełny spis ok. 64 tys. zmiennych jest w `library/` na gałęzi `data/library` i rośnie; sprawdzamy aktualny spis), ten sam rok i poziom. Pary i zasady wyboru: **ANALIZY.md**. Zależność wchodzi tylko przy wyraźnym wyniku (|ρ| ≥ 0,4); inaczej mówimy „zależności nie widać”. Brak odpowiedniego wskaźnika: zapis w `tasks/POMYSLY.md`, bez dorabiania liczb.
- **Porównanie do świata/UE** tylko z oficjalnego źródła (Eurostat, ONZ, Bank Światowy) z nazwą i rokiem na ekranie. Źródło spoza GUS wymaga wpisu w `docs/ELEMENTY.md` (AGENTS.md). Bez tego robimy porównanie krajowe.
- **Dwie ligi (robocze nazwy w plikach, na ekranie „powiaty” i „miasta”):** ranking powiatów robimy osobno dla powiatów i dla miast; miasto-rekord jako jedna linia kontekstu. Zestawienie „najgęstszy vs najrzadszy powiat” + zdanie wyjaśnienia (ANALIZY.md §3).
- **Gdzie leżą jednostki z rekordem:** gdy lektor mówi „w 73 powiatach…”, mapa i ranking mówią, **gdzie** (np. „najwięcej w województwach X, Y, Z: po [N]”). Generator liczy rozkład z danych, nie z pamięci.
- **Ciekawostka z boku** (opcjonalnie, jedno zdanie, najwyżej raz): fakt o miejscu, o którym mowa, tylko gdy ma sens i źródło (ANALIZY.md §1).
- **Wszystkie poziomy:** te zasady stosujemy tak samo przy rolkach o kraju, województwie, powiecie, gminie i miejscowości (tabela w ANALIZY.md). Gmina z serii „Gmina na życzenie” dostaje też drugi wskaźnik i porównanie z podobnymi gminami.
- Na jednym kadrze mapa + jeden klocek z tabeli. Nie wszystko naraz.

### 6.10 Układ i zgranie z lektorem (po uwagach do pierwszych rolek)
**Układ ma być równy, nie „krzywy”:**
- Jedna siatka: wszystko wyrównane do lewej krawędzi strefy (x = 60) albo wyśrodkowane, nigdy mieszanie obu w jednym kadrze. Szerokość treści 900 px; mapa, legenda, ranking i napis mają wspólne krawędzie.
- Treść wypełnia strefę y 220–1500 równomiernie: bez dużej pustej dziury w środku i bez treści „zawieszonej” na górze z samym napisem na dole. Gdy elementów jest mało, powiększamy je (mapa, wykres), a nie zostawiamy pustego miejsca.
- Mała mapa z dopiskiem obok i ranking pod spodem to układ do sprawdzenia na zrzucie: elementy nie mogą się mijać o kilka pikseli ani wystawać poza kolumnę.
- Każdy kadr oglądamy na zrzucie w rozmiarze telefonu przed renderem całości.

**Mapa jest bohaterem (wersja z mapą jako osią):**
- Mapa (powiaty, województwa) jest głównym kadrem przez całą rolkę i płynnie najeżdża na to, o czym mowa (Polska → województwa → powiaty → Warszawa → Bieszczady). Kamera rusza się dopiero po końcu zdania, przed następnym.
- Mapa jest w centrum luźno, bez okienek i kart: wartości, obrysy i kółka to etykiety bezpośrednio na mapie. Tabela i wykresy to dodatek: mapa się zmniejsza (**bez przygaszania**, kolory zostają), a zestawienie rysujemy luźno, bez tła karty.
- Logo ma stały rozmiar (128 px) i stałą pozycję na wszystkich scenach, to ten sam element poza scenami.
- Bez napisów-transkrypcji: na ekranie tylko tytuł, legenda, etykiety, karty z liczbą i adres końcowy.

**Obraz zgrany z głosem:**
- Element pojawia się **razem ze słowem, którym lektor o nim mówi** (do 0,3 s po słowie, nigdy przed). Wiersze rankingu, kolejne liczby i zakreślenie wchodzą w kolejności mówienia; grupa elementów (np. kolumna tabeli, reszta rankingu) wchodzi przy słowie, które ją nazywa.
- **Scena zmienia się dopiero po zakończeniu zdania lektora**, nigdy w jego trakcie. Tempo i długość wynikają z treści i głosu (orientacyjnie jak w rolkach referencyjnych); zgranie słowo → element nie wydłuża rolki.
- Napis na ekranie mówi to samo, co lektor w tej chwili; nie wyprzedza go i nie powtarza treści z karty.

### 6.11 Rolka wzorcowa (referencja dla kolejnych)
**Wzorzec: `social/rolki/2026-11-30-mapa-gestosc.md` + `.json` + `social/rolki-wyrenderowane/2026-11-30-mapa-gestosc/`** (53,1 s, 9:16, 30 fps, 15 zdań, głos „Faktografia lektor v2”). Kolejne rolki tego formatu (Mapa tygodnia, a po dostosowaniu także Gmina na życzenie) powstają jako kopia tego wejścia z nowym skryptem, nie od zera. Co w nim stałe:
- **Start:** od pierwszej klatki tytuł („Gęstość zaludnienia. Osoby na km²”), mapa województw w kolorach i legenda; pierwsze zdanie to od razu liczba ze średnią kraju. Bez pytania na otwarcie.
- **Oś to mapa:** Polska → województwa (najgęstsze, najrzadsze) → powiaty (mediana, grupa poniżej progu z obrysem i liczbą) → rekordy (miasto, powiat) → odjazd z rankingiem 5 + 5. Kamera rusza się po końcu zdania. Mapa nie szarzeje.
- **Druga część (analiza):** mapa się zmniejsza (0,85), pod nią luźno: tabela (mieszkańcy, firmy, bezrobocie), wykres zmiany 2002–2025 (rok bazowy = 100), wykres zależności z drugim wskaźnikiem. Legenda, liczba i pasek źródła rozsunięte pod mapą (nie ściśnięte).
- **Finał:** prawdziwa strona faktografia.eu na cały ekran, wjeżdża z dołu i dwa razy się przewija; bez stopki i bez napisu, zaproszenie mówi głos.
- **Zgranie:** element wchodzi 0,12 s po początku słowa, nigdy przed; najwyżej 2 nowe elementy na zdanie; skrypt kontrolny liczy opóźnienia (26 elementów).
- **Skrypt:** liczby słownie i zaokrąglone, jednostka raz, różne konstrukcje zdań (bez „ileś osób na km²” trzy razy z rzędu), wniosek ostrożny („zwykle”), zależność tylko tam, gdzie dane ją potwierdzają (migracje: powiaty poza miastami).
- **Metodologia:** rankingi powiatów osobno od miast; mediana z 380 powiatów; Spearman, zależność nie przyczyna; sprawdzone w `public/data/values` (sekcja „Co sprawdzono” w md rolki).
- **Pliki:** `rolka.mp4` (z podkładem), `rolka-bez-podkladu.mp4` (sam lektor), `lektor.mp3`, `napisy.srt`, `okladka.png` (logo 128 px, tytuł, „3 609” z czerwonym kółkiem, mapa).

### 6.9 Źródło widoczne zawsze
- **Stały pasek źródła** na dole strefy treści (y 1440–1500, 32 px `olowek`): „Źródło: GUS, BDL, [rok]”. Widoczny na wszystkich kadrach, także tytułowym i końcowym, poza okładką. **To jedyne miejsce, w którym „GUS” jest na ekranie:** nie dublujemy go w napisie lektora, w podtytule ani w tekście planszy końcowej.
- Plansza końcowa: tylko zaproszenie na faktografia.eu i pasek źródła; **bez drugiego „Dane: GUS” na środku**.
- Od rolki wzorcowej (30.11) w głosie **nie ma „Dane: GUS.”**; ostatnie zdanie to samo zaproszenie („Sprawdź swoje miejsce na faktografia.eu.”), a źródło jest na pasku i w opisie posta.
- W opisie posta: „Źródło: GUS, BDL, [rok]” z linkiem do wskaźnika w atlasie.

## 7. Okładka
- PNG 1080 × 1920; ważna treść **w środkowym pasie 1080 × 1440** (siatka profilu IG i TikToka przycina do 3:4).
- Tło `kalka`, mapa gminy, nazwa 96 px + jedna liczba 188 px z czerwonym kółkiem. Np. „Gmina X” / „1 dziecko na 3 seniorów”.
- Wszystkie okładki z jednego szablonu – profil ma wyglądać jak równa siatka atlasu.

## 8. Ruch
Czasy i krzywa z tokenów `motion`, żeby rolka „ruszała się” jak strona:

| Ruch | Czas | Uwagi |
|---|---|---|
| Rysowanie konturu Polski | 1200 ms (`drawOutline`) | tylko w Mapie tygodnia, raz |
| Najazd kamery na gminę | 600 ms (`cameraIn`), odjazd 400 ms | jeden najazd na rolkę |
| Wypełnianie jednostek kolorem | ≤ 900 ms (`revealTotal`), od środka | kafelek po kafelku |
| Wejście karty | 300 ms (`base`), wysunięcie z dołu o 48 px + krycie | |
| Zmiana napisu, cięcie | 150 ms (`fast`) przenikanie albo twarde cięcie | |
| Zakreślenie | 600 ms | po 0,5 s od pojawienia się liczby |

- Krzywa zawsze `cubic-bezier(0.2, 0, 0, 1)`. Bez sprężyn, odbić, rozmycia ruchu.
- Liczba **nie odlicza się** od zera (to męczy i opóźnia informację). Pojawia się od razu w pełnej wartości.
- Między ruchami kadr stoi spokojnie – w każdej sekundzie rusza się najwyżej jedna rzecz.
- Bez błysków częściej niż 3 na sekundę (bezpieczeństwo osób z padaczką).

## 9. Dźwięk
- Lektor ElevenLabs (ZASADY.md §2), na nim cała głośność (ok. −14 LUFS).
- **Dwa pliki na wyjściu:** `rolka-bez-podkladu.mp4` (sam lektor; na TikTok i IG, dźwięk z biblioteki aplikacji dodaje się tam cicho, ZASADY.md §3) i `rolka.mp4` (z podkładem ok. **20 dB ciszej** niż lektor, wejście miękkie 0,5 s, wyciszenie 1 s przed końcem; na X i jako zapas). W rolce wzorcowej podkład był prawie niesłyszalny (średnia głośność −16,5 dB z podkładem, −16,6 dB bez).
- **Żadnych sygnałów, gongów ani „kliknięć”** na początku i na końcu. Żadnych innych efektów. Dźwięk jest tylko lektor + podkład.
- Tematy trudne: tylko lektor.

## 10. Szablony czasowe (30 fps)

**Gmina na życzenie (25 s):**
| Klatki | s | Kadr | Elementy |
|---|---|---|---|
| 0–60 | 0–2 | plansza tytułowa | 6.1 (lektor wchodzi od razu) |
| 60–240 | 2–8 | mapa Polski → najazd na gminę | 6.2, obrys + owal, napisy (hak) |
| 240–420 | 8–14 | karta liczby 1 | 6.3 + kółko (6.4) |
| 420–600 | 14–20 | karta liczby 2 (porównanie: województwo / Polska) lub ranking powiatu w województwie | 6.3 / 6.8, bez zakreślenia albo podkreślenie |
| 600–750 | 20–25 | plansza końcowa | 6.7 (faktografia.eu) |

**Mapa tygodnia (długość wg treści; czasy orientacyjne):**
| s | Kadr | Elementy |
|---|---|---|
| 0–3 | plansza tytułowa z logo | 6.1, hak z liczbą w lektorze |
| 3–10 | **mapa 16 województw** + legenda ze średnią kraju | 6.2, 6.8; rysowanie konturu 1,2 s, wypełnianie ≤ 900 ms |
| 10–17 | **ranking województw**: 3 najwyższe i 3 najniższe + średnia kraju | 6.8; obok mapa w pełnych kolorach |
| 17–24 | **powiaty**: rekord i drugi skraj; „gdzie leżą takie powiaty” (grupa obrysem, bez rozjaśniania) | 6.2, 6.8 |
| 24–29 | **karta rekordu** ze średnią kraju w wierszu porównania | 6.3, kółko (6.4) |
| 29–33 | **zmiana w czasie** (linia) i **rozkład** powiatów w klasach | 6.8 |
| 33–38 | **zależność**: wykres punktowy z drugim wskaźnikiem z biblioteki + wniosek (ANALIZY.md §2) | 6.8 |
| 38–45 | plansza końcowa: faktografia.eu + „zobacz też” | 6.7 |

**A kontra B (25 s):** plansza tytułowa „A kontra B” → mapa z dwiema jednostkami (obie obrys `tusz` 4 px; czerwień dopiero na zwycięzcy) → karta A → karta B → jedno zdanie wniosku → plansza końcowa.

**Zgadnij (20 s):** pytanie na planszy (96 px) → mapa bez wartości, 3 s ciszy podkładu „Quiz” → odpowiedź jako karta liczby z kółkiem → plansza końcowa. Odpowiedź zawsze w tym samym filmie.

## 11. Wejście dla generatora
Każda rolka to jeden plik JSON. Generator nie zgaduje treści – wszystko jest w pliku, liczby z `public/data`:

```json
{
  "szablon": "gmina",
  "teryt": "[TERYT]",
  "wskazniki": ["ludnosc", "gestosc"],
  "rok": 2024,
  "tytul": "Gmina [nazwa]",
  "podtytul": "woj. [X]",
  "karty": [
    { "naglowek": "Najmniej mieszkańców w Polsce", "wskaznik": "ludnosc", "zakreslenie": "kolko" },
    { "naglowek": "Średnio w gminie w Polsce", "wartoscPorownania": "polska" }
  ],
  "lektor": "lektor/[TERYT].mp3",
  "napisy": "lektor/[TERYT].json",
  "podklad": "mapa",
  "koniec": "napisz-gmine"
}
```

- TERYT jako tekst. Wartość, rok i poziom generator czyta z `public/data` – w JSON nie wpisujemy liczb ręcznie.
- Brak danych dla gminy → generator przerywa z komunikatem, nie wstawia zera.
- Nowe pola karty: `porownanie` (`polska` | `wojewodztwo` | `sasiad`) – obowiązkowe; `zaokraglenie` (`calkowita` | `przyblizone`); `klocki` (lista z 6.8: `ranking`, `tabelka`, `zaleznosc`, `mapaWojewodztw`) i `drugiWskaznik` dla `zaleznosc`. Grupa jednostek: `grupa` z progiem i rozkładem po województwach liczonym z danych.
- Wynik: `rolka.mp4`, `okladka.png`, `napisy.srt` (do wgrania osobno na X i IG jako dodatkowe napisy).

**Narzędzie:** najprostsze jest **Remotion** (rolki pisane w React, render do MP4) – można wprost użyć tokenów, fontów `@fontsource`, logo i granic z tego repo. Przed użyciem sprawdź jego licencję: dla firm powyżej kilku osób jest płatna. Mapę w rolce rysujemy w SVG (d3-geo + TopoJSON), nie w deck.gl.

## 12. Kontrola przed publikacją (każda rolka)
- [ ] Pierwsza klatka czytelna bez ruchu: nazwa + kontekst.
- [ ] Logo na planszy tytułowej i końcowej ma 128 px; na telefonie je widać.
- [ ] Brak sygnałów dźwiękowych na starcie i na końcu.
- [ ] Na każdej karcie jest średnia kraju (lub województwa) w wierszu porównania.
- [ ] Liczby zaokrąglone: ekran = liczba całkowita lub „ok./prawie”; lektor = zaokrąglone, bez „i pół”.
- [ ] Brak „powiat” przed miastem; „powiat” najwyżej raz; nazwy brzmią jak w mowie.
- [ ] „GUS” widać na stałym pasku źródła i jest w opisie (w głosie nie powtarzamy).
- [ ] Jednostka („osób na km²”) pada w głosie raz; w kolejnych zdaniach tylko liczba (jednostka jest na ekranie).
- [ ] Wyeksportowane oba pliki (z podkładem i bez), napisy `.srt` i okładka.
- [ ] Mapa nie jest rozjaśniona przy grupie jednostek (filtr 35% tylko przy najeździe na jedną).
- [ ] Ranking powiatów w dwóch ligach (ziemskie / miasta); zestawienie typowych gęstych i rzadkich z wyjaśnieniem różnicy.
- [ ] Mapa tygodnia ma min. 5 klocków z ANALIZY.md §3, w tym mapę województw i zależność z drugim wskaźnikiem (albo informację, że zależności nie widać).
- [ ] Każdy kadr ma co najmniej dwa elementy (mapa/wykres + liczba/ranking/tabelka); nie ma pustej kartki.
- [ ] Gdy lektor mówi „w N jednostkach…”, widać **gdzie** (regiony) i jest mapa województw.
- [ ] Koniec: „Sprawdź swoje miejsce lub swoją gminę na faktografia.eu”.
- [ ] Żaden tekst nie wychodzi poza strefę 60–960 × 220–1500.
- [ ] Każda liczba ma jednostkę, rok i poziom („dane dla gminy, 2024”) i stoi na ekranie tyle, ile trwa zdanie o niej.
- [ ] Najwyżej jedna czerwona rzecz w kadrze, najwyżej 3 rozmiary tekstu.
- [ ] Napisy po frazach, zgodne z lektorem, nazwa gminy odmieniona poprawnie.
- [ ] Podkład wyraźnie ciszej niż lektor; brak innych efektów dźwiękowych.
- [ ] Obejrzane raz na telefonie, na wyciszonym dźwięku: wszystko zrozumiałe.
- [ ] Układ równy (jedna siatka, bez pustej dziury, bez „krzywych” elementów) · [ ] elementy wchodzą razem ze słowem, scena zmienia się dopiero po końcu zdania · [ ] brak etykiety serii na tytule · [ ] „GUS” na ekranie tylko na pasku · [ ] bez słów „ziemski”, „najluźniej”.
