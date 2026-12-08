# Pomysły i zadania na później

Jedna lista zamiast folderów `odlozone/`, `wstrzymane/`, `poczekalnia/` (porządki 28.11.2026).
Pełne opisy zadań są w historii git (np. `git log --all -- tasks/odlozone`). Żeby wrócić do pomysłu, rozpisz go na nowo według `tasks/SZABLON.md`.

Status: **odłożone** – świadomie przesunięte na później · **wstrzymane** – zatrzymane decyzją właściciela · **poczekalnia** – czeka na decyzję albo pomiar · **niedokończone** – zadanie z fal W27–W28, które nie zostało zrobione.

## Dane GUS w dniu publikacji (decyzja właściciela 8.12.2026 – do rozpisania na falę)
- GUS-M01 – Robot miesięcznych danych GUS – w dniu publikacji (komunikaty sygnalne GUS od 18.03.2026 o 9:30) robot pobiera nowe liczby do `public/data`, żeby strona i filmy miały je tego samego dnia. Zakres: szybki i ostateczny CPI, płace i zatrudnienie w sektorze przedsiębiorstw, sprzedaż detaliczna, budownictwo mieszkaniowe (kraj); bezrobocie rejestrowane w powiatach (miesięczne tablice XLSX GUS ok. 24. dnia następnego miesiąca; „Obwieszczenie o stopie bezrobocia” jest roczne, stan na 30.06). Źródła do sprawdzenia: API SDP (sekcja „Wskaźniki”), API DBW, plik XLSX z komunikatu jako zapas; licencja CC BY 4.0 (stopka new.stat.gov.pl). Uwaga: stat.gov.pl przekierowuje na new.stat.gov.pl (migracja portalu). Przed rozpisaniem: dopuścić w sieci sesji api.stat.gov.pl, api-dbw.stat.gov.pl, bdl.stat.gov.pl i zweryfikować adresy, klucz (`X-ClientId`), limity i opóźnienie API po 9:30 – w researchu 8.12 hosty były zablokowane, więc nic z tego nie jest potwierdzone u źródła. Wymaga zmian w `scripts/data` i `.github/workflows` (zgoda właściciela: 8.12). · poczekalnia

## Niedokończone (fale W27–W28)
- W27-D01 – Nowe wskaźniki główne – 5–7 nowych wskaźników (urodzenia, zgony, seniorzy na 100 dzieci, apteki, drogi rowerowe) na mapie, w profilu i w faktach. · niedokończone
- W27-D03 – Trendy z Wikipedii – robot co tydzień sprawdza odsłony Wikipedii i podbija fakty z tematów, o których się mówi (bez Search Console). · niedokończone
- W28-D04 – Propozycje tematów na czasie – robot proponuje do 5 zmiennych z biblioteki GUS pasujących do rosnących tematów; decyduje właściciel. · niedokończone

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
