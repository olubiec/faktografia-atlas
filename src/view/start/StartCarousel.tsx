import { useEffect, useId, useMemo, useState } from 'react';
import indicatorsData from '../../../config/indicators.json';
import { loadUnits } from '@/core/data/load-atlas-data';
import type { Level } from '@/core/facts/types';
import { loadAnyValues } from '@/core/indicators/load-any-values';
import { peekAvailable } from '@/core/indicators/load-available';
import { sharedRegistry } from '@/core/indicators/shared-registry';
import { libraryIndicatorId } from '@/core/indicators/registry';
import { clampLevel } from '@/core/map/main-view';
import type { Indicator } from '@/core/profile/profile';
import { listView, mapHref, type ListView } from '@/core/start/discoveries';
import type { EndKey } from '@/core/start/list-ends';
import { loadFactsLists } from '@/core/start/load-lists';
import { shortIndicatorName } from '@/core/seo/sentences';
import { LevelSwitch } from '@/view/main/LevelSwitch';
import { IndicatorStrip } from './IndicatorStrip';
import { LibraryPick } from './LibraryPick';
import { BUTTON_SECONDARY, ListPodium } from './ListPodium';
import { isFrugalNetwork } from './preloadMap';
import { useLevelList, type LevelWish } from './useLevelList';
import { useLibraryRing } from './useLibraryRing';
import { useLevelsWithData } from './useLevelsWithData';

export interface StartCarouselProps {
  /** Zestawienia redakcyjne (facts-start.json albo zastępcze przed pobraniem danych). */
  lists: ListView[];
  /** Dane redakcyjne są już wczytane: dociągamy resztę zestawień i spis wskaźników. */
  ready: boolean;
  to: (href: string) => string;
  onWarm?: () => void;
}

const MAIN = indicatorsData as Indicator[];

/** Wskaźnik z rejestru (główne zawsze, z biblioteki po wczytaniu spisu); null, gdy go nie ma. */
const indicatorOf = (id: string) => sharedRegistry(MAIN, peekAvailable() ?? null).byId.get(id) ?? null;

/**
 * „Zestawienia”: pasek wskaźników (zaznaczony jest ten, który wybrałeś), pod nim panel jak przy mapie: „Wybierz dane”
 * z całą biblioteką, poziom (Województwa / Powiaty / Gminy), „Najwyższe | Najniższe” i 5 pozycji.
 * Zestawienia redakcyjne i dalsze (facts-lists.json) są gotowymi plikami; inny poziom albo wskaźnik z biblioteki
 * liczy przeglądarka po wyborze. Po wejściu na stronę otwarte jest losowe zestawienie.
 */
