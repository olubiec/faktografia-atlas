import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { profileFromShard, type NeighbourProfile } from '@/core/facts/neighbour-compare';
import { neighbourLines, pickAnomalyCards } from '@/core/facts/anomaly-cards';
import { pickRoles, type RoleCard as Card } from '@/core/facts/roles';
import { firstNeighbour, levelOf, mapHref, placeHeading, twinView, type FactsFile, type TwinView } from '@/core/start/discoveries';
import { LEVEL_WORDS, highlightsHead, loadPlaceFacts, loadPlaceHighlights } from '@/core/start/load-discoveries';
import type { HighlightsShard } from '@/core/highlights/codec';
import { HighlightsPanel } from '@/view/highlights/HighlightsPanel';
import { panelIndicatorIds, rankingHref } from '@/core/start/panel-links';
import { loadUnits } from '@/core/data/load-atlas-data';
import { AnomalyNeighbourCard } from './AnomalyNeighbourCard';
import { NeighbourCard } from './NeighbourCard';
import { RoleCard } from './RoleCard';
import { SimilarPlace } from './SimilarPlace';

export interface PlaceFactsProps {
  teryt: string;
  /** Nazwa znana od razu po wyborze w szukajce; po przeładowaniu bierzemy ją z listy jednostek. */
  name: string | null;
  to: (href: string) => string;
  onWarm?: () => void;
  onChange: () => void;
}

type Loaded =
  | { teryt: string; twin: TwinView | null; file: FactsFile }
  | { teryt: string; error: true };

export interface PlacePanelProps {
  file: FactsFile;
  cards: Card[];
  teryt: string;
  name: string;
  names: Map<string, string> | null;
  twin: TwinView | null;
  to: (href: string) => string;
  onWarm?: () => void;
  onChange: () => void;
  /** Plik wyróżników województwa (W38-H05): gdy ma karty miejsca, zastępują one karty ról – dla gmin, powiatów i województw. */
  highlights?: HighlightsShard | null;
}

const LINK = 'text-sm text-tusz underline';

/** Panel „{Nazwa} na tle Polski” (W33-O07): karty ról, na tle sąsiada, najbardziej podobna gmina. Dane z jednego pliku województwa. */
export function PlacePanel({ file, cards, teryt, name, names, twin, to, onWarm, onChange, highlights }: PlacePanelProps) {
  const level = levelOf(teryt);
  const words = LEVEL_WORDS[level];
  const hl = useMemo(() => (highlights?.u[teryt]?.length ? highlightsHead(highlights, teryt) : null), [highlights, teryt]);
  const year = hl ? hl.year : cards.find((c) => c.year)?.year;
  const me = useMemo(() => profileFromShard(file.pct, teryt, name), [file, teryt, name]);
  // Sąsiedzi tylko z tego samego pliku (bez dodatkowych żądań); nazwy z listy jednostek.
  const neighbours = useMemo(
    () =>
      (file.near?.[teryt] ?? [])
        .map((id) => (names?.get(id) ? profileFromShard(file.pct, id, names.get(id) as string) : null))
        .filter((p): p is NeighbourProfile => p !== null),
    [file, teryt, names],
  );
  const twinName = twin ? names?.get(twin.twin) : undefined;
  // Losowe miejsce tego samego poziomu z tego samego województwa: wybór raz na wizytę panelu.
  const [seed] = useState(() => Math.random());
  const random = useMemo(() => {
    const pool = level === 'gmi' ? Object.keys(file.an?.u ?? file.pct?.u ?? {}) : Object.keys(file.near ?? {}).filter((t) => t.length === teryt.length);
    const ids = pool.filter((t) => t !== teryt);
    return ids.length ? ids[Math.floor(seed * ids.length)] : null;
  }, [file, teryt, seed, level]);
  const anyIndicator = hl?.indicatorId ?? cards.find((c) => c.indicatorId && !c.noRanking)?.indicatorId ?? 'population';
  const near = firstNeighbour(file, teryt);
  // Wskaźniki widoczne w panelu (karty i „na tle sąsiada”) – z nimi otwiera się „Pełne porównanie”.
  const shown = useMemo(
    () =>
      panelIndicatorIds(
        hl ? hl.ids : cards.filter((c) => !c.none).map((c) => c.indicatorId),
        (neighbourLines(file.an, teryt)?.lines ?? []).map((l) => l.indicatorId),
      ),
    [hl, cards, file, teryt],
  );
  const neighbourCard = file.an ? (
    <AnomalyNeighbourCard an={file.an} teryt={teryt} name={name} names={names} indicators={shown} to={to} onWarm={onWarm} />
  ) : (
    me && neighbours.length > 0 && <NeighbourCard me={me} neighbours={neighbours} indicators={shown} to={to} onWarm={onWarm} />
  );
  const heading = level === 'gmi' ? name : placeHeading(teryt, name);
  return (
    <div className="flex flex-col gap-4" data-slot="place-facts" data-teryt={teryt}>
      <div className="flex flex-col gap-1">
        <p className="m-0 text-sm font-bold uppercase tracking-wide text-olowek">{words.over}</p>
        <h3 className="m-0 text-lg font-bold leading-tight text-tusz break-words">{`${heading} na tle Polski`}</h3>
        {!hl && year && <p className="m-0 text-sm text-olowek">{`Co wyróżnia gminę w danych GUS za ${year} rok.`}</p>}
        <Button variant="secondary" className="self-start" onClick={onChange}>
          Zmień miejsce
        </Button>
      </div>
      {hl && highlights ? (
        <>
          <HighlightsPanel
            teryt={teryt}
            name={name}
            names={names}
            shard={highlights}
            korekta
            headingLevel="p"
            mapLabel="Zobacz na mapie"
            cardSlot="role-card"
            mapHref={(indicatorId, y) => to(mapHref({ indicatorId, year: y, teryt, level }))}
            rankingHref={(indicatorId, y) => to(rankingHref({ indicatorId, year: y, level }))}
            onWarm={onWarm}
          />
          {neighbourCard}
        </>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {cards.map((c, i) => (
            <RoleCard key={c.role} card={c} teryt={teryt} name={name} dist={c.indicatorId ? file.dist?.[c.indicatorId] : null} to={to} onWarm={onWarm} highlight={i === 0 && c.role === 'unusual'} />
          ))}
          {neighbourCard}
        </div>
      )}
      {twin && twinName && <SimilarPlace teryt={teryt} twin={twin} twinName={twinName} indicators={shown} to={to} onWarm={onWarm} />}
      <p className="m-0 flex flex-wrap gap-x-4 gap-y-2">
        {random && names?.get(random) && (
          <Link className={LINK} to={to(mapHref({ indicatorId: anyIndicator, year, teryt: random, level }))} onPointerEnter={onWarm}>
            {words.random}
          </Link>
        )}
        {near && (
          <Link className={LINK} to={to(mapHref({ indicatorId: anyIndicator, year, teryt, level }))} onPointerEnter={onWarm}>
            {words.near}
          </Link>
        )}
      </p>
    </div>
  );
}

