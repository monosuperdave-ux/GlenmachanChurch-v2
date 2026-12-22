// ─────────────────────────────────────────────────────────────
// Cloudflare Pages Function: runs for every page request.
//
// Facebook, WhatsApp, X and others build link previews from the tags in the
// page's <head>, and they don't run the website's code. Without this, every
// page would share the homepage's title, description and picture.
// This swaps in each page's own title, description and (optional) picture
// from src/data/pageMeta.ts before the page is sent.
//
// It also gives missing files (scripts, styles, photos) a proper "not found".
// Cloudflare would otherwise answer with the homepage, and for a few seconds
// during an update a browser could save that in place of the real file and show
// a blank page for hours.
//
// Everything else passes through untouched.
// ─────────────────────────────────────────────────────────────

import { pageMeta } from '../src/data/pageMeta';

const DEFAULT_IMAGE = '/images/Glenmachan_soft_edges.jpg';

// HTMLRewriter is built into Cloudflare
// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare const HTMLRewriter: any;

const setContent = (value: string) => ({
  element(el: { setAttribute: (name: string, value: string) => void }) {
    el.setAttribute('content', value);
  },
});

export const onRequest = async ({ request, next }: { request: Request; next: () => Promise<Response> }) => {
  const response = await next();
  const isHtml = (response.headers.get('content-type') ?? '').includes('text/html');

  // A web page in answer to a request for a file means the file isn't there
  if (isHtml && /\.(?!html?$)[a-z0-9]{2,5}$/i.test(new URL(request.url).pathname)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
    });
  }

  if (request.method !== 'GET' || !isHtml) return response;

  const { origin, pathname } = new URL(request.url); // glenmachanchurch.org, or the preview copy
  const path = pathname.replace(/\/+$/, '') || '/';
  const meta = pageMeta[path];
  if (!meta) return response;

  const url = `${origin}${path}`;
  const image = `${origin}${meta.image ?? DEFAULT_IMAGE}`;

  return new HTMLRewriter()
    .on('title', { element(el: { setInnerContent: (s: string) => void }) { el.setInnerContent(meta.title); } })
    .on('meta[name="description"]', setContent(meta.description))
    .on('meta[property="og:title"]', setContent(meta.title))
    .on('meta[property="og:description"]', setContent(meta.description))
    .on('meta[property="og:url"]', setContent(url))
    .on('meta[property="og:image"]', setContent(image))
    .on('meta[name="twitter:image"]', setContent(image))
    .transform(response);
};