export function StartCarousel({ lists, ready, to, onWarm }: StartCarouselProps) {
  const base = useId();
  const panelId = `${base}-panel`;
  const [seed] = useState(() => Math.random());
  const [chosen, setChosen] = useState<string | null>(null);
  const [libId, setLibId] = useState<string | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [end, setEnd] = useState<EndKey | null>(null);
  const [extra, setExtra] = useState<ListView[]>([]);
  const [armed, setArmed] = useState(false);

  // Dalsze zestawienia (≤ 12 KB) od razu po danych redakcyjnych, a przy oszczędzaniu danych dopiero po pierwszym ruchu.
  useEffect(() => {
    if (!ready || (!armed && isFrugalNetwork())) return;
    let cancelled = false;
    loadFactsLists()
      .then((f) => {
        const more = f.lists.map(listView).filter((l): l is ListView => l !== null);
        if (!cancelled) setExtra(more);
      })
      .catch(() => undefined); // Bez dalszych zestawień panel działa na tych, które już ma.
    return () => {
      cancelled = true;
    };
  }, [ready, armed]);

  // Gotowe zestawienia: redakcyjne, potem dalsze; wskaźnik jest tylko raz (pierwsze zestawienie wygrywa).
  const featured = useMemo(() => {
    const seen = new Set<string>();
    return [...lists, ...extra].filter((l) => l.indicatorId && !seen.has(l.indicatorId) && seen.add(l.indicatorId));
  }, [lists, extra]);
  const ids = useMemo(() => featured.map((l) => l.indicatorId!), [featured]);
  // Pierścień karuzeli: zestawienia redakcyjne, potem cała biblioteka (po nazwie); wybrany z menu wskaźnik spoza spisu dochodzi na końcu.
  // Spis (1 MB) i budowa rejestru dopiero po pierwszym ruchu w karuzeli albo wyborze z menu, nie przy wejściu na stronę.
  const available = useLibraryRing(ready && armed);
  const stripIds = useMemo(() => {
    const seen = new Set(ids);
    // Rejestr z pełnego spisu (zbudowany raz i współdzielony), zawężony do popularnych: bez drugiego, kosztownego budowania.
    const popular = available ? new Set(available.variables.map((v) => libraryIndicatorId(v.id))) : null;
    const library = popular
      ? sharedRegistry(MAIN, peekAvailable() ?? null).library.map((i) => i.id).filter((id) => popular.has(id) && !seen.has(id))
      : [];
    const all = [...ids, ...library];
    return libId && !all.includes(libId) ? [...all, libId] : all;
  }, [ids, available, libId]);

  // Wybór użytkownika albo – do pierwszego ruchu – los (zmienia się razem z dochodzącymi zestawieniami).
  const selId = chosen && stripIds.includes(chosen) ? chosen : (ids[Math.floor(seed * ids.length)] ?? null);
  const index = Math.max(0, stripIds.indexOf(selId ?? ''));
  const pre = featured.find((l) => l.indicatorId === selId) ?? null;
  const ind = selId ? indicatorOf(selId) : null;
  // Poziomy z danymi: wybrany poziom bez danych zastępujemy najgłębszym, który je ma (jego przycisk jest nieklikalny).
  // Sprawdzanie poziomów (units.json, gmina-small.json, wartości) też dopiero po pierwszym ruchu; do tego czasu nic nie blokujemy.
  const dataLevels = useLevelsWithData(selId, ready && armed);
  const withData = dataLevels?.levels ?? [];
  const deepest = withData[withData.length - 1] ?? null;
  const chosenLevel = level && ind ? clampLevel(level, ind.minLevel) : null;
  const current = chosenLevel ?? pre?.level ?? null;
  const wantLevel: Level | null = deepest && current && !withData.includes(current) ? deepest : chosenLevel;

  // Gotowy plik, gdy poziom się zgadza; inaczej liczy przeglądarka (wskaźnik z biblioteki zawsze).
  const needsCompute = !!selId && (!pre || (wantLevel !== null && wantLevel !== pre.level));
  const wish: LevelWish | null = needsCompute ? (wantLevel ?? 'auto') : null;
  const { result, retry } = useLevelList(needsCompute ? selId : null, wish);
  // Najbliższy ruch w sekcji zamraża wybór losowy; dalsze zestawienia dociągamy także przy oszczędzaniu danych.
  const touch = () => {
    setArmed(true);
    if (!chosen && selId) setChosen(selId);
  };
  const select = (i: number) => {
    touch();
    setChosen(stripIds[i] ?? null);
  };
  // Wybór z menu: wskaźnik z paska zaznaczamy, inny dochodzi na koniec paska (jeden, nowy zastępuje poprzedni).
  const onPick = (id: string) => {
    setArmed(true);
    setLibId(id);
    setChosen(id);
  };

  // Mapa po kliknięciu nie czeka na sieć: wartości zaznaczonego wskaźnika pobieramy z góry, ale dopiero po pierwszym ruchu
  // w karuzeli i budżecie startu (3 s). Bez ruchu mapę rozgrzewa `onWarm` przy najechaniu, dotyku i fokusie.
  useEffect(() => {
    if (!selId || !ready || !armed || isFrugalNetwork()) return;
    const t = window.setTimeout(() => void loadUnits().then((units) => loadAnyValues(selId, { units })).catch(() => undefined), 3200);
    return () => window.clearTimeout(t);
  }, [selId, ready, armed]);

  if (lists.length === 0 || !selId) return null;
  const name = ind ? shortIndicatorName(ind.name, ind.unit) : (pre?.title ?? '');
  // Opis pozycji liczymy tylko dla tych, które pasek rysuje (biblioteka to tysiące wskaźników).
  const itemAt = (i: number) => {
    const id = stripIds[i] ?? '';
    const own = indicatorOf(id);
    const title = featured.find((l) => l.indicatorId === id)?.title ?? (own ? shortIndicatorName(own.name, own.unit) : id);
    return { key: id, title, ...(!ids.includes(id) ? { note: 'z biblioteki' } : {}) };
  };

  const computed = needsCompute ? result : null;
  const view: ListView = computed?.view ?? pre ?? { key: `${selId}-loading`, title: name, subtitle: '', rows: [], href: mapHref({ indicatorId: selId, ...(wantLevel ? { level: wantLevel } : {}) }) };
  const state = computed && (computed.status === 'failed' || computed.status === 'empty') ? computed.status : null;
  const shownLevel: Level = (computed?.view?.level ?? wantLevel ?? pre?.level ?? 'gmi') as Level;
  const warm = { onPointerEnter: onWarm, onTouchStart: onWarm, onFocus: onWarm };
  const levelSwitch = ind && (
    <div className="flex min-w-0 flex-col gap-1.5 md:w-72" data-slot="start-level">
      <span className="text-sm font-semibold text-tusz">Poziom</span>
      <LevelSwitch value={shownLevel} minLevel={ind.minLevel} {...(libraryLevels(selId) ? { levels: libraryLevels(selId)! } : {})} {...(dataLevels ? { withData: dataLevels.levels } : {})} onChange={(l) => { touch(); setLevel(l); }} />
    </div>
  );

  return (
    <div className="flex w-full min-w-0 max-w-full flex-col" data-slot="start-carousel" onPointerDown={touch} onFocus={() => setArmed(true)}>
      <IndicatorStrip size={stripIds.length} itemAt={itemAt} active={index} onSelect={select} panelId={panelId} idBase={base} />
      <div id={panelId} role="tabpanel" aria-labelledby={`${base}-tab-${index}`} className="flex min-w-0 flex-col gap-3 border border-t-0 border-linia bg-arkusz p-4 md:p-6" data-slot="start-carousel-panel">
        {ready && <LibraryPick selectedId={selId} selectedName={name} onPick={onPick} />}
        {state ? (
          <>
            {levelSwitch}
            <div className="flex flex-col gap-2" role="status" data-slot="library-state">
              <p className="m-0 text-sm text-tusz">{state === 'failed' ? 'Nie udało się wczytać danych.' : 'Dla tego wskaźnika na tym poziomie nie mamy dość danych na zestawienie.'}</p>
              {state === 'failed' && (
                <button type="button" onClick={retry} className={`${BUTTON_SECONDARY} self-start cursor-pointer`}>
                  Spróbuj jeszcze raz
                </button>
              )}
            </div>
          </>
        ) : (
          <ListPodium
            list={view}
            active
            end={end}
            onEnd={setEnd}
            to={to}
            warm={warm}
            levelSwitch={levelSwitch}
          />
        )}
      </div>
    </div>
  );
}

/** Poziomy z danymi wskaźnika z biblioteki (ze spisu); wskaźniki główne wynikają z minLevel. */
function libraryLevels(id: string | null) {
  if (!id) return undefined;
  const lv = sharedRegistry(MAIN, peekAvailable() ?? null).levels.get(id);
  return lv && lv.length > 0 ? lv : undefined;
}
