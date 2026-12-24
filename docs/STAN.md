# Stan – 24.12.2026

Krótko: strona działa na faktografia.eu. Fale W36–W42 są zrobione i scalone. Testy na `main` są zielone od 22.12, robot biblioteki GUS znów działa. 24.12 weszły pakiet 1 SEO (#798) oraz filmy i porządki (#797). Czekają dwa PR-y: #799 (pakiety 2 i 3 SEO) i nocny z danymi #795. Social: filmy gotowe na każdy dzień do 16.01.

## Co działa
| Co | Gdzie zobaczyć |
|---|---|
| Strona startowa `/` z „Odkryciami” i panelem „Co wyróżnia {miejsce}” | faktografia.eu |
| Mapa `/mapa`: wskaźniki, biblioteka GUS, profil miejsca z wyróżnikami, porównanie | faktografia.eu/mapa |
| Strony statyczne: województwa, powiaty, gminy (gminy `noindex`), rankingi, tematy, zestawienia, „Nowe dane GUS” – 477 adresów w mapie strony | `/wojewodztwo/…`, `/powiat/…`, `/ranking/…` |
| Wyróżniki miejsc (cała biblioteka GUS, typ J „jedyne w Polsce”, sito jakości) | `docs/CIEKAWOSTKI.md` część C |
| SEO: mapa strony do Google co dobę, IndexNow, strażnik produkcji, raport tygodniowy, lista dnia (10 adresów) | `docs/SEO.md` §9 |
| Social: filmy na 24.12–16.01, po jednym dziennie; co poszło, co nie | `social/PLAN.md`, `social/MATERIALY.md` |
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
| SEO, pakiet 1 (D20) | strona główna z opisowym tytułem i stałymi linkami, jaśniejsze rankingi mieszkań, alarmy o skokach wyświetleń i zaległych danych, szkic do redakcji | #798 (24.12) |
| Social | plan od nowa, 24 filmy na 24.12–16.01, skrócona wiedza, aktualny STAN | #797 (24.12) |

**Czeka na decyzję właściciela – #799** (otwarty 24.12, inna sesja): pakiety 2 i 3 SEO, czyli bezrobocie co miesiąc, 7 nowych rankingów, zrozumiałe nazwy ok. 1300 wskaźników i nowe początki stron miejsc. Co obejrzeć na podglądzie: opis tego PR. Po scaleniu trzeba sprawdzić pierwszą noc robota, bo miesięcznego bezrobocia nie wypróbowano na żywym GUS.

## Awarie i naprawy (stan na 24.12)
1. **Czerwone testy przeglądarkowe – naprawione** (było ok. 60). Limit czasu podniesiony z 20 do 30 minut (decyzja właściciela 22.12). Pełny przebieg na `main` 22.12 jest zielony.
2. **Pętla Kalendarium – naprawiona:** „Calendar board” działa co 6 godzin, a nie po każdym innym robocie (było ok. 650 commitów dziennie).
3. **Robot biblioteki stał od 16.12 – naprawiony i potwierdzony:** cztery kolejne przebiegi „Fetch library” 22–23.12 są zielone, `library/calendar.json` ma ok. 0,9 MB (limit GitHuba to 100 MB).
4. **Nocny PR z danymi #795 czeka.** Jego testy poszły 20.12, przed naprawami, i nie powtórzą się same: robot uruchamia je tylko, gdy zapisze nowe dane. W PR są wyłącznie odświeżone wyróżniki miejsc (16 plików), nie nowe liczby GUS. Najbliższe pełne odświeżenie: niedziela 27.12, wtedy robot buduje PR od nowa z aktualnego `main`. Alarm skanera sekretów w tym PR (8 trafień) jest fałszywy: to nazwy plików z napisami w starych commitach, na `main` już wykluczone.
5. PR Dependabota #794 (24 pakiety) – zamknięty bez scalania: psuje testy i start strony jest za ciężki.
6. **Drżące napisy w filmach – naprawione 24.12.** W 4 z 24 filmów drżał tytuł na początku (P12, P13, P15, P18), w 4 innych migał napis przy skali (N31, P02, P07, P17). Na Dysku są nowe wersje z dopiskiem „(POPRAWIONY)”, stare trafiły do kosza. Generator sam przerywa pracę, gdy napisy by drżały.

## Porządki 22–23.12.2026
- Gałęzie: na stałe zostają `main`, `data/library` i `data/nightly`; zbędne usuwa właściciel (lista niżej). Materiały social z 3 gałęzi scalone do `main`; szkic „Inflacja w województwach” opisany w `tasks/POMYSLY.md` (INF).
- Dokumenty: 20 → 7 plików (`README.md` = mapa repo). Usunięte: STAN-ARCHIWUM, docs/README, FALE (→ ARCHITEKTURA §3–4), INSPIRACJE (→ ELEMENTY), data-sources (→ ARCHITEKTURA §5.4), SEO-AUTOMAT (→ SEO §9), 3× KONCEPT (→ CIEKAWOSTKI), stare raporty. Raporty robotów: `docs/raporty/`.
- Zadania: 20 zrobionych plików W39–W42 usunięte; `tasks/POMYSLY.md` oczyszczony.
- Automaty: 15 → 9 (spis: `README.md`).
- Social (23.12): `social/wiedza/` skrócona do tego, co obowiązuje; zasady i wyniki na nowych seriach.
- Martwy kod, nieużywane skrypty i ciężkie pliki social usunięte (historia git).

## Do zrobienia przez właściciela
1. Usunąć na GitHubie ([Branches](https://github.com/olubiec/faktografia-atlas/branches/all)) stare gałęzie `claude/…`, `dependabot/…` i `data/bdl-fixtures`. **Zostawić:** `main`, `data/library`, `data/nightly` oraz:
   - `claude/lucid-einstein-k9pkgn` – otwarty PR #799, do czasu scalenia,
   - `claude/S19` – strona `/kalendarium` z kalendarzem miesięcznym, niescalona; zdecydować, czy ją chcemy,
   - `claude/inflacja-wojewodztwa` – szkic INF, do decyzji z punktu 7.

   W prywatnym repo `rolki` **nie usuwać** `claude/lucid-bohr-qcctsp`: jest tam nowy generator filmów z poprawką drżenia, jeszcze nie na `main` tamtego repo. Tak samo nazwana gałąź w tym repo jest już na `main`.
2. Obejrzeć podgląd #799 i zdecydować o scaleniu.
3. Po niedzieli 27.12 sprawdzić, że nocny PR z danymi (#795 albo nowszy) scalił się sam. Zielony przebieg „Merge data” tego nie dowodzi, trzeba spojrzeć na listę PR-ów.
4. Zamknąć stare zgłoszenia: awarie #447 i #756 oraz raporty „SEO – tydzień” #670, #671, #778 i #792 (najnowszy, #796, zostaje).
5. Vercel **nadal próbuje budować** `data/library` przy każdym commicie robota i za każdym razem kończy się to błędem (sprawdzone 24.12). Blokada z `vercel.json` na `main` tam nie działa, bo na tej gałęzi nie ma tego pliku. Strona na tym nie cierpi, ale każda próba zużywa dzienny limit wdrożeń (100). Naprawa to małe zadanie: robot dopisuje `vercel.json` z tą samą blokadą na `data/library`. Do zlecenia.
6. Dalej co dzień: lista dnia (`docs/SEO.md` §9.3); co tydzień: zgłoszenie „SEO – tydzień”.
7. Zdecydować: inflacja (INF) – biblioteka czy wskaźniki główne; kolejne zadania z „Gotowe do zlecenia” w `tasks/POMYSLY.md`.
8. Social: codziennie wrzucić film z Dysku (`social/PLAN.md`); ok. 10.01 przesłać statystyki TikToka do oceny nowych serii.

## Do sprawdzenia na stronie (telefon)
- `/` – wybór miejsca → „Co wyróżnia…”: czy karty mają różne, sensowne fakty i czy jest karta „Jedyne w Polsce”.
- `/powiat/…` i `/wojewodztwo/…` – tytuł zaczyna się od liczby mieszkańców i województwa.
- `/ranking/przecietna-pow-uzytkowa-1-mieszkania/wojewodztwa` (60572) – pytania i odpowiedzi, „Co ciekawego”.

## Decyzje (najnowsze na górze, 1 linia, kto)
- 23.12.2026 · **SEO, D20:** pakiet 1 – strona główna, rankingi mieszkań, automaty (właściciel, `docs/SEO.md`)
- 23.12.2026 · **Social:** plan i generator filmów od nowa – jeden film dziennie o 17:30, tryb nocny, serie „Światła”, „Jedno miejsce”, „Lata lecą” (`social/ZASADY.md`; na polecenie właściciela)
- 22.12.2026 · **Strony i telefon:** `/biblioteka` przekierowuje na wybór danych na mapie; `/porownaj` zostaje osobną stroną; na telefonie pasek wskaźnika stoi nad paskiem zgody (właściciel)
- 22.12.2026 · **Porządki:** wszystko tylko na `main` (porządki bez PR, na polecenie właściciela); gałęzie robotów `data/library` i `data/nightly` zostają; szkic inflacji – do pomysłów; martwy kod, stare dokumenty i zrobione zadania usunięte (Claude, na polecenie właściciela)
- 14.12.2026 · **W40-T01:** zgoda na dopasowanie istniejących testów e2e do obecnego wyglądu; testów pokazujących prawdziwy błąd nie osłabiamy (właściciel)
- 14.12.2026 · **D19:** strony miast i powiatów zaczynają się od liczby mieszkańców i województwa (właściciel, `docs/SEO.md`)
- 14.12.2026 · **Aktualizacja 24 pakietów (#775) cofnięta** – start strony przekroczył 260 KB; aktualizacje tylko małymi grupami z podbiciem obrazu Playwright (Claude)
- 13.12.2026 · **SEO v2:** D13 (9 zmiennych z biblioteki z rankingami), D17 (ceny mieszkań, miesięczne bezrobocie), D18 (automat „na czasie”) zatwierdzone (właściciel)
- 02.12.2026 · **Wyróżniki:** jeden mechanizm ciekawostek, cała biblioteka GUS, tytuły stron miejsc z najmocniejszego faktu, gminy do Google partiami (właściciel: „resztę decyzji podejmij sam”)
- 30.11.2026 · **Social:** nowy plan marketingowy w `social/` zastąpił stare wytyczne (właściciel); od 22.12 start: `social/README.md`, tło `social/wiedza/STRATEGIA.md`
- 22.11.2026 · **SEO, D1:** domena główna faktografia.eu (`.pl` zajęta); Search Console, Bing, przekierowanie www, sekret `GSC_SERVICE_ACCOUNT` podpięte (właściciel)
- Starsze decyzje: historia git tego pliku (`git log -p docs/STAN.md`).
