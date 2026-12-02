// ─────────────────────────────────────────────────────────────
// Cloudflare Pages Function: runs for every page request.
//
// Facebook, WhatsApp, X and others build link previews from the tags in the
// page's <head>, and they don't run the website's code. Without this, every
// page would share the homepage's title, description and picture.
// This swaps in each page's own title, description and (optional) picture
// from src/data/pageMeta.ts before the page is sent. Everything else passes
// through untouched.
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
  if (request.method !== 'GET' || !(response.headers.get('content-type') ?? '').includes('text/html')) return response;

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
