// ─────────────────────────────────────────────────────────────
// UPCOMING EVENTS (the What's On page, /events)
//
// Each event below shows on the What's On page, soonest first. The
// homepage banner names the next one and links to the page.
//
// To add an event:   copy one of the blocks below and change the details.
// To hide one early: set show to false.
// date:              the (first) date of the event, YYYY-MM-DD. Used for the order.
// hideAfter:         the event disappears by itself after this date (YYYY-MM-DD).
// image:             put the poster in public/images/events and give its path here.
//                    Leave it as '' for no poster.
// christmas:         true also lists the event on the Christmas page (/christmas).
// ─────────────────────────────────────────────────────────────

import { revivalYouthDates } from './churchLife';
import { dayMonth, nextDate, upcomingDates } from './dates';

// Revival Youth shows one listing that moves on to the next date by itself
const revivalNext = nextDate(revivalYouthDates);

export type Promo = {
  show: boolean;
  label: string;
  title: string;
  when: string;
  where?: string;
  cost?: string;
  description: string;
  details?: { name: string; detail: string }[]; // optional extra lines, e.g. how to get tickets
  image?: string;
  imageAlt?: string;
  buttonText?: string;
  buttonLink?: string;
  date: string;
  hideAfter: string;
  christmas?: boolean; // also show it on the Christmas at Glenmachan page
};

