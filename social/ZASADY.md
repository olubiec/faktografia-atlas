# Zasady ciekawości

## 1. Dziesięć zasad
Każda rolka przechodzi wszystkie 10. **Nie przechodzi zasady 1 albo 2 → nie robimy jej wcale.** Pozostałe da się poprawić w scenariuszu.

| # | Zasada | Test (odpowiedź musi być „tak”) | Źle → dobrze |
|---|---|---|---|
| 1 | **Teza, nie temat.** Teza (na górze ekranu) to pełne zdanie z orzeczeniem i liczbą lub kontrastem. | Czy da się z nią nie zgodzić? | „Bezrobocie w powiatach” → „Najwyższe bezrobocie w Polsce? Na Mazowszu” |
| 2 | **Test stołu.** | Czy ktoś przy obiedzie powie „serio?” (a nie „no tak, wiadomo”)? | „Na Śląsku jest gęsto” → „Najgęściej w Polsce nie jest w Warszawie” |
| 3 | **Luka ciekawości.** Hook otwiera pytanie, odpowiedź pada po 5–15 s. Najpierw zaskoczenie, potem „dlaczego”. | Czy po 1. sekundzie widz ma pytanie? | Odpowiedź i wyjaśnienie w pierwszym zdaniu → odpowiedź w 5.–15. s |
| 4 | **Jedna rolka = jedna liczba = jedna mapa.** Reszta do opisu albo do kolejnej rolki. Z jednego zestawu danych robimy 3–5 rolek. | Czy da się wskazać *tę jedną* liczbę? | 5 wskaźników w jednej rolce → 5 rolek |
| 5 | **Anomalia, nie średnia.** Najbardziej, najmniej, jedyny, odwrotnie niż wszędzie. Średnia kraju to tylko punkt odniesienia. | Czy bohater rolki to miejsce, a nie „Polska średnio”? | „Średnio w Polsce…” → „Tylko w 9 powiatach…” |
| 6 | **Ty, twoje miasto, twoja kasa.** Pieniądze, praca, mieszkanie, rodzina, miejsce pochodzenia – albo zaskakujące zestawienie: wschód–zachód, miasto–wieś, „A czy B?” (bez werdyktu, kto lepszy). | Czy widz może odnieść to do siebie? | „Wskaźnik feminizacji” → „W tym mieście na 100 mężczyzn przypada…” |
| 7 | **Porównanie, które da się poczuć.** Liczba + coś, co widz zna: inne miejsce, średnia kraju, „razy więcej”, „co trzeci mieszkaniec”. Bez obrazków z anglojęzycznych rolek (boiska, słonie). | Czy liczba ma obok punkt odniesienia, który brzmi naturalnie po polsku? | „4 os./km² – tyle miejsca, co 35 boisk” → „4 osoby na km², średnia dla kraju to 119” |
| 8 | **Ruch w pierwszej sekundzie.** Mapa już przybliżona na anomalię, kółko korekty, kamera powoli podjeżdża. | Czy klatka 0 s różni się od klatki 1 s? | Statyczny slajd → najazd już trwa |
| 9 | **Twist na końcu.** Ostatnie 3–5 s: druga, mniejsza niespodzianka albo przyczyna (ze źródłem lub jako hipoteza). | Czy jest powód, by obejrzeć do końca i wysłać dalej? | Koniec na liczbie → „…a druga jest gmina obok” |
| 10 | **Koniec pytaniem, które dzieli.** | Czy na pytanie da się odpowiedzieć jednym słowem w komentarzu? | „Co o tym myślicie?” → „Twoja gmina: powyżej czy poniżej?” |

Porównania do zasady 7 – **każde przeliczamy z danych** (iloraz „razy więcej” liczy generator), zanim trafi do rolki. Porównanie z innym krajem czy znanym obiektem wymaga źródła w briefie.

## 2. Granice: ciekawie, ale bez clickbaitu
- Hook jest **dosłownie prawdziwy** i rozstrzygnięty w filmie. Żadnej obietnicy bez dowodu.
- **Zakazane:** „nie uwierzysz”, „szok”, „to cię zniszczy”, „musisz to zobaczyć”, wielkie litery dla emocji, emoji 😱🤯, wykrzykniki w tezie.
- **Liczba w tezie = dokładnie ta z danych**, zaokrąglona uczciwie (17,7 → „18”, nie „ponad 20”; 3609 → „ponad 3,6 tys.”, nie „4 tysiące”).
- **Źródło i rok danych widoczne przez cały film** („GUS, BDL · dane za 2025”).
- **Korelacja to nie przyczyna.** „Dlaczego” podajemy tylko ze źródłem albo jako hipotezę („najpewniej”, „jedno z wyjaśnień”). „A powód to zabory” bez źródła jest zakazane.
- **Artefakty danych mówimy wprost.** Gdy liczba wynika z rejestracji, a nie z życia (np. samochody zarejestrowane na firmy leasingowe, zameldowanie zamiast zamieszkania), to jest twist, a nie rzecz do ukrycia.
- **Nie wyśmiewamy miejsc ani ludzi.** Ironia tak, pogarda nie. Biedniejsza gmina to temat, nie żart. Nazwy „najgorsza”, „dno”, „zadupie” – nigdy.
- **Polityka:** pokazujemy liczby, nie komentujemy, za kim się opowiadamy. Bez wyników wyborów w rolkach przed i w trakcie kampanii.
- **Nie piszemy „najwięcej w Polsce”, jeśli sprawdziliśmy jeden poziom.** Mówimy „wśród powiatów”, „wśród gmin” albo sprawdzamy wszystkie.

