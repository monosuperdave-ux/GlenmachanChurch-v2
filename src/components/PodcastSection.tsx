import { Headphones, Podcast } from 'lucide-react';
import SermonBrowser, { type PlayRequest } from '@/components/SermonBrowser';
import { church } from '@/data/church';
import type { Episode } from '@/lib/podcastFeed';

// The church podcast: sermons to listen to or download. The Sermons page loads the list from
// /api/podcast, which reads the podcast's feed, so new sermons added in Spotify for Creators
// appear by themselves. If it can't be reached, visitors still get the Spotify and Apple buttons.

type Props = {
  episodes: Episode[];
  status: 'loading' | 'ready' | 'unavailable';
  request: PlayRequest | null;
};

export default function PodcastSection({ episodes, status, request }: Props) {
  return (
    <>
      <div className="center-heading">
        <h2>Sermon <span>podcast.</span></h2>
        <p>Listen here, download a sermon for later, or follow us in your podcast app. It’s all free.</p>
        <div className="page-hero-actions centered podcast-apps">
          <a className="button button-dark" href={church.podcastSpotify} target="_blank" rel="noreferrer"><Headphones size={16} /> Listen on Spotify</a>
          <a className="button button-dark" href={church.podcastApple} target="_blank" rel="noreferrer"><Podcast size={16} /> Listen on Apple Podcasts</a>
        </div>
      </div>

      <SermonBrowser
        episodes={episodes}
        request={request}
        downloadLink={(e) => `/api/podcast-file?id=${encodeURIComponent(e.id)}`}
        searchHint="Speaker, title or Bible book"
        noMatches="No sermons match that. Try a speaker’s name or a book of the Bible."
      />

      {status === 'unavailable' && <p className="podcast-none">The list of sermons can’t be loaded just now, but you can still listen on Spotify or Apple Podcasts.</p>}
    </>
  );
}
