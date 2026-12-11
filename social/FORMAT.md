# Nowy format – co robimy od 9.12.2026

**Po co ten plik:** opisuje, jak wyglądają filmy od 9.12. Odchodzimy od krótkich, losowych ciekawostek (jedna liczba bez kontekstu) i robimy filmy na poziomie: z pytaniem, kontekstem i wyjaśnieniem. Jednocześnie mocno eksperymentujemy z formą, długością i głosem.

**Status:** wszystko poniżej poza §2 („ramy stałe”) jest **poglądowe**. Rytm, schematy i długości to punkt startu. Doprecyzujemy je po 4–6 tygodniach wyników (`wyniki.csv`, reguła decyzji w `PLAN-TIKTOK.md` §7).

**Pierwszeństwo:** liczby, kalendarz i decyzje są w `PLAN-TIKTOK.md`, a ten plik opisuje formę filmu. Gdy starszy plik w `social/` mówi inaczej, wygrywa ten plik. Dotyczy to zwłaszcza:
- `ZASADY.md` §1 zasady 4 („jedna rolka = jedna liczba”), która przestaje obowiązywać;
- `ROLKA.md` (szablon 12–15 s);
- `SERIE.md` (ramy ciekawostek).

Granice z `ZASADY.md` §2 (bez clickbaitu, źródło, korelacja to nie przyczyna, nie wyśmiewamy miejsc) **obowiązują dalej bez zmian**.

---

## 1. Co się zmienia

| | Było (30.11–8.12) | Jest (od 9.12) |
|---|---|---|
| Treść filmu | jedna liczba, jedna mapa, „ciekawostka” | pytanie → kilka liczb w kontekście → wyjaśnienie → co z tego wynika |
| Długość | 12–30 s, sztywno | od 20 s do 2 min; długość wynika z treści (§5) |
| Liczba danych | 1 liczba | zwykle 3–6 liczb, zawsze z punktem odniesienia |
| „Dlaczego” | twist w ostatnich 3 s albo wcale | osobna część filmu; przyczyny ze źródłem albo uczciwie jako hipoteza |
| Głos | lektor, ton spikera | zwykły chłopak przy mikrofonie, mówi do widza (§6) |
| Temat | losowy fakt z bazy | konkretne miejsce widza, news dnia, decyzja polityczna w liczbach, odpowiedź na komentarz |
| Platformy | TikTok, IG, X codziennie | TikTok główny, ten sam czysty plik na IG; X odłożony |
| Częstotliwość | 1 dziennie | 2–3 dziennie |
| Eksperymenty | „jedna zmienna naraz” | wiele formatów równolegle, każdy film opisany cechami w `wyniki.csv` |
| Źródła | tylko `public/data` (BDL, roczne) | `public/data` + komunikaty GUS z dnia publikacji (z datą i linkiem) |

**Co zostaje:**
- wygląd „rolka wygląda jak strona” (mapa, teza u góry, źródło na dole);
- uczciwość liczb;
- zakaz oceniania miejsc;
- nazwa miejsca na ekranie od pierwszej sekundy.

---

## 2. Ramy stałe (nie eksperymentujemy z nimi)

1. **Każda liczba ma rok** widoczny w filmie (mały napis w rogu, np. „2025”) i da się ją sprawdzić w `public/data` albo w komunikacie GUS. Źródła nie mówimy w głosie i nie piszemy w opisie (decyzja 2.12, potwierdzona 8.12). Podajemy je w komentarzu, gdy ktoś zapyta.
2. **Każda liczba ma punkt odniesienia:** średnią kraju, sąsiada, ten sam wskaźnik 10–20 lat temu albo „co trzeci mieszkaniec”. Gołej liczby nie pokazujemy.
3. **Film odpowiada na jedno pytanie.** Pytanie jest wypowiedziane albo napisane w pierwszych 3 s, a odpowiedź pada w filmie, nie w „części 2”.
4. **„Dlaczego” tylko ze źródłem albo jako hipoteza** („jedno z wyjaśnień…”, „możliwe, że…”). Gdy nie wiemy, mówimy, że nie wiemy.
5. **Nie oceniamy miejsc ani ludzi.** Słaby wynik zawsze obok mocnego. Kontrowersję robią liczby, nie nasze przymiotniki.
6. **Polityka na faktach** (`PLAN-TIKTOK.md` §5):
   - bez nazwisk i twarzy polityków;
   - bez „kłamie” i „dobrze / źle”;
   - bez płatnej promocji;
   - nic o kandydatach w ciszy wyborczej.
