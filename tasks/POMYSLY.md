# Pomysły i zadania na później

Jedna lista zamiast folderów `odlozone/`, `wstrzymane/`, `poczekalnia/` (porządki 28.11.2026).
Pełne opisy zadań są w historii git (np. `git log --all -- tasks/odlozone`). Żeby wrócić do pomysłu, rozpisz go na nowo według `tasks/SZABLON.md`.

Status: **odłożone** – świadomie przesunięte na później · **wstrzymane** – zatrzymane decyzją właściciela · **poczekalnia** – czeka na decyzję albo pomiar · **niedokończone** – zadanie z fal W27–W28, które nie zostało zrobione.

## Niedokończone (fale W27–W28)
- W27-D01 – Nowe wskaźniki główne – 5–7 nowych wskaźników (urodzenia, zgony, seniorzy na 100 dzieci, apteki, drogi rowerowe) na mapie, w profilu i w faktach. · niedokończone
- W27-D03 – Trendy z Wikipedii – robot co tydzień sprawdza odsłony Wikipedii i podbija fakty z tematów, o których się mówi (bez Search Console). · niedokończone
- W28-D04 – Propozycje tematów na czasie – robot proponuje do 5 zmiennych z biblioteki GUS pasujących do rosnących tematów; decyduje właściciel. · niedokończone

## Optymalizacja po PageSpeed i Search Console 13.12.2026 (po fali W39: W39-P01, W39-P02, W39-S01)
Pomiar 13.12: telefon 94 (TBT 300 ms), komputer 76 (TBT 570 ms, główny wątek 2,1 s). Strony statyczne (`/ranking/…`, `/powiat/…`) są lekkie (TBT poniżej 30 ms przy procesorze spowolnionym 4×). Problem to `/` (przyczyna: W39-P01, W39-P02) i `/mapa`.
- P03 – Strażnik TBT strony startowej – e2e z procesorem spowolnionym 4×: suma długich zadań na `/` do 6 s ≤ 200 ms, zero żądań `available.json`. Dopiero po scaleniu W39-P01 i P02 (inaczej czerwony). · poczekalnia
- P04 – Mapa `/mapa` bez długich zadań – pomiar 13.12 (4×): TBT ok. 2,5 s, w tym zadanie 1,3 s (start deck.gl i MapLibre, chunki `map-shapes` i `AtlasMap`) oraz budowa rejestru biblioteki ok. 365 ms przy wejściu. Najpierw raport (profil, co da się odłożyć: rejestr dopiero przy otwarciu „Wybierz dane”, `DataMenu` leniwie, warstwy deck.gl po pierwszej klatce), potem zadania. Dotyka plików ekranu (`AtlasMap.tsx`, `map/hooks/*`) – prompt musi je wymienić. · poczekalnia
- P05 – Rejestr biblioteki taniej – `buildRegistry` na 3745 zmiennych: ok. 150 ms na szybkim komputerze, kilkaset ms na telefonie (porządkowanie nazw `standaloneName`, sortowanie). Opcja A: robot zapisuje gotowe nazwy w `available.json` (zmiana `scripts/data` – decyzja właściciela). Opcja B: budowa w Web Workerze. · poczekalnia
- P06 – Lżejszy CSS stron statycznych – strony z `scripts/seo` ładują cały CSS aplikacji (70 KB, PageSpeed: „nieużywany CSS 14 KiB”, „blokowanie renderowania”) i blokujący `theme-init.js`. Osobny mały arkusz albo krytyczny CSS w `<head>`. Zmiana konfiguracji Vite/Tailwind – decyzja właściciela. · poczekalnia
- S02 – Ranking „przeciętna powierzchnia użytkowa 1 mieszkania” – najczęstsze zapytanie w Search Console (243 + 130 + 67 + 41 wyświetleń w 28 dni) pyta o powierzchnię mieszkania, a my mamy tylko „na osobę”. W bibliotece GUS jest zmienna 60572 (woj/pow/gmi). Dodanie jej jako wskaźnika głównego (`config/indicators.json`, robot danych) da stronę `/ranking/…/wojewodztwa`, która odpowiada wprost. Decyzja właściciela (config). · poczekalnia
- S03 – Klikalność z Search Console co tydzień – po W39-S01 porównać CTR stron rankingów (4 tygodnie przed i po) w raporcie `seo-weekly`; gdy rośnie, ten sam wzór opisu („Najwięcej: …”) dla stron miejsc i zestawień. · poczekalnia

## Etap B: widoki i druga mapa (odłożone 21.11.2026 – plan za obszerny na start strony)
- B08 – Przełącznik widoków i Ranking – zakładki nad mapą, widok Ranking zamiast osobnej strony Rankingi. · odłożone
- B09 – Widok Wykres – linia lat dla miejsca z medianą poziomu, dwie skale przy dwóch wskaźnikach. · odłożone
- B10 – Widok Tabela – wszystkie miejsca poziomu z szukaniem i sortowaniem, klik wybiera miejsce. · odłożone
- B11 – Druga mapa (komputer) – dwa wskaźniki obok siebie ze wspólną kamerą i rokiem. · odłożone
- B12 – Druga mapa na telefonie – mapy jedna pod drugą, strona Porównaj znika. · odłożone
- B15 – Odbiór etapu B – testy ścieżek S4/S7/S8 i pomiar liczby kliknięć przed/po. · odłożone
- U03b – Przegląd serwisów na żywo – powtórka oglądu sześciu serwisów z danymi (3 wzorce, 3 błędy). · odłożone
- U11b – Zbieranie wyborów do „popularnych” – po zgodzie zliczać wybierane wskaźniki, by robot ustalał `popularIds`. · odłożone