export const promos: Promo[] = [
  {
    show: true,
    label: 'Adelphos · For men',
    title: 'Adelphos: hot dogs this month!',
    when: 'Friday 20 November · 8:00pm',
    where: 'Minor Youth Halls, Glenmachan Church of God',
    cost: '£2 per person, any donation welcome',
    description:
      '“The Youth Club for the Older Man” is back! An invite to all grandfathers, fathers and sons for a great night of fun, fellowship and food. Indoor bowls, pool and table tennis, or a quiet corner for a chat with as much tea or coffee as you can drink.',
    image: '/images/events/adelphos-2026-11.webp',
    imageAlt: 'Adelphos Men poster: Friday 20 November, 8pm, Minor Youth Halls. Hot dogs this month. Indoor bowls, pool, snooker and table tennis. £2 entry, donations welcome.',
    buttonText: 'About Adelphos',
    buttonLink: '/church-life#men',
    date: '2026-11-20',
    hideAfter: '2026-11-20',
  },
  {
    show: true,
    label: 'Adelphos · Christmas',
    title: 'Adelphos Christmas Dinner: Chinese buffet night',
    when: 'Friday 4 December · 8:00pm till late',
    where: 'The coffee bar, Glenmachan Church of God',
    cost: '£15 per person, pay at the door',
    description:
      'Forget the dry turkey and the sad sprouts. All the chow mein, spring rolls and sweet and sour you can handle, plus bingo, a movie and plenty of laughs. Never been to Adelphos? Consider this your no-excuses invitation. Bring a mate, and your appetite!',
    image: '/images/events/adelphos-christmas-dinner-2026.webp',
    imageAlt: 'Adelphos Men Christmas Dinner poster: Chinese buffet and Christmas cheer, Friday 4 December from 8pm in the coffee bar, £15 per person. Bingo, a movie, chatting and a good laugh. All men welcome.',
    buttonText: 'About Adelphos',
    buttonLink: '/church-life#men',
    date: '2026-12-04',
    hideAfter: '2026-12-04',
  },
  {
    show: true,
    label: 'Youth · P6 to Year 14',
    title: revivalNext === '2026-12-12' ? 'Revival Youth: Christmas dinner' : 'Revival Youth',
    when: `Saturday ${dayMonth(revivalNext)} · 7:30pm – 9:30pm`,
    where: 'Minor Youth Halls, Glenmachan Church of God',
    cost: 'Free (bring a bit of pocket money for the tuck shop)',
    description:
      'Saturday night is sorted. Football, hockey, table tennis, consoles, a tuck shop and somewhere quieter to hang out with your friends. ' +
      (revivalNext <= '2026-12-12' ? 'Saturday 12 December is our Christmas dinner! ' : '') +
      `Dates coming up: ${upcomingDates(revivalYouthDates)}. Invite a friend, and follow @revival.youth.belfast on Instagram.`,
    image: '/images/events/revival-youth-2026-27.jpg',
    imageAlt: 'Revival Youth graphic: youth club for P6 to Year 14. Upcoming Saturday dates 21 November, 12 December (Christmas dinner), 2 and 16 January, 6 and 20 February, 7:30pm to 9:30pm in the Minor Youth Halls. Free entry, bring a friend. Instagram @revival.youth.belfast.',
    buttonText: 'About Revival Youth',
    buttonLink: '/church-life#youth',
    date: revivalNext,
    hideAfter: '2027-02-20',
  },
  {
    show: true,
    label: 'For men · Breakfast',
    title: 'Men’s Breakfast & Bible Study',
    when: 'Saturday 5 December · 9:30am – 11:30am',
    where: 'The coffee bar, Glenmachan Church of God',
    cost: 'Free, a donation towards the food is appreciated',
    description:
      'A fry, a hot cup of tea and an open Bible. There are worse ways to start a Saturday. This season we’re on a journey through Mark’s Gospel: we eat first (priorities), then open God’s Word together and talk it through. No need to book, just turn up hungry.',
    image: '/images/events/mens-breakfast-2026-12.jpg',
    imageAlt: 'Men’s Breakfast and Bible Study graphic: men enjoying a fry around a long table in the coffee bar. Saturday 5 December, 9:30am, free. A journey through Mark’s Gospel.',
    buttonText: 'All breakfast dates',
    buttonLink: '/church-life#men',
    date: '2026-12-05',
    hideAfter: '2026-12-05',
  },
  {
    show: true,
    label: 'Christmas concert',
    title: 'Festive Brass & Voices',
    when: 'Saturday 19 December · 7:30pm',
    where: 'Glenmachan Church of God',
    cost: 'Tickets £15',
    description:
      'Festival Brass invite you to an evening of Christmas music, with the Miskelly Chorale (Musical Director Edwin Gray), Strandtown Primary School Choir (Conductor Mrs Hannah Makinson) and Festival Brass themselves (Conductor Alan Corry). Your compère for the night is George Jones. Bring the family and get into the Christmas spirit.',
    details: [
      { name: 'Buy in advance', detail: 'In person at the church office, or by phone on 028 9076 1676 and collect from the office' },
      { name: 'Reserve', detail: 'Reserve your tickets with the church office and pay on the night' },
      { name: 'Paying', detail: 'Cash, or cheque made payable to Festival Brass' },
      { name: 'Also from', detail: 'Festival Brass, 07980 306425 (phone or post), and Matchetts Music, Wellington Place, Belfast, 028 9032 6695' },
      { name: 'Interval', detail: 'Tea and coffee, cash only. Every penny goes towards the work of the church' },
    ],
    image: '/images/events/festive-brass-voices-2026.jpg',
    imageAlt: 'Festival Brass presents Festive Brass and Voices poster: Saturday 19 December 2026, 7:30pm, Glenmachan Church of God. Compère George Jones. Featuring the Miskelly Chorale, Strandtown Primary School Choir and Festival Brass. Tickets £15.',
    buttonText: 'Ask about tickets',
    buttonLink: '/?reason=event#contact',
    date: '2026-12-19',
    hideAfter: '2026-12-19',
  },
  {
    show: true,
    label: 'For men · Prayer',
    title: 'East Belfast Men’s Prayer Walk at St Clement’s',
    when: 'Tuesday 8 December · 7:00pm – 8:15pm',
    where: 'St Clement’s Church, Templemore Avenue',
    cost: 'Free',
    description:
      'Men and leaders from churches across East Belfast meet once a month to walk and pray around a different part of the east. December’s walk is hosted by St Clement’s, and men from Glenmachan are warmly invited to go along. It’s a great chance to meet before we host the walk ourselves in January.',
    buttonText: 'Ask about the prayer walk',
    buttonLink: '/?reason=event#contact',
    date: '2026-12-08',
    hideAfter: '2026-12-08',
  },
  {
    show: true,
    christmas: true,
    label: 'Christmas · Sunday morning',
    title: 'Christmas Celebration',
    when: 'Sunday 20 December · 11:00am',
    where: 'The Main Sanctuary, Glenmachan Church of God',
    cost: 'Everyone welcome',
    description:
      'Our biggest Sunday morning of the year, and the whole church family is taking part. The Sunday School present Super Duper Christmas, telling the Christmas story through Bible readings and songs, from Isaiah’s promise that “to us a child is born” to the shepherds, the angels and the wise men following the star. Youth Church, the Reign youth choir, the Sanctuary Choir and our soloists all join in too. Bring the grandparents, the neighbours and anyone who’d love to hear the Christmas story this year.',
    image: '/images/events/christmas-celebration-2026.jpg',
    imageAlt: 'Christmas Celebration poster: Sunday 20 December, 11am, Main Sanctuary. Featuring Super Duper Christmas by the Sunday School, with Youth Church, the Reign youth choir, the Sanctuary Choir and soloists. “For to us a child is born, to us a son is given”, Isaiah 9:6. Everyone welcome.',
    buttonText: 'Plan your visit',
    buttonLink: '/plan-your-visit',
    date: '2026-12-20',
    hideAfter: '2026-12-20',
  },
  {
    show: true,
    christmas: true,
    label: 'Christmas · Sunday evening',
    title: 'Carols by Candlelight',
    when: 'Sunday 20 December · 6:00pm',
    where: 'The Minor Youth Halls, Glenmachan Church of God',
    cost: 'Everyone welcome',
    description:
      'A traditional carol service by candlelight: the much-loved carols we all know, and the Christmas story read from the Bible, in place of our usual Sunday evening service. Afterwards, stay on for a Christmas chip, with tea, coffee and festive treats. A lovely, gentle way into Christmas week, and the perfect first visit if you haven’t been to church in a while.',
    image: '/images/events/carols-by-candlelight-2026.jpg',
    imageAlt: 'Carols by Candlelight poster: Sunday 20 December, 6pm, Minor Youth Halls. A traditional carol service with Bible readings and carols, followed by a Christmas chip, tea, coffee and treats. Everyone welcome.',
    buttonText: 'Plan your visit',
    buttonLink: '/plan-your-visit',
    date: '2026-12-20',
    hideAfter: '2026-12-20',
  },
  {
    show: true,
    christmas: true,
    label: 'Christmas Day',
    title: 'Christmas Day Celebration',
    when: 'Friday 25 December · 11:00am',
    where: 'The Main Sanctuary, Glenmachan Church of God',
    cost: 'Everyone welcome',
    description:
      'Before the presents and the turkey, start Christmas Day by celebrating the birth of Jesus together. A joyful service for the whole family, and you’ll be home in good time for Christmas dinner.',
    buttonText: 'Plan your visit',
    buttonLink: '/plan-your-visit',
    date: '2026-12-25',
    hideAfter: '2026-12-25',
  },
  {
    show: true,
    christmas: true,
    label: 'Sunday · One service only',
    title: 'Sunday Morning with guest speaker David Kitchen',
    when: 'Sunday 27 December · 11:00am',
    where: 'The Main Sanctuary, Glenmachan Church of God',
    cost: 'Everyone welcome',
    description:
      'On the Sunday after Christmas we meet together for one service only, at 11:00am in the Main Sanctuary, and we’re delighted to welcome David Kitchen as our guest speaker. Please note there is no evening service that day.',
    buttonText: 'Plan your visit',
    buttonLink: '/plan-your-visit',
    date: '2026-12-27',
    hideAfter: '2026-12-27',
  },
  {
    show: true,
    christmas: true,
    label: 'Old Year’s Night',
    title: 'New Year’s Eve: see in 2027 together',
    when: 'Thursday 31 December · from 10:00pm',
    where: 'The Minor Youth Halls and coffee bar, Glenmachan Church of God',
    cost: 'Free, everyone welcome',
    description:
      'Why see in the New Year on your own? Join us from 10pm for food and a quiz, then as midnight comes we’ll turn to praise and worship, thanking God for all of 2026 and trusting Him with all of 2027. A great night of fun, fellowship and faith to begin the year. It’s free, and as for when it finishes: whenever you go home!',
    image: '/images/events/new-years-eve-2026.jpg',
    imageAlt: 'New Year’s Eve poster: Thursday 31 December from 10pm in the Minor Youth Halls and coffee bar. Food, a quiz, then praise and worship to see in 2027. Free, everyone welcome.',
    buttonText: 'Plan your visit',
    buttonLink: '/plan-your-visit',
    date: '2026-12-31',
    hideAfter: '2026-12-31',
  },
  {
    show: true,
    label: 'This Sunday · Two services',
    title: 'Sunday 3 January: morning and evening services',
    when: 'Sunday 3 January · 11:00am and 6:00pm',
    where: 'Glenmachan Church of God',
    cost: 'Everyone welcome',
    description:
      'Start the first Sunday of 2027 with us. In the morning Pastor Peter Comfort will be preaching on “Release, Rest and Reach”, and in the evening David Cosgrove will be speaking on “God Is Love and Love Never Fails”. Come to one or both. If you can’t be with us in the morning, you can watch that service live on our YouTube channel.',
    details: [
      { name: 'Morning, 11:00am', detail: 'Pastor Peter Comfort, “Release, Rest and Reach”, in the Main Church' },
      { name: 'Evening, 6:00pm', detail: 'David Cosgrove, “God Is Love and Love Never Fails”, in the coffee bar' },
    ],
    image: '/images/events/sunday-services-2027-01-03.webp',
    imageAlt: 'Sunday 3 January poster, with a drawing of the church in the snow. Morning service, 11am, Main Church: Release, Rest and Reach, Pastor Peter Comfort. Evening service, 6pm, the coffee bar: God Is Love and Love Never Fails, David Cosgrove. Everyone welcome.',
    buttonText: 'Plan your visit',
    buttonLink: '/plan-your-visit',
    date: '2027-01-03',
    hideAfter: '2027-01-03',
  },
  {
    show: true,
    label: 'New Year · Prayer',
    title: 'Week of Prayer: begin 2027 together',
    when: 'Monday 4 – Saturday 9 January',
    where: 'The Boardroom, main church building, Glenmachan Church of God',
    description:
      'Before the year gets busy, we’re setting aside a week to pray together. We’ll be bringing our church families, our church departments and our community to God, thanking Him for the year behind us and asking Him to lead us through the one ahead. Come for ten minutes or the full two hours, and pray out loud or simply sit quietly and pray in your heart. Everyone is welcome.',
    details: [
      { name: 'Evenings, 7:00pm – 9:00pm', detail: 'Monday 4, Wednesday 6 and Friday 8 January' },
      { name: 'Mornings, 7:00am – 9:00am', detail: 'Tuesday 5, Thursday 7 and Saturday 9 January' },
      { name: 'Midweek prayer', detail: 'On Wednesday 6 January this takes the place of our usual 7:30pm Prayer Meeting' },
      { name: 'Can’t make it?', detail: 'Send us your prayer request and we will pray for it' },
    ],
    image: '/images/events/week-of-prayer-2027.webp',
    imageAlt: 'Week of Prayer poster: begin 2027 together, Monday 4 to Saturday 9 January. Evenings 7pm to 9pm on Monday, Wednesday and Friday. Mornings 7am to 9am on Tuesday, Thursday and Saturday. “Devote yourselves to prayer, being watchful and thankful”, Colossians 4:2. The Boardroom, main church building. Come for ten minutes or the full two hours. Everyone welcome.',
    buttonText: 'Send a prayer request',
    buttonLink: '/?reason=prayer#contact',
    date: '2027-01-04',
    hideAfter: '2027-01-09',
  },
  {
    show: true,
    label: 'For men · Prayer',
    title: 'East Belfast Men’s Prayer Walk',
    when: 'Tuesday 12 January · 7:00pm – 8:15pm',
    where: 'Meeting at Glenmachan Church of God',
    cost: 'Free',
    description:
      'Once a month, men and leaders from churches and denominations right across East Belfast meet to walk and pray around a different part of the east. In January it’s our turn to host: we’ll walk the streets around Glenmachan and pray for the homes, families and people of our area. Whatever church you call home, you’re welcome to join us. Wrap up warm!',
    image: '/images/events/eb-mens-prayer-walk-2027.jpg',
    imageAlt: 'EB Men’s Prayer Walk poster: Praying for East Belfast. Men from churches across East Belfast walk the streets around Glenmachan and pray for our community. “Seek the peace and prosperity of the city… Pray to the Lord for it”, Jeremiah 29:7. Tuesday 12 January, 7pm to 8:15pm, meet at the church. All men welcome.',
    buttonText: 'Ask about the prayer walk',
    buttonLink: '/?reason=event#contact',
    date: '2027-01-12',
    hideAfter: '2027-01-12',
  },
  {
    show: true,
    label: 'Adelphos · Bowling',
    title: 'The Paul Sims Bowling Competition',
    when: 'Fridays 15 January, 12 February and 12 March · 8:00pm',
    where: 'Belfast Indoor Bowls, Milltown Road',
    cost: '£7 per person, per night',
    description:
      'Three nights of bowling, open to all men. You don’t need to be an Adelphos member, and whether you’re a seasoned bowler or have never lifted a bowl, come and join in. We need names and numbers, so see Dave McCauley or contact the church office to get your name down.',
    image: '/images/events/paul-sims-bowling-2027.webp',
    imageAlt: 'The Paul Sims Bowling Competition poster: three Friday nights, 15 January, 12 February and 12 March, at Belfast Indoor Bowls, Milltown Road. Starts 8pm, £7 per person per night. Open to all men.',
    buttonText: 'Get your name down',
    buttonLink: '/?reason=event#contact',
    date: '2027-01-15',
    hideAfter: '2027-03-12',
  },
];

// The events still to come, soonest first
export function livePromos() {
  const today = new Date().toISOString().slice(0, 10);
  return promos
    .filter((p) => p.show && (!p.hideAfter || today <= p.hideAfter))
    .sort((a, b) => a.date.localeCompare(b.date));
}
