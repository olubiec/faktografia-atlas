# Zasady – jak robimy filmy (stan na 23.12.2026)

Jeden plik ze wszystkimi obowiązującymi zasadami. Powstał z połączenia `USTALENIA.md` (11.12), `FORMAT.md` (9.12), starego `ZASADY.md` oraz aktualnych części `ROLKA.md`, `PRODUKCJA.md`, `PLATFORMY.md`, `PLAN-TIKTOK.md` (stare wersje są w historii git). **Gdy cokolwiek innego mówi inaczej, obowiązuje ten plik.** Rytm, długości i formaty są poglądowe: doprecyzujemy je po 4–6 tygodniach wyników (`WYNIKI.md`).

## 1. Kierunek
- **Faktografia to Polska policzona, pokazana na mapie i wyjaśniona.** Nie losowe ciekawostki, tylko: pytanie → kilka liczb w kontekście → wyjaśnienie → co z tego wynika.
- Trzy osie:
  1. **Twoja miejscowość** – gmina widza, jego region, różnice między miejscami. Największy potencjał.
  2. **Polityka na faktach** – decyzje i spory pokazane liczbami, bez ocen i bez stron (§9).
  3. **Liczba dnia z GUS** – film w dniu komunikatu GUS (komunikaty o 9:30).
- Mocno eksperymentujemy (formaty, długość, haki). Wnioski z grup filmów, nie z jednego filmu.

## 2. Platformy i rytm
- **TikTok jest główny. Ten sam czysty plik z generatora idzie na Instagram** (nigdy plik pobrany z TikToka).
- **Jeden film dziennie, zawsze o 17:30** (od 26.12). W dniach z kilkoma filmami pierwszy wygrywał 5 razy na 6, następne odbierały sobie widzów. Stała godzina, żeby testy formatów nie mieszały się z testem godziny. Wyjątek: ważny komunikat GUS może zająć slot dnia, nie dokłada drugiego filmu.
- **X, relacje IG, karuzele, YouTube Shorts – odłożone.** Wrócimy, gdy TikTok będzie miał wyniki.

## 3. Ramy stałe (nie eksperymentujemy z nimi)
1. **Każda liczba ma rok** (mały napis w rogu) i da się ją sprawdzić w `public/data` albo w komunikacie GUS. **Źródła nie mówimy w głosie, nie piszemy na ekranie ani w opisie** – podajemy je w komentarzu, gdy ktoś zapyta („GUS, Bank Danych Lokalnych, 2025”).
2. **Każda liczba ma punkt odniesienia:** średnia kraju, sąsiad, ten sam wskaźnik 10–20 lat temu, „co trzeci mieszkaniec”. Gołej liczby nie pokazujemy.
3. **Film odpowiada na jedno pytanie.** Pytanie w pierwszych 3 s, odpowiedź w tym samym filmie (także w quizie). Nigdy „część 2” z odpowiedzią.
4. **„Dlaczego” tylko ze źródłem albo jako hipoteza** („możliwe, że…”, „jedno z wyjaśnień…”). Korelacja to nie przyczyna.
5. **Nie oceniamy miejsc ani ludzi.** Słaby wynik zawsze obok mocnego. Nigdy „najgorsza”, „dno”, „zadupie”.
6. **Bez clickbaitu:** hak dosłownie prawdziwy. Zakazane: „nie uwierzysz”, „szok”, „musisz to zobaczyć”, wielkie litery, emoji 😱, wykrzykniki w tezie.
7. **Liczba uczciwie zaokrąglona** (17,7 → „prawie 18”, nie „ponad 20”). „Najwięcej w Polsce” tylko, gdy sprawdziliśmy wszystkie jednostki; inaczej „wśród powiatów”, „wśród gmin”.
8. **Liczba musi mieć sens w życiu.** Gmin bez lasu nie ma → „prawie bez lasu”. Artefakty rejestru (auta firm leasingowych, zameldowanie) mówimy wprost.
9. **Małe gminy** (poniżej ok. 5 tys. mieszkańców): liczby bezwzględne albo średnia z kilku lat; skrajny wynik z jednego roku sprawdzamy dwa razy.
10. **SEO:** nazwa miejsca na ekranie w 1. sekundzie, w pierwszym zdaniu głosu i na początku opisu.
11. **Każdy film ma lektora** (także quiz). Wyjątek: jawnie zaplanowany test bez lektora.
12. **To zwykłe filmy:** bez „Pytaliście”, „odpowiadam na komentarz”, „Odpowiedz filmem”. Prośbę z komentarza robimy jako zwykły film i odpisujemy pod komentarzem, że film już jest.

