import { useEffect, useLayoutEffect, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { coverForMap } from './mapCover';
import { isFrugalNetwork, preloadMap, preloadMapData } from './preloadMap';
import { StartBackground } from './StartBackground';
import { useReducedMotion } from '@/view/map/hooks/useReducedMotion';
import { SiteLayout } from '../layout/SiteLayout';
import { JsonLd } from '../layout/JsonLd';
import { organizationLd, websiteLd } from '@/core/seo/json-ld';
import { Button } from '@/components/ui/button';
import { homeSearch } from '@/core/url/home';
import { Discoveries } from './Discoveries';
import { START_SITE_NAME, START_TAGLINE } from '@/core/start/copy';
import { removeStartShell } from '@/core/seo/start-shell';

/** Dane mapy rozgrzewamy dopiero po tym czasie (po „networkidle” strony), żeby `/` ładowała się lekko. */
// Kod mapy (ok. 1,3 MB) nie jest „na zapas” zaraz po starcie: najpierw strona ma być lekka (Lighthouse: TBT, nieużywany JS).
// Pobieramy go, gdy przeglądarka odpoczywa, po dłuższej chwili; zamiar użytkownika (dotyk, najechanie) uruchamia to od razu.
const CODE_PRELOAD_MS = 8000;
const DATA_PRELOAD_MS = 10000;

const STEPS = [
  '1. Wybierz dane, np. bezrobocie albo ludność.',
  '2. Dotknij miejsca na mapie.',
  '3. Zobacz profil i porównaj z innym miejscem.',
];

/** Dopisuje do linku parametry techniczne (`e2e`, `logo`, `tune`) z bieżącego adresu. */
function withTech(href: string, search: string): string {
  const tech = homeSearch(search);
  if (!tech) return href;
  return href + (href.includes('?') ? '&' : '?') + tech.slice(1);
}

/**
 * Prosty ekran startowy (`/`): baner z hasłem na dole mapy, 3 kroki, przycisk „Otwórz mapę” i „Odkrycia” (Discoveries.tsx).
 * Tło: animowany obrys Polski (dwa małe pliki: obrys i start.json), bez kodu mapy i bez wartości wskaźników.
 * „Otwórz mapę”: okładka z kopią obrysu przykrywa ekran na czas ładowania mapy (mapCover.ts).
 */
export function StartPage() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const to = (href: string) => withTech(href, search);

  // Statyczna powłoka z builda (h1 widoczny przed JS) znika w tym samym malowaniu, w którym pojawia się ta strona.
  useLayoutEffect(() => removeStartShell(), []);

  // Po wczytaniu strony (w wolnej chwili) pobieramy kod mapy, a chwilę później jej dane (nie przy oszczędzaniu danych).
  useEffect(() => {
    let idleId: number | undefined;
    const codeId = window.setTimeout(() => {
      if (isFrugalNetwork()) return;
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(preloadMap, { timeout: 4000 });
      else preloadMap();
    }, CODE_PRELOAD_MS);
    const dataId = window.setTimeout(() => {
      if (!isFrugalNetwork()) preloadMapData();
    }, DATA_PRELOAD_MS);
    return () => {
      window.clearTimeout(codeId);
      window.clearTimeout(dataId);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
    };
  }, []);

  // Zamiar otwarcia mapy (najechanie, dotyk, fokus): kod i dane od razu.
  const warm = () => {
    preloadMap();
    preloadMapData();
  };

  // Okładka z kopią obrysu przykrywa ekran od razu (reakcja na klik) i znika, gdy mapa jest gotowa.
  const enter = (href: string) => {
    coverForMap(document.querySelector('[data-slot="start-background"] svg'), !reduced.current);
    navigate(to(href));
  };
  const openMap = (e: MouseEvent<HTMLAnchorElement>) => {
    // Kliknięcie z klawiszem (nowa karta): zwykła nawigacja linku.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    // Mapa otwiera się ze wskaźnikiem, który tło pokazuje teraz: okładka i mapa mają te same kolory.
    const id = document.querySelector('[data-slot="start-background"] svg')?.getAttribute('data-indicator');
    enter(id ? `/mapa?i=${encodeURIComponent(id)}` : '/mapa');
  };
  // Stuknięcie w województwo na tle: mapa otwiera się na nim, ze wskaźnikiem z tła.
  const pickRegion = (teryt: string, indicatorId: string) => {
    warm();
    enter(`/mapa?i=${indicatorId}&u=${teryt}`);
  };

  return (
    <SiteLayout
      meta={{
        title: 'Faktografia',
        description: 'Sprawdź dane swojej miejscowości i okolicy na tle całej Polski, na danych GUS.',
      }}
    >
      <JsonLd data={[websiteLd(), organizationLd()]} />
      <div className="relative isolate">
        {/* Mapa w całości widoczna; na jej dole półprzezroczysty baner (ok. 1/3 wysokości) z hasłem, bez przerwy łączy się z treścią pod spodem. */}
        <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-6 md:px-8 md:pb-16">
          <div className="relative">
            <StartBackground onPick={pickRegion} />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-1/3 items-center bg-kalka/70 px-4 md:px-8">
              <h1 className="m-0 font-extrabold tracking-[-0.02em] text-tusz">
                <span className="sr-only">{START_SITE_NAME}</span>{' '}
                <span className="text-lg md:text-2xl">{START_TAGLINE}</span>
              </h1>
            </div>
          </div>
          <div className="flex flex-col gap-6 bg-kalka/95 p-4">
            <ol className="m-0 flex list-none flex-col gap-2 p-0 text-sm text-tusz">
              {STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div>
              <Button asChild>
                <Link
                  to={to('/mapa')}
                  onClick={openMap}
                  onPointerEnter={warm}
                  onTouchStart={warm}
                  onFocus={warm}
                >
                  Otwórz mapę
                </Link>
              </Button>
            </div>
          </div>

          <Discoveries to={to} onWarm={warm} />
        </div>
      </div>
    </SiteLayout>
  );
}
