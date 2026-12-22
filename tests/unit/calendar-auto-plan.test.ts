import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { renderMonthMarkdown } from '../../scripts/data/calendar-month-md.mjs';
import { EVENT_ONLY, OWN_TITLES, pastStatus, planOn } from '../../scripts/data/calendar-plan.mjs';
import { buildPlan, expandCron, loadWorkflows, parseWorkflow, toPoland } from '../../scripts/data/calendar-workflows.mjs';

const DIR = '.github/workflows';
const MINI = `name: 'Mini robot'
on:
  schedule:
    - cron: '10 1 * * *' # codziennie
    - cron: '30 22 * * 1'
  # - cron: '0 0 * * *'
  workflow_dispatch:
`;
const mini = parseWorkflow(MINI);
const plan = buildPlan([mini, { name: 'Bez cron', crons: [], runTargets: [] }, { name: 'CI', crons: ['0 3 * * *'], runTargets: [] }], { 'Mini robot': 'Mój robot' }, ['CI']);

describe('Kalendarz: plan z plików workflow', () => {
  it('czyta nazwę i cron (bez zakomentowanych)', () => {
    expect(mini.name).toBe('Mini robot');
    expect(mini.crons).toEqual(['10 1 * * *', '30 22 * * 1']);
  });
  it('rozwija cron: listy, zakresy, kroki, niedziela jako 7', () => {
    expect(expandCron('0 4,16 * * 1-5')).toMatchObject({ hours: [4, 16], dows: [1, 2, 3, 4, 5] });
    expect(expandCron('*/30 */12 * * 7')).toMatchObject({ minutes: [0, 30], hours: [0, 12], dows: [0] });
    expect(expandCron('0 0 1 * *')).toBeNull();
  });
  it('zamienia UTC na czas polski (zima +1, lato +2)', () => {
    expect(toPoland('2026-12-01T01:10:00Z')).toEqual({ date: '2026-12-01', time: '02:10' });
    expect(toPoland('2026-07-01T22:30:00Z')).toEqual({ date: '2026-07-02', time: '00:30' });
  });
  it('buduje plan: tytuł z mapy, bez workflowów bez cron i bez zdarzeniowych', () => {
    expect(plan.map((p: { wf: string }) => p.wf)).toEqual(['Mini robot']);
    const dzien = planOn('2026-12-02', plan); // środa: tylko cron codzienny
    expect(dzien).toEqual([{ wf: 'Mini robot', title: 'Mój robot', daily: false, at: '02:10' }]);
  });
  it('cron z poniedziałku 22:30 UTC: zimą poniedziałek 23:30, latem już wtorek 00:30', () => {
    const mon = buildPlan([parseWorkflow("name: W\non:\n  schedule:\n    - cron: '30 22 * * 1'\n")]);
    expect(planOn('2026-12-07', mon)[0].at).toBe('23:30');
    expect(planOn('2026-12-08', mon)).toEqual([]);
    expect(planOn('2026-07-06', mon)).toEqual([]);
    expect(planOn('2026-07-07', mon)[0].at).toBe('00:30');
  });
  it('workflow bez wpisu w mapie dostaje tytuł z name:', () => {
    const p = buildPlan([parseWorkflow("name: Nowy robot\non:\n  schedule:\n    - cron: '0 5 * * *'\n")], OWN_TITLES);
    expect(planOn('2026-12-01', p)[0].title).toBe('Nowy robot');
  });
  it('plan z prawdziwych workflowów zawiera roboty z cron i pomija CI/zrzuty', () => {
    const wfs = loadWorkflows(DIR);
    const real = buildPlan(wfs, OWN_TITLES, EVENT_ONLY).map((p: { wf: string }) => p.wf);
    for (const n of ['Fetch data', 'Fetch library', 'Fetch premieres', 'SEO – raport tygodniowy', 'Calendar board']) expect(real).toContain(n);
    expect(real).not.toContain('CI');
    expect(real).not.toContain('Update snapshots');
  });
});

