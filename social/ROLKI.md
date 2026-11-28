# Rolki z kodu strony: format, styl, elementy

Specyfikacja dla generatora rolek (TikTok, IG Reels, X wideo). Rolka ma wyglądać jak **nagranie ekranu Faktografii, tylko spokojniej**: ta sama kalka, ten sam granat, ten sam czerwony długopis.
Źródło stylu: `docs/STYL.md` i `config/tokens.json`. Ten plik mówi tylko, jak przełożyć je na pion 9:16. Jeśli coś się tu kłóci ze STYL.md, wygrywa STYL.md.

Kod generatora mieszka w osobnym, prywatnym repo (AGENTS.md: „Nigdy – kodu generatora serii slajdów”). Z tego repo bierze tylko **tokeny, fonty, logo, granice i dane**.

## 1. Zasada nadrzędna: prosto, nie irytująco
- **Jedna myśl na rolkę, jedna liczba na ekran, jedno zakreślenie na ekran.**
- Ruch tylko wtedy, gdy coś wyjaśnia (najazd na gminę, przelanie koloru). Żadnego ruchu „dla energii”.
- Widz bez dźwięku ma zrozumieć wszystko z ekranu. Widz bez obrazu – wszystko z lektora.
- Rytm: nowy obraz co **3–6 s**, liczba stoi na ekranie **min. 2 s**, cała rolka **20–30 s**.

**Nie robimy (najczęstsze rzeczy, które irytują):** napisy wyskakujące słowo po słowie, „karaoke” kolorowanie słów, emoji w napisach, zoom-uderzenia i trzęsienie kadru, dźwięki „whoosh/ding” przy każdym cięciu, pasek postępu, migające tło, gradienty, poświaty, cienie, zaokrąglone ramki, przejścia 3D, licznik „tykający” przez kilka sekund, wersaliki.

## 2. Plik
| Parametr | Wartość |
|---|---|
| Wymiar | 1080 × 1920 (9:16), ten sam plik na TikTok, IG i X |
| Klatki | 30 fps |
| Długość | 20–30 s (Mapa tygodnia do 35 s) |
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
- Zakazy jak na stronie: bez wersalików, bez „eyebrow”, bez kropek między metadanymi, bez kursywy i kolorowania pojedynczych słów, bez szeryfu (poza logo).

## 6. Elementy (klocki, z których składa się każda rolka)

### 6.1 Plansza tytułowa (0–2 s)
Tło `kalka`, na środku strefy: tytuł 96 px („Gmina [nazwa]”), pod nim 44 px `olowek` („woj. [X]”). Pod spodem cienka czerwona kreska jak podkreślenie w logo (szer. 240 px, grubość 6 px). Sygnał dźwiękowy. **To jest też pierwsza klatka**, więc musi być czytelna bez ruchu.

### 6.2 Mapa
- Granice z TopoJSON z repo (`public/geo`), rysowane jako **SVG** (prościej i ostrzej niż WebGL w renderze wideo).
- Szczelina między jednostkami 3 px w kolorze `arkusz`, kontur Polski 4 px `tusz`. **Bez podkładu ulic.**
- Wybrana gmina: obrys **6 px `korekta`** + ręczny owal (rough.js) – tak jak na stronie.
- Reszta kraju przy najeździe: krycie 35% (jak „wyblakła” reszta na stronie).
- Legenda: 5 prostokątów 48 × 24 px + wartości 32 px, w lewym dolnym rogu strefy treści. Zawsze z rokiem.

### 6.3 Karta liczby
Arkusz na mapie: tło `arkusz` (krycie 96%, bez rozmycia), ramka 2 px `linia`, promień 0, bez cienia, szerokość 900 px, padding 48 px.
Układ od góry: nagłówek 76 px (1 zdanie, maks. 2 linie) → **liczba 188 px** → jednostka 60 px `olowek` → źródło 32 px („GUS, BDL, 2024, dane dla gminy”).
Jedna karta = jedna liczba. Druga liczba = druga karta (cięcie), nie dwie liczby obok siebie.

