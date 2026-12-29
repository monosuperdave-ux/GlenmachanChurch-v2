import { Archive as ArchiveIcon, ArrowRight, Headphones, Heart, Podcast } from 'lucide-react';
import { Link } from 'react-router-dom';
import SermonBrowser from '@/components/SermonBrowser';
import { archiveSermons } from '@/data/archive';
import { church } from '@/data/church';

// Sermons by the late Pastor James A Connolly, from the church's old cassette recordings.
// The list is in src/data/archive.ts. The sound files are in Cloudflare storage and are
// played through functions/api/archive/[file].ts.

export default function Archive() {
  return (
    <>
      <section className="page-hero" aria-labelledby="archive-title">
        <div className="hero-glow" />
        <div className="container page-hero-content">
          <div className="eyebrow light"><span /> From our archive</div>
          <h1 id="archive-title">Pastor James A <em>Connolly</em></h1>
          <p className="hero-lede">Sermons first recorded on cassette from 1981 onwards, now free for everyone to hear again.</p>
          <div className="page-hero-actions">
            <a className="button button-orange" href="#listen"><Headphones size={16} /> Listen</a>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="about-archive-title">
        <div className="container narrow archive-text">
          <div className="section-label"><ArchiveIcon size={14} /> About these sermons</div>
          <h2 id="about-archive-title">A voice worth <span>hearing again.</span></h2>
          <div className="prose">
            <p>The late Pastor James A Connolly was a founding member of the Churches of God in Northern Ireland. He pastored at Strandtown, and then here at Glenmachan.</p>
            <p>These sermons were preached between 1981 and 2005.</p>
            <p>They come from old cassette tapes, so you may hear some hiss, and the sound changes from one tape to the next.</p>
          </div>
        </div>
      </section>

      <section className="page-section alt" id="listen" aria-labelledby="archive-listen-title">
        <div className="container">
          <div className="center-heading">
            <div className="section-label"><Headphones size={14} /> Listen</div>
            <h2 id="archive-listen-title">The <span>recordings.</span></h2>
            <p>Listen here, or download a sermon to keep. It’s all free.</p>
          </div>
          <SermonBrowser
            episodes={archiveSermons}
            downloadLink={(e) => `${e.audio}?download=1`}
            searchHint="Title, year or Bible book"
            noMatches="No sermons match that. Try a word from the title, a year or a book of the Bible."
          />
          <div className="page-hero-actions centered podcast-apps">
            <a className="button button-dark" href={church.archiveSpotify} target="_blank" rel="noreferrer"><Headphones size={16} /> Listen on Spotify</a>
            <a className="button button-dark" href={church.archiveApple} target="_blank" rel="noreferrer"><Podcast size={16} /> Listen on Apple Podcasts</a>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="thanks-title">
        <div className="container narrow archive-text">
          <div className="section-label"><Heart size={14} /> With thanks</div>
          <h2 id="thanks-title">Faithful <span>service.</span></h2>
          <div className="prose">
            <p>We can listen today because of two men who gave many hours of their time. The late Charlie Ives recorded these sermons on cassette, and John Boyde later converted the tapes and catalogued them.</p>
            <p>We are grateful to them both for their hard work and faithful service.</p>
          </div>
        </div>
      </section>

      <section className="page-section alt" aria-labelledby="mccullough-link-title">
        <div className="container center-heading">
          <div className="section-label"><ArchiveIcon size={14} /> Also in our archive</div>
          <h2 id="mccullough-link-title">Pastor Eric <span>McCullough.</span></h2>
          <p>Sermons by the late Pastor McCullough, who served alongside Pastor Connolly.</p>
          <div className="page-hero-actions centered">
            <Link className="button button-dark" to="/archive/mccullough">Hear his sermons <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="container">
          <h2>Looking for something <span>more recent?</span></h2>
          <p>Watch our latest services, or listen to our weekly sermon podcast.</p>
          <div className="page-hero-actions centered">
            <Link className="button button-dark" to="/sermons">Our sermons <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
