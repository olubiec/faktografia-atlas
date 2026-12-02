// Raport robota wyróżników (W37-H02): pokrycie, najczęstsze fakty główne, typy i 50 losowych miejsc do przeglądu przez właściciela.
import type { FactUnit, Level } from '../facts/types';
import { highlightCards } from './cards';
import type { HighlightsShard } from './codec';
import { LEVELS, levelOfTeryt } from './prepare';
import type { HighlightsBuild } from './types';

export interface ReportInput {
  build: HighlightsBuild;
  shards: Record<string, HighlightsShard>;
  units: readonly FactUnit[];
  sources: number;
  minScore?: number;
}

const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toFixed(1).replace('.', ',')}%` : '–');
const LEVEL_NAME: Record<Level, string> = { woj: 'województwa', pow: 'powiaty', gmi: 'gminy' };

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let x = Math.imul(s ^ (s >>> 15), 1 | s);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

export function renderHighlightsReport({ build, shards, units, sources, minScore = 0.5 }: ReportInput): string {
  const names = new Map(units.map((u) => [u.teryt, u.name]));
  const perLevel = LEVELS.map((l) => `${LEVEL_NAME[l]} ${[...build.dist.values()].filter((d) => d[l]).length}`).join(', ');
  const used = new Set(Object.values(shards).flatMap((s) => s.ind.map((x) => x[0]))).size;
  const out: string[] = [
    '# H02 – przegląd wyróżników (raport robota)',
    '',
    `Źródła: ${sources} wskaźników (20 głównych + biblioteka GUS). Porównywane po progach liczby jednostek i świeżości: ${perLevel}. Trafiło do plików (jako wyróżnik co najmniej jednego miejsca): ${used}.`,
    '',
  ];
  out.push('| Poziom | Jednostek | ≥ 4 wyróżniki | ≥ 4 mocne | ≥ 6 mocnych | Najczęstszy fakt główny |', '|---|---|---|---|---|---|');
  const types = new Map<string, number>();
  for (const level of LEVELS) {
    const list = [...build.byUnit].filter(([t]) => levelOfTeryt(t) === level);
    const strong = (hs: (typeof list)[number][1]) => hs.filter((h) => h.type !== 'T' && h.type !== 'P' && h.score >= minScore).length;
    const leads = new Map<string, number>();
    for (const [, hs] of list) {
      hs.forEach((h) => types.set(h.type, (types.get(h.type) ?? 0) + 1));
      const k = hs[0] ? `${hs[0].indicatorId ?? 'P'} · ${hs[0].type}` : '–';
      leads.set(k, (leads.get(k) ?? 0) + 1);
    }
    const top = [...leads].sort((a, b) => b[1] - a[1])[0];
    out.push(`| ${LEVEL_NAME[level]} | ${list.length} | ${pct(list.filter(([, hs]) => hs.length >= 4).length, list.length)} | ${pct(list.filter(([, hs]) => strong(hs) >= 4).length, list.length)} | ${pct(list.filter(([, hs]) => strong(hs) >= 6).length, list.length)} | ${top ? `${top[0]} (${pct(top[1], list.length)})` : '–'} |`);
  }
  out.push('', `Typy wśród wybranych: ${[...types].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(' · ')}.`, '');
  out.push('## 50 losowych miejsc do przeglądu', '', 'Zaznacz zdania nudne, nieuczciwe, krzykliwe albo obraźliwe.', '');
  const pool = [...build.byUnit.keys()].sort();
  const rnd = rng(3711);
  for (let i = 0; i < 50 && pool.length; i++) {
    const [t] = pool.splice(Math.floor(rnd() * pool.length), 1);
    out.push(`### ${names.get(t) ?? t} (${t})`, '');
    for (const c of highlightCards(shards[t.slice(0, 2)], t, names)) out.push(`- ${c.label} · ${c.highlight.score.toFixed(2)}: ${c.sentence}`);
    out.push('');
  }
  return out.join('\n');
}