## Pobierz i udostępnij (wstrzymane 20.11.2026 – decyzja: nie tracić na to czasu)
- QU01 – Badanie przełączania kart – raport, czemu przełączanie stron w oknie udostępniania szwankuje. · wstrzymane
- QU02 – Każdy rodzaj karty raz – zestaw bez powtórzonych rodzajów kart. · wstrzymane
- QU10 – Poprawne przełączanie stron – kafelek pokazuje dokładnie swoją kartę, bez duplikatów. · wstrzymane
- QC917 – Okno eksportu jako edytor zestawu – pasek stron, podgląd, format, motyw, pobieranie. · wstrzymane
- QC918 – Kontekst miejsca otwarcia – okno wie, czy otwarto je z mapy, profilu, rankingu czy biblioteki. · wstrzymane
- QC919 – Eksport na telefonie – układ 390 px, przyciski ≥ 44 px, bez poziomego przewijania. · wstrzymane
- QC920 – Cała ścieżka eksportu e2e – test: otwórz, usuń, dodaj, podziel, pobierz wszystko. · wstrzymane
- P05 – Karty w wysokiej rozdzielczości – eksport kart 2× dla mediów społecznościowych. · wstrzymane

## Mapa: ruch i wydajność (poczekalnia – czeka na pomiar lub zgodę)
- QC405 – Kafelki falą i przelewanie kolorów – wejście w głąb „kafelek po kafelku”, kolory przechodzą 300 ms (czeka na zgodę D4). · poczekalnia
- QC406 – Strażnik reduced-motion – test, że przy ograniczeniu ruchu każda animacja mapy kończy się w jednej klatce. · poczekalnia
- QC303 – Obrys w szwie testowym – test e2e, że obrys gaśnie po oddaleniu i wraca po przybliżeniu. · poczekalnia
- QC611 – Budżety szybkości biblioteki – test, że wejście na mapę pobiera tylko potrzebne pliki (`available.json` ≤ 100 KB po kompresji). · poczekalnia
- PM13 – Ciężka praca poza ruchem – miejscowości doczytują się dopiero po zatrzymaniu kamery. · poczekalnia
- PM20 – Pomiar „po” – powtórzyć pomiar płynności po zmianach ruchu mapy, żeby zdecydować o PM14. · poczekalnia
- PM14 – Tryb oszczędny na słabych telefonach – tylko jeśli PM20 pokaże, że jest potrzebny. · poczekalnia
- P02 – Tryb ciemny mapy i warstw – kartogram i podkład dopasowane do motywu ciemnego. · poczekalnia

## Inne (poczekalnia)
- O11 – Obrazek OG strony miejsca – karta „Najbardziej nietypowe” jako obrazek linku `/gmina/…` (czeka na zdjęcie wstrzymania udostępniania). · poczekalnia
- O12 – Karta po karcie na telefonie – przeglądanie 5 kart palcem na pełnym ekranie (najpierw pomiar, czy ludzie klikają karty). · poczekalnia
- QC502 – Zapis „Moich wskaźników” – w dużej części zrobione w FIX3; brakujący test prywatności. · poczekalnia
- QU13 – Przesuwany wykres lat – wykres wskaźnika po latach z suwakiem roku, zsynchronizowany z mapą. · poczekalnia
- QU17 – PRODUKT.md po decyzjach z 19.11 – opisać w PRODUKT stan biblioteki, rankingów i udostępniania. · poczekalnia
- P06 – Skróty klawiszowe – pełna obsługa mapy i profilu z klawiatury. · poczekalnia
- P2-A – Meta, manifest, robots, sitemap – stary pomysł; dziś w większości pokryte przez zadania SEO. · poczekalnia
- P3-A – Nocny pobór z auto-merge – dane trafiają na main bez ręcznej pracy. · poczekalnia
- P4-C – Arkusz z 3 punktami zatrzymania – arkusz profilu nie zasłania mapy. · poczekalnia

## Na czasie – drugi krok (po W40-S05…S07; decyzja właściciela 13.12.2026)

- **W41-S08 Blok „Na czasie” na hubach + „Kiedy GUS poda nowe dane?”**
  - Na `/ranking`, `/zestawienia` i `/nowe-dane` sekcja z 3–5 linkami do rankingów gorących tematów (`hotTopics` z W40-S05). Zmienia się przy każdej budowie i tylko na tych stronach, z prawdziwą datą `lastmod` huba.
  - Na rankingu w sekcji pytań (W40-S02) pytanie „Kiedy GUS poda nowe dane?” z datą z kalendarza rocznego (W40-S06), gdy jest zapowiedź na 60 dni naprzód; bez zapowiedzi pytania nie ma.
  - Pliki do ustalenia po scaleniu W40 (ranking-template.ts, list-page.ts, build-pages.mjs).
- **W41-S09 Szczyty dokładniej niż grupa:** pole `indicators` w `CalendarPeak`, np. Dzień Ziemi → tylko lesistość i odpady, a nie cała grupa Środowisko. Pliki: src/core/facts/calendar.ts, config/facts.json, src/core/seo/hot-pages.ts.
- **W41-S10 Premiera tego samego dnia:** po przebiegu „Fetch premieres” z nowym rokiem danych robot uruchamia budowę i IndexNow dla stron tematu od razu, a nie następnego ranka. Wymaga zmiany workflow, więc potrzebna zgoda w zadaniu.
- **Później, do sprawdzenia:** wczesny sygnał spoza Search Console. Kandydat: dzienne odsłony polskiej Wikipedii dla haseł tematów (Wikimedia REST API, bez klucza). Google Trends nie ma stabilnego, publicznego API. NIEPOTWIERDZONE, bo z tej sesji nie dało się otworzyć stron dokumentacji.
