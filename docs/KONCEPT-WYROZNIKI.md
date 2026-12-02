# Wyróżniki miejsca – koncepcja i algorytm (v1 · 02.12.2026)

Status: **propozycja do decyzji właściciela** (§11). Zadania: `tasks/W36-H01…`, `W37-H02…`, `W38-H03…`, `W38-H04…`.
Rozwija `docs/KONCEPT-ODKRYCIA.md` (silnik faktów F1–F9) i `docs/KONCEPT-ODKRYCIA-V2.md` (panel „na tle Polski”, ton, ludzka skala). Tam ustalone zasady (zero AI, zero przyczyn, ton redakcyjny, słownik zakazanych słów, mocna i słabsza strona razem) obowiązują bez zmian.

Prośba właściciela (02.12.2026): profile powiatów, gmin i województw mają pokazywać dane „na takiej samej zasadzie co »Sprawdź swoje dane«” na stronie startowej – zestawienie unikalne dla każdego miejsca, oparte na wyjątkowości, skrajności i emocjach; większy panel z kartami zamiast sztywnej listy; to samo ma poprawić pozycje w wyszukiwarce na ściślejsze frazy.

## 0. Werdykt (5 zdań)
1. Dziś profil na mapie pokazuje **ten sam stały zestaw 7 wskaźników** dla każdego miejsca, a strona miejsca (`/powiat/…`) ma tytuł z jednego szablonu („– ludność, bezrobocie, dochody (2025)”) i 3 zdania faktów; panel „na tle Polski” ze strony startowej działa **tylko dla gmin** i tylko tam.
2. Proponuję jeden algorytm **„wyróżników”**: dla każdej z 2 875 jednostek robot wybiera **4–8 faktów** z 20 wskaźników według punktacji (skrajność × waga typu × waga „emocjonalna” × kary), z regułami różnorodności i uczciwości.
3. Liczy to **robot do `public/data/highlights/<WW>.json`** (jeden plik na województwo, wszystkie poziomy), a zdania składa **ten sam kod** w profilu na mapie i na statycznej stronie miejsca – dzięki temu każda strona ma inny tytuł, opis, nagłówki i treść.
4. Prototyp na `public/data` (dane 2025): **≥ 4 mocne wyróżniki ma 96,6% gmin, 99,7% powiatów i 100% województw**; najczęstszy „fakt główny” (tytuł strony) powtarza się na 9,2% gmin i 13,2% powiatów, a zestaw trzech pierwszych faktów jest unikalny dla 94,5% powiatów.
5. Miejsca bez skrajności dostają uczciwe karty „typowości” („W 7 z 16 wskaźników Sobków mieści się w środkowych 10% gmin”), a nie wypełniacz.

## 1. Co jest dziś (z kodu, 02.12.2026)
| Miejsce | Co pokazuje | Ograniczenie |
|---|---|---|
| Start, stan B (`src/view/start/PlaceFacts.tsx`) | karty ról z pliku anomalii (`facts/<WW>.json`, pole `an`, cała biblioteka GUS): nietypowe, skrajne, mocna i słabsza strona, zmiana, sąsiad, podobna gmina | tylko gminy; powiaty i województwa – stary układ „3 rzeczy” |
| Profil na mapie (`src/view/profile/ProfileOverview.tsx`) | bieżący wskaźnik z zakreśleniem, ranking w województwie, stała lista 7 wskaźników | identyczny układ dla każdego miejsca, nic nie mówi „co tu jest niezwykłe” |
| Strona miejsca (`src/core/seo/unit-page.ts`, `fact-lead.ts`) | 3 zdania faktów F1–F9 (`facts/<WW>.json`), tabela 20 wskaźników, sąsiedzi, bliźniak | tytuł i opis z jednego szablonu; szablon „F2: najniższa” na 37% stron (ostrzeżenie audytu, `SEO-AUTOMAT.md` B1); gminy `noindex` (D7) |
| Sąsiedztwo | `public/data/facts/<WW>.json` pole `near` (wspólna granica z `public/geo/admin.topo.json`, funkcja `src/core/facts/neighbours.ts`) – dla wszystkich poziomów, także przez granice województw | **nowy skrypt sąsiadów nie jest potrzebny** – robot wyróżników liczy pierścienie tą samą funkcją |

