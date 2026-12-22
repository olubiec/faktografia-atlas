# Społeczność – budowanie relacji na lata

> **Tło (2.12).** Nieaktualne: relacje IG i X (odłożone), „Odpowiedz filmem” i odpowiedzi 12–20 s (dziś robimy zwykły film, `ZASADY.md` §3 pkt 12), „bez przypiętych komentarzy” (dziś przypinamy „Napisz swoją gminę, sprawdzę.”). Gdy coś tu przeczy [`../ZASADY.md`](../ZASADY.md) – obowiązuje `ZASADY.md`.

Algorytm daje pierwsze wyświetlenia. Obserwujący zostają, bo **czują, że ktoś tu jest i ich słucha**. Najprostszy dowód: odpowiadamy, a widzowie wybierają kolejne tematy.

## 1. Zasady rozmowy (prosto, decyzja 2.12)
- **Ktoś pisze miejsce → odpowiadamy filmem** (§2a). Nie odpisujemy liczbą w tekście.
- Pozostałe komentarze: krótko i po ludzku, w pierwszych 2 godzinach, potem raz dziennie. Polubienie wystarczy, gdy nie ma czego dodać.
- **Bez przypiętych komentarzy z pytaniem** i bez pytań pod każdym wpisem. Zaproszenie „napisz swoją gminę” najwyżej raz w tygodniu.
- **Źródło tylko, gdy ktoś zapyta.** Nie dopisujemy „Dane: GUS” w opisach, komentarzach ani wpisach.
- Ton jak w rolkach (`STRATEGIA.md` §3): rzeczowo, „ty”, bez wykrzykników seriami.

## 2. Gotowe odpowiedzi (do przerobienia, nie kopiowania 1:1)
| Sytuacja | Odpowiedź |
|---|---|
| Ktoś podał miejsce | Polubienie. Potem film (§2a). Jeśli chcesz coś napisać od razu: „Zrobię o tym film.” |
| „Skąd te dane?” | „GUS, Bank Danych Lokalnych, {rok}.” Adres strony tylko, gdy ktoś chce sprawdzić sam: „Wszystkie gminy są na faktografia.eu.” |
| „U mnie jest inaczej” | „GUS liczy {jak liczy, np. zameldowanych}, więc może się różnić od tego, co widać na co dzień.” |
| „To przez {przyczyna}” | „Możliwe. Dane pokazują, co jest, ale nie dlaczego.” |
| Wskazany błąd – **mamy rację** | „Sprawdziłem jeszcze raz: {liczba}, GUS, {rok}. Różnica może wynikać z innego roku albo definicji.” |
| Wskazany błąd – **widz ma rację** | §3 – sprostowanie |
| Komentarz polityczny | Bez odpowiedzi albo: „Pokazujemy tylko liczby.” Obraźliwe → ukryj. |
| Hejt, wulgaryzmy, spam | Bez odpowiedzi. Ukryj / usuń, przy powtórce zablokuj. |
| Pochwała | „Dzięki.” |
| Pytanie o stronę | „faktografia.eu – mapa wszystkich gmin, za darmo.” |

## 2a. Odpowiedź filmem – ktoś pisze miejsce, my robimy o nim film (24–48 h)
Główny sposób rozmowy na TikToku, IG i X. Ktoś pisze nazwę gminy, miasta albo powiatu – pod dowolnym naszym wpisem albo rolką – a my odpowiadamy krótkim filmem **o tym miejscu**. Film jest **niezależny od rolki, pod którą padła nazwa**: nie powtarzamy jej tematu, tylko szukamy tego, co w tym miejscu najciekawsze.

**Co jest w filmie: 3 liczby, które coś mówią.** Sama ludność albo powierzchnia nikogo nie obchodzi. Chwyta to, czego mieszkaniec nie wie: w czym jego miejsce wyróżnia się na tle Polski albo sąsiada.

| Rola | Co | Skąd (`gmina.js`) | Przykład (Wieliczka) |
|---|---|---|---|
| 1. **Rekord** – teza | wskaźnik z samej góry tabeli: miejsce w województwie albo w Polsce | kolumny „Miejsce w Polsce”, „W województwie” | „Wieliczka buduje najwięcej w Małopolsce: 13 nowych mieszkań na tysiąc mieszkańców” |
| 2. **Zmiana** | to samo miejsce kiedyś i dziś | kolumna „Było” | „W 1995 roku mieszkało tu 43 tysiące osób, dziś ponad 70 tysięcy” |
| 3. **Zaskoczenie albo sąsiad** | coś, czego nikt by nie zgadł, albo porównanie z sąsiednią gminą | dalsze wiersze tabeli, `gmina.js "<sąsiad>"` | „Dochody gminy na mieszkańca są tu niższe niż w 8 na 10 gmin w Małopolsce” |

