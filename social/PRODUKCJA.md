# Produkcja – narzędzia, proces, limity

Cel: **każdą rolkę robimy z gotowych części**. Nowa rolka = nowy brief i nowy plik `rolki/NN.json`, a nie nowy kod, nowy wygląd ani nowe szukanie głosu.

## 1. Narzędzia – co do czego (decyzja 30.11.2026)
| Narzędzie | Rola | Czy wystarczy | Koszt |
|---|---|---|---|
| **Generator rolek** (własny kod, prywatne repo) | rolki w wyglądzie strony (kartogram, kamera, kółko korekty, liczby z danych), grafiki rankingów na X, analiza gminy z komentarza, eksport mp4, okładki i napisów | **tak, to serce produkcji** – mapa z prawdziwymi granicami i liczbami z danych nie da się porządnie zrobić w Canvie | 0 zł |
| **ElevenLabs** (plan Starter) | lektor (`eleven_v3`) | tak | plan, który już masz |
| **Claude Code** (ta sesja albo nowa) | plan tygodnia, briefy, skrypty, opisy, sprawdzanie liczb, uruchomienie generatora | tak | w ramach planu Claude |
| **Aplikacje platform**: TikTok i Instagram na telefonie, X w przeglądarce (x.com) | publikacja, **dźwięk z trendów** (TikTok, IG), planowanie na godzinę | tak – zamiast płatnych narzędzi | 0 zł |
| **Canva** (wersja darmowa) | tylko grafiki statyczne: zdjęcie profilowe, baner X, szablony relacji IG (§6) | opcjonalnie, **nie do rolek** | 0 zł |
| CapCut, Metricool, Later, Buffer, Meta Business Suite | – | **niepotrzebne**. Planery zewnętrzne nie dodają dźwięków z trendów – a to one dają zasięg. Reszta: generator + aplikacje + `wyniki.csv` | – |

**Wniosek:** ElevenLabs + generator + aplikacje platform wystarczą. Muzyki nie generujemy – dźwięk dodajemy w aplikacji (`PLATFORMY.md` §2). Canva jest dodatkiem do relacji i grafik profilu. Nie kupujemy niczego więcej, dopóki średni czas oglądania nie przekroczy 40% (`WYNIKI.md`).

## 2. Generator – brakujące ogniwo (do zrobienia raz)
**21.12:** jedyne narzędzie do renderu to `olubiec/rolki` (gałąź `claude/zagadka-odliczanie`). Instrukcja: `README.md` na górze tego folderu. Filmy zrobione innym rendererem nie idą do publikacji.

**Stan (30.11, wieczór):** ✅ generator przebudowany na wygląd strony (jak pierwsza rolka) i sprawdzony na rolce 01 – prywatne repo `faktografia-rolki` (instrukcja w jego `README.md`). Nie może być w tym repo (AGENTS.md).

Jak działa:
- rysowanie klatek: SVG + przeglądarka Chromium (Playwright) – działa w każdej sesji Claude Code bez instalacji,
- składanie wideo i dźwięku: `ffmpeg`,
- dane, granice, tokeny i logo pobierane z tego repo (`faktografia-atlas`, gałąź `main`) – zawsze aktualne,
- wejście: jeden plik `rolki/NN.json` (§4) + `lektor.mp3`, wyjście: pliki z `ROLKA.md` §5,
- render 25 s rolki trwa ok. 1 minuty; `--podglad` daje 3 kadry bez wideo i bez lektora (za darmo), `--kadry 3,8,12` – dodatkowe kadry z wybranych sekund.

Bez płatnych bibliotek i bez licencji do sprawdzania (Playwright – Apache-2.0, ffmpeg – LGPL jako osobny program). Alternatywa „ładniejsza”, ale z licencją firmową przy większej skali: Remotion – na teraz zbędny.

