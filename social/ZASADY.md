# Zasady – ton, głos, muzyka, hashtagi, formaty

**Zasada materiałów:** gotowe teksty, grafiki i filmy każdego dnia trafiają do `social/dni/RRRR-MM-DD/{tiktok,instagram,x}/` (opis w `social/dni/README.md`). Plan mówi co i kiedy, folder dnia zawiera wykonanie.

## 1. Ton: „spokojny przewodnik po liczbach”
Mówimy jak dobry nauczyciel geografii albo reporter danych: konkretnie, życzliwie, bez napinki.

**Zawsze**
- **Liczba w pierwszym zdaniu.** Potem kontekst (z czym porównać), potem „co z tego wynika”.
- **Źródło i rok** na grafice i w opisie: „GUS, BDL, 2024”.
- Porównania, które da się sobie wyobrazić: „co trzeci mieszkaniec”, „tyle, ile ludzi mieszka w Opolu”.
- Na końcu zaproszenie na stronę: **„Sprawdź swoje miejsce lub swoją gminę na faktografia.eu”**. Zaproszenie do komentarza („Napisz swoją gminę – odpowiem filmem”) idzie do przypiętego komentarza i opisu na TikToku.
- **Zawsze z punktem odniesienia:** każda liczba ma obok średnią kraju (albo województwa, albo sąsiada). Sama liczba nic nie mówi.
- **Źródło widać:** „GUS” na ekranie **tylko raz**, na stałym pasku (nie dublujemy go w napisach ani na planszy końcowej), plus w opisie posta. W głosie nie powtarzamy (decyzja z 30.11).
- Liczby tylko z naszego atlasu (`public/data`) lub bezpośrednio z GUS. Żadnych liczb „z pamięci”.
- **Zaokrąglamy.** „345,5 osoby” brzmi źle. Mówimy „prawie trzysta pięćdziesiąt osób”, „ponad trzy tysiące”, „blisko osiemnaście”. Przecinki i „i pół” zostawiamy w danych, nie w głosie.
- **Nazwy mówimy jak ludzie:** „Warszawa”, nie „powiat Warszawa”; miasto to miasto. Zwykły powiat to po prostu „powiat”: nie mówimy i nie piszemy „powiat ziemski” ani „na prawach powiatu” (widz tego nie zna; „ziemskie” to najczęstszy typ powiatu). Gdy trzeba rozróżnić: „powiaty” i „miasta”. „Powiat” przy nazwie tylko gdy konieczne, potem „tutaj”, „w Bieszczadach”.
- **Słownik gęstości:** mówimy „najrzadziej zaludniony”, „najgęściej zaludniony”, „pusto”, „tłoczno”. Nie mówimy i nie piszemy „najluźniej” (brzmi dziwnie przy gęstości): zawsze „najrzadziej”.
- **Porównujemy podobne z podobnym:** Warszawa i inne miasta na prawach powiatu to kontekst, nie „typowy powiat”. Rekordy i rankingi pokazujemy osobno dla powiatów i dla miast, a zestawiamy typowe gęste z typowymi rzadkimi i **zawsze wyjaśniamy, skąd różnica** (ANALIZY.md §3).
- **Analiza, nie tylko liczba:** Mapa tygodnia zestawia temat z drugim wskaźnikiem z biblioteki (ANALIZY.md). Wniosek zawsze ostrożny: „tam, gdzie…, zwykle…”, bez „dlatego”.
- **Cała biblioteka, nie tylko 20 wskaźników:** wskaźniki bierzemy z pełnej, rosnącej biblioteki GUS (ANALIZY.md §1) i za każdym razem sprawdzamy jej aktualny spis. Opcjonalnie jedna ciekawostka „obok” o miejscu, gdy ma sens i źródło.
- **Wszystkie poziomy:** te same zasady (analiza, średnia kraju, podobne z podobnym, źródło) obowiązują dla kraju, województw, powiatów, gmin i miejscowości.
- **Gdzie, nie tylko ile:** gdy mówimy „w 73 powiatach…”, dodajemy, gdzie one głównie leżą (województwa z danych).

