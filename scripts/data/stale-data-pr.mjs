// Alarm, gdy nocne dane GUS (PR z gałęzi data/nightly) czekają na scalenie dłużej niż 3 dni.
// Bez niego robot codziennie kończył się na zielono, a dane stały (PR #795, grudzień 2026: CI padło raz i nikt go nie ponowił).
// Jedno otwarte zgłoszenie; zamyka się samo, gdy PR zniknie. Uruchamia merge-data.yml. Niczego nie scala.
import { pathToFileURL } from 'node:url';

export const STALE_DAYS = 3;
export const STALE_TITLE = 'Dane GUS czekają na scalenie ponad 3 dni';

const REASON = {
  failure: 'Testy (CI) na tym PR zakończyły się błędem i nikt ich nie ponowił.',
  success: 'Testy (CI) są zielone, ale GitHub nie scalił PR (np. konflikt z main).',
  running: 'Testy (CI) jeszcze trwają.',
  none: 'Testy (CI) nie zostały uruchomione dla ostatniej zmiany.',
};

/** Treść zgłoszenia albo null, gdy PR nie ma lub czeka krócej niż 3 dni. */
export function staleAlarm(pr, run, now) {
  if (!pr) return null;
  const days = Math.floor((now - Date.parse(pr.created_at)) / 86_400_000);
  if (days < STALE_DAYS) return null;
  const state = !run ? 'none' : run.status !== 'completed' ? 'running' : run.conclusion === 'success' ? 'success' : 'failure';
  return [
    `Nowe dane GUS czekają ${days} dni: ${pr.html_url}. Strona pokazuje w tym czasie starsze dane.`, '',
    `**Dlaczego:** ${REASON[state]}${run ? ` Przebieg: ${run.html_url}` : ''}`, '',
    '**Co zrobić:** Actions → CI → Run workflow → gałąź `data/nightly`. Gdy testy przejdą, dane scalą się same w ciągu kilku godzin. Gdy znów padną, wklej link do przebiegu w rozmowie z Claude.', '',
    '_To zgłoszenie zamknie się samo po scaleniu danych._',
  ].join('\n');
}

async function main() {
  const { GITHUB_REPOSITORY: repo, GH_TOKEN: token, BRANCH: branch = 'data/nightly' } = process.env;
  const api = async (route, method = 'GET', body = undefined) => {
    const res = await fetch(`https://api.github.com/repos/${repo}${route}`, {
      method, headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
      body: body && JSON.stringify(body), signal: AbortSignal.timeout(30_000),
    });
    if (!res.ok) throw new Error(`${method} ${route.split('?')[0]} → HTTP ${res.status}`);
    return res.json();
  };
  const [pr] = await api(`/pulls?state=open&head=${repo.split('/')[0]}:${branch}`);
  const run = pr ? (await api(`/actions/workflows/ci.yml/runs?head_sha=${pr.head.sha}&per_page=1`)).workflow_runs[0] : null;
  const body = staleAlarm(pr, run, Date.now());
  const open = (await api('/issues?state=open&per_page=100')).find((i) => !i.pull_request && i.title === STALE_TITLE);
  if (body && open) await api(`/issues/${open.number}`, 'PATCH', { body });
  else if (body) await api('/issues', 'POST', { title: STALE_TITLE, body });
  else if (open && !pr) await api(`/issues/${open.number}`, 'PATCH', { state: 'closed' });
  console.log(body ? 'Dane czekają ponad 3 dni – zgłoszenie jest otwarte.' : 'Dane nie zalegają.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main().catch((err) => console.log(`::warning::Alarm o zaległych danych: ${err.message}`));
