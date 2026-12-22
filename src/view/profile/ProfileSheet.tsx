import { useEffect, useState } from 'react';
import type { UnitProfile } from '../../core/profile/profile';
import type { Unit } from '../../core/units/types';
import type { MainView } from '../map/hooks/useMainView';
import { collectFootnotes } from '../../core/profile/footnotes';
import { childUnits } from '../../core/profile/sections';
import { cityCountyNote, unitTitle } from '../../core/units/label';
import { Footnotes } from './Footnotes';
import { UnitKindInfo } from './UnitKindInfo';
import { Sheet } from '../ui/Sheet';
import { Icon } from '../ui/Icon';
import { ProfileOverview } from './ProfileOverview';
import { ProfileCompare } from './ProfileCompare';
import { ProfileBasicList } from './ProfileIndicatorList';
import { CopyLinkButton } from '../layout/CopyLinkButton';
import { ProfileChildren } from './ProfileChildren';
import { HighlightsPanel } from '../highlights/HighlightsPanel';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../components/ui/tabs';
import { formatSource } from '../../core/format/number';
import { Xmark } from 'iconoir-react';
import { cn } from '../../lib/utils';

export interface ProfileSheetProps {
  profile: UnitProfile;
  units: Unit[];
  view?: MainView;
  onSelectUnit?: (teryt: string) => void;
  onClose: () => void;
  className?: string;
}

export interface ProfileBodyProps {
  profile: UnitProfile;
  units: Unit[];
  view?: MainView;
  onSelectUnit?: (teryt: string) => void;
  onClose?: () => void;
  showCloseButton?: boolean;
}

/**
 * Treść profilu jednostki (nagłówek, zakładki: Przegląd, Powiaty/Gminy, Porównaj, przypisy i źródło).
 * Współdzielona między wersją na komputer (ProfileSheet) a wersją na telefon (ProfileSheetMobile).
 */
