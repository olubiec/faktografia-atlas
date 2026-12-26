// Dzień danych GUS (docs/SEO.md §6): gotowy szkic wiadomości do redakcji regionalnych. Wysyła go właściciel, nigdy automat.
// Stały szablon i liczby z public/data/values (D8); bez adresów e-mail i bez tekstu z AI.
import type { IndicatorValues } from '../profile/profile';
import { showValue } from './sentences';

export const PRESS_LABEL = 'seo-redakcje';
export interface PressInput {
  entry: { id: string; year: number };
  /** Potoczna nazwa tematu („Bezrobocie”) i jednostka. */
  topic: string;
  unit: string;
  values: IndicatorValues;
  voivodeships: readonly { teryt: string; name: string }[];
  /** Pełne adresy strony „Nowe dane” i rankingu województw. */
  newsUrl: string;
  rankingUrl: string;
}
export interface PressDraft { title: string; body: string }

export const pressTitle = (topic: string, year: number) => `Dane GUS – szkic wiadomości do redakcji: ${topic} ${year}`;

/** Zgłoszenie ze szkicem; null, gdy GUS nie podał roku dla wszystkich 16 województw. */
export function pressDraft(x: PressInput): PressDraft | null {
  const at = x.values.years.indexOf(x.entry.year);
  const rows = x.voivodeships.flatMap((v) => {
    const series = x.values.values[v.teryt];
    const [now, before] = [series?.[at], series?.[at - 1]];
    return typeof now === 'number' ? [{ name: v.name, now, before: at > 0 && typeof before === 'number' ? before : null }] : [];
  }).sort((a, b) => b.now - a.now || a.name.localeCompare(b.name, 'pl'));
  if (at < 0 || rows.length === 0 || rows.length !== x.voivodeships.length) return null;
  const show = (v: number) => showValue(v, x.unit);
  const [high, low] = [rows[0]!, rows.at(-1)!];
  // Remis: wymieniamy wszystkie województwa z tą samą wartością.
  const tied = (v: number) => rows.filter((r) => r.now === v).map((r) => r.name).join(' i ');
  const place = (now: number) => rows.filter((r) => r.now > now).length + 1;
  const regional = rows.map((r) => `| ${r.name} | ${show(r.now)} | ${r.before === null ? '–' : show(r.before)} | ${place(r.now)}. z ${rows.length} |`);
  const body = [
    `GUS podał nowe dane: **${x.topic}, ${x.entry.year}**. Strona jest już opublikowana. Dziś jest najlepszy dzień na wiadomość do redakcji.`, '',
    '1. Wybierz 5–10 redakcji, najlepiej regionalnych.', '2. Skopiuj szkic, wpisz województwo i liczby z tabeli.', '3. Wyślij ze swojej skrzynki i zamknij to zgłoszenie. Automat niczego nie wysyła.', '',
    '## Szkic', '', '```text',
    `Temat: ${x.topic} w województwie [WOJEWÓDZTWO] – nowe dane GUS za ${x.entry.year} r.`, '',
    'Dzień dobry,', '',
    `GUS opublikował dane za ${x.entry.year} r. (${x.topic.charAt(0).toLowerCase()}${x.topic.slice(1)}). W województwie [WOJEWÓDZTWO] to [WARTOŚĆ], [MIEJSCE] w Polsce od najwyższej wartości.`,
    `Najwyższa wartość: ${tied(high.now)} (${show(high.now)}), najniższa: ${tied(low.now)} (${show(low.now)}).`, '',
    `Wszystkie powiaty i mapa: ${x.rankingUrl}`, `Tabela i mapa do pobrania: ${x.rankingUrl}#pobierz`, `Co się zmieniło w rok: ${x.newsUrl}`, '',
    'Dane i mapę można wykorzystać bezpłatnie z podaniem źródła (GUS, opracowanie faktografia.eu, CC BY 4.0).', '',
    'Pozdrawiam', '```', '',
    '## Liczby dla województw', '', `| Województwo | ${x.entry.year} | ${x.entry.year - 1} | Miejsce (od najwyższej wartości) |`, '|---|---:|---:|---:|', ...regional, '',
  ];
  return { title: pressTitle(x.topic, x.entry.year), body: body.join('\n') };
}
