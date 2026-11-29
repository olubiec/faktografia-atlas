# Analizy: zestawienia wskaźników, wykresy, rankingi

Rolka (szczególnie Mapa tygodnia) to nie jedna liczba na mapie, tylko **mała analiza**: rozkład w kraju, ranking, zestawienie z drugim wskaźnikiem i wniosek. Ten plik mówi, z czego to składać. Wygląd klocków: ROLKI.md 6.8.

## 1. Wskaźniki: cała biblioteka, nie lista startowa
Biblioteka GUS jest **duża i cały czas rośnie** (robot `fetch-library.yml` dokłada dane co 12 h): ok. 64 tys. zmiennych w 32 działach (ludność, rynek pracy, wynagrodzenia, mieszkania, nieruchomości, transport, szkolnictwo, ochrona zdrowia, kultura, sport, turystyka, handel, rolnictwo, środowisko, finanse samorządów, fundusze unijne, rachunki regionalne i inne). Spis jest na gałęzi `data/library` (`library/index.json`, `library/available.json`, `library/catalog.json`, wartości w `library/values/`; adres i schemat: `src/core/library`). **To jest źródło wskaźników do rolek**, a nie zamknięty zestaw.

- Pliki w `public/data/values` (obecnie 20 wskaźników: `population`, `density`, `median-age`, `share-65plus`, `natural-increase`, `migration-balance`, `unemployment-rate`, `unemployed-share-working-age`, `avg-wage`, `income-per-capita`, `spending-per-capita`, `regon-per-10k`, `dwellings-per-1000`, `dwelling-area-per-person`, `cars-per-1000`, `sewerage-share`, `library-readers-per-1000`, `tourist-nights-per-1000`, `preschool-3-6`, `forest-cover`) to tylko **gotowy start**, wygodny, bo jest od ręki. Nie ograniczamy się do nich. Zawsze **najpierw sprawdzamy aktualny spis biblioteki** (`available.json`, nowe wskaźniki mogły wpaść od ostatniej rolki) i dopiero potem wybieramy parę.
- Lista wskaźników i pary w §2 to **inspiracje**, nie zamknięty katalog. Szukamy parami według tematu: gospodarka, ludzie, mieszkania, edukacja, zdrowie, środowisko, mobilność, kultura. Im bardziej nieoczywiste, ale uzasadnione zestawienie, tym lepiej (np. gęstość × dostęp do przedszkoli, wynagrodzenia × ceny mieszkań, turystyka × liczba firm, lesistość × migracje).
- Przed użyciem generator sprawdza: czy jest **ten sam rok**, ten sam poziom (województwo, powiat, gmina) i czy brakuje danych. Brak = wskaźnik odpada, nie wstawiamy zera. Wskaźnik, którego nie ma jeszcze w `public/data`, dociągamy z biblioteki zwykłą drogą (robot, nie przeglądarka), nie z pamięci.
- **Ciekawostka z boku** (opcjonalnie, 1 zdanie, najwyżej raz w rolce): wolno dorzucić fakt „obok tematu” o miejscu, o którym mówimy (np. coś z historii, przyrody lub geografii powiatu). Tylko gdy ma sens dla tematu, jest prawdziwy i ma źródło (GUS, biblioteka, `public/data/facts`, oficjalna strona jednostki). Bez źródła nie wchodzi. Nie wypiera analizy: to przyprawa, nie danie.

## Zasięg: każdy poziom
Wszystkie zasady z tego pliku, ROLKI.md i ZASADY.md (analiza z wieloma klockami, drugi wskaźnik, średnia kraju, dwie ligi, źródło, dobór podobnych jednostek, ciekawostka) dotyczą **każdego poziomu: kraju, województw, powiatów, gmin i miejscowości**, a nie tylko Mapy tygodnia na powiatach. Odpowiedniki:
| Poziom | Jednostki porównania | Klocki analizy |
|---|---|---|
| Kraj | Polska na tle lat (i UE, jeśli jest źródło) | zmiana w czasie, rozkład w województwach |
| Województwo | 16 województw, średnia kraju | mapa 16 województw, ranking, wykres zależności województw |
| Powiat | powiaty ziemskie osobno, miasta na prawach powiatu osobno; średnia kraju i województwa | mapa, ranking dwóch lig, typowy gęsty vs rzadki, zależność |
| Gmina | gminy wiejskie, miejsko-wiejskie i miejskie osobno; sąsiedzi, powiat, województwo, średnia kraju | karty z porównaniem, ranking w powiecie i województwie, drugi wskaźnik |
| Miejscowość | miasta podobnej wielkości | ranking w gminie, porównanie z miastami podobnej wielkości |

Typ jednostki zawsze dobieramy tak, żeby porównywać podobne z podobnym (§3 dotyczy wszystkich poziomów, nie tylko powiatów).

## 2. Zestawienia (pomysły do sprawdzenia na danych)
To **hipotezy**, nie fakty. Generator liczy współczynnik korelacji (Spearman) i rysuje wykres. Zestawienie wchodzi do rolki tylko, gdy wynik jest wyraźny (|ρ| ≥ 0,4). Gdy go nie ma, mówimy to wprost („tu zależności nie widać”) albo bierzemy inną parę.

