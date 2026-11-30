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
| Przypięty komentarz (każda rolka) | „Napisz swoją gminę – sprawdzę ją w kolejnym filmie.” |
| Ktoś podał swoją gminę | „{Gmina} – {liczba z danych}. To {więcej/mniej} niż średnia Polski. Pełny film wkrótce.” albo „Zapisane. Film w ciągu tygodnia.” |
| „Skąd te dane?” | „GUS, Bank Danych Lokalnych, dane za {rok}. Każdą gminę sprawdzisz na faktografia.eu.” |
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

1. **Komentarz z nazwą miejsca** (TikTok, IG, odpowiedź na X) → od razu odpowiedź tekstem: „Zapisane, film będzie jutro.” Polub komentarz.
2. **Analiza (1 minuta):** w repo `faktografia-rolki` uruchom `node src/gmina.js "<nazwa>"`. Narzędzie pokazuje wszystkie wskaźniki gminy z miejscem w Polsce i w województwie, najciekawsze na górze. Gdy nazw jest kilka (gmina miejska i wiejska), podaje kody TERYT do wyboru.
3. **Teza:** bierzemy 1 rzecz z góry tabeli (rekord w województwie albo czołówka lub koniec Polski) i jedną liczbę odniesienia (średnia Polski, sąsiednie miasto). Zasady `ZASADY.md` obowiązują, a zwłaszcza ta, że **nie wyśmiewamy miejsca**. Gdy w gminie nie ma nic skrajnego, tezą jest „najbardziej przeciętna gmina”, „bliżej średniej niż Warszawa” itp.
4. **Rolka 15–22 s** (4–5 scen, ok. 45 słów): scena 1 – gmina z kółkiem korekty i tezą („Wieliczka buduje najwięcej w Małopolsce”), scena 2 – liczba i miejsce w rankingu, scena 3 – odniesienie (Polska albo sąsiad), scena 4 – drugi ciekawy wskaźnik albo twist, ostatnia: „Którą gminę sprawdzić następną? Napisz w komentarzu.” Wzór JSON-a: `rolki/01-gestosc-remake.json` (inne `wskaznik`, `kamera`, `zakresl`).
5. **Publikacja:** TikTok → komentarz widza → „Odpowiedz filmem” → wgraj plik (naklejka z komentarzem na mapę, nie na tezę). Na IG zwykła rolka z opisem „Sprawdzam gminę z komentarza: {gmina}” i oznaczeniem autora komentarza, jeśli ma publiczne konto. Na X wpis z liczbą i odpowiedź pod pytaniem widza.
6. **Domknięcie:** pod komentarzem: „Sprawdziłem – film jest na profilu.” Gmina trafia do `wyniki.csv` (`uwagi`: „sprawdzam, prośba od widza”).

Gdy próśb jest więcej niż 1 dziennie: kolejka w kolejności zgłoszeń, a każdy dostaje od razu odpowiedź tekstem z jedną liczbą z `gmina.js` („Wieliczka: 13 nowych mieszkań na 1000 mieszkańców, najwięcej w Małopolsce. Film w kolejce, ok. {N} dni.”).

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
| środa | **„Zgadnij”** | quiz z naklejką: „Gdzie w Polsce jest najwięcej…? A / B / C” – odpowiedź w jutrzejszej rolce albo relacji |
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
