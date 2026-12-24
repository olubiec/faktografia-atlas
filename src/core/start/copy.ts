// Teksty ekranu startowego `/` używane w dwóch miejscach: w komponencie StartPage i w statycznej powłoce
// wstawianej do dist/index.html w buildzie (src/core/seo/start-shell.ts). Jedno źródło = brak rozjazdu.

/** Nazwa serwisu: ukryty (sr-only) początek nagłówka h1 na stronie startowej. */
export const START_SITE_NAME = 'Faktografia';

/** Hasło na banerze: o miejscowości i okolicy użytkownika. */
export const START_TAGLINE = 'Sprawdź swoją miejscowość i okolicę.';

/** Tytuł `/` w wyszukiwarce: co tu jest, potem nazwa. Ten sam tekst ma index.html (test pakietu 1 pilnuje zgodności). */
export const START_TITLE = 'Dane GUS o miastach, powiatach i województwach – Faktografia';
