import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Download, Headphones, Pause, Play, Podcast, Search } from 'lucide-react';
import { church } from '@/data/church';
import type { Episode } from '@/lib/podcastFeed';

// The church podcast: sermons to listen to or download. The list comes from /api/podcast,
// which reads the podcast's feed, so new sermons added in Spotify for Creators appear by
// themselves. If it can't be reached (or when testing with `npm run dev`), visitors still
// get the Spotify and Apple Podcasts buttons.

const PAGE_SIZE = 8;

const formatDate = (date: string) =>
  date ? new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

const plain = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'");

export default function PodcastSection() {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [current, setCurrent] = useState<Episode | null>(null);
  const [playing, setPlaying] = useState(false);
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE_SIZE);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const startNow = useRef(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/podcast')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { ok?: boolean; episodes?: Episode[] } | null) => {
        if (cancelled) return;
        if (!data?.ok || !data.episodes?.length) return setStatus('unavailable');
        setEpisodes(data.episodes);
        setCurrent(data.episodes[0]);
        setStatus('ready');
      })
      .catch(() => { if (!cancelled) setStatus('unavailable'); });
    return () => { cancelled = true; };
  }, []);

  // Start the sermon that was just picked from the list
  useEffect(() => {
    if (!startNow.current) return;
    startNow.current = false;
    audioRef.current?.play().catch(() => { /* the visitor can press play instead */ });
  }, [current]);

  const choose = (episode: Episode) => {
    if (episode.id === current?.id) {
      if (playing) audioRef.current?.pause();
      else audioRef.current?.play().catch(() => { /* the visitor can press play instead */ });
      return;
    }
    startNow.current = true;
    setCurrent(episode);
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const matches = useMemo(() => {
    const words = plain(query).split(/\s+/).filter(Boolean);
    if (!words.length) return episodes;
    return episodes.filter((e) => {
      const text = plain([e.title, e.speaker, e.series, e.bible, formatDate(e.date), ...e.description].join(' '));
      return words.every((word) => text.includes(word));
    });
  }, [episodes, query]);

  return (
    <section className="page-section" id="listen" aria-labelledby="listen-title">
      <div className="container">
        <div className="center-heading">
          <div className="section-label"><Headphones size={14} /> Listen</div>
          <h2 id="listen-title">Sermon <span>podcast.</span></h2>
          <p>Listen here, download a sermon for later, or follow us in your podcast app. It’s all free.</p>
        </div>

        {current && (
          <div className="podcast-player" ref={playerRef}>
            {current.image && <img src={current.image} alt="" width={260} height={260} loading="lazy" decoding="async" />}
            <div className="podcast-now">
              <h3>{current.title}</h3>
              <p className="podcast-meta">{[current.speaker, formatDate(current.date), current.minutes ? `${current.minutes} minutes` : ''].filter(Boolean).join(' · ')}</p>
              {current.bible && <p className="podcast-bible"><BookOpen size={15} aria-hidden="true" /> {current.bible}</p>}
              {current.series && <p className="podcast-series">Series: {current.series}</p>}
              {current.description.map((text) => <p key={text}>{text}</p>)}
              <audio
                ref={audioRef}
                controls
                preload="none"
                src={current.audio}
                aria-label={`Play ${current.title}`}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
              />
              <a className="text-link" href={`/api/podcast-file?id=${encodeURIComponent(current.id)}`} download><Download size={17} /> Download this sermon</a>
            </div>
          </div>
        )}

        {episodes.length > 1 && (
          <div className="podcast-browse">
            <label className="podcast-search">
              <span>Find a sermon</span>
              <span className="podcast-search-box">
                <Search size={17} aria-hidden="true" />
                <input type="search" value={query} placeholder="Speaker, title or Bible book" onChange={(e) => { setQuery(e.target.value); setShown(PAGE_SIZE); }} />
              </span>
            </label>
            <p className="sr-only" role="status">{query ? `${matches.length} sermons found` : ''}</p>
            {matches.length > 0 ? (
              <ul className="podcast-list">
                {matches.slice(0, shown).map((e) => {
                  const isCurrent = e.id === current?.id;
                  const isPlaying = isCurrent && playing;
                  return (
                    <li key={e.id} className={isCurrent ? 'is-current' : undefined}>
                      <button type="button" className="podcast-play" onClick={() => choose(e)} aria-label={`${isPlaying ? 'Pause' : 'Play'} ${e.title}`}>
                        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                      </button>
                      <div>
                        <strong>{e.title}</strong>
                        <span>{[e.speaker, formatDate(e.date), e.minutes ? `${e.minutes} min` : ''].filter(Boolean).join(' · ')}</span>
                        {e.bible && <span>{e.bible}</span>}
                      </div>
                      <a className="podcast-download" href={`/api/podcast-file?id=${encodeURIComponent(e.id)}`} download aria-label={`Download ${e.title}`} title="Download"><Download size={18} /></a>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="podcast-none">No sermons match that. Try a speaker’s name or a book of the Bible.</p>
            )}
            {matches.length > shown && (
              <button type="button" className="button button-outline podcast-more" onClick={() => setShown(shown + PAGE_SIZE)}>Show more sermons</button>
            )}
          </div>
        )}

        {status === 'unavailable' && <p className="podcast-none">The list of sermons can’t be loaded just now, but you can still listen on Spotify or Apple Podcasts.</p>}

        <div className="page-hero-actions centered podcast-apps">
          <a className="button button-dark" href={church.podcastSpotify} target="_blank" rel="noreferrer"><Headphones size={16} /> Listen on Spotify</a>
          <a className="button button-dark" href={church.podcastApple} target="_blank" rel="noreferrer"><Podcast size={16} /> Listen on Apple Podcasts</a>
        </div>
      </div>
    </section>
  );
}