### 6.4 Zakreślenie (korekta)
`rough-notation` z tokenów `annotation`: kolor `korekta`, grubość **6 px** (2,5 × 2,4), 2 przebiegi, rysowanie **600 ms**. Typy: kółko wokół liczby, podkreślenie kluczowego słowa w nagłówku. Pojawia się **0,5 s po** liczbie, nigdy razem z nią. Jedno na kadr.

### 6.5 Napisy lektora
- Po **frazach**, nie po słowach: maks. 2 linie, maks. ok. 32 znaki w linii, każda fraza min. 1,2 s na ekranie.
- 52 px, waga 700, `tusz` na pasku `arkusz` (padding 16 × 24 px, ramka 2 px `linia`). Bez obrysów liter i cieni.
- Pozycja: dolny skraj strefy treści (dół paska na y = 1480), wyrównane do lewej.
- Gdy na ekranie jest karta liczby, napisy chowamy (liczba sama mówi), wracają po cięciu.
- Czas fraz z sygnatur czasowych ElevenLabs (odpowiedź „with timestamps”), żeby nie ustawiać ręcznie.

### 6.6 Logo i podpis
- `public/brand/faktografia-logo-granat.svg`, wysokość 64 px, w prawym górnym rogu strefy treści (y 240) – tylko na planszy końcowej i na okładce. W środku rolki bez logo (mniej szumu).
- Źródło i rok są na każdej karcie (6.3) i przy legendzie (6.2).

### 6.7 Plansza końcowa (ostatnie 3–4 s)
Mapa powiatu z podświetloną gminą (lub cała Polska), na dole strefy: „Napisz swoją gminę – odpowiem filmem” (60 px, 500) albo „Swoją gminę sprawdzisz w Faktografii” + adres strony 44 px. Logo. Sygnał na wyjście. Bez „obserwuj!”, bez strzałek.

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
- Podkład z ZASADY.md §3 ok. **20 dB ciszej** niż lektor, wyciszenie podkładu 1 s przed końcem.
- Sygnał 2 s na planszy tytułowej i końcowej. Żadnych innych efektów.
- Tematy trudne: tylko lektor.

## 10. Szablony czasowe (30 fps)

**Gmina na życzenie (25 s):**
| Klatki | s | Kadr | Elementy |
|---|---|---|---|
| 0–60 | 0–2 | plansza tytułowa | 6.1 + sygnał |
| 60–240 | 2–8 | mapa Polski → najazd na gminę | 6.2, obrys + owal, napisy (hak) |
| 240–420 | 8–14 | karta liczby 1 | 6.3 + kółko (6.4) |
| 420–600 | 14–20 | karta liczby 2 (porównanie: województwo / Polska) | 6.3, bez zakreślenia albo podkreślenie |
| 600–750 | 20–25 | plansza końcowa | 6.7 + sygnał |

**Mapa tygodnia (30–35 s):** rysowanie konturu (1,2 s) → wypełnienie kartogramu → legenda + teza w napisach → najazd na rekordowy powiat → karta liczby → najazd na drugi skraj → karta → plansza końcowa.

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
- Wynik: `rolka.mp4`, `okladka.png`, `napisy.srt` (do wgrania osobno na X i IG jako dodatkowe napisy).

**Narzędzie:** najprostsze jest **Remotion** (rolki pisane w React, render do MP4) – można wprost użyć tokenów, fontów `@fontsource`, logo i granic z tego repo. Przed użyciem sprawdź jego licencję: dla firm powyżej kilku osób jest płatna. Mapę w rolce rysujemy w SVG (d3-geo + TopoJSON), nie w deck.gl.

## 12. Kontrola przed publikacją (każda rolka)
- [ ] Pierwsza klatka czytelna bez ruchu: nazwa + kontekst.
- [ ] Żaden tekst nie wychodzi poza strefę 60–960 × 220–1500.
- [ ] Każda liczba ma jednostkę, rok i poziom („dane dla gminy, 2024”) i stoi min. 2 s.
- [ ] Najwyżej jedna czerwona rzecz w kadrze, najwyżej 3 rozmiary tekstu.
- [ ] Napisy po frazach, zgodne z lektorem, nazwa gminy odmieniona poprawnie.
- [ ] Podkład wyraźnie ciszej niż lektor; brak innych efektów dźwiękowych.
- [ ] Obejrzane raz na telefonie, na wyciszonym dźwięku: wszystko zrozumiałe.
