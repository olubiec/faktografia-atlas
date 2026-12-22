// Panel „Co wyróżnia {miejsce}” (H03, docs/CIEKAWOSTKI.md §C9): karty wyróżników z jednego pliku highlights/<WW>.json.
// Ten sam komponent w profilu na mapie i na stronie startowej (H05). Plik pobieramy przy otwarciu profilu (jeden na województwo).
import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { loadHighlightsShard } from '@/core/data/load-highlights';
import { highlightCards, type HighlightCard as Card } from '@/core/highlights/cards';
import { indicatorOf, type HighlightsShard } from '@/core/highlights/codec';
import type { DistTuple } from '@/core/highlights/types';
import { HighlightCard } from './HighlightCard';

/** Na wąskim polu (telefon, arkusz profilu) tyle kart, reszta pod „Pokaż wszystkie”. */
const FOLDED_COUNT = 4;

export interface HighlightsPanelProps {
  teryt: string;
  name: string;
  /** TERYT → nazwa (nazwa województwa do kart „W województwie”). */
  names?: ReadonlyMap<string, string> | null;
  onShowOnMap?: (indicatorId: string, year: number) => void;
  mapHref?: (indicatorId: string, year: number) => string;
  /** Plik podany z zewnątrz (testy, strona startowa); bez niego panel pobiera go sam. null = brak pliku. */
  shard?: HighlightsShard | null;
  /** Zakreślenie `korekta` na karcie głównej – tylko tam, gdzie to jedyne zakreślenie ekranu (strona startowa). */
  korekta?: boolean;
  /** Tytuł panelu: w profilu nagłówek h3 (nazwa miejsca to h2); na stronie startowej zwykły akapit pod nagłówkiem panelu miejsca. */
  headingLevel?: 3 | 'p';
  /** Napis linku do mapy (strona startowa: „Zobacz na mapie”, jak pozostałe karty startu). */
  mapLabel?: string;
  onWarm?: () => void;
  /** Strona startowa: adres pełnego zestawienia (karty wskaźników nieprzeliczanych z liczby mieszkańców). */
  rankingHref?: (indicatorId: string, year: number) => string;
  /** `data-slot` kart (strona startowa: „role-card”, jak dotychczasowe karty panelu). */
  cardSlot?: 'highlight-card' | 'role-card';
}

export interface HighlightsListProps extends Omit<HighlightsPanelProps, 'shard'> {
  shard: HighlightsShard;
  cards: Card[];
  expanded: boolean;
  onExpand: () => void;
}

/** Miejsce w bierniku do nagłówka: „gminę Wieliczka”, „powiat tatrzański”, „miasto Kraków”, „województwo małopolskie”. */
function placeAccusative(teryt: string, name: string): string {
  const bare = name.replace(/^(powiat|województwo|gmina|miasto) /iu, '');
  if (teryt.length === 2) return `województwo ${bare}`;
  if (teryt.length === 4) return Number(teryt.slice(2)) >= 61 ? `miasto ${bare}` : `powiat ${bare}`;
  return teryt.endsWith('1') ? `miasto ${bare}` : `gminę ${bare}`;
}

/** Rozkład kraju dla karty (pasek K/R/M/T). */
function distOf(shard: HighlightsShard, card: Card): DistTuple | null {
  const id = card.highlight.indicatorId;
  if (id === null) return null;
  const i = shard.ind.findIndex((x) => x[0] === id);
  return shard.dist[card.highlight.level]?.[String(i)] ?? null;
}

/** Najnowszy rok kart – do podtytułu. */
const latestYear = (cards: readonly Card[]): number | null =>
  cards.reduce<number | null>((y, c) => (y === null || c.highlight.year > y ? c.highlight.year : y), null);

