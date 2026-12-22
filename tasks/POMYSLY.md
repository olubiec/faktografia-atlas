# Pomysły i zadania na później

Jedna lista na wszystko, co nie jest teraz w robocie. Pełne opisy dawnych zadań są w historii git (np. `git log --all -- tasks/`).
Żeby wrócić do pomysłu, rozpisz go na nowo według `tasks/SZABLON.md` jako `tasks/W<fala>-<id>-*.md`.

Status: **pilne** – psuje coś teraz · **gotowe do zlecenia** – warunki spełnione, można rozpisać · **poczekalnia** – czeka na decyzję albo pomiar · **odłożone** – świadomie na później · **wstrzymane** – zatrzymane decyzją właściciela · **niedokończone** – zaczęte w dawnych falach, niezrobione.

## Pilne
- T01b – Reszta W40-T01 „dopasowanie e2e” (część 1 scalona w #777, 14.12). Wzorce `c07` i zakładki poniżej 44 px zrobione 22.12. Zostaje ok. 57 testów e2e czerwonych w częściach 2–4 (każdy pada 3 razy, więc części przekraczają limit 20 minut): `path-s2*`, `picker-scroll`, `search`, `start-library-pick`, `start-odkrycia-panel`, `fix4-picker-zoom`, `consent*`, `fix-pasek`, `s15-mobile` i in. Dla każdego ustalić: stary opis wyglądu czy prawdziwy błąd strony. Chwiejne: `c07-start-style.spec.ts:72` liczy linki przed wczytaniem danych, `profile-mobile.spec.ts:115` mierzy powiększenie w trakcie ruchu kamery. Niezrobione też: axe `label-content-name-mismatch` i pasek zgody na telefonie. Zgoda właściciela z 14.12: wolno dopasować testy opisujące stary wygląd; testów, które pokazują prawdziwy błąd, nie osłabiamy. · pilne

## Gotowe do zlecenia
- POR1 – `/porownaj` bez `w=` w adresie: dodany albo usunięty wskaźnik znika po odświeżeniu, bo `cleanupLegacyStorage` przy starcie kasuje zapisaną listę. Naprawa: zmianę listy zapisywać w adresie (`useCompareList.ts`), tak jak przy linku z panelu odkryć. · gotowe do zlecenia
- P03 – Strażnik TBT strony startowej – e2e z procesorem spowolnionym 4×: suma długich zadań na `/` do 6 s ≤ 200 ms, zero żądań `available.json` (W39-P01 i P02 są scalone). · gotowe do zlecenia
- W41-S08 – Blok „Na czasie” na hubach + „Kiedy GUS poda nowe dane?”: na `/ranking`, `/zestawienia` i `/nowe-dane` 3–5 linków do rankingów gorących tematów (`hotTopics`), z prawdziwą datą `lastmod` huba; na rankingu w sekcji pytań „Kiedy GUS poda nowe dane?” z datą z kalendarza rocznego GUS (tylko gdy jest zapowiedź na 60 dni). Pliki: `ranking-template.ts`, `list-page.ts`, `build-pages.mjs`. · gotowe do zlecenia
- W41-S09 – Szczyty dokładniej niż grupa: pole `indicators` w `CalendarPeak` (np. Dzień Ziemi → tylko lesistość i odpady). Pliki: `src/core/facts/calendar.ts`, `config/facts.json`, `src/core/seo/hot-pages.ts`. · gotowe do zlecenia
- W41-S10 – Premiera tego samego dnia: po „Fetch premieres” z nowym rokiem danych od razu budowa i IndexNow stron tematu. Wymaga zmiany workflow – zgoda w zadaniu. · gotowe do zlecenia
- H11 – Progi wyróżników J (`COMBO` w `src/core/highlights/combos.ts`) i H10 (`QUALITY` w `quality.ts`) przenieść do `config/highlights.json`, żeby właściciel mógł je stroić bez kodu; przy okazji odświeżyć raport `docs/raporty/H02-przeglad-wyroznikow.md` (jest sprzed H06–H10). · gotowe do zlecenia
- S03 – Klikalność z Search Console – po 10.01.2027 (4 tygodnie po W39-S01) porównać CTR stron rankingów przed i po w raporcie `seo-weekly`; gdy rośnie, ten sam wzór opisu („Najwięcej: …”) dla stron miejsc i zestawień. · gotowe do zlecenia po 10.01.2027

## Nowe wskaźniki i dane
- INF – Inflacja w województwach. Szkic był na gałęzi `claude/inflacja-wojewodztwa` (commity c9fb7ec6 i 3f3cef83, 15.12.2026; gałąź usunięta 22.12, commity dostępne jeszcze przez jakiś czas tylko na GitHubie). Co zrobił: 4 wskaźniki inflacji rocznej z BDL tylko dla województw – ogółem (zmienna 217230), żywność (217231), mieszkanie i energia (217234), transport (217236), `minLevel: "woj"` i `valueOffset: -100` (indeks „rok poprzedni = 100” → zmiana w %); ranking tylko województw (bez stron powiatów i gmin), potoczne tytuły rankingów, objaśnienia 4 wskaźników, legenda łącząca pustą klasę przy remisach, kontrakt danych dopuszczający wartości ujemne. Dane posłużyły do mapy w rolce K1 (15.12). Dlaczego nie scalone: autor sam napisał „szkic, nie do scalenia w tej postaci” – wpisywał wskaźniki na listę główną (`config/indicators.json`), więc zmieniał 13 istniejących testów (20 → 24 wskaźniki, 380 → 384 rankingi), a pliki `public/data/values/inflation*.json` i profile były wpisane ręcznie, nie przez robota. Do decyzji właściciela: inflacja jako zmienne z biblioteki GUS (bez zmiany listy głównej) albo jako wskaźniki główne ze zgodą na zmianę testów; dane zawsze z robota. · poczekalnia
- W27-D01 – Nowe wskaźniki główne – 5–7 nowych wskaźników (urodzenia, zgony, seniorzy na 100 dzieci, apteki, drogi rowerowe) na mapie, w profilu i w faktach. · niedokończone
- W27-D03 – Trendy z Wikipedii – robot co tydzień sprawdza dzienne odsłony polskiej Wikipedii dla haseł tematów (Wikimedia REST API, bez klucza) i podbija fakty z tematów, o których się mówi. Google Trends nie ma stabilnego publicznego API. Dokumentacji Wikimedia nie udało się otworzyć z sesji – NIEPOTWIERDZONE. · niedokończone
- W28-D04 – Propozycje tematów na czasie – robot proponuje do 5 zmiennych z biblioteki GUS pasujących do rosnących tematów; decyduje właściciel. · niedokończone

## Szybkość (pomiar PageSpeed 13.12.2026)
Telefon 94 (TBT 300 ms), komputer 76 (TBT 570 ms). Strony statyczne są lekkie; problem to `/` i `/mapa`.
- P04 – Mapa `/mapa` bez długich zadań – TBT ok. 2,5 s (start deck.gl i MapLibre ok. 1,3 s, rejestr biblioteki ok. 365 ms). Najpierw raport (co da się odłożyć: rejestr przy otwarciu „Wybierz dane”, `DataMenu` leniwie, warstwy po pierwszej klatce), potem zadania. Dotyka plików ekranu – prompt musi je wymienić. · poczekalnia
- P05 – Rejestr biblioteki taniej – `buildRegistry` na 3745 zmiennych: kilkaset ms na telefonie. Opcja A: robot zapisuje gotowe nazwy w `available.json` (zmiana `scripts/data` – decyzja właściciela). Opcja B: Web Worker. · poczekalnia
- P06 – Lżejszy CSS stron statycznych – strony z `scripts/seo` ładują cały CSS aplikacji (70 KB) i blokujący `theme-init.js`. Osobny mały arkusz albo krytyczny CSS w `<head>`. Zmiana konfiguracji Vite/Tailwind – decyzja właściciela. · poczekalnia

## Dokumentacja
- QU17 – PRODUKT.md po zmianach z listopada i grudnia – opisać w PRODUKT stan biblioteki, rankingów, stron statycznych i wyróżników (dziś opisane w `docs/SEO.md` i `docs/CIEKAWOSTKI.md`). · poczekalnia

## Etap B: widoki i druga mapa (odłożone 21.11.2026)
- B08 – Przełącznik widoków i Ranking – zakładki nad mapą, widok Ranking zamiast osobnej strony. · odłożone
- B09 – Widok Wykres – linia lat dla miejsca z medianą poziomu. · odłożone
- B10 – Widok Tabela – wszystkie miejsca poziomu z szukaniem i sortowaniem. · odłożone
- B11 – Druga mapa (komputer) – dwa wskaźniki obok siebie ze wspólną kamerą i rokiem. · odłożone
- B12 – Druga mapa na telefonie – mapy jedna pod drugą. · odłożone
- B15 – Odbiór etapu B – testy ścieżek S4/S7/S8 i pomiar liczby kliknięć. · odłożone
- U03b – Przegląd serwisów z danymi na żywo (3 wzorce, 3 błędy). · odłożone
- U11b – Zbieranie wyborów do „popularnych” – po zgodzie zliczać wybierane wskaźniki. · odłożone

## Pobierz i udostępnij (wstrzymane 20.11.2026 – decyzja: nie tracić na to czasu)
- QU01 – Badanie przełączania kart w oknie udostępniania. · wstrzymane
- QU02 – Każdy rodzaj karty raz. · wstrzymane
- QU10 – Poprawne przełączanie stron w oknie udostępniania. · wstrzymane
- QU21 – Karty w wysokiej rozdzielczości (eksport 2×). · wstrzymane
- QC917 – Okno eksportu jako edytor zestawu. · wstrzymane
- QC918 – Kontekst miejsca otwarcia okna eksportu. · wstrzymane
- QC919 – Eksport na telefonie (390 px, przyciski ≥ 44 px). · wstrzymane
- QC920 – Cała ścieżka eksportu e2e. · wstrzymane

## Mapa: ruch i wydajność (poczekalnia – czeka na pomiar lub zgodę)
- QC405 – Kafelki falą i przelewanie kolorów (czeka na zgodę D4). · poczekalnia
- QC406 – Strażnik reduced-motion dla animacji mapy. · poczekalnia
- QC303 – Obrys w szwie testowym – e2e, że obrys gaśnie po oddaleniu i wraca po przybliżeniu. · poczekalnia
- QC611 – Budżety szybkości biblioteki (`available.json` ≤ 100 KB po kompresji). · poczekalnia
- PM13 – Miejscowości doczytują się dopiero po zatrzymaniu kamery. · poczekalnia
- PM20 – Pomiar płynności „po”, żeby zdecydować o PM14. · poczekalnia
- PM14 – Tryb oszczędny na słabych telefonach (tylko jeśli PM20 pokaże potrzebę). · poczekalnia
- P02 – Tryb ciemny mapy i warstw. · poczekalnia

## Inne (poczekalnia)
- O11 – Obrazek OG strony miejsca z kartą wyróżnika (czeka na zdjęcie wstrzymania udostępniania). · poczekalnia
- O12 – Karta po karcie na telefonie (najpierw pomiar, czy ludzie klikają karty). · poczekalnia
- QC502 – Zapis „Moich wskaźników” – brakujący test prywatności. · poczekalnia
- QU13 – Przesuwany wykres lat zsynchronizowany z mapą. · poczekalnia
- P07 – Skróty klawiszowe mapy i profilu. · poczekalnia
- P4-C – Arkusz profilu z 3 punktami zatrzymania (nie zasłania mapy). · poczekalnia
