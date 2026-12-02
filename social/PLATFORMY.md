# Platformy – TikTok, Instagram, X

**Podział (decyzja 30.11):**
| | Główny format | Dodatki | Do czego służy nam |
|---|---|---|---|
| **TikTok** | **rolka codziennie** | odpowiedzi filmem na komentarze („Sprawdzam Twoją gminę”) | zasięg u ludzi, którzy nas nie znają; wyszukiwarka |
| **Instagram** | **ta sama rolka codziennie** | relacje 3×/tydz., od czasu do czasu karuzela | stała widownia (obserwujący, relacje) |
| **X** | **wpisy: 2–4 dziennie** – luźna ciekawostka w jednym zdaniu, wpis z małą grafiką, ranking | rolka 2–3 razy w tygodniu (najlepsze), premiery GUS | rozmowa, dziennikarze, ludzie od danych; szybkie testy tez |

Na najbliższe 2 tygodnie: **TikTok + IG = rolki, X = wpisy.** X służy też jako tani test: teza, która na X zbierze odpowiedzi, idzie później do rolki.

## 1. Rolka – ściąga (TikTok i Instagram)
| | TikTok | Instagram (Reels) |
|---|---|---|
| Skąd publikujemy | **aplikacja na telefonie** (dźwięk z trendów jest tylko tam) | **aplikacja na telefonie** (dźwięk + „Zaplanuj” w ustawieniach zaawansowanych) |
| Dźwięk | „Dodaj dźwięk” → popularny instrumentalny; **głośność dodanego 5–10%, oryginalny 100%** | „Dźwięk” → utwór ze strzałką ↗ (popularny); głośność jak na TikToku |
| Napisy | „Napisy” → automatyczne (sprawdź nazwy miejsc, popraw ręcznie) | „Ustawienia zaawansowane” → pokaż napisy automatyczne |
| Tekst | opis: 3 linijki + 3–5 hashtagów | opis: 3 linijki + 3–5 hashtagów |
| Link `faktografia.eu` | w bio | w bio |
| Okładka | klatka 0 s | klatka 0 s; podgląd siatki 3:4 |
| Lokalizacja | – | **miejsce z rolki** |
| Oznaczenie AI | przełącznik „treść wygenerowana przez AI” **włączony** | „Etykieta AI” – włącz, jeśli aplikacja pyta |
| Przypięty komentarz | **tak** (`SPOLECZNOSC.md` §2) | **tak** |
| Godzina | §6 | §6 |

**Typ konta (ważne dla dźwięków):** konto **twórcy / osobiste**, nie firmowe. Konta firmowe na TikToku i Instagramie mają tylko bibliotekę „komercyjną” – bez popularnych utworów, czyli bez korzyści z trendów.

**Rolka na X** (2–3 razy w tygodniu): plik bez dodanego dźwięku, w oknie posta „Napisy” → wgraj `napisy.srt`. Tekst posta jak w §4 (teza z liczbą), link w pierwszej odpowiedzi.

## 2. Dźwięk w aplikacji – zasady
- Wybór: instrumentalny (bez słów – nie gryzie się z lektorem), spokojny lub „ciekawski”, popularny **w tym tygodniu** (TikTok: „Dźwięki” → zakładka trendów; IG: strzałka ↗ przy utworze).
- **Lektor musi być w pełni zrozumiały** – po dodaniu odsłuchaj pierwsze 3 s na telefonie bez słuchawek. Nie słychać słów → ścisz dodany dźwięk.
- Jeden dźwięk na rolkę, od początku (bez przycinania do refrenu ze słowami).
- Ten sam dźwięk na TikToku i IG nie jest wymagany – każdy wybierasz z trendów swojej platformy.
- Zapisz nazwę dźwięku w `wyniki.csv` (kolumna `uwagi`) – po kilku tygodniach widać, które działają.
- Dźwięk zablokowany / wyciszony przez platformę → opublikuj z samym lektorem (plik i tak jest kompletny).

## 3. Szablony opisów rolek
Wstaw pola z briefu. Myślnik zamiast emoji. Bez „link w bio”.

