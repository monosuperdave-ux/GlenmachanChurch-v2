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
  {
    id: '2026-12-memory-lane-christmas',
    title: 'Memory Lane Christmas Dinner',
    date: '2026-12-09',
    when: 'Wednesday 9 December 2026',
    blurb:
      'A delicious Christmas dinner with all the trimmings for our Wednesday Memory Lane friends, with a quiz, a song, carols, and plenty of fun and laughter.',
    photos: [
      { file: '01', alt: 'Friends in Christmas jumpers round a table, one dressed in a red and green reindeer outfit' },
      { file: '02', alt: 'Six of the Memory Lane team smiling together by the kitchen, some in Christmas jumpers' },
      { file: '03', alt: 'Long tables of guests in the coffee bar, set with red and white napkins', tall: true },
      { file: '04', alt: 'A plate of Christmas dinner with stuffing, carrots, sprouts, potatoes and gravy' },
      { file: '05', alt: 'A smiling couple at their table under the Christmas bunting' },
      { file: '06', alt: 'Four ladies in their Christmas best smiling at their table' },
      { file: '07', alt: 'A helper in a festive jumper and red bow showing off two big trays of stuffing', tall: true },
      { file: '08', alt: 'A smiling gentleman at a long table set for Christmas dinner' },
      { file: '09', alt: 'A man singing into a microphone in front of the drum kit', tall: true },
      { file: '10', alt: 'A long table laid with red napkins and flowers, ready for the guests', tall: true },
    ],
  },
  {
    id: '2026-seniors-christmas-dinner',
    title: 'Senior Members Christmas Dinner',
    date: '2026-11-26',
    when: 'Thursday 26 November 2026',
    blurb:
      'A wonderful afternoon out at Hillmount Garden Centre for our senior members: Christmas dinner and crackers, live music, and plenty of good company.',
    facebookAlbum: 'https://www.facebook.com/glenmachan.church/posts/pfbid0245FLGjHtsx22Acjr6AiNg2FUEEQtxUyNqwpsYHggXdYbHEBZwv2teyGi18CiKHhCl',
    photos: [
      { file: '01', alt: 'The restaurant at Hillmount full of guests at tables set for Christmas dinner' },
      { file: '02', alt: 'A singer with a microphone beside the keyboard, entertaining the guests' },
      { file: '03', alt: 'Guests smiling round a table with crackers, beside a decorated Christmas tree' },
      { file: '04', alt: 'Two ladies in their Christmas best smiling at their table' },
      { file: '05', alt: 'A trumpeter and guitarist playing, with a singer at the music stand' },
      { file: '06', alt: 'A smiling couple in festive colours beside a Christmas tree' },
      { file: '07', alt: 'A wide view of the room, with guests enjoying their dinner and chatting' },
      { file: '08', alt: 'A smiling couple sitting together at their table' },
      { file: '09', alt: 'Three friends at a table, one standing with a hand on another’s shoulder' },
      { file: '10', alt: 'Three gentlemen smiling at their table with Christmas crackers' },
    ],
  },
  {
    id: '2026-11-adelphos',
    title: 'Adelphos Men’s Night',
    date: '2026-11-20',
    when: 'Friday 20 November 2026',
    blurb:
      '26 men, one evening, and zero chance of a quiet word. Bowls, pool, table tennis and hot dogs at “the youth club for the older man”, with a special guest sharing his testimony.',
    facebookAlbum: 'https://www.facebook.com/glenmachan.church/posts/pfbid02DK2skFfKJGyf6gTe5AqSoo3MScRge4YkojceDGutfsB7UyRpV9kYcL5Gs7Z8E1snl',
    photos: [
      { file: '01', alt: 'A man sending a bowl down the green from his wheelchair, with friends looking on, mugs in hand' },
      { file: '02', alt: 'Three men grinning for a selfie, one giving a thumbs up' },
      { file: '03', alt: 'A man lining up a shot at the pool table while two others watch' },
      { file: '04', alt: 'Two men in the middle of a table tennis rally' },
      { file: '05', alt: 'A man bowling on the indoor green as four others wait their turn' },
      { file: '06', alt: 'Looking down the indoor bowls mat towards the men at the far end', tall: true },
      { file: '07', alt: 'Games of pool under way on two tables in the hall' },
      { file: '08', alt: 'A smiling volunteer behind a table of hot dogs, buns and tea' },
      { file: '09', alt: 'Men helping themselves to hot dogs and tea at the supper table' },
      { file: '10', alt: 'The men sitting round tables in the coffee bar, listening to a speaker at the front' },
    ],
  },
  {
    id: '2026-10-pizza-and-praise',
    title: 'Pizza and Praise',
    date: '2026-10-25',
    when: 'Sunday 25 October 2026',
    blurb:
      'Packed-out halls and an absolute cracker of an evening: every age together for worship, pizza and pumpkin decorating, with sparklers outside the coffee bar to finish.',
    facebookAlbum: 'https://www.facebook.com/glenmachan.church/posts/pfbid02NiRpucSuR8WEGjk2qsR935KW6nJ2Sv1QrefEr5RMcD5oYCwBD37xTtG6ko3hrmN3l',
    photos: [
      { file: '01', alt: 'A packed hall standing to sing, seen from the back, with the worship band at the front' },
      { file: '02', alt: 'A singer at the microphone, with a pianist and drummer beside her' },
      { file: '03', alt: 'A guitarist and two singers leading worship in blue light' },
      { file: '04', alt: 'A drummer playing, in black and white' },
      { file: '05', alt: 'The song words on a laptop, with the worship band singing beyond', tall: true },
      { file: '06', alt: 'The full worship band leading the singing, in black and white' },
      { file: '07', alt: 'A man with a microphone speaking to the congregation' },
      { file: '08', alt: 'Helpers serving chips beside plates of biscuits and buns' },
      { file: '09', alt: 'Three smiling friends, arms round one another, in the kitchen' },
    ],
  },
];
