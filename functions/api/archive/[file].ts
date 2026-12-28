// ─────────────────────────────────────────────────────────────
// Cloudflare Pages Function: GET /api/archive/0001-sermon-title.mp3
//
// Plays the archive sermons kept in Cloudflare storage (R2). The storage
// itself stays private: only the sermon files can be fetched, through here.
// Add ?download=1 to save the file instead of playing it.
//
// Set up in Cloudflare: Workers & Pages > this project > Settings > Bindings,
// an "R2 bucket" binding with the variable name ARCHIVE.
// ─────────────────────────────────────────────────────────────

type StoredFile = {
  body?: ReadableStream;
  size: number;
  httpEtag: string;
  range?: { offset?: number; length?: number; suffix?: number };
};
type Storage = {
  head: (key: string) => Promise<StoredFile | null>;
  get: (key: string, options: { range: Headers }) => Promise<StoredFile | null>;
};
type Context = { request: Request; env: { ARCHIVE?: Storage }; params: { file: string } };

const notAvailable = (status: number) =>
  new Response('Sorry, this sermon can’t be played just now.', {
    status,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const handle = async ({ request, env, params }: Context) => {
  const name = params.file;
  if (!/^\d{4}-[a-z0-9-]+\.mp3$/.test(name)) return notAvailable(404);
  if (!env.ARCHIVE) return notAvailable(503);

  const headers = new Headers({
    'Content-Type': 'audio/mpeg',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=86400',
    'X-Robots-Tag': 'noindex',
  });
  if (new URL(request.url).searchParams.has('download')) headers.set('Content-Disposition', `attachment; filename="${name}"`);

  try {
    if (request.method === 'HEAD') {
      const info = await env.ARCHIVE.head(name);
      if (!info) return notAvailable(404);
      headers.set('Content-Length', String(info.size));
      headers.set('ETag', info.httpEtag);
      return new Response(null, { headers });
    }

    // Players ask for a piece at a time so people can jump about in the sermon
    // The storage very occasionally trips up, so give it a second try
    const fetchFile = () => env.ARCHIVE!.get(name, { range: request.headers });
    const file = await fetchFile().catch(fetchFile);
    if (!file?.body) return notAvailable(404);
    headers.set('ETag', file.httpEtag);

    const { offset, length: wanted, suffix } = file.range ?? {};
    const start = offset ?? (suffix ? Math.max(0, file.size - suffix) : 0);
    const length = wanted ?? file.size - start;
    headers.set('Content-Length', String(length));
    const partial = request.headers.has('range');
    if (partial) headers.set('Content-Range', `bytes ${start}-${start + length - 1}/${file.size}`);
    return new Response(file.body, { status: partial ? 206 : 200, headers });
  } catch {
    return notAvailable(502);
  }
};

export const onRequestGet = handle;
export const onRequestHead = handle;
