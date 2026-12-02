# Społeczność – budowanie relacji na lata

Algorytm daje pierwsze wyświetlenia. Obserwujący zostają, bo **czują, że ktoś tu jest i ich słucha**. Najprostszy dowód: odpowiadamy, a widzowie wybierają kolejne tematy.

## 1. Zasady rozmowy
- **Odpowiadamy na każdy komentarz** w pierwszych 2 godzinach (czas ma znaczenie dla dystrybucji), potem raz dziennie.
- Odpowiedź ma **coś dodać**: liczbę, pytanie zwrotne, obietnicę filmu. Nie samo „dzięki!”.
- Ton jak w rolkach (`STRATEGIA.md` §3): rzeczowo, z lekkim przymrużeniem oka, „ty”, bez wykrzykników seriami.
- Liczba w odpowiedzi tylko sprawdzona w `faktografia.eu` / `public/data`. Nie wiemy → „sprawdzę i wrócę” (i wracamy).
- **Każda nazwa miejsca w komentarzu = kandydat** do „Sprawdzam Twoją gminę” (`PUBLIKACJA.md` §3).
- Polubienie każdego komentarza, na który odpowiadamy.

## 2. Gotowe odpowiedzi (do przerobienia, nie kopiowania 1:1)
| Sytuacja | Odpowiedź |
|---|---|
| Przypięty komentarz (każda rolka) | Pytanie związane z tematem rolki, na które odpowiada się nazwą miejsca, np. „Z jakiej jesteś gminy? Odpiszę, ile osób mieszka u Ciebie na km².” Za każdym razem inne słowa – ten sam komentarz pod każdą rolką wygląda jak automat. Bez linku. |
| Ktoś podał swoją gminę | „{Gmina} – {liczba z danych}. To {więcej/mniej} niż średnia Polski. Pełny film wkrótce.” albo „Zapisane. Film w ciągu tygodnia.” |
| „Skąd te dane?” | „GUS, Bank Danych Lokalnych, dane za {rok}.” Adres strony dopiero, gdy ktoś chce sprawdzić sam: „Wszystkie gminy są na mapie na faktografia.eu.” |
| „U mnie jest inaczej” | „Możliwe, że czujesz to inaczej – GUS liczy {jak liczy, np. zameldowanych}. Która gmina? Sprawdzę.” |
| „To przez {przyczyna}” | „Bardzo możliwe. Dane pokazują {co}, ale przyczyny nie dowodzą – masz źródło? Chętnie dopiszę.” |
| Wskazany błąd – **mamy rację** | „Sprawdziłem jeszcze raz: {liczba}, GUS BDL, {rok}. Różnica może wynikać z {poziom/rok/definicja}.” |
| Wskazany błąd – **widz ma rację** | §3 – sprostowanie |
| Komentarz polityczny | Nie wchodzimy w spór: „Pokazujemy tylko liczby – ocenę zostawiamy Tobie.” Obraźliwe → ukryj. |
| Hejt, wulgaryzmy, spam | Bez odpowiedzi. Ukryj / usuń, przy powtórce zablokuj. |
| Pochwała | „Dzięki. Co sprawdzić następne?” |
| Pytanie o stronę | „faktografia.eu – mapa wszystkich gmin, za darmo, bez logowania.” |

## 2a. „Sprawdzam Twoją gminę” – od komentarza do filmu (24–48 h)
To główny sposób na rozmowę: ktoś pisze gminę, my odpowiadamy filmem. Widz widzi, że go słuchamy. Inni widzą, że warto napisać.

**Koncepcja (decyzja 1.12): nie „metryczka”, tylko 3 liczby, które coś mówią.** Sama ludność albo powierzchnia nikogo nie obchodzi, a mieszkaniec zna je i tak. Chwyta to, czego nie wie: **w czym jego gmina jest wyjątkowa na tle Polski albo sąsiada.** Każda liczba ma więc miejsce w rankingu albo porównanie.