Każda rolka to tylko JSON. Zmiana wyglądu = zmiana w generatorze **i** w `ROLKA.md` §3–§5 (jedno i drugie naraz). Wygląd wynika z `docs/STYL.md` – zmiany stylu strony przenosimy też do rolek.

## 3. Przebieg tygodnia (ok. 3–4 h pracy właściciela)
| Kiedy | Kto | Co | Wynik |
|---|---|---|---|
| Piątek, 30 min | Ty + Claude (`PROMPTY.md` §1) | przegląd wyników (`WYNIKI.md` §3), plan 5 rolek z cyklu, sprawdzenie liczb | 5 briefów w `rolki/` |
| Sobota–niedziela, 15 min | Ty | test stołu: 5 belek pokazanych komuś spoza projektu | odhaczona checklista |
| Poniedziałek | Claude (`PROMPTY.md` §2) | 5 plików JSON, lektor (1 dubel na rolkę), render, zrzuty kadrów | 5 folderów z plikami |
| Poniedziałek, 30 min | Ty | obejrzenie 5 rolek na telefonie, ewentualna 1 poprawka na rolkę | zaakceptowane rolki |
| Poniedziałek wieczór, 40 min | Ty | Instagram: 5 rolek z dźwiękiem z trendów, „Zaplanuj”; X: 5 postów zaplanowanych na x.com; TikTok: zaplanuj w aplikacji albo 5 wersji roboczych (`PLATFORMY.md`) | cały tydzień w kolejce |
| Codziennie, 15–20 min | Ty | TikTok: publikacja wersji roboczej o godzinie (jeśli nie dało się zaplanować); odpowiedzi na komentarze w pierwszych 2 h (`SPOLECZNOSC.md`); miejsca z komentarzy → odpowiedź filmem (`SPOLECZNOSC.md` §2a) | relacja z widzami |
| +48 h po każdej rolce, 5 min | Ty (albo Claude ze zrzutów statystyk) | wiersz w `wyniki.csv` | dane do piątku |

**Wyjątek:** rolki „Sprawdzam Twoją gminę” jako odpowiedź filmem na komentarz publikujesz ręcznie z aplikacji TikTok (tej funkcji nie da się zaplanować).

## 4. Wejście generatora: `rolki/NN.json`
Brief (`rolki/NN-nazwa.md`) jest dla ludzi, JSON dla generatora. Pełny wzorzec: `rolki/01-gestosc-remake.json`. Claude tworzy JSON z briefu. **Liczb nie wpisujemy** – generator sam je czyta z `public/data` i przerywa, gdy ich brakuje.

