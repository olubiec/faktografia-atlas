# Rolki z kodu strony: format, styl, klocki, ruch

Specyfikacja dla generatora rolek (TikTok, IG Reels, X wideo). Rolka ma wyglądać jak **Faktografia w ruchu**: ta sama kalka, ten sam granat, ten sam czerwony długopis i te same animacje co na stronie.
Źródło stylu: `docs/STYL.md` i `config/tokens.json`. Ten plik mówi tylko, jak przełożyć je na pion 9:16. Jeśli coś się tu kłóci ze STYL.md, wygrywa STYL.md.

Kod generatora mieszka w osobnym, prywatnym repo (AGENTS.md: „Nigdy – kodu generatora serii slajdów”). Z tego repo bierze tylko **tokeny, fonty, logo, granice i dane**. Tu są wyłącznie specyfikacje.

## 1. Zasada nadrzędna: każda rolka inna, każda czytelna
- **Bez stałych szablonów.** Każdy film składamy z klocków (sekcja 6) pod jego temat: portret miejsca, zestawienie, pojedynek, anomalia (SERIE.md); długość i liczba wskaźników wynikają z tematu.
- Stałe są tylko zasady czytelności:
  - wszystko ważne w **strefie bezpiecznej** (sekcja 3);
  - liczba stoi na ekranie **min. 2 s**;
  - **w każdej chwili rusza się najwyżej jedna rzecz**;
  - jedna liczba na kartę, jedno zakreślenie na kadr.
- Ruch zawsze coś wyjaśnia (najazd na miejsce, przelanie koloru, zakreślenie). Energia bierze się z tempa i zwrotów w treści, nie z efektów.
- Widz bez dźwięku ma zrozumieć wszystko z ekranu. Widz bez obrazu – wszystko z lektora.

**Nie robimy (najczęstsze rzeczy, które irytują):** napisy wyskakujące słowo po słowie, „karaoke” kolorowanie słów, emoji w napisach, zoom-uderzenia i trzęsienie kadru, dźwięki „whoosh/ding” przy cięciach (jedyny efekt to stukot na planszy końcowej), pasek postępu, migające tło, gradienty, poświaty, cienie, zaokrąglone ramki, przejścia 3D, licznik „tykający” od zera, wersaliki.

## 2. Plik
| Parametr | Wartość |
|---|---|
| Wymiar | 1080 × 1920 (9:16), ten sam obraz na TikTok, IG i X |
| Klatki | 30 fps |
| Długość | 15–90 s, wg formatu (sekcja 10) |
| Wideo | H.264, MP4, ok. 10–15 Mb/s, bez znaku wodnego |
| Dźwięk | AAC 48 kHz stereo; całość ok. **−14 LUFS**, szczyty ≤ −1 dBTP |
| Wersje dźwięku | `rolka.mp4` (lektor + nasz podkład + efekty) na X; `rolka-bez-podkladu.mp4` (lektor + efekty) na TikTok i IG, gdzie dźwięk dodajemy w aplikacji (ZASADY.md §6) |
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
- Wyrównanie do lewej krawędzi strefy (x = 60). Wyśrodkowanie tylko na otwarciu i planszy końcowej.
- Przy filmie „Odpowiedz filmem” TikTok kładzie naklejkę z komentarzem u góry – pierwsze 300 px strefy (y 220–520) zostawiamy puste przez pierwsze 3 s.

## 4. Kolory
Tylko tokeny z `config/tokens.json`, **motyw jasny** dla wszystkich rolek (jasna kalka wyróżnia się w ciemnym feedzie i jest spójna ze stroną).

| Element | Token |
|---|---|
| Tło kadru | `kalka` |
| Karty, plansze, podkład napisów | `arkusz` + ramka `linia` |
| Tekst, kontur Polski, liczby | `tusz` |
| Źródło w narożniku, jednostki, drugi plan | `olowek` |
| Zakreślenie, wybrane miejsce | `korekta` (drobny tekst: `korektaTekst`) |
| Kartogram | `data.sequential` (5 klas) albo `data.diverging` (ochra ↔ granat) |
| Brak danych | `arkusz` z kropkami `linia` |

- Czerwony = „patrz tutaj”. Najwyżej **jedna** czerwona rzecz w kadrze (wybrane miejsce **albo** kółko wokół liczby).
- Ochra tylko na ujemnej stronie skali dywergentnej. Nigdy czerni, bieli #FFF, gradientów ani zdjęć w tle.