export function ProfileBody({
  profile,
  units,
  view,
  onSelectUnit,
  onClose,
  showCloseButton = true,
}: ProfileBodyProps) {
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const c = new URLSearchParams(window.location.search).get('c');
      if (c && c.split(',').length === 2) {
        return 'compare';
      }
    }
    return 'overview';
  });
  const [prevTeryt, setPrevTeryt] = useState<string>(profile.teryt);

  if (profile.teryt !== prevTeryt) {
    setPrevTeryt(profile.teryt);
    const c = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('c') : null;
    if (c && c.split(',').length === 2) {
      setActiveTab('compare');
    } else {
      setActiveTab('overview');
    }
  }

  useEffect(() => {
    const handleUrlChange = () => {
      const c = new URLSearchParams(window.location.search).get('c');
      if (c && c.split(',').length === 2) {
        setActiveTab('compare');
      }
    };
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  const childrenResult = profile.unit ? childUnits(profile.unit, units) : null;
  const cityNote = profile.unit ? cityCountyNote(profile.unit) : null;
  const unitTitleText = profile.unit ? unitTitle(profile.unit) : `TERYT ${profile.teryt}`;

  // Pozostałe wskaźniki bez bieżącego aktywnego (gdy jest view)
  const otherIndicators = view
    ? profile.indicators.filter((item) => item.indicatorId !== view.indicator.id)
    : profile.indicators;

  // Szukanie najnowszego roku dla formatSource
  const latestYear = profile.indicators.reduce<number | null>((max, ind) => {
    if (ind.year === null) return max;
    return max === null ? ind.year : Math.max(max, ind.year);
  }, null);

  // Zbieranie skonsolidowanej listy numerowanych przypisów dla profilu
  const footnotes = collectFootnotes(profile.indicators, units);

  return (
    <div className="space-y-4">
      {/* Nagłówek */}
      <div className="flex justify-between items-start gap-4 pb-4 border-b border-linia">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-start gap-1">
            <h2
              className="text-2xl font-bold tracking-tight break-words text-tusz min-w-0"
              title={profile.unit?.name ?? unitTitleText}
            >
              {unitTitleText}
            </h2>
            {profile.unit && <UnitKindInfo unit={profile.unit} />}
          </div>
          <p className="text-xs text-olowek font-mono">
            {`TERYT ${profile.teryt}`}
          </p>
          {cityNote && <p className="text-xs text-olowek">{cityNote}</p>}
        </div>
        {showCloseButton && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij"
            className="min-h-[44px] min-w-[44px] p-2 flex items-center justify-center border border-linia bg-arkusz hover:bg-kalka transition-colors text-tusz shrink-0 cursor-pointer"
          >
            <Icon icon={Xmark} aria-hidden={true} size={20} />
          </button>
        )}
      </div>

      {/* Zakładki profilu */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className={cn("w-full grid mb-4", childrenResult && childrenResult.label ? "grid-cols-3" : "grid-cols-2")}>
          <TabsTrigger value="overview" className="min-h-[44px]">
            Przegląd
          </TabsTrigger>
          {childrenResult && childrenResult.label ? (
            <TabsTrigger value="children" className="min-h-[44px]">
              {childrenResult.label}
            </TabsTrigger>
          ) : null}
          <TabsTrigger
            value="compare"
            className="min-h-[44px]"
          >
            Porównaj
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 focus-visible:outline-none">
          {/* Sekcja Przeglądu (bieżący wskaźnik i ranking) */}
          {view && onSelectUnit && (
            <ProfileOverview
              profile={profile}
              units={units}
              view={view}
              onSelectUnit={onSelectUnit}
            />
          )}

          {/* Co wyróżnia miejsce (H03): karty wyróżników z highlights/<WW>.json, „Pokaż na mapie” przez stan useMainView */}
          <HighlightsPanel
            teryt={profile.teryt}
            name={profile.unit?.name ?? unitTitleText}
            names={new Map(units.filter((u) => u.teryt === profile.teryt.slice(0, 2)).map((u) => [u.teryt, u.name]))}
            onShowOnMap={view ? (id, year) => { view.setIndicator(id); view.setYear(year); } : undefined}
          />

          {/* Lista pozostałych wskaźników lub komunikat o braku danych */}
          {otherIndicators.length === 0 && !view ? (
            <p className="py-6 text-sm text-olowek text-center">
              Brak danych profilu dla tej jednostki.
            </p>
          ) : (
            <>
            {profile.indicators.length === 0 && (
              <p role="status" className="text-sm text-olowek">
                Brak danych profilu dla tej jednostki. Sprawdź połączenie i odśwież stronę.
              </p>
            )}
            <ProfileBasicList teryt={profile.teryt} items={otherIndicators} units={units} footnotes={footnotes} onlyBasic={Boolean(view)} />
            </>
          )}
        </TabsContent>

        {childrenResult && childrenResult.label && (
          <TabsContent value="children" className="focus-visible:outline-none">
            <ProfileChildren
              profile={profile}
              units={units}
              view={view}
              onSelectUnit={onSelectUnit}
            />
          </TabsContent>
        )}

        <TabsContent value="compare" className="focus-visible:outline-none">
          <ProfileCompare
            profileA={profile}
            units={units}
            view={view}
            onSelectUnit={onSelectUnit}
          />
        </TabsContent>
      </Tabs>

      {/* Stopka z przyciskiem Kopiuj link, przypisami i źródłem */}
      <div className="pt-4 border-t border-linia text-xs text-olowek space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {activeTab !== 'compare' && (
            <button
              type="button"
              onClick={() => setActiveTab('compare')}
              className="min-h-[44px] min-w-[44px] px-4 py-2 bg-arkusz border border-linia hover:bg-linia/15 focus:outline-none focus:ring-2 focus:ring-tusz text-xs font-semibold text-tusz cursor-pointer transition-colors flex items-center justify-center gap-2"
            >
              <span>Porównaj z innym miejscem</span>
            </button>
          )}
          <CopyLinkButton />
        </div>

        <Footnotes footnotes={footnotes} />
        <p>{formatSource(latestYear)}</p>
      </div>
    </div>
  );
}

/**
 * Komponent arkusza profilu jednostki (wersja na komputer, 440 px).
 * Prezentuje nagłówek jednostki, przycisk zamknięcia, przegląd bieżącego wskaźnika
 * oraz pozostałe wskaźniki pogrupowane według kategorii.
 */
export function ProfileSheet({
  profile,
  units,
  view,
  onSelectUnit,
  onClose,
  className,
}: ProfileSheetProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <Sheet className={cn('w-full md:max-w-[300px] lg:max-w-[440px]', className)}>
      <ProfileBody
        profile={profile}
        units={units}
        view={view}
        onSelectUnit={onSelectUnit}
        onClose={onClose}
      />
    </Sheet>
  );
}
