import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Facebook, X } from 'lucide-react';
import { albums, type Album } from '@/data/photos';
import { church } from '@/data/church';

// Photos (/photos): a few of the best photos from recent events, newest first.
// The albums themselves live in src/data/photos.ts.

const src = (album: Album, file: string, small = false) => `/images/photos/${album.id}/${file}${small ? '-sm' : ''}.jpg`;

export default function Photos() {
  const [open, setOpen] = useState<{ album: Album; index: number } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const step = (by: number) =>
    setOpen((o) => (o ? { ...o, index: (o.index + by + o.album.photos.length) % o.album.photos.length } : o));

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  const photo = open ? open.album.photos[open.index] : null;

  return (
    <>
      <section className="page-hero" aria-labelledby="photos-title">
        <div className="hero-glow" />
        <div className="container page-hero-content">
          <div className="eyebrow light"><span /> Life at Glenmachan</div>
          <h1 id="photos-title">Photos</h1>
          <p className="hero-lede">A few snapshots from recent events in the life of our church family. We’d love you to be in the next ones.</p>
          <div className="page-hero-actions">
            <Link className="button button-orange" to="/events">See what’s on <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {albums.map((album, a) => (
        <section className={a % 2 ? 'page-section alt' : 'page-section'} key={album.id} aria-labelledby={`album-${album.id}`}>
          <div className="container">
            <div className="section-label"><CalendarDays size={14} /> {album.when}</div>
            <h2 id={`album-${album.id}`}>{album.title}</h2>
            <p className="album-blurb">{album.blurb}</p>
            <ul className="photo-grid">
              {album.photos.map((p, i) => (
                <li key={p.file}>
                  <button type="button" onClick={() => setOpen({ album, index: i })} aria-label={`Open photo ${i + 1} of ${album.photos.length}: ${p.alt}`}>
                    <img src={src(album, p.file, true)} alt={p.alt} loading={a === 0 && i < 6 ? 'eager' : 'lazy'} decoding="async" />
                  </button>
                </li>
              ))}
            </ul>
            <a className="text-link" href={album.facebookAlbum ?? church.facebook} target="_blank" rel="noreferrer">
              <Facebook size={16} /> {album.facebookAlbum ? 'See all the photos on Facebook' : 'More photos on our Facebook page'} <ArrowRight size={17} />
            </a>
          </div>
        </section>
      ))}

      <section className="page-section alt photo-note" aria-label="About our photos">
        <div className="container">
          <p>We only share photos of children with their parents’ permission, and we never name anyone. If there’s a photo of you here that you’d rather we took down, just <Link to="/#contact">let us know</Link> and we’ll remove it.</p>
        </div>
      </section>

      <dialog ref={dialog} className="photo-viewer" onClose={() => setOpen(null)} onKeyDown={onKey} onClick={(e) => e.target === dialog.current && setOpen(null)} aria-label="Photo viewer">
        {open && photo && (
          <figure>
            <img src={src(open.album, photo.file)} alt={photo.alt} />
            <figcaption>{open.album.title} · {open.index + 1} of {open.album.photos.length}</figcaption>
            <button type="button" className="pv-close" onClick={() => setOpen(null)} aria-label="Close"><X size={26} /></button>
            <button type="button" className="pv-prev" onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft size={34} /></button>
            <button type="button" className="pv-next" onClick={() => step(1)} aria-label="Next photo"><ChevronRight size={34} /></button>
          </figure>
        )}
      </dialog>
    </>
  );
}