Dane: 20 wskaźników (`config/indicators.json`), serie od 1995–2011 do 2025, poziomy: 16 województw, 380 powiatów (z miastami na prawach powiatu), 2 479 gmin; 5 wskaźników tylko od powiatu w górę (bezrobocie rejestrowane, wynagrodzenie, noclegi, samochody).

## 2. Wyróżnik – rekord, nie tekst
Wyróżnik = `{ typ, wskaźnik, rok, wartość, porównanie, punkty }`. Tekst powstaje w kodzie ze stałego szablonu (§6). Jedno miejsce = 4–8 wyróżników uporządkowanych od najmocniejszego; pierwszy to **fakt główny** (karta duża, tytuł i opis strony).

| Kod | Typ | Kiedy jest kandydatem | Porównanie w rekordzie |
|---|---|---|---|
| K | Na tle kraju | percentyl w swoim poziomie w ogonie ≤ 25% (wypełnienie ≤ 35%) | miejsce, liczba jednostek, kierunek |
| R | Rzadkość | jak K, ale miejsce 2–10 z co najmniej 50 jednostek → zdanie „k z N, w tym X” z okrągłym progiem | próg, ile jednostek ≥ progu, liczba jednostek |
| M | Wobec typowego miejsca | wartość ≥ 2 razy albo ≤ ½ mediany kraju; tylko wskaźniki dodatnie, bez ludności i gęstości | mediana |
| Z | Zmiana w 10 lat | zmiana (względna; dla % i wskaźników ze znakiem – w punktach) w ogonie ≤ 10% swojego poziomu; okno bez zmiany granic | rok i wartość początku, miejsce, liczba jednostek |
| S | Na tle sąsiadów | wartość poza zakresem wszystkich ≥ 4 sąsiadów (mniej sąsiadów → sąsiedzi sąsiadów, jak F3) | liczba sąsiadów, min, max, ich TERYT |
| W | W województwie | miejsce 1–3 od góry albo od dołu, gdy w województwie ≥ 15 jednostek poziomu | miejsce, liczba jednostek w województwie |
| H | Rekord względny | najdalej od mediany kraju w całej serii (≥ 8 lat, odchylenie > 15%; reguła F5) | mediana, rok początku serii |
| T | Typowość | percentyl w przedziale 45–55 (tylko do wypełnienia) | mediana kraju |
| P | Profil typowy | mniej niż 3 mocne wyróżniki i ≥ 3 wskaźniki typowe → jedna karta zbiorcza | ile wskaźników typowych z ilu |

## 3. Punktacja
```
punkty = siła(typ) × waga_typu × waga_emocji(wskaźnik) × kary
```
**Siła** (p – percentyl środkowy 0–100, ogon = min(p, 100 − p) / 100, N – liczba jednostek poziomu z wartością):
- K, R: `−log10(max(ogon, 1/N))` → 1. z 2 479 gmin = 3,39; górny 1% = 2,0; 10% = 1,0; 25% = 0,6.
- M: `min(5, |log2(wartość / mediana)|)` → 2 razy = 1; 4,8 razy = 2,26; ograniczenie 5 (32 razy) chroni przed kurortami, które inaczej wygrywałyby wszystko.
- Z: `−log10(max(ogon_zmiany, 1/N))` liczone na rozkładzie zmian w poziomie.
- S: `0,5 × log2(liczba_sąsiadów + 1)` → 4 sąsiadów = 1,16; 7 = 1,5.
- W: `−log10(miejsce / N_woj)`.
- H: 1,0 · T: 1,0 · P: 1,0 (niska waga typu robi resztę).

