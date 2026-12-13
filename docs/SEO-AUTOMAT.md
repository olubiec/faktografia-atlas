# SEO – plan automatu i rutyna (v1.1 · 02.12.2026; v1: 28.11.2026)

Dla właściciela (czytane z telefonu) i dla sesji Claude („agent SEO”). Uzupełnia `docs/SEO.md` (strategia, decyzje D1–D10); tam, gdzie się różnią, obowiązuje ten plik. Zadania: W35-S14…S19 (zrobione), W36-H01…W38-H05 (wyróżniki miejsc, §11).
Zmiana v1.1 (prośba właściciela 02.12): agent celuje w **długi ogon „miejsce + wskaźnik”** – każda strona miejsca dostaje unikalny tytuł, opis i treść z wyróżników (`docs/KONCEPT-WYROZNIKI.md`), a miesięczna sesja SEO stroi wagi wyróżników według zapytań z Search Console (§11).

## 1. Prawda w pięciu zdaniach

1. Technicznie strona jest gotowa: HTML bez JS, 477 adresów w mapie strony, dane strukturalne, mapy SVG, robots.txt, IndexNow, raport tygodniowy.
2. „Samo działa” jeszcze nie działa: mapa strony trafiła do Google dopiero 28.11 (status „Nie udało się pobrać”, 0 stron), a IndexNow **nie wysłał do Binga ani jednego adresu** (workflow nie ma żadnego przebiegu; pierwszy przebieg miał tylko zapisać stan bazowy).
3. 6 stron „zindeksowanych” to adresy zgłoszone ręcznie. To nie infekcja, a Google dopiero zaczął poznawać domenę (mail z 26.11).
4. Google nie ma dozwolonej drogi „zaindeksuj wszystko natychmiast”. Automat może zadbać o to, żeby Google i Bing **zawsze znały aktualną mapę i zmienione adresy** oraz żebyśmy **od razu widzieli problem**. Tempo indeksowania nowej domeny to tygodnie, nie dni.
5. „Na samej górze” na frazy typu „liczba ludności [miasto]” się nie uda (Wikipedia, GUS). Realnie: długi ogon („lesistość gmina X”, „gmina X dochody na mieszkańca”, „powiat Y noclegi”, „ranking powiatów … bezrobocie 2025”, „mapa … powiaty”), cytowania w odpowiedziach AI i Grafika Google. Na długi ogon wygrywa strona, która ma **inne zdanie z liczbą dla każdego miejsca** – stąd wyróżniki (§11). Obietnic pozycji nikt uczciwy nie składa.

## 2. Jak działa pozycjonowanie w 2026 (pięć warstw)

| Warstwa | Pytanie robota | Nasz stan | Kto pilnuje |
|---|---|---|---|
| 1. Dostęp | Czy mogę pobrać stronę i mapę? | gotowe; **do sprawdzenia: mapa w GSC** | automat (S14, S16) |
| 2. Indeks | Czy strona jest warta zapamiętania? | 396 stron z unikalnymi liczbami; gminy `noindex` do decyzji D7 | automat (S15) + Claude co kwartał |
| 3. Treść | Czy odpowiada na pytanie lepiej niż inni? | liczba, rok, źródło, porównanie, zmiana w czasie; tytuły stron miejsc z jednego szablonu; ostrzeżenie: szablon „F2:najniższa” na 37% stron (próg 30%) | Claude: wyróżniki W36–W38 (§11) zastępują backlog B1 |
| 4. Autorytet | Kto na to linkuje? | prawie zero (domena nowa) – **największa luka** | właściciel, 1 akcja/mies. |
| 5. Doświadczenie | Szybko? Stabilnie? | strony statyczne ≤ 100 KB; Core Web Vitals do odczytu w GSC | automat (raport) |

AI i Bing: Copilot i część wyszukiwania ChatGPT korzystają z indeksu Binga, a odpowiedzi AI cytują strony z czytelnym zdaniem „wartość, rok, źródło”. Mamy to na stronach miejsc i rankingach. Bing wymaga zgłoszenia domeny (zrobione) i przypomnienia o zmianach (IndexNow – naprawia S17). Wyższe pozycje w Bingu zależą, jak w Google, głównie od linków z zewnątrz i wieku domeny.

## 3. Luki znalezione 28.11.2026