**TikTok** (1. linijka = słowa, których ktoś szuka: miejsce + zjawisko)
```
{opis_1 – z nazwą miejsca i zjawiska, np. „gęstość zaludnienia”}
{pytanie końcowe}
Dane: GUS, Bank Danych Lokalnych, {rok}.

#polska #ciekawostki #{temat} #{miejsce} #faktografia
```

**Instagram**
```
{opis_1}
{pytanie końcowe}
Dane: GUS, Bank Danych Lokalnych, {rok}.{ zastrzeżenie, jeśli jest}

#polska #ciekawostki #{temat} #{miejsce} #faktografia
```

## 4. X – wpisy (główny format na X)
X czyta się jak nagłówki. Wpis ma być zdaniem, które ktoś chce przekleić znajomemu. **Bank gotowych wpisów ze sprawdzonymi liczbami: `X.md`.**

| Format | Jak wygląda | Ile w tygodniu | Po co |
|---|---|---|---|
| **Jedno zdanie** | „W Ciechocinku co trzeci mieszkaniec ma 65 lat albo więcej.” – bez grafiki, bez linku | 6–10 | zasięg, cytaty, odpowiedzi |
| **Zdanie + mała grafika** | to samo + `okladka.png` z rolki albo grafika z generatora | 3–5 | zatrzymanie w feedzie |
| **Ranking** | „Najgęściej zaludnione gminy w Polsce:” + lista 1–5 w tekście **i** grafika rankingu (generator: `src/grafika.js`, 1080 × 1350) | 2–3 | zapisy i udostępnienia |
| **Pytanie / zgadywanka** | „Zgadnij, w której gminie jest najwięcej firm na mieszkańca.” – odpowiedź w odpowiedzi po kilku godzinach | 2 | rozmowa, odpowiedzi |
| **Ankieta X** | „Gdzie zarabia się najwięcej: A / B / C / D” – wynik w odpowiedzi z liczbą | 1 | interakcja bez pisania |
| **Rolka** | najlepsza rolka tygodnia z `napisy.srt` | 2–3 | przenosi zasięg z TikToka |
| **Premiera GUS** | w dniu publikacji danych (`public/data/calendar.json`): jedna liczba + grafika | wg kalendarza | na X wygrywa ten, kto jest pierwszy |
| **Wątek piątkowy** | „5 liczb z tego tygodnia” – każda liczba w osobnym wpisie wątku | 1 | zbiorczo, dla nowych obserwujących |

Zasady wpisów:
- **Pierwsze słowa = miejsce albo liczba.** Bez wstępów typu „Ciekawostka:”, „Czy wiesz, że…”.
- Jedno zdanie, najwyżej dwa. Zwykła polszczyzna (jak lektor, `ROLKA.md` §2), bez emoji i wykrzykników.
- **Link do strony rzadko** (decyzja 2.12): nie we wpisach i nie w każdej pierwszej odpowiedzi. Pierwsza odpowiedź to źródło i jedno zdanie kontekstu („Dane: GUS, Bank Danych Lokalnych, 2025. …”). Adres `faktografia.eu` pada raz w tygodniu (koniec sobotniego wątku) albo gdy ktoś sam pyta, skąd wziąć dane. Prowadzimy konto, nie kampanię pod stronę.
- **Zachęta do rozmowy co drugi wpis**: kończymy pytaniem, na które odpowiada się nazwą miejsca („A u Ciebie?”, „Która gmina jest następna?”). Każda gmina z odpowiedzi → kandydat do „Sprawdzam Twoją gminę” (`SPOLECZNOSC.md` §2a).
- Hashtag najwyżej jeden i tylko, gdy jest popularny tego dnia. Tekst alternatywny przy każdej grafice: jedno zdanie z liczbą.
- **Odpowiadamy pod wpisami innych** (dziennikarze, konta o danych i mapach, lokalne media) liczbą z danych, bez linku – to na X daje więcej niż własne wpisy. Zasady i wzory: `X.md`, „Odpowiadanie innym kontom”.
- **Społeczności (Communities):** ranking albo rolkę wrzucamy też do 1 społeczności tematycznej (mapy / dane / Polska), jeśli jest aktywna.
- Bez Premium – nie jest potrzebne.

