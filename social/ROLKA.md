# Rolka – szablon, wygląd, dźwięk, plik

## 1. Szablon czasowy
Długość **18–30 s**. Krócej niż 15 s nie zdążymy z dowodem; dłużej niż 35 s tracimy widza przy tej skali konta. Czasy są orientacyjne – **scena zmienia się dopiero po końcu zdania lektora**, nigdy w jego trakcie.

| Czas | Na ekranie | Lektor | Cel |
|---|---|---|---|
| 0–1 s | Belka z tezą + mapa **już** przybliżona na anomalię, obszar pulsuje kolorem akcentu | Pierwsze zdanie od środka akcji (nie czyta belki) | Zatrzymać kciuk |
| 1–4 s | Mała etykieta pod belką z **jedną** liczbą | Dlaczego to dziwne – porównanie z czymś znanym | Otworzyć lukę |
| 4–15 s | Oddalenie na całą Polskę, podświetlenie 2–3 innych miejsc | Dowód: gdzie najwięcej, najmniej, ile średnio | Dać odpowiedź |
| 15–25 s | Zbliżenie na drugie miejsce lub warstwa z przyczyną | Twist albo „dlaczego” (ze źródłem lub jako hipoteza) | Powód do udostępnienia |
| ostatnie 3 s | Pytanie na ekranie (źródło nadal widoczne) | Pytanie do widza | Komentarze, zapętlenie |

**Skrypt lektora:** 45–75 słów (ok. 2,5 słowa/s). 5–7 zdań. Ostatnie zdanie = pytanie, nie „obserwuj”, nie „link w bio”.

**Zapętlenie:** ostatnia klatka podobna do pierwszej (ta sama mapa, ten sam kadr) – przy autopowtórce widz nie zauważa cięcia, a średni czas rośnie.

## 2. Wygląd
Paleta z `config/tokens.json` (wariant ciemny), żeby rolka wyglądała jak Faktografia:

| Rola | Token | Wartość |
|---|---|---|
| Tło | `dark.kalka` (granat) | `#0F1A30` |
| Mapa – reszta kraju | `dark.linia` | `#2A3A5C` |
| Granice | `dark.arkusz` | `#16233D` |
| Tekst | `dark.tusz` | `#E7ECF3` |
| Tekst drugiego planu (źródło) | `dark.olowek` | `#A9B6CA` |
| **Akcent – wyłącznie bohater rolki** | `dark.korekta` (czerwień z podkreślenia logo) | `#FF5A5F` |

- **Jeden kolor akcentu, jeden bohater.** Na czerwono tylko miejsce z tezy i słowo kluczowe w napisach. Drugie podświetlone miejsce (porównanie, twist) – biały kontur, nie drugi kolor.
- **Wysoki kontrast.** Bez skali pięciu odcieni. Legenda zredukowana do 2–3 pozycji albo wcale – jeśli liczba stoi na mapie, legenda jest zbędna.
- **Liczba na mapie,** przy obszarze, a nie w legendzie.
- **Belka z tezą:** zawsze w tym samym miejscu, gruby bezszeryfowy krój (Atkinson Hyperlegible Next, 700–800), maks. 2 linijki, tło belki `tusz`, tekst `kalka` – albo odwrotnie, ale tak samo w każdej rolce.
- **Etykieta pod belką:** mniejsza, jedna liczba + jednostka + miejsce („17,7 os./km² · powiat bieszczadzki”).
- **Napisy z głosu:** duże (72–88 px), 2–4 słowa naraz, słowo kluczowe w kolorze akcentu.
- **Linia marki** przez cały film, jedna linijka nad zasłoniętym dołem: znak Faktografii (`public/brand/faktografia-znak-jasny.svg`) + „faktografia.eu · GUS, BDL · dane za 2025”. Logo nie zajmuje miejsca belki.
- **Ruch:** najazd/oddalenie kamery płynny (ease-in-out), puls bohatera 1–2 razy, licznik może rosnąć do wartości. Bez przejść „z efektami”.

## 3. Strefy na ekranie (1080 × 1920)
Interfejsy TikToka, IG i Shorts zasłaniają górę, dół i prawą krawędź.

