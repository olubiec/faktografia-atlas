# Serie rolek i plan na 3 tygodnie

**Decyzja 1.12:** rolki nie są sztywnymi seriami, tylko **6 luźnymi ramami**. Każda rama ma swój stały początek, swoje pytanie na końcu i swój dzień tygodnia. Rytm tygodnia jest orientacyjny: gmina z komentarza zawsze wchodzi przed plan (`PUBLIKACJA.md` §1).

## Dlaczego ramy (co działa na ludzi)
- **Rozpoznawalność.** Ten sam początek („Sprawdziłem…”, „Zgadnij…”, „Pojedynek:…”) mówi widzowi w pół sekundy, co dostanie. Widz, który lubi daną ramę, zostaje dłużej i czeka na następną. Stąd biorą się obserwacje.
- **Luka ciekawości.** Teza pokazuje miejsce i liczbę, ale nie wyjaśnia dlaczego. Pytanie albo zagadka na początku zamyka się dopiero w środku rolki. Ludzie oglądają do końca, żeby domknąć pętlę (efekt Zeigarnik).
- **Swoje miejsce.** Najsilniejszy powód do komentarza to własna gmina, bo w grę wchodzi duma, zdziwienie albo spór z sąsiadem. Każda rama kończy się pytaniem, na które odpowiada się nazwą miejsca.
- **Wkład widza.** Gdy widz dał temat, a my zrobiliśmy z niego film, ogląda, udostępnia i pisze znowu. Inni widzą, że to działa, i też piszą („Sprawdzam Twoją gminę”).
- **Porównanie.** Liczba sama nic nie mówi. Zawsze stoi obok czegoś: średniej Polski, sąsiada, innego roku albo miejsca w rankingu.

## 6 ram
| Rama | Co to jest | Początek (teza / pierwsze zdanie) | Pytanie na końcu | Dzień |
|---|---|---|---|---|---|
| **Rekord** | najwięcej albo najmniej w Polsce; drugie miejsce dla porównania | „Tu mieszkają 4 osoby na km²” | „Którą gminę sprawdzić następną?” | wtorek |
| **Było–jest** | jedna gmina albo miasto: 2002 (albo pierwszy rok w danych) kontra dziś | „Tu seniorów było 5%, dziś 24%” / „W 2003 roku… Dziś…” | „Jak zmieniła się Twoja gmina?” | środa |
| **Sprawdzam Twoją gminę** | gmina z komentarza, 3 liczby (`SPOLECZNOSC.md` §2a) | „Sprawdziłem gminę {nazwa}” | „Kto stąd jest – wiecie, dlaczego?” | czwartek i niedziela (+ zawsze, gdy ktoś poprosi) |
| **Pojedynek** | dwa miasta, 3–5 rund, każda runda to 1 liczba, wynik na końcu | „Kraków kontra Wrocław. 5 rund.” | „Które miasto następne?” | piątek |
| **Zgadnij** | pytanie od pierwszej klatki, odpowiedź po ok. 6 s (po 2. zdaniu) | „Zgadnij, gdzie jest najwięcej lasu” | „Zgadłeś? Napisz, co obstawiałeś.” | sobota |
| **Mit** | popularne przekonanie, a potem dane | „Najwięcej zarabia się w Warszawie? Nie.” | „Jaki mit sprawdzić?” | poniedziałek |

Zasady wspólne: wygląd i język z `ROLKA.md`, liczby z `public/data`, zastrzeżenia z `ZASADY.md`. Każda rama ma w TikToku swoją playlistę (od 3 filmów).

**Po 3 tygodniach** (piątkowy przegląd 18.12, `WYNIKI.md`): ramy z najwyższym średnim czasem oglądania i liczbą komentarzy dostają 2 dni w tygodniu, a najsłabsza wypada.

## Plan 1–21.12
Liczby sprawdzone w `public/data` (dane 2025, jeśli nie napisano inaczej). Przed nagraniem: potwierdź w BDL (`PRODUKCJA.md`). W kolumnie „Uwaga” są zastrzeżenia, które idą do opisu albo do odpowiedzi w komentarzach.

**Zmiany przy pisaniu rolek (1.12)** – szczegóły w briefach `rolki/NN-*.md`:
- Generator sprawdza, czy liczba w tezie jest pokazana w rolce, więc tezy bez takiej liczby zmieniły brzmienie: Bytom „Ubył tu co czwarty mieszkaniec” (48 tys. to różnica, nie wartość z danych), seniorzy „Tu 36% mieszkańców to seniorzy” („ponad 65 lat” było też nieścisłe: GUS liczy 65 lat i więcej), Lesznowola „Tu buduje się 11 razy więcej” (rok 2002 w tezie liczyłby się jako liczba), Kleszczów „Ta gmina ma 35 tys. zł na osobę”.
- Pojedynki: runda „seniorzy” zamieniona na bezrobocie (Gdańsk–Gdynia, wynik **3:2 dla Gdańska**) i na płace (Poznań–Łódź, wynik bez zmian 4:1). Przy seniorach nie ma jasnego „lepiej”.
- Bełchatów: „najszybszy wzrost” dotyczy ilorazu (4,5 raza); w punktach procentowych o włos wyżej jest Ustka. Lektor mówi „wzrósł cztery i pół raza”.
- Dni „Sprawdzam” mają gminę zapasową (rolka gotowa); gmina z komentarza zawsze ma pierwszeństwo.