describe('Kalendarz: wykonane także spoza planu', () => {
  const runs = [
    { wf: 'Mini robot', date: '2026-12-02', at: '2026-12-02T01:10:00Z', ok: true, conclusion: 'success', event: 'schedule', url: 'https://x/1' },
    { wf: 'BDL record', date: '2026-12-02', at: '2026-12-02T09:00:00Z', ok: true, conclusion: 'success', event: 'workflow_dispatch', url: 'https://x/2' },
    { wf: 'BDL record', date: '2026-12-02', at: '2026-12-02T09:30:00Z', ok: false, conclusion: 'failure', event: 'workflow_dispatch', url: 'https://x/3' },
    { wf: 'CI', date: '2026-12-02', at: '2026-12-02T10:00:00Z', ok: true, conclusion: 'success', event: 'push', url: 'https://x/4' },
    { wf: 'Mini robot', date: '2026-12-02', at: '2026-12-02T11:00:00Z', ok: false, conclusion: null, status: 'in_progress', event: 'schedule' },
    { wf: 'SEO – IndexNow', date: '2026-12-02', at: '2026-12-02T11:00:00Z', ok: false, conclusion: 'skipped', status: 'completed', event: 'deployment_status' },
  ];
  const st = pastStatus('2026-12-03', runs, 14, plan)['2026-12-02'];
  it('liczy przebiegi i oznacza te poza planem', () => {
    const bdl = st.ran.find((g: { wf: string }) => g.wf === 'BDL record');
    expect(bdl).toMatchObject({ total: 2, ok: 1, failed: 1, offPlan: true, url: 'https://x/3', events: ['workflow_dispatch'] });
    expect(st.ran.find((g: { wf: string }) => g.wf === 'CI')).toMatchObject({ total: 1, offPlan: true });
    expect(st.ran.find((g: { wf: string }) => g.wf === 'Mini robot')).toMatchObject({ total: 1, offPlan: false });
  });
  it('pomija trwające i pominięte przebiegi', () => {
    expect(st.ran.map((g: { wf: string }) => g.wf)).not.toContain('SEO – IndexNow');
    expect(st.ran.find((g: { wf: string }) => g.wf === 'Mini robot').total).toBe(1);
  });
  it('zachowuje statusy planu (zrobione / nie wykonano / czeka / przeniesione)', () => {
    const all = pastStatus('2026-12-04', runs, 14, plan);
    expect(all['2026-12-02'].done.map((a: { wf: string }) => a.wf)).toEqual(['Mini robot']);
    expect(all['2026-12-03'].missed.map((a: { wf: string }) => a.wf)).toEqual(['Mini robot']);
    expect(all['2026-12-04'].carried[0].from).toBe('2026-12-03');
    expect(all['2026-12-04'].waiting.length).toBe(1);
  });
  it('w pliku Markdown jest lista „Wykonano” z wynikiem, liczbą i linkiem', () => {
    const md = renderMonthMarkdown({ updated: '2026-12-03', days: {} }, runs, plan);
    expect(md).toContain('Wykonano (wszystkie przebiegi z tego dnia)');
    expect(md).toContain('- ⚠️ Nagranie odpowiedzi BDL (ręcznie) · 2 przebiegi (✅ 1, ❌ 1) · ręcznie · poza planem · [przebieg](https://x/3)');
    expect(md).toContain('- ✅ Testy (CI) · 1 przebieg · push · poza planem · [przebieg](https://x/4)');
    expect(md).toContain('- ✅ Mój robot · 1 przebieg · harmonogram · [przebieg](https://x/1)');
  });
});

describe('Kalendarz: wyzwalanie po robotach (bez pętli)', () => {
  const all = readdirSync(DIR).filter((f) => f.endsWith('.yml')).map((f) => parseWorkflow(readFileSync(`${DIR}/${f}`, 'utf8')));
  const board = all.find((w) => w.name === 'Calendar board')!;
  it('nie wyzwala sam siebie ani CI i zrzutów', () => {
    expect(board.runTargets).not.toContain('Calendar board');
    expect(board.runTargets).not.toContain('CI');
    expect(board.runTargets).not.toContain('Update snapshots');
  });
  it('nie startuje po innych robotach (bez workflow_run – dawniej pętla przez statusy Vercel)', () => {
    expect(board.runTargets).toEqual([]);
    expect(readFileSync(`${DIR}/calendar-board.yml`, 'utf8')).not.toMatch(/^\s*workflow_run:/m);
  });
  it('żaden workflow nie startuje po innym (workflow_run) – bez łańcuchów i pętli', () => {
    for (const f of readdirSync(DIR).filter((x) => x.endsWith('.yml'))) {
      expect(`${f}:${readFileSync(`${DIR}/${f}`, 'utf8')}`).not.toMatch(/^\s*workflow_run:/m);
    }
  });
  it('ma cron co 6 godzin', () => {
    expect(board.crons.map(expandCron)[0]?.hours).toEqual([0, 6, 12, 18]);
  });
});
