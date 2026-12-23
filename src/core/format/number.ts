/**
 * Mapa liczby miejsc po przecinku w zależności od jednostki wskaźnika.
 */
export const UNIT_FRACTION_DIGITS: Record<string, number> = {
  'osoba': 0,
  'osoby': 0,
  'zł': 0,
  '%': 1,
  'na 1000': 1,
  'na 10 tys.': 1,
  'os./km²': 1,
  'm²': 1,
  'kg na osobę': 0,
  'lata': 1,
  'szt.': 0,
  'ob.': 0,
  'gosp.': 0,
  'msc.': 0,
  'etat': 0,
  'rok': 0,
};

/**
 * Jak jednostkę pokazujemy obok liczby. GUS podaje „osoba”, a po liczbie
 * po polsku jest „osób” (72 305 osób). Klucze to jednostki z danych.
 */
const DISPLAY_UNITS: Record<string, string> = {
  'osoba': 'osób',
  'osoby': 'osób',
  'm2': 'm²',
  'km2': 'km²',
  'm3': 'm³',
  'dam3': 'dam³',
  'tys. m3': 'tys. m³',
  'lata': 'lat',
  'ob.': 'obiektów',
  'gosp.': 'gospodarstw',
};

/** Jednostka w postaci do wyświetlenia obok liczby lub w polu wyboru wskaźnika. */
export function displayUnit(unit: string): string {
  const trimmed = unit.trim();
  if (trimmed === '-' || trimmed === '–') return '';
  return DISPLAY_UNITS[trimmed] ?? trimmed;
}

/**
 * Zwraca domyślną liczbę miejsc po przecinku dla danej jednostki.
 */
export function getFractionDigits(unit?: string | null): number {
  if (!unit) {
    return 1;
  }
  const trimmed = unit.trim();
  if (trimmed in UNIT_FRACTION_DIGITS) {
    return UNIT_FRACTION_DIGITS[trimmed];
  }
  return 1;
}

/**
 * Formatuje liczbę zgodnie z polską konwencją (Intl.NumberFormat('pl-PL')).
 * Używa niełamiącej spacji jako separatora tysięcy oraz przecinka dziesiętnego.
 * Dodaje niełamiącą spację przed jednostką (np. %, zł, osób).
 * Dla null / undefined / NaN zwraca "brak danych".
 */
export function formatValue(
  value: number | null | undefined,
  unit?: string | null,
  customFractionDigits?: number,
): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'brak danych';
  }

  let fractionDigits =
    customFractionDigits ??
    (unit ? getFractionDigits(unit) : Number.isInteger(value) ? 0 : 1);

  // Niezerowa wartość nie może wyglądać jak zero (0,04 % -> „0,04”, nie „0,0”).
  if (customFractionDigits === undefined && value !== 0) {
    while (fractionDigits < 3 && Number(Math.abs(value).toFixed(fractionDigits)) === 0) {
      fractionDigits++;
    }
  }
  // Brak „-0,0”: wartość zaokrąglona do zera jest zapisywana bez minusa.
  const shown = Number(value.toFixed(fractionDigits)) === 0 ? 0 : value;

  const formatter = new Intl.NumberFormat('pl-PL', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
    useGrouping: 'always',
  });

  // W V8/ICU separatorem tysięcy jest spacja niełamiąca \u00A0 lub wąska \u202F.
  // Ujednolicamy do klasycznej spacji niełamiącej \u00A0.
  const formattedNumber = formatter
    .format(shown)
    .replace(/\u202F/g, '\u00A0');

  if (!unit) {
    return formattedNumber;
  }

  const cleanUnit = displayUnit(unit);
  if (!cleanUnit) {
    return formattedNumber;
  }

  return `${formattedNumber}\u00A0${cleanUnit}`;
}

/**
 * Formatuje źródło danych dla danej liczby / wskaźnika.
 * Wartość domyślna: "Źródło: GUS, BDL, <rok>".
 */
export function formatSource(year?: number | string | null): string {
  if (year === null || year === undefined || String(year).trim() === '') {
    return 'Źródło: GUS, BDL';
  }
  return `Źródło: GUS, BDL, ${year}`;
}
