import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Strażnik porządku robotów (grudzień 2026): bez pętli calendar-board ↔ Vercel ↔ SEO,
// Vercel nie buduje gałęzi danych, SEO w dwóch plikach, raport tygodniowy bez duplikatów zgłoszeń.
const DIR = '.github/workflows';
const read = (f: string) => readFileSync(f, 'utf8');
const files = readdirSync(DIR).filter((f) => /\.ya?ml$/.test(f));

describe('Roboty: bez pętli', () => {
  it('Vercel nie wdraża gałęzi data/* (commity robotów nie wywołują statusów i wdrożeń)', () => {
    const vercel = JSON.parse(read('vercel.json'));
    expect(vercel.git?.deploymentEnabled?.['data/*']).toBe(false);
  });
  it('wysyłka mapy po statusie Vercel tylko dla udanego wdrożenia na main', () => {
    const seo = read(`${DIR}/seo-daily.yml`);
    expect(seo).toMatch(/github\.event\.state == 'success' && github\.event\.context == 'Vercel'/);
    expect(seo).toMatch(/contains\(github\.event\.branches\.\*\.name, 'main'\)/);
    // pozostałe zadania nie startują od statusów commitów
    const jobs = seo.slice(seo.indexOf('\njobs:\n')).split(/\n {2}(?=[a-z-]+:\n)/).slice(1);
    expect(jobs).toHaveLength(4);
    for (const job of jobs.filter((j) => !j.startsWith('sitemap:'))) expect(job).toMatch(/if: github\.event_name != 'status'/);
  });
});

describe('Roboty: uproszczony zestaw', () => {
  it('jednorazowe i scalone workflowy nie wracają', () => {
    for (const gone of ['bdl-record.yml', 'fetch-localities.yml', 'seo-daily-list.yml', 'seo-indexnow.yml', 'seo-live-check.yml', 'seo-sitemap-submit.yml', 'gsc-trend-boost.yml']) {
      expect(files).not.toContain(gone);
    }
  });
  it('seo-daily.yml ma cztery zadania ze skryptami dawnych plików', () => {
    const seo = read(`${DIR}/seo-daily.yml`);
    for (const script of ['seo/indexnow.mjs', 'seo/content-guard.mjs', 'seo/gsc-submit-sitemap.mjs', 'seo/daily-batch.mjs']) expect(seo).toContain(script);
    expect(seo).toMatch(/GSC_SERVICE_ACCOUNT: \$\{\{ secrets\.GSC_SERVICE_ACCOUNT \}\}/);
  });
  it('seo-weekly.yml: raport, a po nim mnożniki tematów (PR robota, bez scalania)', () => {
    const weekly = read(`${DIR}/seo-weekly.yml`);
    expect(weekly).toContain('scripts/seo/gsc-report.mjs');
    expect(weekly).toContain('scripts/seo/gsc-topics.mjs --write');
    expect(weekly).toMatch(/trend:\n\s+needs: report/);
    expect(weekly).not.toMatch(/gh pr merge|pulls\/[^\s]*\/merge/);
  });
  it('raport tygodniowy nie zakłada drugiego zgłoszenia na ten sam tydzień', () => {
    const script = read('scripts/seo/gsc-report.mjs');
    expect(script).toMatch(/state=open/);
    expect(script).toMatch(/i\.title === title/);
    expect(script).toMatch(/PATCH/);
  });
  it('obraz Playwright w CI i zrzutach ten sam (v1.64.1)', () => {
    for (const f of ['ci.yml', 'update-snapshots.yml']) expect(read(`${DIR}/${f}`)).toContain('mcr.microsoft.com/playwright:v1.64.1-jammy');
  });
});
