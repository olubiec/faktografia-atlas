// W40-S07: kalendarz popytu – coroczne daty, przy których rośnie liczba pytań o nasze tematy.
import { describe, expect, it } from 'vitest';
import factsConfig from '../../config/facts.json';
import indicators from '../../config/indicators.json';
import { upcomingPeaks, type CalendarPeak } from '../../src/core/facts/calendar';

const peaks: CalendarPeak[] = factsConfig.calendarPeaks;
const groups = new Set(indicators.map((i: { group: string }) => i.group));

/** Czy „MM-DD” to istniejący dzień (29 lutego dopuszczony, bo jest w latach przestępnych). */
function isValidDay(date: string): boolean {
  const m = /^(\d{2})-(\d{2})$/.exec(date);
  if (!m) return false;
  const month = Number(m[1]);
  const day = Number(m[2]);
  const at = new Date(Date.UTC(2028, month - 1, day));
  return at.getUTCMonth() === month - 1 && at.getUTCDate() === day;
}

describe('W40-S07 kalendarz popytu', () => {
  it('sprawdzanie daty odrzuca nieistniejące dni', () => {
    expect(isValidDay('04-22')).toBe(true);
    expect(isValidDay('02-29')).toBe(true);
    expect(isValidDay('02-30')).toBe(false);
    expect(isValidDay('13-01')).toBe(false);
    expect(isValidDay('4-22')).toBe(false);
  });

  it('każdy wpis ma poprawną datę „MM-DD”, grupę z config/indicators.json i krótki opis', () => {
    expect(peaks.filter((p) => !isValidDay(p.date))).toEqual([]);
    expect(peaks.filter((p) => !groups.has(p.group))).toEqual([]);
    expect(peaks.filter((p) => p.label.trim().length === 0 || p.label.length > 80)).toEqual([]);
  });

  it('co najmniej 17 wpisów, bez powtórzonej daty w tej samej grupie', () => {
    expect(peaks.length).toBeGreaterThanOrEqual(17);
    const keys = peaks.map((p) => `${p.group}|${p.date}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('zostaje 7 dotychczasowych wpisów (publikacje GUS i sezony)', () => {
    const dates = peaks.map((p) => `${p.date} ${p.group}`);
    for (const old of ['01-22 Praca', '03-31 Pieniądze', '06-15 Ludność', '07-01 Życie', '09-01 Życie', '10-15 Pieniądze', '11-15 Mieszkania']) {
      expect(dates).toContain(old);
    }
  });

  it('10 kwietnia w oknie 0–28 dni są Dzień Ziemi i termin PIT', () => {
    const found = upcomingPeaks(factsConfig, new Date('2027-04-10T10:00:00Z'), 0, 28);
    const earth = found.find((p) => p.date === '04-22');
    const pit = found.find((p) => p.date === '04-30');
    expect(earth?.group).toBe('Środowisko');
    expect(earth?.label).toContain('Dzień Ziemi');
    expect(earth?.inDays).toBe(12);
    expect(pit?.group).toBe('Pieniądze');
    expect(pit?.label).toContain('PIT');
    expect(pit?.inDays).toBe(20);
  });
});