| Strefa | Piksele (y od góry) | Co tam jest |
|---|---|---|
| Góra – zasłonięta | 0–220 | nic ważnego |
| **Belka** | ok. 250–420 (13–22%) | teza, 2 linijki |
| Etykieta | pod belką, do ok. 500 | jedna liczba |
| Mapa | środek | bohater w środkowym pasie |
| **Napisy** | ok. 1250–1500 | słowa lektora |
| Linia marki | ok. 1500–1530 | znak + adres + źródło |
| Dół – zasłonięty | 1536–1920 (dolne 20%) | nic ważnego (opis, przyciski) |
| Prawa krawędź | x > 940 | nic ważnego (ikony) |

- **Okładka = pierwsza klatka.** Siatka profilu przycina do 3:4 (pas y 240–1680), więc belka musi się w nim mieścić i być czytelna na miniaturze wielkości kciuka.
- **Odpowiedź filmem na komentarz** (TikTok): naklejka z komentarzem ląduje u góry ekranu – w tych rolkach belka zaczyna się niżej (ok. y 520) przez pierwsze 3 s albo naklejkę przesuwamy na mapę.
- Każdy kadr oglądamy na zrzucie w rozmiarze telefonu przed renderem całości.

## 4. Głos i dźwięk
- **Lektor (ElevenLabs):** jeden głos na stałe – „Faktografia lektor v2” (voice_id `sMFqNNk2AXwIgMKIdXwN`), model `eleven_v3`, polski. Spokojny, ale żywy; naturalny, nie reklamowy. Plan ElevenLabs obejmuje użytek komercyjny (decyzja właściciela 30.11).
- **Ustawienia stałe:** stabilność 0,5 („Natural”), język `pl`, wyjście mp3 44,1 kHz, wywołanie z sygnaturami czasowymi („with timestamps”). Nie zmieniamy ich między rolkami – głos ma brzmieć zawsze tak samo.
- **Zapis skryptu dla lektora** (tekst do ElevenLabs różni się od napisów):
  - liczby **słowami** i już zaokrąglone („ponad cztery tysiące”, „trzydzieści pięć”), skróty rozwinięte („kilometr kwadratowy”, nie „km²”; „złotych”, nie „zł”);
  - jedno zdanie = jedna linijka; pauzę robi kropka albo wielokropek, nie znaczniki;
  - znaczniki emocji `eleven_v3` najwyżej jeden na rolkę i tylko z listy: `[curious]` przed pytaniem, `[calm]` na start; żadnych `[excited]`, `[laughs]`;
  - napisy na ekranie generator bierze z tego samego tekstu, ale liczby pokazuje cyframi („4 tys.”).
- **Słownik wymowy** – po każdym odsłuchu dopisujemy, jak zapisać trudną nazwę w skrypcie. Zapis działa za darmo przy każdym kolejnym nagraniu:

| Nazwa | W skrypcie | Uwagi |
|---|---|---|
| Lutowiska | „w Lutowiskach” | do odsłuchu przy rolce 01 |
| Ząbki | „w Ząbkach” | do odsłuchu przy rolce 01 |
| km² | „na kilometr kwadratowy” | zawsze słownie |
| TERYT, GUS, BDL | „GUS” (gie-u-es), BDL nie czytamy – w głosie „dane GUS” | |

- Głos syntetyczny jest **oznaczony**: w bio („Lektor: głos syntetyczny”) i przełącznikiem treści AI (`PLATFORMY.md` §1).
- Czas napisów z sygnatur czasowych ElevenLabs, nie ręcznie.
- **Głośność:** lektor ok. −14 LUFS. Podkład cicho, ok. 20 dB pod lektorem, wejście 0,5 s, wyciszenie 1 s przed końcem. Podkład z biblioteki 3 stałych podkładów (`PRODUKCJA.md` §6), nie nowy do każdej rolki.
- **Bez trendowej muzyki zamiast głosu.** Instrumentalny dźwięk z biblioteki aplikacji (5–10%) zamiast własnego podkładu tylko jako **osobny test** (`WYNIKI.md` §2), jedna zmienna naraz.
- Bez sygnałów dźwiękowych na starcie i końcu.
- Limity i oszczędzanie znaków: `PRODUKCJA.md` §7.

