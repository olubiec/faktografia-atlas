// Źródła z biblioteki GUS (gałąź data/library) – wspólne dla panelu „na tle Polski” na stronie startowej (anomalie,
// config/anomalies.json) i dla wyróżników miejsc (config/highlights.json, docs/CIEKAWOSTKI.md §C1).
// Bierze wskaźniki, które da się porównać, i zwraca je w kształcie AnomalySource. Odczyt plików: readLibraryFile (git show), bez API BDL.
// levels: poziomy, dla których zbieramy wartości (domyślnie same gminy – strona startowa); wartości wszystkich poziomów
// są w jednym słowniku po TERYT (2, 4 i 7 znaków), na wspólnej osi lat.
export async function loadAnomalySources({ vite, readLibraryFile, units, population, levels = ["gmi"], popularOnly = true, log = console.log }) {
  const { isPopular } = await vite.ssrLoadModule('/src/core/catalog/curation.ts');
  const { valuesByTeryt } = await vite.ssrLoadModule('/src/core/library/load-library.ts');
  const { sourceKind, describeSource, perThousand, normalizeUnit, dedupeKey, PER_CAPITA_UNIT } = await vite.ssrLoadModule('/src/core/facts/anomaly-sources.ts');
  const { clearName, hasClearName, cardName } = await vite.ssrLoadModule('/src/core/catalog/clear-name.ts');
  const { default: names } = await vite.ssrLoadModule('/config/indicator-names.json');
  const available = readLibraryFile('available.json');
  if (!available?.variables) return [];
  const sources = [];
  const seen = new Set();
  for (const v of available.variables) {
    if (!levels.some((l) => v.lv?.includes(l)) || (popularOnly && !isPopular(v))) continue;
    const kind = sourceKind(v);
    // Wskaźnik bez zrozumiałej nazwy czeka na wpis w config/indicator-names.json (§C10), nie trafia do kart miejsc.
    if (!kind || !hasClearName(v, names)) continue;
    const info = describeSource(v);
    const norm = normalizeUnit(info.unit);
    const key = `${dedupeKey(info.name)}|${kind === 'count' ? PER_CAPITA_UNIT : norm.unit}`;
    if (seen.has(key)) continue;
    const raw = readLibraryFile(`values/${v.id}.json`);
    const merged = mergeLevels(raw, levels.filter((l) => v.lv?.includes(l)), units, valuesByTeryt);
    if (!merged) continue;
    let values = merged.values;
    if (norm.factor !== 1 && kind === 'rate') {
      values = Object.fromEntries(Object.entries(values).map(([t, a]) => [t, a.map((x) => (typeof x === 'number' ? x * norm.factor : x))]));
    }
    if (kind === 'count') {
      values = {};
      for (const [t, series] of Object.entries(merged.values)) {
        values[t] = series.map((x, i) => {
          const pi = population.years.indexOf(merged.years[i]);
          return pi < 0 ? null : perThousand(x, population.values[t]?.[pi]);
        });
      }
    }
    seen.add(key);
    const unit = kind === 'count' ? PER_CAPITA_UNIT : norm.unit;
    sources.push({
      id: `b${v.id}`, name: info.name, label: cardName(clearName(v, names), unit), unit, topic: info.topic,
      years: merged.years, values, derived: kind === 'count' || norm.changed, path: v.c ?? '', bdlVarId: Number(v.id),
    });
  }
  log(`biblioteka: ${sources.length} wskaźników (${levels.join(', ')}; z ${available.variables.length} zmiennych)`);
  return sources;
}

// Wartości kilku poziomów na wspólnej osi lat. Gminy bez pliku poziomu (l6) = brak źródła, jak dotąd na stronie startowej.
function mergeLevels(raw, levels, units, valuesByTeryt) {
  const key = { woj: 'l3', pow: 'l5', gmi: 'l6' };
  const parts = levels.filter((l) => raw?.[key[l]]).map((l) => valuesByTeryt(raw, l, units));
  if (!parts.length) return null;
  const years = [...new Set(parts.flatMap((p) => p.years))].sort((a, b) => a - b);
  const values = {};
  for (const p of parts) {
    const idx = p.years.map((y) => years.indexOf(y));
    for (const [t, row] of Object.entries(p.values)) {
      const out = new Array(years.length).fill(null);
      row.forEach((x, i) => { out[idx[i]] = x; });
      values[t] = out;
    }
  }
  return { years, values };
}
