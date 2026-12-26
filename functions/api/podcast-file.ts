// ─────────────────────────────────────────────────────────────
// Cloudflare Pages Function: GET /api/podcast-file?id=...
//
// Used by the Download buttons on the Sermons page. Linking straight to the
// sound file would only play it, so this passes it on marked as a download,
// with a sensible file name. It only works for sermons in our own podcast.
// ─────────────────────────────────────────────────────────────

import { loadEpisodes } from '../../src/lib/podcastFeed';

const notAvailable = (status: number) =>
  new Response('Sorry, this sermon can’t be downloaded just now.', {
    status,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });

export const onRequestGet = async ({ request }: { request: Request }) => {
  try {
    const id = new URL(request.url).searchParams.get('id');
    const episode = (await loadEpisodes())?.find((e) => e.id === id);
    if (!episode) return notAvailable(404);

    const audio = await fetch(episode.audio);
    if (!audio.ok || !audio.body) return notAvailable(502);

    const name = `${episode.date} ${episode.title}`.replace(/[’‘]/g, "'").replace(/[^\w ',!()&-]/g, '').replace(/\s+/g, ' ').trim();
    const headers = new Headers({
      'Content-Type': 'audio/mpeg',
      'Content-Disposition': `attachment; filename="${name}.mp3"`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    });
    const length = audio.headers.get('content-length');
    if (length) headers.set('Content-Length', length);
    return new Response(audio.body, { headers });
  } catch {
    return notAvailable(502);
  }
};
