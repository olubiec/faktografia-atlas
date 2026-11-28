# Archiwum STAN.md (stan z 28.10.2026 i starsze wpisy)

Przeniesione z `docs/STAN.md`, bo plik ma limit ok. 100 linii (test `docs-no-conflict-markers`). Najnowsze wpisy są w STAN.md.

## Pomiar fal (F1–F13)
- F1–F7: 33 zadania; część PR-ów (np. W2.1, W2.13, W1.10, W0.1) wymagała 2–3 prób; W2.21 miał jedną nieudaną próbę Julesa. Dokładne liczby poprawek nie były zbierane po zatrzymaniu automatu (25.10).
- Od F8: po każdej fali jedna linia w tej sekcji (zadania · PR-y poprawione · Twoje minuty) – dopisuje Claude przy kolejnej fali.
- F8: 6 zadań, 6 PR-ów scalonych (#325–#330). F8b: 3 zadania, 3 PR-y scalone (#356–#358), plus 2 PR-y Claude (#350 kontrakt, #351 formularz). Liczby prób Julesa i Twoje minuty nie były zbierane.
- F9: 7 zadań, 7 PR (#373–#379). F10: 7 zadań, 7 PR (#389–#395). F11: 3 zadania, 3 PR (#399–#401). F12: 2 zadania, 2 PR (#404, #405); po F12 CI na `main` czerwone (wyścig w teście W2.37) → poprawka Claude #408, PR Julesa #407 odrzucony. F13: 4 zadania, 4 PR (#414–#417; #414 po jednym ponowieniu CI), start 16:47, ostatni PR scalony 17:52 (ok. 1 h 5 min); prompty F13 jako #409. F11–F13 scalane przez skrypt nadzorujący Claude, Twoje minuty na scalanie: 0. Dokładne liczby poprawek Julesa dla F9–F12 nie były zbierane.

## Sesja S20/S21: szczegóły fal F8–F14 (stan 28.10.2026)
- **F8** (6): W1.15 · W1.16 · W1.21 · W1.22 · W1.23 · W1.24 · **F9** (7): W1.17 · W1.18 · W1.19 · W1.20 · W2.27 · W2.34 · W2.35 · **F10** (7): W2.24 · W2.28 · W2.29 · W2.30 · W2.31 · W2.33 · W2.38 (nowe po researchu rundy 3: arkusz na telefonie) · **F11** (3): W2.25 · W2.32 · W2.36 · **F12** (2): W2.26 · W2.37.
- **Punkty kontrolne:** K6 = S20 (miasto i wieś) · K7 = S21 (biblioteka GUS) – **czekają na Twoje obejrzenie na podglądzie** (najlepiej z telefonu). K6 z liczbami dopiero po scaleniu danych z `data/nightly` (patrz „Znane problemy”).
- **F8b zamknięta 26.10.2026** (3/3: W1.25 #358 · W1.26 #357 · W1.27 #356). **F9 zamknięta 27.10.2026 (7/7, PR #373–#379).** **F10 zamknięta 27.10.2026 (7/7, PR #389–#395).** **F11 zamknięta 28.10.2026 (3/3: W2.36 #399 · W2.32 #400 · W2.25 #401).** **F12 zamknięta 28.10.2026 (2/2: W2.37 #404 · W2.26 #405).** **F13 zamknięta 28.10.2026 (4/4, zadania tylko-testowe: T13.4 #415 · T13.3 #414 · T13.2 #417 · T13.1 #416)** plus poprawka testu W2.37 (#408) – patrz „Decyzje”. **CI na `main` zielone (commit 3c38f23).** Przed W2.35 test linku „Zamów” na drugim koncie nadal do zrobienia (5 min).
- **F14 (szlif, pętla Jules Loop od 28.10.2026):** W3.8 kreskowanie „brak danych” · W3.9 rozbicie TrendChart (W14-*). **Poza kolejką:** W1.9 (teksty objaśnień – Twoja akceptacja), W3.5, W3.7 (spike podkładu – po K7) i „Później”; kroki Claude w workflow (`.github/`) – ARCHITEKTURA §4 „Poza falami”.

## Decyzje 21.10–25.10.2026
- 25.10.2026 · Raporty R1–R5 zweryfikowane (weryfikacja-raportow-v2.md (historia git)): zero wymian własnych komponentów na pakiety teraz; szablonów nie bierzemy; prerender RR8 odpada (tryb framework); rozpiska N1–N12 w zadania-fala-8.md (historia git), wchodzi do planu po decyzjach D1–D5; plan S22 nie wchodzi do ARCHITEKTURA ani kolejki – decyzja właściciela (Ty, czat Claude)
- 25.10.2026 · Research kierujemy na audyt tego, co już zrobione (szablon stron, strona główna, animacje, własne komponenty) i na gotowce pod S20–S21; wzorce z cudzych repozytoriów wolno studiować i przepisać po swojemu tylko z wpisu w `docs/INSPIRACJE.md` (licencja MIT/BSD/ISC/Apache-2.0/CC0); zmiana zasady w `AGENTS.md` (Ty, czat Claude)
- 25.10.2026 · **Plan S20 + S21** zatwierdzony do realizacji: 24 małe zadania w falach F8–F12, ≤ 7 w fali (Jules lepiej radzi sobie z małymi zadaniami; limit 15 naraz) (Ty, czat Claude)
- 25.10.2026 · **Ręczna pętla:** Ty scalasz, Claude puszcza kolejne (`start-tasks.mjs`); automat zatrzymany (`automat-stop` na #221); limity w kolejce podniesione do 15 naraz (Ty, czat Claude)
- 25.10.2026 · K1–K5 zaakceptowane przez właściciela; uwagi do poprawek później, jako małe zadania (Ty)
- 25.10.2026 · **S20: blok w profilu, bez map** – zwijany blok „Miasto i obszar wiejski” (14 wskaźników), jeden dodatkowy plik na województwo ładowany dopiero po rozwinięciu; bez obrysów części gminy i bez dochodów/wydatków (Claude, decyzja produktowa do zmiany na życzenie)
- 25.10.2026 · **S21 v1 bez mapy dla wskaźnika z biblioteki** – katalog, szukanie, filtry, ranking, CSV, zamówienie; mapa i karty PNG z biblioteki do „Później”; zamówienia = zgłoszenie na GitHubie czytane ręcznie (Claude)
- 25.10.2026 · **Magazyn biblioteki:** docelowo Cloudflare R2 (raport Deep Research zweryfikowany: cennik potwierdzony drugim źródłem, 10 GB bezpłatnie, egress 0); do czasu przejścia gałąź `data/library` + adres w jednym miejscu (`VITE_LIBRARY_BASE`) – przejście na R2 bez zmian w kodzie stron (Claude, tymczasowa)
- 25.10.2026 · **SEO podstron gmin odłożone:** raport Deep Research błędnie uznał limit 2048 „routes” na Vercel za blokadę dla 2500 stron statycznych (dokumentacja: liczą się reguły z `vercel.json`, plików wyjściowych nie ograniczono); ryzyko „scaled content abuse” i brak gotowej treści – wrócić po K7 (Claude)
- 25.10.2026 · **Zbiorczy eksport BDL:** raport zweryfikowany częściowo – liczba „1 mln zapytań” błędna (nasz pomiar: ~38 zapytań na wskaźnik, ok. 1000 wskaźników tygodniowo), ścieżka „Pobrane podgrupy” i adres e-mail sekretariatu niepotwierdzone; formularz GUS i telefon potwierdzone; tekst pisma gotowy (Claude)
- 25.10.2026 · Ręcznie uruchomiony pierwszy przebieg „Fetch library” (poprzednio workflow nigdy nie biegł mimo wpisu „działa”) (Claude)
- 24.10.2026 · W1.11 zrobione: raport Deep Research zweryfikowany na nagraniach BDL – podział miasto/wieś **istnieje** (kody 4 i 5) dla 14 z 16 wskaźników gminnych; w dochodach/wydatkach to fałszywe zera; robimy w sesji S20 po K5 (Ty, czat Claude)
- 24.10.2026 · **Pełny automat** prowadzi fale do końca (S14–S19): Jules przez etykietę `jules`, scalanie po `check-pr` i zielonym CI, Twoja ocena na punktach kontrolnych K1–K5 nie blokuje (poprawki jako nowe zadania); zmienia zasadę WORKFLOW „ręczne wklejanie” i bramkę „ocena przed falą” (Ty, czat Claude)
- 24.10.2026 · Posłaniec = zadanie cykliczne co godzinę 7–23 na tanim modelu, decyzje podejmuje skrypt `scripts/ops/automat.mjs`; Naprawiacz raz dziennie (Ty, czat Claude)
- 24.10.2026 · `STAN.md` aktualizuje automat tylko na punktach kontrolnych (blok „Postęp”), nie po każdej fali (Ty, czat Claude)
- 24.10.2026 · W2.4 może zmienić dokładnie dwa testy mobilne (`home.spec.ts`, `picker-scroll.spec.ts`) tak, jak opisuje ARCHITEKTURA §3; W2.5 zdejmuje `fixme` (Ty, czat Claude)
- 24.10.2026 · Automat może sam nałożyć `aktualizuj-zrzuty` raz na PR, gdy czerwone są tylko zrzuty (Ty, czat Claude)
- 24.10.2026 · W1.9 poza automatem (czeka na Twoją akceptację tekstów); W3.5 do „Później” (Ty, czat Claude)
- 24.10.2026 · PR-y #210, #215, #217 zamknięte – zadania W3.1, W2.4, W2.6 wracają przez automat od nowa (Ty, czat Claude)
- 24.10.2026 · Nowe: S19 „Pobierz i udostępnij” (karty PNG w 4 formatach, CSV, systemowe udostępnianie; bez nowych pakietów) i dwie mapki w porównaniu – pomysły właściciela; „generator karuzel” zawężony do serii slajdów pod konta Faktografii (osobne repo) (Ty, czat Claude)
- 24.10.2026 · Wycofany test W2.3 (#216) przez #218, bo `main` był czerwony: test szukał rankingu i zakładek, których nie ma (W2.1/W2.2 niewykonane). Wraca w F3′ po W2.1 i W2.2 (Ty, czat Claude)
- 24.10.2026 · PR #208 zastąpiony czystym #219; #210, #215, #217 wstrzymane (zależności i naruszenia AGENTS.md) (Ty, czat Claude)
- 22.10.2026 · Zadanie W1.3 (BottomSheet) wykonane (PR #207) – poza kolejnością fal (Ty)
- 22.10.2026 · Plan przebudowany wg v5.3: wszystkie zadania wg warstw (33 dla Julesa) i 14 fal F1–F14 z tabelą kolizji w ARCHITEKTURA.md; prompty pisze właściciel innym narzędziem z zadań §3, dlatego docs/prompty/ usunięty; logika W1 dla S15–S18 robiona wcześniej, równolegle z profilem (Ty, czat Claude)
- 22.10.2026 · WORKFLOW v5.3: warstwy W0–W3 i pliki-węzły w `docs/ARCHITEKTURA.md` (zastępuje TECHNIKA.md i PLAN.md), rejestr licencji `docs/ELEMENTY.md`, STAN aktualizowany po każdej fali; baza: od zera (Ty, czat Claude)
- 22.10.2026 · Usunięty duplikat projektu Vercel; GitHub usuwa gałęzie po scaleniu automatycznie (Ty)
- 21.10.2026 · Proces WORKFLOW UNIWERSALNY v5.1 (fale, gotowe elementy, tryby czatu); CI wg §10.5 (zadania `testy`, `bezpieczenstwo`); `MASTER_PLAN.md` usunięty (Ty, czat Claude)
- 21.10.2026 · Stary Autopilot i „Zgody” wyłączone w GitHub, ich Issues zamknięte, etykiety starego procesu usunięte, stare gałęzie usunięte (Ty, czat Claude)
- 21.10.2026 · Nocne PR-y z danymi bez auto-scalania; wrócić, gdy będą ≥ 2 tygodniowo (v5.3 §12) (Ty, czat Claude)
- 21.10.2026 · Plan: S15 telefon, S16 płynne wejście w głąb „kafelek po kafelku”, S17 objaśnienia, S18 porównanie; profil na telefonie (dawne S14.5) w S15 (Ty, czat Claude)
- 21.10.2026 · PR #199 (S14.3) zamknięty – dwa zakreślenia, własne czytanie adresu, zmienione testy; S14.3 od nowa. PR #198 (S14.10) – scalić po obejrzeniu podglądu (Ty, czat Claude)
- 21.10.2026 · Kontekst „na tle kraju” liczony automatycznie z danych, ręczne objaśnienia opcjonalne (Ty, czat Claude)
- 21.10.2026 · S14 = profil miejsca wg makiety 03 (Ty, czat Claude)

## Przeniesione ze STAN.md 20.11.2026 (U00): starsze sekcje opisu z 28.10
_Skrócono STAN.md do limitu 110 linii; treść bez zmian: „Co działa”, „Sesja teraz”, „Plan”, „Przypomnienia”, „Znane problemy / dług”._

### Co działa (po ludzku; „sprawdzone przez właściciela: tak/nie”)
Na podstawie kodu na main (po F13, commit 3c38f23; **CI na `main` zielone**; `pnpm test` zielony na ostatnim pomiarze 26.10: 93 pliki, 620 testów, od tego czasu dochodzą nowe pliki). **Właściciel obejrzał K1–K5 na podglądzie 25.10.2026 i zaakceptował; ma uwagi do poprawek (lista przyjdzie osobno, zostaną rozbite na małe zadania).**
- Mapa województw, powiatów i gmin z przechodzeniem w głąb (płynna kamera, kafelki po kolei, przelewanie kolorów), okruszkami i stanem w adresie (`?u=`, `?i=`, `?y=`, `?l=`, `?c=`); da się oddalić do całej Polski. Sprawdzone: tak (K3).
- Kolory mapy według 20 wskaźników GUS, legenda (też w trybie ciemnym), suwak lat, panel wskaźnika, przełącznik poziomu, dymek, najwyżej/najniżej, „Na tle kraju”. Sprawdzone: tak (K2, K3).
- Wyszukiwarka jednostek i miejscowości; gminy z rodzajem („Wałcz (miasto)”).
- Profil miejsca: przegląd z dużą liczbą i rankingiem, zakładki (Przegląd · Powiaty/Gminy · Porównaj), wiersze wskaźników z wykresem lat. Sprawdzone: tak (K1).
- Porównanie dwóch miejsc: wybór drugiego miejsca, tabela, dwa obrysy, dwie mapki, `?c=`. Sprawdzone: tak (K4).
- Pobierz i udostępnij: okno z podglądem, karty PNG w 4 formatach, CSV, systemowe udostępnianie – z panelu wskaźnika, profilu i porównania. Sprawdzone: tak (K5).
- Telefon przebudowany (S15): cienki nagłówek, mapa na cały ekran, arkusz wskaźnika, profil w arkuszu, okruszki, dymek po pierwszym dotknięciu, mały pasek zgody. Sprawdzone: tak (K2), z uwagami do poprawek.
- Zgoda na statystyki, strony O projekcie / Prywatność / Źródła, panel `?tune`. Nocny robot danych GUS.
- **Biblioteka GUS (S21, F9–F12):** odnośnik „Biblioteka” w nagłówku (komputer i telefon), strona `/biblioteka` z kafelkami działów i okruszkami, wyszukiwarką wskaźników, filtrami (poziom, jednostka, tylko pobrane) i listą wyników („Pokaż więcej”); stan zapytania jest w adresie (`?k=`, `?q=`, `?l=`, `?j=`, `?p=1`), „wstecz” cofa; strona wskaźnika `/biblioteka/<id>` z rankingiem (10 najwyżej / 10 najniżej), wyborem roku i poziomu, „Pobierz CSV” i – dla niepobranych – „Zamów ten wskaźnik” (zgłoszenie na GitHubie). Spis ma 63 960 zmiennych. Testy całej ścieżki (W2.37) przechodzą. Sprawdzone przez właściciela: **nie (K7)**.
- **Miasto i obszar wiejski (S20, F8–F12):** w profilu gminy miejsko-wiejskiej pod przeglądem zwijany blok z 14 wskaźnikami (tabela na komputerze, karty na telefonie); rozwinięcie pobiera jeden plik województwa. Test całej ścieżki (W2.26) przechodzi. **Liczby pojawią się dopiero po scaleniu danych z gałęzi `data/nightly` (patrz „Znane problemy”); do tego czasu blok pokaże komunikat „Dane o mieście i wsi pojawią się po najbliższej aktualizacji”.** Sprawdzone przez właściciela: **nie (K6)**.
- **Telefon, dolny arkusz (W2.38):** przewijana zawartość kończy się przy dolnej krawędzi ekranu, arkusz rozwija się i zwija także przyciskami (alternatywa dla przeciągania). Sprawdzone przez właściciela: nie.

### Sesja teraz: S20 + S21 zamknięte (F8–F12) i F13; do obejrzenia K6 i K7
Od 17.11.2026 pętla Jules Loop i Orkiestra są usunięte; fale prowadzą sesje Claude (`docs/FALE.md`), scala właściciel. Fala Q1 wystartowała 17.11.2026 na pętli, reszta zadań Q1 idzie sesjami Claude.

#### Postęp (pisze automat – nie edytuj ręcznie)
<!-- automat:start -->
Automat zatrzymany od 25.10.2026 (etykieta `automat-stop` na #221); fale puszcza Claude skryptem `scripts/ops/start-tasks.mjs`. F1–F7: zrobione (33/33). **F8 zamknięta 26.10.2026 (6/6)**, **F8b zamknięta 26.10.2026 (3/3: pełne nazwy zmiennych, wydajność wyszukiwania, adres „Zamów”)**. **F9 zamknięta 27.10.2026 (7/7)**, **F10 zamknięta 27.10.2026 (7/7)**, **F11 zamknięta 28.10.2026 (3/3)**, **F12 zamknięta 28.10.2026 (2/2)**, **F13 zamknięta 28.10.2026 (4/4, testy)**. Kolejka planu S20 + S21: 61/61. **Następny krok: K6 i K7 (Twoje obejrzenie), potem lista uwag z K1–K5 jako nowa fala poprawek.** Spis `index.json` jest na gałęzi `data/library` (7,9 MB).
<!-- automat:end -->

### Plan (1 linia na sesję; zadania i fale w docs/ARCHITEKTURA.md §3–§4)
- S14–S19 – zrobione (profil, telefon, ruch, „Na tle kraju”, porównanie, pobierz i udostępnij; F1–F7).
- S20 (miasto i wieś w profilu gminy, czeka na K6) i S21 (Biblioteka GUS, czeka na K7) – zrobione (F8–F13); F13 = stabilizacja testów e2e.
- 18.11.2026: po K7 wypłynęła lista poprawek właściciela → [FIX]–[FIX7], P1 (W19), FIX6 (kamera); dalej Q2–Q7 (PLAN-POPRAWEK.md (historia git)).
- Po K7: przegląd „Później” (SEO, mapa dla wskaźnika z biblioteki, R2, tryb ciemny mapy…) i nowa fala poprawek z Twojej listy.

### Przypomnienia (pełna tabela: ARCHITEKTURA §4 „Poza falami”)
- **Research, runda 2 i 3: wyniki wróciły 27.10.2026** i są sprawdzone (`docs/research/weryfikacja-runda3.md`): R9.5 (hasła GUS dla 11 z 20 wskaźników), R2.4/R5.4/R11.4 (częściowo), R13 (brak gotowego szablonu mobilnego → nowe W2.38), R14 (animacje: brak gotowego zasobu z licencją), R15 (lista kandydatów do decyzji). Odrzucone cztery raporty z sesji bez dostępu do sieci. **Opcjonalnie dalej (nie blokuje F10):** R9.6 – źródło tekstów dla 9 wskaźników bez hasła GUS (przed W1.9); R14.4 – deck.gl `transitions` i `setPaintProperty` (przed W3.5).
- **[Nieaktualne od 18.11: wartości BDL trafiły na main w #451 (commit 40c3f27); czy `public/data/parts` jest na main – do weryfikacji.]** **Ty (ważne dla K6):** na gałęzi `data/nightly` czekają dane o miastach i wsiach (`public/data/parts`, `data/parts`, 47 plików, 1 commit przed `main`), ale **PR z danymi nie został otwarty** (workflow „Fetch data” próbuje go założyć; prawdopodobna przyczyna: wyłączona zgoda w GitHub → Settings → Actions → General → „Allow GitHub Actions to create and approve pull requests”). Włącz to ustawienie albo otwórz PR z `data/nightly` ręcznie, sprawdź kilka liczb z bdl.stat.gov.pl i scal – dopiero wtedy blok „Miasto i obszar wiejski” pokaże liczby.
- **Ty:** „Fetch library” (ostatni udany przebieg 28.10 ok. 10:47 UTC) – sprawdź, że w `library/catalog.json` tytuły z n4/n5 są pełne; na gałęzi `data/library` jest 101 plików wartości (`values/`), dla reszty wskaźników strona pokazuje „jeszcze niepobrane” i przycisk zamówienia. Test linku „Zamów” na drugim koncie (5 min).
- **Ty, 2 min:** ruleset na `main` (GitHub → Settings → Rules: wymagane `testy` i `bezpieczenstwo`).
- **Ty:** lista uwag z oglądu K1–K5 (zrobię z niej małe zadania w nowej fali) · teksty objaśnień do akceptacji (W1.9; przygotuję listę do przeczytania).
- **Claude:** (1) ✅ krok indeksu w workflow „Fetch library” dodany (PR #359; zbudowanie `index.json` sprawdzone lokalnie na prawdziwym katalogu: 63 960 zmiennych, 7,9 MB, 593 KB gzip; na gałęzi `data/library` pojawi się po zakończeniu bieżącego przebiegu i następnym przebiegu z nowym workflow); (2) ✅ krok części miasto/wieś w „Fetch data” (PR #380) – po jego scaleniu jedno ręczne uruchomienie „Fetch data” (uruchomione; dane są na `data/nightly`, ale PR nie został założony – patrz „Ty (ważne dla K6)” wyżej); (3) ✅ W0.2 `trustPolicy: no-downgrade` w `pnpm-workspace.yaml` (PR #359; etykieta `zamowienie-wskaznika` jest).
- **Biblioteka GUS – robot:** workflow `Fetch library` (co 12 h, budżet 2500 zapytań) **do 25.10.2026 nigdy nie biegł** (poprzedni zapis tutaj był błędny). Pierwszy przebieg uruchomiony ręcznie 25.10 ok. 17:42 UTC; dane (`library/catalog.json`, `state.json`, `values/`) pojawią się na gałęzi `data/library` dopiero po jego zakończeniu (do ~170 min). Magazyn: do czasu R2 gałąź w repo (`docs/research/R6-magazyn-wynik.md`).
- **Przed pierwszym obejrzeniem K7:** po pierwszym pełnym katalogu zmierzyć rozmiar `index.json`; jeśli > ~1 MB po kompresji – dzielimy na pliki działów (osobne zadanie).

### Znane problemy / dług (co · skąd · priorytet · w której fali)
- `main` bez ochrony (brak reguł) · przegląd 24.10 · wysoki · Ty: ruleset (przypomnienie wyżej).
- Uwagi właściciela z oglądu K1–K5 · 25.10 · wysoki · nowa fala poprawek po otrzymaniu listy.
- Brak prostych objaśnień wskaźników · test 20.10 · średni · W1.9 po Twojej akceptacji tekstów (hasła GUS są dla 11 z 20; dla 9 – R9.6).
- Dane „miasto i wieś” czekają na gałęzi `data/nightly` bez PR-a na `main` (47 plików) · 28.10 · **wysoki dla K6** · Ty: włącz „Allow GitHub Actions to create and approve pull requests” albo otwórz PR ręcznie i sprawdź liczby (przypomnienie wyżej).
- ✅ Telefon: dolny arkusz – przewijana zawartość i przycisk zamiast przeciągania (WCAG 2.5.7) · test K2 + R13 · **W2.38 (F10) scalone**, do obejrzenia na telefonie. Obejście w testach: `?sheet=full` (#363).
- ✅ **CI na `main` naprawione 26.10 (#362, #363).** Przyczyna masowej czerwieni: `ubuntu-latest` przechodzi na Ubuntu 26 – runner przypięty do `ubuntu-24.04` (ci.yml, update-snapshots.yml). Pozostały mobilny test `share-profile.spec.ts:72` naprawiony parametrem `?sheet=full` (arkusz profilu od razu na 100%; test przeciągania uchwytu w `profile-mobile.spec.ts` zastąpiony tym parametrem). Do tego timeout testu e2e w CI 30→60 s i limit zadania `testy` 30→60 min (przebieg trwa ok. 29 min; kilka testów padało na 30 s niestabilnie). Zmianę układu `BottomSheet` z PR Julesa #361 odrzucono (psuła `profile-tabs`). Dług: czas CI blisko 30 min – rozważyć podział e2e na części · średni · przy okazji.
- Spis biblioteki: zdublowane tytuły (n4/n5) i wolne szukanie · R7 · naprawione w kodzie (W1.25, W1.26, scalone). Na `data/library`: `index.json` 7,9 MB (bez kompresji), `catalog.json` 26,5 MB, 101 plików wartości. **Do potwierdzenia na podglądzie (K7):** czas wyszukiwania na prawdziwym spisie i rozmiar po kompresji (próg ~1 MB – inaczej dzielimy na pliki działów).
- Niestabilne testy e2e (`s16-motion`, `profile-parts`, `library-search`, `profile-mobile`) · adnotacje CI po F12 · średni · **naprawione w F13** (czekanie na warunek zamiast stałych czasów); obserwować, czy CI nadal przechodzi bez ponowień. Czas pełnego CI nadal ok. 30 min.
- Stare gałęzie na GitHubie (`jules-*`, `feat/*`, `w1-*`, `w2-*`, `plan/po-researchu`, `v5-struktura`) · porządki · niski · usunąć po Twojej zgodzie (ja nie mogę – proxy blokuje usuwanie gałęzi). Lista do ręcznego usunięcia: `feat/*`, `jules-*`, `w1-*`, `w2-*`, `w2.*`, `w3-1-*`, `plan/po-researchu`, `v5-struktura`, `haiku/R12.1-R12.2`, `stan-po-research`, `research-haiku`, `ci-ubuntu-24`, `napraw-share-profile-mobile`, `napraw-share-profile-min`, `stan-czyste-ci`. Zostawić: `main`, `data/library`, `data/nightly`.
- Miasto/wieś: w częściach wiejskich 244 gmin „czytelnicy bibliotek” = 0 – nie wiadomo, czy to prawdziwe zero czy brak · W1.11 · niski · pokazujemy jak BDL; sprawdzić po pierwszym pobraniu.
- Zakres lat bezrobocia w częściach (od 2019?) niesprawdzony · W1.11 · niski · pokaże pierwszy przebieg W1.17.
- Raw.githubusercontent jako adres danych biblioteki: CORS i limity niesprawdzone z przeglądarki · S21 · średni · e2e używają podmienionych żądań; sprawdzić na podglądzie po F12, w razie problemu – R2.
- Klucz PostHog · plan · niski · „Później”.



## Przeniesione ze STAN.md 21.11.2026
## Stan na 18.11.2026 (aktualizacja D10; reszta pliku niżej to opis z 28.10 – tam, gdzie się różni, obowiązuje ta sekcja)
`main` = commit f22ee8c ([W2-FIX6G] #502). Pełny wykaz prac przerwanych i otwartych: STATUS-PRZERWANE.md (historia git); plan fal: PLAN-POPRAWEK.md (historia git); kolejność animacji kamery: `tasks/POMYSLY.md`. Liczby i odczyt na telefonie: „do weryfikacji” przez właściciela.

### Co zostało scalone od 28.10 (✅)
| Status | Praca | PR | Co dało |
|---|---|---|---|
| ✅ | Fala Q1 = W1-QC* (22 zadania z `tasks/`, wszystkie scalone) | #453–#472, #474–#476 | logika Rankingów (adres, filtr, podsumowanie, lista), stan pary Porównaj i PlacePicker, reguła obrysu, model „Moich wskaźników”, wspólny rejestr wskaźników i jeden loader wartości, spis pobranych biblioteki, karty eksportu (tabela, duża liczba, rozkład, wykres lat, numer strony), pasek udostępniania, „Zamów dane na temat…”, adres `?i=b60614`, raport ruchu mapy. Dodatkowo robot spisu pobranych `available.json` (QC601, #459) |
| ✅ | Naprawa helpera e2e | #473 | brakujący eksport `expectTouchTargets` |
| ✅ | [FIX], [FIX2] | #477, #478 | czerwone testy e2e na main (dostępność, podwójne logo, reszta) |
| ✅ | [FIX3] uwagi właściciela | #479 | logo w eksporcie, płynniejsza kamera, logo = strona główna, wybór wskaźników |
| ✅ | [PLAN] plan poprawek | #480 | PLAN-POPRAWEK.md (historia git), zadania W2–W7 i W19 w poczekalni |
| ✅ | [FIX5] audyt automatu danych | #481 | audyt pokrycia i robotów (AUDYT-DANYCH.md (historia git)) |
| ✅ | [FIX4] okno dodawania wskaźników po kategoriach (także z biblioteki), mniej przebudów warstw przy zoomie | #485 | picker/okno dodawania |
| ✅ | Fala P1 = W19-PF01–PF09 (9/9) | #482–#491 | PF04 #482 · PF05 #483 · PF06 #484 · PF07 #486 · PF02 #487 · PF03 #488 · PF01 #489 · PF08 #490 · PF09 #491 (pomiar klatek, strażnicy osiągalności i workflowów, świeżość danych, stabilizacja testów) |
| ✅ | Dane wartości BDL | #451 | `data: wartości wskaźników BDL (public/data/values)` jest już na main (commit 40c3f27); czerwony gitleaks i wynik „Fetch data” #31 – do weryfikacji, patrz „Do zrobienia” |
| ✅ | FIX6 – płynna kamera, całość (A–I, 10 PR) | #492–#502 | opis niżej |

**FIX6 szczegółowo** (research: p-animacja-kamery.md (historia git); pomiar: `p-animacja-kamery-pomiar.md`):
- A #494 wachlarze w wielokątach (wzór tylko dla braku danych) · B #493 czysty planer kamery (`camera-plan.ts`: easing, czas, zoom log) · I #495 pomiar klatek przed/po z progami · H1 #496 sterownik rAF + `jumpTo` (niepodłączony) · H2 #497 mapa niekontrolowana, kamera bez `setState` na klatkę.
- C #498 płynne kółko (tempo `scrollZoom` ze stałych) · D #499 dotyk i pinch przerywają animację · E #500 „Cofnij”/„Wróć” tym samym planerem (stos widoków, miękkie lądowanie) · F #501 warstwa miejscowości bez „pop” (od zoomu 8,5, znika poniżej 8,0) · G #502 reduced motion (plan o czasie 0 = jedno `jumpTo`) i tabela „po”.
- **Pomiary:** środowisko to SwiftShader (programowy WebGL, dławienie CPU ×4), nie telefon. Progi (p95 ≤ 33 ms, zgubione < 10%, max ≤ 100 ms, skok zoomu ≤ 0,25) **nie zostały spełnione w żadnym z 5 scenariuszy**. Poprawa widoczna w pinch (p95 1833→567 ms), „cofnij” (3700→983 ms), zoom do gminy (1717→733 ms); `wheel×3` wyszło gorzej (367→717 ms, duży rozrzut). Liczby są orientacyjne; **werdykt wymaga telefonu właściciela**.

### W toku (🔶)
- ✅ **[W2-FIX7] PR #503** (stan 20.11 – U00: `fitViewState` i `__atlas.mapView` są na main, FIX7 scalone; zob. U00.md (historia git)) – opis z 18.11: mapa startuje za blisko na telefonie (widać tylko środek Polski). Przyczyna: pusta referencja mapy w `onLoad`, więc `syncMap` nic nie ustawiał i zoom zostawał 5,5. Na gałęzi: `fitViewState` w `src/core/map/fit.ts` (margines 48 px, 64 px u góry na pasek „Polska”; „Wróć” używa tej samej funkcji), `pixelRatio` MapLibre i `useDevicePixels` deck.gl ≤ 2, `__atlas.mapView`, testy `fix7-fit-view.test.ts` i `fix7-start-view.spec.ts`. **CI czerwone:** stały punkt kliknięcia w testach trafia teraz w pustkę – `s15-mobile.spec.ts` poprawiony (zgoda właściciela, tylko miejsce kliknięcia), `mobile-tooltip.spec.ts` (6 testów) w połowie zmiany (WIP, niesprawdzone), `profile-mobile.spec.ts:114` nieruszony. Uwaga: `playwright.config.ts` ma `reuseExistingServer` poza CI – przed testami lokalnymi `pkill -f "vite preview"` i `pnpm build`.

### Do zrobienia (⬜)
- ✅ (20.11, U00) Dokończyć FIX7 (testy dotykowe, zielone CI, scalenie squashem; zrzuty – workflow „Update snapshots”, jeśli się zmienią).
- ⬜ Fala Q2 = W2 (19 zadań w `tasks/POMYSLY.md`: 6 nowych PD01, PM01, PM02, PU01, PX01, PX02 + 13 z `Q/`): tylko na „start Q2”, po sprawdzeniu kolizji plików z FIX4/FIX6/FIX7 (`AtlasMap.tsx`, `useMapViewState.ts`, `ProfileIndicatorList.tsx`, `AddIndicatorWindow.tsx`, `localities-layer.ts`, `picker-results.ts`). PX02 (decyzja D3) dopiero po sprawdzeniu przyczyny na kodzie po FIX4.
- ⬜ Fale Q3–Q7 (W3–W7, PLAN-POPRAWEK §3).
- ⬜ Reduced motion: bezwładność `scrollZoom`/`dragPan` nie jest wyłączona (konfiguracja w `AtlasMap.tsx`).
- ⬜ Wskaźniki biblioteki (1773 w `available.json`) niepodpięte do UI mapy (QC603, QC606, QC607 w W2–W4).
- ⬜ Skrypt GUS (host wewnętrzny) – do weryfikacji; 155 nieudanych pobrań + 375 wskaźników poza `available.json` – do weryfikacji (patrz AUDYT-DANYCH.md (historia git)).
- ⬜ Czerwony gitleaks w PR #451 i wynik „Fetch data” #31 – do weryfikacji.
- ⬜ Odświeżenie reszty STAN.md (D10): sekcje niżej opisują stan z 28.10.
- ⬜ Nie scalać Dependabot #450 w trakcie W3–W5.
- ⬜ Stare gałęzie `claude/FIX6A` i `claude/FIX6I` (obce commity, nieszkodliwe) – usunąć (Claude nie może: proxy blokuje usuwanie gałęzi).
- ⬜ **Do sprawdzenia przez właściciela na telefonie (FIX6):** płynny zoom kółkiem i pinchem · „Cofnij”/„Wróć” (miękkie lądowanie) · warstwa miejscowości bez skoku (pojawia się od 8,5, znika poniżej 8,0) · wachlarze przy zoomie 11–12 · przerwanie animacji dotykiem · tryb ograniczonego ruchu · po FIX7: start mapy pokazuje całą Polskę.


- 28.10.2026 · **F13: cztery zadania tylko-testowe** (T13.1–T13.4, F13.md (historia git), PR #409): zgoda na zmianę wyłącznie czterech niestabilnych testów i tylko w zakresie „czekaj na warunek zamiast sprawdzać od razu”; liczba asercji bez zmian, bez `skip`/`fixme`/`only`/`ts-ignore`; scalone #414–#417 po zielonym CI (Claude, na polecenie „puszczaj kolejne prompty testowe”)
- 28.10.2026 · **CI na `main` czerwone po F12 – przyczyna i naprawa:** test W2.37 (`s21-library.spec.ts`) liczył żądania `index.json` w chwili zmiany adresu, zanim strona je wysłała (`Expected: 1, Received: 0`); naprawa tylko w teście (PR #408, lokalnie 18 z 18 testów w 3 powtórzeniach). **PR Julesa #407 zamknięty bez scalenia** (zmieniał kod aplikacji: `useMapViewState.ts`, `Header.tsx`, `Library.tsx`, `ProfileParts.tsx`, m.in. plik z listy zakazanej w AGENTS.md) i issue #406 zamknięte (Claude, na polecenie „poprawiaj błędy automatycznie”)
- 28.10.2026 · **Nadzór nad scalaniem F11–F13 przez skrypt Claude** (poza repo): scala PR-y Julesa po zielonym `testy` + `bezpieczenstwo`, najpierw ponawia niestabilne CI (rerun failed jobs), potem zwraca błąd Julesowi komentarzem; nie scala usunięć plików, plików spoza zakresu zadania, osłabionych testów ani PR-ów z konfliktem (Claude, na polecenie „ustaw automaty”)
- 27.10.2026 · **F9 zamknięta** (7 PR scalonych po zielonym CI: #373–#379). **Research rundy 3 sprawdzony; dodane zadanie W2.38** (poprawa dolnego arkusza na telefonie, F10); cztery raporty z sesji bez dostępu do sieci odrzucone (Claude, na polecenie „zmień plan”). Plan: F10–F12 = 12 zadań
- 26.10.2026 · **CI na `main` zielone**: runner przypięty do ubuntu-24.04 (#362), naprawa share-profile + timeouty (#363); #348 scalony; PR Julesa #361 zamknięty bez scalenia (Claude, na polecenie „doprowadź do czystego”)
- 26.10.2026 · **F8b zamknięta, plan po researchu w repo** (Claude, ze stanu `main`): scalone #349 (plan), #350 (kontrakt spisu), #351 (formularz zgłoszeń), #352 (kolejka F8b), #356–#358 (W1.27, W1.26, W1.25); `pnpm test` zielony (93 pliki, 620 testów); **CI na `main` czerwone od 12:10 z powodu mobilnego testu share-profile, niezwiązanego z F8b – naprawa przed F9**; „Fetch library” ponownie uruchomiony; runda 2 researchu i PR #348 (R12) niezałatwione
- 26.10.2026 · **D1–D8 rozstrzygnięte** (Claude, z Twojego polecenia „podejmij wszystkie decyzje”): D1 zostajemy na pnpm 10.30.3, W0.2 tylko `trustPolicy`, zmiana na 11/12 dopiero po F12; D2 lista płaska „Dział – wymiary”; D3 PR kontraktu otwarty (#350); D4 naprawa robota n4/n5 = W1.25 + ponowny „Fetch library”; D5 kreski + osobna pozycja „brak danych” w legendzie (W3.8); D6 konto i domena R2 dopiero gdy `data/library` > ~1 GB; D7 zgoda na zmianę `library-order.test.ts` (tylko W1.27); D8 W1.26 przed F10. Prompty F8b: F8b.md (historia git); formularz zgłoszeń: PR #351
- 26.10.2026 · **Po weryfikacji R2, R5, R7–R12** (haiku (historia git); Claude): R8 – link „Zamów” przez `template=` + pola `id`, bez `labels=` (obcy dostają 404), potrzebny formularz `.yml` i etykieta (W1.27); R7 – lista płaska „dział: wymiary”, ale robot gubi `n4`/`n5` (25% zmiennych ma zdublowane tytuły) → W1.25 i ponowny przegląd katalogu; spis ma 63 960 zmiennych (nie 51 tys.), 593 KB gzip; wyszukiwanie za wolne na tylu zmiennych → W1.26
- 26.10.2026 · **R9** (Claude): objaśnienia pisane własnymi słowami + `definitionUrl` do hasła GUS (GUS: kopiowanie z podaniem źródła, brak nazwanej licencji; część haseł to cytaty osób trzecich); **R10**: `trustPolicy: no-downgrade` działa na pnpm 10.30.3, akcja `@v6` już jest → W0.2; **R11**: darmowy plan R2 wystarcza, `r2.dev` nie na produkcję (własna domena); **R2**: Positron nie ma warstw rastrowych, `name:pl` zadeklarowane → W3.7; **R5**: kreskowanie `FillStyleExtension` możliwe → W3.8; **R12**: bez zmian w kodzie
- 26.10.2026 · Kontrakt spisu biblioteki: robot (`categories`, `variables`) ≠ `query.ts` (inne pola) – naprawa schematem zod i adapterem (`index-contract.ts`) scalona jako #350 (Claude)
- 26.10.2026 · Research R2, R5, R7–R12 robi Haiku w wąskich zleceniach (jedno pytanie, fakty z linkami); decyzję podejmuje Opus/Sonnet po weryfikacji i Ty (Ty, czat Claude)

## Stan na 20.11.2026 (fala W4 scalona; wcześniejsze sekcje niżej są starsze – tam, gdzie się różnią, obowiązuje ta sekcja)
Fala W4 (15 zadań QC + poprawka #571) scalona do `main` przez właściciela-zlecenie 20.11, **bez czekania na zielone testy** (testy `testy-shard` na PR-ach były w kolejce lub w toku w chwili scalania). Stan CI na `main` po scaleniu: **do sprawdzenia**.

| Status | Praca | PR | Co dało |
|---|---|---|---|
| ✅ scalone | W4-QC802 pasek udostępniania na Rankingach | #556 | `RankingsShare.tsx` |
| ✅ scalone | W4-QC505 okno dodawania wskaźnika: zakładki Szukaj / Kategorie, okruszki | #557 | `LibrarySearchPanel.tsx` |
| ✅ scalone | W4-QC916 cztery nowe rodzaje kart udostępniania (logika) | #558 | `card.ts`, `deck-scene.ts` |
| ✅ scalone | W4-QC508 komunikat „Dodano” przy „Dodaj do moich” (3 s) | #559 | `AddToMineButton.tsx` |
| ✅ scalone | W4-QC903 domyślny zestaw kart (logika, niepodłączona) | #560 | `deck-defaults.ts` |
| ✅ scalone | W4-QC904 podział talii na strony (logika, niepodłączona) | #561 | `deck-split.ts` |
| ✅ scalone | W4-QC912 reducer i loader wartości talii (niepodłączone) | #562 | `deckReducer.ts`, `valueLoader.ts` |
| ✅ scalone | W4-QC204 testy e2e porównania na telefonie (390 i 360 px) | #563 | tylko testy |
| ✅ scalone | W4-QC803 strona udostępniania porównania, `?c=A,B`, karta „compare” | #564 | `CompareShare.tsx` |
| ✅ scalone | W4-QC403 przyciski +/− zoomu (wycofane w #571) | #565 | `zoom-by.ts`, logika zostaje |
| ✅ scalone | W4-QC404 lot kamery do miejscowości nie przerywany panelem profilu | #566 | `isSameView` w `camera-plan.ts` |
| ✅ scalone | W4-QC504 strzałki poprzedni/następny w „Moich wskaźnikach”, fokus | #567 | `myIndicatorsFocus.ts` |
| ✅ scalone | W4-QC506 aktywny wskaźnik wyróżniony w pasku na telefonie | #568 | `MobileIndicatorBar.tsx` |
| ✅ scalone | W4-QC606 wspólny hook rejestru wskaźników, stan ładowania | #569 | `useIndicatorRegistry.ts` |
| ✅ scalone | W4-QC607 grupa „Z biblioteki GUS” w wyborze wskaźników (50 + „Pokaż więcej”) | #570 | `LibraryGroup.tsx` |
| ✅ scalone | Usunięcie paska +/− zoomu z mapy (na prośbę właściciela) | #571 | usunięto `ZoomButtons.tsx` i jego test |

**Usunięte z `main` w W4:** `src/view/map/ZoomButtons.tsx`, `tests/unit/zoom-buttons.test.tsx` (#571, na prośbę właściciela).

**Do sprawdzenia przez właściciela na faktografia.eu** (lista z uwagami w sekcji „Co działa”, ta wiadomość zastępuje ją dla W4):
- Rankingi: pasek udostępniania, bez przewijania w bok na telefonie.
- Dodaj wskaźnik: zakładki Szukaj/Kategorie, okruszki.
- Biblioteka: „Dodano” po „Dodaj do moich”, znika po ok. 3 s.
- Porównanie: `?c=A,B`, karta „compare”, telefon 390 i 360 px.
- Mapa: lot kamery do miejscowości przy zoomie 8–9 dochodzi do końca.
- Moje wskaźniki: strzałki, fokus klawiaturą; na telefonie wyróżniony aktywny wskaźnik.
- Wybór wskaźnika: „Z biblioteki GUS”, „Pokaż więcej”.
- Mapa: brak paska +/− (zoom palcem i scrollem).

**Znane ograniczenia W4:** kliknięcia nie są testowane automatycznie (Vitest bez DOM); trzy specyfikacje e2e z QC403 (`drill`, `fix6-camera-driver`, `localities-map`) mogą być czerwone na CI; zrzuty pikselowe do odświeżenia workflowem „Update snapshots” (uruchamia właściciel); testy czasowe (`library-query-perf` i inne) nie były sprawdzone na czystym `main`.