**Waga typu:** K 1,0 · R 1,0 · Z 0,9 · M 0,8 · S 0,7 · W 0,6 · H 0,5 · T 0,3 · P 0,3.

**Waga emocji** (ręczna tabela w `config/highlights.json`, zmienialna bez kodu; zasada: pieniądze, ludzie, mieszkania, dzieci, seniorzy > technika):
| Waga | Wskaźniki |
|---|---|
| 1,0 | ludność, przeciętne wynagrodzenie, dochody gminy na mieszkańca, stopa bezrobocia, udział 65+, mieszkania oddane na 1000, przedszkola 3–6 |
| 0,9 | mediana wieku, przyrost naturalny, saldo migracji, udział bezrobotnych w wieku produkcyjnym, powierzchnia mieszkania na osobę |
| 0,8 | wydatki gminy na mieszkańca, lesistość, noclegi turystów |
| 0,7 | samochody na 1000, podmioty REGON na 10 tys., czytelnicy bibliotek |
| 0,6 | kanalizacja, gęstość zaludnienia (i każdy nowy wskaźnik bez wpisu) |

**Kary i bezpieczniki** (mnożniki; „odrzucony” = nie jest kandydatem):
| Reguła | Skutek | Po co |
|---|---|---|
| Mała próba: gmina < 5 000 mieszkańców i wskaźnik „na 1000 / na 10 tys.” | × 0,6, wartość ze średniej 3 lat (jak F1) | 5 mieszkań w gminie 1 900 osób to nie trend |
| Skok rejestrowy: ostatni rok odbiega o > 50% od średniej 3 poprzednich (wskaźniki bez znaku) | × 0,4 | błędy sprawozdań, zmiany metodyki |
| Skok w jednym roku przy zmianie: jeden krok > 80% całej zmiany w oknie | × 0,5 dla typu Z | przeklasyfikowania (np. grunty leśne) |
| Zero przy > 5 000 mieszkańców we wskaźniku „na 1000 / %” | odrzucony | „0 czytelników” = brak sprawozdania (V2 §2) |
| Okno ze zmianą granic (`src/core/facts/boundaries.ts`, skok powierzchni > 3%) | Z i H odrzucone | Opole 2017, Supraśl 2025 |
| Wartość od jednostki nadrzędnej (`fromParent`) | odrzucony | bezrobocie powiatu to nie fakt o gminie |
| Rok starszy niż najnowszy − 1 | × 0,7 | świeżość |
| Powszechność: ten sam fakt główny (wskaźnik + typ + kierunek) na > 10% jednostek poziomu | × 0,85, powtarzane (najwyżej 5 przebiegów), aż ≤ 10% | różne tytuły stron (SEO), mniej „kurortów” |

## 4. Dobór (deterministyczny)
1. Sortowanie kandydatów: punkty malejąco, potem `indicatorId`, potem kod typu (zero losowości; ten sam stan danych = ten sam wynik).
2. Bierzemy po kolei kandydatów z punktami ≥ **0,5**, najwyżej **8**, z ograniczeniami: 1 wyróżnik na wskaźnik · najwyżej 2 na grupę tematyczną (`group` z `indicators.json`: Ludność, Praca, Pieniądze, Mieszkania, Środowisko, Życie, Transport) · najwyżej 1 na parę grupa + typ (bez dwóch „zmian w pieniądzach” pod rząd) · najwyżej 3 na typ.
3. **Uczciwość:** gdy wybrane wyróżniki ze znanym kierunkiem (`config/roles.json` → `valence`) są wszystkie „w górę” albo wszystkie „w dół”, najsłabszy z nich ustępuje najmocniejszemu kandydatowi z drugiej strony, jeśli ma on ≥ 50% jego punktów (V2: mocna i słabsza strona razem).
4. **Wypełnienie do 4:** kandydaci miękcy (ogon ≤ 35%, punkty < 0,5), potem T; gdy mocnych jest < 3, a typowych ≥ 3 – jedna karta P.
5. Fakt główny = pierwszy wyróżnik typu innego niż T/P. Kolejność kart = kolejność punktów.