| Rola | Co | Skąd (`gmina.js`) | Przykład (Wieliczka) |
|---|---|---|---|
| 1. **Rekord** – teza | wskaźnik z samej góry tabeli: miejsce w województwie albo w Polsce | kolumny „Miejsce w Polsce”, „W województwie” | „Wieliczka buduje najwięcej w Małopolsce: 13 nowych mieszkań na tysiąc mieszkańców” |
| 2. **Zmiana** | to samo miejsce kiedyś i dziś | kolumna „Było” | „W 1995 roku mieszkało tu 43 tysiące osób, dziś ponad 70 tysięcy” |
| 3. **Zaskoczenie albo sąsiad** | coś, czego nikt by nie zgadł, albo porównanie z sąsiednią gminą lub miastem powiatowym | dalsze wiersze tabeli, `gmina.js "<sąsiad>"` | „Dochody gminy na mieszkańca są tu niższe niż w 8 na 10 gmin w Małopolsce” |
| Koniec | **pytanie do mieszkańców** | – | „Kto jest z Wieliczki – wiecie, dlaczego tak się buduje? Którą gminę sprawdzić następną?” |

**Dlaczego to działa:**
- **Pytanie do mieszkańców** („wiecie, dlaczego?”) daje najwięcej komentarzy. Lokalni chętnie tłumaczą swoją gminę (fabryka, autostrada, sanatorium). Ich odpowiedzi to dla nas także tematy i wyjaśnienia na kolejne filmy.
- **Imię i komentarz na ekranie.** Na TikToku naklejka z komentarzem widza jest częścią filmu. Autor udostępnia film, bo jest o nim. Inni piszą, bo też chcą „swój” film.
- **Sąsiad i duma.** Porównanie z sąsiednią gminą wywołuje rozmowę w komentarzach. Zestawiamy liczby, nie wydajemy werdyktu „kto lepszy”; nikogo nie wyśmiewamy, a rywalizację miast gasimy liczbą i kontekstem.
- **Kolejka na widoku.** Odpowiedź od razu: „Zapisane, jesteś {N}. w kolejce, film w ciągu 2 dni” + jedna liczba z `gmina.js`. Widz wraca, żeby sprawdzić, czy film już jest. Inni widzą, że kolejka działa.
- **Za mało albo za dużo:** 3 liczby, ok. 20 s. Jedna to za mało, by mówić o „analizie”. Pięć i więcej to tabela, a nie historia.

**Przebieg:**
1. **Komentarz z nazwą miejsca** (TikTok, IG, odpowiedź na X) → w ciągu godziny odpowiedź tekstem z jedną liczbą i miejscem w kolejce. Polub komentarz.
2. **Analiza (1 minuta):** w repo `faktografia-rolki` uruchom `node src/gmina.js "<nazwa>"`. Narzędzie pokazuje wszystkie wskaźniki gminy z miejscem w Polsce i w województwie, wartość z pierwszego roku (kolumna „Było”) i najciekawsze wskaźniki na górze. Gdy nazw jest kilka (gmina miejska i wiejska), podaje kody TERYT do wyboru.
3. **Wybór 3 liczb** jak w tabeli wyżej. Sprawdzasz szereg lat: skok w jednym roku to zwykle zmiana w rejestrze (`SERIE.md`, „Jak sprawdzać”). Zasady `ZASADY.md` obowiązują, a zwłaszcza ta, że **nie wyśmiewamy miejsca**: słaby wynik podajemy obok mocnego. Gdy w gminie nie ma nic skrajnego, tezą jest „najbardziej przeciętna gmina w województwie” – to też ciekawe.
4. **Rolka 18–24 s** (5 scen, ok. 50 słów): 1 – „Sprawdziłem gminę {nazwa}” + teza-rekord z kółkiem korekty, 2 – miejsce w rankingu, 3 – zmiana (liczba z roku „Było”, pole `rok` w liczbie, `PRODUKCJA.md` §4), 4 – zaskoczenie albo sąsiad (etykiety obu gmin), 5 – pytanie do mieszkańców. Wzór JSON-a: `rolki/01-gestosc-remake.json`.
5. **Publikacja:** TikTok → komentarz widza → „Odpowiedz filmem” → wgraj plik (naklejka z komentarzem na mapę, nie na tezę). Na IG zwykła rolka z opisem „Sprawdzam gminę z komentarza: {gmina}” i oznaczeniem autora komentarza, jeśli ma publiczne konto. Na X wpis z liczbą i odpowiedź pod pytaniem widza.
6. **Domknięcie:** pod komentarzem: „Sprawdziłem – film jest na profilu.” Gmina trafia do `wyniki.csv` (`uwagi`: „sprawdzam, prośba od widza”).

