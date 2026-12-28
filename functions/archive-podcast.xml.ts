// ─────────────────────────────────────────────────────────────
// Cloudflare Pages Function: GET /archive-podcast.xml
//
// The podcast feed for Pastor James A Connolly's archive sermons. Spotify,
// Apple and other podcast apps read this address to list the sermons.
// It is made from the same list as the Archive page (src/data/archive.ts),
// so a sermon added there turns up in the podcast apps by itself.
//
// - Sermons are numbered oldest first. Undated ones come last, and carry the
//   day they went online, because podcast apps insist on a date.
// - Each sermon's `guid` is its file number. Never change those, or people's
//   apps will list the sermon twice.
// - The `?v=` on each sound file is its size. If a recording is replaced, its size in
//   src/data/archiveSizes.json changes, and the podcast apps know to fetch it again.
// ─────────────────────────────────────────────────────────────

import { archiveSermons } from '../src/data/archive';
import sizes from '../src/data/archiveSizes.json';

const SITE = 'https://glenmachanchurch.org';
const PUT_ONLINE = '2026-12-28';
const COVER = `${SITE}/images/archive-podcast-cover.jpg`;
const SHOW = 'Pastor James A Connolly Sermon Archive';
const ABOUT =
  'Sermons by the late Pastor James A Connolly, a founding member of the Churches of God in Northern Ireland, who pastored at Strandtown and then at Glenmachan in East Belfast. ' +
  'They were preached between 1981 and 2005 and come from old cassette tapes, so you may hear some hiss. ' +
  'With thanks to the late Charlie Ives, who recorded them, and to John Boyde, who converted and catalogued the tapes. ' +
  'You can also listen at glenmachanchurch.org/archive.';

const safe = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const longDate = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const items = () =>
  archiveSermons.map((s, i) => {
    const file = s.id;
    const bytes = (sizes as Record<string, number>)[file] ?? 0;
    const seconds = bytes ? Math.round(bytes / 8000) : (s.minutes ?? 0) * 60; // every file is 64 kbps, so 8,000 bytes a second
    const day = s.date.startsWith('9999') ? PUT_ONLINE : s.date;
    const about = [
      s.dateNote ? `${s.dateNote}.` : `Preached on ${longDate(s.date)}.`,
      ...(s.bible ? [`Bible: ${s.bible}`] : []),
      ...s.description,
      'Pastor James A Connolly. From the Glenmachan Church of God archive: glenmachanchurch.org/archive',
    ];
    return `<item>
<title>${safe(s.title)}</title>
<itunes:title>${safe(s.title)}</itunes:title>
<description>${safe(about.map((p) => `<p>${safe(p)}</p>`).join(''))}</description>
<guid isPermaLink="false">glenmachan-connolly-${file.slice(0, 4)}</guid>
<pubDate>${new Date(`${day}T12:00:00Z`).toUTCString()}</pubDate>
<enclosure url="${SITE}/api/archive/${file}?v=${bytes}" length="${bytes}" type="audio/mpeg"/>
<itunes:duration>${seconds}</itunes:duration>
<itunes:episode>${i + 1}</itunes:episode>
<itunes:episodeType>full</itunes:episodeType>
<itunes:explicit>false</itunes:explicit>
</item>`;
  });

const feed = () => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${SHOW}</title>
<link>${SITE}/archive</link>
<atom:link href="${SITE}/archive-podcast.xml" rel="self" type="application/rss+xml"/>
<description>${safe(ABOUT)}</description>
<language>en-gb</language>
<copyright>Glenmachan Church of God</copyright>
<itunes:author>Glenmachan Church</itunes:author>
<itunes:owner>
<itunes:name>Glenmachan Church</itunes:name>
<itunes:email>podcasts@glenmachanchurch.org</itunes:email>
</itunes:owner>
<itunes:image href="${COVER}"/>
<image><url>${COVER}</url><title>${SHOW}</title><link>${SITE}/archive</link></image>
<itunes:category text="Religion &amp; Spirituality"><itunes:category text="Christianity"/></itunes:category>
<itunes:explicit>false</itunes:explicit>
<itunes:type>serial</itunes:type>
${items().join('\n')}
</channel>
</rss>
`;

// Podcast apps look several times an hour. The ETag lets us answer "nothing new" cheaply.
let made: { body: string; etag: string } | undefined;

const handle = async ({ request }: { request: Request }) => {
  if (!made) {
    const body = feed();
    const hash = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(body));
    made = { body, etag: `"${[...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('')}"` };
  }
  const headers = {
    'Content-Type': 'application/rss+xml; charset=utf-8',
    'Cache-Control': 'public, max-age=900',
    ETag: made.etag,
  };
  if (request.headers.get('if-none-match')?.replace(/^W\//, '') === made.etag) return new Response(null, { status: 304, headers });
  return new Response(request.method === 'HEAD' ? null : made.body, { headers });
};

export const onRequestGet = handle;
export const onRequestHead = handle;
