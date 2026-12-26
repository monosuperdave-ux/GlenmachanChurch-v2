import type { Episode } from '@/lib/podcastFeed';

// Pastor James A Connolly's archive sermons, shown on the Archive page, oldest first.
// Each sound file is kept in Cloudflare storage under the name in `file`.
// To add a sermon: upload its file there, then add an entry here.

type ArchiveSermon = {
  file: string;
  title: string;
  date: string; // YYYY-MM-DD
  minutes: number;
  bible: string;
  about: string;
};

const sermons: ArchiveSermon[] = [
  {
    file: '0001-is-there-any-word-from-the-lord.mp3',
    title: 'Is There Any Word from the Lord',
    date: '1981-01-11',
    minutes: 28,
    bible: '',
    about: '',
  },
  {
    file: '0007-johns-three-great-liars.mp3',
    title: 'John’s Three Great Liars',
    date: '1981-02-22',
    minutes: 52,
    bible: '',
    about: '',
  },
  {
    file: '0014-watch-and-pray.mp3',
    title: 'Watch and Pray',
    date: '1981-08-23',
    minutes: 50,
    bible: '',
    about: '',
  },
  {
    file: '0038-christians-and-the-three-bears.mp3',
    title: 'Christians and the Three Bears',
    date: '1982-08-15',
    minutes: 40,
    bible: '',
    about: '',
  },
  {
    file: '0075-the-blood-of-the-new-covenant.mp3',
    title: 'The Blood of the New Covenant',
    date: '1983-04-03',
    minutes: 56,
    bible: '',
    about: '',
  },
  {
    file: '0083-a-successor-to-elijah.mp3',
    title: 'A Successor to Elijah',
    date: '1983-08-07',
    minutes: 42,
    bible: '',
    about: '',
  },
  {
    file: '0099-jesus-the-only-rock.mp3',
    title: 'Jesus the Only Rock',
    date: '1983-10-09',
    minutes: 44,
    bible: '',
    about: '',
  },
  {
    file: '0105-jonah.mp3',
    title: 'Jonah',
    date: '1984-08-05',
    minutes: 44,
    bible: '',
    about: '',
  },
  {
    file: '0112-philip-and-the-ethiopian.mp3',
    title: 'Philip and the Ethiopian',
    date: '1984-09-23',
    minutes: 51,
    bible: '',
    about: '',
  },
  {
    file: '0125-nobodies-and-somebodies.mp3',
    title: 'Nobodies and Somebodies',
    date: '1984-12-02',
    minutes: 44,
    bible: '',
    about: '',
  },
  {
    file: '0150-the-burning-bush.mp3',
    title: 'The Burning Bush',
    date: '1985-07-14',
    minutes: 44,
    bible: '',
    about: '',
  },
  {
    file: '0157-bethesda-house-of-mercy.mp3',
    title: 'Bethesda: House of Mercy',
    date: '1985-09-15',
    minutes: 45,
    bible: '',
    about: '',
  },
];

export const archiveSermons: Episode[] = sermons.map((s) => ({
  id: s.file,
  title: s.title,
  speaker: 'Pastor James A Connolly',
  date: s.date,
  series: '',
  bible: s.bible,
  description: s.about ? [s.about] : [],
  minutes: s.minutes,
  image: '',
  audio: `/api/archive/${s.file}`,
}));
