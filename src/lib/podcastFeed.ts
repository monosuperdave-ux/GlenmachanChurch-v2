// Reads the church podcast's public feed (hosted free by Spotify for Creators).
// Used by functions/api/podcast.ts and functions/api/podcast-file.ts.
//
// Episode titles are typed into Spotify as "Sermon title - Speaker 6 December 2026",
// and descriptions can start with "Series:" and "Bible:" lines. Anything that doesn't
// follow the pattern still works: it just shows as it was typed.

export const PODCAST_FEED = 'https://anchor.fm/s/11be47e6c/podcast/rss';

export type Episode = {
  id: string;
  title: string;
  speaker: string;
  date: string; // YYYY-MM-DD
  dateNote?: string; // shown instead of the date when it isn’t known (Connolly archive only)
  series: string;
  bible: string;
  description: string[]; // paragraphs of plain text
  minutes: number;
  image: string;
  audio: string;
};

const decode = (s: string) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, '’')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const pick = (xml: string, tag: string) => {
  const m = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`));
  return m ? m[1].replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, '$1').trim() : '';
};

const attr = (xml: string, tag: string, name: string) =>
  decode(xml.match(new RegExp(`<${tag}\\s[^>]*?${name}="([^"]*)"`))?.[1] ?? '');

const https = (url: string) => (url.startsWith('https://') ? url : '');

const toMinutes = (duration: string) => {
  const seconds = duration.split(':').reduce((total, part) => total * 60 + (Number(part) || 0), 0);
  return Math.round(seconds / 60);
};

export function parseFeed(xml: string): Episode[] {
  return xml
    .split('<item>')
    .slice(1)
    .map((item) => {
      const fullTitle = decode(pick(item, 'title')).replace(/\s+/g, ' ');
      const parts = fullTitle.match(/^(.+) [-–] (.+?) (\d{1,2} [A-Z][a-z]+ \d{4})$/);
      const published = new Date(pick(item, 'pubDate'));

      const lines = pick(item, 'description')
        .split(/<\/p>|<br\s*\/?>|\n/)
        .map((line) => decode(line.replace(/<[^>]*>/g, '')).trim())
        .filter(Boolean);
      const labelled = (label: string) =>
        lines.find((line) => line.startsWith(`${label}:`))?.slice(label.length + 1).trim() ?? '';

      return {
        id: pick(item, 'guid'),
        title: parts ? parts[1].trim() : fullTitle,
        speaker: parts ? parts[2].trim() : '',
        date: Number.isNaN(published.getTime()) ? '' : published.toLocaleDateString('en-CA', { timeZone: 'Europe/London' }),
        series: labelled('Series'),
        bible: labelled('Bible'),
        // Leave out the lines shown elsewhere on the page, and the church's name and web address
        description: lines.filter((line) => !/^(Series|Bible):|^Glenmachan Church of God, Belfast$|^glenmachanchurch\.org$/i.test(line)),
        minutes: toMinutes(pick(item, 'itunes:duration')),
        image: https(attr(item, 'itunes:image', 'href')),
        audio: https(attr(item, 'enclosure', 'url')),
      };
    })
    .filter((e) => e.id && e.title && e.audio)
    .sort((a, b) => b.date.localeCompare(a.date));
}

// What happened on the last read, for checking problems: see the X-Podcast-Feed header on /api/podcast
export let feedNote = '';

// Spotify's servers can hold an old copy, or a "not found", at the plain address, so this asks at an
// address that changes every 15 minutes and falls back to the plain one. Cloudflare keeps a good
// copy for 15 minutes but never keeps an error.
export async function loadEpisodes(): Promise<Episode[] | null> {
  const fresh = `${PODCAST_FEED}?t=${Math.floor(Date.now() / 900_000)}`;
  const notes: string[] = [];
  for (const url of [fresh, PODCAST_FEED]) {
    try {
      const res = await fetch(url, {
        headers: { Accept: 'application/rss+xml, application/xml, text/xml' },
        cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 900, '300-599': -1 } },
      } as RequestInit);
      const episodes = res.ok ? parseFeed(await res.text()) : [];
      notes.push(`${res.status}/${episodes.length}`);
      if (episodes.length) return episodes;
    } catch (e) {
      notes.push(e instanceof Error ? e.message.replace(/[^\x20-\x7e]/g, '').slice(0, 120) : 'failed');
    } finally {
      feedNote = notes.join(', ');
    }
  }
  return null;
}