/** Lista kart bez stanu (nagłówek, siatka, „Pokaż wszystkie”). */
export function HighlightsList({ teryt, name, cards, shard, expanded, onExpand, onShowOnMap, mapHref, korekta = false, headingLevel = 3, onWarm, cardSlot, rankingHref, mapLabel }: HighlightsListProps) {
  const year = latestYear(cards);
  const Heading = headingLevel === 3 ? 'h3' : 'p';
  const folding = !expanded && cards.length > FOLDED_COUNT;
  return (
    <>
      <div className="flex min-w-0 flex-col gap-1">
        <Heading id={`wyrozniki-${teryt}`} className="m-0 text-lg font-bold leading-tight text-tusz break-words">{`Co wyróżnia ${placeAccusative(teryt, name)}`}</Heading>
        {year !== null && <p className="m-0 text-sm text-olowek">{`Najciekawsze fakty z danych GUS za ${year} rok.`}</p>}
      </div>
      <div className="grid min-w-0 grid-cols-1 gap-3 @xl:grid-cols-2" data-slot="highlight-grid">
        {cards.map((c, i) => {
          const ind = indicatorOf(shard, c.highlight.indicatorId);
          const ranking = ind && ind[5] === 0 && rankingHref ? rankingHref(ind[0], c.highlight.year) : undefined;
          return (
            <HighlightCard
              key={`${c.highlight.type}-${c.highlight.indicatorId ?? 'p'}-${i}`}
              card={c}
              name={name}
              unit={ind?.[2] ?? ''}
              dist={distOf(shard, c)}
              main={i === 0}
              korekta={korekta && i === 0}
              folded={folding && i >= FOLDED_COUNT}
              onShowOnMap={onShowOnMap}
              mapHref={mapHref}
              onWarm={onWarm}
              slot={cardSlot}
              rankingLink={ranking}
              mapLabel={mapLabel}
            />
          );
        })}
      </div>
      {folding && (
        <Button variant="secondary" className="self-start @xl:hidden" onClick={onExpand} data-slot="highlights-more">
          {`Pokaż wszystkie (${cards.length})`}
        </Button>
      )}
    </>
  );
}

type Loaded = { teryt: string; shard: HighlightsShard | null };

export function HighlightsPanel(props: HighlightsPanelProps) {
  const { teryt, name, names, shard: given, headingLevel = 3 } = props;
  const Heading = headingLevel === 3 ? 'h3' : 'p';
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [expandedFor, setExpandedFor] = useState<string | null>(null);

  useEffect(() => {
    // Plik pobieramy razem z otwarciem profilu (jedno żądanie, potem z pamięci): akcje w profilu, np. „Pobierz i udostępnij”,
    // nie mogą wywoływać nowych żądań danych (test S19), więc nie czekamy na przewinięcie do sekcji.
    if (given !== undefined) return;
    let cancelled = false;
    loadHighlightsShard(teryt).then((shard) => {
      if (!cancelled) setLoaded({ teryt, shard });
    });
    return () => {
      cancelled = true;
    };
  }, [given, teryt]);

  // undefined = jeszcze nie wiemy (ładowanie), null = brak pliku albo błąd.
  const shard = given !== undefined ? given : loaded?.teryt === teryt ? loaded.shard : undefined;
  const cards = useMemo(() => (shard ? highlightCards(shard, teryt, names ?? undefined) : []), [shard, teryt, names]);

  // Plik jest, ale miejsce nie ma wyróżników – panel znika (lista wskaźników zostaje).
  if (shard && cards.length === 0) return null;
  return (
    <section aria-labelledby={`wyrozniki-${teryt}`} className="@container flex min-w-0 flex-col gap-3" data-slot="highlights-panel" data-teryt={teryt}>
      {shard ? (
        <HighlightsList {...props} shard={shard} cards={cards} expanded={expandedFor === teryt} onExpand={() => setExpandedFor(teryt)} />
      ) : (
        <>
          <Heading id={`wyrozniki-${teryt}`} className="m-0 text-lg font-bold leading-tight text-tusz break-words">{`Co wyróżnia ${placeAccusative(teryt, name)}`}</Heading>
          <p className="m-0 text-sm text-olowek" aria-live="polite">
            {shard === null ? 'Nie udało się wczytać ciekawostek. Sprawdź połączenie i odśwież stronę.' : 'Wczytujemy ciekawostki z danych GUS…'}
          </p>
        </>
      )}
    </section>
  );
}
