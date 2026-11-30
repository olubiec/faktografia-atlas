# Produkcja – narzędzia, proces, limity

Cel: **każdą rolkę robimy z gotowych części**. Nowa rolka = nowy brief i nowy plik `rolki/NN.json`, a nie nowy kod, nowy wygląd ani nowe szukanie głosu.

## 1. Narzędzia – co do czego (decyzja 30.11.2026)
| Narzędzie | Rola | Czy wystarczy | Koszt |
|---|---|---|---|
| **Generator rolek** (własny kod, prywatne repo) | mapa, animacja kamery, belka, etykieta, napisy, miks dźwięku, eksport mp4 i okładki | **tak, to serce produkcji** – mapa z prawdziwymi granicami i liczbami z danych nie da się porządnie zrobić w Canvie | 0 zł |
| **ElevenLabs** (plan Starter) | lektor (`eleven_v3`) | tak | plan, który już masz |
| **Claude Code** (ta sesja albo nowa) | plan tygodnia, briefy, skrypty, opisy, sprawdzanie liczb, uruchomienie generatora | tak | w ramach planu Claude |
| **Aplikacje platform**: TikTok i Instagram na telefonie, X w przeglądarce (x.com) | publikacja, **dźwięk z trendów** (TikTok, IG), planowanie na godzinę | tak – zamiast płatnych narzędzi | 0 zł |
| **Canva** (wersja darmowa) | tylko grafiki statyczne: zdjęcie profilowe, baner X, szablony relacji IG (§6) | opcjonalnie, **nie do rolek** | 0 zł |
| CapCut, Metricool, Later, Buffer, Meta Business Suite | – | **niepotrzebne**. Planery zewnętrzne nie dodają dźwięków z trendów – a to one dają zasięg. Reszta: generator + aplikacje + `wyniki.csv` | – |

**Wniosek:** ElevenLabs + generator + aplikacje platform wystarczą. Muzyki nie generujemy – dźwięk dodajemy w aplikacji (`PLATFORMY.md` §2). Canva jest dodatkiem do relacji i grafik profilu. Nie kupujemy niczego więcej, dopóki średni czas oglądania nie przekroczy 40% (`WYNIKI.md`).

## 2. Generator – brakujące ogniwo (do zrobienia raz)
**Stan (30.11):** ✅ generator zbudowany i sprawdzony na rolce 01 – prywatne repo `faktografia-rolki` (instrukcja w jego `README.md`). Nie może być w tym repo (AGENTS.md).

Jak działa:
- rysowanie klatek: SVG + przeglądarka Chromium (Playwright) – działa w każdej sesji Claude Code bez instalacji,
- składanie wideo i dźwięku: `ffmpeg`,
- dane, granice, tokeny i logo pobierane z tego repo (`faktografia-atlas`, gałąź `main`) – zawsze aktualne,
- wejście: jeden plik `rolki/NN.json` (§4) + `lektor.mp3`, wyjście: pliki z `ROLKA.md` §5,
- render 25 s rolki trwa ok. 1 minuty; `--podglad` daje 3 kadry bez wideo i bez lektora (za darmo).

Bez płatnych bibliotek i bez licencji do sprawdzania (Playwright – Apache-2.0, ffmpeg – LGPL jako osobny program). Alternatywa „ładniejsza”, ale z licencją firmową przy większej skali: Remotion – na teraz zbędny.

Każda rolka to tylko JSON. Zmiana wyglądu = zmiana w generatorze **i** w `ROLKA.md` §6 (jedno i drugie naraz).

