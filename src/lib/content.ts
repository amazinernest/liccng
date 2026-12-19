/**
 * All site content, carried over from liccng.org (December 2026).
 * To update the site, edit this file and push to GitHub: Vercel redeploys automatically.
 * Dates are ISO strings (YYYY-MM-DD) in Lagos time; past events move to "Past events" by themselves.
 */

export const CHURCH = {
  name: 'Lighthouse International Christian Centre',
  short: 'LICC',
  tagline: 'Where grace lifts',
  motto: 'Raised in Christ, empowered to shine.',
  statement: 'A family of believers pursuing God’s presence, growing in truth, and living with purpose.',
  url: (process.env.SITE_URL ?? 'https://liccng.org').replace(/\/$/, ''),
  venue: 'Light Cathedral',
  address: 'By Old Airport Bus-Stop, U.I. Road, Samonda, Ibadan',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Light+Cathedral+Old+Airport+Bus+Stop+UI+Road+Samonda+Ibadan',
  mapsEmbed: 'https://maps.google.com/maps?q=Light%20Cathedral%2C%20Old%20Airport%20Bus-Stop%2C%20U.I%20Road%2C%20Samonda%2C%20Ibadan&t=m&z=15&output=embed',
  email: 'info@liccng.org',
  phones: ['0906 999 4955', '0803 492 9739'],
  givingPhone: '0906 468 3242',
  extraPhone: '0904 537 6863',
  live: 'https://www.youtube.com/@liccng/live',
  telegramSermons: 'https://t.me/liccsermons',
  app: 'https://play.google.com/store/apps/details?id=licc.mobile.app',
  lighthouse: 'http://liccng.com/',
  youtube: { channelId: 'UC2nwIkhtaaSfz01LTQ_F5yA', handle: '@liccng', url: 'https://www.youtube.com/@liccng' },
  socials: [
    { label: 'YouTube', href: 'https://www.youtube.com/@liccng' },
    { label: 'Instagram', href: 'https://www.instagram.com/liccng/' },
    { label: 'Facebook', href: 'https://www.facebook.com/liccng1' },
    { label: 'X', href: 'https://x.com/liccng' },
    { label: 'Telegram', href: 'https://t.me/+Ui7XY2syJC7tOwuo' },
  ],
};


/** Church photography (served from the church's own media library). */
const U = '/images/';
export const IMG = {
  hero: U + '2026/05/682950975_960724196681519_6146758316523874622_n.jpg',
  joy: U + '2026/03/644230691_916180547802551_8454501653494205698_n.jpg',
  congregation: U + '2026/03/639875694_910289755058297_4455245865445649565_n.jpg',
  congregation2: U + '2026/03/644691391_916181751135764_5269793220116569331_n.jpg',
  worship: U + '2026/03/648309509_921392683948004_6804635405253580252_n.jpg',
  wingsFlyer: U + '2026/06/WhatsApp-Image-2026-06-13-at-11.33.15-AM.jpeg',
  shilohFlyer: U + '2026/08/IMG-20260730-WA0000.jpg',
  praise: U + '2026/05/674268825_955065637247375_6164313720302638234_n.jpg',
  conference: U + '2026/03/608514846_916182451135694_8683349782294960273_n.jpg',
  worshipTeam: U + '2026/05/672154124_953686167385322_8374319236663113813_n.jpg',
  seated: U + '2026/05/674306112_955074333913172_4547961093080151878_n.jpg',
  choir: U + '2026/05/677769845_955078597246079_4928442130459659004_n.jpg',
  arrival: U + '2026/03/635866800_904080922345847_2159157541840341669_n.jpg',
  listening: U + '2026/03/633981874_904082252345714_4024349762168936452_n.jpg',
  involved: U + '2026/03/622372753_886125134141426_88787065029118177_n.jpg',
  giving: U + '2026/03/615226552_875511198536153_384209312704620316_n.jpg',
  logo: U + '2026/03/logo-white-1.png',
} as const;

export const tel = (n: string) => `tel:+234${n.replace(/\D/g, '').replace(/^0/, '')}`;

