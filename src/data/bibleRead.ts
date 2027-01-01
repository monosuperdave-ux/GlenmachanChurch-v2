// ─────────────────────────────────────────────────────────────
// BIG BIBLE READ 2027 (/big-bible-read)
//
// The page and the homepage strip work out today's reading from the lists below.
//
// To add a new month: copy the January block, change the month, and type the
// readings just as they are on Pastor Peter's sheet, one day per line:
//   1 Ps 1/Gen 1-3
// Short book names (Gen, Ex, Matt...) are written out in full by themselves.
// graphic: put the month's graphic in public/images/bible-read as a .webp (shown on
//          the page) and a .jpg (to download), both with this name. Leave as '' for none.
// ─────────────────────────────────────────────────────────────

type Month = { month: string; graphic: string; readings: string };

const months: Month[] = [
  {
    month: '2027-01',
    graphic: 'january-2027',
    readings: `
      1 Ps 1/Gen 1-3
      2 Ps 2/Gen 4-7
      3 Ps 3/Gen 8-11
      4 Ps 4/Gen 12-15
      5 Ps 5/Gen 16-18
      6 Ps 6/Gen 19-21
      7 Ps 7/Gen 22-24
      8 Ps 8/Gen 25-27
      9 Ps 9/Gen 28-30
      10 Ps 10/Gen 31-33
      11 Ps 11/Gen 34-37
      12 Ps 12/Gen 38-41
      13 Ps 13/Gen 42-45
      14 Ps 14/Gen 46-50
      15 Ps 15/Matt 1-4
      16 Ps 16/Matt 5-8
      17 Ps 17/Matt 9-12
      18 Ps 18/Matt 13-16
      19 Ps 19/Matt 17-20
      20 Ps 20/Matt 21-24
      21 Ps 21/Matt 25-28
      22 Ps 22/Ex 1-4
      23 Ps 23/Ex 5-8
      24 Ps 24/Ex 9-12
      25 Ps 25/Ex 13-15
      26 Ps 26/Ex 16-18
      27 Ps 27/Ex 19-21
      28 Ps 28/Ex 22-24
      29 Ps 29/Ex 25-27
      30 Ps 30/Ex 28-31
      31 Ps 31/Ex 32-35
    `,
  },
];

// The Bible version the "read online" links open (a Bible Gateway code), and the
// recording the Listen buttons play. If you change one, change the other to match.
const VERSION = 'NKJV';
const AUDIO = 'bubb/nkjv'; // read by Simon Bubb

// Short names → full names. Anything not listed here is shown exactly as typed.
const books: Record<string, string> = {
  Ps: 'Psalm', Gen: 'Genesis', Ex: 'Exodus', Lev: 'Leviticus', Num: 'Numbers', Deut: 'Deuteronomy', Josh: 'Joshua',
  Judg: 'Judges', Sam: 'Samuel', Kgs: 'Kings', Chr: 'Chronicles', Chron: 'Chronicles', Neh: 'Nehemiah', Est: 'Esther',
  Prov: 'Proverbs', Ecc: 'Ecclesiastes', Eccl: 'Ecclesiastes', Song: 'Song of Songs', Isa: 'Isaiah', Jer: 'Jeremiah',
  Lam: 'Lamentations', Ezek: 'Ezekiel', Dan: 'Daniel', Hos: 'Hosea', Ob: 'Obadiah', Obad: 'Obadiah', Mic: 'Micah',
  Nah: 'Nahum', Hab: 'Habakkuk', Zeph: 'Zephaniah', Hag: 'Haggai', Zech: 'Zechariah', Mal: 'Malachi', Matt: 'Matthew',
  Rom: 'Romans', Cor: 'Corinthians', Gal: 'Galatians', Eph: 'Ephesians', Phil: 'Philippians', Col: 'Colossians',
  Thess: 'Thessalonians', Tim: 'Timothy', Tit: 'Titus', Philem: 'Philemon', Heb: 'Hebrews', Jas: 'James', Pet: 'Peter',
  Rev: 'Revelation',
};