7. **Małe gminy:** liczby bezwzględne albo średnia z kilku lat. Skrajny wskaźnik z jednego roku w gminie poniżej ok. 5 tys. mieszkańców sprawdzamy, zanim trafi do filmu.
8. **SEO:** nazwa miejscowości na ekranie w 1. sekundzie, w pierwszym zdaniu głosu i na początku opisu. Lokalizacja posta to miejsce z filmu.
9. **Jeden plik, dwie platformy:** czysty plik z generatora idzie na TikTok i IG. Nigdy nie wrzucamy na IG pliku pobranego z TikToka.
10. **Oznaczenie treści AI włączone** przy głosie z ElevenLabs.
11. **Błąd w filmie:** przypięty komentarz z korektą w ciągu 24 h. Przy błędzie w głównej liczbie film usuwamy i wrzucamy poprawiony.

---

## 3. Test sensowności (przed nagraniem każdego filmu)

Film przechodzi, gdy na każde pytanie odpowiedź brzmi „tak”. Jedno „nie” → poprawiamy scenariusz albo nie robimy filmu.

| # | Pytanie | Przykład „nie” | Przykład „tak” |
|---|---|---|---|
| 1 | Czy wiem, **kto** to obejrzy i dlaczego go to obchodzi? | „ciekawy wskaźnik” | mieszkańcy powiatu, rodzice, osoby szukające mieszkania |
| 2 | Czy film ma **jedno pytanie**, które da się powiedzieć w jednym zdaniu? | „gęstość zaludnienia w Polsce” | „Dlaczego w Ząbkach mieszka tysiąc razy gęściej niż w Lutowiskach?” |
| 3 | Czy widz po filmie **wie coś, czego nie wiedział**, i umie to powtórzyć znajomemu? | „ciekawe” i nic więcej | „u nas w gminie średni wiek to 49 lat, najwięcej w Polsce” |
| 4 | Czy każda liczba ma **punkt odniesienia**? | „dochody 5990 zł” | „5990 zł, czyli prawie 6 razy mniej niż w Kleszczowie” |
| 5 | Czy jest **„dlaczego” albo „co z tego”**? | koniec na liczbie | „…bo w Kleszczowie jest elektrownia i kopalnia, które płacą podatki gminie” |
| 6 | Czy każdą liczbę **da się sprawdzić** na stronie albo w linku do GUS? | liczba z pamięci | liczba z `public/data` albo komunikatu z datą |
| 7 | Czy film **nie wyśmiewa** i **nie ocenia** miejsca ani osoby? | „najgorsza gmina” | „najniższe dochody wśród gmin” |
| 8 | Czy długość **wynika z treści**, a nie z ambicji? | 90 s, z czego 40 s waty | 35 s, bo tyle trzeba na 4 liczby i wyjaśnienie |

---

## 4. Formaty (rodziny filmów)

Litery A–H to warianty „Twojej miejscowości” z `PLAN-TIKTOK.md` §4. Rodziny poniżej je porządkują i dodają formaty newsowe i polityczne. Każdy film ma w `wyniki.csv` jedną literę w kolumnie `wariant`.

