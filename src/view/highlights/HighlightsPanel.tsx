// Panel „Co wyróżnia {miejsce}” (H03, KONCEPT-WYROZNIKI §9): karty wyróżników z jednego pliku highlights/<WW>.json.
// Ten sam komponent w profilu na mapie i na stronie startowej (H05). Plik pobieramy, gdy sekcja zbliża się do ekranu.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { loadHighlightsShard } from '@/core/data/load-highlights';
import { highlightCards, type HighlightCard as Card } from '@/core/highlights/cards';
import { indicatorOf, type HighlightsShard } from '@/core/highlights/codec';
import type { DistTuple } from '@/core/highlights/types';
import { useNearViewport } from '@/view/start/useNearViewport';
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
  /** Poziom nagłówka: w profilu h3 (nazwa miejsca to h2), na stronie startowej h4. */
  headingLevel?: 3 | 4;
  onWarm?: () => void;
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
export function HighlightsList({ teryt, name, cards, shard, expanded, onExpand, onShowOnMap, mapHref, korekta = false, headingLevel = 3, onWarm }: HighlightsListProps) {
  const year = latestYear(cards);
  const Heading = headingLevel === 3 ? 'h3' : 'h4';
  const folding = !expanded && cards.length > FOLDED_COUNT;
  return (
    <>
      <div className="flex min-w-0 flex-col gap-1">
        <Heading id={`wyrozniki-${teryt}`} className="m-0 text-lg font-bold leading-tight text-tusz break-words">{`Co wyróżnia ${placeAccusative(teryt, name)}`}</Heading>
        {year !== null && <p className="m-0 text-sm text-olowek">{`Najciekawsze fakty z danych GUS za ${year} rok.`}</p>}
      </div>
      <div className="grid min-w-0 grid-cols-1 gap-3 @xl:grid-cols-2" data-slot="highlight-grid">
        {cards.map((c, i) => (
          <HighlightCard
            key={`${c.highlight.type}-${c.highlight.indicatorId ?? 'p'}-${i}`}
            card={c}
            name={name}
            unit={indicatorOf(shard, c.highlight.indicatorId)?.[2] ?? ''}
            dist={distOf(shard, c)}
            main={i === 0}
            korekta={korekta && i === 0}
            folded={folding && i >= FOLDED_COUNT}
            onShowOnMap={onShowOnMap}
            mapHref={mapHref}
            onWarm={onWarm}
          />
        ))}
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
  const Heading = headingLevel === 3 ? 'h3' : 'h4';
  const ref = useRef<HTMLElement>(null);
  const near = useNearViewport(ref);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [expandedFor, setExpandedFor] = useState<string | null>(null);

  useEffect(() => {
    if (given !== undefined || !near) return;
    let cancelled = false;
    loadHighlightsShard(teryt).then((shard) => {
      if (!cancelled) setLoaded({ teryt, shard });
    });
    return () => {
      cancelled = true;
    };
  }, [given, near, teryt]);

  // undefined = jeszcze nie wiemy (ładowanie), null = brak pliku albo błąd.
  const shard = given !== undefined ? given : loaded?.teryt === teryt ? loaded.shard : undefined;
  const cards = useMemo(() => (shard ? highlightCards(shard, teryt, names ?? undefined) : []), [shard, teryt, names]);

  // Plik jest, ale miejsce nie ma wyróżników – panel znika (lista wskaźników zostaje).
  if (shard && cards.length === 0) return null;
  return (
    <section ref={ref} aria-labelledby={`wyrozniki-${teryt}`} className="@container flex min-w-0 flex-col gap-3" data-slot="highlights-panel" data-teryt={teryt}>
      {shard ? (
        <HighlightsList {...props} shard={shard} cards={cards} expanded={expandedFor === teryt} onExpand={() => setExpandedFor(teryt)} />
      ) : (
        <>
          <Heading id={`wyrozniki-${teryt}`} className="m-0 text-lg font-bold leading-tight text-tusz break-words">{`Co wyróżnia ${placeAccusative(teryt, name)}`}</Heading>
          <p className="m-0 text-sm text-olowek" role="status">
            {shard === null ? 'Nie udało się wczytać ciekawostek. Sprawdź połączenie i odśwież stronę.' : 'Wczytujemy ciekawostki z danych GUS…'}
          </p>
        </>
      )}
    </section>
  );
}