Gdy próśb jest więcej niż 2 dziennie: kolejka w kolejności zgłoszeń, a gminy, które nie zmieszczą się w tygodniu, dostają odpowiedź tekstem z 2 liczbami albo zbiorczy film „Sprawdzam 3 gminy z komentarzy” (po 7 s na gminę, tylko rekord).

**Nigdy nie wymyślamy komentarzy** i nie podpisujemy rolki jako odpowiedzi, jeśli nikt nie pytał.

## 3. Sprostowania – wiarygodność to nasz kapitał
1. Błąd w liczbie albo nazwie → **w ciągu 24 h** przypięty komentarz: „Sprostowanie: {co było źle}, poprawnie {co}. Dzięki, {nick}.”
2. Błąd zmienia tezę → rolkę **archiwizujemy** (IG) / ustawiamy „Tylko ja” (TikTok) / na X cytujemy własny post ze sprostowaniem i publikujemy poprawioną wersję z podziękowaniem dla osoby, która zauważyła.
3. Wpis w `wyniki.csv` (kolumna `uwagi`: „sprostowanie”) i jedna linijka w `ZASADY.md`, jeśli błąd mógłby się powtórzyć.

**Rolek nie usuwamy** – tylko archiwizujemy. Zostają statystyki do porównań, a ukrycie nie szkodzi zasięgom konta (dotyczy też słabych rolek w starym formacie).

## 4. Relacje na Instagramie (3 razy w tygodniu, 5 minut)
Relacje widzą obserwujący – to kanał dla tych, którzy już są. Trzy stałe szablony z Canvy (`PRODUKCJA.md` §6), w kolorach strony (jasne tło `#EEF1EF`, granat, czerwień korekty):
| Dzień | Szablon | Treść |
|---|---|---|
| dzień rolki | **„Nowa rolka”** | rolka udostępniona w relacji + ankieta z pytaniem końcowym |
| środa i dzień quizu | **„To czy to?”** | quiz z naklejką: „Gdzie więcej…? A / B” – odpowiedź w relacji tego samego dnia wieczorem (z liczbą i źródłem) |
| sobota | **„Wy wybieracie”** | ankieta: „Którą gminę sprawdzić w przyszłym tygodniu?” (2 kandydatki z komentarzy) – wygrana idzie do planu |

Na TikToku relacji nie robimy – za mało czasu. Na X ich odpowiednikiem jest wątek „5 liczb tygodnia” w piątek (`PLATFORMY.md` §4, `X.md`).

## 5. Cotygodniowa porcja (bez dodatkowych narzędzi)
- **Komentujemy merytorycznie** pod 3 rolkami większych kont z niszy (mapy, dane, ciekawostki o Polsce): liczba, która coś dodaje. Bez linków.
- **Lokalne grupy i portale:** rolka o konkretnym miejscu → 1 wpis w lokalnej grupie FB lub mail do portalu (`PUBLIKACJA.md` §6). Gotowy tekst do portalu:
```
Dzień dobry, przygotowaliśmy krótki film o {miejsce} na podstawie danych GUS (Bank Danych Lokalnych, {rok}): {jedno zdanie z tezą i liczbą}. Można go wykorzystać z podaniem źródła: {link do rolki}. Dane wszystkich gmin: faktografia.eu
```

## 6. Kamienie milowe i rytuały (długi termin)
| Kiedy | Co |
|---|---|
| 100 obserwujących | rolka „Sprawdziłem gminy naszych pierwszych 100 widzów” (najczęstsze miejsca z komentarzy) |
| 1000 obserwujących | seria „Wy wybieracie” na stałe co tydzień; współpraca z kontem z niszy (Collab) |
| co miesiąc | „Najczęściej pytaliście o…” – zbiorcza rolka z komentarzy |
| premiery GUS (`public/data/calendar.json`) | „Świeże dane: …” – pierwsi z nową liczbą |
| po 90 dniach | decyzja: newsletter lub kanał nadawczy na IG (kanał, gdzie widz dostaje nowe gminy) – tylko jeśli komentarzy jest > 15 na rolkę |

## 7. Czego nie robimy
- Nie kupujemy obserwujących ani polubień; nie używamy „follow za follow”.
- Nie wysyłamy masowych wiadomości prywatnych.
- Nie obiecujemy filmu, którego nie zrobimy – jeśli lista jest długa, piszemy uczciwie „jest w kolejce, ok. 2 tygodnie”.
- Nie udajemy prawdziwej osoby: lektor jest oznaczony jako głos syntetyczny (bio + przełącznik AI).