Bez pytania na końcu. Film kończy się nazwą miejsca na mapie.

**Przebieg:**
1. **Komentarz z nazwą miejsca** (TikTok, IG, X) → polubienie. Bez odpowiedzi liczbą.
2. **Analiza (1 minuta):** w repo `faktografia-rolki` `node src/gmina.js "<nazwa>"` – wszystkie wskaźniki z miejscem w Polsce i w województwie i wartością z pierwszego roku („Było”). Gdy nazw jest kilka (gmina miejska i wiejska), narzędzie podaje kody TERYT do wyboru.
3. **Wybór 3 liczb** jak w tabeli. Skok w jednym roku to zwykle zmiana w rejestrze (`SERIE.md`, „Jak sprawdzać”). **Nie wyśmiewamy miejsca**: słaby wynik podajemy obok mocnego. Gdy nic nie jest skrajne, tezą jest „najbardziej przeciętna gmina w województwie”.
4. **Film 12–20 s** (4 sceny): 1 – teza-rekord z kółkiem korekty, 2 – miejsce w rankingu, 3 – zmiana (pole `rok` w liczbie, `PRODUKCJA.md` §4), 4 – zaskoczenie albo sąsiad. Wzór JSON-a: `rolki/03-wieliczka-sprawdzam.json`.
5. **Publikacja:**
   - TikTok: komentarz widza → „Odpowiedz filmem” (naklejka z komentarzem na mapę, nie na tezę).
   - IG: zwykła rolka, opis jednym zdaniem: „{Miejsce}: {najciekawsza liczba}.”
   - X: odpowiedź pod komentarzem z plikiem wideo i tym samym zdaniem.
6. **Zapis:** miejsce trafia do `wyniki.csv` (`uwagi`: „odpowiedź filmem”).

Próśb więcej niż 2 dziennie: kolejność zgłoszeń. Czasem jeden film „3 miejsca z komentarzy” (po 6 s na miejsce, tylko rekord).

**Nigdy nie wymyślamy komentarzy** i nie podpisujemy filmu jako odpowiedzi, jeśli nikt nie pytał.

## 3. Sprostowania – wiarygodność to nasz kapitał
1. Błąd w liczbie albo nazwie → **w ciągu 24 h** przypięty komentarz: „Sprostowanie: {co było źle}, poprawnie {co}. Dzięki, {nick}.”
2. Błąd zmienia tezę → rolkę **archiwizujemy** (IG) / ustawiamy „Tylko ja” (TikTok) / na X cytujemy własny post ze sprostowaniem i publikujemy poprawioną wersję z podziękowaniem dla osoby, która zauważyła.
3. Wpis w `wyniki.csv` (kolumna `uwagi`: „sprostowanie”) i jedna linijka w `ZASADY.md`, jeśli błąd mógłby się powtórzyć.

**Rolek nie usuwamy** – tylko archiwizujemy. Zostają statystyki do porównań, a ukrycie nie szkodzi zasięgom konta (dotyczy też słabych rolek w starym formacie).

## 4. Relacje na Instagramie (3 razy w tygodniu, 5 minut)
Relacje widzą obserwujący – to kanał dla tych, którzy już są. Trzy stałe szablony z Canvy (`PRODUKCJA.md` §6), w kolorach strony (jasne tło `#EEF1EF`, granat, czerwień korekty):
| Dzień | Szablon | Treść |
|---|---|---|
| dzień rolki | **„Nowa rolka”** | rolka udostępniona w relacji |
| środa i dzień quizu | **„To czy to?”** | quiz z naklejką: „Gdzie więcej…? A / B” – odpowiedź w relacji tego samego dnia wieczorem (z liczbą) |
| sobota | **„Wy wybieracie”** | ankieta: „Którą gminę sprawdzić w przyszłym tygodniu?” (2 kandydatki z komentarzy) – wygrana idzie do planu |

Na TikToku relacji nie robimy – za mało czasu. Na X ich odpowiednikiem jest wątek „5 liczb tygodnia” w piątek (`PLATFORMY.md` §4, `X.md`).

## 5. Cotygodniowa porcja (bez dodatkowych narzędzi)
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
