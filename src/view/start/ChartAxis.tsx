// Podpisy osi pod wykresem karty: początek skali, mediana (z liczbą) i koniec skali.
// HTML, nie SVG – napisy mają stały rozmiar z tokenów, niezależnie od szerokości karty.
import { axisTicks } from '../../core/facts/chart-axis';
import type { DistEntry } from '../../core/facts/percentile-types';

export interface ChartAxisProps {
  dist: DistEntry;
  /** Pozioma ramka wykresu w jednostkach viewBox (lewy i prawy margines oraz szerokość). */
  pad?: number;
  width?: number;
}

export function ChartAxis({ dist, pad = 0, width = 320 }: ChartAxisProps) {
  const left = (pos: number) => `${((pad + pos * (width - 2 * pad)) / width) * 100}%`;
  return (
    <div className="relative h-4 w-full text-xs tabular-nums text-olowek" data-slot="chart-axis" aria-hidden={true}>
      {axisTicks(dist).map((t) => {
        // Napis przy krawędzi wyrównujemy do niej, żeby nie wychodził poza pole.
        const shift = t.kind === 'hi' || t.pos > 0.8 ? '-translate-x-full' : t.kind === 'lo' || t.pos < 0.2 ? '' : '-translate-x-1/2';
        return (
          <span key={t.kind} data-tick={t.kind} className={`absolute top-0 whitespace-nowrap ${shift}`} style={{ left: left(t.pos) }}>
            {t.kind === 'median' ? `mediana ${t.text}` : t.text}
          </span>
        );
      })}
    </div>
  );
}