### F1. Portret miejscowości (warianty A, H)
- **Cel:** widz z tej gminy czuje, że film jest o nim; reszta dowiaduje się, jak wygląda „zwykła” gmina od środka.
- **Długość:** 30–60 s, w wersji długiej 60–90 s.
- **Treść:** 4–6 liczb z różnych dziedzin: ludność i jej zmiana, wiek, dochody gminy, migracje, mieszkania, praca. Każda liczba porównana ze średnią kraju albo z sąsiadem. Na koniec jedno zdanie „co z tego wynika”.
- **Skąd tematy:**
  - komentarze („zrób moją gminę”) – film robimy jak zwykły, bez nawiązań do komentarza (bez „Odpowiedz filmem”, „Pytaliście”); pod komentarzem odpisujemy, że film już jest (ustalenie 9.12, `USTALENIA.md`);
  - hasła z Creator Search Insights;
  - gminy z newsów.
- **Przykład:** „Solec-Zdrój. Sprawdziłem pięć rzeczy.”

### F2. Porównanie (wariant C)
- **Cel:** dwie miejscowości, które ludzie i tak porównują (sąsiedzi, rywale, miasto i jego obwarzanek), i ta sama miara obok siebie.
- **Długość:** 25–45 s.
- **Treść:** 3–4 wskaźniki, wynik „1:1” albo „2:2” jest w porządku. Bez werdyktu „lepsza”; ostatnie zdanie to pytanie do widza.
- **Przykład:** Gdańsk i Gdynia, Wrocław i jego obwarzanek, Kraków i Wieliczka.

### F3. Rekord z wyjaśnieniem (wariant B)
- **Cel:** skrajność („najstarsza gmina w Polsce”), ale **z odpowiedzią, dlaczego tak jest**. Różni się od starej ciekawostki tym, że połowa filmu to wyjaśnienie i porównanie.
- **Długość:** 25–40 s.
- **Treść:** rekord → druga i trzecia na liście (czy to wyjątek, czy wzór) → możliwa przyczyna (ze źródłem albo jako hipoteza) → drugi koniec skali.
- **Przykład:** Podkowa Leśna, mediana wieku 49 lat; najmłodsze Borzytuchom, Linia i Osieczna, po 39 lat.

### F4. Liczba dnia z GUS (wariant K)
- **Cel:** news, ale wyjaśniony. Tego samego dnia, w którym GUS publikuje komunikat (o 9:30), mówimy, co znaczy dla zwykłego człowieka i dla regionu.
- **Długość:** 30–60 s.
- **Treść:**
  - liczba z komunikatu;
  - porównanie z poprzednim miesiącem lub rokiem;
  - co to znaczy w złotówkach albo w życiu;
  - gdzie w Polsce jest najwięcej i najmniej, jeśli GUS podaje regiony;
  - skąd dane.
- **Przykład:** inflacja za listopad (15.12), przeliczona na koszyk („za to, za co rok temu płaciłeś 100 zł, dziś płacisz…”).
- **Uwaga:** liczby spoza `public/data` – z datą i linkiem do komunikatu w opisie. Robot `GUS-M01` docelowo pobiera je na stronę tego samego dnia.

### F5. Polityka na faktach (wariant P)
- **Cel:** decyzja lub spór polityczny pokazany liczbami w skali gminy i powiatu, bez opinii.
- **Długość:** 45–90 s (temat wymaga kontekstu).
- **Treść:**
  - o co chodzi, jednym neutralnym zdaniem;
  - jakie liczby to opisują;
  - jak to wygląda w różnych miejscach Polski;
  - czego dane **nie** mówią.

  Bez komentarza „dobrze / źle”.
- **Przykład:** budżet 2027 a dochody gmin na mieszkańca – Kleszczów 35 169 zł, Poręba 5 990 zł; dlaczego różnica jest tak duża (podatki od firm, subwencje).

### F6. Zmiana w czasie (wariant D)
- **Cel:** nostalgia i „jak to się zmieniło”, czyli mapa albo jedna gmina dziś i 20 lat temu.
- **Długość:** 20–40 s.
- **Treść:** stan w 2003 → stan dziś → co się zmieniło najbardziej → gdzie odwrotnie niż wszędzie.
- **Przykład:** jak przybyło ludzi w obwarzankach dużych miast, a ubyło w małych miastach.