## 4. Test przed nagraniem (8 × „tak”, inaczej poprawiamy albo nie robimy)
1. Wiem, **kto** to obejrzy i dlaczego go to obchodzi.
2. Film ma **jedno pytanie** w jednym zdaniu.
3. Widz po filmie **wie coś nowego** i umie to powtórzyć znajomemu.
4. Każda liczba ma **punkt odniesienia**.
5. Jest **„dlaczego” albo „co z tego”**.
6. Każdą liczbę **da się sprawdzić** (`public/data` albo komunikat GUS z datą).
7. Film **nie wyśmiewa i nie ocenia**.
8. Długość **wynika z treści**, a nie z ambicji.

## 5. Formaty (od 28.12, zastępują F1–F9)
Trzy serie, każda ma jeden rozpoznawalny ruch. Nazwy są robocze: nie trafiają na ekran ani do głosu.
| Seria | Długość | Na czym polega | Ile w tygodniu |
|---|---|---|---|
| **Światła – zagadka** | 20–27 s | Świeci cała Polska. Każda wskazówka gasi gminy, które nie pasują: 2479 → 504 → 58 → 9 → 1. Potem 3 sekundy na zgadywanie i odpowiedź w tym samym filmie. | 3 |
| **Światła** (bez zagadki) | 15–20 s | Jeden warunek i mapa tego, co zostało („Gdzie mieszka połowa Polski?”). Kończy się pytaniem, czy gmina widza świeci. | 1 |
| **Jedno miejsce** | 18–22 s | Miejscowość i jeden kontrast („Łódź straciła cały Bytom”). Nie portret z sześciu liczb. | 1–2 |
| **Lata lecą** | 18–24 s | Mapa przewija się rok po roku, 2002/2003 → dziś. | 1 |

- **Zagadka:** 3–4 wskazówki, od ogólnej do mocnej. Odpowiedź to miejsce, które większość Polaków zna z nazwy. Pilnuje generator: po ostatniej wskazówce zostaje dokładnie jedna gmina.
- **Komunikat GUS** robimy tylko, gdy da się go pokazać jednym z tych ruchów albo dotyczy portfela każdego (inflacja, płace).
- **Polityka na faktach** (§9) wraca, gdy seria „Światła” złapie stały zasięg.

## 6. Długość, schemat i język
- **Cel: 15–25 s, zagadka do 27 s.** Widz oglądał średnio 8–13 s bez względu na długość filmu, więc krótszy film ogląda się w większej części. Mowa ok. 2,5–3 słowa na sekundę (30 s ≈ 75 słów). Każde zdanie dodaje liczbę, porównanie albo wyjaśnienie – reszta do wycięcia.
- **Uwaga z wyników 8–11.12:** filmy 45–74 s miały 14–23% obejrzanego czasu, a 30 s – 32%. Krócej zwykle znaczy lepiej (`WYNIKI.md`).
- **Ruch i głos od pierwszej klatki**, zmiana obrazu co 3–6 s (nowa liczba, przybliżenie, nowa gmina).
- **Schemat (poglądowo):** hak (miejsce + pytanie, 0–3 s) → kontekst (punkt odniesienia) → liczby (każda z porównaniem) → dlaczego → jedno zdanie wniosku + pytanie do widza („A jak jest u ciebie?”).
- **Ton:** jak znajomy, który coś sprawdził i opowiada. Nie spiker, nie nauczyciel, nie krzykacz. Krótkie, mówione zdania, pełne zdania po polsku (bez kalk: „tyle miejsca, co 35 boisk”).
- **Liczby w tekście lektora słowami**, zaokrąglone („ponad trzy i pół tysiąca”). Jednostkę mówimy raz, potem „tu”, „tam”.
- **Wymowa:** „po sześćdziesiątym piątym roku życia” (nie „sześćdziesiąt pięć plus”). Nazwy po ludzku: „Warszawa”, nie „powiat Warszawa”; nigdy „powiat ziemski”. Gmina wiejska o nazwie miasta → „gmina wiejska Chełm”.

## 7. Opis i publikacja
- **Opis:** pierwsza linijka to pytanie z nazwą miejsca, **bez odpowiedzi i bez głównej liczby**; jedno–dwa zdania, na końcu zachęta („A u ciebie?”). Bez „Dane: GUS”, bez linku.
- **Hashtagi: maks. 5** (w zagadce bez nazwy miejsca) – 2 z miejsca lub tematu + stałe `#ciekawostki #polska #mapa`. Bez `#faktografia`.
- **Lokalizacja** = miejsce z filmu. **W quizie bez lokalizacji** (zdradza odpowiedź).
- **Oznaczenie treści AI włączone** (głos z ElevenLabs).
- **Przypięty komentarz:** tylko „Napisz swoją gminę, sprawdzę.” Odpowiedź na zagadkę nigdy w opisie ani w komentarzu.
- **Okładka:** klatka z nazwą miejsca i tezą (w quizie bez nazwy).
- **Dźwięk z trendów** dodajemy w aplikacji: instrumentalny, 5–10% głośności, lektor 100%. Konto twórcy (nie firmowe), inaczej brak popularnych dźwięków.
- Napisy: automatyczne w aplikacji, popraw nazwy miejsc.
- Opisy każdego tygodnia są w `materialy/<tydzień>/OPISY.md`.

