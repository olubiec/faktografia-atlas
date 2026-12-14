# Rolka – szablon, wygląd, język, dźwięk, plik

**Decyzja 30.11 (wieczór):** rolka wygląda jak **strona Faktografii** (`docs/STYL.md`, „Kalka i korekta”, tryb jasny), tak jak pierwsza rolka z 30.11, i mówi **naturalną polszczyzną** jak jej lektor. Z nowego formatu zostaje to, co poprawia zasięg: **teza od pierwszej klatki, 18–30 s, jedna główna liczba na scenę, pytanie na końcu.** Odrzucone jako „AI slop”: ciemne tło z szarą mapą, biała belka-pudełko, wielkie napisy karaoke z obrysem, pulsowanie, kalki z angielskiego („tyle miejsca, co 35 boisk”, „A najgęściej? Nie w Warszawie.”).

## Długość i tempo (od 2.12, po statystykach 01)
**Uwaga 13.12:** filmy z 8–11.12 miały 30–74 s i łamały te zasady. Wynik: 14–32% obejrzanego czasu (`WYNIKI.md` §0). Od 14.12 obowiązują stałe S1–S10 z `TESTY.md`: 15–20 s (quiz do 22 s; w tygodniu 14–21.12 długość jest zmienną: 15 albo 25 s), ruch i lektor od 0,0 s, liczba albo pytanie przed 3. s, w quizie bez lokalizacji posta. Jeśli liczby niżej mówią coś innego, wygrywa `TESTY.md`.

Dane: TikTok 1.12, rolka 01 (22 s) – po 1 s zostaje 76% widzów, po 3 s ok. 50%, do końca ogląda 9,45%, średnio 9,2 s z 22 s. Te zasady mają pierwszeństwo przed „18–30 s” i „5–7 zdań” w §1, §7 i §8.
1. **Długość 12–15 s** (rolka z pytaniem i odliczaniem najwyżej ok. 17 s; odliczanie jedno, 3 s).
2. **Ruch i lektor od pierwszej klatki** – zero ciszy i statycznej klatki na starcie (generator: lektor od 0 s, wyraźniejszy najazd kamery od pierwszej klatki).
3. **Kluczowa liczba i jej sens w pierwszych 5 s**; kontekst najwyżej jedno zdanie.
4. **Zakończenie (decyzja 2.12):** bez pytania do widza i bez adresu strony. Rolka kończy się ostatnią liczbą na mapie, a teza zostaje. Pytanie jest tylko w quizie, bo tam samo pytanie jest tematem. Starsze rolki z napisem końcowym (`koniec`) zostają, jak są.

Skracanie gotowej rolki bez nowego lektora (bez kosztów ElevenLabs): w scenach pole `wycinek: [od, do]` (sekundy w `lektor.mp3`), opcjonalnie `pauza` (s ciszy po scenie, np. odliczanie). Tak skrócone 1.12 wieczorem rolki 02 (14,8 s) i 04 (16,3 s).

## 1. Szablon czasowy
Długość **18–30 s**, 5–7 zdań lektora, **jedno zdanie = jedna scena**. Scena zmienia się dopiero **po końcu zdania** (kamera rusza, gdy lektor skończy mówić), nigdy w jego trakcie.

| Scena | Na ekranie | Lektor | Cel |
|---|---|---|---|
| 1 (od 0 s) | teza u góry + mapa już na miejscu z tezy, kółko korekty, liczba pod mapą; kamera powoli podjeżdża | pełne zdanie z miejscem i liczbą (nie czyta tezy słowo w słowo) | zatrzymać kciuk |
| 2 | to samo ujęcie | dlaczego to dziwne: rekord, „najmniej w Polsce” | otworzyć lukę |
| 3 | odjazd na Polskę, liczba pod mapą = punkt odniesienia (średnia kraju) | średnia albo znane miejsce | dać skalę |
| 4–5 | najazd na drugie miejsce (twist), etykiety z nazwą i liczbą na mapie | twist: „wcale nie Warszawa, tylko…”, porównanie | powód, by wysłać dalej |
| ostatnia | kamera wraca do kadru z 0 s, teza zostaje | ostatnia liczba albo porównanie, bez pytania (decyzja 2.12) | zapętlenie |

**Skrypt:** 40–75 słów (generator pilnuje), ok. 2,5 słowa/s. Ostatnie zdanie: liczba albo porównanie, nie pytanie do widza (decyzja 2.12). Nie „obserwuj”, nie „link w bio”.

**Zapętlenie:** ostatnia scena bez własnej kamery wraca do wyglądu sceny 1 – przy autopowtórce cięcie jest prawie niewidoczne.

