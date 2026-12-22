# Faktografia Atlas

Interaktywna mapa Polski z danymi GUS (województwo › powiat › gmina › miejscowość) – faktografia.eu. Projekt marki Faktografia.

## Gdzie czego szukać
| Chcę wiedzieć… | Czytaj |
|---|---|
| gdzie jesteśmy, co zepsute, co mam zrobić | [docs/STAN.md](docs/STAN.md) |
| co budujemy i co widzi użytkownik | [docs/PRODUKT.md](docs/PRODUKT.md) |
| jak wygląda strona (kolory, kroje, logo) | [docs/STYL.md](docs/STYL.md) |
| z czego zbudowana jest strona, skąd dane, jak pracują sesje Claude | [docs/ARCHITEKTURA.md](docs/ARCHITEKTURA.md) |
| Google, Bing, lista dnia, raport tygodniowy | [docs/SEO.md](docs/SEO.md) |
| skąd ciekawostki o miejscach (fakty, wyróżniki) | [docs/CIEKAWOSTKI.md](docs/CIEKAWOSTKI.md) |
| pakiety, dane i usługi z zewnątrz, licencje | [docs/ELEMENTY.md](docs/ELEMENTY.md) |
| social: **co poszło, co nie** | [social/MATERIALY.md](social/MATERIALY.md) (start: [social/README.md](social/README.md)) |
| pomysły na później | [tasks/POMYSLY.md](tasks/POMYSLY.md) |
| zasady dla agentów AI | [AGENTS.md](AGENTS.md) |

## Foldery
| Folder | Co tam jest |
|---|---|
| `src/` | kod strony: `core` = logika, `view` = ekrany (React) |
| `public/` | to, co dostaje przeglądarka: dane GUS (`public/data`), granice map (`public/geo`), logo |
| `tests/` | testy: `unit` (szybkie), `e2e` (prawdziwa przeglądarka), `fixtures` (nagrane dane GUS) |
| `scripts/` | roboty: dane GUS (`data`), mapy (`geo`), SEO (`seo`) |
| `config/` | ustawienia treści: wskaźniki, kolory i kroje, wagi ciekawostek, SEO |
| `data/` | pomocnicze dane robota (części wskaźników) |
| `docs/` | 7 dokumentów (tabela wyżej) + `raporty/` (raporty generowane skryptami) |
| `social/` | marketing: plan, materiały tydzień po tygodniu, wyniki |
| `tasks/` | `SZABLON.md` (wzór zadania), `POMYSLY.md`, bieżące zadania `W<fala>-*.md` (zrobione się usuwa) |
| `.github/` | automaty GitHuba (tabela niżej), szablon opisu PR |

## Gałęzie
- `main` – jedyna gałąź z kodem; z niej Vercel wdraża stronę. Wszystko ląduje tutaj.
- `data/library` – robot biblioteki GUS. **Nie usuwać:** strona czyta z niej dane na żywo (ok. 700 MB, nie mieści się w `main`).
- `data/nightly` – nocny robot wskaźników; jego PR scala się sam do `main` przy zielonym CI.
- `claude/…`, `dependabot/…` – krótkie prace; po scaleniu albo zamknięciu PR gałąź się usuwa.

## Automaty (GitHub Actions)
<!-- AUTOMATY -->

## Na skróty
- [SEO – lista stron do zgłoszenia w Google](https://github.com/olubiec/faktografia-atlas/issues/696): 10 adresów dziennie, odhaczasz kratką po zgłoszeniu.
- [Kalendarium danych](https://github.com/olubiec/faktografia-atlas/blob/data/library/library/kalendarium-miesiac.md): co GUS publikuje, co pobraliśmy, pomysły na media.
