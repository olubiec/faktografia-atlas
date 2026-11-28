// Plan robotów czytany z plików .github/workflows/*.yml (bez pakietów: proste wyrażenia regularne).
// Czyste funkcje (poza loadWorkflows, które czyta katalog). Godziny z cron (UTC) zamieniamy na czas polski.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const unq = (s) => s.trim().replace(/^(['"])(.*)\1$/, '$2');

/** Z treści pliku workflow: nazwa (`name:`), wyrażenia cron i nazwy z `workflow_run.workflows`. */
export function parseWorkflow(text) {
  const name = /^name:[ \t]*(.+?)[ \t]*$/m.exec(text)?.[1];
  const crons = [...text.matchAll(/^[ \t]*-[ \t]*cron:[ \t]*(?:'([^']*)'|"([^"]*)"|([^#\n]+?))[ \t]*(?:#.*)?$/gm)].map((m) => (m[1] ?? m[2] ?? m[3]).trim());
  const wr = /^[ \t]+workflows:[ \t]*\[(.*)\]/m.exec(text)?.[1];
  const runTargets = wr ? [...wr.matchAll(/'([^']*)'|"([^"]*)"/g)].map((m) => m[1] ?? m[2]) : [];
  return { name: name ? unq(name.replace(/[ \t]+#.*$/, '')) : null, crons, runTargets };
}

export function loadWorkflows(dir) {
  try {
    return readdirSync(dir).filter((f) => /\.ya?ml$/.test(f)).sort().map((f) => ({ file: f, ...parseWorkflow(readFileSync(path.join(dir, f), 'utf8')) })).filter((w) => w.name);
  } catch {
    return [];
  }
}

function field(str, min, max) {
  const out = new Set();
  for (const part of str.split(',')) {
    const m = /^(\*|\d+(?:-\d+)?)(?:\/(\d+))?$/.exec(part);
    if (!m) return null;
    let [lo, hi] = m[1] === '*' ? [min, max] : m[1].split('-').map(Number);
    if (!m[1].includes('-') && m[1] !== '*') hi = m[2] ? max : lo;
    for (let v = lo; v <= hi; v += Number(m[2] ?? 1)) out.add(v);
  }
  return [...out].filter((v) => v >= min && v <= max).sort((a, b) => a - b);
}

/** Cron 5-polowy → { minutes, hours, dows } (dows 0=niedziela). Dzień miesiąca/miesiąc inne niż `*` nie są obsługiwane (null). */
export function expandCron(cron) {
  const p = cron.trim().split(/\s+/);
  if (p.length !== 5 || p[2] !== '*' || p[3] !== '*') return null;
  const minutes = field(p[0], 0, 59);
  const hours = field(p[1], 0, 23);
  const dows = field(p[4].replace(/\b7\b/g, '0'), 0, 6);
  return minutes && hours && dows ? { minutes, hours, dows } : null;
}

const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
/** Chwila UTC (ISO) → { date: 'RRRR-MM-DD', time: 'GG:MM' } w czasie polskim (z zimą/latem). */
export function toPoland(iso) {
  const p = Object.fromEntries(fmt.formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}

/** Plan z listy workflowów: po jednym wpisie na workflow z cron. `skip` = nazwy zdarzeniowe, `titles` = polskie tytuły. */
export function buildPlan(workflows, titles = {}, skip = []) {
  return workflows
    .filter((w) => !skip.includes(w.name))
    .map((w) => ({ wf: w.name, title: titles[w.name] ?? w.name, crons: w.crons.map(expandCron).filter(Boolean) }))
    .filter((e) => e.crons.length)
    .map((e) => ({ ...e, daily: e.crons.every((c) => c.dows.length === 7) }));
}