## 2. Język – jak mówi lektor
Wzorzec: lektor pierwszej rolki z 30.11 („W województwie śląskim najgęściej: trzysta czterdzieści sześć.”). Spokojny, rzeczowy, polski szyk zdania. Jak dziennikarz radiowy, który zna liczby – nie jak reklama i nie jak tłumaczenie z angielskiego.

| Zasada | Źle (kalka, „AI”) | Dobrze |
|---|---|---|
| Pełne zdania z orzeczeniem | „A najgęściej? Nie w Warszawie.” | „Najgęściej zaludniona gmina to wcale nie Warszawa, tylko sąsiednie Ząbki.” |
| Polskie porównania: miejsce, średnia, „razy więcej” | „tyle miejsca, co trzydzieści pięć boisk piłkarskich” | „ponad tysiąc razy więcej niż w Lutowiskach”, „średnia dla kraju to sto dziewiętnaście” |
| Pytanie jak w rozmowie | „Twoja gmina: gęściej niż średnia czy rzadziej?” | „Którą gminę sprawdzić następną? Napisz w komentarzu.” |
| Polskie konstrukcje | „na jednego mieszkańca przypada tyle miejsca…”, „tuż obok – ponad cztery tysiące” | „na kilometr kwadratowy przypadają cztery osoby”, „na kilometrze kwadratowym mieszka tam…” |
| Bez retorycznych pytań w środku i bez myślników dramatycznych | „A teraz uwaga…”, „– i to nie koniec” | zwykłe zdanie oznajmujące |
| Bez zwrotów influencerskich | „Zobacz to”, „serio”, „szok”, „hit” | – |
| Mówi osoba, nie instytucja (od 1.12) | „Gmina Lutowiska charakteryzuje się…” | „Sprawdziłem gminę Lutowiska.”, „Twoja gmina pewnie wypada inaczej.” |
| Liczba z kontekstem, jednostka raz | „cztery osoby na kilometr… ponad cztery tysiące osób na kilometr…” | jednostka w pierwszym zdaniu, potem „tam”, „tu” |
| Nazwy po ludzku | „jednostka”, „powiat ziemski” | „gmina Lutowiska w Bieszczadach”, „Ząbki pod Warszawą” |

Test przed nagraniem: **przeczytaj skrypt na głos.** Jeśli brzmi jak coś, czego nikt by tak nie powiedział w polskim radiu – przepisz. Porównania „do poczucia” (`ZASADY.md` zasada 7) – tylko takie, których używa się po polsku na co dzień (inne miejsce, średnia kraju, „razy więcej”, „co trzeci mieszkaniec”), a nie obrazki z anglojęzycznych rolek (boiska, słonie, autobusy).

## 3. Wygląd – jak strona
Kolory z `config/tokens.json` (**tryb jasny**), krój Atkinson Hyperlegible Next, logo `public/brand/faktografia-logo-granat.svg`. Zasady `docs/STYL.md` obowiązują w rolce tak samo jak na stronie.

| Rola | Token | Wartość |
|---|---|---|
| Tło | `light.kalka` | `#EEF1EF` |
| Szczeliny między jednostkami | `light.arkusz` | `#F8FAF9` |
| Tekst, kontur kraju | `light.tusz` | `#15233F` |
| Tekst drugiego planu (podtytuł, źródło, legenda) | `light.olowek` | `#4D5B72` |
| **Korekta** – obrys i ręczne kółko wokół miejsca, o którym mowa | `light.korekta` | `#E3242B` |
| Kartogram (5 klas, jasne = mniej) | `data.sequential.light` | `#D6DEEA` `#A9B8CF` `#7088AE` `#3D5A8A` `#15233F` |

