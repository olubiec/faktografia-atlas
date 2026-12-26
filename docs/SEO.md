# SEO – strategia, wdrożenie, utrzymanie (v2 · 13.12.2026; v1.1: 02.12.2026; v1: 22.11.2026)

Dokument dla właściciela i dla sesji Claude, jedno źródło prawdy o SEO. Automaty i Twoja rutyna: §9 (dawny `SEO-AUTOMAT.md`). Wyróżniki miejsc: `docs/CIEKAWOSTKI.md` (część C).
**Zmiana v2:** plan zbudowany na danych z Search Console (28 dni do 13.12.2026) i na badaniu: czterech agentów sprawdziło stan kodu, wyszukiwarki i AI, pytania ludzi z konkurencją oraz nasze dane GUS. Fale S-1…S-5 (W25, W35–W38) są zrobione. Nowe fale to S-6…S-9 (§4).

## 1. Gdzie jesteśmy (Search Console, 28 dni do 13.12.2026)

| Miara | Wartość | Co znaczy |
|---|---|---|
| Wyświetlenia / kliknięcia | 4,68 tys. / 54 | ruch rośnie od 30.11; pik ok. 1,7 tys. wyświetleń 11.12 |
| Średni CTR | 1,2% | pokazujemy się, ale ludzie nie klikają |
| Średnia pozycja | 11,4 | zwykle tuż za 1. stroną wyników; przejście na miejsca 3–5 daje kilka razy więcej kliknięć |
| Funkcje AI Google (Przegląd od AI, Tryb AI) | 767 wyświetleń / 15 kliknięć | AI już nas cytuje; to 16% wyświetleń i 28% kliknięć |
| Strona nr 1 | `/ranking/przecietna-pow-uzytkowa-mieszkania-na-osobe/wojewodztwa`: 1770 wyświetleń, 16 kliknięć | jedna strona daje ok. 38% wyświetleń |
| Zapytania | długie pytania: „w którym województwie według gus-u przeciętna powierzchnia użytkowa mieszkania jest największa?” (243 wyświetlenia), „gus stopa bezrobocia powiaty” | pytanie o **mieszkanie**; nasza strona mówi o powierzchni **na osobę** (inny wskaźnik GUS) |
| Indeks (z kodu) | 477 adresów w mapie strony: 396 miejsc, 41 rankingów, 34 tematy i zestawienia, 6 stałych | 2413 stron gmin, 340 rankingów gmin w województwach i 608 dalszych stron zestawień ma `noindex` |

### 1a. Aktualizacja 14.12.2026 (raport tygodniowy #778, 5–11.12 vs 28.11–4.12)

| Miara | Ten tydzień | Poprzedni |
|---|---|---|
| Kliknięcia | 31 | 22 |
| Wyświetlenia | 3359 | 1313 |
| Średnia pozycja | 10,2 | 14,6 |

