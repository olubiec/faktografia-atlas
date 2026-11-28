// Klikany miesiąc na GitHubie (library/kalendarium-miesiac.md): siatka miesiąca z linkami do dni + opis każdego dnia.
// Czysta funkcja na danych z buildKalendariumDni (bez zegara, bez sieci). Zastępuje publiczną stronę /kalendarium.
const WEEKDAYS = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];
const WEEKDAY_FULL = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
const MONTHS = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
const STATE_ICON = { downloaded: '✅', waiting: '⏳', planned: '📅' };
const STATE_TEXT = { downloaded: 'pobrane', waiting: 'czeka na BDL', planned: 'zaplanowane' };

const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/[|[\]<>]/g, (c) => `\\${c}`);

/** Znaczki dnia do komórki siatki: ✅ pobrane, ⏳ czeka, 📅 zaplanowane, 📣 pomysł na media. */
function marks(day) {
  const set = new Set();
  for (const p of day?.publications ?? []) for (const [k, n] of Object.entries(p.counts)) if (n > 0) set.add(STATE_ICON[k]);
  if (day?.media?.length) set.add('📣');
  return [...set].join('');
}

function monthGrid(year, month, days) {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const last = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const offset = (first.getUTCDay() + 6) % 7; // poniedziałek = 0
  const cells = [...Array(offset).fill(''), ...Array.from({ length: last }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push('');
  const rows = [`| ${WEEKDAYS.join(' | ')} |`, `| ${WEEKDAYS.map(() => ':---:').join(' | ')} |`];
  for (let i = 0; i < cells.length; i += 7) {
    rows.push(`| ${cells.slice(i, i + 7).map((d) => {
      if (!d) return ' ';
      const key = `${year}-${pad(month)}-${pad(d)}`;
      const m = marks(days[key]);
      return days[key] ? `[**${d}**](#${key})<br>${m}` : String(d);
    }).join(' | ')} |`);
  }
  return `### ${MONTHS[month - 1]} ${year}\n\n${rows.join('\n')}`;
}

function dayBlock(date, day) {
  const wd = WEEKDAY_FULL[new Date(`${date}T00:00:00Z`).getUTCDay()];
  const out = [`### ${date}`, '', `_${wd}_`, ''];
  for (const p of day.publications) {
    const c = p.counts;
    const sum = Object.entries(STATE_TEXT).filter(([k]) => c[k] > 0).map(([k, t]) => `${STATE_ICON[k]} ${c[k]} ${t}`).join(' · ');
    out.push(`**GUS publikuje:** [${esc(p.title)}](${p.gusUrl})`, '', `<details><summary>${sum || 'brak zmiennych'} (kliknij, żeby rozwinąć)</summary>`, '');
    for (const i of p.items) out.push(`- ${STATE_ICON[i.state]} ${i.mapUrl ? `[${esc(i.name)}](${i.mapUrl})` : esc(i.name)}${i.on ? ` (${i.on})` : ''}`);
    if (p.more) out.push(`- … i ${p.more} kolejnych`);
    out.push('', '</details>', '');
  }
  if (day.media.length) {
    out.push('**📣 Pomysły na media w dniu premiery:**', '');
    for (const m of day.media) out.push(`- ${esc(m.sentence)} — **${esc(m.value)}** ([mapa](${m.mapUrl})) · ${esc(m.source)}`);
    out.push('');
  }
  return out.join('\n');
}

/** Cały plik. Miesiące: bieżący i 3 następne oraz każdy z danymi. */
export function renderMonthMarkdown(dni) {
  const days = dni.days ?? {};
  const keys = Object.keys(days);
  const [ty, tm] = dni.updated.split('-').map(Number);
  // Bieżący miesiąc + 3 następne (puste siatki, żeby było widać kolejne tygodnie) + każdy miesiąc z danymi.
  const ahead = Array.from({ length: 4 }, (_, i) => {
    const d = new Date(Date.UTC(ty, tm - 1 + i, 1));
    return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`;
  });
  const months = new Set([...ahead, ...keys.map((k) => k.slice(0, 7))]);
  const grids = [...months].sort().map((ym) => monthGrid(Number(ym.slice(0, 4)), Number(ym.slice(5)), days));
  return [
    '# Kalendarium: miesiąc po miesiącu',
    '',
    `_Odświeża robot (${dni.updated}). Nie edytuj ręcznie. Kliknij numer dnia, a przeskoczysz do jego opisu niżej._`,
    '',
    '✅ pobrane · ⏳ GUS opublikował, czekamy na BDL · 📅 zaplanowane · 📣 pomysł na media',
    '',
    ...grids.flatMap((g) => [g, '']),
    '## Dni',
    '',
    ...(keys.length ? [...keys].reverse().map((k) => dayBlock(k, days[k])) : ['_Brak dni z danymi._', '']),
  ].join('\n');
}
