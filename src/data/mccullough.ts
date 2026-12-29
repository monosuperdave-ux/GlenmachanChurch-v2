import type { Episode } from '@/lib/podcastFeed';

// Pastor Eric McCullough's sermons, shown on their own page of the archive, oldest first.
// Kept apart from archive.ts, because that list also feeds Pastor Connolly's podcast.
// Each sound file is kept in Cloudflare storage under the name in `file`.
// To add a sermon: upload its file there, then add an entry here.

const sermons = [
  {
    file: '8001-through-the-eyes-of-jesus.mp3',
    title: 'Through the Eyes of Jesus',
    date: '1999-12-31',
    minutes: 32,
    bible: 'Matthew 9:35-38',
    about: 'Preached on Old Year’s Night. Jesus saw people as sheep without a shepherd, and a harvest waiting to be gathered in. A call to see others through his eyes, and to pray.',
  },
  {
    file: '8002-the-word-and-the-work.mp3',
    title: 'The Word and the Work',
    date: '2000-10-09',
    minutes: 41,
    bible: 'Nehemiah 8',
    about: 'Ezra reads the book of the law to all the people, from dawn until noon. The preacher, the listeners and the joy that comes when God’s word is read and made clear.',
  },
  {
    file: '8003-how-to-handle-your-critics.mp3',
    title: 'How to Handle Your Critics',
    date: '2001-02-04',
    minutes: 43,
    bible: '1 Samuel 30',
    about: 'David’s own men turned on him when Ziklag was burned. How he answered them, and how to keep going, and stay kind, when you are criticised.',
  },
  {
    file: '8004-the-immutability-of-god.mp3',
    title: 'The Immutability of God',
    date: '2001-02-12',
    minutes: 49,
    bible: 'Hebrews 13:8',
    about: 'Jesus Christ is the same yesterday, today and forever. He never changes in his power, his promises or his person.',
  },
  {
    file: '8005-friend-of-the-fallen.mp3',
    title: 'Friend of the Fallen',
    date: '2001-02-19',
    minutes: 49,
    bible: 'John 21:1-19',
    about: 'Peter failed the Lord and went back to his fishing, but Jesus was waiting on the shore. His failure, his foolishness, his friend and his future.',
  },
  {
    file: '8006-the-wrath-and-provision-of-god.mp3',
    title: 'The Wrath and Provision of God',
    date: '2001-04-01',
    minutes: 37,
    bible: 'Romans 1:18-19',
    about: 'What the Bible means by the wrath of God, and the way of safety God has provided in Jesus Christ. It ends with an invitation to come to Christ.',
  },
  {
    file: '8007-pauls-ministry.mp3',
    title: 'Paul’s Ministry',
    date: '2001-04-08',
    minutes: 43,
    bible: 'Acts 28:30-31',
    about: 'Paul welcomed everyone who came to him and told them about Jesus. Stories and encouragement to share the gospel, and never to give up praying for your family.',
  },
  {
    file: '8008-healing-the-heart-of-hate.mp3',
    title: 'Healing the Heart of Hate',
    date: '2001-06-10',
    minutes: 31,
    bible: 'Proverbs 10:12',
    about: 'Hatred stirs up strife, but love covers all sins. A message for a hurting Ulster about the walls hatred builds, and how God’s love breaks them down. The end of the recording is missing.',
  },
  {
    file: '8009-the-poor-brother.mp3',
    title: 'The Poor Brother',
    date: '2001-07-22',
    minutes: 35,
    bible: 'Luke 15:25-32',
    about: 'The prodigal son’s elder brother never left home, yet he was far from his father’s heart. Why fellowship with God matters more than anything we do for him.',
  },
  {
    file: '8010-the-sinners-day-in-gods-courthouse.mp3',
    title: 'The Sinner’s Day in God’s Courthouse',
    date: '2001-09-24',
    minutes: 35,
    bible: 'Revelation 20:11-15',
    about: 'The great white throne, and a judgment day that everyone should take seriously. God’s warnings, and his mercy now through Jesus. The end of the recording is missing.',
  },
  {
    file: '8011-the-four-faces-of-anger.mp3',
    title: 'The Four Faces of Anger',
    date: '2001-10-08',
    minutes: 40,
    bible: 'Ephesians 4:26-27',
    about: 'Rage, wrath, resentment and indignation: four faces of anger, and how to control your anger before it controls you.',
  },
  {
    file: '8012-the-exercises-of-the-eagle.mp3',
    title: 'The Exercises of the Eagle',
    date: '2001-10-22',
    minutes: 42,
    bible: 'Deuteronomy 32:1-12',
    about: 'Moses compares God to a mother eagle caring for her young. What the eagle’s sight, speed and strength teach us about God’s care.',
  },
  {
    file: '8013-the-loving-church.mp3',
    title: 'The Loving Church',
    date: '2001-11-26',
    minutes: 42,
    bible: 'Acts 2:44-47; 1 Corinthians 13:4-7',
    about: 'People everywhere are looking for a place to belong. What love looks like in a church family: patient, kind, humble and never giving up.',
  },
];

export const mcculloughSermons: Episode[] = sermons.map((s) => ({
  id: s.file,
  title: s.title,
  speaker: 'Pastor Eric McCullough',
  date: s.date,
  series: '',
  bible: s.bible,
  description: [s.about],
  minutes: s.minutes,
  image: '',
  audio: `/api/archive/${s.file}`,
}));
