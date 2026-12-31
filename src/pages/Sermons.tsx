import { type KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Archive, ArrowRight, Bell, BookOpen, Church, Headphones, Play, PlayCircle, Search, Youtube } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PodcastSection from '@/components/PodcastSection';
import type { PlayRequest } from '@/components/SermonBrowser';
import { church } from '@/data/church';
import { type SermonVideo, sermonVideos } from '@/data/sermonVideos';
import { fullServices, type Service, type Video } from '@/lib/fullServices';
import type { Episode } from '@/lib/podcastFeed';

// One place to watch or listen, with three choices:
//   Sermons       - from src/data/sermonVideos.ts
//   Full services - the last few, from YouTube by way of /api/sermons, so they update themselves
//   Podcast       - from /api/podcast, so it updates itself too
// All the videos play in the one player at the top.

const SERVICES_SHOWN = 4;
const PAGE_SIZE = 9;
const playerAllow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';

const tabs = [
  { id: 'sermons', label: 'Sermons', hint: 'Just the message', icon: PlayCircle },
  { id: 'services', label: 'Full services', hint: 'Start to finish', icon: Church },
  { id: 'podcast', label: 'Podcast', hint: 'Listen anywhere', icon: Headphones },
] as const;
type Tab = (typeof tabs)[number]['id'];

// Links such as /sermons#podcast open the right tab. #listen and #watch are older links, which are
// used in our YouTube descriptions, so they need to keep working.
const tabFromHash = (hash: string): Tab | null => {
  const name = hash.replace('#', '');
  if (name === 'listen') return 'podcast';
  if (name === 'watch') return 'sermons';
  return tabs.find((t) => t.id === name)?.id ?? null;
};

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const shortDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const plain = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'");

const Thumb = ({ id, sizes }: { id: string; sizes: string }) => (
  <img
    src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`}
    srcSet={`https://i.ytimg.com/vi/${id}/mqdefault.jpg 320w, https://i.ytimg.com/vi/${id}/maxresdefault.jpg 1280w`}
    sizes={sizes}
    alt=""
    loading="lazy"
    decoding="async"
    width={320}
    height={180}
  />
);

type Showing = { kind: 'sermon'; item: SermonVideo } | { kind: 'service'; item: Service };

