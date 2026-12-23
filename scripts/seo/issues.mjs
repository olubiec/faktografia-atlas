// Zgłoszenia na GitHubie przez gh (GH_TOKEN w zadaniu CI): odczyt tytułów i zakładanie bez duplikatów.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
const gh = async (...args) => (await run('gh', args)).stdout;

/** Tytuły zgłoszeń z etykietą, otwartych i zamkniętych. Błąd leci dalej: bez listy nie zakładamy nic, żeby nie było duplikatów. */
export async function issueTitles(label) {
  return JSON.parse(await gh('issue', 'list', '--label', label, '--state', 'all', '--limit', '200', '--json', 'title')).map((i) => i.title);
}

export async function createIssue({ title, body, label, description, color = '1D76DB' }) {
  await gh('label', 'create', label, '--color', color, '--description', description).catch(() => {}); // etykieta już jest
  return (await gh('issue', 'create', '--title', title, '--label', label, '--body', body)).trim();
}