## 3. Przebieg tygodnia (ok. 3–4 h pracy właściciela)
| Kiedy | Kto | Co | Wynik |
|---|---|---|---|
| Piątek, 30 min | Ty + Claude (`PROMPTY.md` §1) | przegląd wyników (`WYNIKI.md` §3), plan 5 rolek z cyklu, sprawdzenie liczb | 5 briefów w `rolki/` |
| Sobota–niedziela, 15 min | Ty | test stołu: 5 belek pokazanych komuś spoza projektu | odhaczona checklista |
| Poniedziałek | Claude (`PROMPTY.md` §2) | 5 plików JSON, lektor (1 dubel na rolkę), render, zrzuty kadrów | 5 folderów z plikami |
| Poniedziałek, 30 min | Ty | obejrzenie 5 rolek na telefonie, ewentualna 1 poprawka na rolkę | zaakceptowane rolki |
| Poniedziałek wieczór, 40 min | Ty | Instagram: 5 rolek z dźwiękiem z trendów, „Zaplanuj”; X: 5 postów zaplanowanych na x.com; TikTok: zaplanuj w aplikacji albo 5 wersji roboczych (`PLATFORMY.md`) | cały tydzień w kolejce |
| Codziennie, 15–20 min | Ty | TikTok: publikacja wersji roboczej o godzinie (jeśli nie dało się zaplanować); odpowiedzi na komentarze w pierwszych 2 h (`SPOLECZNOSC.md`); na X pierwsza odpowiedź z linkiem | relacja z widzami |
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
  "bohater": { "teryt": "1801052", "rola": "korekta" },
  "drugi": [{ "teryt": "1434031", "rola": "kontur" }],
  "podpisy": ["1465011"],
  "belka": ["Tu żyją 4 osoby na km²", "Ząbki: ponad 4 tys."],
  "etykieta": { "szablon": "{wartosc} os./km² · gmina {nazwa}, Bieszczady", "teryt": "1801052", "zaokraglenie": 0 },
  "kamera": [
    { "do": "bohater", "od_s": 0 },
    { "do": "polska", "po_zdaniu": 2 },
    { "do": "drugi", "po_zdaniu": 4 },
    { "do": "bohater", "po_zdaniu": 5 }
  ],
  "lektor": [
    "W Lutowiskach w Bieszczadach…",
    "…"
  ],
  "napisy": [
    "W Lutowiskach w Bieszczadach…",
    "…"
  ],
  "slowa_akcentu": ["4 osoby", "ponad 4 tys."],
  "pytanie": "Twoja gmina: gęściej niż średnia czy rzadziej?",
  "glos": { "voice_id": "sMFqNNk2AXwIgMKIdXwN", "model": "eleven_v3", "stabilnosc": 0.5 }
}
```
- `teryt` – kody z `public/data/units.json` (string, 7 cyfr dla gmin). W przykładzie prawdziwe kody: Lutowiska `1801052`, Ząbki `1434031`.
- Kamera zmienia ujęcie **po końcu zdania** lektora (`po_zdaniu`), nie po sekundach – czasy wynikają z nagrania. Cele: `bohater`, `polska`, `drugi`. Na końcu kamera sama wraca do kadru z klatki 0.
- `lektor` – tekst dla głosu (liczby słowami); `napisy` – to samo zdanie w zdanie, liczby cyframi; `slowa_akcentu` – frazy z `napisy` na czerwono.
- `podpisy` – opcjonalne nazwy miejsc dla orientacji (bez liczby), np. Warszawa przy Ząbkach.
- Generator sprawdza: belka ≤ 10 słów i ≤ 2 linijki, długość 18–30 s, liczba w etykiecie = liczba w danych. Którykolwiek warunek nie przechodzi → przerywa z komunikatem.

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
| Ustawienia głosu i zapis skryptu | ✅ opisane | `ROLKA.md` §4 |
| Słownik wymowy | ✅ start, dopisujemy po każdym odsłuchu | `ROLKA.md` §4 |
| Paleta, kroje, strefy, wymiary belki i napisów, animacje | ✅ opisane | `ROLKA.md` §2, §3, §6 |
| Szablon wideo w kodzie | ✅ gotowy (30.11) | `faktografia-rolki` |
| Zdjęcie profilowe, baner X (1500 × 500) | ❌ do zrobienia raz | Canva (darmowa): znak `public/brand/faktografia-znak-jasny.svg` na tle `#0F1A30` |
| 3 szablony relacji IG (quiz, „za kulisami”, „nowa rolka”) | ❌ do zrobienia raz | Canva, paleta z `ROLKA.md` §2 |
| Bio, przypięty komentarz, odpowiedzi na typowe komentarze | ✅ gotowe | `STRATEGIA.md` §2, `SPOLECZNOSC.md` §2 |
| Opisy pod każdą platformę (TikTok, IG, X) | ✅ szablony | `PLATFORMY.md` |
| Muzyka | ✅ nie robimy – dźwięk z trendów w aplikacji | `PLATFORMY.md` §2 |
| Gotowe polecenia dla Claude | ✅ | `PROMPTY.md` |

## 7. Limity i jak ich nie marnować
**ElevenLabs Starter** (stan 30.11): limit ok. 39 tys. znaków w miesiącu, zużyte ok. 10 tys. (w tym lektor rolki 01: 413), odnowienie 27.12. Lektor `eleven_v3` liczy się od znaku tekstu.

| Pozycja | Znaki |
|---|---|
| Skrypt rolki (60 słów) | ok. 400–450 |
| Próba wymowy nowej nazwy (jedno krótkie zdanie) | ok. 60 |
| **Miesiąc: 22 rolki × (1 nagranie + 0,5 poprawki) + próby nazw** | **ok. 16 tys.** |

Zasady:
1. **Najpierw próba trudnej nazwy jednym zdaniem**, potem całość. Nigdy całego skryptu „na próbę”.
2. **Skrypt zatwierdzony przed nagraniem** (checklista w `BRIEF.md`). Poprawki tekstu po nagraniu = kolejne nagranie.
3. Poprawka jednego zdania → nagrywamy **tylko to zdanie** i podmieniamy w miksie (generator skleja zdania).
4. Jedno ujęcie na wywołanie (bez wariantów). Ponowne wywołanie po błędzie sieci tylko po sprawdzeniu, że poprzednie nic nie wygenerowało.
5. Muzyki nie generujemy (dźwięk dodajemy w aplikacji) – zero znaków na podkłady.
6. Gdy zostaje < 3 tys. znaków przed odnowieniem: tylko rolki z zapasu, bez nowych nagrań.

**Claude:** planowanie tygodnia i render w **jednej sesji na tydzień** (`PROMPTY.md`) – sesja czyta pliki z `social/`, więc nie trzeba niczego tłumaczyć od nowa.
