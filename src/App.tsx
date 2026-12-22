import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router';
import { legacyRedirect, libraryRedirect } from './core/url/legacy-links';
import { cleanupLegacyStorage } from './core/profile/legacy-cleanup';
import { removeStartShell } from './core/seo/start-shell';

// Pasek zgody: osobny chunk, montowany dopiero po ustabilizowaniu pierwszego ekranu (poza ścieżką LCP i TBT).
const ConsentBar = lazy(() => import('./view/consent/ConsentBar').then((m) => ({ default: m.ConsentBar })));

/** Montuje pasek zgody w czasie bezczynności (z limitem 2 s); starsze przeglądarki dostają setTimeout. */
function DeferredConsentBar() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(id);
  }, []);
  return ready ? (
    <Suspense fallback={null}>
      <ConsentBar />
    </Suspense>
  ) : null;
}

// Ciężkie trasy (mapa, strony, test) ładują się leniwie: wejście na `/` nie pobiera kodu mapy.
const StartPage = lazy(() => import('./view/start/StartPage').then((m) => ({ default: m.StartPage })));
const Home = lazy(() => import('./view/Home').then((m) => ({ default: m.Home })));
const NotFound = lazy(() => import('./view/NotFound').then((m) => ({ default: m.NotFound })));
const About = lazy(() => import('./view/pages/About').then((m) => ({ default: m.About })));
const Sources = lazy(() => import('./view/pages/Sources').then((m) => ({ default: m.Sources })));
const Privacy = lazy(() => import('./view/pages/Privacy').then((m) => ({ default: m.Privacy })));
const DiscoverIndex = lazy(() => import('./view/pages/DiscoverIndex').then((m) => ({ default: m.DiscoverIndex })));
const ComparePage = lazy(() => import('./view/pages/ComparePage').then((m) => ({ default: m.ComparePage })));
const DesignPage = lazy(() => import('./view/design/DesignPage').then((m) => ({ default: m.DesignPage })));
const AnnotationTestPage = lazy(() => import('./view/test/AnnotationTestPage').then((m) => ({ default: m.AnnotationTestPage })));
const UiTestPage = lazy(() => import('./view/test/UiTestPage'));
const InteractiveTestPage = lazy(() => import('./view/test/InteractiveTestPage').then((m) => ({ default: m.InteractiveTestPage })));

/** `/`: stary link ze stanem mapy → `/mapa` (replace, bez pętli); w innym razie ekran startowy. */
function StartRoute() {
  const { pathname, search } = useLocation();
  const target = legacyRedirect(pathname, search);
  // Przekierowanie ze starego linku omija StartPage, więc statyczną powłokę startu zdejmujemy tutaj.
  useLayoutEffect(() => {
    if (target) removeStartShell();
  }, [target]);
  return target ? <Navigate to={target} replace /> : <StartPage />;
}

/** `/rankingi` już nie ma: stary link (z tym samym stanem w adresie) otwiera ten sam ranking na stronie Zestawienia. */
function RankingsRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/zestawienia${search}`} replace />;
}

/** `/biblioteka*` już nie ma: stary link otwiera wybór danych na mapie albo wskazany wskaźnik (replace, bez pętli). */
function LibraryRedirect() {
  const { pathname, search } = useLocation();
  return <Navigate to={libraryRedirect(pathname, search)} replace />;
}

export function App() {
  useEffect(cleanupLegacyStorage, []);
  return (
    <BrowserRouter>
      <DeferredConsentBar />
      {/* Powłoka na czas ładowania ma landmark i nagłówek (testy axe skanują stronę zaraz po wejściu). */}
      <Suspense
        fallback={
          <main className="min-h-screen bg-kalka text-tusz">
            <h1 className="sr-only">Faktografia</h1>
          </main>
        }
      >
        <Routes>
          <Route path="/" element={<StartRoute />} />
          <Route path="/mapa" element={<Home />} />
          <Route path="/o-projekcie" element={<About />} />
          <Route path="/zrodla" element={<Sources />} />
          <Route path="/prywatnosc" element={<Privacy />} />
          <Route path="/zestawienia" element={<DiscoverIndex />} />
          <Route path="/rankingi" element={<RankingsRedirect />} />
          <Route path="/biblioteka" element={<LibraryRedirect />} />
          <Route path="/biblioteka/:id" element={<LibraryRedirect />} />
          <Route path="/porownaj" element={<ComparePage />} />
          <Route path="/design"element={<DesignPage />} />
          <Route path="/__test/ui" element={<UiTestPage />} />
          <Route path="/__test/annotation" element={<AnnotationTestPage />} />
          <Route path="/__test/interactive" element={<InteractiveTestPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