/**
 * Stan B: panel „{Nazwa} na tle Polski”. Gdy plik nie ma jeszcze danych do kart (np. powiat, województwo),
 * ten sam nagłówek z krótką informacją i drogą na mapę. Nazwy (miejsca, sąsiada, bliźniaka) z listy jednostek.
 */
export function PlaceFacts({ teryt, name, to, onWarm, onChange }: PlaceFactsProps) {
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [names, setNames] = useState<Map<string, string> | null>(null);

  // Wyróżniki z tego samego województwa – jeden plik, równolegle z plikiem faktów (W38-H05).
  const [hl, setHl] = useState<{ teryt: string; shard: HighlightsShard | null } | null>(null);
  useEffect(() => {
    let cancelled = false;
    loadPlaceHighlights(teryt).then((shard) => !cancelled && setHl({ teryt, shard }));
    return () => {
      cancelled = true;
    };
  }, [teryt]);

  useEffect(() => {
    let cancelled = false;
    loadPlaceFacts(teryt)
      .then((file) => !cancelled && setLoaded({ teryt, twin: twinView(file, teryt), file }))
      .catch(() => !cancelled && setLoaded({ teryt, error: true }));
    return () => {
      cancelled = true;
    };
  }, [teryt]);

  // Lista jednostek: ta sama pamięć co szukajka i rozgrzewka mapy (jedno żądanie na wizytę).
  useEffect(() => {
    let cancelled = false;
    loadUnits()
      .then((units) => !cancelled && setNames(new Map(units.map((u) => [u.teryt, u.name]))))
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const known = name ?? names?.get(teryt) ?? null;
  const current = loaded?.teryt === teryt ? loaded : null;
  const ok = current && 'file' in current ? current : null;
  const cards = useMemo(() => (ok ? (ok.file.an ? pickAnomalyCards(ok.file.an, teryt) : pickRoles(ok.file, teryt)) : []), [ok, teryt]);

  // undefined = plik wyróżników jeszcze się wczytuje; null = brak pliku (stary deploy) → dotychczasowy panel.
  const shard = hl?.teryt === teryt ? hl.shard : undefined;
  const withHighlights = Boolean(shard?.u[teryt]?.length);
  const waiting = !current || shard === undefined;

  if (ok && known && shard !== undefined && (withHighlights || cards.length > 0)) {
    return (
      <PlacePanel file={ok.file} cards={cards} teryt={teryt} name={known} names={names} twin={ok.twin} to={to} onWarm={onWarm} onChange={onChange} highlights={withHighlights ? shard : null} />
    );
  }

  return (
    <div className="flex flex-col gap-4" data-slot="place-facts" data-teryt={teryt}>
      <div className="flex flex-col gap-1">
        <h3 className="m-0 text-lg font-bold leading-tight text-tusz break-words">{`${known ? placeHeading(teryt, known) : 'Twoje miejsce'} na tle Polski`}</h3>
        <Button variant="secondary" className="self-start" onClick={onChange}>
          Zmień miejsce
        </Button>
      </div>
      {waiting && !(current && 'error' in current) && <p className="m-0 text-sm text-olowek" role="status">Wczytujemy dane…</p>}
      {current && 'error' in current && (
        <p className="m-0 text-sm text-olowek" role="status">Nie udało się wczytać danych. Sprawdź połączenie i odśwież stronę.</p>
      )}
      {ok && !waiting && (
        <>
          <p className="m-0 text-sm text-olowek" role="status">Porównanie z całą Polską mamy na razie dla gmin. To miejsce zobaczysz na mapie.</p>
          <Button asChild variant="secondary" className="self-start">
            <Link to={to(mapHref({ indicatorId: 'population', teryt, level: levelOf(teryt) }))} data-link="map" onPointerEnter={onWarm} onTouchStart={onWarm} onFocus={onWarm}>
              Na mapie
            </Link>
          </Button>
        </>
      )}
    </div>
  );
}
