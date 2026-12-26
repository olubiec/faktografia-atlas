// Słownik zrozumiałych nazw w osobnym pliku JS (60 KB): dociągany dopiero ze spisem biblioteki albo plikiem wyróżników,
// żeby nie obciążał pierwszego wejścia na stronę. Błąd sieci = null (zostają nazwy z automatu).
import type { NameRules } from './clear-name';

let promise: Promise<NameRules | null> | null = null;

export function loadClearNames(): Promise<NameRules | null> {
  promise ??= import('../../../config/indicator-names.json').then((m) => m.default as NameRules).catch(() => {
    promise = null;
    return null;
  });
  return promise;
}
