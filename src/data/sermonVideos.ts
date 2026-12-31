// The sermon videos on the Sermons page, newest first.
//
// To add one: upload the sermon to YouTube, then copy a block below to the top of the list and
// fill it in. `id` is the last part of the YouTube link (https://youtu.be/ID).
// Unlisted videos play here too, but anyone visiting the website can then watch them,
// so only add sermons the church is happy to share.

export type SermonVideo = {
  id: string;
  title: string;
  speaker: string;
  date: string; // YYYY-MM-DD, the day it was preached
  minutes: number;
  bible: string;
  series?: string; // sermons with the same series name are grouped together
  part?: number;
  about: string;
  noListen?: true; // leaves off the "Listen instead" button, when the podcast version is different
};

const GLORY = 'Giving Glory to Our Glorious God';
const COUPLES = 'Christmas Couples';

export const sermonVideos: SermonVideo[] = [
  {
    id: 'Fp9BOYHI3Lc', title: 'Pursuing Christ into 2027: Are We There Yet?', speaker: 'David Kitchen', date: '2026-12-27', minutes: 34,
    bible: 'Philippians 3:10-14',
    about: 'Even near the end of his ministry, Paul said he had not yet reached his goal: to know Christ. What will we leave behind, and what will we reach for in 2027?',
  },
  {
    id: 'S9y1FHe8WYk', title: 'The Word Made Flesh', speaker: 'Pastor Peter Comfort', date: '2026-12-25', minutes: 15,
    bible: 'John 1:1-14',
    about: 'A short Christmas Day message about the light that darkness cannot overcome, and the wonder of God pitching His tent among us.',
  },
  {
    id: '_LUert94LQQ', title: 'Ordinary People, Extraordinary Faith: Mary & Joseph', speaker: 'Brenda Stewart', date: '2026-12-06', minutes: 33,
    bible: 'Luke 1-2; Matthew 1-2', series: COUPLES,
    about: 'The Christmas story through the eyes of Mary and Joseph: two ordinary people who trusted God when nothing seemed certain.',
  },
  {
    id: 'kf_eg2LpsgU', title: 'Devotion, Desire, Delay, Doubt and Delight', speaker: 'Pastor Peter Comfort', date: '2026-11-29', minutes: 39,
    bible: 'Luke 1:5-25, 57-80', series: COUPLES,
    about: 'Zacharias and Elizabeth served God faithfully, but the child they longed for never came. A reminder that God’s delays are not His denials.',
  },
  {
    id: 'cvUzmq2ecEQ', title: 'God Is Glorious', speaker: 'Pastor Peter Comfort', date: '2026-11-15', minutes: 31,
    bible: '1 Chronicles 29:10-13', series: GLORY, part: 5,
    about: 'Why do we give glory to God? Because God is glorious. From David’s prayer to the letters of Jude and Ephesians, the Bible is full of reasons to praise Him.',
  },
  {
    id: 'h5J4U8F6YZE', title: 'A Story of Sacrifice', speaker: 'Pastor Peter Comfort', date: '2026-11-08', minutes: 34,
    bible: 'Romans 5:6-11',
    about: 'On Remembrance Sunday: the symbol, the setback, the soldier and the Saviour, and the greatest sacrifice of all.',
  },
  {
    id: '9PnMTkU2iFA', title: 'Overcomers', speaker: 'Pastor Alan Stephens', date: '2026-11-01', minutes: 38,
    bible: 'John 16:33',
    about: 'Jesus never promised an easy life, but He does promise to be with us in it. We learn to stand, and to trust the One who has already won.',
  },
  {
    id: '1bZ06agk6dg', title: 'Purpose That Gives God Glory', speaker: 'Pastor Peter Comfort', date: '2026-10-18', minutes: 31,
    bible: 'John 15:1-8', series: GLORY, part: 4,
    about: 'Be a fruitful branch, a simple servant and a worthy worker. No act of service is too small for God to use.',
  },
  {
    id: 'gu5nWIi9bzY', title: 'Principles That Give God Glory', speaker: 'Pastor Peter Comfort', date: '2026-10-11', minutes: 32,
    bible: 'Joshua 7; John 21; Romans 4', series: GLORY, part: 3,
    about: 'Three simple principles from three Bible stories: telling the truth, a life of surrender, and confidence in the promise of God.',
  },
  {
    id: 'MJlS72jw_08', title: 'What Shall We Do?', speaker: 'Pastor Alan Stephens', date: '2026-10-04', minutes: 35, noListen: true,
    bible: 'Acts 2:14-41',
    about: 'Peter’s answer on the day of Pentecost, and why it still matters: repent, be baptised, and receive the gift of the Holy Spirit.',
  },
  {
    id: 'aP3eI94kUV0', title: 'Praise That Gives God Glory', speaker: 'Pastor Peter Comfort', date: '2026-09-27', minutes: 34,
    bible: 'Psalm 50:22-23', series: GLORY, part: 2,
    about: 'Praise equals glory. The Psalms and Paul’s letters show how praise and thanksgiving bring glory to God, on the mountain top and in the valley.',
  },
  {
    id: '2ENmleBi-3U', title: 'What Is Our Chief End?', speaker: 'Pastor Peter Comfort', date: '2026-09-20', minutes: 35,
    bible: '1 Corinthians 10:31', series: GLORY, part: 1,
    about: 'Man’s chief end is to glorify God, and to enjoy Him forever. The theme of God’s glory, from the Psalms to the worship of Revelation.',
  },
  {
    id: 'U9zcJvU5uxI', title: 'A Plan and Purpose for You', speaker: 'Pastor Peter Comfort', date: '2026-09-13', minutes: 35,
    bible: 'Matthew 22:35-40',
    about: 'What has the church been called to do? Five things to remember: magnify, mission, membership, maturity and ministry.',
  },
  {
    id: '_xEtUsWdkiU', title: 'A Place and Position for You', speaker: 'Pastor Peter Comfort', date: '2026-09-06', minutes: 41, noListen: true,
    bible: '1 Corinthians 12:1-18',
    about: 'The church is one body with many parts, and nobody is here by accident. Stop worrying, start working, and grow where you are planted.',
  },
];