### F7. Interakcja: zgadnij / losuję (warianty E, F, G)
- **Cel:** widz gra – zgaduje albo czeka, co wypadnie. Dobre do komentarzy.
- **Długość:** 20–35 s.
- **Treść:**
  - **zgadnij:** 3 liczby → pauza 2–3 s → odpowiedź w tym samym filmie;
  - **losuję:** kółko na mapie → szukamy liczby, która zaskakuje, bez oceniania;
  - **przeciętna:** pokazujemy, jakie wskaźniki wybraliśmy.

### F8. Mini-dokument / seria (rozwinięcie H)
- **Cel:** jeden temat opowiedziany porządnie, np. „dlaczego Polska się starzeje nierówno”.
- **Długość:** 60–120 s, ewentualnie jako 2–3 części.
- **Treść:**
  - pytanie;
  - 3 akty: jak jest, dlaczego, co dalej;
  - mapa kraju, potem przybliżenie na 2–3 przykłady.
- **Kiedy:** raz, dwa razy w tygodniu, jako test długości. Każda część ma sama w sobie odpowiedź (rama stała 3); seria to dodatkowy powód, by zaobserwować, nie warunek zrozumienia.

### F9. Bez lektora (tryb `bezLektora`)
- **Cel:** test, czy sam tekst z dźwiękiem z trendów działa lepiej niż głos.
- **Długość:** 12–30 s (dłużej trudno czytać).
- **Treść:** jak F2, F3 albo F7, ale tezy zmieniają się w scenach (pole `teza` w scenie). Dźwięk z biblioteki TikToka dodajemy w aplikacji.

---

## 5. Długość i sensowność

**Zasada główna: długość wynika z treści.** Najpierw piszemy, co film musi powiedzieć, potem mierzymy, ile to trwa. Nie odwrotnie.

| Długość | Ile treści | Do czego | Ryzyko |
|---|---|---|---|
| 20–30 s | 2–3 liczby + jedno zdanie „dlaczego” | F3, F6, F7, F9 | zbyt płytko, wraca „ciekawostka” |
| 30–45 s | 3–4 liczby + wyjaśnienie | F2, F3, F4 | – (najbezpieczniejszy środek) |
| 45–90 s | 4–6 liczb + wyjaśnienie + „co z tego” | F1, F4, F5 | widz odpada w środku, jeśli nie ma zmian obrazu |
| 90–120 s | historia w 3 aktach | F8 | wymaga naprawdę dobrego tematu; bez niego – skracamy |

- **Tempo mowy:** ok. 2,5–3 słowa na sekundę. Film 30 s to ok. 75 słów, 60 s – ok. 160, 90 s – ok. 240. Generator dopuszcza do 3 słów na sekundę maksymalnej długości (`dlugosc`).
- **Zmiana obrazu co 3–6 s:**
  - nowa liczba;
  - przybliżenie;
  - nowa gmina;
  - zmiana tezy u góry.

  W długim filmie to podstawa, żeby widz nie odpadł.
- **Cięcie waty:** każde zdanie musi dodawać liczbę, porównanie albo wyjaśnienie. Zdania typu „to bardzo ciekawe” wycinamy.
- **Jak oceniamy długi film:** po `% obejrzanego` i udostępnieniach na 100 wyświetleń, a nie po samych wyświetleniach. 40% z 60 s to 24 s uwagi, czyli więcej niż 60% z 20 s.

---

## 6. Sposób mówienia

