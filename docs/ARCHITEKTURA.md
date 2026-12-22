# Architektura – jak zbudowana jest strona
Krótki opis stanu obecnego i sposobu pracy. Co ma widzieć użytkownik: `docs/PRODUKT.md` · gdzie jesteśmy: `docs/STAN.md` · wygląd: `docs/STYL.md` · elementy z zewnątrz, licencje i wzorce: `docs/ELEMENTY.md` · SEO: `docs/SEO.md` · ciekawostki o miejscach: `docs/CIEKAWOSTKI.md`. Dawne plany zadań i fal są w historii git.

## 1. Warstwy
- **Stos:** Vite + React + TypeScript (strict), pnpm, Tailwind v4, Vitest, Playwright. Statyczna strona na Vercel (podgląd każdego PR).
- **`src/core`** – czysta logika bez DOM i bez Reacta, testowana w Vitest (dane, jednostki, adres, mapa, ranking, profil, porównanie, fakty, biblioteka, karty, SEO).
- **`src/view`** – React: ekrany i komponenty. `src/components/ui` – komponenty shadcn/ui przerobione na nasz styl (ikony iconoir przez `src/view/ui`).
- **Adaptery:** każdy cudzy pakiet lub usługa jest opakowany w jeden plik; reszta kodu woła adapter, nie pakiet.
- **Style:** tokeny `config/tokens.json` → `scripts/tokens.mjs` → `src/styles/tokens.css` (`@theme`). Zero wartości wpisanych na sztywno (test `no-hardcoded-colors`).

## 2. Główne foldery
| Folder | Co tam jest |
|---|---|
| `src/core/*` | logika: `data` (wczytywanie plików), `units`, `url`, `map`, `ranking`, `profile`, `compare`, `parts` (miasto/wieś), `facts`, `library`, `share`, `seo`, `consent` |
| `src/view/*` | ekrany: `start` (strona startowa), `map` i `main` (mapa i panel wskaźnika), `profile`, `compare`, `data-menu` (wybór wskaźnika z biblioteki), `share`, `pages` (podstrony) |
| `scripts/data` | roboty danych (pobieranie z GUS, budowanie plików) |
| `scripts/seo` | statyczne strony miejsc i rankingów po `vite build`, mapa strony, zgłoszenia do wyszukiwarek |
| `config/` | katalog wskaźników (`indicators.json`), tokeny, listy i ustawienia robotów |
| `public/data`, `public/geo` | gotowe dane i granice, które czyta strona |
| `tests/fixtures` | nagrane prawdziwe odpowiedzi – jedyne dane w testach |
| `tasks/` | `SZABLON.md` (wzór zadania), `POMYSLY.md` (lista na później), pliki bieżących zadań `W<fala>-<id>-*.md` |

**Pliki-węzły** (dotyka ich wiele zadań – w jednej fali najwyżej jedno zadanie na węzeł): `src/App.tsx` · `src/view/Home.tsx` · `src/view/map/AtlasMap.tsx` · `src/view/map/hooks/useMapViewState.ts` · `src/view/map/layers/choropleth.ts` · `src/view/profile/ProfileSheet*.tsx` · `src/view/profile/ProfileOverview.tsx` · `src/view/profile/ProfileCompare.tsx` · `src/core/url/state.ts` · `src/core/map/test-seam.ts` · `config/tokens.json` · `package.json` / `pnpm-lock.yaml`. Nowa rzecz dostaje własny plik i podpina się do węzła w jednym miejscu.

## 3. Zadania i fale – jak pracujemy
Zadania wykonują sesje Claude, a scala właściciel (dawne pętle Jules i Orkiestra – w historii git).
- **Zadanie** = plik `tasks/W<fala>-<id>-<nazwa>.md` (wzór: `tasks/SZABLON.md`), jeden PR, tylko pliki z „Zmieniaj” i „Wymagane”. Wyjątek od „istniejących testów nie zmieniasz” tylko wtedy, gdy zadanie wprost wymienia plik i test.
- **Fala** = zestaw zadań na rozłącznych plikach, bez zależności wewnątrz fali – idą równolegle. Numer fali jest w nazwie pliku.
- **Pomysły na później:** jedna lista `tasks/POMYSLY.md`; przed startem rozpisuje się je na nowo według szablonu.
- **Zrobione pliki zadań się usuwa** (zostają w historii git); stan opisuje `docs/STAN.md`.

