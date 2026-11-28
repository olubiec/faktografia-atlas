# Architektura – jak zbudowana jest strona
Krótki opis stanu obecnego. Co ma widzieć użytkownik: `docs/PRODUKT.md` · gdzie jesteśmy: `docs/STAN.md` · jak prowadzimy fale: `docs/FALE.md` · wygląd: `docs/STYL.md` · elementy z zewnątrz i licencje: `docs/ELEMENTY.md` · SEO: `docs/SEO.md`. Dawne plany zadań i fal są w historii git.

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
| `tasks/` | pliki zadań `W<fala>-<id>-*.md` |

**Pliki-węzły** (dotyka ich wiele zadań – w jednej fali najwyżej jedno zadanie na węzeł): `src/App.tsx` · `src/view/Home.tsx` · `src/view/map/AtlasMap.tsx` · `src/view/map/hooks/useMapViewState.ts` · `src/view/map/layers/choropleth.ts` · `src/view/profile/ProfileSheet*.tsx` · `src/view/profile/ProfileOverview.tsx` · `src/view/profile/ProfileCompare.tsx` · `src/core/url/state.ts` · `src/core/map/test-seam.ts` · `config/tokens.json` · `package.json` / `pnpm-lock.yaml`. Nowa rzecz dostaje własny plik i podpina się do węzła w jednym miejscu.

## 3. Zadania
Zadanie = jeden plik `tasks/W<fala>-<id>-*.md` (wzór: `tasks/SZABLON.md`), jeden PR, tylko pliki z „Zmieniaj” i „Wymagane”. Przebieg: `docs/FALE.md`. Wyjątek od „istniejących testów nie zmieniasz” tylko wtedy, gdy zadanie wprost wymienia plik i test.

## 4. Fale
Fala = zestaw zadań na rozłącznych plikach (bez zależności wewnątrz fali). Jak je układamy i sprawdzamy: `docs/FALE.md`; co jest teraz w toku: `docs/STAN.md`.

## 5. Dane
### 5.1 GUS BDL – jedyne źródło liczb
- API `bdl.stat.gov.pl/api/v1`, klucz `BDL_CLIENT_ID` tylko w sekretach GitHub Actions. Pobieramy całe poziomy naraz (`data/by-variable/{varId}?unit-level=N`), z kolejką i ponawianiem przy 429/5xx.
- Licencja danych CC BY 4.0; przy liczbach „Źródło: GUS, Bank Danych Lokalnych, <rok>”.
- **Strona nigdy nie woła API GUS.** Przepływ: robot w GitHub Actions → pliki w `public/data` (lub gałąź `data/library`) → strona czyta gotowe pliki.

### 5.2 Roboty danych (GitHub Actions)
| Workflow | Kiedy | Co robi |
|---|---|---|
| `fetch-data.yml` | co noc (cron `10 1 * * *`) i ręcznie | wartości wskaźników, profile, części miasto/wieś, fakty; PR z gałęzi `data/nightly`, gdy dane się zmieniły |
| `fetch-library.yml` | co 12 h i ręcznie | biblioteka GUS: katalog, spis `index.json` i wartości kolejnych zmiennych na gałąź `data/library` (z budżetem zapytań) |
| `fetch-localities.yml` | ręcznie | `public/data/localities.json` (TERYT SIMC + GUGiK PRNG) |
| `bdl-record.yml` | ręcznie | nagrania odpowiedzi BDL do `tests/fixtures` |
| `update-snapshots.yml` | ręcznie przez właściciela | wzorce zrzutów Playwright na gałęzi PR |
Pozostałe workflow (`seo-*`, `gsc-*`, `calendar-board`, `fetch-premieres`) obsługują SEO i kalendarz publikacji GUS (`docs/SEO.md`).

### 5.3 Wskaźniki
Katalog: `config/indicators.json` (20 wskaźników: `id`, `bdlVarId`, `name`, `unit`, `group`, `higherIsBetter`, `minLevel`…). Domyślny wskaźnik mapy: gęstość zaludnienia (`DEFAULT_INDICATOR_ID` w `src/core/map/main-view.ts`). Dodatkowe zmienne z biblioteki GUS wybiera się w menu danych.

### 5.4 Geometria i miejscowości
Granice: `public/geo/admin.topo.json` (TopoJSON, warstwy woj/pow/gmi, `{teryt, name}`), budowane `pnpm geo`. Miejscowości: `public/data/localities.json`; brak punktu → centroid gminy i `approx: true`.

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
