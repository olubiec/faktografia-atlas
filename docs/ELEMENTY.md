# Elementy z zewnątrz
Rejestr elementów z zewnątrz. Wersje i licencje odczytane z zainstalowanych pakietów 22.10.2026, wersje zsynchronizowane z `package.json`/lockfile 26.10.2026 (licencje sprawdzone w rejestrze npm); data wyboru pakietów z dawnego katalogu: 2026-10-16.
Zasady: wpis powstaje razem z elementem (prompt „Element z zewnątrz”); element bez licencji nie wchodzi; usunięty element – wpis skreślony z datą. Nowy element → najpierw `TRYB: WYBÓR` / `TRYB: BAZA`, decyzja właściciela, wpis tutaj i 1 linia w „Decyzjach” w STAN.md.
Kodu z cudzych repozytoriów nie kopiujemy (poziom E tylko z licencją i atrybucją – obecnie brak takich fragmentów).

## Pakiety używane przez stronę
| Element | Typ | Źródło | Wersja | Licencja | Do czego | Atrybucja? | Data |
|---|---|---|---|---|---|---|---|
| react, react-dom | pakiet | https://www.npmjs.com/package/react | 19.3.1 | MIT | interfejs | nie | 2026-10-16 |
| react-router | pakiet | https://www.npmjs.com/package/react-router | 8.5.4 | MIT | strony (`/`, `/o-projekcie`…) | nie | 2026-10-16 |
| maplibre-gl | pakiet | https://www.npmjs.com/package/maplibre-gl | 6.15.0 | BSD-3-Clause | silnik mapy | licencja w paczce | 2026-10-16 |
| react-map-gl | pakiet | https://www.npmjs.com/package/react-map-gl | 8.1.3 | MIT | MapLibre w React | nie | 2026-10-16 |
| @deck.gl/core, /layers, /mapbox, /extensions | pakiet | https://www.npmjs.com/package/@deck.gl/core | 9.4.0 | MIT | warstwy mapy (kolory, obrysy, miejscowości; S16 – kafelki) | nie | 2026-10-16 |
| topojson-client | pakiet | https://www.npmjs.com/package/topojson-client | 3.1.0 | ISC | odczyt granic | nie | 2026-10-16 |
| radix-ui | pakiet | https://www.npmjs.com/package/radix-ui | 1.8.1 | MIT | prymitywy UI (zakładki, okna, suwak) | nie | 2026-10-16 |
| class-variance-authority, clsx, tailwind-merge | pakiet | https://ui.shadcn.com | 0.7.1 / 2.1.1 / 3.7.0 | Apache-2.0 / MIT / MIT | warianty klas komponentów shadcn/ui | nie | 2026-10-16 |
| react-modal-sheet | pakiet | https://www.npmjs.com/package/react-modal-sheet | 5.6.0 | MIT | dolny arkusz (telefon) | nie | 2026-10-16 |
| cmdk | pakiet | https://www.npmjs.com/package/cmdk | 1.1.1 | MIT | okno wyszukiwarki | nie | 2026-10-16 |
| minisearch | pakiet | https://www.npmjs.com/package/minisearch | 7.2.0 | MIT | wyszukiwanie jednostek i miejscowości | nie | 2026-10-16 |
| rough-notation, roughjs | pakiet | https://www.npmjs.com/package/rough-notation | 0.5.1 / 4.6.6 | MIT | ręczne zakreślenia | nie | 2026-10-16 |
| iconoir-react | pakiet | https://www.npmjs.com/package/iconoir-react | 7.12.1 | MIT | ikony | nie | 2026-10-16 |
| zod | pakiet | https://www.npmjs.com/package/zod | 4.6.7 | MIT | sprawdzanie plików danych | nie | 2026-10-16 |
| p-throttle | pakiet | https://www.npmjs.com/package/p-throttle | 8.1.1 | MIT | limit zapytań do BDL (robot) | nie | 2026-10-16 |
| tweakpane | pakiet | https://www.npmjs.com/package/tweakpane | 4.0.5 | MIT | panel `?tune` | nie | 2026-10-16 |
| posthog-js | pakiet | https://www.npmjs.com/package/posthog-js | 1.458.6 | Apache-2.0 AND MIT | statystyki po zgodzie (region EU) | nie | 2026-10-16 |
| @fontsource/atkinson-hyperlegible-next, -mono | zasób (czcionka) | https://fontsource.org | 5.3.0 | OFL-1.1 | kroje strony | licencja w paczce | 2026-10-16 |