## 5. Gdzie liczyć: robot, nie przeglądarka
| Kryterium | W przeglądarce | **Robot → `public/data/highlights/<WW>.json`** |
|---|---|---|
| Dane potrzebne do percentyli i median kraju | 20 plików `values/*` (5,8 MB) – łamie PRODUKT §7 | robot ma wszystko |
| Strona miejsca dla Google (bez JS) | treści nie ma w HTML | `build-pages.mjs` czyta ten sam plik → unikalny tytuł, opis, H2, karty, dane strukturalne |
| Spójność profilu i strony miejsca | dwa wyniki | jeden wynik, jedne zdania (`src/core/highlights/sentences.ts`) |
| Koszt | – | jeden plik na województwo, ok. 50–70 KB surowo, ≤ 20 KB gzip (próg w teście) |

Plik (bez wcięć, `generatedAt` z danych, nie z zegara):
```ts
type HighlightsShard = { v: 1; woj: string; generatedAt: string;
  ind: string[];                                   // kolejność wskaźników
  dist: Record<'woj'|'pow'|'gmi', ([m: number, lo: number, hi: number, b: number[]] | null)[]>; // rozkład kraju (20 przedziałów) – pasek „Na tle kraju”
  near: Record<string, string[]>;                  // sąsiedzi jednostek z pliku (TERYT)
  u: Record<string /* teryt */, (string | number)[][]>; };
// wpis: [kod typu, indeks wskaźnika (−1 dla P), rok, wartość, …pola porównania z §2, punkty × 100]
```
W przeglądarce: profil pobiera **jeden** plik `highlights/<WW>.json`, gdy panel zbliża się do ekranu (zmiana PRODUKT §7 – decyzja §11.2). Kod strony nie importuje pliku, tylko go pobiera.

## 6. Zdania (szablony z odmianą, bez ocen)
Zasady: pełne zdanie z liczbą, punktem odniesienia i rokiem; słowa „więcej/mniej, wyżej/niżej”, nigdy „lepsza/gorsza”; zakazy z V2 §5 („tylko”, „aż”, „zaledwie”, wykrzykniki, pytania-przynęty) pilnuje `src/core/facts/tone-guard.ts`. Liczby formatem `pl-PL`, „3,3 razy”, „pkt proc.”.

Odmiana (tabela w kodzie, nie w AI): gmina – „z 2 479 gmin”, „w typowej gminie”, „każdej z 7 sąsiednich gmin”; powiat – „z 380 powiatów”, „w typowym powiecie”, „każdego z 5 sąsiednich powiatów”; województwo – „z 16 województw”, „w typowym województwie”; miasto na prawach powiatu = powiat. Województwo: „województwa małopolskiego” (–ie → –iego), „w małopolskim” (–ie → –im). Liczebniki: `plural()` z `src/core/facts/human-scale.ts`. Temat: nazwa wskaźnika bez jednostki (`subjectOf()` z `roles.ts`); do tytułów krótka forma w dopełniaczu z tabeli `phrases` w `config/highlights.json` („nowych mieszkań”, „lasu”, „seniorów”).

