import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock3, Download, HandHeart, Headphones, Lightbulb, MailOpen, Users } from 'lucide-react';
import { bibleRead } from '@/data/bibleRead';

// Big Bible Read 2027 (/big-bible-read): the whole church reading the Bible in a year.
// The readings live in src/data/bibleRead.ts. Add each new month there.
// Billy Wilson's words are quoted from the video he shared with Adelphos at New Year 2027;
// please don’t reword the parts in quotation marks ("I pray to God" was changed at the church’s request).

export default function BigBibleRead() {
  const { monthName, thisMonthName, upToDate, graphic, readings, today, dateLabel } = bibleRead();

  return (
    <>
      <section className="page-hero" aria-labelledby="bbr-title">
        <div className="hero-glow" />
        <div className="container page-hero-content bbr-hero">
          <div>
            <div className="eyebrow light"><span /> Reading God’s Word together</div>
            <h1 id="bbr-title">Big Bible Read <em>2027</em></h1>
            <p className="hero-lede">The whole Bible in a year, a little every day, as one church family. Will you join us?</p>
            <div className="page-hero-actions">
              <a className="button button-orange" href="#readings">See {monthName}’s readings <ArrowRight size={16} /></a>
            </div>
          </div>
          {today ? (
            <div className="bbr-today">
              <div className="section-label"><BookOpen size={15} /> Today’s reading</div>
              <p className="bbr-date">{dateLabel}</p>
              <p className="bbr-passages">{today.passages.map((p) => <span key={p}>{p}</span>)}</p>
              <div className="bbr-today-actions">
                <a className="button button-dark" href={today.link} target="_blank" rel="noreferrer">Read it online <ArrowRight size={16} /></a>
                {today.listen && <a className="button button-outline" href={today.listen} target="_blank" rel="noreferrer"><Headphones size={16} /> Listen</a>}
              </div>
            </div>
          ) : (
            <div className="bbr-today">
              <div className="section-label"><BookOpen size={15} /> {upToDate ? 'Keep going' : 'Coming soon'}</div>
              <p className="bbr-date">{upToDate ? 'There’s no new reading today, so it’s a good day to catch up.' : `${thisMonthName}’s readings will be here soon. In the meantime, it’s a good time to catch up.`}</p>
            </div>
          )}
        </div>
      </section>

      <section className="page-section" aria-labelledby="bbr-plan-title">
        <div className="container split">
          <div>
            <div className="section-label">The challenge</div>
            <h2 id="bbr-plan-title">One Bible. One year. <span>One church family.</span></h2>
            <div className="prose">
              <p>This year we’re reading through the whole Bible together. Each day has a psalm and a few chapters from another book, and each month has its own list of readings. We begin in January with Genesis, Matthew and the start of Exodus.</p>
              <p>Maybe you’ve read the Bible many times. Maybe you’ve never got past the first few pages, or never opened one at all. Wherever you’re starting from, you’re welcome to read along with us.</p>
              <p>We’d love everyone to keep to the plan, so that we’re all reading the same pages on the same day. But this isn’t a race. It’s about growing closer to God and getting to know His Word, so if it takes you longer than a year, that’s all right. Keep pressing on at your own pace.</p>
            </div>
          </div>
          <div className="feature-quote">
            <div className="feature-quote-icon"><BookOpen size={24} /></div>
            <p>“I pray to God that you will dedicate to read the Bible every day, and read it with a soft and open heart, that you may receive the treasures of blessing that God has for you.”</p>
            <span>Billy Wilson, founding member and elder</span>
          </div>
        </div>
      </section>

      <section id="readings" className="page-section alt" aria-labelledby="bbr-readings-title">
        <div className="container">
          <div className="section-label">The reading plan</div>
          <h2 id="bbr-readings-title">{monthName}’s <span>readings.</span></h2>
          <p className="bbr-note">Open your own Bible, tap a day to read it online, or tap Listen to hear it read aloud by Simon Bubb. Both use the New King James Version (NKJV) and open on the Bible Gateway website.</p>
          <div className={graphic ? 'bbr-plan' : 'bbr-plan no-graphic'}>
            <ol className="bbr-days">
              {readings.map((r) => (
                <li key={r.day} className={r === today ? 'is-today' : undefined} aria-current={r === today ? 'date' : undefined}>
                  <a className="bbr-read" href={r.link} target="_blank" rel="noreferrer">
                    <strong>{r.day}</strong>
                    <span>{r === today && <em>Today</em>}{r.passages.join(' · ')}</span>
                  </a>
                  {r.listen && <a className="bbr-listen" href={r.listen} target="_blank" rel="noreferrer" aria-label={`Listen to ${r.passages.join(' and ')}`}><Headphones size={15} /> Listen</a>}
                </li>
              ))}
            </ol>
            {graphic && (
              <div className="bbr-graphic">
                <img src={`/images/bible-read/${graphic}.webp`} alt={`Big Bible Read 2027: ${monthName}’s reading plan. The same readings are listed on this page.`} loading="lazy" decoding="async" width={900} height={1273} />
                <a className="button button-dark" href={`/images/bible-read/${graphic}.jpg`} download={`Big Bible Read - ${graphic}.jpg`}><Download size={16} /> Download to print or share</a>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="bbr-letters-title">
        <div className="container split bbr-story">
          <div>
            <div className="section-label"><MailOpen size={14} /> A word from Billy Wilson</div>
            <h2 id="bbr-letters-title">Don’t leave the <span>letters unopened.</span></h2>
            <div className="prose">
              <p>Billy tells the story of a man who had a terrible row with his mother. She kept on writing to him, but he refused to open her letters, and every one went into the fire.</p>
              <p>Then he heard that his mother had died. One last letter came through the post and, knowing there would never be another, he opened it. Money fell out of the envelope. He realised there and then that there had been money in every letter she had sent, and he had never had it.</p>
              <p>God has given us letters too. God intended every one of us to receive them, and that there is great treasure and great blessing inside. We only have to open them.</p>
            </div>
          </div>
          <div className="bbr-quotes">
            <blockquote>“I’ve had the privilege of opening the Bible and finding great treasure and great blessing.”</blockquote>
            <blockquote>“May you desire in your heart to treasure the Word of God as being the very voice of One who loves you, and who died on Calvary’s cross.”</blockquote>
            <p>Billy Wilson, founding member and elder</p>
          </div>
        </div>
      </section>

      <section className="page-section alt" aria-labelledby="bbr-tips-title">
        <div className="container">
          <div className="section-label">Getting started</div>
          <h2 id="bbr-tips-title">Four simple <span>habits.</span></h2>
          <div className="info-grid">
            <article className="info-card">
              <div className="info-icon"><HandHeart size={22} /></div>
              <h3>Pray first</h3>
              <p>Before you read, ask God to speak to you. It can be as simple as, “Lord, open my eyes and my heart to what You want to say to me today.”</p>
            </article>
            <article className="info-card orange">
              <div className="info-icon"><Clock3 size={22} /></div>
              <h3>Find your time</h3>
              <p>Pick a time and a place, and keep to it: with your morning cuppa, on your lunch break or before bed. You could read the psalm in the morning and the rest in the evening. If you find reading hard, or you’re out for a walk or in the car, tap Listen instead.</p>
            </article>
            <article className="info-card orange">
              <div className="info-icon"><Lightbulb size={22} /></div>
              <h3>Look for one thing</h3>
              <p>You won’t understand everything, and that’s all right. Ask what the passage shows you about God, and what it means for your life today. Write down one thing to take with you, and any questions to ask later.</p>
            </article>
            <article className="info-card">
              <div className="info-icon"><Users size={22} /></div>
              <h3>Read with someone</h3>
              <p>Ask your husband or wife, a friend or someone from church to read along with you. Share what stood out, and cheer each other on when it gets tough.</p>
            </article>
            <article className="info-card wide welcome-note">
              <h3>Fallen behind? Don’t give up.</h3>
              <p>It happens to nearly everyone. You haven’t failed, and there’s no need to catch up all at once. Join in again with today’s reading and go back to the missed days when you can, or carry on from where you stopped and take the time you need. What matters is time spent with God, not a perfect record. Just keep pressing on.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="container">
          <h2>Got a <span>question?</span></h2>
          <p>If something you’ve read has you wondering, or you’d like someone to pray with you, we’d love to hear from you.</p>
          <div className="page-hero-actions centered">
            <Link className="button button-dark" to="/#contact">Get in touch <ArrowRight size={16} /></Link>
            <Link className="button button-outline" to="/plan-your-visit">Join us on a Sunday</Link>
          </div>
        </div>
      </section>
    </>
  );
}