| Temat główny | Zestaw z | Pytanie dla widza |
|---|---|---|
| Gęstość zaludnienia | odsetek osób 65+ | czy tam, gdzie pusto, jest też starzej? |
| Gęstość | saldo migracji | dokąd się przeprowadzamy: gęstsze czy rzadsze? |
| Gęstość | średnie wynagrodzenie, dochód na mieszkańca | czy gęściej znaczy zamożniej? |
| Gęstość | firmy na 10 tys. (REGON) | gdzie powstaje biznes |
| Gęstość | lesistość | pusto = zielono? |
| Gęstość | liczba samochodów na 1000 | gdzie bez auta trudno |
| Gęstość | kanalizacja | infrastruktura a rozproszenie |
| Mediana wieku / 65+ | przyrost naturalny | starzenie a urodzenia |
| Bezrobocie | średnie wynagrodzenie | praca a płace |
| Turystyka (noclegi) | lesistość, firmy | gdzie turyści zostawiają ślad |
| Mieszkania na 1000 | saldo migracji | gdzie przybywa mieszkań i ludzi |
| Samochody na 1000 | dochód, gęstość | auta a zamożność i rozproszenie |
| Czytelnicy bibliotek | wiek mediany, gęstość | kto czyta |
| Przedszkola 3–6 | przyrost naturalny, migracje | gdzie brakuje miejsc |

Po wyborze pary generator zapisuje do pliku rolki: wskaźniki, rok, poziom, ρ i liczbę jednostek. Wniosek w lektorze: „tam, gdzie…, zwykle…”, bez słów „dlatego”, „przez to” (korelacja to nie przyczyna).

## 3. Porównujemy podobne z podobnym (typy powiatów)
Warszawa czy Kraków to wielkie miasta: daje się je pokazać **dla kontekstu**, ale nie są „typowym powiatem”. Rekord gęstości zajmują miasta na prawach powiatu (jednostka = samo miasto), więc zestawianie ich z powiatem bieszczadzkim to porównanie jabłek z gruszkami.

- **Dwie ligi w każdym rankingu gęstości i podobnych wskaźników:** (1) **miasta na prawach powiatu**, (2) **powiaty ziemskie** (typowe, z miastami i wsiami). Najpierw pokazujemy ligę powiatów ziemskich, miasta jako osobny, krótki ranking albo „dla kontekstu”.
- **Zestawienie „typowy gęsty vs typowy rzadki”:** najgęstszy powiat ziemski vs najrzadszy powiat ziemski + mediana powiatów ziemskich. Przy każdym z nich dwa–trzy wskaźniki obok (np. 65+, migracje, wynagrodzenia, lesistość, firmy na 10 tys.), żeby było widać różnicę.
- **Wyjaśnienie obowiązkowe:** po zestawieniu jedno zdanie „co to znaczy”, np. gęsty powiat ziemski leży zwykle wokół dużego miasta (suburbia, ludzie dojeżdżają), a rzadki jest daleko od miast, często leśny lub górski. Wyjaśnienie bierzemy z `public/data/explanations.json` albo z danych (odległość od miasta, lesistość, saldo migracji); bez poparcia w danych piszemy „prawdopodobnie” albo pomijamy.
- Miasto-rekord (Warszawa) pojawia się tylko jako punkt odniesienia: „Warszawa: [X]”, jedna linia, bez tytułu „najgęściej”.
- Dla wskaźników innych niż gęstość robimy to samo: ranking dwóch lig, gdy typ jednostki zmienia wynik (zarobki, firmy, bezrobocie).

## 4. Zestaw klocków dla Mapy tygodnia (minimum 5 z 8; obowiązkowo punkt 4)
1. **Mapa 16 województw** w kartogramie (zawsze, na początku).
2. **Ranking województw:** 3 najwyższe i 3 najniższe + średnia kraju.
3. **Mapa powiatów** (rekord wśród **powiatów ziemskich**, drugi skraj, grupa „poniżej progu” obrysem, bez rozjaśniania).
4. **Ranking powiatów w dwóch ligach:** top 5 powiatów ziemskich i dół 5, a osobno miasta na prawach powiatu (jako „Warszawa”, nie „powiat…”).
   Do tego **zestawienie typowych**: najgęstszy vs najrzadszy powiat ziemski (§3).
5. **Wykres zależności** z drugim wskaźnikiem (pkt 2), ze średnią kraju na osiach.
6. **Zmiana w czasie:** linia 2002–rok bieżący dla kraju i dwóch skrajnych województw (tam gdzie wskaźnik ma szereg).
7. **Rozkład:** wykres słupkowy ile powiatów w każdej z 5 klas legendy (pokazuje, że „większość jest w środku, skrajności są wyjątkiem”).
8. **Tabelka porównań:** rekord, średnia kraju, mediana, rekord przeciwny.

Dodatkowo, gdy pasuje: **porównanie z UE/światem** (tylko oficjalne źródło z nazwą i rokiem na ekranie; wpis w `docs/ELEMENTY.md`, bez tego pomijamy), oraz **„zobacz też”** (sugestia drugiego wskaźnika na końcu).

## 5. Zasady czytelności
- Jeden klocek = jeden wniosek w jednym zdaniu lektora. Nie więcej niż **dwa klocki na kadr** (np. mapa + ranking).
- Oś wykresu zawsze z jednostką i rokiem; średnia kraju zaznaczona linią `olowek`.
- Etykieta tylko przy 2–3 punktach (rekord, nasz bohater, średnia).
- Dane zawsze „GUS, BDL, rok” (stały pasek). Obliczenia własne (ρ, średnia ważona) opisujemy w opisie posta: „Obliczenia: Faktografia na danych GUS”.
- Tematy trudne (zgony, bezrobocie) tylko ze spokojnym komentarzem, bez muzyki, bez ocen miejsc.

## Nazwy na ekranie i w głosie
„Powiat ziemski” i „miasto na prawach powiatu” to nazwy robocze w tych plikach. Na ekranie i w głosie mówimy po prostu **„powiaty”** (zwykły powiat to najczęstszy typ) i **„miasta”**; słowa „ziemski” nie używamy (ZASADY.md §1).
