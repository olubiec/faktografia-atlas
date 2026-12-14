// Karty wyróżników z pliku województwa: zdanie, duża liczba, etykieta typu, źródło. Wspólne dla strony startowej,
// profilu (H03) i stron miejsc (H04) – jedno miejsce, w którym rekord staje się tekstem.
import { decodeHighlights, indicatorOf, type HighlightsShard } from './codec';
import { highlightNumber, highlightSentence, highlightSource, highlightTemplate } from './sentences';
import type { Highlight, HighlightType } from './types';

export interface HighlightCard {
  highlight: Highlight;
  /** Etykieta typu na karcie („Na tle kraju”, „Zmiana w 10 lat”…). */
  label: string;
  /** Krótka nazwa wskaźnika – tytuł karty, żeby duża liczba miała podmiot (pusta dla karty P). */
  subject: string;
  sentence: string;
  number: string;
  source: string;
  template: string;
  /** Kategoria tematyczna (config/highlights.json) – null dla karty P. */
  category: string | null;
}

const LABELS: Record<HighlightType, string> = {
  K: 'Na tle kraju',
  R: 'Rzadkość',
  M: 'Wobec typowego miejsca',
  Z: 'Zmiana w 10 lat',
  S: 'Na tle sąsiadów',
  W: 'W województwie',
  T: 'Typowo',
  P: 'Profil typowy',
  J: 'Jedyne w Polsce',
};

const M_LABEL = { gmi: 'Wobec typowej gminy', pow: 'Wobec typowego powiatu', woj: 'Wobec typowego województwa' } as const;

export function typeLabel(h: Highlight): string {
  return h.type === 'M' ? M_LABEL[h.level] : LABELS[h.type];
}

/** Karty jednostki; names: TERYT → nazwa (nazwa miejsca do karty P i województwa do typu W). */
export function highlightCards(shard: HighlightsShard | null | undefined, teryt: string, names?: ReadonlyMap<string, string>): HighlightCard[] {
  if (!shard) return [];
  return decodeHighlights(shard, teryt).map((h) => {
    const ind = indicatorOf(shard, h.indicatorId);
    const unit = ind?.[2] ?? '';
    const two = h.compare.kind === 'J' ? indicatorOf(shard, h.compare.second) : null;
    const second = two ? { subject: two[1], unit: two[2] } : undefined;
    const sentence = highlightSentence(h, { subject: ind?.[1] ?? '', unit, name: names?.get(teryt), wojName: names?.get(teryt.slice(0, 2)), second });
    return {
      highlight: h,
      label: typeLabel(h),
      subject: ind?.[1] ?? '',
      sentence,
      number: highlightNumber(h, unit),
      source: highlightSource(h, unit),
      template: highlightTemplate(h),
      category: ind?.[3] ?? null,
    };
  });
}
