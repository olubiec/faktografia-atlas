// Lista wskaźników do nazwania (robot biblioteki, scripts/data/library-names.mjs): nazwy niezrozumiałe i powtórzone.
import type { AvailableVariable } from '../indicators/registry';
import { isPopular } from './curation';
import { clearName, nameProblem, type NameRules } from './clear-name';

export interface NameIssue {
  id: string;
  name: string;
  reason: string;
  /** Ścieżka tematu GUS – podpowiedź przy nadawaniu nazwy. */
  path: string;
}

/** Problemy nazw wskaźników widocznych na stronie; pusta lista = każdy ma zrozumiałą i niepowtarzalną nazwę. */
export function nameIssues(variables: readonly AvailableVariable[], names: NameRules): NameIssue[] {
  const seen = new Map<string, string>();
  const out: NameIssue[] = [];
  for (const v of variables) {
    if (!isPopular(v)) continue;
    const name = clearName(v, names);
    const key = name.toLocaleLowerCase('pl');
    const twin = seen.get(key);
    const reason = v.id in names.ids ? null : nameProblem(name);
    if (reason || twin) out.push({ id: v.id, name, reason: reason ?? `ta sama nazwa co ${twin}`, path: v.c ?? '' });
    if (!twin) seen.set(key, v.id);
  }
  return out;
}

/** Treść podsumowania i zgłoszenia na GitHubie. */
export function renderNameIssues(issues: readonly NameIssue[], limit = 100): string {
  if (!issues.length) return 'Nazwy wskaźników: wszystkie zrozumiałe.';
  const rows = issues.slice(0, limit).map((x) => `- \`${x.id}\` ${x.name} (${x.reason}; ${x.path})`);
  const more = issues.length > limit ? [`- … i ${issues.length - limit} kolejnych`] : [];
  return [`Wskaźniki do nazwania: ${issues.length}. Niezrozumiałe nie trafiają do „Zestawień” na stronie startowej ani do kart miejsc, dopóki nie dostaną nazwy w \`config/indicator-names.json\`.`, '', ...rows, ...more].join('\n');
}