| # | Luka | Skutek | Naprawa |
|---|---|---|---|
| 1 | Mapa wysłana ręcznie raz; status „Nie udało się pobrać” | Google nie zna adresów | czekać 24–48 h, potem S14 wysyła mapę po każdym wdrożeniu i pokazuje jej status |
| 2 | IndexNow: 0 przebiegów; pierwszy przebieg wysyła „nic” | Bing nie dostał żadnego adresu | S17: wysyłka pełnej listy na start, harmonogram dobowy jako zapas |
| 3 | Raport GSC sprawdza próbkę 40 adresów, wciąż tych samych | nie widzimy całości (396) | S15: próbka obraca się po całej mapie |
| 4 | Ręcznych działań i problemów z bezpieczeństwem API GSC nie podaje | infekcję zobaczyłbyś dopiero z maila | S16: kontrola treści po każdym wdrożeniu + dobowa kontrola produkcji |
| 5 | Linki z zewnątrz ≈ 0 | brak autorytetu | §5, krok „Co miesiąc” |

## 4. Co robi automat (po wdrożeniu W35)

- **Po każdym wdrożeniu na produkcję:** wysłanie mapy do Google (S14); wysłanie zmienionych adresów do Binga (S17); kontrola treści stron (S16).
- **Co dobę:** kontrola produkcji: `robots.txt` i mapa odpowiadają 200, brak `noindex` na stronach indeksowanych, brak obcych skryptów, ukrytych linków i przekierowań (S16). Problem = zgłoszenie z etykietą `seo-alert`.
- **Co poniedziałek:** raport „SEO – tydzień” z całą rodziną liczb: wyświetlenia, kliknięcia, zapytania, **stan indeksowania obracaną próbką**, status map, czerwone flagi (S15).
- **Po aktualizacji danych GUS:** nowe strony, nowy `lastmod`, mapa i IndexNow idą razem (już działa przez build).
- **Na czasie (D18 w SEO.md, W40-S05…S07):** automat codziennie liczy gorące tematy z czterech źródeł: premiery GUS z ostatnich 7 dni, kalendarz roczny GUS na 21 dni naprzód, coroczne szczyty popytu na 28 dni naprzód i tematy rosnące w Search Console. Rankingi i strony „Nowe dane” tych tematów zajmują do 5 z 10 miejsc na liście dnia i idą do Binga. Odhaczona strona wraca na listę, gdy dostanie nowe dane. Zgłoszenie dnia mówi po polsku, dlaczego dana strona jest na czasie.

Granica: żaden z nich nie „przyspiesza” Google na siłę. Indexing API jest tylko dla ofert pracy i transmisji na żywo, więc go **nie używamy**.

## 5. Co robisz Ty (mało, ale to ono daje pozycje)

**Jednorazowo (15 min, telefon + komputer):**
1. W Search Console dodaj adres e-mail konta usługi (pole `client_email` z klucza) jako użytkownika z uprawnieniem „Pełny” (Ustawienia → Użytkownicy i uprawnienia). Bez tego S14 nie może wysłać mapy. Klucza nie wklejaj nigdzie.
2. Za 24–48 h otwórz Mapy witryn: jeśli nadal „Nie udało się pobrać”, zrób „Sprawdź na żywo” dla `https://faktografia.eu/sitemap.xml` i prześlij zrzut.
3. Po scaleniu S17 w Actions uruchom ręcznie „SEO – IndexNow” (przycisk Run workflow).

**Co tydzień (5 min):** przeczytaj zgłoszenie „SEO – tydzień”; reaguj tylko na punkt „Co wymaga działania”.

**Co miesiąc (30 min + 1 akcja):**
- sesja Claude: „przeanalizuj raporty SEO z ostatniego miesiąca” – razem z rutyną wyróżników z §11 (zapytania „miejsce + temat”, propozycja wag, strażnicy);
- jedna akcja z linkami (SEO.md §6): mapa lub ranking z gotowym obrazkiem do lokalnego portalu, nauczycieli geografii, samorządu albo r/Polska; po publikacji danych GUS jedna mapa na kontach Faktografii z linkiem do rankingu. Nie linkujemy z Wikipedii.

## 6. Oś czasu i oczekiwania (uczciwie, duża niepewność)

