import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { NavArrowDown, NavArrowUp, ShareAndroid } from 'iconoir-react';
import { classColorToken } from '@/core/map/classes';
import type { ChoroplethData } from '@/view/map/hooks/useChoropleth';
import type { MainView } from '@/view/map/hooks/useMainView';
import type { RankedResult } from '@/core/ranking/ranking';
import type { Indicator } from '@/core/profile/profile';
import type { UnitIndex } from '@/core/units/types';
import { MyIndicatorsBar } from '@/view/pages/MyIndicatorsBar';
import { useIndicatorReorder } from '@/view/pages/useIndicatorReorder';
import { useMyIndicators } from '@/view/hooks/useMyIndicators';
import { isBasic } from '@/core/my-indicators/my-indicators';
import { BottomSheet } from '@/view/ui/BottomSheet';
import { Icon } from '@/view/ui/Icon';
import { useShareData } from '@/view/share/useShareData';
import { LazyShareDialog } from '@/view/share/LazyShareDialog';
import { clearMenuUrl, readMenuUrl } from '@/view/data-menu/menuUrl';
import { IndicatorPanel } from './IndicatorPanel';
import { useConsentInset } from './useConsentInset';
import { isShareEnabled } from '../../core/share/share-flag';

export interface MobileIndicatorBarProps {
  view: MainView;
  choropleth: ChoroplethData | null;
  ranking: RankedResult | null;
  index: UnitIndex;
  selectedTeryt: string | null;
  onSelectUnit: (teryt: string) => void;
  profileOpen?: boolean;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

/** Zarządzanie listą „Moje wskaźniki”: domyślnie zwinięte, żeby nie powtarzać nazw wskaźników w panelu. */
export function MyIndicatorsManager({ all, onPick, defaultOpen = false, activeId }: { all: Indicator[]; onPick: (id: string) => void; defaultOpen?: boolean; activeId?: string | null }) {
  const { list, add, remove, reset, move } = useMyIndicators();
  const reorder = useIndicatorReorder(list, move);
  const [open, setOpen] = useState(defaultOpen);
  const [adding, setAdding] = useState(false);
  return (
    <div className="flex flex-col gap-2">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className="min-h-[44px] px-3 text-sm text-left text-tusz bg-arkusz border border-linia cursor-pointer hover:bg-linia/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tusz flex items-center justify-between gap-2"
      >
        <span>Moje wskaźniki</span>
        <Icon icon={open ? NavArrowUp : NavArrowDown} size={20} aria-hidden={true} className="text-tusz shrink-0" />
      </button>
      {open && (
        <MyIndicatorsBar all={all} list={list} isBasic={isBasic(list)} open={adding} onToggle={() => setAdding((o) => !o)}
          onAdd={(id) => { add(id); setAdding(false); onPick(id); }} onRemove={remove} onReset={reset} reorder={reorder} activeId={activeId} />
      )}
    </div>
  );
}

/**
 * Dolny pasek wskaźnika dla telefonu (< 768 px, PRODUKT.md §5):
 * prezentuje nazwę bieżącego wskaźnika, rok oraz mini-pasek 5 kolorów legendy.
 * Dotknięcie paska otwiera wysuwany arkusz BottomSheet: na górze menu wyboru danych (DataMenu, układ „stack”),
 * pod nim poziom, rok, legenda i zestawienia z IndicatorPanel.
 */
export function MobileIndicatorBar({
  view,
  choropleth,
  ranking,
  index,
  selectedTeryt,
  onSelectUnit,
  profileOpen = false,
  isOpen: controlledOpen,
  onOpenChange,
  children,
}: MobileIndicatorBarProps) {
  const [internalOpen, setInternalOpen] = useState(() => readMenuUrl().open);
  const [prevProfileOpen, setPrevProfileOpen] = useState(profileOpen);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const consentInset = useConsentInset();

  if (profileOpen !== prevProfileOpen) {
    setPrevProfileOpen(profileOpen);
    if (profileOpen && internalOpen) {
      setInternalOpen(false);
    }
  }

  const isSheetOpen = (controlledOpen !== undefined ? controlledOpen : internalOpen) && !profileOpen;

  const setSheetOpen = (next: boolean) => {
    if (controlledOpen === undefined) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
    if (!next) clearMenuUrl();
  };

  // Adres ?menu=dane (np. po przekierowaniu starej Biblioteki) otwiera arkusz z menu danych.
  useEffect(() => {
    if (readMenuUrl().open) onOpenChange?.(true);
  }, [onOpenChange]);

  const scheme = choropleth?.scheme ?? 'sequential';
  const swatchTokens = useMemo(
    () => {
      const n = Math.max(1, choropleth?.classes ?? 5);
      return Array.from({ length: n }, (_, i) => classColorToken(i, n, scheme, choropleth?.breaks));
    },
    [scheme, choropleth?.classes, choropleth?.breaks]
  );

  const shareData = useShareData({ view, choropleth, ranking, index, selectedTeryt });

  return (
    <>
      <aside
        aria-label="Panel wskaźnika"
        data-slot="mobile-indicator-bar"
        // Odstęp dolny mb-3 = BOTTOM_GAP_CLASS z sheetInset.ts (zostaje literałem: pilnuje go test C01).
        className={`w-full shrink-0 bg-arkusz text-tusz border-t border-linia z-20 min-h-[48px] mb-3 pb-[env(safe-area-inset-bottom)] flex items-center${profileOpen ? ' invisible' : ''}`}
        // Dopóki widać pasek zgody, pasek wskaźnika stoi nad nim (przesunięcie bez przebudowy mapy).
        style={consentInset > 0 ? { transform: `translateY(-${consentInset}px)` } : undefined}
      >
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-expanded={isSheetOpen}
          aria-label={`Wskaźnik: ${view.indicator.name}${view.year != null ? ` ${view.year}` : ''}`}
          className="flex-1 min-w-0 min-h-[48px] px-3 py-2 flex items-center justify-between gap-2 text-left text-tusz hover:bg-linia/15 focus:outline-none focus-visible:ring-1 focus-visible:ring-tusz cursor-pointer rounded-none transition-colors"
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="text-sm font-semibold text-tusz truncate">
              {view.indicator.name}
            </span>
            {view.year != null && (
              <span className="text-xs font-mono text-olowek shrink-0">
                {view.year}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {swatchTokens.map((token) => (
                <span
                  key={token}
                  data-slot="legend-swatch"
                  className="w-2.5 h-3 border border-linia shrink-0"
                  style={{ backgroundColor: `var(${token})` }}
                />
              ))}
            </div>
            <Icon icon={NavArrowUp} size={18} aria-hidden={true} className="text-tusz shrink-0" />
          </div>
        </button>

        {isShareEnabled() ? (
        <button
          type="button"
          onClick={() => setIsShareOpen(true)}
          aria-label="Pobierz i udostępnij mapę"
          className="min-h-[48px] min-w-[44px] px-2.5 flex items-center justify-center text-tusz border-l border-linia hover:bg-linia/15 focus:outline-none focus-visible:ring-1 focus-visible:ring-tusz cursor-pointer rounded-none transition-colors shrink-0"
        >
          <Icon icon={ShareAndroid} size={18} aria-hidden={true} />
        </button>
        ) : null}

        <span className="sr-only">
          Źródło: GUS, Bank Danych Lokalnych{view.year != null ? `, ${view.year}` : ''}.
        </span>
      </aside>

      <BottomSheet
        isOpen={isSheetOpen}
        onClose={() => setSheetOpen(false)}
        snapPoints={[0, 0.55, 1]}
        initialSnap={1}
        noBackdrop
        title="Panel wskaźnika"

      >
        <IndicatorPanel
          view={{
            ...view,
            // Po wyborze wskaźnika arkusz się zamyka, żeby od razu widać było nową mapę.
            setIndicator: (id: string) => {
              view.setIndicator(id);
              setSheetOpen(false);
            },
          }}
          choropleth={choropleth}
          ranking={ranking}
          index={index}
          selectedTeryt={selectedTeryt}
          onSelectUnit={(teryt) => {
            setSheetOpen(false);
            onSelectUnit(teryt);
          }}
          inSheet={true}
        >
          {children}
        </IndicatorPanel>
      </BottomSheet>

      <LazyShareDialog
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        data={shareData}
        defaultKind="map"
      />
    </>
  );
}

export default MobileIndicatorBar;
