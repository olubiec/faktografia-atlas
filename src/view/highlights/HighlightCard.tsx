// Karta wyróżnika (docs/CIEKAWOSTKI.md §C7, §C9): etykieta typu z ikoną, duża liczba, zdanie, mini-kontekst, źródło
// i „Pokaż na mapie”. Ta sama karta w profilu (H03) i na stronie startowej (H05). Tekst tylko przez React.
import { Community, Compass, Fingerprint, GraphUp, Group, Leaderboard, Medal, Ruler, StatsUpSquare } from 'iconoir-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import type { HighlightCard as Card } from '@/core/highlights/cards';
import type { DistTuple, EndsTuple, HighlightType } from '@/core/highlights/types';
import { Icon } from '@/view/ui/Icon';
import { HighlightContext } from './HighlightContext';

const ICONS: Record<HighlightType, typeof GraphUp> = {
  K: StatsUpSquare,
  R: Medal,
  M: Ruler,
  Z: GraphUp,
  S: Community,
  W: Leaderboard,
  T: Compass,
  P: Group,
  J: Fingerprint,
};

/** Duża liczba bez długiej jednostki („27 003” + „na 1000 mieszkańców”); krótkie (%, zł) zostają przy liczbie. */
function splitNumber(number: string, unit: string): { number: string; unit: string } {
  if (unit.length > 3 && number.endsWith(` ${unit}`)) return { number: number.slice(0, -unit.length - 1), unit };
  return { number, unit: '' };
}

export interface HighlightCardProps {
  card: Card;
  /** Nazwa miejsca do podpisu na mini-wykresie. */
  name: string;
  unit: string;
  dist?: DistTuple | null;
  /** Końce skali kraju (najniższa i najwyższa wartość z nazwą miejsca). */
  ends?: EndsTuple | null;
  /** Fakt główny: pełna szerokość i większa liczba. */
  main?: boolean;
  /** Jedyne zakreślenie `korekta` ekranu (strona startowa; w profilu nigdy). */
  korekta?: boolean;
  /** Ukryta na wąskim polu do „Pokaż wszystkie” (widoczna od szerokości 2 kolumn). */
  folded?: boolean;
  /** Profil: zmiana wskaźnika i roku na mapie w tym samym widoku. */
  onShowOnMap?: (indicatorId: string, year: number) => void;
  /** Strona startowa: adres mapy z tym wskaźnikiem, rokiem i miejscem. */
  mapHref?: (indicatorId: string, year: number) => string;
  onWarm?: () => void;
  /** Napis linku do mapy na stronie startowej. */
  mapLabel?: string;
  /** Strona startowa: adres pełnego zestawienia wskaźnika (tylko wskaźniki z rankingiem, nie przeliczane). */
  rankingLink?: string;
  /** Nazwa miejsca karty w panelu (`data-slot`); strona startowa zostawia „role-card” panelu „na tle Polski”. */
  slot?: 'highlight-card' | 'role-card';
}

export function HighlightCard({ card, name, unit, dist, ends, main = false, korekta = false, folded = false, onShowOnMap, mapHref, onWarm, slot = 'highlight-card', rankingLink, mapLabel = 'Pokaż na mapie' }: HighlightCardProps) {
  const h = card.highlight;
  const id = h.indicatorId;
  const frame = korekta ? 'border-2 border-korekta' : 'border border-linia';
  const span = main ? '@xl:col-span-2' : '';
  const visibility = folded ? 'hidden @xl:flex' : 'flex';
  const big = splitNumber(card.number, unit);
  const warm = { onPointerEnter: onWarm, onTouchStart: onWarm, onFocus: onWarm };
  return (
    <article
      data-slot={slot}
      data-card="highlight"
      data-type={h.type}
      data-indicator={id ?? ''}
      data-main={main ? 'true' : undefined}
      data-folded={folded ? 'true' : undefined}
      {...(korekta ? { 'data-highlight': 'korekta' } : {})}
      className={`${visibility} min-w-0 flex-col gap-2 bg-arkusz p-4 ${frame} ${span}`}
    >
      <p className="m-0 flex items-center gap-2 text-sm font-semibold text-olowek">
        <Icon icon={ICONS[h.type]} aria-hidden={true} size={18} />
        <span className="min-w-0 break-words">{card.label}</span>
      </p>
      {card.subject && <p className="m-0 min-w-0 break-words text-base font-bold leading-snug text-tusz" data-slot="highlight-subject">{card.subject}</p>}
      <p className="m-0 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-tusz" data-slot="highlight-number">
        <span className={`min-w-0 break-words font-extrabold leading-none tabular-nums ${main ? 'text-2xl' : 'text-xl'}`}>{big.number}</span>
        {big.unit && <span className="min-w-0 break-words text-sm font-medium text-olowek">{big.unit}</span>}
      </p>
      <p className="m-0 min-w-0 break-words text-sm leading-snug text-tusz" data-slot="highlight-sentence">{card.sentence}</p>
      {/* Mini-wykres w stałej skali: na szerokiej karcie głównej nie rośnie razem z kartą. */}
      <div className="w-full max-w-sm py-1">
        <HighlightContext highlight={h} unit={unit} name={name} dist={dist} ends={ends} />
      </div>
      <p className="m-0 min-w-0 break-words text-xs text-olowek" data-slot="highlight-source">{card.source}</p>
      {id !== null && onShowOnMap && (
        <Button variant="secondary" className="self-start" onClick={() => onShowOnMap(id, h.year)} data-link="map">
          Pokaż na mapie
        </Button>
      )}
      {id !== null && !onShowOnMap && mapHref && (
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild>
            <Link to={mapHref(id, h.year)} data-link="map" {...warm}>
              {mapLabel}
            </Link>
          </Button>
          {rankingLink && (
            <Button asChild variant="secondary">
              <Link to={rankingLink} data-link="ranking" {...warm}>
                Pełne zestawienie
              </Link>
            </Button>
          )}
        </div>
      )}
    </article>
  );
}