export const NAV = [
  { label: 'About', href: '/about' },
  { label: 'Pastors', href: '/pastors' },
  { label: 'Ministries', href: '/ministries' },
  { label: 'Sermons', href: '/sermons' },
  { label: 'Events', href: '/events' },
];

export const SERVICES = [
  { day: 'Sunday', name: 'School of the Spirit', time: '7:30 AM', mode: 'Online & onsite' },
  { day: 'Sunday', name: 'Worship Service', time: '8:30 AM', mode: 'Online & onsite' },
  { day: 'Tuesdays', name: 'Ezra Project', time: '5:30 PM', mode: 'Online & onsite' },
  { day: 'Wednesdays', name: 'Moriah Prayer', time: '12:00 PM', mode: 'Online & onsite' },
  { day: 'Month end', name: 'Covenant Renewal', time: '5:30 PM', mode: 'Online & onsite' },
];

export type ChurchEvent = { slug: string; title: string; start: string; end?: string; time: string; image: string; blurb?: string };

export const EVENTS: ChurchEvent[] = [
  { slug: 'youth-prayer-charge-2026', title: 'Youth Prayer Charge', start: '2026-05-22', time: '10:00 PM', image: IMG.worshipTeam },
  { slug: 'wings-of-grace-2026', title: 'Wings of Grace Conference', start: '2026-06-23', time: '5:30 PM', image: IMG.wingsFlyer },
  { slug: 'mid-year-fasting-2026', title: 'Mid-Year Fasting & Prayer', start: '2026-07-01', time: '5:30 PM', image: IMG.worship },
  { slug: '10-days-at-shiloh-2026', title: '10 Days @ Shiloh', start: '2026-08-28', end: '2026-09-06', time: '5:30 PM', image: IMG.shilohFlyer },
];

/** Fallback only: shown if YouTube can't be reached. Sermons normally load automatically from the YouTube channel. */
export const LATEST_MESSAGE = {
  title: 'Biblical Ways of Prospering',
  speaker: 'Bro. David Oladipo',
  date: '2026-08-02',
  youtubeId: 's-WFhYqVZfw',
};

export type Pastor = { slug: string; name: string; role: string; photo: string };

export const PASTORS: Pastor[] = [
  { slug: 'yemi-graceman-aduloju', name: 'Revd. ‘Yemi Graceman Aduloju', role: 'Lead Pastor', photo: U + '2026/04/Rev.-Yemi-Graceman-Aduloju-2_125912-1463x2048.jpg' },
  { slug: 'nike-aduloju', name: 'Pst. Nike Aduloju', role: 'Pastor', photo: U + '2026/04/Pastor-Nike-Aduloju_011619-1356x2048.jpg' },
  { slug: 'sola-oladimeji', name: 'Pst. Sola Oladimeji', role: 'Resident Pastor', photo: U + '2026/04/Pastor-Sola-Oladimeji_125322.jpg' },
  { slug: 'akinade-martins', name: 'Pst. Akinade Martins', role: 'Pastor', photo: U + '2026/04/Pastor-Akinade-Martins_125152.jpg' },
  { slug: 'demola-aduloju', name: 'Pst. Demola Aduloju', role: 'Pastor', photo: U + '2026/04/Pastor-Demola-Adujloju_013628.jpg' },
  { slug: 'kunle-ajayi', name: 'Pst. Kunle Ajayi', role: 'Pastor', photo: U + '2026/04/Pastor-Kunle-Ajayi_125307.jpg' },
  { slug: 'kola-ajibola', name: 'Pst. Kola Ajibola', role: 'Pastor', photo: U + '2026/04/Pastor-Kola-Ajibola_125257.jpg' },
  { slug: 'fisayo-sangokunle', name: 'Pst. Fisayo Sangokunle', role: 'Pastor', photo: U + '2026/04/Pastor-Fisayo-Sangokunle_125240.jpg' },
  { slug: 'kunle-sojobi', name: 'Pst. Kunle Sojobi', role: 'Pastor', photo: U + '2026/04/Pastor-Kunle-Sojobi_125318.jpg' },
];

