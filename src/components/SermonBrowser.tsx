import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Download, Pause, Play, Search } from 'lucide-react';
import type { Episode } from '@/lib/podcastFeed';

// The sermon player with its searchable list. Used by the podcast (Sermons page) and the
// Connolly archive (Archive page), so both look and work the same.

const PAGE_SIZE = 8;

const formatDate = (date: string) =>
  date ? new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

// Some old recordings have no known date, so they carry a note to show instead
const dateText = (e: Episode) => e.dateNote ?? formatDate(e.date);

const plain = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'");

// Another part of the page asking for a sermon to be played. `n` goes up each time, so asking twice works.
export type PlayRequest = { id: string; n: number };

type Props = {
  episodes: Episode[];
  downloadLink: (episode: Episode) => string;
  searchHint: string;
  noMatches: string;
  request?: PlayRequest | null;
};

export default function SermonBrowser({ episodes, downloadLink, searchHint, noMatches, request }: Props) {
  const [picked, setPicked] = useState<Episode | null>(null);
  const [playing, setPlaying] = useState(false);
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE_SIZE);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const startNow = useRef(false);
  const current = picked ?? episodes[0] ?? null;

  // Start the sermon that was just picked from the list
  useEffect(() => {
    if (!startNow.current) return;
    startNow.current = false;
    audioRef.current?.play().catch(() => { /* the visitor can press play instead */ });
  }, [picked]);

  // Play the sermon another part of the page asked for
  useEffect(() => {
    const wanted = request && episodes.find((e) => e.id === request.id);
    if (!wanted) return;
    startNow.current = true;
    setPicked({ ...wanted });
    // Only when a new request arrives, not when the list reloads
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request]);

  const choose = (episode: Episode) => {
    if (episode.id === current?.id) {
      if (playing) audioRef.current?.pause();
      else audioRef.current?.play().catch(() => { /* the visitor can press play instead */ });
      return;
    }
    startNow.current = true;
    setPicked(episode);
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const matches = useMemo(() => {
    const words = plain(query).split(/\s+/).filter(Boolean);
    if (!words.length) return episodes;
    return episodes.filter((e) => {
      const text = plain([e.title, e.speaker, e.series, e.bible, dateText(e), ...e.description].join(' '));
      return words.every((word) => text.includes(word));
    });
  }, [episodes, query]);

  return (
    <>
      {current && (
        <div className={current.image ? 'podcast-player' : 'podcast-player no-image'} ref={playerRef}>
          {current.image && <img src={current.image} alt="" width={260} height={260} loading="lazy" decoding="async" />}
          <div className="podcast-now">
            <h3>{current.title}</h3>
            <p className="podcast-meta">{[current.speaker, dateText(current), current.minutes ? `${current.minutes} minutes` : ''].filter(Boolean).join(' · ')}</p>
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
            <a className="text-link" href={downloadLink(current)} download><Download size={17} /> Download this sermon</a>
          </div>
        </div>
      )}

      {episodes.length > 1 && (
        <div className="podcast-browse">
          <label className="podcast-search">
            <span>Find a sermon</span>
            <span className="podcast-search-box">
              <Search size={17} aria-hidden="true" />
              <input type="search" value={query} placeholder={searchHint} onChange={(e) => { setQuery(e.target.value); setShown(PAGE_SIZE); }} />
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
                      <span>{[e.speaker, dateText(e), e.minutes ? `${e.minutes} min` : ''].filter(Boolean).join(' · ')}</span>
                      {e.bible && <span>{e.bible}</span>}
                    </div>
                    <a className="podcast-download" href={downloadLink(e)} download aria-label={`Download ${e.title}`} title="Download"><Download size={18} /></a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="podcast-none">{noMatches}</p>
          )}
          {matches.length > shown && (
            <button type="button" className="button button-outline podcast-more" onClick={() => setShown(shown + PAGE_SIZE)}>Show more sermons</button>
          )}
        </div>
      )}
    </>
  );
}
