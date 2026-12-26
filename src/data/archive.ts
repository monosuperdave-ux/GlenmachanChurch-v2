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
    bible: '1 John 1:1-4',
    about: 'What makes a preacher effective: hearing, seeing and touching Christ, and so leading others into fellowship and joy.',
  },
  {
    file: '0007-johns-three-great-liars.mp3',
    title: 'John’s Three Great Liars',
    date: '1981-02-22',
    minutes: 52,
    bible: '1 John 2:4, 21-22; 4:20-21',
    about: 'Three things John calls a lie: denying that Jesus is the Christ, claiming to know him without obeying him, and claiming to love God while hating a brother.',
  },
  {
    file: '0014-watch-and-pray.mp3',
    title: 'Watch and Pray',
    date: '1981-08-23',
    minutes: 50,
    bible: 'Mark 14:32-42',
    about: 'Jesus and his disciples in Gethsemane. Even the best Christians fall short, but God asks us to be available.',
  },
  {
    file: '0038-christians-and-the-three-bears.mp3',
    title: 'Christians and the Three Bears',
    date: '1982-08-15',
    minutes: 40,
    bible: 'Galatians 6:2, 5, 17',
    about: 'Three things a Christian bears: other people’s burdens, our own burden, and the marks of the Lord Jesus.',
  },
  {
    file: '0075-the-blood-of-the-new-covenant.mp3',
    title: 'The Blood of the New Covenant',
    date: '1983-04-03',
    minutes: 56,
    bible: 'Hebrews 9:11-28',
    about: 'An Easter message on what the blood of Jesus has done: a clear conscience, a new covenant, a way into God’s presence and sins put away.',
  },
  {
    file: '0083-a-successor-to-elijah.mp3',
    title: 'A Successor to Elijah',
    date: '1983-08-07',
    minutes: 42,
    bible: '1 Kings 19:19-21',
    about: 'How God called Elisha to follow Elijah, and what his hard work, readiness and willingness to serve can teach us.',
  },
  {
    file: '0099-jesus-the-only-rock.mp3',
    title: 'Jesus the Only Rock',
    date: '1983-10-09',
    minutes: 44,
    bible: '1 Corinthians 10:1-4',
    about: 'Who is the rock of our salvation? A study that follows the “rock” through the Old and New Testaments and finds that it is Jesus.',
  },
  {
    file: '0105-jonah.mp3',
    title: 'Jonah',
    date: '1984-08-05',
    minutes: 44,
    bible: 'Jonah 1-4',
    about: 'Jonah ran from God because he did not want Nineveh to be forgiven. A message on God’s mercy for everyone.',
  },
  {
    file: '0112-philip-and-the-ethiopian.mp3',
    title: 'Philip and the Ethiopian',
    date: '1984-09-23',
    minutes: 51,
    bible: 'Acts 8:26-39',
    about: 'Philip leaves a revival to meet one man in the desert, because every person matters to God.',
  },
  {
    file: '0125-nobodies-and-somebodies.mp3',
    title: 'Nobodies and Somebodies',
    date: '1984-12-02',
    minutes: 44,
    bible: '1 Corinthians 1:26-31',
    about: 'God often chooses people the world overlooks, so that all the glory goes to him.',
  },
  {
    file: '0150-the-burning-bush.mp3',
    title: 'The Burning Bush',
    date: '1985-07-14',
    minutes: 44,
    bible: 'Exodus 3:1-14',
    about: 'The bush burned but was not consumed, just as God’s word and God’s people last through every trial.',
  },
  {
    file: '0157-bethesda-house-of-mercy.mp3',
    title: 'Bethesda: House of Mercy',
    date: '1985-09-15',
    minutes: 45,
    bible: 'John 5:1-16',
    about: 'Jesus heals a man at the pool of Bethesda who had no one to help him. A call for the church to be a house of mercy.',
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
