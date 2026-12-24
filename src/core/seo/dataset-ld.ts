// Dane strukturalne `Dataset` dla rankingów i bezrobocia miesięcznego (docs/SEO.md D16, D25).
import type { LdObject } from './json-ld';
import type { RankingPage } from './ranking-page';
import { absoluteUrl } from './site';

const LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/';

type DatasetPage = Pick<RankingPage, 'h1' | 'description' | 'path' | 'lastmod' | 'scopeName' | 'indicatorName' | 'unit'>;

/** Dataset dla Google; `period` = rok („2025”) albo miesiąc („2026-11”), `csv` = ścieżka tabeli do pobrania. */
export function datasetLd(page: DatasetPage, period: string | null, csv?: string): LdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: page.h1,
    description: page.description,
    url: absoluteUrl(page.path),
    license: LICENSE_URL,
    isAccessibleForFree: true,
    inLanguage: 'pl-PL',
    creator: { '@type': 'Organization', name: 'Główny Urząd Statystyczny', url: 'https://stat.gov.pl' },
    publisher: { '@type': 'Organization', name: 'Faktografia', url: absoluteUrl('/') },
    isBasedOn: 'https://bdl.stat.gov.pl',
    dateModified: page.lastmod,
    ...(period === null ? {} : { temporalCoverage: period }),
    spatialCoverage: { '@type': 'Place', name: page.scopeName },
    variableMeasured: { '@type': 'PropertyValue', name: page.indicatorName, unitText: page.unit },
    ...(csv ? { distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: absoluteUrl(csv) }] } : {}),
  };
}