**Nigdy**
- „SZOK”, „nie uwierzysz”, „musisz to zobaczyć”, „to cię zaskoczy”, „🔥😱”, CAPS LOCK.
- Oceniania mieszkańców i miejsc („najgorszy powiat”, „wstyd”). Piszemy „najniższy wskaźnik”, nie „najgorszy”.
- Polityki partyjnej i komentowania polityków. Pokazujemy dane, nie wyrok.
- Obietnicy w nagłówku, której nie spełnia treść. Jeśli jest quiz, odpowiedź pada w tym samym materiale.
- Więcej niż 1 emoji na wpis (najlepiej 0).

| Źle | Dobrze |
|---|---|
| „SZOK! Zobacz, gdzie Polacy uciekają z miast 😱” | „W [X] powiatach liczba mieszkańców rośnie od 10 lat. Prawie wszystkie leżą wokół dużych miast.” |
| „Ta gmina to dno” | „Gmina [Y] ma najniższy w województwie odsetek dzieci: [X]%.” |

## 2. Głos lektora (ElevenLabs)
- **Jeden głos na zawsze:** „Faktografia lektor v2” (voice_id `sMFqNNk2AXwIgMKIdXwN`), model **eleven_v3**, polski, mężczyzna ok. 25–35 lat, niższa barwa, lekko chropowata, brzmi jak nagranie mikrofonem, nie ze studia. Spokojny, ale żywy; naturalny, nie idealny. Bez głosu „reklamowego”, bez szeptu ASMR i bez „rządowego” monotonu.
- Czytamy **neutralnie, bez tagów emocji** (żadnego śmiechu ani „luźno”) i **całość jednym podejściem** (jedno nagranie na cały skrypt, zdania potem tnie się po czasach słów z transkrypcji). Tempo żwawe: zdania wchodzą jedno po drugim, przerwa 0,3 s (0,5 s przed zmianą sceny).
- Poprzedni głos („Faktografia lektor”, `SzBP7LBg0gUXSg5RJkpO`, eleven_v4) wycofany: brzmiał zbyt lektorsko.
- **Bez powtórzeń w skrypcie:** jednostkę („osób na kilometr kwadratowy”) mówimy raz, przy pierwszej liczbie; kolejne zdania to sama liczba (jednostka jest na ekranie). Nie zaczynamy dwóch zdań z rzędu tak samo.
- **Liczby w skrypcie zapisuj słownie** („czterdzieści jeden powiatów”), bo cyframi lektor potrafi źle odmienić. Nazwy miejscowości odsłuchaj i w razie błędu zapisz fonetycznie.
- Skrypt rolki (długość zależy od treści i bywa bardzo różna; liczba słów i sekund to tylko orientacja, nie limit): **hak z liczbą (1 zdanie)** → **kontekst ze średnią kraju (2 zdania)** → **gdzie leżą takie miejsca / zależność z drugim wskaźnikiem (1–2 zdania)** → **co z tego (1 zdanie)** → **„Sprawdź swoje miejsce na faktografia.eu.”** (bez „Dane: GUS.” w głosie, źródło jest na pasku i w opisie)
- Bez pytań retorycznych na otwarcie („Czy wiesz, że…?”). Zaczynamy od faktu.
- W bio na IG i TikToku dopisz: „Lektor: głos syntetyczny”. To uczciwe i chroni przed zarzutem ukrywania AI.

## 3. Muzyka
- **Własne podkłady z ElevenLabs Music** (spójne, bez ryzyka praw autorskich). Przed użyciem sprawdź, czy plan ElevenLabs obejmuje użytek komercyjny.
- 3 podkłady na stałe. **Bez sygnału na starcie i na końcu**: krótkie „kliknięcia” i dzwonki brzmią jak zapowiedź na dworcu. Podkład wchodzi miękko (narastanie 0,5 s), na końcu wygasa 1 s.
  - **Mapa** (Mapa tygodnia, Gmina na życzenie): „minimal ambient piano, 85 BPM, warm pads, calm, documentary, no vocals”.
  - **Porównanie** (A kontra B, Kalendarium): „light pulsing electronic, 95 BPM, soft plucks, focused, no vocals”.
  - **Quiz** (Zgadnij): „playful pizzicato strings and light percussion, 100 BPM, no vocals”.