- **Mapa to kartogram jak na stronie:** 5 klas z progów w JSON-ie (`przedzialy`), legenda pod mapą, szczeliny `arkusz`, kontur kraju `tusz`.
- **Korekta tylko na jednym miejscu naraz:** czerwone jest tylko ręczne kółko (2 przebiegi, jak rough-notation na stronie, prawie okrągłe – bez „jajek”). Granica zakreślonej gminy – cienka linia `tusz` 3,5 px, nie druga czerwona adnotacja. Nowe kółko usuwa poprzednie.
- **Układ wyśrodkowany** (decyzja 1.12): logo, teza, liczba pod mapą (liczba nad podpisem), legenda i źródło na osi ekranu. Wyrównanie do lewej dawało wrażenie ucięcia ekranu i pustej prawej połowy.
- **Liczby na mapie** jako etykiety: nazwa (30 px, 700) i wartość (48 px, 800) z jasną obwódką `kalka`. Przy małym miejscu etykieta stoi obok kółka.
- **Liczba pod mapą** (jak „119 średnia w Polsce” w pierwszej rolce): 112 px, 800, pod nią podpis 31 px `olowek` (do 2 linijek, 820 px). Zmienia się przenikaniem 0,3 s.
- **Bez:** ciemnego tła, pudełek, cieni, gradientów, zaokrągleń, emoji, wyróżniania słowa w nagłówku kolorem, kropek między metadanymi (`STYL.md` §3), napisów karaoke w obrazie.
- **Napisy:** nie wtapiamy ich w obraz. Generator daje `napisy.srt`. Na TikToku i Instagramie włączasz automatyczne napisy platformy, a na X wgrywasz `napisy.srt` (`PLATFORMY.md` §1). Test „napisy w obrazie vs bez” – `WYNIKI.md` §2.

## 4. Strefy na ekranie (1080 × 1920)
Interfejsy TikToka i Instagrama zasłaniają górę, dół i prawą krawędź. X na telefonie nakłada przyciski na dół, więc ten sam układ pasuje wszędzie.

| Strefa | y (px) | Co tam jest |
|---|---|---|
| Góra – zasłonięta | 0–210 | nic |
| Logo | 212–292 | samo logo (80 px – decyzja 1.12: 58 px było nieczytelne na telefonie), bez tytułu wskaźnika: tytuł powtarzał tezę |
| **Teza** | 322–490 | 80 px, 800, interlinia 1,02, tracking −0,02 em, maks. 2 linijki i 8 słów; na końcu zamienia się w pytanie (72 px) |
| **Mapa** | 560–1220 | pas na całą szerokość, kamera w środku pasa (y 890); odstępy symetryczne (decyzja 1.12: wcześniej było ciasno): logo–teza 30 px, teza–mapa ok. 70 px, mapa–liczba 70 px, liczba–legenda ok. 35 px; pasek odliczania / wynik quizu w y 500; **bez ramki** (decyzja 1.12): mapa wygasa do tła ok. 40 px nad i pod pasem, jak otwarta mapa na stronie, a nie obrazek w okienku. Kółko korekty nie wygasa |
| Liczba pod mapą | 1290–1445 | liczba, pod nią podpis (wyśrodkowane); **w ostatnim zdaniu liczba znika, a adres „faktografia.eu” jest tylko w haśle nad mapą** (adres nie występuje na ekranie dwa razy; wołanie brzmi „Sprawdź swój powiat/gminę/miasto/województwo na faktografia.eu”, jednostka jak poziom danych w rolce) |
| Legenda | 1480 | 5 klas, krój Mono 24 px |
| Jednostka i źródło | 1520 | jedna linijka 25 px `olowek`: „Osoby na km², gminy, 2025. Źródło: GUS BDL”; **źródło tylko w pierwszym i ostatnim zdaniu**, w środku sama jednostka (przenikanie 0,3 s) |
| Dół – zasłonięty | 1560–1920 | nic (opis i przyciski aplikacji) |

**Mniej naraz (decyzja 1.12):** stałe są tylko logo, teza, mapa, liczba i legenda z jednostką. Adres strony nie wisi przez cały film: pojawia się w ostatnim zdaniu, razem z pytaniem, czyli wtedy, gdy zapraszamy na stronę (link jest też w bio i w opisie). Źródło stoi na okładce (zrzuty i pierwsze wrażenie) i na końcu. Ta sama liczba nie stoi dwa razy: gdy duża liczba pod mapą dotyczy zakreślonego miejsca, etykieta na mapie pokazuje samą nazwę.

Wszystko poza mapą stoi na osi ekranu. Szerokość tekstu najwyżej 960 px (teza) i 820 px (podpis), więc prawa kolumna przycisków TikToka (x > 960) nie zasłania słów.

**Okładka = klatka 0 s.** Siatka profilu przycina do 3:4 (y 240–1680) – teza i mapa są w środku tego pasa.

