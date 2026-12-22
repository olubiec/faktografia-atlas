import { useEffect, useRef, type KeyboardEvent } from 'react';
import { wrapIndex } from '@/core/start/ring';
import { scrollBehavior } from './useSwipe';

export interface StripItem {
  key: string;
  title: string;
  /** Dopisek tylko dla czytników ekranu (np. „z biblioteki”). */
  note?: string;
}

export interface IndicatorStripProps {
  /** Ile pozycji ma pierścień (zestawienia redakcyjne i cała biblioteka). */
  size: number;
  /** Opis pozycji; wołany tylko dla tych, które są w oknie na ekranie. */
  itemAt: (index: number) => StripItem;
  /** Zaznaczona pozycja: ta, którą wybrał użytkownik; stoi zawsze na środku paska. */
  active: number;
  onSelect: (index: number) => void;
  /** Identyfikator panelu pod paskiem (aria-controls). */
  panelId: string;
  idBase: string;
}

/**
 * Pasek wskaźników: zwykła lista przewijana w poziomie – kółkiem myszy (pionowy ruch kółka przesuwa pasek) i palcem.
 * Samo przewijanie niczego nie wybiera; wskaźnik zmienia dopiero kliknięcie (albo strzałki/Home/End na klawiaturze).
 * Zaznaczona pozycja ma grubą kreskę korekty (jedyny czerwony element sekcji) i po wyborze ustawia się na środku.
 * Pozycje poza ekranem nie są rysowane przez przeglądarkę (content-visibility), więc tysiące wskaźników nie spowalniają strony.
 */
/** Odstęp na brzegu paska = połowa paska minus połowa zakładki (w-40); od md pasek zaczyna się od lewej jak dotąd. */
const SPACER = 'w-[calc(50%-var(--spacing)*20)] shrink-0 md:hidden';

export function IndicatorStrip({ size, itemAt, active, onSelect, panelId, idBase }: IndicatorStripProps) {
  const tabs = useRef(new Map<number, HTMLButtonElement>());
  const list = useRef<HTMLDivElement>(null);
  // Czy zmiana zaznaczenia przyszła od użytkownika (kliknięcie, klawiatura).
  const byUser = useRef(false);

  // Wybrana pozycja wjeżdża na środek. Animacja tylko po wyborze użytkownika: zmiana bez jego ruchu
  // (pierwsze rysowanie, los zmieniony po dojściu zestawień) ustawia pasek od razu – inaczej sąsiednie
  // zakładki chwilę stoją ucięte do kilku pikseli (pole dotykowe < 44 px).
  useEffect(() => {
    const box = list.current;
    const el = tabs.current.get(active);
    if (!box || !el) return;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: byUser.current ? scrollBehavior() : 'auto' });
    byUser.current = false;
  }, [active, size]);

  const pick = (index: number) => {
    byUser.current = true;
    onSelect(index);
  };

  // Kółko myszy porusza paskiem w poziomie; na krańcach oddajemy je stronie. Nasłuch natywny, bo musi móc zatrzymać przewijanie strony.
  useEffect(() => {
    const box = list.current;
    if (!box) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = box.scrollWidth - box.clientWidth;
      if ((e.deltaY < 0 && box.scrollLeft <= 0) || (e.deltaY > 0 && box.scrollLeft >= max - 1)) return;
      e.preventDefault();
      box.scrollLeft += e.deltaY;
    };
    box.addEventListener('wheel', onWheel, { passive: false });
    return () => box.removeEventListener('wheel', onWheel);
  }, []);

  const onKey = (e: KeyboardEvent, k: number) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? size - 1 : step ? wrapIndex(k + step, size) : -1;
    if (to < 0) return;
    e.preventDefault();
    pick(to);
    // Fokus przechodzi na nowo zaznaczoną zakładkę po jej narysowaniu.
    window.requestAnimationFrame(() => tabs.current.get(to)?.focus());
  };

  return (
    <div
      ref={list}
      role="tablist"
      aria-label="Wybierz zestawienie"
      data-slot="indicator-strip"
      className="relative flex min-w-0 touch-pan-x overflow-x-auto overflow-y-hidden overscroll-x-contain border-b border-linia [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {/* Na telefonie odstęp pół paska po obu stronach: pierwsza i ostatnia zakładka też stają na środku,
          a sąsiad zawsze widać w ≥ 44 px (bez niego przy pierwszej pozycji trzecia zakładka była ucięta do ~38 px). */}
      <div aria-hidden="true" className={SPACER} />
      {Array.from({ length: size }, (_, index) => {
        const it = itemAt(index);
        const on = index === active;
        return (
          <button
            key={index}
            ref={(el) => {
              if (el) tabs.current.set(index, el);
              else tabs.current.delete(index);
            }}
            type="button"
            role="tab"
            id={`${idBase}-tab-${index}`}
            aria-selected={on}
            aria-controls={panelId}
            aria-posinset={index + 1}
            aria-setsize={size}
            tabIndex={on ? 0 : -1}
            onClick={() => pick(index)}
            onKeyDown={(e) => onKey(e, index)}
            className={`flex h-20 w-40 shrink-0 cursor-pointer items-end border-b-4 px-3 py-2 text-left text-sm leading-tight [contain-intrinsic-size:10rem_5rem] [content-visibility:auto] focus-visible:outline-2 focus-visible:outline-tusz ${on ? 'border-korekta font-bold text-tusz' : 'border-transparent text-olowek hover:text-tusz'}`}
          >
            <span className="line-clamp-3" title={it.title}>{it.title}</span>
            {it.note && <span className="sr-only"> {it.note}</span>}
          </button>
        );
      })}
      <div aria-hidden="true" className={SPACER} />
    </div>
  );
}