| Okres | Co normalne |
|---|---|
| Tydzień 1–2 | Google poznaje mapę; indeksuje pojedyncze strony (dziś 6); Bing dostaje adresy z S17 |
| Tydzień 3–6 | rośnie liczba zaindeksowanych (cel ≥ 80% mapy strony); pierwsze wyświetlenia na długi ogon |
| Tydzień 6–8 | decyzja D7: czy włączyć gminy (`indexGminy`) – tylko jeśli „Wykryto, nie zindeksowano” < 50% stron powiatów |
| Miesiąc 3–6 | pierwsze kliknięcia z rankingów i zestawień; wzrost zależy od linków |
| Miesiąc 6–12 | orientacyjnie kilkaset do kilku tysięcy wejść miesięcznie (SEO.md §2) |

## 7. Mierniki i czerwone flagi (z raportu tygodniowego)

Mierniki: strony zaindeksowane / w mapie (cel ≥ 80%), wyświetlenia, kliknięcia, zapytania z ≥ 1 kliknięciem, Core Web Vitals „Dobre”.
Czerwone flagi (sesja Claude): spadek zaindeksowanych > 20% w tydzień; „Wykryto, nie zindeksowano” > 50% po 8 tygodniach; ręczne działanie lub problem z bezpieczeństwem w GSC; zgłoszenie `seo-alert`; błędy 5xx.

## 8. Backlog jakości (do decyzji właściciela, nie startuje samo)

- **B1:** szablon zdania „F2:najniższa” na 37% stron indeksowanych (próg 30%). **Zastąpione przez W38-H04:** treść i tytuł strony miejsca biorą wyróżniki (różne typy zdań, kara powszechności faktu głównego); po scaleniu H04 sesja sprawdza, czy ostrzeżenie audytu zniknęło. Osobnej poprawki `sentences.ts` nie robimy.
- **B4 (po D10):** gminy do indeksu partiami – przełącznik `indexGminy` w `config/seo.json` z „tak/nie” na próg (ludność, liczba wyróżników); lista dnia (§10) dostaje wtedy gminy z najmocniejszym faktem głównym. Osobne zadanie po decyzji właściciela.
- **B2:** magnes na linki: CSV do pobrania, osadzana mapa (`embed`) i PNG mapy ze znakiem (SEO.md, audyt zewnętrzny).
- **B3:** Bing Webmaster API (zgłaszanie adresów i statystyki do raportu) po decyzji o kluczu jako sekrecie `BING_WEBMASTER_API_KEY`.

## 9. Czego nie robić

Teksty z AI na tysiącach stron; osobne strony „pod frazę” (np. `/gmina/x/lesistosc` dla każdego wskaźnika) – długi ogon zbiera jedna strona miejsca z wyróżnikami i tabelą 20 wskaźników; strony dla miejscowości i par „gmina A vs B”; kupowanie i wymiana linków, katalogi; sztuczne odświeżanie dat; codzienne ręczne zgłaszanie adresów; Indexing API poza ofertami pracy; klucz konta usługi w czacie lub w repo.

## 10. Lista dnia: 10 adresów dziennie (S18, S18b)

**Co robi automat:** co dobę rano wybiera do 10 najważniejszych adresów, które jeszcze nie są odhaczone: najpierw strona główna, potem województwa, powiaty, rankingi i tematy. Gmin, miejscowości i porównań gmin nie wybiera nigdy (zob. §9). Te same adresy od razu wysyła do Binga (IndexNow), a dla Google aktualizuje JEDNO stałe zgłoszenie z etykietą `seo-dzien`, o tytule „SEO – do zgłoszenia w Google (aktualizacja RRRR-MM-DD)”. Nie zakłada nowego co dzień: nadpisuje treść tego samego zgłoszenia.

**Raz przypnij zgłoszenie:** otwórz je na GitHubie → ⋯ (trzy kropki) → „Pin issue”. Automat nie umie tego zrobić sam (brak uprawnień), więc robisz to tylko jeden raz, a zgłoszenie zostaje na górze listy. Jeśli zgłoszenia jeszcze nie ma, uruchom ręcznie w Actions: „SEO – lista dnia” (Run workflow), a potem je przypnij.

**Co robisz Ty (około 5 minut, wystarczy telefon):**
1. Otwórz przypięte zgłoszenie.
2. Dla każdego adresu: Search Console → Sprawdzanie adresu URL → wklej adres → „Poproś o zindeksowanie”.
3. Po zrobieniu odznacz kratkę przy adresie. Odhaczony adres nie wróci już na żadną listę: następnego dnia automat przenosi go do sekcji „Zrobione” na dole zgłoszenia (to jego pamięć, nie ruszaj jej).