## 5. Ruch – jak na stronie (`STYL.md` §8)
| Ruch | Czas | Jak |
|---|---|---|
| Start | cała scena 1 | kamera już na miejscu z tezy, powoli podjeżdża ze skali 1,08 do 1,0 (klatka 0 ≠ klatka 1 s) |
| Najazd / odjazd | 1,4 s po końcu zdania | krzywa strony `cubic-bezier(0.2, 0, 0, 1)`, jedna ciągła kamera, bez cięć; małe miejsca zawsze z sąsiedztwem (przybliżenie maks. ×4,5 – przy większym granice z uproszczonej mapy wyglądają jak „jajka”); przy gminie na granicy kraju kamera dosuwa się w głąb Polski, żeby kadr nie był w połowie pusty |
| Etykiety i liczba pod mapą | 0,3 s | przenikanie po dojechaniu kamery; w czasie jazdy etykiety znikają |
| Kółko korekty | 0,6 s | rysowane jak długopisem, po dojechaniu kamery |
| Pytanie | ostatnie zdanie | teza zmienia się w pytanie, kamera wraca do kadru z 0 s |

Bez: pulsowania, liczników „od zera”, sprężyn, odbić, przejść „z efektami”.

## 6. Głos i dźwięk
**Decyzja 1.12 – głos: zostaje, zmieniamy sposób mówienia, potem test.**
Problem „zbyt lektorowo” w 80% bierze się ze skryptu i tempa, a nie z barwy. Głos „radiowy” jest w porządku na kontach z faktami (widz przychodzi po liczby, nie po osobę), ale tekst nie może brzmieć jak dokument z telewizji. Udawać „zwykłego człowieka z TikToka” głosem syntetycznym nie chcemy: łatwo to wyczuć, a mamy oznaczone AI. Dlatego:
1. **Od teraz (bez kosztów):** tempo **1,08** (pole `tempo` w JSON-ie; generator przyspiesza nagranie bez zmiany wysokości głosu). Skrypt mówi do widza: pierwsza osoba przy sprawdzaniu („Sprawdziłem…”, „Policzyłem…”), druga osoba w pytaniu („Twoja gmina”), krótsze zdania (do 14 słów). Dalej bez influencerskich zwrotów (tabela niżej).
2. **Tydzień 2 (8–14.12) – test A/B głosu:** ta sama rolka w dwóch wersjach jako rolka próbna na IG (`PLATFORMY.md` §6): obecny głos i drugi głos, swobodniejszy (młodszy, mniej „radiowy”, wybrany w ElevenLabs Voice Design z opisu po polsku; koszt: ok. 400 znaków na wersję). Wygrywa wyższy odsetek obejrzeń 3 s i średni czas oglądania. Nie zmieniamy głosu po jednej rolce: decyzja po 2 parach.
3. **Najmocniejsza opcja, gdy będziesz gotów:** Twój własny głos (nagranie telefonem w cichym pokoju, 1 podejście na rolkę). Prawdziwy głos zwykle wygrywa zaufaniem i komentarzami. Generator przyjmie dowolny plik `lektor.mp3`.

- **Lektor (ElevenLabs):** jeden głos – „Faktografia lektor v2” (`sMFqNNk2AXwIgMKIdXwN`), model `eleven_v3`, polski. Ustawienia stałe: stabilność 0,5, wyjście mp3 44,1 kHz. Bez znaczników emocji (dopuszczalny jeden: `[curious]` albo `[calm]`, generator pilnuje).
- **Zapis skryptu:** liczby **słowami**, zaokrąglone („sto dziewiętnaście”, „ponad cztery tysiące”), skróty rozwinięte („kilometr kwadratowy”, „złotych”). Generator przerywa, gdy w tekście lektora jest cyfra. Napis do pliku `napisy.srt` (pole `napis`) – to samo zdanie z cyframi.
- **Jedno nagranie na całą rolkę** (wszystkie zdania naraz, każde w osobnej linijce). Generator sam znajduje granice zdań w pauzach.
- **Słownik wymowy** – dopisujemy po każdym odsłuchu:

| Nazwa | W skrypcie | Uwagi |
|---|---|---|
| Lutowiska | „w gminie Lutowiska”, „w Lutowiskach” | rolka 01 – do odsłuchu |
| Ząbki | „Ząbki”, „w Ząbkach” | rolka 01 – do odsłuchu |
| km² | „na kilometr kwadratowy” / „na kilometrze kwadratowym” | zawsze słownie |
| GUS, BDL | w głosie nie czytamy – źródło jest na ekranie | |

- Głos syntetyczny jest **oznaczony**: w bio („Lektor: głos syntetyczny”) i przełącznikiem treści AI (`PLATFORMY.md` §1).
- **Głośność:** lektor ok. −14 LUFS, wchodzi 0,2 s po klatce 0.
- **Muzyka tylko w aplikacji** (TikTok, IG: popularny instrumentalny dźwięk, 5–10%, `PLATFORMY.md` §2). Plik ma sam lektor. Bez sygnałów na starcie i końcu.

