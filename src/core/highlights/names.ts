// Nazwy ze słownika (config/indicator-names.json, §C10) w pliku wyróżników: zmiana nazwy widać na stronach miejsc
// od razu przy budowie strony, bez czekania na nocne przeliczenie danych.
import { cardName, type NameRules } from '../catalog/clear-name';
import type { HighlightsShard } from './codec';

/** Kopia pliku; wskaźniki główne i te bez wpisu w słowniku zostają przy swojej nazwie. */
export function withCardNames(shard: HighlightsShard, names: NameRules): HighlightsShard {
  return {
    ...shard,
    ind: shard.ind.map((x) => {
      const name = x[0].startsWith('b') ? names.ids[x[0].slice(1)] : undefined;
      return name ? [x[0], cardName(name, x[2]), x[2], x[3], x[4], x[5]] : x;
    }),
  };
}