## Pakiety nieużywane – usunięte (zadanie W0.1, fala F1, 2026-10-24)
| Element | Wersja | Licencja | Powód / Data usunięcia |
|---|---|---|---|
| ~~nuqs~~ | 2.10.2 | MIT | stan adresu robi `src/core/url/state.ts` (usunięty 2026-10-24) |
| ~~motion~~ | 14.3.0 | MIT | brak importów; animacje mapy idą przez deck.gl/MapLibre (usunięty 2026-10-24) |
| ~~tw-animate-css~~ | 1.4.0 | MIT | brak importów (usunięty 2026-10-24) |
| ~~d3-array, d3-scale~~ | 3.2.4 / 4.0.2 | ISC | brak importów (Plot ma własne) (usunięty 2026-10-24) |

## Narzędzia (tylko budowanie i testy, nie trafiają na stronę)
| Element | Typ | Wersja | Licencja | Do czego |
|---|---|---|---|---|
| vite, @vitejs/plugin-react | pakiet | 8.3.5 / 6.1.2 | MIT | budowanie |
| typescript | pakiet | 7.0.2 | Apache-2.0 | typy |
| tailwindcss, @tailwindcss/vite | pakiet | 4.3.3 | MIT | style |
| vitest | pakiet | 5.0.5 | MIT | testy jednostkowe |
| @playwright/test, playwright | pakiet | 1.64.1 | Apache-2.0 | testy w przeglądarce |
| @axe-core/playwright | pakiet | 4.14.0 | MPL-2.0 | testy dostępności |
| oxlint | pakiet | 1.89.0 | MIT | lint |
| mapshaper, topojson-server | pakiet | 0.7.93 / 3.0.1 | MPL-2.0 / ISC | budowanie granic (`pnpm geo`) |
| @types/* | pakiet | – | MIT | typy |
| gitleaks-action | narzędzie CI | v2 | MIT | skan sekretów w CI |

## Dane i zasoby
| Element | Typ | Źródło | Licencja | Do czego | Atrybucja? |
|---|---|---|---|---|---|
| GUS Bank Danych Lokalnych | dane (API) | https://bdl.stat.gov.pl/api/v1 | CC BY 4.0 | wszystkie liczby (`public/data/values`, `profiles`) | **tak**: „Źródło: GUS, Bank Danych Lokalnych, <rok>” przy liczbach |
| Granice województw, powiatów, gmin | zasób (dane) | https://github.com/waszkiewiczja/GeoJSON-Polska-Wojewodztwa-Powiaty-Gminy | public domain (sprawdzone 2026-10-16) | `public/geo/admin.topo.json` | nie |
| TERYT SIMC (nazwy miejscowości) | dane | https://eteryt.stat.gov.pl | otwarte dane GUS | `public/data/localities.json` | tak – strona „Źródła” |
| GUGiK PRNG (współrzędne miejscowości) | dane (API) | https://ogcapi.geoportal.gov.pl/res/ims/maps/PRNG/apiFeatures | otwarte dane GUGiK | `public/data/localities.json` | tak – strona „Źródła” |
| Logo i znak Faktografia | zasób | `public/brand/` (własne) | własność marki | logo, favicon | – |

## Usługi
| Element | Do czego | Uwagi |
|---|---|---|
| GitHub (repo publiczne, Actions) | kod, CI, roboty danych | Secret scanning i push protection włączone |
| Vercel (Hobby) | hosting i podgląd PR | tylko użycie niekomercyjne |
| PostHog (EU) | statystyki wyszukiwań po zgodzie | klucz projektu publiczny z założenia; jeszcze niepodłączony |
| Google Search Console API (searchanalytics, sitemaps, urlInspection) | tygodniowy raport SEO jako zgłoszenie na GitHubie (S12, workflow `seo-weekly.yml`) | bezpłatne; konto usługi tylko do odczytu, klucz wyłącznie w sekrecie `GSC_SERVICE_ACCOUNT`; dodano 2026-11-22 |
| IndexNow (api.indexnow.org) | po wdrożeniu produkcji: zgłoszenie zmienionych adresów do Bing i wyszukiwarek partnerskich (S11, workflow `seo-indexnow.yml`) | bezpłatny protokół otwarty (https://www.indexnow.org); klucz w `public/<klucz>.txt` publiczny z założenia; dodano 2026-11-22 |
| ~~Jules~~ | dawny wykonawca zadań | nieużywany; skreślony 22.12.2026 (zadania robią sesje Claude) |
| CodeRabbit | komentarze do PR | darmowy dla repo publicznego |
| shields.io (endpoint `img.shields.io/endpoint`) | znaczek „Kalendarium: N premier · M nowości” w README z `library/badge.json` | **NIE UŻYWANE – licencja i zasady usługi niesprawdzone** (W28-D07, 2026-11-26: sieć sesji zablokowała img.shields.io i GitHub API). README ma na razie sam link tekstowy; po sprawdzeniu (repo badges/shields, LICENSE) właściciel zdecyduje o znaczku |

## Wzorce z cudzych projektów (dawne INSPIRACJE.md)
Repozytoria, demo i strony, które wolno **studiować jako wzorzec** przy pisaniu własnego kodu (nie wchodzą do projektu).

### Zasady
1. **Najpierw pakiet lub usługa**; wzorzec z cudzego repozytorium dopiero, gdy gotowego pakietu nie ma albo jest nieadekwatny.
2. **Licencja wzorca:** MIT, BSD, ISC, Apache-2.0, CC0 / domena publiczna. GPL, AGPL, „NC”, brak licencji lub niejasna licencja – **nie** czytamy jako wzorca (opisujemy w PR i zatrzymujemy się).
3. **Bierzemy pomysł i strukturę, kod piszemy własny:** nasze nazwy, nasze tokeny, nasze testy, pliki do ok. 200 linii. Zero wklejania fragmentów.
4. **Wyjątek:** dłuższy fragment tylko z decyzją właściciela w prompcie, nagłówkiem licencji i autora w pliku oraz wpisem w tabeli pakietów wyżej (typ „fragment”) i w tej tabeli.
5. **Wpis przed użyciem:** repozytorium wpisuje sesja Claude po sprawdzeniu na stronie źródła (istnienie, licencja, data ostatniej aktywności). Wzorcem wolno się posłużyć tylko przy statusie `zweryfikowane`.
6. Strony i produkty bez wolnej licencji służą wyłącznie jako inspiracja wizualna i pomysł na układ; nie przenosimy ich tekstów, grafik ani kodu.
(To zbiór zasad roboczych, nie porada prawna.)

### Rejestr wzorców
| Źródło | Link | Licencja | Sprawdzone (data, commit/wydanie) | Co bierzemy (pomysł, struktura, układ) | Dla zadania/sesji | Status |
|---|---|---|---|---|---|---|
| MapLibre GL JS – kamera (`fitBounds`, `flyTo`, `AnimationOptions.essential`) | https://maplibre.org/maplibre-gl-js/docs/API/type-aliases/AnimationOptions | BSD-3-Clause (npm `maplibre-gl` 6.16.0) | 25.10.2026, npm + dokumentacja | `padding` jako obiekt (arkusz), `essential:false` ucina ruch przy reduced-motion | N7 (warunkowe) | zweryfikowane |
| deck.gl – przejścia atrybutów (`transitions`), `DataFilterExtension` | https://deck.gl/docs/developer-guide/animations-and-transitions | MIT (npm `deck.gl` 9.4.0) | 25.10.2026, npm | wzorzec już użyty w W3.3, W3.4 | – | użyte |
| nuqs | https://www.npmjs.com/package/nuqs | MIT (2.10.2, wydanie 2026-10-08) | 25.10.2026, npm | stan filtrów w adresie (adapter react-router); zgodność z RR 8 sprawdza N10 | N10, N11 | zweryfikowane |
| @tanstack/react-virtual | https://www.npmjs.com/package/@tanstack/react-virtual | MIT (3.14.22, wydanie 2026-10-22) | 25.10.2026, npm | wirtualizacja długiej listy wskaźników | N11 | zweryfikowane |
| shadcn/ui blocks | https://ui.shadcn.com/blocks | MIT (npm `shadcn` 4.22.1; plik LICENSE repo do potwierdzenia przed czytaniem kodu) | 25.10.2026, npm | pomysł układu nagłówek–treść–stopka; kod własny | N1 | zweryfikowane |
| World Bank Open Data, Eurostat Data Browser, BDL, dane.gov.pl, Polska w Liczbach | https://data.worldbank.org · https://ec.europa.eu/eurostat/databrowser/ · https://bdl.stat.gov.pl · https://dane.gov.pl | strony, nie kod | – | tylko inspiracja wyglądu i układu (zasada 6); opisy z raportu R4 niezweryfikowane | N11 | do przejrzenia |
| launch-ui, shadcnstore, ChatDeck, Shadcnblocks (szablony) | – | niesprawdzona; npm `launch-ui` nie istnieje | 25.10.2026 | – | – | odrzucone (nie do sprawdzenia / Next.js) |
| modern-cmdk, react-zod-url-state, @turahe/react-rough-notation | npm | MIT | 25.10.2026 | – | – | odrzucone (jeden autor, młode, zysk niepotwierdzony) |
| vite-plugin-sitemap | npm | brak pola licencji | 25.10.2026 | – | – | odrzucone (brak licencji) |
| satori (karty OG) | https://www.npmjs.com/package/satori | MPL-2.0 | 25.10.2026, npm | dopiero przy podstronach gmin | „Później” | do przejrzenia |

Statusy: `do przejrzenia` (z raportu, niezweryfikowane) · `zweryfikowane` (wolno użyć jako wzorca) · `użyte` (jest w kodzie; wskaż plik) · `odrzucone` (powód).