## 7. Plik
- 1080 × 1920 (9:16), 30 kl./s, H.264, AAC, 18–30 s.
- **Na wyjściu:** `rolka.mp4` (sam lektor), `okladka.png` (klatka 0 s), `kadr-srodek.png`, `kadr-koniec.png`, `napisy.srt`, `plan.json` (czasy zdań, ruchy kamery, co jest w każdej scenie).
- Ten sam plik na TikTok, Instagram i X, bez znaku wodnego innej platformy.
- **Generator** mieszka w osobnym, prywatnym repo `faktografia-rolki` (AGENTS.md). Z tego repo bierze tylko tokeny, krój, logo, granice (`public/geo`) i liczby (`public/data`). Liczb nie wpisujemy ręcznie: generator czyta je z danych (także średnią kraju i ilorazy „razy więcej”), a gdy brakuje danych – przerywa, nie wstawia zera.

## 8. Kontrola w generatorze (przerywa render)
- teza 1–2 linijki, maks. 8 słów, każda linijka mieści się w 960 px; pytanie w 2 linijkach; podpis liczby w 2 linijkach,
- liczby w tezie zgadzają się z liczbami pokazanymi w scenach,
- co najmniej 3 sceny, 40–75 słów lektora, bez cyfr w tekście lektora, najwyżej jeden znacznik emocji,
- 4 rosnące progi kartogramu,
- długość 18–30 s z prawdziwym lektorem.

## Pola sceny w pliku rolki (generator, stan 1.12)
Nazwy serii („To czy to?”, „Absurdy w danych”, „Sprawdzam”) i tytuły plików są **robocze**: nigdy na ekranie ani w lektorze. Na ekranie tylko teza albo pytanie.

| Pole | Gdzie | Działanie |
|---|---|---|
| `zagadka: true` | scena | pytanie: mapa neutralna (kalka, ołówek), wartości i legenda jako „?”, pasek odliczania 3-2-1 pod tezą. Następna scena bez `zagadka` odsłania kolory i liczby (przejście ok. 0,45 s). Nie może być ostatnią sceną |
| `kamera: [teryt, teryt]` | scena | kadr na dwa miejsca naraz (pytanie „A czy B?”); bliskie podpisy same się rozsuwają |
| `etykiety: [teryt, …]` | scena | podpisy miejsc na mapie |
| `zakresl: teryt` | scena | kółko korekty (jedyny czerwony element) |
| `liczba: {teryt, podpis}` | scena | duża liczba pod mapą |
| `wskaznik`, `poziom`, `rok`, `podtytul`, `przedzialy`, `zaokraglenie` | scena | zmiana wskaźnika od tej sceny; nowy `wskaznik` wymaga w tej samej scenie `przedzialy` i `podtytul` |
| `pojedynek`, `wynik` | rolka / scena | **wycofane** (format pojedynków porzucony 1.12) – nie używamy |

Kontrola: każda cyfra w tezie musi być liczbą z danych; rolka do 30 s. Podgląd: `node src/render.js <rolka.json> --podglad --wyjscie DIR --kadry 3,9,15` w prywatnym repo generatora.

**Quiz (wzór):** scena 1 pytanie (`zagadka`), scena 2 „Zatrzymaj film i wpisz swój typ w komentarzu.” (`zagadka`), scena 3 odpowiedź (ok. 10 s), scena 4 jedno zdanie kontekstu, bez pytania na końcu. Odpowiedź zawsze w tym samym filmie. Bez zwycięzców i rankingów miast.

## Grafiki marki (`social/grafiki/marka/`)
Bez mapy i kółka (decyzja 1.12): znak F, „Polska w liczbach. Gmina po gminie.”, faktografia.eu, krótka czerwona kreska.
- `profil-1080.png` – zdjęcie profilowe (czytelne przy 110 px),
- `baner-x-1500x500.png` – baner X (lewa część wolna na awatar),
- `story-nowa-rolka.png` – relacja „nowy film” (ramka na kadr),
- `story-zgadnij.png` – relacja z pytaniem: miejsce na ankietę/quiz, „zaznacz swój typ”; odpowiedź w kolejnej relacji tego samego dnia,
- `story-twoja-gmina.png` – „Którą gminę sprawdzić?” z miejscem na pole pytań.
Źródło: prywatne repo generatora, `npm run marka`.


## Granice na mapie zagadki
Przed odsłoną mapa jest bez kolorów (kalka), a granice województw wyglądają tak samo jak granice powiatów (cienka linia ołówkiem, bez grubszej szczeliny). Po odsłonie obowiązuje styl strony: szczelina 1–1,5 px w kolorze `arkusz`, kontur kraju `tusz`.