- Muzyka zawsze **cicho pod lektorem** (ok. −20 dB w pliku). Bez wokali.
- **Decyzja z 30.11 (zmiana):** na TikToku i IG wrzucamy plik **bez podkładu** (`rolka-bez-podkladu.mp4`, sam lektor) i dodajemy w aplikacji **modny, ale instrumentalny dźwięk na 5–10%** (oryginał 100%). Powód: dźwięk z biblioteki może lekko pomóc w odkrywaniu filmu, a własny podkład był i tak prawie niesłyszalny. To założenie, nie sprawdzony fakt: po dwóch–trzech filmach porównaj zasięg i oglądanie do końca z filmem bez dźwięku i zostaw to, co działa. Gdy w bibliotece nie ma nic bez wokalu, nie dodajemy nic. Konto firmowe ma tylko bibliotekę komercyjną (bez modnych utworów).
- Plik z własnym podkładem (`rolka.mp4`) zostaje na X i jako zapas; **nie dodajemy muzyki z aplikacji do pliku, który ma już podkład**.
- **Bez muzyki:** X (wideo może mieć sam lektor), tematy trudne (zgony, bezrobocie po zwolnieniach, tragedie).

## 4. Hashtagi
**Stałe:** `#Faktografia` `#PolskaWLiczbach` · seria gmin na TikToku: dodatkowo `#GminaNaŻyczenie`

**Tematyczne (dobierz 1–3):**
- ludność: `#demografia` `#ludność`
- gminy i powiaty: `#gmina` `#samorząd`
- mapy: `#mapa` `#dataviz` `#geografia`
- mieszkania i praca: `#mieszkania` `#rynekpracy`
- region tematu: `#Śląsk` `#Mazowsze` `#Kraków` itd.
- TikTok dodatkowo: `#ciekawostki` `#polska`

| Platforma | Ile | Gdzie |
|---|---|---|
| X | 0–2 | na końcu wpisu, najczęściej tylko `#PolskaWLiczbach` |
| IG karuzela / rolka | 3–5 | na końcu opisu (2 stałe + 1–3 tematyczne) |
| IG story | 0 | zamiast hashtagów naklejka z linkiem, ankieta lub quiz |
| TikTok | 3–5 | na końcu opisu (2 stałe + 1–3 tematyczne; przy gminach + `#GminaNaŻyczenie` i województwo) |

## 5. Formaty – co gdzie
| Format | Wymiar | Opis | Muzyka | Uwagi |
|---|---|---|---|---|
| **X – grafika/mapa** | 4:5, 1080×1350 | 1–2 zdania, maks. 220 znaków, liczba na początku | – | tekst alternatywny (alt) zawsze; link do atlasu w **pierwszej odpowiedzi**, nie we wpisie |
| **X – luźny wpis** | sam tekst | 1 liczba, 1 kontekst, czasem pytanie | – | bez grafiki, bez linku |
| **X – wątek** (nd) | 3–4 wpisy | po jednej liczbie na wpis | – | ostatni wpis: link do atlasu |
| **IG karuzela** | 4:5, 5–7 slajdów | 3–5 zdań, źródło, pytanie na końcu | – (opcjonalnie podkład „Mapa”) | slajd 1 = teza z liczbą; ostatni = źródło + „link w bio” |
| **IG rolka** | 9:16, długość wg treści (bez sztywnego limitu) | 1–2 zdania | podkład + lektor | napisy wtopione w wideo; najważniejszy tekst w pierwszej sekundzie |
| **IG story** | 9:16 | krótki tekst na ekranie | opcjonalnie | naklejka z linkiem, ankieta albo quiz |
| **TikTok** | ten sam plik co rolka IG | 1 zdanie + hashtagi | podkład + lektor | wrzucaj plik bez znaku wodnego; okładka z liczbą |

**Wygląd:** kolory, kroje i logo tylko z identyfikacji Faktografii (`public/brand/`, `docs/STYL.md`). Na każdej grafice umieszczamy **wyraźne logo** (w rolce 128 px), źródło (GUS, BDL) i rok danych. Szczegóły rolek: ROLKI.md.