## 5. Typografia
Krój **Atkinson Hyperlegible Next** (z `@fontsource`), kolumny liczb w rankingu **Atkinson Hyperlegible Mono**. Skala strony × 2,5 (zaokrąglona do 4 px):

| Rola | px | Waga | Interlinia | Gdzie |
|---|---|---|---|---|
| Duża liczba | **188** | 800 | 1,0 | karta liczby; `tabular-nums` |
| Tytuł, teza, adres na końcu | 96 | 800 | 1,05 | otwarcie, plansza końcowa; tracking −0,02em |
| Nagłówek karty | 76 | 700 | 1,1 | 1 zdanie nad liczbą |
| Tekst karty, jednostka, wiersz rankingu | 60 | 500 | 1,3 | „mieszkańców na km²” |
| Napisy lektora | **52** | 700 | 1,25 | 6.8 |
| Etykieta na mapie | 44 | 500 | 1,2 | nazwa miejsca przy obrysie |
| Źródło w narożniku | 32 | 400 | 1,4 | `olowek` |

- Najwyżej **3 rozmiary tekstu w jednym kadrze**.
- Liczby po polsku z `src/core/format`: spacja tysięcy, przecinek dziesiętny.
- Zakazy jak na stronie: bez wersalików, „eyebrow”, kropek między metadanymi, kursywy, kolorowania pojedynczych słów i szeryfu (poza logo).

## 6. Klocki
Generator składa rolkę z tych klocków w dowolnej kolejności i liczbie. Ten sam klocek może wyglądać różnie (inne miejsce, skala, zakreślenie), byle w tokenach.

**6.1 Otwarcie (hak).** Pierwsza klatka czytelna bez ruchu. Warianty – zmieniaj je: duża liczba z jednym zdaniem; mapa z już zakreślonym miejscem; pytanie 96 px, na które odpowiedź pada w filmie; nazwa miejsca 96 px + region 44 px `olowek` z czerwoną kreską (240 × 6 px) jak w logo.

**6.2 Mapa.** Granice z TopoJSON z repo (`public/geo`), rysowane jako **SVG**. Szczelina między jednostkami 3 px `arkusz`, kontur Polski 4 px `tusz`, bez podkładu ulic. Wybrane miejsce: obrys **6 px `korekta`** + ręczny owal (rough.js). Reszta kraju przy najeździe: krycie 35%. Legenda: 5 prostokątów 48 × 24 px + wartości 32 px, lewy dolny róg strefy, zawsze z rokiem.

**6.3 Karta liczby.** Arkusz na mapie: tło `arkusz` (krycie 96%, bez rozmycia), ramka 2 px `linia`, promień 0, bez cienia, szer. 900 px, padding 48 px. Od góry: nagłówek 76 px (maks. 2 linie) → **liczba 188 px** → jednostka 60 px `olowek` → rok przy liczbie (np. „[rok]”). Źródło jest w narożniku kadru (6.11), nie na karcie. Jedna karta = jedna liczba.

**6.4 Para (porównanie).** Dwa miejsca na jednej mapie, oba obrys `tusz` 4 px; czerwień dopiero na tym, o którym jest puenta. Potem karta A → cięcie → karta B (nie dwie liczby obok siebie).

**6.5 Ranking.** Lista 3–5 wierszy na arkuszu: miejsce, nazwa, wartość (kolumna liczb w mono). Wiersze wchodzą razem, nie po kolei. Wybrany wiersz w ramce `box` z rough-notation.

**6.6 Wykres w czasie.** Linia lub słupki w stylu wykresów strony (STYL.md §10): osie i siatka `linia`, tekst `olowek`, dane `tusz`, wyróżniona seria `korekta`, podpis przy linii zamiast legendy. Do trendów i danych historycznych.

**6.7 Zakreślenie.** `rough-notation` z tokenów `annotation`: kolor `korekta`, grubość **6 px** (2,5 × 2,4), 2 przebiegi. Typy: kółko (liczba), podkreślenie (słowo w nagłówku), nawias (grupa wierszy), ramka (wiersz rankingu). Pojawia się **0,5 s po** liczbie, nigdy razem z nią. Jedno na kadr.

**6.8 Napisy lektora.** Po **frazach**: maks. 2 linie, ok. 32 znaki w linii, fraza min. 1,2 s. 52 px, waga 700, `tusz` na pasku `arkusz` (padding 16 × 24 px, ramka 2 px `linia`), dół paska na y = 1480, do lewej. Gdy na ekranie jest karta liczby, napisy chowamy. Czas fraz z sygnatur czasowych ElevenLabs („with timestamps”).

