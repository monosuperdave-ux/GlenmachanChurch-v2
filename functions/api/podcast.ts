// ─────────────────────────────────────────────────────────────
// Cloudflare Pages Function: GET /api/podcast
//
// Returns the church podcast's sermons as a simple list for the Sermons page.
// New sermons added in Spotify for Creators show up here by themselves,
// usually within half an hour. No API key or account needed.
// ─────────────────────────────────────────────────────────────

import { feedNote, loadEpisodes } from '../../src/lib/podcastFeed';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'X-Podcast-Feed': feedNote || 'none',
      'Cache-Control': status === 200 ? 'public, max-age=300, s-maxage=900' : 'no-store',
    },
  });

export const onRequestGet = async () => {
  try {
    const episodes = await loadEpisodes();
    return episodes ? json({ ok: true, episodes }) : json({ ok: false, episodes: [] }, 502);
  } catch {
    return json({ ok: false, episodes: [] }, 502);
  }
};
