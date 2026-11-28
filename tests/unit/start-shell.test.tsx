import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('react-router', () => ({
  useNavigate: () => () => undefined,
  useLocation: () => ({ search: '' }),
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock('../../src/view/layout/SiteLayout', () => ({ SiteLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock('../../src/view/start/StartBackground', () => ({ StartBackground: () => null }));
vi.mock('../../src/view/start/preloadMap', () => ({ preloadMap: () => undefined }));

import { StartPage } from '../../src/view/start/StartPage';
import { START_SITE_NAME, START_TAGLINE } from '../../src/core/start/copy';
import { START_SHELL_ID, bannerFontPreloads, START_SHELL_SCRIPT, injectStartShell, removeStartShell, renderStartShell } from '../../src/core/seo/start-shell';

const index = fs.readFileSync(path.resolve(__dirname, '../../index.html'), 'utf8');
const h1Text = (html: string) =>
  (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

describe('Powłoka startu (prerender `/`)', () => {
  it('ma h1 z tą samą treścią co StartPage (jedno źródło tekstu)', () => {
    const page = h1Text(renderToString(<StartPage />));
    expect(page).toBe(`${START_SITE_NAME} ${START_TAGLINE}`);
    expect(h1Text(renderStartShell())).toBe(page);
  });

  it('wstawia się przed #root, z jednym h1 i skryptem zdejmującym ją poza `/`', () => {
    const out = injectStartShell(index);
    expect(out.indexOf(`id="${START_SHELL_ID}"`)).toBeLessThan(out.indexOf('<div id="root">'));
    expect(out).toContain(`<script>${START_SHELL_SCRIPT}</script>`);
    expect(out).toContain('<div id="root">'); // zapasowa treść #root zostaje (trasy poza `/`, brak JS)
    expect(renderStartShell().match(/<h1/g)).toHaveLength(1);
  });

  it('preload fontów 800 z arkusza CSS trafia do head', () => {
    const css = '@font-face{font-weight:800;src:url(/assets/a-800.woff2)format("woff2"),url(/assets/a-800.woff)}@font-face{font-weight:400;src:url(/assets/b-400.woff2)}';
    const links = bannerFontPreloads(css);
    expect(links).toBe('<link rel="preload" href="/assets/a-800.woff2" as="font" type="font/woff2" crossorigin>');
    expect(injectStartShell(index, links)).toMatch(/<link rel="preload"[^>]*><\/head>/);
  });

  it('bez #root w szablonie zgłasza błąd', () => {
    expect(() => injectStartShell('<html></html>')).toThrow('Brak <div id="root">');
  });

  it('removeStartShell zdejmuje element i nie psuje się bez niego', () => {
    const remove = vi.fn<() => void>();
    removeStartShell({ getElementById: () => ({ remove }) as unknown as HTMLElement });
    expect(remove).toHaveBeenCalledOnce();
    expect(() => removeStartShell({ getElementById: () => null })).not.toThrow('Brak <div id="root">');
  });
});