export default function Sermons() {
  const { hash } = useLocation();
  const [tab, setTab] = useState<Tab>(() => tabFromHash(hash) ?? 'sermons');
  const [showing, setShowing] = useState<Showing>({ kind: 'sermon', item: sermonVideos[0] });
  const [playing, setPlaying] = useState(false);
  const [videos, setVideos] = useState<Video[] | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [podcastStatus, setPodcastStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [request, setRequest] = useState<PlayRequest | null>(null);
  const [series, setSeries] = useState('');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE_SIZE);
  const stageRef = useRef<HTMLDivElement>(null);
  const browseRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Partial<Record<Tab, HTMLButtonElement | null>>>({});

  useEffect(() => {
    let cancelled = false;
    fetch('/api/sermons')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { ok?: boolean; videos?: Video[] } | null) => { if (!cancelled) setVideos(data?.videos ?? []); })
      .catch(() => { if (!cancelled) setVideos([]); });
    fetch('/api/podcast')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { ok?: boolean; episodes?: Episode[] } | null) => {
        if (cancelled) return;
        if (!data?.ok || !data.episodes?.length) return setPodcastStatus('unavailable');
        setEpisodes(data.episodes);
        setPodcastStatus('ready');
      })
      .catch(() => { if (!cancelled) setPodcastStatus('unavailable'); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const wanted = tabFromHash(hash);
    if (!wanted) return;
    setTab(wanted);
    // Wait a moment, as Layout moves a newly opened page to the top first
    const frame = requestAnimationFrame(() => browseRef.current?.scrollIntoView({ behavior: 'instant' as ScrollBehavior }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  const services = useMemo(() => fullServices(videos ?? [], new Set(sermonVideos.map((s) => s.id)), SERVICES_SHOWN), [videos]);
  const episodeFor = (sermon: SermonVideo) => sermon.noListen ? undefined : episodes.find((e) => e.date === sermon.date && e.speaker === sermon.speaker);

  // Only series with more than one sermon are worth a button
  const seriesNames = useMemo(() => {
    const names = sermonVideos.map((s) => s.series).filter((s): s is string => Boolean(s));
    return [...new Set(names)].filter((name) => names.filter((n) => n === name).length > 1);
  }, []);

  const matches = useMemo(() => {
    const words = plain(query).split(/\s+/).filter(Boolean);
    const found = sermonVideos.filter((s) => {
      const text = plain([s.title, s.speaker, s.bible, s.series, s.about, shortDate(s.date)].join(' '));
      return (!series || s.series === series) && words.every((word) => text.includes(word));
    });
    // A series reads best from part one onwards
    return series ? found.reverse() : found;
  }, [query, series]);

  const openTab = (next: Tab) => {
    setTab(next);
    window.history.replaceState(window.history.state, '', `#${next}`);
  };

  const onTabKey = (e: KeyboardEvent) => {
    const at = tabs.findIndex((t) => t.id === tab);
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = tabs[(to + tabs.length) % tabs.length].id;
    openTab(next);
    tabRefs.current[next]?.focus();
  };

  const watch = (next: Showing) => {
    document.querySelectorAll('audio').forEach((a) => a.pause());
    setShowing(next);
    setPlaying(true);
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const listen = (episode: Episode) => {
    setPlaying(false); // stop the video
    openTab('podcast');
    setRequest((r) => ({ id: episode.id, n: (r?.n ?? 0) + 1 }));
    browseRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const { item } = showing;
  const sermon = showing.kind === 'sermon' ? showing.item : null;
  const stageEpisode = sermon && episodeFor(sermon);
  const isLatest = sermon?.id === sermonVideos[0].id;

  return (
    <>
      <section className="page-hero watch-hero" aria-labelledby="sermons-title">
        <div className="hero-glow" />
        <div className="container page-hero-content">
          <h1 id="sermons-title">Watch <em>&amp; listen</em></h1>
          <p className="hero-lede">Missed a Sunday, or want to hear a message again? It’s all here, and it’s all free.</p>

          <div className="stage" ref={stageRef}>
            <div className="stage-video">
              {playing ? (
                <iframe key={item.id} title={item.title} src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0`} allow={playerAllow} allowFullScreen />
              ) : (
                <button type="button" onClick={() => watch(showing)} aria-label={`Watch ${item.title}`}>
                  <Thumb id={item.id} sizes="(max-width: 900px) 100vw, 700px" />
                  <span className="stage-play"><Play size={30} fill="currentColor" aria-hidden="true" /></span>
                </button>
              )}
            </div>
            <div className="stage-text" aria-live="polite">
              <div className="section-label light">{sermon ? (isLatest ? 'Latest sermon' : 'Sermon') : 'Full service'}</div>
              <h2>{item.title}</h2>
              <p className="stage-meta">{sermon && <strong>{sermon.speaker}</strong>}{formatDate(item.date)}{sermon && ` · ${sermon.minutes} minutes`}</p>
              {sermon && <p className="stage-bible"><BookOpen size={15} aria-hidden="true" /> {sermon.bible}</p>}
              <p className="stage-about">{sermon ? sermon.about : 'The whole service, just as it was streamed.'}</p>
              <div className="page-hero-actions">
                {!playing && <button type="button" className="button button-orange" onClick={() => watch(showing)}><Play size={16} /> Watch</button>}
                {stageEpisode && <button type="button" className="button button-ghost" onClick={() => listen(stageEpisode)}><Headphones size={16} /> Listen instead</button>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section watch-browse" ref={browseRef} aria-label="Browse sermons, services and podcast">
        <div className="container">
          <div className="watch-tabs" role="tablist" aria-label="Choose what to watch or listen to" onKeyDown={onTabKey}>
            {tabs.map(({ id, label, hint, icon: Icon }) => (
              <button
                key={id}
                ref={(el) => { tabRefs.current[id] = el; }}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={tab === id}
                aria-controls={`panel-${id}`}
                tabIndex={tab === id ? 0 : -1}
                onClick={() => openTab(id)}
              >
                <Icon size={24} aria-hidden="true" />
                <span><strong>{label}</strong><small>{hint}</small></span>
              </button>
            ))}
          </div>

          <div role="tabpanel" id="panel-sermons" aria-labelledby="tab-sermons" hidden={tab !== 'sermons'}>
            <div className="center-heading">
              <h2>Recent <span>sermons.</span></h2>
              <p>Just the message, without the rest of the service.</p>
            </div>
            <div className="watch-tools">
              <div className="watch-series" role="group" aria-label="Choose a series">
                {['', ...seriesNames].map((name) => (
                  <button key={name} type="button" aria-pressed={series === name} onClick={() => { setSeries(name); setShown(PAGE_SIZE); }}>{name || 'All sermons'}</button>
                ))}
              </div>
              <label className="podcast-search">
                <span className="sr-only">Find a sermon</span>
                <span className="podcast-search-box">
                  <Search size={17} aria-hidden="true" />
                  <input type="search" value={query} placeholder="Speaker, title or Bible book" onChange={(e) => { setQuery(e.target.value); setShown(PAGE_SIZE); }} />
                </span>
              </label>
            </div>
            <p className="sr-only" role="status">{query || series ? `${matches.length} sermons found` : ''}</p>
            {matches.length > 0 ? (
              <ul className="watch-grid">
                {matches.slice(0, shown).map((s) => {
                  const episode = episodeFor(s);
                  return (
                    <li key={s.id} className={item.id === s.id ? 'is-current' : undefined}>
                      <button type="button" className="watch-card" onClick={() => watch({ kind: 'sermon', item: s })} aria-label={`Watch ${s.title}, ${s.speaker}`}>
                        <span className="watch-thumb">
                          <Thumb id={s.id} sizes="(max-width: 640px) 100vw, 370px" />
                          <span className="watch-length">{s.minutes} min</span>
                        </span>
                        {s.series && <span className="watch-tag">{s.series}{s.part ? `, part ${s.part}` : ''}</span>}
                        <strong>{s.title}</strong>
                        <span className="watch-meta">{s.speaker}<br />{shortDate(s.date)} · {s.bible}</span>
                      </button>
                      {episode && <button type="button" className="text-link watch-listen" onClick={() => listen(episode)} aria-label={`Listen to ${s.title}`}><Headphones size={15} aria-hidden="true" /> Listen instead</button>}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="podcast-none">No sermons match that. Try a speaker’s name or a book of the Bible.</p>
            )}
            {matches.length > shown && <button type="button" className="button button-outline podcast-more" onClick={() => setShown(shown + PAGE_SIZE)}>Show more sermons</button>}
          </div>

          <div role="tabpanel" id="panel-services" aria-labelledby="tab-services" hidden={tab !== 'services'}>
            <div className="center-heading">
              <h2>Full <span>services.</span></h2>
              <p>Couldn’t be with us? Here are our last few services from start to finish, with the worship, prayer and message.</p>
            </div>
            {services.length > 0 ? (
              <ul className="watch-grid two">
                {services.map((s) => (
                  <li key={s.id} className={item.id === s.id ? 'is-current' : undefined}>
                    <button type="button" className="watch-card" onClick={() => watch({ kind: 'service', item: s })} aria-label={`Watch ${s.title}, ${shortDate(s.date)}`}>
                      <span className="watch-thumb"><Thumb id={s.id} sizes="(max-width: 640px) 100vw, 480px" /></span>
                      <strong>{s.title}</strong>
                      <span className="watch-meta">{formatDate(s.date)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="podcast-none">{videos === null ? 'Loading our recent services…' : 'Our recent services can’t be loaded just now, but you can still watch them on YouTube.'}</p>
            )}
            <div className="page-hero-actions centered watch-after">
              <a className="button button-outline" href={`${church.youtube}/streams`} target="_blank" rel="noreferrer"><Youtube size={16} /> Older services on YouTube</a>
            </div>
          </div>

          <div role="tabpanel" id="panel-podcast" aria-labelledby="tab-podcast" hidden={tab !== 'podcast'}>
            <PodcastSection episodes={episodes} status={podcastStatus} request={request} />
          </div>
        </div>
      </section>

      <section className="page-section alt" aria-labelledby="archive-link-title">
        <div className="container center-heading">
          <div className="section-label"><Archive size={14} /> From our archive</div>
          <h2 id="archive-link-title">Pastor James A <span>Connolly.</span></h2>
          <p>Sermons by the late Pastor Connolly, from our old cassette recordings.</p>
          <div className="page-hero-actions centered">
            <Link className="button button-dark" to="/archive">Open the archive <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="container">
          <h2>Never miss <span>a Sunday.</span></h2>
          <p>Subscribe to our YouTube channel to be notified whenever a new service goes up.</p>
          <div className="page-hero-actions centered">
            <a className="button button-dark" href={church.youtube} target="_blank" rel="noreferrer"><Bell size={16} /> Subscribe on YouTube</a>
          </div>
        </div>
      </section>
    </>
  );
}
