// Photos from church events, shown on the Photos page (/photos), newest album first.
//
// To add an album:
//   1. Pick 6–12 of the best photos (Facebook keeps the full set).
//   2. Save two copies of each in public/images/photos/<album-folder>/:
//      01.jpg (about 1800px on the long side) and 01-sm.jpg (about 720px).
//   3. Add an entry to the top of the list below.
//
// Photo rule: no child is shown without a parent's OK, nobody is named, and a photo
// comes down if anyone asks. Take albums off after about a year.

export type Photo = {
  file: string; // e.g. '01' for 01.jpg and 01-sm.jpg
  alt: string; // what the photo shows, for people using screen readers (no names)
  tall?: boolean; // portrait photo
};

export type Album = {
  id: string; // also the folder name in public/images/photos/
  title: string;
  date: string; // YYYY-MM-DD
  when: string; // as shown on the page
  blurb: string;
  facebookAlbum?: string; // link to the full album on Facebook, once posted
  photos: Photo[];
};

export const albums: Album[] = [
  {
    id: '2026-carols-by-candlelight',
    title: 'Carols by Candlelight',
    date: '2026-12-20',
    when: 'Sunday 20 December 2026',
    blurb:
      'The Minor Youth Halls full to the doors for carols, candlelight and the Christmas story read from the Bible, followed by a Christmas chip and a good catch-up.',
    facebookAlbum: 'https://www.facebook.com/glenmachan.church/posts/pfbid02YxK5jFR8DCwisH1GyNb5VJ8EBAoZEtuS3XK1Mz9CRUddBrszSZVndBF1h3kGBafLl',
    photos: [
      { file: '01', alt: 'Two worship leaders at the front beside the screen reading Carols by Candlelight, with the congregation in the foreground' },
      { file: '02', alt: 'The candlelit hall, with fairy lights, a Christmas tree and a full congregation facing the front' },
      { file: '03', alt: 'A reader at the lectern reading the Christmas story, with a Christmas tree and fairy lights behind' },
      { file: '04', alt: 'A singer at the keyboard and a worship leader with a microphone, beside a lit Christmas tree' },
      { file: '05', alt: 'The congregation standing to sing a carol' },
      { file: '06', alt: 'A reader at the lectern lit by fairy lights, with the words “Jesus said, I am the light of the world”', tall: true },
      { file: '07', alt: 'Two leaders at the front leading a carol in the warm light of the hall' },
      { file: '08', alt: 'Volunteers in gloves and aprons serving chips after the service' },
      { file: '09', alt: 'Friends smiling around a table with their Christmas chips' },
      { file: '10', alt: 'Four of the kitchen team laughing and hugging together' },
    ],
  },
];