**6.9 Logo.** `public/brand/faktografia-logo-granat.svg`, wys. 64 px, prawy górny róg strefy (y 240) – tylko na planszy końcowej i okładce.

**6.10 Plansza końcowa: maszyna do pisania.** Ostatnie 3–4 s. Tło `kalka` (albo mapa w kryciu 35%), na środku strefy wpisuje się **`faktografia.eu`** litera po literze, 96 px, waga 800, `tusz`, Atkinson Hyperlegible Next (mono zostaje tylko w kolumnach liczb). Bez innych napisów, bez „obserwuj!”, bez strzałek. Logo w rogu.
- Tempo: **jeden znak co `motion.fast` (150 ms)** – 14 znaków ≈ 2,1 s. Wpisane litery stoją od razu w pełnym kryciu (bez wjazdu).
- Kursor: pionowa kreska `tusz`, stoi (nie miga); po ostatnim znaku znika w `motion.fast`.
- Dźwięk: **jeden stuk klawisza na znak**, dokładnie w klatce pojawienia się litery; próbki stuku 3–4 warianty na zmianę, żeby nie brzmiało jak automat. Lektor kończy przed pierwszą literą. Podkład wycisza się na czas pisania.

**6.11 Źródło w narożniku.** Napis „Dane GUS [rok]” (32 px, 400, `olowek`), lewy górny róg strefy (x 60, y 240). Pojawia się razem z pierwszą liczbą w `motion.base` (300 ms), stoi do końca danych, znika przed planszą końcową. Przy innych źródłach zmienia się tylko nazwa. Na planszy końcowej go nie ma. Bez kropek między elementami.

## 7. Okładka
- PNG 1080 × 1920; ważna treść **w środkowym pasie 1080 × 1440** (siatka profilu przycina do 3:4).
- Tło `kalka`, mapa miejsca, nazwa 96 px + jedna liczba 188 px z czerwonym kółkiem.
- Okładki z jednego układu (to jedyny stały układ) – profil ma wyglądać jak równa siatka atlasu.

## 8. Ruch – animacje ze strony
Rolka używa tych samych ruchów co strona (STYL.md §7–8), z tymi samymi tokenami `motion`:

| Ruch ze strony | Token | W rolce |
|---|---|---|
| **Kreślenie konturu Polski** (`stroke-dashoffset`) | `drawOutline` 1200 ms | otwarcie mapy; najwyżej raz na rolkę |
| **Najazd kamery** na jednostkę / odjazd | `cameraIn` 600 ms / `cameraOut` 400 ms | wejście w miejsce, powrót do kraju |
| **Fala kafelków** od środka na zewnątrz | każdy ≥ `fast` 150 ms, całość ≤ `revealTotal` 900 ms | wypełnienie niższego poziomu po najeździe |
| **Przelanie kolorów** (zmiana wskaźnika lub roku) | `base` 300 ms | „przed i po”, nowy wskaźnik na tej samej mapie |
| **Wysunięcie arkusza / karty** | `base` 300 ms, z dołu o 48 px + krycie | wejście karty liczby, rankingu, wykresu |
| **Zakreślenie długopisem** | `annotation.animationDuration` 600 ms (`slow`) | 0,5 s po pojawieniu się liczby |
| **Zmiana napisu, cięcie** | `fast` 150 ms przenikanie albo twarde cięcie | |
| **Pisanie adresu** | `fast` 150 ms na znak | plansza końcowa (6.10) |

- Krzywa zawsze `motion.easing` = `cubic-bezier(0.2, 0, 0, 1)`. Bez sprężyn, odbić, rozmycia ruchu.
- Liczba **nie odlicza się** od zera. Pojawia się od razu w pełnej wartości.
- Między ruchami kadr stoi; w każdej chwili rusza się najwyżej jedna rzecz.
- Bez błysków częściej niż 3 na sekundę (bezpieczeństwo osób z padaczką).

## 9. Dźwięk
- Lektor ElevenLabs (ZASADY.md §4), na nim cała głośność (ok. −14 LUFS).
- Nasz podkład (tylko w `rolka.mp4`) ok. **20 dB ciszej** niż lektor, wyciszenie na planszy końcowej.
- Efekty: opcjonalny sygnał 2 s na otwarcie i stukot klawiszy na planszy końcowej (6.10). Żadnych innych.
- Dźwięk z biblioteki TikToka i IG dodajemy w aplikacji (ZASADY.md §6). Tematy trudne: tylko lektor.