- **Ton:** jak znajomy, który coś sprawdził i opowiada. Nie spiker, nie nauczyciel, nie krzykacz.
- **Zdania:** krótkie, mówione. Wolno powtórzyć liczbę dla efektu („Cztery.”), zadać pytanie retoryczne, powiedzieć „słuchaj”, „zobacz”, „i tu robi się ciekawie” – ale bez przesady i bez zakazanych zwrotów z `ZASADY.md` §2.
- **Liczby słownie i zaokrąglone uczciwie:** „prawie sześć razy mniej”, „ponad trzy i pół tysiąca”.
- **Do testu** (kolumna `hook` w `wyniki.csv`) – sposób pierwszego zdania:
  - pytanie („Wiesz, gdzie w Polsce…?”);
  - twierdzenie („Najstarsza gmina w Polsce jest pod Warszawą.”);
  - „Tu…” przy zakreślonym miejscu;
  - zwrot do widza („Mieszkasz w powiecie X? To dotyczy ciebie.”);
  - odpowiedź na komentarz („@nick pytał o…”).
- **Głosy:** dwa wybrane z `glosy-proby/` testujemy równolegle (kolumna `glos`); stary lektor tylko jako grupa kontrolna w pierwszym tygodniu.

---

## 7. Schemat filmu (poglądowy)

To nie jest szablon do wypełniania, tylko kolejność, która zwykle działa. Każdą część można skrócić, zamienić albo pominąć, jeśli film jest przez to lepszy.

| Część | Co się dzieje | 25–30 s | 45–60 s | 90 s |
|---|---|---|---|---|
| **Hak** | miejsce + pytanie albo zaskakująca liczba; mapa już w ruchu | 0–2 s | 0–3 s | 0–4 s |
| **Kontekst** | dlaczego to pytanie ma sens, punkt odniesienia (średnia kraju) | 2–6 s | 3–10 s | 4–15 s |
| **Liczby** | 2–6 liczb, każda z porównaniem, zmiana obrazu przy każdej | 6–18 s | 10–35 s | 15–55 s |
| **Dlaczego** | przyczyna ze źródłem albo hipoteza, ewentualnie czego dane nie mówią | 18–25 s | 35–50 s | 55–80 s |
| **Co z tego / zakończenie** | jedno zdanie wniosku + pytanie do widza („a jak jest u ciebie?”, „napisz swoją gminę”) | 25–30 s | 50–60 s | 80–90 s |

**Przykład szkieletu (F3, ok. 35 s):**
1. **Hak:** „Najstarsza gmina w Polsce? Nie na wsi na wschodzie. Pod Warszawą.”
2. **Kontekst:** „Połowa mieszkańców Podkowy Leśnej ma ponad 49 lat. W całej Polsce mediana to ok. [X].”
3. **Liczby:** „Na drugim i trzecim miejscu [X] i [X] – też [X]. A najmłodsze gminy? Borzytuchom, Linia, Osieczna – 39 lat.”
4. **Dlaczego:** „Podkowa to miasto-ogród z drogimi domami. Młodzi wyprowadzają się, bo ich nie stać – to jedno z możliwych wyjaśnień.” (wymaga źródła albo jasnego „możliwe”).
5. **Zakończenie:** „A jaki średni wiek jest u ciebie? Napisz gminę, sprawdzę.”

`[X]` = do sprawdzenia w `public/data` przed nagraniem.

### Metryczka filmu (wypełniamy przed produkcją)
W pliku `social/rolki/NN-nazwa.md` obok JSON-a:
- **Rodzina i wariant:** F3 / B.
- **Pytanie filmu:** jedno zdanie.
- **Dla kogo:** kto to obejrzy.
- **Liczby:** każda ze źródłem, rokiem i punktem odniesienia.
- **Dlaczego:** źródło albo „hipoteza”.
- **Długość docelowa i koszyk:** do 20 / 20–40 / 45–90 / 90+.
- **Głos:** głos 1 / głos 2 / stary lektor / bez lektora.
- **Hak:** typ z §6 + dosłowne pierwsze zdanie.
- **Opis:** pierwsza linijka z nazwą miejsca jako pytanie, bez odpowiedzi; maks. 5 hashtagów: 2 z miejsca i tematu + stały blok `#ciekawostki #polska #mapa`.
- **Lokalizacja posta.**
- **Test sensowności (§3):** 8 × „tak”.

---

## 8. Jak wrzucamy