| Typ | Szablon (id dla audytu) |
|---|---|
| K (miejsce 1) | `K1`: „{Temat}: {wartość} ({rok}) – najwięcej spośród {N} {gmin} w Polsce.” / „najmniej” |
| K (miejsce ≤ 100) | `Kr`: „{Temat}: {wartość} ({rok}). Wyższą wartość ma {r−1} z {N} {gmin} w Polsce.” / „Niższą” |
| K (pozostałe) | `Kp`: „{Temat}: {wartość} ({rok}). Wyższą wartość ma {q}% {gmin} w Polsce.” |
| R | `R`: „{Temat} powyżej {próg}: {k} z {N} {gmin} w Polsce, w tym {Nazwa}.” / „poniżej” |
| M | `M`: „{Temat}: {wartość} – {3,3 razy} więcej niż w {typowej gminie} ({mediana}).” |
| Z | `Z`: „{Temat}: {od} w {rok0} → {do} w {rok} ({+88%} / {−5,3 pkt proc.}). {Większy wzrost / Mniejszy wzrost / Większy spadek / Mniejszy spadek}: {r−1} z {N} {gmin}.” (miejsce 1: „Największy wzrost spośród {N} {gmin} w Polsce.”) |
| S | `S`: „{Temat}: {wartość} – więcej niż w {każdej z n sąsiednich gmin} (od {min} do {max}).” |
| W | `W`: „{Temat}: {wartość} – {najwyższa / druga najwyższa / trzecia najwyższa} wartość wśród {Nw} {gmin} województwa {małopolskiego}.” |
| H | `H`: „{Temat}: {wartość} w {rok} – najdalej {powyżej/poniżej} mediany kraju od początku danych ({rok0}).” |
| T | `T`: „{Temat}: {wartość} – prawie tyle, co w {typowej gminie} w Polsce ({mediana}).” |
| P | `P`: „W {k} z {M} wskaźników {Nazwa} mieści się w środkowych 10% {gmin} w Polsce.” |

## 7. Przykłady z `public/data` (prototyp algorytmu, dane 2025; liczby z plików `values/*`)
**Gmina miejsko-wiejska Wieliczka (1219053, małopolskie)** – 29 kandydatów, 8 wyróżników:
| # | Typ · punkty | Zdanie |
|---|---|---|
| 1 (główny) | M · 1,81 | Mieszkania oddane do użytku: 13,4 na 1000 mieszkańców – 4,8 razy więcej niż w typowej gminie (2,8). |
| 2 | K · 1,72 | Ludność: 70 471 osób (2025). Wyższą wartość ma 47 z 2 479 gmin w Polsce. |
| 3 | Z · 1,63 | Dochody budżetu gminy na mieszkańca: 3 849 zł w 2015 → 7 251 zł w 2025 (+88%). Mniejszy wzrost: 36 z 2 370 gmin. |
| 4 | Z · 1,26 | Udział ludności 65+: 13,6% w 2015 → 15,8% w 2025 (+2,2 pkt proc.). Mniejszy wzrost: 90 z 2 370 gmin. |
| 5 | Z · 1,09 | Lesistość: 8,7% w 2015 → 7,3% w 2025 (−1,4 pkt proc.). Większy spadek: 73 z 2 370 gmin. |
| 6 | S · 0,94 | Powierzchnia mieszkania na osobę: 37,1 m² – więcej niż w każdej z 7 sąsiednich gmin (od 31,2 do 36,1 m²). |
| 7 | K · 0,88 | Podmioty REGON: 1 661 na 10 tys. mieszkańców. Wyższą wartość ma 5% gmin w Polsce. |
| 8 | K · 0,86 | Wychowanie przedszkolne (dzieci 3–6 lat): 105,6%. Wyższą wartość ma 14% gmin w Polsce. |
Tytuł strony: „Wieliczka: 4,8 razy więcej nowych mieszkań niż w typowej gminie” (63 znaki).