// Full names → the codes Bible Gateway's audio pages use, where they aren't simply the name itself
const audioCodes: Record<string, string> = {
  Psalm: 'Ps', Genesis: 'Gen', Exodus: 'Exod', Leviticus: 'Lev', Numbers: 'Num', Deuteronomy: 'Deut', Joshua: 'Josh',
  Judges: 'Judg', Samuel: 'Sam', Kings: 'Kgs', Chronicles: 'Chr', Nehemiah: 'Neh', Esther: 'Esth', Proverbs: 'Prov',
  Ecclesiastes: 'Eccl', 'Song of Songs': 'Song', Isaiah: 'Isa', Jeremiah: 'Jer', Lamentations: 'Lam', Ezekiel: 'Ezek',
  Daniel: 'Dan', Hosea: 'Hos', Obadiah: 'Obad', Jonah: 'Jonah', Micah: 'Mic', Nahum: 'Nah', Habakkuk: 'Hab',
  Zephaniah: 'Zeph', Haggai: 'Hag', Zechariah: 'Zech', Malachi: 'Mal', Matthew: 'Matt', Romans: 'Rom', Corinthians: 'Cor',
  Galatians: 'Gal', Ephesians: 'Eph', Philippians: 'Phil', Colossians: 'Col', Thessalonians: 'Thess', Timothy: 'Tim',
  Philemon: 'Phlm', Hebrews: 'Heb', James: 'Jas', Peter: 'Pet', Revelation: 'Rev', Ezra: 'Ezra', Job: 'Job', Ruth: 'Ruth',
  Joel: 'Joel', Amos: 'Amos', Mark: 'Mark', Luke: 'Luke', John: 'John', Acts: 'Acts', Titus: 'Titus', Jude: 'Jude',
};

// "Genesis 1-3" → "Gen.1-Gen.3", "1 Corinthians 4" → "1Cor.4", "Psalm 119:1-88" → "Ps.119.1-Ps.119.88",
// "Jude" → "Jude.1". Anything else gives undefined, and that day simply has no Listen button.
function audioRef(passage: string) {
  const m = passage.match(/^([123] ?)?([A-Za-z ]+?)(?: (\d+)(?::(\d+))?(?:-(\d+))?)?$/);
  const code = m && audioCodes[m[2]];
  if (!m || !code) return undefined;
  const book = (m[1] ?? '').trim() + code;
  const [chapter, verse, end] = [m[3] ?? '1', m[4], m[5]];
  const start = verse ? `${book}.${chapter}.${verse}` : `${book}.${chapter}`;
  if (!end) return start;
  return `${start}-${verse ? `${book}.${chapter}.${end}` : `${book}.${end}`}`;
}

// listen: Simon Bubb reading the NKJV, free on Bible Gateway. It plays the day's chapters one after another.
export type Reading = { day: number; passages: string[]; link: string; listen?: string };

function parse(text: string): Reading[] {
  return text.trim().split('\n').map((line) => {
    const [, day, rest] = line.trim().match(/^(\d+)\s+(.+)$/) ?? ['', '0', line.trim()];
    const passages = rest.split('/').map((p) => p.trim().replace(/[A-Za-z]+/g, (w) => books[w] ?? w));
    const audio = passages.map(audioRef);
    const search = encodeURIComponent(passages.join(';'));
    return {
      day: Number(day),
      passages: passages.map((p) => p.replace(/-/g, '–')),
      link: `https://www.biblegateway.com/passage/?search=${search}&version=${VERSION}`,
      listen: audio.every(Boolean) ? `https://www.biblegateway.com/audio/${AUDIO}/${audio.join(',')}` : undefined,
    };
  });
}

// What to show on a given day: this month's readings or, if they haven't been added yet,
// the latest month we have (with no "today", so nobody is sent to the wrong reading).
export function bibleRead(now = new Date()) {
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const current = months.find((m) => m.month === thisMonth);
  const shown = current ?? months.filter((m) => m.month < thisMonth).pop() ?? months[0];
  const readings = parse(shown.readings);
  const name = (month: string) => new Date(`${month}-01T12:00:00`).toLocaleDateString('en-GB', { month: 'long' });
  return {
    monthName: name(shown.month),
    thisMonthName: name(thisMonth),
    upToDate: Boolean(current),
    graphic: shown.graphic,
    readings,
    today: current ? readings.find((r) => r.day === now.getDate()) : undefined,
    dateLabel: now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }),
  };
}
