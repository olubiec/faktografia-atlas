import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { upcomingPeaks, type CalendarPeak } from '../../src/core/facts/calendar';

// W40-S07: kalendarz popytu – coroczne daty, przy których rośnie liczba pytań o nasze tematy (config/facts.json → calendarPeaks).
const config = JSON.parse(readFileSync('config/facts.json', 'utf8')) as { calendarPeaks: CalendarPeak[] };
const peaks = config.calendarPeaks;
const groups = new Set((JSON.parse(readFileSync('config/indicators.json', 'utf8')) as { group: string }[]).map((i) => i.group));

/** Czy „MM-DD” to istniejący dzień (rok przestępny, żeby 29 lutego też przeszedł). */
const realDay = (mmdd: string): boolean => {
  const m = /^(\d{2})-(\d{2})$/.exec(mmdd);
  if (!m) return false;
  const d = new Date(Date.UTC(2024, Number(m[1]) - 1, Number(m[2])));
  return d.getUTCMonth() === Number(m[1]) - 1 && d.getUTCDate() === Number(m[2]);
};

describe('W40-S07 kalendarz popytu', () => {
  it('każdy wpis: istniejący dzień „MM-DD”, grupa z config/indicators.json, label ≤ 80 znaków', () => {
    expect(realDay('02-30')).toBe(false);
    expect(realDay('13-01')).toBe(false);
    expect(peaks.filter((p) => !realDay(p.date))).toEqual([]);
    expect(peaks.filter((p) => !groups.has(p.group))).toEqual([]);
    expect(peaks.filter((p) => p.label.trim() === '' || p.label.length > 80)).toEqual([]);
  });

  it('co najmniej 17 wpisów, bez duplikatów daty w tej samej grupie; 7 dotychczasowych zostaje', () => {
    expect(peaks.length).toBeGreaterThanOrEqual(17);
    const keys = peaks.map((p) => `${p.group}|${p.date}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const key of ['Praca|01-22', 'Pieniądze|03-31', 'Ludność|06-15', 'Życie|07-01', 'Życie|09-01', 'Pieniądze|10-15', 'Mieszkania|11-15']) {
      expect(keys).toContain(key);
    }
  });

  it('ferie zimowe nie wchodzą w okno 2–4 tygodni z końca grudnia (styczeń zostaje dla płac i bezrobocia)', () => {
    expect(upcomingPeaks(config, new Date('2026-12-30T10:00:00Z')).map((p) => p.group)).toEqual(['Praca']);
  });

  it('upcomingPeaks(10 kwietnia, 0, 28) zwraca Dzień Ziemi i termin PIT', () => {
    const out = upcomingPeaks(config, new Date('2027-04-10T10:00:00Z'), 0, 28);
    const earth = out.find((p) => p.date === '04-22');
    const pit = out.find((p) => p.date === '04-30');
    expect(earth).toMatchObject({ group: 'Środowisko', on: '2027-04-22', inDays: 12 });
    expect(earth?.label).toMatch(/Dzień Ziemi/);
    expect(pit).toMatchObject({ group: 'Pieniądze', on: '2027-04-30', inDays: 20 });
    expect(pit?.label).toMatch(/PIT/);
    expect(out.every((p) => p.inDays >= 0 && p.inDays <= 28)).toBe(true);
  });
});