**Powiat tatrzański (1217)** – 39 kandydatów, 8 wyróżników:
| # | Typ · punkty | Zdanie |
|---|---|---|
| 1 (główny) | M · 3,20 | Noclegi udzielone turystom: 63 739 na 1000 mieszkańców – 73 razy więcej niż w typowym powiecie (875). |
| 2 | Z · 1,32 | Lesistość: 48,3% w 2015 → 43% w 2025 (−5,3 pkt proc.). Większy spadek: 5 z 380 powiatów. |
| 3 | K · 1,29 | Powierzchnia mieszkania na osobę: 39,2 m² (2025). Wyższą wartość ma 13 z 380 powiatów w Polsce. |
| 4 | K · 1,07 | Przyrost naturalny: −1,59 na 1000 mieszkańców (2025). Wyższą wartość ma 24 z 380 powiatów w Polsce. |
| 5 | K · 0,99 | Podmioty REGON: 1 988 na 10 tys. mieszkańców (2025). Wyższą wartość ma 14 z 380 powiatów w Polsce. |
| 6 | S · 0,90 | Przeciętne wynagrodzenie: 8 152 zł – więcej niż w każdym z 5 sąsiednich powiatów (od 7 446 do 8 029 zł). |
| 7 | S · 0,90 | Ludność: 66 181 osób – mniej niż w każdym z 5 sąsiednich powiatów (od 82 252 do 214 457). |
| 8 | S · 0,90 | Stopa bezrobocia: 9% – więcej niż w każdym z 5 sąsiednich powiatów (od 3,8% do 8,2%). |
(Uczciwość: plusy – wynagrodzenie, przyrost; minus – bezrobocie, spadek lesistości.)

**Gmina miejsko-wiejska Sobków (2602083, świętokrzyskie)** – jedna z 3 gmin o najsłabszym wyniku; pokazuje wypełnienie:
| # | Typ · punkty | Zdanie |
|---|---|---|
| 1 (główny) | K · 0,58 | Wychowanie przedszkolne (dzieci 3–6 lat): 97,9% (2025). Wyższą wartość ma 26% gmin w Polsce. |
| 2 | K · 0,53 | Saldo migracji: +1,3 na 1000 mieszkańców (2025). Wyższą wartość ma 26% gmin w Polsce. |
| 3 | K · 0,45 | Powierzchnia mieszkania na osobę: 34 m² (2025). Wyższą wartość ma 32% gmin w Polsce. |
| 4 | K · 0,38 | Podmioty REGON: 865 na 10 tys. mieszkańców (2025). Niższą wartość ma 29% gmin w Polsce. |
| 5 | P · 0,30 | W 7 z 16 wskaźników Sobków mieści się w środkowych 10% gmin w Polsce. |

**Pokrycie (cały kraj, prototyp):** gminy – ≥ 4 mocne wyróżniki 96,6%, ≥ 6: 66,2%; powiaty – 99,7% i 86,1%; województwa – 100% i 93,8%. Wśród 805 gmin ≥ 10 tys. mieszkańców (bez miast na prawach powiatu) 561 ma ≥ 6 mocnych wyróżników. Typy wśród wybranych (gminy): K 6 829 · S 3 441 · Z 2 762 · M 1 600 · W 331 · R 221. Liczby trzeba odtworzyć w PR zadania H02 (raport robota) – prototyp był skryptem poza repo; typ H nie był w nim liczony.

## 8. Panel w profilu (wygląd jak na starcie, nie lista)
- Sekcja „Co wyróżnia {nazwa w dopełniaczu albo „to miejsce”}” w zakładce Przegląd profilu, **nad** stałą listą 7 wskaźników (lista zostaje niżej – PRODUKT §4).
- Karta: etykieta typu (ikona iconoir + 1–3 słowa: „Na tle kraju”, „Rzadkość”, „Wobec typowej gminy”, „Zmiana w 10 lat”, „Na tle sąsiadów”, „W województwie”, „Typowo”), **duża liczba**, zdanie z §6, mini-kontekst, linia źródła „GUS BDL, {rok} · {jednostka}”, jedno działanie „Pokaż na mapie” (ustawia wskaźnik i rok przez istniejący stan `useMainView` przekazany propsami – AGENTS.md, „Błędy powtarzalne”).
- Mini-kontekst według typu: K/R/M/T – pasek rozkładu kraju z medianą i znacznikiem (wzór: `src/view/start/YouAreHere.tsx`, dane `dist`); Z – dwa punkty i odcinek (rok0 → rok); S – oś min–max sąsiadów ze znacznikiem; W – „2. z 182” w jednej linii.
- Fakt główny na pełną szerokość, reszta w siatce 2 kolumn od 600 px; na telefonie 4 karty + „Pokaż wszystkie ({n})”. **Bez zakreślenia `korekta`** w panelu – na ekranie profilu jest już jedno (blok bieżącego wskaźnika, STYL: jedno zakreślenie na ekran).
- Tylko tokeny, pola ≥ 44 px, napisy nie wychodzą poza karty przy 360 px, animacje wyłączone przy `prefers-reduced-motion`, tekst przez React (bez HTML).