Przebieg fali:
1. **Sesja startowa** wrzuca pliki fali na `main` i dla każdego `tasks/W<N>-*.md` uruchamia osobną sesję Claude. Sama zadań nie wykonuje.
2. **Sesja zadania** czyta swój jeden plik, pracuje na gałęzi `claude/<id>` od `origin/main` zgodnie z `AGENTS.md`, otwiera PR `[W<N>-<id>]` z „Po ludzku”. Nie scala.
3. **Właściciel** ogląda podgląd Vercel, scala zielone PR-y (lub odsyła z uwagą), potem puszcza następną falę.
4. **Po fali** Claude aktualizuje `docs/STAN.md`, usuwa zrobione pliki zadań i podaje listę do kontroli właściciela.

Kontrola w sesji zadania: `git diff --name-only origin/main...HEAD` tylko z „Zmieniaj” i „Wymagane”; `git diff --name-status --diff-filter=D origin/main...HEAD` puste; aktualizacja gałęzi tylko `git merge origin/main`; zielone `pnpm lint && pnpm typecheck && pnpm test && pnpm build` (+ e2e `@S<n>`, jeśli zadanie je ma).

## 4. Zasady stałe
- **Jedno źródło prawdy na temat.** Nie trzymamy kilku planów ani starych instrukcji – stare wersje są w historii git.
- **`docs/STAN.md` do ok. 100 linii** (pilnuje test `docs-no-conflict-markers`); starsze wpisy się usuwa (historia git).
- **`AGENTS.md` krótko** (ok. 30–80 linii). `CLAUDE.md` ma jedną linię `@AGENTS.md`.
- **Bramka fali:** następna fala dopiero po zielonym CI na `main`. Dwa zadania jednej fali nie dotykają tego samego pliku.
- **Research to wsparcie, nie źródło prawdy.** Raport (Deep Research, inny model) przed decyzją przechodzi weryfikację: maks. 10 kluczowych twierdzeń, każde POTWIERDZONE (z otwartym linkiem) / NIEPOTWIERDZONE / SPRZECZNE; osobno: czy pakiet istnieje w rejestrze, licencja, data wydania. Raport z sesji bez dostępu do sieci odrzucamy.
- **Czego unikać:** wielu planów naraz; scalania bez zielonego CI i obejrzenia podglądu; narzędzi podanych przez AI bez sprawdzenia w dokumentacji; automatów „na zapas”; własnego kodu tam, gdzie jest gotowy pakiet; elementu bez licencji i wpisu w `docs/ELEMENTY.md`.
- **Tablica „Kalendarium danych”:** jedno zgłoszenie z etykietą `kalendarium`, które robot (`calendar-board.yml`) tylko nadpisuje; liczby zna tylko robot z plików danych.

## 5. Dane
### 5.1 GUS BDL – jedyne źródło liczb
- API `bdl.stat.gov.pl/api/v1`, klucz `BDL_CLIENT_ID` tylko w sekretach GitHub Actions. Pobieramy całe poziomy naraz (`data/by-variable/{varId}?unit-level=N`), z kolejką i ponawianiem przy 429/5xx.
- Licencja danych CC BY 4.0; przy liczbach „Źródło: GUS, Bank Danych Lokalnych, <rok>”.
- **Strona nigdy nie woła API GUS.** Przepływ: robot w GitHub Actions → pliki w `public/data` (lub gałąź `data/library`) → strona czyta gotowe pliki.

### 5.2 Roboty danych (GitHub Actions)
Lista automatów i co robią: `README.md`, sekcja „Automaty (GitHub Actions)”. Najważniejsze: nocny robot wskaźników (PR z gałęzi `data/nightly`, scalany automatycznie przy zielonym CI) i robot biblioteki GUS (gałąź `data/library`, z której strona czyta bibliotekę na żywo – `src/core/library/config.ts`).

### 5.3 Wskaźniki
Katalog: `config/indicators.json` (20 wskaźników: `id`, `bdlVarId`, `name`, `unit`, `group`, `higherIsBetter`, `minLevel`…). Domyślny wskaźnik mapy: gęstość zaludnienia (`DEFAULT_INDICATOR_ID` w `src/core/map/main-view.ts`). Dodatkowe zmienne z biblioteki GUS wybiera się w menu danych.