## 3. Formuły hooków
Teza: **maks. 8 słów, 2 linijki** (ok. 20 znaków na linijkę przy 80 px). 1. linijka = zaczepka, 2. linijka = liczba. Działa też krótkie „Tu…” przy zakreślonym miejscu („Tu mieszkają / 4 osoby na km²”). Przykłady poniżej mają **liczby sprawdzone w `public/data` (dane za 2025)**; `[X]` = do sprawdzenia.

| Formuła | Szablon | Przykład |
|---|---|---|
| Obalenie mitu | „Myślisz, że A? Dane mówią B” | „Najgęściej w Polsce? Nie w Warszawie. W Ząbkach” |
| Ekstremum | „Jedyne / najbardziej… w Polsce” | „Jedyny powiat, gdzie aut jest więcej niż ludzi” |
| Kontrast dwóch miejsc | „Tu X, a obok Y” | „Tu 4 osoby na km². W Ząbkach ponad 4 tysiące” |
| Ty w danych | „Jeśli mieszkasz w…, to…” | „Mieszkasz pod Wrocławiem? Masz 45% więcej sąsiadów niż 10 lat temu” |
| Przeskalowanie | „Gdyby Polska była wsią na 100 osób…” | „Na 100 powiatów przez 10 lat urosło tylko 14” |
| Dawniej vs dziś | „W [rok] X. Dziś Y” | „W [rok] [miasto] miało więcej mieszkańców niż [miasto]. Dziś [X]” |
| Zgadnij | „Zgadnij, które…” (odpowiedź w ok. 3. s) | „Zgadnij, które miasto buduje najwięcej mieszkań na osobę” |
| Niewidzialna granica | „Granicy nie ma od 100 lat. W danych ją widać” | „Granicę zaborów widać w [wskaźnik]” – tylko gdy mapa to naprawdę pokazuje |

**Pierwsza klatka = teza + mapa przybliżona na miejsce, o którym mowa.** Lektor **nie czyta tezy** słowo w słowo: mówi to samo innymi słowami albo zaczyna od drugiego zdania – widz dostaje dwa bodźce naraz.

## 4. Język liczb i nazw (głos, napisy, teza)
- **Polska składnia, pełne zdania** – wzorce dobrego i złego zdania: `ROLKA.md` §2.
- **Zaokrąglamy w głosie.** „Trzy i pół tysiąca”, „prawie osiemnaście”, „ponad czterdzieści pięć procent”. Przecinki zostają w danych. W tezie i liczbach na ekranie: jedna cyfra po przecinku najwyżej, spacja w tysiącach („14 874 zł”), skróty „tys.”, „mln”.
- **Liczba z punktem odniesienia.** Główna liczba raz zestawiona ze średnią kraju albo z miejscem, które widz zna.
- **Jednostkę mówimy raz.** Potem „tu”, „tam”, „w Bieszczadach”.
- **Nazwy po ludzku.** „Warszawa”, „Kraków”, nie „powiat Warszawa”. Zwykły powiat to „powiat” – **nigdy „ziemski”** ani „na prawach powiatu”. Gdy trzeba odróżnić: „powiaty” i „miasta”. „Powiat bieszczadzki” przy pierwszym użyciu, potem „Bieszczady”.
- **Gmina i miasto o tej samej nazwie:** gdy chodzi o gminę wiejską (np. Kraśnik, Chełm, Jasło jako gminy wiejskie) – mówimy „gmina wiejska Chełm” albo „gmina wokół Chełma”, żeby nikt nie pomylił z miastem.
- **Rodzaj neutralny tam, gdzie się da:** „Urodzeni w…”, „Jeśli tu mieszkasz…” zamiast „urodziłeś się”.
- **Wymowa:** nazwy miejscowości w skrypcie dla lektora sprawdzamy odsłuchem (akcent, odmiana: „w Ząbkach”, „w Lutowiskach”).