## 5. TikTok – co wykorzystujemy
- **Dźwięk z trendów** (§2) – w każdej rolce.
- **Odpowiedź filmem na komentarz** – seria „Sprawdzam Twoją gminę” (`SPOLECZNOSC.md` §2a). Tylko z aplikacji. Naklejka z komentarzem ląduje u góry – przesuń ją na mapę, żeby nie zasłaniała tezy.
- **Słowa kluczowe** – TikTok działa jak wyszukiwarka: nazwa miejsca i zjawiska w 1. linijce opisu i w tezie.
- **Playlisty profilu:** opisowe nazwy, np. „Sprawdzam Twoją gminę”, „Rekordy”, „Quizy z mapą” – od 3 rolek w serii (w samych rolkach nazw serii nie ma).
- **Duet / Stitch włączone** – inni mogą reagować na nasze liczby (darmowy zasięg).
- Publikacja: aplikacja → wideo z Dysku → dźwięk → napisy → opis → „Więcej opcji”. Jeśli aplikacja ma „Zaplanuj” – planujesz na godzinę z §6; jeśli nie – „Wersja robocza” i publikujesz o tej godzinie (1 minuta).

## 6. Instagram – co wykorzystujemy
- **Ta sama rolka co na TikToku**, z dźwiękiem z trendów (§2) i automatycznymi napisami.
- **Planowanie w aplikacji:** po opisie → „Ustawienia zaawansowane” → „Zaplanuj ten post”.
- **Relacje 3×/tydz.** (`SPOLECZNOSC.md` §4): rolka dnia + ankieta, quiz „Zgadnij”, „Wy wybieracie gminę”.
- **Karuzela – od czasu do czasu** (raz w tygodniu, gdy jest materiał): 3–5 grafik 1080 × 1350 z generatora (`src/grafika.js`) albo kadry rolek (`okladka.png`, `kadr-srodek.png`). Pierwsza grafika = teza, ostatnia = pytanie. Karuzele zbierają zapisy i udostępnienia.
- **Rolki próbne (trial reels):** testy z `WYNIKI.md` §2 – widzą je najpierw nieobserwujący, siatka profilu zostaje czysta.
- **Przypięte rolki:** po 2 tygodniach 3 najlepsze według utrzymania.
- **Collab** z kontem z niszy – jedna rolka na dwóch profilach, liczby się sumują.

## 7. Godziny (do testu z `PUBLIKACJA.md` §4)
| | TikTok | Instagram | X |
|---|---|---|---|
| Rolka | 19:30 (test: 7:30) | 19:30 (test: 7:30) | – |
| Wpisy | – | relacje w dniu rolki, 12:00–20:00 | **8:00, 12:30, 17:00, 21:00** (2–4 z tych okien) |

TikTok i IG o tej samej godzinie – łatwiej porównać i odpowiadać w jednym oknie 2 godzin. Wpisy na X planujesz na x.com (ikona kalendarza w oknie posta) – cały dzień naraz, rano. Po 2 tygodniach zostają lepsze okna (piątkowy przegląd, `WYNIKI.md`).

## 8. Profil – ustawione raz
| | TikTok | Instagram | X |
|---|---|---|---|
| Nazwa | Faktografia | Faktografia | Faktografia |
| Bio | `STRATEGIA.md` §2 | `STRATEGIA.md` §2 | bio + „Lektor: głos syntetyczny” |
| Zdjęcie | logo / znak Faktografii (`public/brand/`, jasne tło `#EEF1EF` jak strona) | to samo | to samo + baner 1500 × 500 (Canva, `PRODUKCJA.md` §6) |
| Link | `faktografia.eu` | `faktografia.eu` | `faktografia.eu` |
| Typ konta | **osobiste / twórca** (pełna biblioteka dźwięków) | **profesjonalne – twórca** (nie firma) | zwykłe |
| Kategoria | Edukacja | Edukacja | – |
| Przypięty post | – | 3 najlepsze rolki | najlepszy ranking albo rolka |
