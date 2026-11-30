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
- **Źródło** małym krojem w rogu przez cały film: „GUS, BDL · dane za 2025”.
- **Logo** małe, stałe w jednym rogu (`public/brand/faktografia-znak-jasny.svg`), nie zajmuje miejsca belki.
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
| Dół – zasłonięty | 1536–1920 (dolne 20%) | nic ważnego (opis, przyciski) |
| Prawa krawędź | x > 940 | nic ważnego (ikony) |

- **Okładka = pierwsza klatka.** Siatka profilu przycina do 3:4 (pas y 240–1680), więc belka musi się w nim mieścić i być czytelna na miniaturze wielkości kciuka.
- **Odpowiedź filmem na komentarz** (TikTok): naklejka z komentarzem ląduje u góry ekranu – w tych rolkach belka zaczyna się niżej (ok. y 520) przez pierwsze 3 s albo naklejkę przesuwamy na mapę.
- Każdy kadr oglądamy na zrzucie w rozmiarze telefonu przed renderem całości.

## 4. Głos i dźwięk
- **Lektor (ElevenLabs):** jeden głos na stałe – „Faktografia lektor v2” (voice_id `sMFqNNk2AXwIgMKIdXwN`), model `eleven_v3`, polski. Spokojny, ale żywy; naturalny, nie reklamowy. Plan ElevenLabs obejmuje użytek komercyjny (decyzja właściciela 30.11).
- Głos syntetyczny jest **oznaczony**: w bio („Lektor: głos syntetyczny”) i przełącznikiem treści AI na TikToku, jeśli aplikacja o to pyta.
- Czas napisów z sygnatur czasowych ElevenLabs (odpowiedź „with timestamps”), nie ręcznie.
- **Głośność:** lektor ok. −14 LUFS. Podkład cicho, ok. 20 dB pod lektorem, wejście 0,5 s, wyciszenie 1 s przed końcem. Podkład własny (ElevenLabs Music) – bez ryzyka praw.
- **Bez trendowej muzyki zamiast głosu.** Instrumentalny dźwięk z biblioteki aplikacji (5–10%) zamiast własnego podkładu tylko jako **osobny test** (`WYNIKI.md` §2), jedna zmienna naraz.
- Bez sygnałów dźwiękowych na starcie i końcu.

## 5. Plik
- 1080 × 1920 (9:16), 30 kl./s, H.264, AAC, 18–30 s.
- **Na wyjściu:** `rolka.mp4` (lektor + cichy podkład), `rolka-bez-podkladu.mp4` (sam lektor – do testu dźwięku z aplikacji), `okladka.png` (pierwsza klatka), `napisy.srt`.
- Ten sam plik na TikTok, Instagram i YouTube Shorts; wrzucamy plik bez znaku wodnego innej platformy.
- **Generator** mieszka w osobnym, prywatnym repo (AGENTS.md). Z tego repo bierze tylko tokeny, krój, logo, granice (`public/geo`) i liczby (`public/data`). Mapę rysuje w SVG. Liczb nie wpisujemy ręcznie – generator czyta je z danych; brak danych → przerywa, nie wstawia zera.