## 10. Długość i tempo (zamiast szablonów)
Długość wynika z tematu, nie z formatu. Orientacyjnie, bez obowiązku:
- **Portret miejsca** (wiele wskaźników): zwykle 60–120 s. Otwarcie → mapa miejsca → wskaźniki jeden po drugim, każdy innym klockiem (liczba, para, wykres) → wątek łączący → koniec.
- **Zestawienie i pojedynek:** 45–100 s. Otwarcie → ranking albo para → karty → wniosek → koniec.
- **Anomalia i zmiana w czasie:** tyle, ile potrzeba na wyjaśnienie; mapa w ruchu zamiast ściany liczb.
- **Krótka rzecz** (15–30 s): tylko gdy temat to jedno zdanie.

**Zasady tempa:**
- Hak w pierwszej sekundzie: liczba, zakreślone miejsce albo pytanie. Pierwsza klatka czytelna bez ruchu.
- Nowy obraz co 2–6 s; w analizie wykres może stać dłużej (do ok. 8 s), jeśli lektor go objaśnia.
- Zwrot akcji mniej więcej w połowie („ale…”, „tylko że…”) – trzyma widza lepiej niż efekty.
- W analizach rozdziały: pytanie → fakty → wyjaśnienie → wniosek; każdy rozdział zaczyna się nowym obrazem.
- Dwa kolejne filmy nie zaczynają się tym samym wariantem otwarcia.

## 11. Wejście dla generatora
Każda rolka to jeden plik JSON z listą scen. Generator nie zgaduje treści, a liczby czyta z `public/data`:

```json
{
  "format": "porownanie",
  "rok": "[rok]",
  "sceny": [
    { "klocek": "otwarcie", "wariant": "pytanie", "tekst": "[pytanie]" },
    { "klocek": "mapa", "wskaznik": "[wskaznik]", "kreslenieKonturu": true },
    { "klocek": "para", "teryt": ["[TERYT]", "[TERYT]"], "puenta": "[TERYT]" },
    { "klocek": "karta", "teryt": "[TERYT]", "wskaznik": "[wskaznik]", "naglowek": "[zdanie]", "zakreslenie": "kolko" },
    { "klocek": "ranking", "wskaznik": "[wskaznik]", "poziom": "powiat", "ile": 5, "wyroznij": "[TERYT]" },
    { "klocek": "koniec" }
  ],
  "lektor": "lektor/[id].mp3",
  "napisy": "lektor/[id].json",
  "nastroj": "skupiony",
  "wezwanie": "strona"
}
```

- `format`: `krotka` | `porownanie` | `analiza`. `wezwanie`: `komentarz` | `strona` (ZASADY.md §2). `nastroj`: ZASADY.md §6.
- TERYT jako tekst. Wartość, rok i poziom generator czyta z `public/data` – w JSON nie wpisujemy liczb.
- Brak danych dla miejsca → generator przerywa z komunikatem, nie wstawia zera.
- Wynik: `rolka.mp4`, `rolka-bez-podkladu.mp4`, `okladka.png`, `napisy.srt` (na X i IG jako dodatkowe napisy) oraz **`pakiet.md` wg PAKIET.md** – bez pakietu sesja nie jest skończona.

**Narzędzie:** najprostsze jest **Remotion** (rolki w React, render do MP4) – wprost tokeny, fonty `@fontsource`, logo i granice z tego repo. Przed użyciem sprawdź licencję: dla firm powyżej kilku osób jest płatna. Mapę w rolce rysujemy w SVG (d3-geo + TopoJSON), nie w deck.gl.

## 12. Kontrola przed publikacją (każda rolka)
- [ ] Pierwsza klatka czytelna bez ruchu; otwarcie inne niż w poprzednim filmie.
- [ ] Żaden tekst nie wychodzi poza strefę 60–960 × 220–1500.
- [ ] Każda liczba ma jednostkę, rok i poziom i stoi min. 2 s; źródło („Dane GUS [rok]”) stoi w narożniku, gdy pokazujemy dane GUS.
- [ ] W każdej chwili rusza się najwyżej jedna rzecz; najwyżej jedna czerwona rzecz i 3 rozmiary tekstu w kadrze.
- [ ] Napisy po frazach, zgodne z lektorem, nazwy odmienione poprawnie.
- [ ] Plansza końcowa: `faktografia.eu` wpisuje się w rytmie stuku, jeden stuk na znak.
- [ ] Obejrzane raz na telefonie, na wyciszonym dźwięku: wszystko zrozumiałe.
- [ ] Jest `pakiet.md` (PAKIET.md).
