# W40-S09 – Raport tygodniowy Search Console: limity czasu

Zmieniaj: scripts/seo/gsc-report.mjs, scripts/seo/gsc-client.mjs, src/core/seo/gsc-report.ts, tests/unit/w40-s09-gsc-report-order.test.ts, ten plik.

Problem: „SEO – raport tygodniowy” 30.11 i 07.12 przerwany po 15 min (krok „Raport Search Console → zgłoszenie” zawieszony, brak zgłoszenia). Ostatni raport: 23.11.

Gotowe, gdy:
- każde zapytanie sieciowe skryptu ma limit czasu (30 s);
- inspekcje adresów mają budżet 7 min; po nim raport powstaje z tym, co zdążyło;
- log pokazuje postęp (start, co 25 inspekcji);
- uruchomienie ręczne (record=true) kończy się zgłoszeniem `seo` i artefaktem `gsc-fixtures`.
- tabele „20 zapytań” i „20 stron” idą od największej liczby wyświetleń (test w40-s09).
