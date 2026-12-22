import { useEffect, useState } from 'react';
import { shouldAskForConsent } from '@/core/consent/consent';
import { BOTTOM_GAP_PX } from '@/view/map/sheetInset';

const CONSENT_BAR = '[role="region"][aria-label="Zgoda na analitykę"]';

/**
 * O ile pikseli podnieść dolny pasek wskaźnika, żeby pasek zgody go nie zasłaniał (PRODUKT.md §5: nazwa, rok
 * i legenda zostają widoczne nad paskiem zgody). 0, gdy zgody nie ma. Tylko mierzy pasek zgody, niczego w nim nie zmienia.
 * Pasek zgody montuje się z opóźnieniem, więc obserwujemy stronę – ale tylko do odpowiedzi użytkownika.
 */
export function useConsentInset(): number {
  const [inset, setInset] = useState(0);
  useEffect(() => {
    if (typeof MutationObserver === 'undefined' || !shouldAskForConsent()) return;
    let consent: HTMLElement | null = null;
    const measure = () => setInset(consent ? Math.max(0, Math.round(consent.getBoundingClientRect().height) - BOTTOM_GAP_PX) : 0);
    const size = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    const page = new MutationObserver(() => find());
    const find = () => {
      if (consent?.isConnected) return;
      const answered = consent !== null;
      consent = document.querySelector<HTMLElement>(CONSENT_BAR);
      size?.disconnect();
      if (consent) size?.observe(consent);
      else if (answered) page.disconnect();
      measure();
    };
    page.observe(document.body, { childList: true, subtree: true });
    find();
    return () => {
      page.disconnect();
      size?.disconnect();
    };
  }, []);
  return inset;
}
