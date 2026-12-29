import { Archive as ArchiveIcon, ArrowRight, Headphones, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import SermonBrowser from '@/components/SermonBrowser';
import { church } from '@/data/church';
import { mcculloughSermons } from '@/data/mccullough';

// Sermons by the late Pastor Eric McCullough, part of the church's sermon archive.
// The list is in src/data/mccullough.ts. The sound files are in Cloudflare storage and are
// played through functions/api/archive/[file].ts.

export default function McCullough() {
  return (
    <>
      <section className="page-hero" aria-labelledby="mccullough-title">
        <div className="hero-glow" />
        <div className="container page-hero-content">
          <div className="eyebrow light"><span /> From our archive</div>
          <h1 id="mccullough-title">Pastor Eric <em>McCullough</em></h1>
          <p className="hero-lede">Sermons by a faithful servant of God, free for everyone to hear again.</p>
          <div className="page-hero-actions">
            <a className="button button-orange" href="#listen"><Headphones size={16} /> Listen</a>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="about-mccullough-title">
        <div className="container narrow archive-text">
          <div className="section-label"><ArchiveIcon size={14} /> About these sermons</div>
          <h2 id="about-mccullough-title">Much loved, <span>much respected.</span></h2>
          <div className="prose">
            <p>The late Pastor Eric McCullough served alongside <Link to="/archive">Pastor James A Connolly</Link> at both Strandtown and Glenmachan. He was a faithful servant and, like Pastor Connolly, much loved and respected.</p>
            <p>These sermons were preached between 1999 and 2001.</p>
          </div>
        </div>
      </section>

      <section className="page-section alt" id="listen" aria-labelledby="mccullough-listen-title">
        <div className="container">
          <div className="center-heading">
            <div className="section-label"><Headphones size={14} /> Listen</div>
            <h2 id="mccullough-listen-title">The <span>recordings.</span></h2>
            <p>Listen here, or download a sermon to keep. It’s all free.</p>
          </div>
          <SermonBrowser
            episodes={mcculloughSermons}
            downloadLink={(e) => `${e.audio}?download=1`}
            searchHint="Title, year or Bible book"
            noMatches="No sermons match that. Try a word from the title, a year or a book of the Bible."
          />
        </div>
      </section>

      <section className="page-section" aria-labelledby="more-recordings-title">
        <div className="container narrow archive-text">
          <div className="section-label"><Mail size={14} /> Can you help?</div>
          <h2 id="more-recordings-title">Do you have <span>any others?</span></h2>
          <div className="prose">
            <p>If you have copies of any of Pastor McCullough’s other sermons, and would like them to be added to this archive, please send them to the church office.</p>
          </div>
          <div className="page-hero-actions">
            <a className="button button-dark" href={`mailto:${church.email}?subject=${encodeURIComponent('Pastor McCullough’s sermons')}`}><Mail size={16} /> Email the church office</a>
            <a className="button button-outline" href={church.phoneLink}><Phone size={16} /> {church.phone}</a>
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="container">
          <h2>More from <span>our archive.</span></h2>
          <p>Hear sermons by the late Pastor James A Connolly, preached between 1981 and 2005.</p>
          <div className="page-hero-actions centered">
            <Link className="button button-dark" to="/archive">Pastor Connolly’s sermons <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