### 5.4 Geometria, jednostki i miejscowości (dawny `data-sources.md`)
- **Granice:** `public/geo/admin.topo.json` (TopoJSON, warstwy `woj` 16 / `pow` 380 / `gmi` 2479, właściwości tylko `teryt` jako string 2/4/7 cyfr i `name`). Źródło: repozytorium GeoJSON-Polska-Wojewodztwa-Powiaty-Gminy (domena publiczna, pobrane 17.10.2026). Budowa: `pnpm geo` (`scripts/geo/build.mjs`, mapshaper: Visvalingam z `keep-shapes`, zachowane punkty woj 8% / pow 6% / gmi 5%, wspólna topologia, kwantyzacja 1e5). Rozmiar ok. 1,2 MB (limit 3 MB).
- **Jednostki:** `public/data/units.json` (2875 jednostek, ok. 427 KB, limit 600 KB) liczone z geometrii bez sieci: `pnpm units` (`scripts/geo/units.mjs`); `bbox` i `centroid` (punkt wewnątrz obszaru, także dla obwarzanków) zaokrąglone do 4 miejsc.
- **Miejscowości:** `public/data/localities.json` (limit 3 MB) z GUGiK PRNG (OGC API Features, kolekcja `NazwaGeograficznaRP`): `pnpm localities` (`scripts/geo/localities.mjs`, parser `localities-parse.mjs`). Tylko samodzielne miejscowości (miasto, wieś, osada, kolonia, osada leśna); brak punktu → centroid gminy i `approx: true`.

### 5.5 Kontrakty plików
```ts
// public/data/units.json – lista jednostek (TERYT zawsze jako string)
type Unit = { teryt: string; bdlId: string | null; name: string;
  level: "woj" | "pow" | "gmi"; parent: string | null;
  bbox: [number, number, number, number]; centroid: [number, number] };
// public/data/values/<indicatorId>.json – jeden wskaźnik dla wszystkich jednostek
type IndicatorValues = { indicatorId: string; years: number[];
  values: Record<string /* teryt */, (number | null)[]>; fetchedAt: string };
// public/data/profiles/<teryt woj>.json – profile jednostek jednego województwa (ProfileShard, src/core/data/load-profile.ts)
// public/data/parts/<teryt woj>.json – miasto i obszar wiejski gmin miejsko-wiejskich (PartsShard, src/core/parts)
// public/data/facts/*, facts-*.json, start.json – gotowe fakty i strona startowa (scripts/data/build-facts.mjs, start.mjs)
// public/data/explanations.json – objaśnienia wskaźników
// library/index.json, library/values/<id>.json – biblioteka GUS na gałęzi data/library
//   (adres: src/core/library/config.ts, schemat: src/core/library/index-contract.ts; klucz wartości = bdlId, nie TERYT)
```
Pliki danych bez wcięć. Ile plików wolno pobrać w jakiej sytuacji: `docs/PRODUKT.md` §7. Kodu strony nie wolno importować plików danych – tylko pobierać.

## 6. Jak działa strona
- **Trasy** (`src/App.tsx`, react-router): `/` start, `/mapa` mapa, `/porownaj`, `/zestawienia`, podstrony informacyjne. Statyczne strony miejsc i rankingów generuje `scripts/seo/build-pages.mjs` przy `pnpm build`.
- **Stan w adresie:** `?u=<teryt>&i=<wskaźnik>&y=<rok>&l=<poziom>` (+ `&c=` porównanie), `src/core/url/state.ts`. Na ekranie mapy jedno źródło stanu: `useMainView` i `useMapSelection` w `AtlasMap`; inne komponenty dostają je propsami.
- **Mapa:** MapLibre (`react-map-gl/maplibre`) + deck.gl (`MapboxOverlay`), bez podkładu ulic. Testy mapy przez `window.__atlas` (tylko tryb testowy, `src/core/map/test-seam.ts`), nie przez piksele.
- **Analityka:** PostHog (EU) dopiero po zgodzie (`src/core/consent`, `src/view/consent`).
- **Zrzuty:** `pnpm shots` lokalnie (nie w repo); wzorce testów wizualnych tylko przez workflow „Update snapshots”.

## 7. Czego nie robimy (nigdy)
Konta użytkowników · wołanie API GUS z przeglądarki · liczby wpisane ręcznie albo przez AI · śledzenie osób (IP, fingerprint) · Google Maps · pobieranie całego BDL naraz lub z przeglądarki · generator serii slajdów pod konta Faktografii w tym repo (pojedyncze karty i CSV dla użytkowników – tak).
