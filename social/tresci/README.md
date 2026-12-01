# Treści: wszystko, co trzeba mieć do publikacji

Jeden folder na całą otoczkę publikacji: rolki, grafiki, karuzele, relacje (story), opisy, wpisy na X, teksty.

## Układ
```
tresci/
  tydzien-RRRR-MM-DD/        tydzień (data pierwszego dnia)
    RRRR-MM-DD-dzien/        jeden dzień
      README.md              co publikujemy tego dnia
      rolka/  grafiki/  story/  karuzela/  opisy/  x/
  zapas/                     gotowe treści bez przypisanego dnia
    NN-nazwa/                jeden zestaw (taki sam układ podfolderów)
```
- Zapas: gdy zestaw dostaje datę, przenosimy go (`git mv`) do folderu dnia w tygodniu.
- Nowy tydzień: skopiuj układ poprzedniego i zmień daty.

## Źródła i dowiązania
Briefy rolek (`rolki/`) i JSON-y grafik (`grafiki/`) zostają w swoich folderach, bo czyta je generator (`faktografia-rolki`) i odwołuje się do nich reszta dokumentów. W folderach dni są do nich **dowiązania**, żeby wszystko było w jednym miejscu, bez kopii, które się rozjeżdżają.
Nowe pliki (opisy, wpisy, teksty karuzel, ankiety relacji) tworzymy od razu w folderze dnia.

## Wideo i obrazy
Gotowe `rolka.mp4`, `lektor.mp3`, PNG generuje generator do `wyjscie/` (poza git). Do folderu dnia trafiają tylko pliki tekstowe i małe grafiki marki.

## Plan dnia
Godziny i platformy: `PLAN-2-7-12.md` (następne tygodnie w tym samym układzie).
