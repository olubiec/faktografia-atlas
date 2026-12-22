# Stan – 22.12.2026

Krótko: strona działa na faktografia.eu. Fale W36–W42 są zrobione i scalone. CI na `main` jest czerwone (ok. 57 testów przeglądarkowych do przejrzenia), roboty danych naprawiono 22.12 – opis niżej. 22.12 zrobiono duże porządki repozytorium (wszystko tylko na `main`).

## Co działa
| Co | Gdzie zobaczyć |
|---|---|
| Strona startowa `/` z „Odkryciami” i panelem „Co wyróżnia {miejsce}” | faktografia.eu |
| Mapa `/mapa`: wskaźniki, biblioteka GUS, profil miejsca z wyróżnikami, porównanie | faktografia.eu/mapa |
| Strony statyczne: województwa, powiaty, gminy (gminy `noindex`), rankingi, tematy, zestawienia, „Nowe dane GUS” – 477 adresów w mapie strony | `/wojewodztwo/…`, `/powiat/…`, `/ranking/…` |
| Wyróżniki miejsc (cała biblioteka GUS, typ J „jedyne w Polsce”, sito jakości) | `docs/CIEKAWOSTKI.md` część C |
| SEO: mapa strony do Google co dobę, IndexNow, strażnik produkcji, raport tygodniowy, lista dnia (10 adresów) | `docs/SEO.md` §9 |
| Materiały social: co poszło, co nie | `social/MATERIALY.md` |
| Nocne dane GUS (PR z `data/nightly`, scalany sam przy zielonym CI) | Actions → „Fetch data”, „Merge data” |
| Biblioteka GUS na gałęzi `data/library` (strona czyta ją na żywo) | `README.md` → Gałęzie |

## Zrobione od 30.11 (fale W36–W42)
| Fala | Co dało | PR |
|---|---|---|
| W36–W38 (H01–H05) | wyróżniki miejsc: jeden mechanizm dla startu, profilu i stron miejsc | 02.12 |
| SEO v2 | plan z danych Search Console, decyzje D11–D19 (`docs/SEO.md`) | 13.12 |
| W39 | start lżejszy (biblioteka i mapa dopiero po pierwszym ruchu), opis rankingu od odpowiedzi | #771, #773, #774 |
| W40 | pytania i odpowiedzi na rankingach, tytuły miejsc od liczby mieszkańców (D19), linki miejsce → ranking, lista dnia „gorące najpierw”, kalendarz roczny GUS i kalendarz popytu, naprawa raportu tygodniowego, tytuły rankingów słowami z wyszukiwarki | #776, #779, #782–#785 |
| W40-T01 | dopasowanie testów e2e – **tylko część 1** (reszta: `tasks/POMYSLY.md` T01b) | #777 |
| W41 | „N. miejsce w Polsce” w zdaniach, sito jakości wyróżników, ranking powierzchni 1 mieszkania (60572), strona miejsca na jednym silniku, karty na stronie miejsca | #781, #782, #791 |
| W42 | typ J „jedyne w Polsce”, cała biblioteka dla gmin, „Co ciekawego w tym rankingu”, H10 jakość faktów gminnych | #782 |
| SEO | wysyłka mapy strony do Google po wdrożeniu i co dobę | #793 |

