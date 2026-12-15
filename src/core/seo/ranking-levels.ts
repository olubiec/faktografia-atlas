// Poziomy rankingów wskaźnika głównego (strony /ranking, spis rankingów, tematy).
import type { Unit } from '../units/types';

/** Same województwa, gdy GUS nie podaje niższych poziomów (minLevel „woj”, np. inflacja); inaczej województwa, powiaty, gminy. */
export function mainRankingLevels(ind: object): readonly Unit['level'][] {
  return 'minLevel' in ind && ind.minLevel === 'woj' ? ['woj'] : ['woj', 'pow', 'gmi'];
}