export const MINISTRIES = [
  { slug: 'family-life-affairs', name: 'Family Life Affairs', image: IMG.congregation },
  { slug: 'light-impact-academy', name: 'Light Impact Academy (LIMA)', image: IMG.listening },
  { slug: 'kings-daughters', name: 'Kings Daughters', image: IMG.seated },
];

export const DEPARTMENTS = [
  'Creativity', 'Welcoming', 'Ushering', 'Training', 'Technical', 'Sanctuary', 'Publication', 'Protocol',
  'Pastorate', 'Media, Sound & IT', 'Marshal', 'Light Proclaimers', 'Intercessory', 'House of Treasure', 'Evangelism', 'Expression of Grace',
];

export const GIVING = [
  {
    kind: 'General giving',
    title: 'Tithe & Offering',
    bank: 'GTBank',
    accountName: 'Lighthouse International Christian Centre',
    accountNumber: '0029523400',
    ussd: [
      { label: 'Offering', code: '*737*32*amount*136#' },
      { label: 'Tithe', code: '*737*32*amount*137#' },
    ],
  },
  {
    kind: 'Special giving',
    title: 'Moriah Offering',
    bank: 'GTBank',
    accountName: 'Lighthouse International Christian Centre',
    accountNumber: '0029523417',
    ussd: [{ label: 'Moriah', code: '*737*32*amount*174#' }],
  },
];

/** Event state relative to "now" in Lagos. */
export function eventStatus(e: ChurchEvent, now = new Date()) {
  const lagosToday = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Lagos' }));
  lagosToday.setHours(0, 0, 0, 0);
  const end = new Date(`${e.end ?? e.start}T23:59:59+01:00`);
  return end.getTime() < lagosToday.getTime() ? 'past' : 'upcoming';
}

export const fmtDate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', ...opts }).format(new Date(`${iso}T12:00:00+01:00`));

/** From the church's former About Us page (wording kept; two typos corrected). */
export const MISSION =
  'To be an evangelistic caring family, committed to every member’s total fulfilment through teaching and creating an atmosphere of worship and ministry in partnership with the Holy Spirit.';
export const VISION = 'To raise end-time models of integrity, power and purpose.';
export const ETHICS = [
  { t: 'Spirituality', d: 'We believe the spiritual gives meaning to the terrestrial.' },
  { t: 'Punctuality', d: 'We respect and value time.' },
  { t: 'Integrity', d: 'Our word, our bond.' },
  { t: 'Purity', d: 'Without spot or wrinkle, we await the bridegroom.' },
  { t: 'Service', d: 'The shortest route to greatness.' },
  { t: 'Modesty & decency', d: 'We encourage beauty and decency.' },
  { t: 'Excellence', d: 'Our standard of performance.' },
  { t: 'Love', d: 'The base for all we do.' },
];
export const HISTORY = [
  'On the 11th of November, 1986, troublesome Oluyemi, known by friends as “Olu Ijogbon” and later “Agbako”, had an encounter with God that changed his course and direction in life. The dramatic encounter was a major turning point as the former street fighter became a street preacher.',
  'From that moment, God’s hand upon his life became evident as he was used of God in diverse ways and capacities — from his tertiary education, where he was President of the Evangelical Christian Union (ECU), through to serving as President of the Nigerian Christian Corpers’ Fellowship (NCCF), Borno State Chapter (1993/94).',
  'Rev’d ‘Yemi Graceman Aduloju was ordained into the pastoral ministry of our Lord Jesus Christ in 1995 by the Presiding Pastor of Livingspring Chapel International, Pastor Femi Emmanuel, where he served as a pastor for about 11 years. Burning with a greater passion for service, like a steward who must give account of his stewardship, and with a mandate to show the power of God to this and the coming generation, and to raise models of integrity and power, he consulted and requested a release from his pastorate under the Chapel.',
  'He was released on Sunday, 9th April 2006 — exactly 11 years after his commissioning on 9th April 1995. On Sunday, 16th April 2006, Lighthouse International Christian Centre was born.',
];
