# S07 – Kalendarz popytu: 20 dat w roku, kiedy ludzie pytają o dany temat
Cel: `calendarPeaks` w config/facts.json ma dziś 7 dat, głównie publikacje GUS. Dopisujemy coroczne wydarzenia, przy których rośnie liczba pytań o nasze tematy. Z tej listy korzystają fakty (kolejność) i lista dnia (W40-S05: zgłoszenie rankingów do 28 dni przed szczytem). Strony dostają tylko wcześniejsze zgłoszenie; dat ani liczb nie zmieniamy (SEO-AUTOMAT §9: bez sztucznego odświeżania).
Decyzja właściciela 13.12.2026 (zmiana `config/facts.json` dozwolona tym zadaniem, tylko pole `calendarPeaks`).
Zmieniaj: config/facts.json, tests/unit/w40-calendar-peaks.test.ts
Wymagane: tests/unit/w40-calendar-peaks.test.ts
Weryfikacja: pnpm lint && pnpm typecheck && pnpm test && pnpm build
Przeczytaj najpierw: src/core/facts/calendar.ts (`CalendarPeak`: `date` „MM-DD”, `group`, `label`), config/indicators.json (dostępne grupy), docs/SEO.md §3 (tematy z popytem)
Zadanie:
- Zostaw 7 obecnych wpisów i dopisz 10–14 nowych, tylko dla grup, które mają wskaźniki w config/indicators.json. Propozycje do sprawdzenia; nie dopisuj tematu bez wskaźnika:
  - 03-08 Dzień Kobiet → Ludność (feminizacja / struktura płci, jeśli jest);
  - 04-22 Dzień Ziemi → Środowisko (lesistość, odpady);
  - 04-30 termin PIT → Pieniądze (dochody gmin);
  - 05-04 matury i rekrutacja do szkół → grupa z przedszkolami lub szkołami;
  - 05-26 Dzień Matki → Ludność (urodzenia, przyrost naturalny);
  - 06-01 Dzień Dziecka → Ludność lub Życie (dzieci, żłobki, przedszkola);
  - 06-20 początek wakacji → Życie (noclegi);
  - 08-15 szczyt urlopów → Transport (samochody, drogi);
  - 10-01 sezon grzewczy i smog → Środowisko;
  - 11-01 Wszystkich Świętych → Ludność (zgony, mediana wieku, 65+);
  - 12-01 przed nowym rokiem budżetowym → Pieniądze (wydatki gmin);
  - 01-15 ferie zimowe → Życie (noclegi).
- `label` krótko, po polsku, bez obietnic („Dzień Ziemi: lasy i odpady w gminach”).
Gotowe, gdy:
- test: każdy wpis `calendarPeaks` ma poprawną datę „MM-DD” (istniejący dzień), grupę z config/indicators.json i `label` ≤ 80 znaków;
- test: co najmniej 17 wpisów, daty bez duplikatów w tej samej grupie;
- test: `upcomingPeaks(config, 10 kwietnia, 0, 28)` zwraca Dzień Ziemi i termin PIT;
- `pnpm build` bez nowych ostrzeżeń audytu.
Nie ruszaj: innych pól config/facts.json, src/core/facts/*, istniejących testów. Gdyby trzeba było dodać do wpisu listę konkretnych wskaźników (dokładniej niż grupa), opisz w PR i zatrzymaj się (osobne zadanie W41).
Jedno zadanie = 1 zachowanie, 1–2 pliki, 50–100 linii.
Tytuł PR zaczyna się od `[W40-S07]`; opis ma „Po ludzku”.
