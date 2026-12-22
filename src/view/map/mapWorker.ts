/**
 * Pracownik (worker) MapLibre. Nasz styl nie ma kafli ani źródeł, więc prawdziwy plik
 * maplibre-gl-worker.mjs (ok. 500 kB) nie jest potrzebny. Zero pracowników (`setWorkerCount(0)`)
 * kończy się jednak w silniku błędem „No actors found” przy każdym wejściu na mapę,
 * dlatego podajemy pusty skrypt z pamięci: bez żądania sieciowego i bez błędów.
 */
export function installEmptyMapWorker(lib: { setWorkerUrl?: (url: string) => void }): void {
  if (typeof lib.setWorkerUrl !== 'function' || typeof URL.createObjectURL !== 'function') return;
  lib.setWorkerUrl(URL.createObjectURL(new Blob([''], { type: 'text/javascript' })));
}