```json
{
  "nr": "01",
  "slug": "gestosc-remake",
  "wskaznik": "density",
  "poziom": "gmina",
  "rok": 2025,
  "tytul": "Gęstość zaludnienia.",
  "podtytul": "Osoby na km², gminy, 2025",
  "przedzialy": [50, 100, 200, 500],
  "teza": ["Tu mieszkają", "4 osoby na km²"],
  "pytanie": "Którą gminę sprawdzić następną?",
  "sceny": [
    {
      "kamera": "1801052",
      "zakresl": "1801052",
      "etykiety": ["1801052"],
      "liczba": { "teryt": "1801052", "podpis": "osoby na km² w gminie {nazwa}" },
      "lektor": "W gminie Lutowiska w Bieszczadach na kilometr kwadratowy przypadają cztery osoby.",
      "napis": "W gminie Lutowiska w Bieszczadach na km² przypadają 4 osoby."
    },
    { "lektor": "To najmniej w całej Polsce." },
    { "kamera": "polska", "liczba": { "teryt": "polska", "podpis": "średnia w Polsce, osób na km²" }, "lektor": "Średnia dla kraju to sto dziewiętnaście." },
    { "kamera": "1434031", "zakresl": "1434031", "etykiety": ["1465011", "1434031"], "liczba": { "teryt": "1434031", "podpis": "osób na km² w gminie {nazwa}" }, "lektor": "…" },
    { "liczba": { "iloraz": ["1434031", "1801052"], "podpis": "gęściej niż w Lutowiskach" }, "lektor": "…" },
    { "lektor": "Którą gminę sprawdzić następną? Napisz w komentarzu." }
  ],
  "glos": { "voice_id": "sMFqNNk2AXwIgMKIdXwN", "model": "eleven_v3", "stabilnosc": 0.5 }
}
```
- **Jedna scena = jedno zdanie lektora.** Pole, którego scena nie ma, zostaje z poprzedniej sceny. Ostatnia scena bez `kamera` wraca do wyglądu sceny 1 (zapętlenie).
- `kamera` – `"polska"` albo kod TERYT miejsca (z `public/data/units.json`, string; 7 cyfr dla gmin). Kamera rusza **po końcu poprzedniego zdania**.
- `zakresl` – jedno miejsce z obrysem i kółkiem korekty; `null` = bez zakreślenia. `etykiety` – miejsca z nazwą i liczbą na mapie.
- `liczba` – duża liczba pod mapą: `teryt` (wartość miejsca), `"polska"` (średnia kraju liczona z danych, na razie dla gęstości) albo `iloraz` [A, B] (A ÷ B, „razy więcej”). `{nazwa}` w podpisie = nazwa miejsca. Opcjonalnie `rok` – liczba z innego roku niż rolka (rama „Było–jest”: `{"teryt": "1001011", "rok": 2003, …}`; przy ilorazie `"rok": [2025, 2003]`).
- `tempo` (na górze pliku, np. `1.08`) – przyspiesza nagranie lektora bez zmiany wysokości głosu i bez nowego nagrania (`ROLKA.md` §6).
- `lektor` – tekst dla głosu (liczby słowami, bez cyfr); `napis` – to samo zdanie z cyframi do `napisy.srt` (gdy brak, bierze `lektor`).
- `przedzialy` – 4 progi kartogramu (5 klas jak na stronie); dobierz tak, żeby kontrast był widoczny na poziomie rolki.
- Kontrole generatora: `ROLKA.md` §8. Którykolwiek warunek nie przechodzi → render się nie zaczyna.

**Grafiki na X i karuzele:** `social/grafiki/*.json` → `node src/grafika.js <plik>` (PNG 1080 × 1350: teza, ranking 1–5 liczony z danych, mała mapa z kropkami, legenda, źródło). Pola: `wskaznik`, `poziom`, `rok`, `kierunek` (`najwyzsze`/`najnizsze`), `n`, `przedzialy`, `tytul`, `podtytul`, `teza`, `zaznacz` (który wiersz w ramce korekty), opcjonalnie `zaokraglenie`, `typ_gminy` (np. `[1]` = tylko gminy miejskie).

**Analiza gminy z komentarza:** `node src/gmina.js "<nazwa albo TERYT>"` – wszystkie wskaźniki z miejscem w Polsce i województwie (`SPOLECZNOSC.md` §2a).

## 5. Gdzie trzymamy pliki
| Co | Gdzie |
|---|---|
| Brief i JSON rolki | to repo: `social/rolki/NN-nazwa.md` i `NN-nazwa.json` |
| Kod generatora, szablon, czcionki | prywatne repo `faktografia-rolki` |
| Gotowe pliki (`rolka.mp4`, `okladka.png`, `napisy.srt`, `lektor.mp3`) | Google Drive, folder `Faktografia/Rolki/NN-nazwa/` – z telefonu: Dysk → Udostępnij → TikTok/Instagram. Gdy wysyłka na Dysk się nie uda: repo generatora, folder `wyjscie/`. **Nie** w tym repo (to publiczne repo strony) |
| Nagrany lektor | razem z rolką – **nigdy nie generujemy drugi raz tego samego tekstu** |

