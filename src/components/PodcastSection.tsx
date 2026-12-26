import { useEffect, useState } from 'react';
import { Headphones, Podcast } from 'lucide-react';
import SermonBrowser from '@/components/SermonBrowser';
import { church } from '@/data/church';
import type { Episode } from '@/lib/podcastFeed';

// The church podcast: sermons to listen to or download. The list comes from /api/podcast,
// which reads the podcast's feed, so new sermons added in Spotify for Creators appear by
// themselves. If it can't be reached (or when testing with `npm run dev`), visitors still
// get the Spotify and Apple Podcasts buttons.

export default function PodcastSection() {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/podcast')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { ok?: boolean; episodes?: Episode[] } | null) => {
        if (cancelled) return;
        if (!data?.ok || !data.episodes?.length) return setStatus('unavailable');
        setEpisodes(data.episodes);
        setStatus('ready');
      })
      .catch(() => { if (!cancelled) setStatus('unavailable'); });
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="page-section" id="listen" aria-labelledby="listen-title">
      <div className="container">
        <div className="center-heading">
          <div className="section-label"><Headphones size={14} /> Listen</div>
          <h2 id="listen-title">Sermon <span>podcast.</span></h2>
          <p>Listen here, download a sermon for later, or follow us in your podcast app. It’s all free.</p>
        </div>

        <SermonBrowser
          episodes={episodes}
          downloadLink={(e) => `/api/podcast-file?id=${encodeURIComponent(e.id)}`}
          searchHint="Speaker, title or Bible book"
          noMatches="No sermons match that. Try a speaker’s name or a book of the Bible."
        />

        {status === 'unavailable' && <p className="podcast-none">The list of sermons can’t be loaded just now, but you can still listen on Spotify or Apple Podcasts.</p>}

        <div className="page-hero-actions centered podcast-apps">
          <a className="button button-dark" href={church.podcastSpotify} target="_blank" rel="noreferrer"><Headphones size={16} /> Listen on Spotify</a>
          <a className="button button-dark" href={church.podcastApple} target="_blank" rel="noreferrer"><Podcast size={16} /> Listen on Apple Podcasts</a>
        </div>
      </div>
    </section>
  );
}
