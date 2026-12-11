# Faktografia Atlas

Interaktywna mapa Polski z danymi GUS (województwo › powiat › gmina › miejscowość). Projekt marki Faktografia.

## Od czego zacząć
| Chcę wiedzieć… | Czytaj |
|---|---|
| co budujemy i co widzi użytkownik | [docs/PRODUKT.md](docs/PRODUKT.md) |
| gdzie jesteśmy teraz, co do sprawdzenia | [docs/STAN.md](docs/STAN.md) |
| gdzie co leży (pełna mapa folderów i dokumentów) | [docs/README.md](docs/README.md) |
| jak pracują agenci AI (zasady) | [AGENTS.md](AGENTS.md) |
| co robimy z mediami społecznościowymi | [social/README.md](social/README.md) |
| pomysły na później | [tasks/POMYSLY.md](tasks/POMYSLY.md) |

## Foldery w skrócie
| Folder | Co tam jest |
|---|---|
| `src/` | kod strony: `core` = logika, `view` = ekrany (React) |
| `public/` | to, co dostaje przeglądarka: dane GUS, mapy, logo |
| `tests/` | testy: `unit` (szybkie), `e2e` (przeglądarka), `fixtures` (nagrane dane) |
| `scripts/` | roboty: pobieranie danych GUS, mapy, SEO |
| `config/` | ustawienia treści: wskaźniki, kolory, SEO |
| `data/` | pomocnicze dane robota |
| `docs/` | dokumenty projektu |
| `social/` | marketing: strategia, rolki, plan publikacji |
| `tasks/` | zadania dla sesji Claude (zrobione się usuwa) |
| `.github/` | automaty GitHuba (testy, roboty danych, SEO) |

## Gałęzie
- `main` – strona (wdraża Vercel).
- `data/library`, `data/nightly`, `data/values`, `data/bdl-fixtures` – wyniki robotów danych. **Nie usuwać.**
- `claude/…`, `dependabot/…` – bieżące prace; po scaleniu PR gałąź się usuwa.

## Na skróty
- [SEO – lista stron do zgłoszenia w Google](https://github.com/olubiec/faktografia-atlas/issues/696): 10 adresów dziennie, odhaczasz kratką po zgłoszeniu.
- [Kalendarium danych](https://github.com/olubiec/faktografia-atlas/blob/data/library/library/kalendarium-miesiac.md): co GUS publikuje, co pobraliśmy, pomysły na media.
