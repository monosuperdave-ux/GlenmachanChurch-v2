// ─────────────────────────────────────────────────────────────
// Cloudflare Pages Function: GET /api/sermons
//
// Reads the church YouTube channel's free public feeds (the 15 most recent
// videos, and the 15 most recent livestreams) and returns them as one simple
// list for the Sermons page. Asking for both means full services still show
// after a batch of sermon videos has been made public.
// No API key or account needed. Cloudflare keeps a copy for 30 minutes,
// so YouTube is asked at most a couple of times an hour.
// ─────────────────────────────────────────────────────────────

const CHANNEL_ID = 'UCPbVdwA94cp7y8XfDK0yatA'; // Glenmachan Church of God
const FEEDS = [
  `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`,
  `https://www.youtube.com/feeds/videos.xml?playlist_id=UULV${CHANNEL_ID.slice(2)}`,
];

type Video = { id: string; title: string; published: string };

const json = (body: unknown, status = 200, maxAge = 1800) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': status === 200 ? `public, max-age=600, s-maxage=${maxAge}` : 'no-store',
    },
  });

const pick = (xml: string, tag: string) => {
  const m = xml.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  return m ? m[1].trim() : '';
};

const decode = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, '’')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const readFeed = async (feed: string): Promise<Video[]> => {
  try {
    const res = await fetch(feed, { cf: { cacheTtl: 1800, cacheEverything: true } } as RequestInit);
    if (!res.ok) return [];
    return (await res.text())
      .split('<entry>')
      .slice(1)
      .map((entry) => ({
        id: pick(entry, 'yt:videoId'),
        title: decode(pick(entry, 'title')),
        published: pick(entry, 'published'),
      }))
      .filter((v) => /^[\w-]{11}$/.test(v.id) && v.title);
  } catch {
    return [];
  }
};

export const onRequestGet = async () => {
  const lists = await Promise.all(FEEDS.map(readFeed));
  const videos = [...new Map(lists.flat().map((v) => [v.id, v])).values()]
    .sort((a, b) => b.published.localeCompare(a.published));
  return videos.length ? json({ ok: true, videos }) : json({ ok: false, videos: [] }, 502);
};