## 6. Biblioteka „raz na zawsze” (robimy jeden raz, potem tylko używamy)
| Element | Stan | Gdzie |
|---|---|---|
| Głos „Faktografia lektor v2” | ✅ gotowy | ElevenLabs, `sMFqNNk2AXwIgMKIdXwN` |
| Ustawienia głosu i zapis skryptu | ✅ opisane | `ROLKA.md` §6 |
| Słownik wymowy | ✅ start, dopisujemy po każdym odsłuchu | `ROLKA.md` §6 |
| Język lektora, paleta, kroje, strefy, ruch | ✅ opisane | `ROLKA.md` §2–§5 |
| Szablon wideo w kodzie | ✅ gotowy (30.11) | `faktografia-rolki` |
| Zdjęcie profilowe, baner X (1500 × 500) | ❌ do zrobienia raz | Canva (darmowa): znak `public/brand/faktografia-znak-granat.svg` na tle `#EEF1EF` – jak strona i rolki |
| 3 szablony relacji IG („Nowa rolka”, „Zgadnij”, „Wy wybieracie”) | ❌ do zrobienia raz | Canva, paleta z `ROLKA.md` §3 |
| Grafiki rankingów na X i karuzele | ✅ generator (`src/grafika.js`) | `social/grafiki/*.json` |
| Bio, przypięty komentarz, odpowiedzi na typowe komentarze | ✅ gotowe | `STRATEGIA.md` §2, `SPOLECZNOSC.md` §2 |
| Opisy pod każdą platformę (TikTok, IG, X) | ✅ szablony | `PLATFORMY.md` |
| Muzyka | ✅ nie robimy – dźwięk z trendów w aplikacji | `PLATFORMY.md` §2 |
| Gotowe polecenia dla Claude | ✅ | `PROMPTY.md` |

## 7. Limity i jak ich nie marnować
**ElevenLabs Starter** (stan 2.12): limit ok. 39 tys. znaków w miesiącu, zużyte ok. 14,8 tys. (lektor rolki 01: 413 + nowa wersja 386; 1.12: rolki 02 – 448, 04 – 382; 2.12: 05 – 314, 06 – 341, 07 – 313, 03 – 373, po jednym nagraniu), odnowienie 27.12. Przy rolce codziennie i odpowiedziach „Sprawdzam” (ok. 300 znaków) wystarcza na ok. 60 rolek do odnowienia. Lektor `eleven_v3` liczy się od znaku tekstu.

| Pozycja | Znaki |
|---|---|
| Skrypt rolki (60 słów) | ok. 400–450 |
| Próba wymowy nowej nazwy (jedno krótkie zdanie) | ok. 60 |
| Rolka „Sprawdzam” (ok. 45 słów) | ok. 300 |
| **Miesiąc: 30 rolek × (1 nagranie + 0,3 poprawki) + próby nazw** | **ok. 17 tys.** |

Zasady:
1. **Najpierw próba trudnej nazwy jednym zdaniem**, potem całość. Nigdy całego skryptu „na próbę”.
2. **Skrypt zatwierdzony przed nagraniem** (checklista w `BRIEF.md`). Poprawki tekstu po nagraniu = kolejne nagranie.
3. Poprawka jednego zdania → nagrywamy **tylko to zdanie** i podmieniamy w miksie (generator skleja zdania).
4. Jedno ujęcie na wywołanie (bez wariantów). Ponowne wywołanie po błędzie sieci tylko po sprawdzeniu, że poprzednie nic nie wygenerowało.
5. Muzyki nie generujemy (dźwięk dodajemy w aplikacji) – zero znaków na podkłady.
6. Gdy zostaje < 3 tys. znaków przed odnowieniem: tylko rolki z zapasu, bez nowych nagrań.

**Claude:** planowanie tygodnia i render w **jednej sesji na tydzień** (`PROMPTY.md`) – sesja czyta pliki z `social/`, więc nie trzeba niczego tłumaczyć od nowa.
