// Karta roli panelu „{Gmina} na tle Polski” (W33-O07, docs/KONCEPT-ODKRYCIA-V2.md §3).
import { ArrowDownCircle, ArrowUpCircle, GraphUp, StatsUpSquare, WarningCircle } from 'iconoir-react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import type { RoleCard as Card, RoleId } from '@/core/facts/roles';
import type { DistEntry } from '@/core/facts/percentile-types';
import { bigNumber, levelOf, mapHref, resolveIndicator } from '@/core/start/discoveries';
import { rankingHref } from '@/core/start/panel-links';
import { Icon } from '@/view/ui/Icon';
import { ShareFact } from './ShareFact';
import { RoleChart } from './RoleChart';
import { useNearViewport } from './useNearViewport';
import { useRoleSeries } from './useRoleSeries';

const LABEL: Record<RoleId, { text: string; icon: typeof GraphUp }> = {
  unusual: { text: 'Najbardziej nietypowe', icon: WarningCircle },
  extreme: { text: 'Na krańcu rozkładu', icon: StatsUpSquare },
  strong: { text: 'Mocna strona', icon: ArrowUpCircle },
  weak: { text: 'Słabsza strona', icon: ArrowDownCircle },
  change: { text: 'Największa zmiana w 10 lat', icon: GraphUp },
};

export interface RoleCardProps {
  card: Card;
  teryt: string;
  name: string;
  dist?: DistEntry | null;
  to: (href: string) => string;
  onWarm?: () => void;
  /** Jedyne zakreślenie ekranu (karta „Najbardziej nietypowe”). */
  highlight?: boolean;
}

export function RoleCard({ card, teryt, name, dist, to, onWarm, highlight = false }: RoleCardProps) {
  const label = LABEL[card.role];
  const ref = useRef<HTMLElement>(null);
  // Serię roczną karty „zmiana” pobieramy dopiero, gdy karta zbliży się do ekranu.
  const near = useNearViewport(ref);
  const roleSeries = useRoleSeries(card, teryt, near);
  const ind = card.indicatorId ? resolveIndicator(card.indicatorId) : null;
  // Karta z pliku anomalii niesie własną jednostkę i rozkład; starsze karty biorą je z configu wskaźników.
  const unitLabel = card.unit ?? ind?.unit;
  const distribution = card.dist ?? dist;
  const level = levelOf(teryt);
  const href = card.indicatorId ? mapHref({ indicatorId: card.indicatorId, year: card.year, teryt, level }) : '';
  const ranking = card.indicatorId ? rankingHref({ indicatorId: card.indicatorId, year: card.year, level }) : '';
  const big = !card.none && card.value !== undefined && unitLabel !== undefined ? bigNumber(card.value, unitLabel) : null;
  // Wartość i jednostka stoją już w dużej liczbie – w źródle zostaje sama instytucja i rok.
  const source = big ? card.source.split(' · ')[0] : card.source;
  const warm = { onPointerEnter: onWarm, onTouchStart: onWarm, onFocus: onWarm };
  // Udostępniamy adres mapy z tym wskaźnikiem i miejscem (pełny, z domeną).
  const link = `${typeof window === 'undefined' ? '' : window.location.origin}${href}`;
  const frame = highlight ? 'border-2 border-korekta' : 'border border-linia';
  return (
    <article ref={ref} data-slot="role-card" data-role={card.role} {...(highlight ? { 'data-highlight': 'korekta' } : {})} className={`flex min-w-0 flex-col gap-3 bg-arkusz p-4 ${frame}`}>
      <h4 className="m-0 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-olowek">
        <Icon icon={label.icon} aria-hidden={true} size={18} />
        {label.text}
      </h4>
      <p className="m-0 text-base font-semibold leading-snug text-tusz break-words">{card.main}</p>
      {!card.none && unitLabel !== undefined && card.value !== undefined && distribution && distribution.b.length > 0 && (
        <RoleChart card={card} dist={distribution} value={card.value} name={name} unitLabel={unitLabel} caption={!big} series={roleSeries?.series} edges={roleSeries?.edges} />
      )}
      {/* Najpierw punkt odniesienia (mniejszy), niżej wartość tej gminy (duża liczba). */}
      {card.reference && <p className="m-0 text-sm text-olowek" data-slot="role-reference">{card.reference}</p>}
      {big && (
        <p className="m-0 flex min-w-0 flex-wrap items-baseline gap-x-2 text-tusz" data-slot="role-value">
          <span className="text-sm font-semibold">{`${name}:`}</span>
          <span className="min-w-0 break-words text-lg font-extrabold leading-none tabular-nums">{big.number}</span>
          {big.unit && <span className="text-sm font-medium text-olowek">{big.unit}</span>}
        </p>
      )}
      {source && <p className="m-0 text-xs text-olowek" data-slot="role-source">{source}</p>}
      {!card.none && card.indicatorId && (
        <div className="flex flex-wrap items-center gap-3">
          {!card.noRanking && (
            <>
              <Button asChild>
                <Link to={to(href)} data-link="map" {...warm}>
                  Zobacz na mapie
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to={to(ranking)} data-link="ranking" {...warm}>
                  Pełne zestawienie
                </Link>
              </Button>
            </>
          )}
          <ShareFact place={name} card={card} link={link} />
        </div>
      )}
    </article>
  );
}