**Przed publikacją:**
1. Render z generatora (`olubiec/rolki`), obejrzany w całości na telefonie: napisy w polach, liczby zgodne z metryczką.
2. Okładka: klatka z nazwą miejsca i tezą (TikTok pozwala wybrać klatkę).

**TikTok:**
3. Wgrywamy plik z dysku (wariant A: przez „Odpowiedz filmem” pod komentarzem).
4. **Opis:**
   - pierwsza linijka to pytanie filmu z nazwą miejsca, bez odpowiedzi i bez głównej liczby;
   - bez źródła („Dane: GUS…”) i bez linku;
   - hashtagi: maks. 5 – 2 z tematu i miejsca + stały blok `#ciekawostki #polska #mapa` (TikTok więcej nie przyjmuje).
5. Lokalizacja = miejsce z filmu; w zagadkach (F7, F9 „zgadnij”) bez lokalizacji, bo zdradza odpowiedź. Oznaczenie treści AI włączone.
6. Przypięty komentarz: tylko zaproszenie „napisz swoją gminę”. Odpowiedź na zagadkę nie trafia ani do opisu, ani do przypiętego komentarza.

**Instagram:**
7. Ten sam czysty plik, ten sam opis. Filmy z miejsca „eksperyment” najpierw jako próbne rolki (Trial Reels), jeśli konto ma tę funkcję.

**Po publikacji:**
8. Przez pierwszą godzinę odpowiadamy na komentarze. Prośby o gminy zapisujemy do kolejki wariantu A, a odpowiedź filmem wrzucamy w ciągu 24–48 h.
9. Po 48 h wiersz w `wyniki.csv`, osobno TikTok i IG, z kolumnami cech (`wariant`, `dlugosc_s`, `glos`, `hook`, `poziom`).
10. Film 2 razy lepszy od mediany → kontynuacja w ciągu 3 dni (ten sam format, inne miejsce).

---

## 9. Rytm (poglądowy)

### Dzień
| Pora | Miejsce | Co zwykle |
|---|---|---|
| rano (do 11:00) | produkcja | komentarze z nocy → kolejka A; w dni komunikatów GUS: o 9:30 liczby, scenariusz, nagranie |
| ok. 12:30 | **eksperyment** | nowy format, długość, głos albo F9 bez lektora; w dni GUS – F4 liczba dnia |
| ok. 17:30 | **twoja miejscowość** | F1 portret / F2 porównanie / odpowiedź filmem na komentarz |
| ok. 20:00 | **najmocniejszy film dnia** | F3 rekord, F5 polityka, F8 mini-dokument albo kontynuacja hitu |
| wieczór | 15 min | odpowiedzi na komentarze, wiersze w `wyniki.csv` za filmy sprzed 48 h |

- 2 filmy dziennie to pełnoprawny dzień. Trzeci tylko wtedy, gdy jest dobry.
- Godziny przesuwamy po 2 tygodniach według TikTok Studio → Widzowie → aktywność.

### Tydzień
| Dzień | 12:30 | 17:30 | 20:00 |
|---|---|---|---|
| pn | F7 zgadnij / losuję | F1 portret (z komentarza) | F3 rekord |
| wt | F9 bez lektora | F2 porównanie | F4 liczba dnia (jeśli GUS) albo F6 zmiana w czasie |
| śr | test długości (F1 w wersji 60–90 s) | odpowiedź filmem | F5 polityka |
| czw | F6 zmiana w czasie | F1 portret | F3 rekord |
| pt | nowy pomysł spoza listy | F2 porównanie | F8 mini-dokument |
| sob | F7 | odpowiedź filmem | kontynuacja najlepszego filmu tygodnia |
| nd | – albo powtórka najlepszego formatu | F1 portret | F5 polityka albo podsumowanie tygodnia w liczbach |