### Tydzień 1
| Data | Rama | Teza | Liczby (źródło) | Uwaga | Gotowe (`rolki/`) |
|---|---|---|---|---|---|
| wt 1.12 | Rekord | „Tu mieszkają 4 osoby na km²” | gotowe: `rolki/01-gestosc-remake.json` | – | `01-gestosc-remake` |
| śr 2.12 | Było–jest | „Tu seniorów było 5%, dziś 24%” (Bełchatów) | `share-65plus` 1001011: 2003 = 5,4%, 2025 = 24,3%; najszybszy wzrost wśród gmin powyżej 5 tys. mieszkańców | miasto zbudowane w latach 70. dla młodych pracowników kopalni – ci ludzie są dziś na emeryturze (w lektorze „najpewniej”) | `02-belchatow-seniorzy` |
| czw 3.12 | Sprawdzam | z komentarza; zapas: Wieliczka | `gmina.js "Wieliczka"`: 13 nowych mieszkań na 1000 (1. w Małopolsce), ludność 43 660 (1995) → 70 471 | – | `03-wieliczka-sprawdzam` (zapas) |
| pt 4.12 | Pojedynek | „Kraków kontra Wrocław” | płace (powiaty): 11 404 / 10 148 zł; bezrobocie 2,5 / 2,3%; noclegi turystów na 1000: 8 841 / 4 066; nowe mieszkania na 1000: 9,8 / 11,4; czytelnicy bibliotek na 1000: 326 / 215 → **3:2 dla Krakowa** | generator potrzebuje wskaźnika na scenę (do zrobienia przed 4.12) | `04-pojedynek-krakow-wroclaw` |
| sob 5.12 | Zgadnij | „Zgadnij, gdzie jest najwięcej lasu” | `forest-cover`: Cisna 88,4%, Białowieża 87,9% | – | `05-zgadnij-las` |
| nd 6.12 | Sprawdzam | z komentarza; zapas: Rewal | `regon-per-10k` Rewal 4 591 na 10 tys. (Warszawa 3 209) | Karpacz ma 9 518, ale to skok w rejestrze w 2013 r. (2 169 → 7 609) – nie używamy | `06-rewal-sprawdzam` (zapas) |
| pn 7.12 | Mit | „Najwięcej zarabia się w Warszawie? Nie.” | `avg-wage` (powiaty): lubiński 14 874 zł, Warszawa 11 678 zł | GUS liczy firmy powyżej 9 osób; miedź (KGHM) tylko jako „najpewniej” | `07-mit-place` |

