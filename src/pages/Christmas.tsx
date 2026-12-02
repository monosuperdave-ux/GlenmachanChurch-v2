import { Link } from 'react-router-dom';
import { ArrowRight, Bus, Clock3, MapPin, Phone, Star, Youtube } from 'lucide-react';
import christmasImg from '@/assets/Christmas_Snow.jpg';
import { livePromos } from '@/data/promo';
import { church, minibus } from '@/data/church';

// "Christmas at Glenmachan" (/christmas): the Christmas programme, soonest first.
// The events are the ones marked `christmas: true` in src/data/promo.ts, so they
// only need adding once; each disappears by itself after its date.

export default function Christmas() {
  const events = livePromos().filter((e) => e.christmas);

  return (
    <>
      <section className="page-hero christmas-page-hero" aria-labelledby="christmas-title">
        <div className="christmas-page-photo" style={{ backgroundImage: `url(${christmasImg})` }} aria-hidden="true" />
        <div className="snow" aria-hidden="true"><span /><span /><span /></div>
        <div className="container page-hero-content">
          <div className="eyebrow light christmas-eyebrow"><Star size={13} aria-hidden="true" /> The reason for the season</div>
          <h1 id="christmas-title">Christmas at <em>Glenmachan</em></h1>
          <blockquote className="christmas-verse">
            “Today in the town of David a Saviour has been born to you; he is the Messiah, the Lord.”
            <cite>Luke 2:11</cite>
          </blockquote>
          <p className="hero-lede">Carols, candlelight, choirs and the greatest story ever told. Whether you’ve been part of our church family for years or it’s been a long time since you were last in church, you’re so welcome to celebrate with us this Christmas.</p>
          <div className="page-hero-actions">
            <a className="button button-gold" href="#programme">See the programme <ArrowRight size={16} /></a>
            <Link className="button button-snow" to="/plan-your-visit">Plan your visit</Link>
          </div>
        </div>
      </section>

      <section className="page-section" id="programme" aria-labelledby="programme-title">
        <div className="container">
          <div className="section-label">Our Christmas programme</div>
          <h2 id="programme-title">Join us <span>this Christmas.</span></h2>

          {events.length === 0 ? (
            <div className="events-empty">
              <p>That’s Christmas over for another year. Thank you to everyone who celebrated with us! There’s still plenty going on every week.</p>
              <Link className="text-link" to="/events">See what’s on <ArrowRight size={17} /></Link>
            </div>
          ) : (
            <ol className="xmas-programme">
              {events.map((e) => {
                const [day, time] = e.when.split(' · ');
                const [weekday, dayNum, month] = day.split(' ');
                return (
                  <li key={e.title} className="xmas-item">
                    <div className="xmas-date" aria-hidden="true">
                      <span>{weekday.slice(0, 3)}</span>
                      <strong>{dayNum}</strong>
                      <span>{month.slice(0, 3)}</span>
                    </div>
                    <div className="xmas-body">
                      <div className="section-label">{e.label}</div>
                      <h3>{e.title}</h3>
                      <ul className="promo-facts">
                        <li><Clock3 size={17} /> {day}, {time}</li>
                        {e.where && <li><MapPin size={17} /> {e.where}</li>}
                      </ul>
                      <p>{e.description}</p>
                    </div>
                    {e.image && <img className="xmas-poster" src={e.image} alt={e.imageAlt ?? ''} loading="lazy" decoding="async" />}
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </section>

      <section className="page-section alt" aria-labelledby="xmas-help-title">
        <div className="container">
          <div className="section-label">Getting here</div>
          <h2 id="xmas-help-title">We’d love <span>to see you.</span></h2>
          <div className="info-grid">
            <article className="info-card orange">
              <div className="info-icon"><Bus size={22} /></div>
              <h3>{minibus.title}</h3>
              <p>{minibus.text} That includes our Christmas Celebration on Sunday 20 December.</p>
              <p>{minibus.howToBook} {minibus.note}</p>
              <a className="text-link" href={church.phoneLink}><Phone size={17} /> {church.phone}</a>
            </article>
            <article className="info-card">
              <div className="info-icon"><Youtube size={22} /></div>
              <h3>Can’t make it in person?</h3>
              <p>If you’re unwell, away or just can’t get out this Christmas, you can still join in. Our Sunday services go up on our YouTube channel.</p>
              <a className="text-link" href={church.youtube} target="_blank" rel="noreferrer">Watch on YouTube <ArrowRight size={17} /></a>
            </article>
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="container">
          <h2>First time <span>at Glenmachan?</span></h2>
          <p>Parking, where to go when you arrive and what we do for your children: everything you need to know before you come.</p>
          <div className="page-hero-actions centered">
            <Link className="button button-dark" to="/plan-your-visit">Plan your visit <ArrowRight size={16} /></Link>
            <Link className="button button-outline" to="/events">Everything on at Glenmachan</Link>
          </div>
        </div>
      </section>
    </>
  );
}
