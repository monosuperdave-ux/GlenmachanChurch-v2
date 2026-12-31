// Turns the church's recent YouTube videos into a tidy list of full services.
//
// Livestreams appear on YouTube just after midnight, their titles are typed in a hurry, and a
// stream that had to be restarted leaves an empty video behind. So the date comes from when the
// video went up rather than from its title, and only the last video of each day is kept.

export type Video = { id: string; title: string; published: string };
export type Service = { id: string; title: string; date: string };

const SIX_HOURS = 6 * 60 * 60 * 1000;

const serviceDate = (published: string) =>
  new Date(new Date(published).getTime() - SIX_HOURS).toLocaleDateString('en-CA', { timeZone: 'Europe/London' });

// Special services keep their own name; the rest are called what they are
const serviceTitle = (title: string, date: string) => {
  const name = title.split('|')[0].trim();
  if (/christmas|carol|easter|good friday|remembrance|baptism|harvest|thanksgiving|enrolment/i.test(name)) return name.replace(/\s+20\d\d$/, '');
  if (/evening/i.test(name)) return 'Evening service';
  return new Date(`${date}T12:00:00`).getDay() === 0 ? 'Sunday morning service' : name;
};

export function fullServices(videos: Video[], sermonIds: Set<string>, limit: number): Service[] {
  const seen = new Set<string>();
  return [...videos]
    .filter((v) => !sermonIds.has(v.id) && !Number.isNaN(Date.parse(v.published)))
    .sort((a, b) => b.published.localeCompare(a.published))
    .map((v) => {
      const date = serviceDate(v.published);
      return { id: v.id, date, title: serviceTitle(v.title, date), evening: /evening/i.test(v.title) };
    })
    .filter((v) => {
      const key = `${v.date}${v.evening ? ' evening' : ''}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit)
    .map(({ id, title, date }) => ({ id, title, date }));
}
