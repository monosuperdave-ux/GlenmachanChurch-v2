// ─────────────────────────────────────────────────────────────
// SEASONAL HOMEPAGE: the homepage switches to its Christmas look, and
// then its New Year look, between these dates (YYYY-MM-DD), then goes
// back to normal by itself. Next year, just change the dates.
//
// To see a look before it starts, add one of these to the address:
//   ?christmas=on    the Christmas look
//   ?newyear=on      the New Year look (with the walking numbers)
//   ?season=off      the normal look, whatever the date
// ─────────────────────────────────────────────────────────────

export const christmasSeason = {
  start: '2026-12-01',
  end: '2026-12-27',
};

export const newYearSeason = {
  start: '2026-12-28', // the Monday after Christmas
  end: '2027-01-10', // the second Sunday of January
  newYear: 2027, // the year that walks on and waves
};

export type Season = 'christmas' | 'newyear' | null;

export function currentSeason(): Season {
  const params = new URLSearchParams(window.location.search);
  if (params.get('season') === 'off' || params.get('christmas') === 'off') return null;
  if (params.get('newyear') === 'on') return 'newyear';
  if (params.get('christmas') === 'on') return 'christmas';
  const today = new Date().toISOString().slice(0, 10);
  if (today >= newYearSeason.start && today <= newYearSeason.end) return 'newyear';
  if (today >= christmasSeason.start && today <= christmasSeason.end) return 'christmas';
  return null;
}