## 5. Plik
- 1080 × 1920 (9:16), 30 kl./s, H.264, AAC, 18–30 s.
- **Na wyjściu:** `rolka.mp4` (lektor + cichy podkład), `rolka-bez-podkladu.mp4` (sam lektor – do testu dźwięku z aplikacji), `okladka.png` (pierwsza klatka), `napisy.srt`.
- Ten sam plik na TikTok, Instagram i YouTube Shorts; wrzucamy plik bez znaku wodnego innej platformy.
- **Generator** mieszka w osobnym, prywatnym repo (AGENTS.md). Z tego repo bierze tylko tokeny, krój, logo, granice (`public/geo`) i liczby (`public/data`). Mapę rysuje w SVG. Liczb nie wpisujemy ręcznie – generator czyta je z danych; brak danych → przerywa, nie wstawia zera.

## 6. Szablon wizualny – wymiary i animacje (stałe, 1080 × 1920)
Te wartości są wpisane w generator raz. Rolka nie zmienia ich – zmienia tylko treść.

**Typografia** – Atkinson Hyperlegible Next (krój strony, `docs/STYL.md`):
| Element | Położenie | Krój | Kolor | Uwagi |
|---|---|---|---|---|
| Belka | pudełko x 60–1020, od y 250, wcięcie 28 px pion / 36 px poziom | 64 px, 800, interlinia 1,1 | tekst `kalka` na tle `tusz` | maks. 2 linijki (ok. 24 znaki); za długi tekst → generator przerywa, nie zmniejsza czcionki. Słowo z liczbą podkreślone kreską `korekta` 8 px (motyw z logo) |
| Etykieta | od y 450, x 60 | 40 px, 700 | `tusz` na tle `kalka` 85% | jedna liczba + jednostka + miejsce |
| Liczba przy obszarze na mapie | przy bohaterze, poza obrysem | 56 px, 800 | `tusz`, obrys `kalka` 6 px | rośnie licznikiem |
| Napisy z głosu | środek linii y ok. 1380, maks. szer. 900 | 76 px, 800 | `tusz`, obrys `kalka` 6 px; słowo akcentu `korekta` | 2–4 słowa naraz, bez tła |
| Pytanie końcowe | w pudełku belki (ostatnie 3 s) | jak belka | jak belka | belka zmienia treść, układ zostaje |
| Linia marki | y ok. 1510, x 60 | 28 px, 400 | `olowek`; znak 44 px | przez cały film |

**Mapa:** cała Polska mieści się w x 90–990, y 560–1240. Reszta kraju `linia`, granice `arkusz` 1 px (gminy) / 2 px (województwa), bohater `korekta`, drugie miejsce – kontur `tusz` 4 px. Pozostałe jednostki bez kolorowania wartościami (nie ma skali odcieni).

**Animacje** (30 kl./s, krzywa ease-in-out, chyba że napisano inaczej):
| Ruch | Czas | Jak |
|---|---|---|
| Ruch w klatce 0 | 0–1 s | kamera już na bohaterze, powoli przybliża ze skali 1,08 do 1,0 – klatka 0 i 1 s różnią się |
| Puls bohatera | 2 razy po 0,8 s | krycie wypełnienia 65% → 100% → 65% |
| Najazd / oddalenie | 1,2 s | po końcu zdania lektora; bez cięć między scenami – jedna ciągła kamera |
| Licznik liczby | 0,8 s, ease-out | od 0 do wartości, format polski (spacja w tysiącach, przecinek) |
| Pojawienie się konturu drugiego miejsca | 0,4 s | obrys rysowany od zera |
| Napisy | od sygnatur czasowych | pojawiają się bez animacji (twarde cięcie czyta się szybciej) |
| Koniec | ostatnie 1,5 s | kamera wraca do kadru z klatki 0 (zapętlenie), belka pokazuje pytanie |

**Zakazane w szablonie:** przejścia „z efektami”, cienie, gradienty, zaokrąglone rogi, drugi kolor akcentu, legenda z 5 przedziałami, logo w rogu ekranu poza linią marki.