### Tydzień 2
| Data | Rama | Teza | Liczby | Uwaga | Gotowe (`rolki/`) |
|---|---|---|---|---|---|
| wt 8.12 | Rekord | „Tu co trzeci ma ponad 65 lat” | `share-65plus`: Dubicze Cerkiewne 36,2%; najmniej Kleszczewo pod Poznaniem 9,7% | **test głosu A/B** (`ROLKA.md` §6) | `08-rekord-seniorzy` |
| śr 9.12 | Było–jest | „Ubyło tu 48 tysięcy osób” (Bytom) | `population` 2462011: 2002 = 192 597 (pierwszy rok w danych: 1995 – 226 810), 2025 = 144 598 | bez wyśmiewania; spadek 2019–2022 to częściowo korekta po spisie 2021 | `09-bytom-ludnosc` |
| czw 10.12 | Sprawdzam | z komentarza; zapas: Sucha Beskidzka | `library-readers-per-1000` 1215021 = 507 (1. w Małopolsce, 2. w Polsce), 2002 = 317; więcej ma tylko Krynica Morska (560) | – | `10-sucha-beskidzka-sprawdzam` (zapas) |
| pt 11.12 | Pojedynek | „Gdańsk kontra Gdynia” | nowe mieszkania na 1000: 11,8 / 3,6; seniorzy 65+: 20,9 / 24,2%; las: 6,6 / 15,3%; płace (powiaty): 10 956 / 9 793 zł; noclegi na 1000: 7 459 / 1 860 | wynik zależy od tego, jak liczymy „lepiej” (las i seniorzy) – rundy ustaw tak, by każda miała jasnego zwycięzcę | `11-pojedynek-gdansk-gdynia` |
| sob 12.12 | Zgadnij | „Zgadnij, gdzie śpi najwięcej turystów” (nie Zakopane) | `tourist-nights-per-1000` (powiaty): kołobrzeski 81 630, tatrzański 63 739, karkonoski 60 970 | – | `12-zgadnij-turysci` |
| nd 13.12 | Sprawdzam | z komentarza; zapas: Krynica Morska | `population` 2210011 = 1127 (najmniej z 2479 gmin); czytelnicy 560 na 1000 (1.); dochody gminy 25 667 zł na mieszkańca (2.) | „najmniej ludna gmina”, nie „najmniejsze miasto” (`TEMATY.md` #10 – w gminach miejsko-wiejskich są mniejsze miasta) | `13-krynica-morska-sprawdzam` (zapas) |
| pn 14.12 | Mit | „Najmniej bezrobotnych jest w Warszawie? Nie.” | `unemployment-rate` (powiaty): poznański 1,2%, Warszawa 1,5%, szydłowiecki 22,1% | – | `14-mit-bezrobocie` |

### Tydzień 3
| Data | Rama | Teza | Liczby | Uwaga | Gotowe (`rolki/`) |
|---|---|---|---|---|---|
| wt 15.12 | Rekord | „Ta gmina ma 35 tysięcy na mieszkańca” | `income-per-capita` (dochody budżetu gminy) Kleszczów 35 169 zł, mediana gmin 8 962 zł | elektrownia Bełchatów tylko jako „najpewniej” | `15-rekord-kleszczow` |
| śr 16.12 | Było–jest | „Tu buduje się 11 razy więcej niż w 2002” (Lesznowola) | `dwellings-per-1000` 1418032: 2002 = 3,3, 2025 = 36,1 – najwięcej w Polsce | – | `16-lesznowola-mieszkania` |
| czw 17.12 | Sprawdzam | z komentarza; zapas: Sierakowice | `natural-increase` 2205042 = 6,8 na 1000 (1. w pomorskim, 3. w Polsce); ludność 14 853 (1995) → 21 233 | – | `17-sierakowice-sprawdzam` (zapas) |
| pt 18.12 | Pojedynek | „Poznań kontra Łódź” | bezrobocie (powiaty) 1,4 / 5,5%; firmy na 10 tys. 2 576 / 1 703; seniorzy 21,8 / 26,2%; czytelnicy na 1000 129 / 210; nowe mieszkania 10,5 / 9,0 → **4:1 dla Poznania** | Łódź wygrywa czytelnikami – podkreśl to, żeby nie było „wyśmiewania” | `18-pojedynek-poznan-lodz` |
| sob 19.12 | Zgadnij | „Zgadnij, gdzie mieszkania są największe” | `dwelling-area-per-person`: Dziwnów 97 m² na osobę, Mielno 96, mediana gmin 32 | najpewniej apartamenty wakacyjne: dużo mieszkań, mało zameldowanych – mówimy to w rolce | `19-zgadnij-mieszkania` |
| nd 20.12 | Sprawdzam | z komentarza; zapas: Podkowa Leśna | `median-age` 1405021 = 49 (1. w Polsce); 65+: 16,1% (2003) → 28,6%; las 77,2% (1. na Mazowszu) | mediana wieku jest w danych dopiero od 2023 | `20-podkowa-lesna-sprawdzam` (zapas) |
| pn 21.12 | Mit | „Wieś się wyludnia? Nie każda.” | `population` 2002 → 2025: Dobra (Szczecińska) 9 522 → 31 574, Dopiewo 11 302 → 37 373 (obie ponad 3 razy; ranking tylko wśród gmin z danymi od 2002) | Kosakowo odpada: ludność i gęstość rosną niezgodnie (zmiana granic albo powierzchni) | `21-mit-wies` |

**Zapas** (gdy temat dnia nie wyjdzie albo przyjdzie premiera GUS): Sierakowice i Podkowa Leśna (najmłodsza i najstarsza mediana wieku), Sucha Beskidzka (co drugi mieszkaniec czyta w bibliotece), Kleszczów kontra Bełchatów, gminy bez kanalizacji (191 gmin poniżej 10%).

**Wieczór 22–24.12:** bez nowych rolek, tylko odpowiedzi w komentarzach. Plan na styczeń piszemy po przeglądzie 18.12.

## Jak sprawdzać nowe tematy (zanim trafią do planu)
1. Szereg lat, nie jeden rok: `gmina.js` pokazuje kolumnę „Było”. Skok o kilkaset procent w jednym roku to zwykle zmiana w rejestrze albo granicach (Karpacz 2013, Kosakowo), więc nie bierzemy takiego tematu.
2. Małe gminy (poniżej ok. 3 tys. mieszkańców) mają duże wahania w przyroście, migracjach i bibliotekach. Rekord bierzemy dopiero wtedy, gdy trzyma się co najmniej 3 lata.
3. Poziom: płace, bezrobocie, samochody i noclegi są tylko dla powiatów, więc mówimy „w powiecie…”.
4. Sumy krajowe z gmin nie zgadzają się z oficjalną liczbą ludności Polski (brakuje części gmin w starszych latach), więc „Polska” w rolce to tylko średnia albo liczba gmin, nigdy suma.