Nie zdążyłeś? Nic się nie dzieje: nieodhaczone adresy zostają niezrobione i wracają na listę następnego dnia. Gdyby kiedyś powstało więcej niż jedno zgłoszenie `seo-dzien`, automat zbierze z nich odhaczenia, zostawi najnowsze, a resztę zamknie. Gdy wszystko jest odhaczone, lista jest pusta (zgłoszenie zostaje, z sekcją „Zrobione”).

## 11. Długi ogon: wyróżniki na stronach miejsc (W36–W38, v1.1)

**Cel:** zapytania „{miejsce} + {wskaźnik / statystyki / ludność / dochody / bezrobocie / mieszkania / las}” – tysiące małych fraz, na które Wikipedia i GUS nie mają gotowego zdania. Wygrywa na nie strona, która ma **unikalne zdanie z liczbą, rokiem i porównaniem** w tytule, opisie i nagłówkach. Algorytm i przykłady: `docs/KONCEPT-WYROZNIKI.md`.

**Co dostaje każda strona miejsca (zadanie W38-H04):**
| Element | Skąd | Przykład (powiat tatrzański, dane 2025) |
|---|---|---|
| `<title>` ≤ 65 znaków | fakt główny (wyróżnik nr 1) | „Powiat tatrzański: 73 razy więcej noclegów niż w typowym powiecie” (65 znaków); za długi albo powtórzony → dotychczasowy szablon |
| `meta description` 120–160 znaków | zdanie faktu głównego + drugi wyróżnik + „Dane GUS 2025.” | „Noclegi udzielone turystom: 63 739 na 1000 mieszkańców – 73 razy więcej niż w typowym powiecie (875). …” |
| Sekcja „Co wyróżnia {miejsce}” (H2) | 4–8 kart: liczba, zdanie, mini-kontekst; nagłówek karty „{Temat} – {miejsce}” | „Lesistość – powiat tatrzański” |
| Tabela 20 wskaźników | bez zmian (S06) | każda nazwa wskaźnika w HTML = fraza długiego ogona |
| Linki wewnętrzne | karta → ranking wskaźnika (`/ranking/…`); karta „sąsiedzi” → strony sąsiadów; „Podobne pod względem {temat}” (do 3 miejsc z tym samym faktem głównym); powiat, województwo, bliźniak – bez zmian | |
| Dane strukturalne | `Place` + `additionalProperty` (`PropertyValue`: nazwa, wartość, jednostka) dla wyróżników; `BreadcrumbList` bez zmian; **bez** `FAQPage` | |
| Mapa strony | bez zmian: `lastmod` = data danych, zmienia się tylko przy nowych liczbach | |

**Strażnicy (audyt przy `pnpm build`, S08 + H04):** unikalne tytuły i opisy (błąd); szablon zdania na > 30% stron (ostrzeżenie); ten sam fakt główny (wskaźnik + typ) na > 15% stron poziomu (ostrzeżenie); strona indeksowana z < 4 wyróżnikami (ostrzeżenie); każde zdanie przechodzi słownik tonu (`src/core/facts/tone-guard.ts`).

**Rutyna agenta SEO (sesja Claude co miesiąc, dopisane do §5 „Co miesiąc”):**
1. Z raportów „SEO – tydzień” wypisz zapytania z wyświetleniami w układzie „miejsce + temat” i policz, które wskaźniki (tematy) je dają.
2. Porównaj z wagami kategorii, wpisami wskaźników głównych i `boost` w `config/highlights.json`: temat z wyświetleniami, a rzadko fakt główny → propozycja +0,1; temat bez wyświetleń przez 2 miesiące → −0,1. Najwyżej 3 zmiany na miesiąc, w zwykłym PR z „Po ludzku” (decyduje właściciel; nic nie zmienia się samo).
3. Sprawdź strażników: ostrzeżenia audytu, odsetek stron z ≥ 4 wyróżnikami (cel ≥ 95%), najczęstszy fakt główny (cel ≤ 10% stron poziomu).
4. Przy decyzji D10 (gminy do indeksu): stan „Wykryto, nie zindeksowano” dla powiatów < 50% i ≥ 4 tygodnie po H04 → zaproponuj pierwszą partię gmin (> 10 tys. mieszkańców, ≥ 6 wyróżników; zadanie B4; partiami przyjęte 02.12.2026).

**Czego agent nie robi:** nie dopisuje tekstów spoza szablonów, nie tworzy stron „pod frazę”, nie zmienia wag sam (tylko proponuje w PR), nie rusza tytułów ręcznie dla pojedynczych miejsc.