## Awarie i naprawy (22.12)
1. **Czerwone testy przeglądarkowe – naprawione** (było ok. 60): część opisywała stary wygląd, kilka pokazywało prawdziwe błędy strony (dolny pasek pod pytaniem o zgodę, gubione naciśnięcia „+”, zbędne pobieranie spisu biblioteki przy wejściu na mapę, znikające wskaźniki profilu przy braku sieci). Na GitHubie każda z 4 części przeszła, ale nie w jednym przebiegu: część czasem przekracza limit 20 minut bez żadnej porażki. Propozycja: limit 30 minut (`.github/workflows/ci.yml`), czeka na zgodę właściciela.
2. **Pętla Kalendarium – naprawiona:** „Calendar board” działa co 6 godzin, a nie po każdym innym robocie (było ok. 650 commitów dziennie).
3. **Robot biblioteki stał od 16.12 – naprawiony w kodzie:** `library/calendar.json` przekraczał limit GitHuba 100 MB; bez zbędnych wpisów ma ok. 0,6 MB. Do potwierdzenia po najbliższym przebiegu „Fetch library”.
4. **Nocne dane stoją od 15.12 (PR #795):** wejdą same, gdy CI będzie zielone.
5. PR Dependabota #794 (24 pakiety) – nie scalać: psuje testy i start strony jest za ciężki.

## Porządki 22.12.2026
- Gałęzie: zostają tylko `main`, `data/library` i `data/nightly`. Materiały social z 3 gałęzi scalone do `main`; szkic „Inflacja w województwach” opisany w `tasks/POMYSLY.md` (INF). Zbędne gałęzie `claude/…` i `data/bdl-fixtures` usuwa właściciel (sesja w chmurze nie ma do tego prawa).
- Dokumenty: 20 → 7 plików (`README.md` = mapa repo). Usunięte: STAN-ARCHIWUM, docs/README, FALE (→ ARCHITEKTURA §3–4), INSPIRACJE (→ ELEMENTY), data-sources (→ ARCHITEKTURA §5.4), SEO-AUTOMAT (→ SEO §9), 3× KONCEPT (→ CIEKAWOSTKI), stare raporty. Raporty robotów: `docs/raporty/`.
- Zadania: 20 zrobionych plików W39–W42 usunięte; `tasks/POMYSLY.md` oczyszczony.
- Automaty: 15 → 9 (spis: `README.md`).
- Martwy kod, nieużywane skrypty i ciężkie pliki social usunięte (historia git).

## Do zrobienia przez właściciela
0. Usunąć na GitHubie ([Branches](https://github.com/olubiec/faktografia-atlas/branches/all)) wszystko poza `main`, `data/library` i `data/nightly`. Vercel: pętla zużyła limit wdrożeń, nowa wersja strony wejdzie po jego odnowieniu (ok. 23.12) – wtedy „Redeploy” ostatniego commita z `main`.
1. Zdecydować o limicie czasu testów na GitHubie (20 → 30 minut) – bez tego CI bywa przerywane i nocne dane mogą nie wejść same na `main`.
2. Sprawdzić, że nocny PR z danymi (#795 albo nowszy) scalił się sam (Actions → „Merge data”).
3. Zamknąć stare zgłoszenia #447 i #756 (awarie robotów sprzed tygodni) oraz zdublowane „SEO – tydzień”.
4. W Vercel sprawdzić, że gałąź `data/library` nie buduje się już przy każdym commicie.
5. Dalej co dzień: lista dnia (`docs/SEO.md` §9.3); co tydzień: zgłoszenie „SEO – tydzień”.
6. Zdecydować: inflacja (INF) – biblioteka czy wskaźniki główne; kolejne zadania z „Gotowe do zlecenia” w `tasks/POMYSLY.md`.

## Do sprawdzenia na stronie (telefon)
- `/` – wybór miejsca → „Co wyróżnia…”: czy karty mają różne, sensowne fakty i czy jest karta „Jedyne w Polsce”.
- `/powiat/…` i `/wojewodztwo/…` – tytuł zaczyna się od liczby mieszkańców i województwa.
- `/ranking/przecietna-pow-uzytkowa-1-mieszkania/wojewodztwa` (60572) – pytania i odpowiedzi, „Co ciekawego”.

## Decyzje (najnowsze na górze, 1 linia, kto)
- 22.12.2026 · **Strony i telefon:** `/biblioteka` przekierowuje na wybór danych na mapie; `/porownaj` zostaje osobną stroną; na telefonie pasek wskaźnika stoi nad paskiem zgody (właściciel)
- 22.12.2026 · **Porządki:** wszystko tylko na `main` (porządki bez PR, na polecenie właściciela); gałęzie robotów `data/library` i `data/nightly` zostają; szkic inflacji – do pomysłów; martwy kod, stare dokumenty i zrobione zadania usunięte (Claude, na polecenie właściciela)
- 14.12.2026 · **W40-T01:** zgoda na dopasowanie istniejących testów e2e do obecnego wyglądu; testów pokazujących prawdziwy błąd nie osłabiamy (właściciel)
- 14.12.2026 · **D19:** strony miast i powiatów zaczynają się od liczby mieszkańców i województwa (właściciel, `docs/SEO.md`)
- 14.12.2026 · **Aktualizacja 24 pakietów (#775) cofnięta** – start strony przekroczył 260 KB; aktualizacje tylko małymi grupami z podbiciem obrazu Playwright (Claude)
- 13.12.2026 · **SEO v2:** D13 (9 zmiennych z biblioteki z rankingami), D17 (ceny mieszkań, miesięczne bezrobocie), D18 (automat „na czasie”) zatwierdzone (właściciel)
- 02.12.2026 · **Wyróżniki:** jeden mechanizm ciekawostek, cała biblioteka GUS, tytuły stron miejsc z najmocniejszego faktu, gminy do Google partiami (właściciel: „resztę decyzji podejmij sam”)
- 30.11.2026 · **Social:** nowy plan marketingowy w `social/` zastąpił stare wytyczne (właściciel); od 22.12 start: `social/README.md`, strategia `social/wiedza/STRATEGIA.md`
- 22.11.2026 · **SEO, D1:** domena główna faktografia.eu (`.pl` zajęta); Search Console, Bing, przekierowanie www, sekret `GSC_SERVICE_ACCOUNT` podpięte (właściciel)
- Starsze decyzje: historia git tego pliku (`git log -p docs/STAN.md`).