## 9. SEO – co wyróżniki dają stronie miejsca
- **Tytuł** z faktu głównego (≤ 65 znaków): „Wieliczka: 4,8 razy więcej nowych mieszkań niż w typowej gminie”; gdy za długi albo powtórzony – dotychczasowy `pageTitle()`.
- **Opis** (120–160 znaków): zdanie faktu głównego + drugi wyróżnik + „Dane GUS {rok}.”
- **Treść:** sekcja `<h2>Co wyróżnia {nazwa}</h2>` z kartami (statyczny HTML, bez JS, przez `escapeHtml`), każda karta z nagłówkiem „{Temat} – {nazwa}” – trafia w frazy długiego ogona „{gmina} lesistość”, „{powiat} noclegi”, „{gmina} ile nowych mieszkań”.
- **Linki wewnętrzne:** karta → ranking tego wskaźnika (`/ranking/…`, gdy strona istnieje); karta S → strony sąsiadów; sekcja „Podobne pod względem {temat}” – do 3 jednostek tego samego poziomu z tym samym faktem głównym (najpierw z tego samego województwa); bliźniak, powiat i województwo bez zmian.
- **Dane strukturalne:** `Place` dostaje `additionalProperty` (`PropertyValue`: `name`, `value`, `unitText`) dla wyróżników; bez `FAQPage` (Google pokazuje je od 2023 r. tylko stronom rządowym i medycznym).
- **Audyt S08:** szablony `K1…P` liczą się do progu „ten sam szablon > 30% stron”; dodatkowo „ten sam fakt główny (wskaźnik + typ) > 15% stron poziomu = ostrzeżenie”.

## 10. Ryzyka
| Ryzyko | Zabezpieczenie |
|---|---|
| Fałszywa sensacja (skok rejestrowy, zmiana granic, małe gminy) | kary §3; przegląd 50 losowych miejsc przez właściciela w PR H02 (jak F01) |
| Odbiór jako ocena („gorsza gmina”) | słownik tonu, mocna i słabsza strona razem, brak słów ocennych |
| „Masowa treść z szablonu” (Google) | tylko prawdziwe liczby i porównania, różne fakty główne (kara powszechności), gminy dalej `noindex` do decyzji D7/D10 |
| Waga profilu na telefonie | jeden plik ≤ 20 KB gzip, pobierany dopiero przy panelu |

## 11. Decyzje właściciela (domyślne w nawiasie)
1. Algorytm i wagi z §3 (tak; wagi zmieniasz potem w `config/highlights.json` bez kodu).
2. Profil pobiera drugi plik `highlights/<WW>.json` przy panelu – zmiana PRODUKT §7 „dokładnie jedno żądanie” (tak; alternatywa: dopisać wyróżniki do `profiles/<WW>.json` – zmiana struktury danych, większy plik).
3. Panel w profilu nad stałą listą 7 wskaźników (tak; lista zostaje).
4. Tytuły stron miejsc z faktu głównego (tak).
5. D10 (SEO.md §3): po wdrożeniu H04 i 4 tygodniach obserwacji – gminy do indeksu partiami, najpierw ≥ 10 tys. mieszkańców z ≥ 6 wyróżnikami (ok. 560 stron) (tak, osobne zadanie).
6. Kandydaci z biblioteki GUS (`an`) dla gmin – później, po pomiarze (najpierw 20 znanych wskaźników).