- Strona nr 1 (ranking powierzchni **na osobę**, województwa) jest na pozycji 4,8, ale CTR to 0,9%: pytanie dotyczy powierzchni **mieszkania** (60572). Ranking 60572 → W41-S11.
- Strony miast są pytane o podstawy: „<miasto> liczba mieszkańców”, „<miasto> jaki powiat”, „<miasto> województwo” (pozycje 35–95). Opis zaczynał się od faktu niezwiązanego z pytaniem → D19, W40-S03.
- „bezrobocie w województwach” – pozycja 52, choć ranking istnieje (tytuł urzędowy „Stopa bezrobocia rejestrowanego”) → W40-S10.
- Indeks (Search Console, 14.12): 281 stron z `noindex` – celowo (gminy D7/D10, dalsze strony list); 114 „wykryta – niezindeksowana” (młoda domena, mało linków z zewnątrz).
- Bing Webmaster Tools (14.12): 3 wyświetlenia, 0 cytowań w Copilocie; Bing nie znał mapy strony – właściciel dodał `sitemap.xml` ręcznie 14.12. Słabe linki przychodzące (zalecenie Bing).
- Raport tygodniowy nie powstawał 30.11 i 7.12 (przekroczony limit 15 min) – naprawione w W40-S09 (#779).

**Wnioski:**
1. **Ludzie i asystenci AI pytają pełnymi zdaniami** „w którym województwie / gdzie najwięcej / według GUS”. Wygrywa strona, która w pierwszym zdaniu podaje liczbę, jednostkę, rok i źródło. Nasze opisy dziś tego nie robią: pierwszy wariant z liderem jest za długi i odpada, więc Google pokazuje „Miejsca, wartości i mediana”.
2. **Działają rankingi, a nie strony miejsc.** Strony powiatów nie linkują do rankingów. 214 z 380 stron powiatów i miast ma tytuł z szablonu „– ludność, bezrobocie, dochody (2025)”.
3. **Pokrywamy tylko 20 wskaźników.** Najczęstsze zapytanie (powierzchnia 1 mieszkania, BDL 60572) jest w naszej bibliotece, ale nie ma strony rankingu.

## 2. Jak wybierają źródła wyszukiwarki i AI (badanie 13.12.2026)

> Uwaga o weryfikacji (`docs/ARCHITEKTURA.md` §4): sieć sesji nie wpuszczała na strony Google, Bing i OpenAI. Twierdzenia pochodzą ze streszczeń wyszukiwarki i są **NIEPOTWIERDZONE**. Wnioski niżej są zgodne z obecną praktyką projektu, więc nie wymagają zmiany decyzji. Przed decyzją opartą na jednej konkretnej liczbie trzeba otworzyć źródło.

- **Google: zwykłe wyniki.**
  - Strony z szablonu nie są zakazane. Karane jest „masowe tworzenie treści” bez wartości (scaled content abuse; aktualizacje 2024–2026). Granica: unikalne liczby i porównania na każdej stronie albo cienki szablon. Słabe strony mogą obniżyć ocenę **całej** witryny.
  - Google często przepisuje tytuły i opisy. Bierze wtedy pierwsze zdanie strony, więc ono musi być odpowiedzią.
  - Rozszerzone wyniki FAQ zniknęły (maj 2026), znaczniki FAQ nic nie dają. `Dataset` działa tylko w Dataset Search. `BreadcrumbList` warto mieć dalej.
  - `lastmod` w mapie strony liczy się tylko wtedy, gdy jest uczciwy, czyli zmienia się przy zmianie danych.
- **Google: Przegląd od AI i Tryb AI.** Rozbijają pytanie na wiele zapytań cząstkowych (query fan-out). Cytują fragmenty stron zaindeksowanych, a duża część cytowań pochodzi spoza pierwszej dziesiątki. Strona ma więc odpowiadać także na pytania poboczne: „najmniej”, „średnio w Polsce”, „jak się zmieniło”, „co to znaczy”. Oficjalnie: optymalizacja pod AI to „wciąż SEO”, `llms.txt` nie jest potrzebny.
- **Bing i Copilot:** IndexNow (już mamy) i raport „AI Performance” w Bing Webmaster Tools. Pokazuje, które strony cytuje Copilot i na jakie zapytania.
- **ChatGPT, Perplexity, Claude:**
  - Mają własne roboty wyszukiwania (OAI-SearchBot, PerplexityBot, Claude-SearchBot). U nas są wpuszczone przez `User-agent: *` (D5).
  - Najczęściej cytują strony ze statystyką, źródłem i datą (badanie GEO: ok. +40% widoczności po dodaniu liczb i źródeł) oraz media. Wzmianki w mediach to większość cytowań, więc **linki i wzmianki (§6) są dźwignią także dla AI**.
- **Wzór „odpowiedzi do cytowania”** (obowiązuje od v2, D11):
  - zdanie „Według GUS (Bank Danych Lokalnych, 2025) największą przeciętną powierzchnię użytkową mieszkania na osobę ma województwo mazowieckie: 35,1 m²”,
  - pod nim tabela HTML,
  - mapa SVG z opisowym `alt`,
  - data danych i link do źródła.

## 3. Luka: gdzie możemy wygrać (ludzie, konkurencja, nasze dane)

Konkurencja w wynikach:
- **stat.gov.pl i BDL:** autorytet, ale tabele do wyklikania i PDF-y. W wynikach wiszą PDF-y urzędów statystycznych z lat 2007–2018.
- **Portale** (money.pl, bankier, forsal, kb.pl, infor): top 5–10 w galerii, często stare. Na „wynagrodzenia w powiatach” wciąż jest tekst z 2018 r.
- **polskawliczbach.pl:** strony miejsc i rankingi głównie dla miast, z reklamami (strony nie otworzyliśmy, host zablokowany).
- **Wspólnota, „Rzeczpospolita”:** rankingi w PDF albo za paywallem.

Nikt nie daje naraz pełnej, aktualnej listy wszystkich jednostek, mapy, roku, źródła i odpowiedzi w pierwszym zdaniu. To jest nasza przewaga.

| Obszar (przykładowe pytania) | Popyt (szacunek) | Konkurencja | Nasze dane | Priorytet |
|---|---|---|---|---|
| Mieszkania: „w którym województwie największa powierzchnia mieszkania”, „mieszkania oddane”, „cena 1 m² powiat” | wysoki, potwierdzony w GSC | stare PDF-y | 60573 (główny), **60572 i 475703 w bibliotece**, oddane 747060; mediana ceny 1 m² jest w BDL dla powiatów, ale nie ma jej w naszym spisie | **1** |
| Zamożność: „najbogatsze / najbiedniejsze gminy”, „dochody gminy na mieszkańca” | wysoki, co roku (lipiec: Wspólnota) | portale top 10, PDF | dochody i wydatki (główne), **PIT na mieszkańca 149128** (biblioteka) | **1** |
| Bezrobocie i zarobki: „bezrobocie w powiatach”, „gdzie zarabia się najwięcej” | wysoki, co miesiąc | portale, stare teksty | stopa bezrobocia i wynagrodzenie (główne, tylko woj/pow); dla gmin GUS ich nie podaje → strona-wyjaśnienie | **1** |
| Wyludnianie: „najszybciej wyludniające się miasta / gminy” | wysoki (lato) | polskawliczbach (miasta), Wspólnota PDF | ludność 1995–2025, **zmiana ludności 458603** | **2** |
| Urodzenia, wiek: „gdzie rodzi się najwięcej dzieci”, „najstarsze miasto” | średni–wysoki (styczeń, maj) | portale | przyrost, mediana wieku, 65+ (główne), **urodzenia 450540** | 2 |
| Pytania szkolne o województwa („według GUS”) | średni, cały rok szkolny | PDF-y, podręczniki | 16 województw × wszystkie wskaźniki | 2 |
| Usługi: apteki, przychodnie, żłobki, przedszkola | średni | słaba | **60583, 395397, 410641**, przedszkola (główny) | 3 |
| Środowisko: lesistość, odpady, drogi rowerowe | średni | słaba | lesistość (główny), **475803, 288082** | 3 |
| Poza BDL (smog, przestępczość w gminach, zadłużenie, egzaminy) | wysoki | – | nie mamy (GIOŚ, MF, CKE); przestępczość tylko woj/pow i 2025 | nie teraz |

Biblioteka: 3745 zmiennych, w tym 969 z danymi dla gmin i ostatnim rokiem ≥ 2023. Żywe serie gminne mają medianę 24 lat. Pełna lista 25 wskaźników do obsługi SEO jest w §4, fala S-7.

## 3a. Decyzje

D1–D10 obowiązują dalej. D11–D17 są nowe w v2: domyślnie przyjęte, a te oznaczone „decyzja właściciela” czekają na zgodę.

| # | Decyzja | Domyślnie | Dlaczego |
|---|---|---|---|
| D1 | Domena główna | **faktografia.eu – potwierdzone przez właściciela 22.11.2026** (`.pl` zajęta przez kogoś innego); `www` → przekierowanie 301 | jeden adres = jedna siła strony. Nigdzie (kod, karty, materiały) nie podajemy `faktografia.pl`. |
| D2 | Adresy miejsc | `/wojewodztwo/<nazwa>`, `/powiat/<nazwa>`, `/gmina/<nazwa>` (polskie litery → ASCII); przy powtórzeniu nazwy dopisek rodzaju (`-miasto`, `-gmina-wiejska`) i powiatu | czytelne, stałe; 226 nazw gmin i 10 nazw powiatów się powtarza |
| D3 | Strony miejscowości (54 tys.) | **nie robimy** | brak własnych danych = dokładnie typ stron karany od 2024 r. Nazwy miejscowości wypisujemy na stronie gminy. |
| D4 | Strony miejsc są statyczne (HTML generowany przy budowie), lekkie, bez mapy WebGL; przycisk „Otwórz na mapie” → `/mapa?u=…` | tak | szybkość, czytelność dla robotów AI, brak zmian w ekranach mapy |
| D5 | Roboty AI (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended) | **wpuszczamy** | projekt niekomercyjny, dane CC BY; cytowanie w AI to zasięg |
| D6 | `/mapa?u=…` | adres kanoniczny = strona miejsca | parametry nie tworzą duplikatów |
| D7 | Kolejność | woj. + powiaty + rankingi (≈ 460 stron) → 4–6 tygodni obserwacji w Search Console → gminy (2479) | bezpieczne tempo, wczesne wykrycie problemów |
| D8 | Tekst na stronach | wyłącznie stałe szablony zdań + liczby z `public/data`; **zero tekstu z AI** | zgodne z AGENTS.md i z polityką Google |
| D9 | Stopka | 7. link „Miejsca” → `/miejsca` (spis województw, powiatów, rankingów); PRODUKT §3.1 mówi „ok. 6” | bez tego strony miejsc nie mają linków z całego serwisu |
| D10 | Treść stron miejsc i gminy w indeksie | tytuł, opis, sekcja „Co wyróżnia…” i linki z wyróżników (`docs/CIEKAWOSTKI.md` część C); gminy do indeksu **partiami** po H04 i ≥ 4 tygodniach obserwacji: najpierw gminy > 10 tys. mieszkańców (z ≥ 6 wyróżnikami), potem kolejne progi – **przyjęte 02.12.2026** (CIEKAWOSTKI §C11.6) | unikalna treść na każdej stronie to obrona przed karą za masową treść; D7 zostaje warunkiem (powiaty zaindeksowane) |
| D11 | Każda strona indeksowana zaczyna się od odpowiedzi | Pierwsze zdanie i opis (meta description) to liczba, jednostka, rok i „GUS”. Tytuł zgodny z H1. | Google bierze to zdanie do wyniku, a AI do cytatu (§2). |
| D12 | Pytania poboczne na tej samej stronie, nie na nowych | Ranking ma sekcję „Pytania i odpowiedzi” (największa, najmniejsza, średnio w Polsce, zmiana od 2015, co znaczy wskaźnik), liczoną z danych, bez znaczników FAQ. **Bez osobnych stron „/pytanie/…”.** | Jedna mocna strona zamiast wielu cienkich (kara za masową treść). Odpowiada na zapytania cząstkowe AI. |
| D13 | Więcej wskaźników z rankingiem: **zatwierdzone przez właściciela 13.12.2026** | 9 zmiennych z biblioteki dostaje strony rankingów (woj, pow, gmi): 60572, 149128, 458603, 450540, 60583, 475803, 288082, 410641, 395397. Lista w `config/seo.json`, wartości pobiera robot. | Popyt z GSC i badania. Dane są w BDL. Bez zmiany mapy i profilu. |
| D14 | Zestawienia zmian w czasie | „Najszybciej wyludniające się / rosnące gminy i powiaty 2015–2025” i podobne, z serii, które już mamy. | Popyt co roku, a konkurencja ma tylko miasta. |
| D15 | Strony-wyjaśnienia wskaźników `/wskaznik/<slug>` | Jedna strona na wskaźnik z rankingiem: definicja GUS, „dlaczego nie ma dla gmin” (bezrobocie, wynagrodzenia), jak liczyć, linki do rankingów. | Pytania szkolne i pytania AI „co to jest…”. Unikalna treść, nie powtarza rankingu. |
| D16 | Dane do pobrania i osadzenia | Na każdym rankingu CSV (CC BY 4.0) i PNG mapy z podpisem „faktografia.eu”, kod do osadzenia (`<img>` z linkiem). `Dataset.distribution` wskazuje CSV. | Dziennikarze i nauczyciele biorą dane z linkiem; to magnes na wzmianki (§6). |
| D17 | Nowe źródła spoza obecnego spisu: **zatwierdzone przez właściciela 13.12.2026** (najpierw sprawdzenie źródeł) | Mediana ceny 1 m² mieszkań (BDL, powiaty) i miesięczne bezrobocie w powiatach (komunikaty GUS). Najpierw sprawdzenie w BDL i stat.gov.pl, potem robot. | Ceny mieszkań to temat o największym popycie bez dobrej odpowiedzi. Miesięczne dane dają świeżość. |
| D18 | Automat „na czasie” (decyzja właściciela 13.12.2026) | Indeksowanie i pozycjonowanie idą za kalendarzem: premiery GUS (wyszły w ostatnich 7 dniach), zapowiedzi z **Kalendarza rocznego GUS** (`stat.gov.pl/kalendarz-roczny`, daty na cały rok, sprawdzone 13.12.2026; POTWIERDZONE), coroczne szczyty popytu (Dzień Ziemi, PIT, matury, wakacje, Wszystkich Świętych…) i tematy rosnące w Search Console. Strony takiego tematu dostają do 5 z 10 miejsc na liście dnia i w IndexNow **do 4 tygodni przed szczytem**. Na stronach-hubach pojawia się blok „Na czasie”, a ranking odpowiada na pytanie „kiedy nowe dane GUS”. Bez sztucznego odświeżania dat: `lastmod` zmienia się tylko przy nowych liczbach. | Google potrzebuje tygodni na ponowne odczytanie strony. Kto zgłosi ją przed szczytem, jest w wynikach, gdy ludzie zaczynają pytać. |
| D19 | Strony miast i powiatów: najpierw podstawy (decyzja właściciela 14.12.2026, dane z #778) | Tytuł „<Nazwa> – <N> tys. mieszkańców, woj. <x> (GUS <rok>)”, opis: liczba mieszkańców, status (miasto na prawach powiatu / powiat w woj.), potem najmocniejszy wyróżnik jednostki. Rankingi: potoczna nazwa tematu bez skrótów, rok i „GUS” w tytule (slugi bez zmian). Zmienia kierunek W40-S03 (tytuł z faktu). | Ludzie pytają o liczbę mieszkańców i przynależność; spełnia D11, drugim zdaniem zostaje wyróżnik (brak masowej treści z szablonu). |
| D20 | Pakiet 1 (decyzja właściciela 23.12.2026) | Strona główna: opisowy tytuł i stałe linki do rankingów, zestawień i 16 województw. Rankingi mieszkań: na górze różnica „całe mieszkanie / na osobę” i link do drugiego. Pytania potocznym językiem. Średnia dla Polski tam, gdzie da się ją rzetelnie policzyć (na razie dwa rankingi mieszkań). Opis miejsca: płaca, bezrobocie, zmiana ludności, mieszkania. | W grudniu 2026 jedno pytanie o powierzchnię mieszkania dało większość wyświetleń, a `/` nie linkowała żadnej strony statycznej. Średnią liczymy z ludności i metrażu 16 województw; dla 2025 r. daje 75,7 m², tyle co GUS. Inne wskaźniki czekają na wartość krajową z BDL. |
| D21 | Pakiet 2, wygląd i góra stron (decyzja właściciela 23.12.2026) | Strona powiatu, miasta i województwa zaczyna się od ludności, średniej pensji, bezrobocia i nowych mieszkań z miejscem w kraju; ciekawostki na końcu kart. Pierwsze zdanie rankingu od razu mówi, kto ma najwięcej i kto najmniej. Ranking powiatów ma filtr (województwo, nazwa). Każdy indeksowany ranking ma własny obrazek. Jedno menu i stopka na wszystkich stronach statycznych. | Ludzie pytają o podstawy, a strony zaczynały się od autobusów i krzewów. Filtr działa bez aplikacji; pełna tabela zostaje w HTML. |
| D22 | Automat bez czekania (decyzja właściciela 23.12.2026) | Strony „Nowe dane GUS” publikują się same, w tym samym PR co dane (scala go „Merge data” po zielonym CI). `news-guard.ts` wstrzymuje podejrzane: mniej niż 90% jednostek z danymi albo połowa miejsc zmieniona o ponad 35%. Publikacja GUS o temacie wskaźnika też czyni go gorącym na 7 dni. Szczyty popytu mają dokładne wskaźniki. Temat rośnie od 40 wyświetleń tygodniowo i przyrostu o 15 (było 100). | Od sierpnia nie powstała żadna strona „Nowe dane”, a progu 100 nie przekraczał żaden temat. Na danych z 10 lat strażnik zatrzymałby tylko noclegi z 2020 i 2022 r. (pandemia). |
| D23 | Pakiet 3, nowe dane (decyzja właściciela 23.12.2026) | Bezrobocie co miesiąc: `/bezrobocie/powiaty` i `/bezrobocie/wojewodztwa` (stały adres, zmiana w miesiąc i w rok), a najnowszy miesiąc jest też we wstępie stron powiatów. Siedem nowych rankingów z D13: 149128, 458603, 450540, 60583, 475803, 288082, 410641 (województwa i powiaty). **395397 (przychodnie) odpada:** GUS podaje ją w pełnych liczbach, 16 województw ma tylko 3 różne wyniki. | PIT na mieszkańca liczymy od 2025 r. (`seriesFrom`), bo nowa ustawa (Dz.U. 2024 poz. 1572) zmieniła zasady i kwoty podskoczyły ponad dwukrotnie. |
| D24 | Strony, które dają odpowiedź o moim miejscu (decyzja właściciela 24.12.2026) | **Rankingi powiatów i gmin:** pole „Znajdź swoją gminę / swój powiat” (wartość, miejsce w kraju i w województwie, porównanie z typową jednostką), skala najmniej–typowo–najwięcej, „Jak to się zmieniało” od 2015 r., tabela województw, zmiana pod wartością w tabeli. Długa tabela stoi na końcu, tabela 16 województw – pod mapą. **Zestawienia:** objaśnienie wskaźnika, wyszukiwarka i lider każdego województwa. **Tematy:** najpierw liczby, przy każdym wskaźniku typowy powiat w 2015 r. i teraz. **Strony miejsc:** typowa jednostka pod każdą wartością, gminy powiatu i powiaty województwa obok siebie, wstęp gminy od budżetu, mieszkań i bezrobotnych. Linki ze strony miejsca otwierają ranking z tym miejscem (`#m-<TERYT>`). | Ranking gmin w Polsce pokazuje 100 pierwszych i 100 ostatnich, więc zwykła gmina nie widziała tam siebie. Nie powstają nowe adresy (§5a), a całość to stałe zdania i liczby z danych (D8). Plik wyszukiwarki `miejsca.json` (do 280 KB) wczytuje się dopiero po dotknięciu pola. |
| D25 | Pakiet 4: mapy i tabele do pobrania, próg dla gmin (decyzja właściciela 24.12.2026) | **Pobieranie (D16):** każdy ranking i bezrobocie miesięczne ma `dane.csv` (wszystkie jednostki, lata od 2015), rankingi województw i powiatów mają `mapa.png` i `mapa.svg`, gotowy podpis i kod do osadzenia. `/mapy-do-pobrania` zbiera wszystkie mapy. `Dataset.distribution` wskazuje CSV, a szkic do redakcji linkuje do pobierania. **Gminy (D7, D10):** `indexGminy` przyjmuje też próg `{ "minPopulation": 10000, "minHighlights": 6 }`, który wpuszcza partię gmin i ogólnopolskie rankingi gmin. **Dziś jest `false`.** Lista dnia mówi, kiedy ≥ 80% stron powiatów jest w Google; włącza właściciel. | Szkoły i redakcje biorą gotowy plik z podpisem, a osadzona mapa daje link. Młoda domena nie dostaje kilkuset stron naraz, zanim Google przyjmie powiaty. Eksport w aplikacji zostaje wstrzymany (PRODUKT §4b): tu są tylko zwykłe pliki przy stronach statycznych. |
| D26 | Pierwsza partia gmin w Google (decyzja właściciela 26.12.2026) | `indexGminy` = `{ "minPopulation": 10000, "minHighlights": 6 }`: 805 gmin i 17 ogólnopolskich rankingów gmin. **Tytuł gminy** zaczyna się od ludności i powiatu, jak u powiatów (D19): „Gmina Goleniów – 37 tys. mieszkańców, pow. goleniowski (GUS 2025)”; gmina miejska samą nazwą („Szczytno – …”). Tytuł z faktu (H04) zostaje zapasem. **Robot listy dnia** pyta Google 20 adresami naraz, najpierw o resztę serwisu, potem o gminy, i osobno podaje, ile gmin jest w Google. Następna partia: gdy będzie to ≥ 80%, decyduje właściciel. | 26.12 w Google było 291 z 359 sprawdzonych stron powiatów i miast (81%), czyli warunek D7. Tytuły gmin mówiły o wskaźnikach, których nikt nie szuka („udział mieszkańców miast −6,2 pkt proc.”). Robot w 8 minut sprawdzał tylko 380 z 496 adresów, więc rankingów i tematów nie sprawdzał wcale. |

## 4. Plan (fale)

Stan 22.12.2026: **S-6 zrobiona** (W39–W40 scalone 13–15.12, oprócz W41-S08). **S-7 w toku:** ranking 60572 (powierzchnia 1 mieszkania, W41-S11) zrobiony; 7 dalszych zmiennych D13 zrobione (D23, strony po pierwszym nocnym pobraniu); D14 i D15 – do rozpisania. S-8 i S-9 nie zaczęte.

| Fala | Zadania | Cel | Warunek startu |
|---|---|---|---|
| **S-6 „Odpowiedź w pierwszym zdaniu” + „Na czasie”** | W39-S01 opis rankingu z liderem · W40-S02 pytania i odpowiedzi na rankingu (D12) · W40-S03 tytuły i opisy miejsc: najpierw liczba mieszkańców i województwo (D19) · W40-S09 naprawa raportu tygodniowego (#779) · W40-S10 tytuły rankingów słowami z wyszukiwarki (D19) · W40-S04 linki ze stron miejsc do rankingów · W40-S05 lista dnia i IndexNow: gorące najpierw (D18) · W40-S06 zapowiedzi z kalendarza rocznego GUS · W40-S07 kalendarz popytu (20 dat) · W41-S08 blok „Na czasie” i „kiedy nowe dane” (POMYSLY) | CTR 1,2% → ≥ 3%, pozycja 11 → ≤ 8 na stronach rankingów | od razu (W39), W40 po scaleniu W39 |
| **S-7 „Więcej tematów z popytem”** | rankingi 9 zmiennych z biblioteki (D13, najpierw 60572 – powierzchnia 1 mieszkania: W41-S11) · zestawienia zmian (D14) · 20 stron-wyjaśnień (D15) | nowe zapytania: mieszkania, zamożność (PIT), wyludnianie, urodzenia, usługi | D13 zatwierdzone 13.12.2026 |
| **S-8 „Magnes na linki”** | CSV + PNG mapy + kod do osadzenia (D16) · obrazek OG z mapą dla rankingów · coroczny raport „Polska lokalna 2025 w 20 mapach” (jedna strona) | wzmianki w mediach lokalnych, edukacji i AI | po S-6 |
| **S-9 „Świeżość i głębia”** | gminy do indeksu partiami (D10: najpierw > 10 tys. mieszkańców) · mediana ceny 1 m² w powiatach i miesięczne bezrobocie (D17) · kalendarz publikacji GUS → strona aktualizowana w dniu danych | długi ogon „gmina + wskaźnik”, świeże tematy z newsów | gminy: raport indeksowania powiatów ≥ 80% (D7); D17 zatwierdzone 13.12.2026 |

Wskaźniki do pełnej obsługi (ranking woj/pow/gmi, pytania, wyjaśnienie). Kolejność według popytu:
- **ludność**, wynagrodzenie, bezrobocie, gęstość, **zmiana ludności (B)**, **powierzchnia 1 mieszkania (B)**, powierzchnia na osobę, mieszkania oddane, dochody gminy, **PIT na mieszkańca (B)**, wydatki gminy, przyrost naturalny, **urodzenia (B)**, saldo migracji, mediana wieku, 65+, firmy REGON, lesistość, kanalizacja, samochody, **ludność na aptekę (B)**, **odpady (B)**, **drogi rowerowe (B)**, **żłobki (B)**, przedszkola.
- (B) = dziś tylko w bibliotece (D13). Dla wskaźników bez danych gminnych strony gmin pokazują wartość powiatu i to wyjaśniają.

## 5. Automatyzacja

Działa (W25, W35): mapa strony do Search Console po wdrożeniu, IndexNow codziennie (zmienione adresy), strażnik produkcji, raport tygodniowy, lista dnia, sygnały GSC → fakty.

Dochodzi w v2:
- **Raport tygodniowy z CTR i pozycją na typ strony** (ranking, miejsce, zestawienie) oraz z listą „zapytania na pozycjach 5–20 z ≥ 50 wyświetleniami”. To lista pytań, na które strona ma odpowiedzieć lepiej. Raz w miesiącu sesja Claude zamienia ją na 1–3 zadania (§8).
- **Strażnik odpowiedzi w audycie budowy:** każda strona indeksowana ma w pierwszym akapicie liczbę i rok, a opis 70–160 znaków z liczbą. Błąd = czerwony build. Do tego udział tytułów z szablonu zastępczego ≤ 10%.
- **Robot danych:** wartości zmiennych z listy D13 obok wskaźników głównych; nowe strony powstają przy budowie bez pracy ręcznej. Przy nowym roku danych zmienia się `lastmod` tylko tych stron.
- **Kalendarz GUS** (już jest `scripts/data/gus-calendar.mjs`): w dniu publikacji danych tematu (np. bezrobocie, ludność) zgłoszenie z listą stron do odświeżenia i gotowym zdaniem „nowe dane” do wpisu w mediach społecznościowych.
- **Automat „na czasie” (D18, W40-S05…S07, W41-S08).** Cztery sygnały dają jedną listę gorących tematów:
  - premiera GUS z ostatnich 7 dni (księga kalendarium);
  - zapowiedź z kalendarza rocznego GUS na 21 dni naprzód;
  - coroczny szczyt popytu z `calendarPeaks` na 28 dni naprzód;
  - temat rosnący w Search Console (`trendBoost`).

  Z tej listy korzystają:
  - lista dnia i IndexNow: do 5 z 10 miejsc; odhaczona strona wraca, gdy dostała nowe dane;
  - kolejność faktów (już działa);
  - blok „Na czasie” na `/ranking`, `/zestawienia` i `/nowe-dane`;
  - odpowiedź „Kiedy GUS poda nowe dane?” na rankingu.

  Właściciel dopisuje nowe wydarzenie jedną linią w `config/facts.json`.

- **Pakiet 1 (D20, 23.12.2026) – działa:** stan wszystkich adresów w Google codziennie, tematy z pozycji 3–20, alarm „dużo wyświetleń, mało kliknięć”, raport bez największej strony i z osobną tabelą AI, alarm o skokach, alarm o zaległych danych GUS, szkic do redakcji. Opis: §9.1.

## 5a. Czego nie robimy
- Teksty pisane przez AI na tysiącach stron; „artykuły” generowane automatycznie.
- Strony dla każdej miejscowości lub każdej pary „gmina A vs gmina B” (2479² kombinacji).
- Osobne strony „miejsce × wskaźnik” (`/gmina/x/lesistosc`) – 20 razy więcej cienkich stron; długi ogon zbiera jedna strona miejsca.
- Sztuczne odświeżanie dat, ręczne zgłaszanie adresów w Google co dzień, kupowanie linków, katalogi stron, wymiana linków.
- `llms.txt` i podobne pliki „dla AI” – brak dowodów działania; pomijamy.
- Osobnych stron „/pytanie/…” dla każdego sformułowania pytania (D12); stron „gmina A vs gmina B” dla wszystkich par.
- Znaczników FAQ „dla wyników rozszerzonych” – Google ich już nie pokazuje (§2).

## 6. Wzmianki i linki (największa dźwignia; dla Google i dla AI)

Co dajemy innym (S-8): stały link do rankingu, CSV, PNG mapy z podpisem, gotowe zdanie do zacytowania („Powiat X jest 7. na 380 w Polsce pod względem …, GUS 2025”).

| Kto | Po co mu my | Akcja (właściciel, 1 w miesiącu) |
|---|---|---|
| Portale lokalne i regionalne | piszą „nasz powiat w rankingu”, „bezrobocie w regionie” | w dniu danych GUS: mail do 5–10 redakcji z mapą województwa, linkiem do rankingu i CSV |
| Dziennikarze danych (money.pl, bankier, forsal, oko.press, wartowiedziec) | potrzebują pełnej listy, mapy i źródła | raz na kwartał: jeden wniosek z danych (np. „gdzie mieszka się najciaśniej”) + mapa + CSV |
| Nauczyciele geografii i WOS | zadania „według GUS…”, mapy do lekcji | strona „Dla nauczycieli” z mapami do druku (CC BY); grupy nauczycieli w mediach społecznościowych |
| Samorządy | chwalą się miejscami w rankingach | gotowe zdanie i link „Twoja gmina: 1. w powiecie pod względem …”; bez masowej wysyłki |
| dane.gov.pl | prezentuje aplikacje na danych publicznych | zgłoszenie Faktografii jako aplikacji |
| Wikipedia | – | **nie dodajemy** linków sami (D: zakaz autopromocji); cytują nas media → mogą trafić do przypisów |

## 7. Narzędzia (właściciel)
Stan 22.11.2026 (zgłoszone przez właściciela): Search Console, Bing Webmaster Tools, przekierowanie `www` w Vercel i sekret `GSC_SERVICE_ACCOUNT` – **zrobione**. Pozostaje opcjonalnie Ahrefs Webmaster Tools.

| Narzędzie | Koszt | Po co | Kiedy |
|---|---|---|---|
| **Google Search Console** – usługa typu „Domena” (weryfikacja wpisem TXT w DNS u rejestratora) | 0 zł | jedyne wiarygodne źródło: co Google indeksuje, na jakie zapytania pokazuje, błędy | **teraz** |
| **Bing Webmaster Tools** – import z Search Console | 0 zł | Bing zasila m.in. Copilota i częściowo wyszukiwanie ChatGPT; IndexNow | po GSC |
| Konto usługi Google Cloud z dostępem „tylko odczyt” do Search Console, klucz jako sekret repozytorium `GSC_SERVICE_ACCOUNT` | 0 zł | tygodniowy raport (S12) | przed falą S-4 |
| Ahrefs Webmaster Tools | 0 zł (dla zweryfikowanej strony) | kto do nas linkuje, audyt techniczny | opcjonalnie, po 2–3 miesiącach |
| PostHog (już jest) | – | zachowanie po wejściu; liczy tylko osoby ze zgodą, więc zaniża ruch – **liczby ruchu bierzemy z Search Console** | – |

Klucza konta usługi nigdy nie wklejasz do czatu ani do repo – tylko jako sekret w ustawieniach repozytorium GitHub.
- **Nowe w v2:** w Bing Webmaster Tools otworzyć raport „AI Performance” (cytowania w Copilocie). W Search Console otworzyć raport funkcji AI raz w miesiącu i porównać z raportem tygodniowym.

## 8. Rutyna, mierniki i cele

| Kiedy | Kto | Co |
|---|---|---|
| Co tydzień | właściciel | zgłoszenie „SEO – tydzień”: działać tylko przy czerwonej fladze (5 min, telefon) |
| Co miesiąc | właściciel + Claude | „przeanalizuj raport SEO”: zapytania z pozycji 5–20 → 1–3 zadania; jedna akcja z §6 |
| Po danych GUS | automat + właściciel | strony, mapa strony i IndexNow same; właściciel: mail do redakcji (§6) i wpis z mapą |
| Co kwartał | Claude | audyt: indeksowanie, CTR na typ strony, 20 zapytań konkurencji, decyzja o następnej fali |

Cele (Search Console, 28 dni; orientacyjne, duża niepewność):

| Miara | 13.12.2026 | Marzec 2027 | Czerwiec 2027 |
|---|---|---|---|
| Kliknięcia | 54 | 300 | 1500 |
| CTR | 1,2% | ≥ 3% | ≥ 4% |
| Średnia pozycja | 11,4 | ≤ 8 | ≤ 6 |
| Zapytania z ≥ 1 kliknięciem | ok. 20 (szacunek) | 100 | 500 |
| Strony zaindeksowane / w mapie | b.d. | ≥ 80% | ≥ 80% (z gminami) |
| Domeny linkujące (Ahrefs WMT) | b.d. | 10 | 30 |

Czerwone flagi:
- spadek zaindeksowanych stron o ponad 20% w tydzień;
- „Wykryto – obecnie nie zindeksowano” na ponad 50% nowych stron po 8 tygodniach (wtedy nie dokładamy stron, tylko poprawiamy istniejące);
- ręczne działanie w Search Console;
- spadek CTR rankingów po zmianie opisów (wtedy wracamy do poprzedniego wzoru).

## 9. Automaty i Twoja rutyna (dawny `SEO-AUTOMAT.md`)

Granica: żaden automat nie „przyspiesza” Google na siłę. Google nie ma dozwolonej drogi „zaindeksuj wszystko natychmiast”; Indexing API jest tylko dla ofert pracy i transmisji na żywo, więc go **nie używamy**. Tempo indeksowania nowej domeny to tygodnie.

### 9.1 Co robi automat
- **Po wdrożeniu i co dobę:** wysłanie mapy strony do Google (Search Console), zmienione adresy do Binga (IndexNow), kontrola produkcji: `robots.txt` i mapa odpowiadają 200, brak `noindex` na stronach indeksowanych, brak obcych skryptów, ukrytych linków i przekierowań. Problem = zgłoszenie z etykietą `seo-alert`.
- **Co dzień, alarm o skoku lub spadku:** ostatni dzień z danymi co najmniej 2 razy wyższy albo niższy niż mediana poprzednich 14 dni (i różnica ≥ 100 wyświetleń) = zgłoszenie `seo-skok` z zapytaniem i stroną, które za tym stoją. Ta sama fala = jedno zgłoszenie na 7 dni. Dane Google mają 2–3 dni opóźnienia.
- **Nowy rok danych GUS (D22):** strona „Nowe dane GUS” powstaje sama. Wstrzymana strona = ostrzeżenie w podsumowaniu przebiegu „Fetch data”. Żeby zdjąć stronę, usuń jej pozycję z `public/data/news.json`.
- **Bezrobocie co miesiąc (D23):** co noc jedno zapytanie, czy GUS dodał miesiąc; w niedzielę wszystkie 12 miesięcy (poprawki). Strony pokazują miesiąc, który jest w Banku Danych Lokalnych; ogólnopolski komunikat GUS bywa wcześniej.
- **Po publikacji strony „Nowe dane GUS”:** zgłoszenie `seo-redakcje` ze szkicem wiadomości i liczbami dla 16 województw. Wysyłasz Ty, automat niczego nie wysyła.
- **Dane GUS czekające ponad 3 dni:** jedno zgłoszenie z przyczyną; zamyka się po scaleniu (`merge-data.yml`).
- **Co poniedziałek:** raport „SEO – tydzień”: wynik bez największej strony, odpowiedzi AI osobno (API `scope: generativeAi`, bez zapytań i pozycji), wyświetlenia, kliknięcia, zapytania, stan indeksowania (obracana próbka adresów), status map, czerwone flagi (§8).
- **Po aktualizacji danych GUS:** nowe strony, nowy `lastmod`, mapa i IndexNow idą razem (przez build).
- **Na czasie (D18, D22):** codziennie lista gorących tematów z pięciu źródeł (nowe dane na stronie i publikacje GUS z 7 dni, kalendarz roczny GUS na 21 dni, coroczne szczyty popytu na 28 dni, tematy rosnące w Search Console). Ich strony zajmują do 5 z 10 miejsc na liście dnia (§9.3) i idą do Binga.

### 9.2 Co robisz Ty
**Jednorazowo (zrobione 28.11, powtórz tylko przy nowym kluczu):** w Search Console dodaj adres e-mail konta usługi (pole `client_email` z klucza) jako użytkownika z uprawnieniem „Pełny” (Ustawienia → Użytkownicy i uprawnienia). Bez tego automat nie wyśle mapy strony. Klucza nie wklejaj nigdzie poza sekretem repozytorium.

**Co dzień (ok. 5 min, telefon):** lista dnia (§9.3).
**Co tydzień (5 min):** przeczytaj zgłoszenie „SEO – tydzień”; reaguj tylko na „Co wymaga działania”.
**Co miesiąc (30 min + 1 akcja):** sesja Claude „przeanalizuj raporty SEO z ostatniego miesiąca” (razem z rutyną wyróżników, §9.4); jedna akcja z linkami (§6).

### 9.3 Lista dnia: 10 adresów dziennie
- Automat co rano sprawdza w Google wszystkie adresy z mapy strony (limit Google: 2000 dziennie) i pokazuje tylko te, których brakuje. Gmin nie ma na liście do ręcznego zgłaszania: Google bierze je z mapy strony, a nad listą stoi, ile ich już jest. Nad listą jest zdanie „W Google jest X z Y”. Bez sekretu lista działa jak dawniej.
- Automat wybiera do 10 najważniejszych nieodhaczonych adresów (strona główna, województwa, powiaty, rankingi, tematy; nigdy gminy, miejscowości i porównania gmin), wysyła je do Binga i nadpisuje **jedno stałe zgłoszenie** z etykietą `seo-dzien` („SEO – do zgłoszenia w Google”).
- Ty: otwórz przypięte zgłoszenie → dla każdego adresu Search Console → Sprawdzanie adresu URL → „Poproś o zindeksowanie” → odznacz kratkę. Odhaczony adres nie wraca (chyba że dostanie nowe dane).
- Nie zdążyłeś? Nieodhaczone adresy wracają następnego dnia. Zgłoszenie przypinasz raz ręcznie (⋯ → „Pin issue”).

### 9.4 Długi ogon: wyróżniki na stronach miejsc
- Cel: zapytania „{miejsce} + {wskaźnik}”. Każda strona miejsca ma tytuł ≤ 65 znaków, opis 120–160 znaków, sekcję „Co wyróżnia {miejsce}” (4–8 kart), tabelę 20 wskaźników, linki do rankingów, sąsiadów i podobnych miejsc, `Place` z `additionalProperty`. Algorytm: `docs/CIEKAWOSTKI.md` część C.
- **Strażnicy (audyt przy `pnpm build`):** unikalne tytuły i opisy (błąd); szablon zdania na > 30% stron (ostrzeżenie); ten sam fakt główny na > 15% stron poziomu (ostrzeżenie); strona indeksowana z < 4 wyróżnikami (ostrzeżenie); każde zdanie przechodzi słownik tonu.
- **Rutyna miesięczna agenta SEO:** zapytania „miejsce + temat” z raportów → porównanie z wagami w `config/highlights.json` → najwyżej 3 propozycje zmian wag w PR (decyduje właściciel) → kontrola strażników (≥ 95% stron z ≥ 4 wyróżnikami, najczęstszy fakt główny ≤ 10% stron) → przy D10 propozycja pierwszej partii gmin.
- Agent nie dopisuje tekstów spoza szablonów, nie tworzy stron „pod frazę”, nie zmienia wag sam.

### 9.5 Backlog (do decyzji właściciela, nic nie startuje samo)
- **B2:** zrobione (D25): CSV, osadzana mapa, PNG mapy.
- **B3:** Bing Webmaster API po decyzji o kluczu `BING_WEBMASTER_API_KEY`.
- **B4 (po D10):** pierwsza partia gmin włączona (D26). Następna: niższy próg `minPopulation` w `config/seo.json`, po komunikacie na liście dnia.