## 8. Głos i produkcja
- **Głos: Mikail** (ElevenLabs, voice_id `emx2zGfwHEge0NfDgmgA`, model `eleven_v4`), wariant „A naturalny”, bez znaczników, bez przyspieszania.
- **Jedno nagranie na film**, bez powtarzania generowania. Coś nie gra → poprawiamy cięcia albo scenę, nie nagranie. Sceny tniemy w połowie przerwy między słowami (pole `wycinek`), bez urwanych i podwójnych oddechów.
- **Filmy renderujemy TYLKO generatorem z prywatnego repo [`olubiec/rolki`](https://github.com/olubiec/rolki), gałąź `claude/lucid-bohr-qcctsp`** (nowa wersja z 23.12). Żadnych własnych rendererów (PIL, ffmpeg-owe nakładki, Canva) – takie filmy idą do kosza.
  - Klon obok tego repo: `git clone https://github.com/olubiec/rolki ../rolki && git -C ../rolki checkout claude/lucid-bohr-qcctsp`
  - Film bez głosu do obejrzenia przed nagraniem: to samo polecenie z `--proba` (powstaje `proba.mp4`, nie do publikacji)
  - Film z mapą: `node src/render.js ../faktografia-atlas/social/materialy/<tydzień>/<plik>.json --lektor <nagranie.mp3> [--podglad] [--kadry 3,9,15] [--wyjscie DIR]`
  - Liczba dnia GUS bez mapy (komunikat GUS): `node src/k1.js <plik.json> [--podglad]`
  - Najpierw darmowy podgląd (`--podglad`), po renderze sprawdzamy klatki na telefonie.
- **Liczb nie wpisujemy ręcznie:** generator czyta je z `public/data` (różnice: `zmiana`, zliczenia: `ile`, liczba gmin w głosie: `{zostalo}`). Liczba z komunikatu GUS tylko z polem `komunikat` (data), inaczej generator przerywa. **Brak danych to nie zero** (tak powstał błędny film N29).
- **Tekst do nagrania bierzemy z `lektor.txt`**, który tworzy podgląd, a nie z JSON-a: tam są już wstawione liczby z danych.
- **Wygląd = strona Faktografii w trybie nocnym** (od 26.12, wszystkie filmy: pole `motyw` = `noc`; pomarańcz oznacza „to miejsce świeci”, jasne = dużo; tokeny z `config/tokens.json`, krój Atkinson Hyperlegible Next, logo z `public/brand/`): kartogram 5 klas, jedno czerwone kółko korekty naraz, teza u góry (maks. 2 linijki, ok. 8 słów, duża, od pierwszej klatki mówi, o czym jest film; zmienia się co scenę, żeby film działał bez dźwięku), wielka liczba pod mapą, tekst do lewej, treść w bezpiecznej strefie (y 200–1560 px na 1080 × 1920, bez tekstu pod ikonami po prawej). Bez pudełek, cieni, gradientów, emoji, napisów wtopionych w obraz.
- **Pliki:** JSON filmu w `social/materialy/<tydzień>/`. **Wideo, nagrania i obrazy nie trafiają do git** – trzymamy je na Dysku Google (`Faktografia/Rolki/`) albo w `wyjscie/` generatora.
- **ElevenLabs:** limit odnawia się 27. dnia miesiąca. Trudną nazwę najpierw próbujemy jednym zdaniem; całego tekstu nigdy „na próbę”.

## 9. Polityka na faktach
- Robimy: skutki decyzji w liczbach, w skali gminy i powiatu; ten sam standard dowodów bez względu na stronę; słupki od zera, mapy w przeliczeniu na mieszkańca.
- Nie robimy: nazwisk i twarzy polityków, ocen „kłamie”, „dobrze/źle”, płatnej promocji tych filmów, niczego o kandydatach w ciszy wyborczej.
- Instagram ogranicza zasięg treści politycznych – takie filmy oceniamy po TikToku.

## 10. Komentarze i błędy
- Odpowiadamy w pierwszej godzinie, krótko i po ludzku. Komentarzy nigdy nie wymyślamy.
- Ktoś pisze swoją gminę → zapisujemy do planu i robimy zwykły film w ciągu 24–48 h.
- „Napisz swoją gminę” – tak. „Polub, a zrobię część 2” – nie.
- **Błąd w filmie:** przypięty komentarz z korektą w ciągu 24 h. Błąd w głównej liczbie → film ukrywamy i wrzucamy poprawiony.
- Gotowe odpowiedzi i sprostowania: `wiedza/SPOLECZNOSC.md` §2–3.