- **Proporcje tygodnia (ok. 18 filmów):**
  - ok. 1/3 twoja miejscowość (F1, F2, odpowiedzi);
  - 1/3 eksperymenty (F6, F7, F9, nowe pomysły);
  - 1/3 mocne (F3, F5, F8);
  - polityka i liczby z GUS 2–3 razy w tygodniu.
- **Niedziela wieczór – przegląd (30 min):** mediany wg cech, decyzja wg reguły z `PLAN-TIKTOK.md` §7, plan na kolejny tydzień.
- Komunikaty GUS mają pierwszeństwo: w dzień publikacji F4 wchodzi zamiast eksperymentu.

### Miesiąc
| Tydzień | Cel | Co robimy |
|---|---|---|
| 1 | **szeroki test** | każdy format F1–F9 co najmniej raz, oba głosy, wszystkie koszyki długości |
| 2 | **test + kontynuacje** | formaty z tygodnia 1 po 2–3 razy; kontynuacje filmów 2 razy lepszych od mediany |
| 3 | **więcej tego, co działa** | pierwsze przesunięcie miejsc według reguły decyzji; najsłabszy format odpada albo dostaje jedną zmianę i ostatnią szansę |
| 4 | **seria i podsumowanie** | jedna seria F8 (2–3 części) z najlepszego tematu miesiąca; przegląd miesiąca: co zostaje, co wypada, co nowego testujemy |

**Stałe punkty miesiąca z GUS** (daty co miesiąc sprawdzamy w kalendarzu publikacji GUS):
- **ok. 15.:** inflacja za poprzedni miesiąc, dane ostateczne;
- **ok. 20.–21.:** płace i zatrudnienie w przedsiębiorstwach, budownictwo mieszkaniowe;
- **ok. 24.:** bezrobocie w powiatach za poprzedni miesiąc (najlepsze pod „twoją miejscowość”);
- **ostatni dzień roboczy:** szybki szacunek inflacji;
- **raz w roku:** duże publikacje (Rocznik Statystyczny, obwieszczenie o bezrobociu, nowe dane BDL) jako pretekst do serii.

**Przegląd miesiąca** (ostatnia niedziela):
- które rodziny formatów mają najlepsze mediany udostępnień i obserwujących na 100 wyświetleń;
- który głos i jaka długość;
- ile ruchu z wyszukiwarki;
- co z tego wynika dla następnego miesiąca.

Wynik przeglądu dopisujemy do `PLAN-TIKTOK.md`.

---

## 10. Co eksperymentujemy, a czego nie

**Zmieniamy swobodnie:**
- format (F1–F9 i nowe);
- długość;
- głos;
- typ haku;
- tempo;
- liczbę scen;
- dźwięk;
- porę publikacji;
- styl zakończenia;
- serie.

**Nie zmieniamy:** ram stałych z §2.

**Żeby z eksperymentów coś wynikało:**
- każdy film ma wypełnione cechy w `wyniki.csv`;
- format oceniamy po co najmniej 4 filmach, a decyzję o przesunięciu miejsc podejmujemy po grupach co najmniej 8 filmów (mediana, nie średnia);
- jeden słaby albo jeden świetny film niczego nie rozstrzyga.

**Kiedy doprecyzujemy ten plik:** po 4–6 tygodniach, gdy będzie ok. 80–120 filmów. Wtedy zawężamy formaty, długości i rytm do tego, co działa, i ten plik z „poglądowego” staje się obowiązującym.

---

## 11. Rolki zrobione wcześniej (03–17)
- Rolki 03–07 to stary format krótkich ciekawostek w starym głosie. Wrzucamy je **tylko w pierwszym tygodniu jako grupę kontrolną** (`PLAN-TIKTOK.md` §8), żeby było z czym porównać nowe formaty.
- Rolek 08–17 nie wrzucamy w obecnej formie. Ich liczby są sprawdzone, więc tematy wracają jako materiał do nowych formatów, np.:
  - 15 Kleszczów → F5 dochody gmin;
  - 16 Lesznowola → F1 portret;
  - 11 Gdańsk / Gdynia → F2 porównanie.
