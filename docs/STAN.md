# Stan – 22.12.2026

Krótko: strona działa na faktografia.eu. Fale W36–W42 są zrobione i scalone. **Na `main` CI jest czerwone od 14–15.12** (testy strony startowej), a roboty danych mają dwie awarie – opis niżej. 22.12 zrobiono duże porządki repozytorium (wszystko tylko na `main`).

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

## Co jest zepsute teraz (22.12)
1. **CI czerwone na `main` i każdym PR** (tylko e2e strony startowej; testy jednostkowe zielone):
   - brak wzorców zrzutów `c07-start-style` – workflow „Update snapshots” odświeża tylko `design.spec.ts`;
   - `c07-start-style.spec.ts:72` (pola dotykowe na `/`) i niestabilny `c09-layout-guard.spec.ts:45` (zakładki na 360/390 px);
   - skaner sekretów (gitleaks) zgłasza fałszywy alarm w starych plikach `social/` (historia git) przy pełnym skanie.
   Skutek: nocny PR z danymi #795 nie scala się sam od 15.12.
2. **Pętla Kalendarium:** `calendar-board` → commit na `data/library` → Vercel buduje tę gałąź (i pada) → `seo-sitemap-submit` → znowu `calendar-board`. Ok. 650 commitów i nieudanych wdrożeń dziennie. Naprawa w toku porządków 22.12 (wyłączenie wdrożeń gałęzi robotów w `vercel.json`, Kalendarium bez `workflow_run`).
3. **Robot biblioteki pada od 16.12:** `library/calendar.json` ma ponad 100 MB (limit GitHuba), push jest odrzucany, biblioteka stoi. Trzeba podzielić księgę na mniejsze pliki.
4. PR Dependabota #794 (24 pakiety) – wszystkie e2e czerwone (nowy Playwright bez nowego obrazu CI, start za ciężki). Nie scalać.

## Porządki 22.12.2026
- Gałęzie: zostają tylko `main`, `data/library` i `data/nightly`. Materiały social z 3 gałęzi scalone do `main`; szkic „Inflacja w województwach” opisany w `tasks/POMYSLY.md` (INF), gałąź usunięta.
- Dokumenty: 20 → 7 plików (`README.md` = mapa repo). Usunięte: STAN-ARCHIWUM, docs/README, FALE (→ ARCHITEKTURA §3–4), INSPIRACJE (→ ELEMENTY), data-sources (→ ARCHITEKTURA §5.4), SEO-AUTOMAT (→ SEO §9), 3× KONCEPT (→ CIEKAWOSTKI), stare raporty. Raporty robotów: `docs/raporty/`.
- Zadania: 20 zrobionych plików W39–W42 usunięte; `tasks/POMYSLY.md` oczyszczony.
- Martwy kod, nieużywane skrypty i ciężkie pliki social usunięte (historia git).

## Do zrobienia przez właściciela
1. Po naprawie workflow „Update snapshots”: uruchomić go (wzorce `c07` i `design`) i sprawdzić, że CI na `main` jest zielone.
2. Sprawdzić, że nocny PR z danymi (#795 albo nowszy) scalił się sam (Actions → „Merge data”).
3. Zamknąć PR #794 (Dependabot); stare zgłoszenia #447 i #756 (awarie robotów sprzed tygodni) oraz zdublowane „SEO – tydzień”.
4. W Vercel sprawdzić, że gałąź `data/library` nie buduje się już przy każdym commicie.
5. Dalej co dzień: lista dnia (`docs/SEO.md` §9.3); co tydzień: zgłoszenie „SEO – tydzień”.
6. Zdecydować: inflacja (INF) – biblioteka czy wskaźniki główne; kolejne zadania z „Gotowe do zlecenia” w `tasks/POMYSLY.md`.

## Do sprawdzenia na stronie (telefon)
- `/` – wybór miejsca → „Co wyróżnia…”: czy karty mają różne, sensowne fakty i czy jest karta „Jedyne w Polsce”.
- `/powiat/…` i `/wojewodztwo/…` – tytuł zaczyna się od liczby mieszkańców i województwa.
- `/ranking/przecietna-pow-uzytkowa-1-mieszkania/wojewodztwa` (60572) – pytania i odpowiedzi, „Co ciekawego”.

## Decyzje (najnowsze na górze, 1 linia, kto)
- 22.12.2026 · **Porządki:** wszystko tylko na `main` (porządki bez PR, na polecenie właściciela); gałęzie robotów `data/library` i `data/nightly` zostają; szkic inflacji – do pomysłów; martwy kod, stare dokumenty i zrobione zadania usunięte (Claude, na polecenie właściciela)
- 14.12.2026 · **W40-T01:** zgoda na dopasowanie istniejących testów e2e do obecnego wyglądu; testów pokazujących prawdziwy błąd nie osłabiamy (właściciel)
- 14.12.2026 · **D19:** strony miast i powiatów zaczynają się od liczby mieszkańców i województwa (właściciel, `docs/SEO.md`)
- 14.12.2026 · **Aktualizacja 24 pakietów (#775) cofnięta** – start strony przekroczył 260 KB; aktualizacje tylko małymi grupami z podbiciem obrazu Playwright (Claude)
- 13.12.2026 · **SEO v2:** D13 (9 zmiennych z biblioteki z rankingami), D17 (ceny mieszkań, miesięczne bezrobocie), D18 (automat „na czasie”) zatwierdzone (właściciel)
- 02.12.2026 · **Wyróżniki:** jeden mechanizm ciekawostek, cała biblioteka GUS, tytuły stron miejsc z najmocniejszego faktu, gminy do Google partiami (właściciel: „resztę decyzji podejmij sam”)
- 30.11.2026 · **Social:** nowy plan marketingowy w `social/` zastąpił stare wytyczne (właściciel); od 22.12 start: `social/README.md`, strategia `social/wiedza/STRATEGIA.md`
- 22.11.2026 · **SEO, D1:** domena główna faktografia.eu (`.pl` zajęta); Search Console, Bing, przekierowanie www, sekret `GSC_SERVICE_ACCOUNT` podpięte (właściciel)
- Starsze decyzje: historia git tego pliku (`git log -p docs/STAN.md`).
