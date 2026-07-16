/* ============================================================
   CONTENT — single source of truth for all site copy + links.
   Voice: cheeky, self-deprecating; facts stated straight, one
   joke per cluster. No emoji; retro glyphs only (★ ↗ // © ∞).
   ============================================================ */

export const SITE = {
  name: 'Hugh Stephens',
  domain: 'hughstephens.com',
  url: 'https://www.hughstephens.com',
  title: 'Hugh Stephens — pushes buttons, makes internet',
  description:
    'Hugh Stephens — Melbourne technology entrepreneur and investor. General Partner at Galileo Ventures, founder of Sked Social. Bootstrapper, occasional academic, full-time button-pusher.',
  location: 'Melbourne, AU',
};

export const LINKS = {
  email: 'hugh@hughstephens.com',
  linkedin: 'https://www.linkedin.com/in/hughstephensau/',
  x: 'https://x.com/hughstephens',
  xHandle: '@hughstephens',
  galileo: 'https://galileo.ventures',
  sked: 'https://skedsocial.com',
  letter: 'https://galileo.ventures/letters/letter-1',
};

export const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Career', href: '#career' },
  { label: 'Work', href: '#work' },
  { label: 'Words', href: '#words' },
];

export const HERO = {
  badge: '▸ Now playing: Melbourne, AU',
  name: ['Hugh', 'Stephens'],
  tagline: 'I push buttons on the computer and it appears on the internet.',
  sub: 'General Partner @ Galileo Ventures. Founder of Sked Social. Technically a recovering med student — fell into business, never found the exit, and now I refresh dashboards for sport.',
  stamp: ['10/10', 'WOULD', 'PUSH'],
};

export const ABOUT = {
  heading: 'Fell into business while studying medicine. Stayed for the buttons.',
  body: [
    'The short version: I was supposed to be a doctor. Then I started freelance consulting in risk and strategy “for beer money” during a medicine degree at Monash, and it quietly hardened into <strong>Dialogue Consulting</strong> — advising everyone from government departments to ASX-listed financial-services firms. The stethoscope never really stood a chance.',
    'I bootstrapped <strong>Sked Social</strong> out of consulting cash into the world’s leading Instagram scheduling platform — 10,000+ brands, a team scattered across more timezones than is strictly reasonable, and (shockingly) profitable. No venture capital. No board decks. Just customers.',
    'These days I’m a General Partner at <strong>Galileo Ventures</strong>, handing first cheques to founders most institutional funds think are “too early.” Which makes me a rare sort of VC: one who has actually run payroll. Forbes once put me on a 30 Under 30 list; I have a few papers in journals like <em>The Lancet</em>, mostly from back when I hadn’t mastered the word “no.”',
  ],
  stats: [
    { n: '10k+', l: 'Brands on Sked', tone: 'magenta' },
    { n: '25', l: 'Bets in Fund I', tone: 'cyan' },
    { n: '13yr', l: 'Shipping things', tone: 'purple' },
    { n: '∞', l: 'Buttons pushed', tone: 'gold' },
  ],
  honors: [
    { label: 'Forbes 30 Under 30 · Asia', tone: 'gold' },
    { label: '2× SmartCompany Hot 30 Under 30', tone: 'magenta' },
    { label: 'Graduate · AICD', tone: 'cyan' },
    { label: 'Published in The Lancet', tone: 'purple' },
  ],
} as const;

export const TIMELINE = [
  {
    org: 'Galileo Ventures',
    role: 'Co-founder & General Partner',
    years: '2020 — Now',
    tone: 'magenta',
    body: 'Pre-seed & seed VC backing emerging founders from their very first round — often the first cheque, before the data room exists. Fund I fully deployed across 25 companies from Melbourne, Sydney and San Francisco. Official title: “clanker in chief.”',
  },
  {
    org: 'Sked Social',
    role: 'Founder',
    years: '2013 — Now',
    tone: 'cyan',
    body: 'Bootstrapped Schedugram into the world’s leading Instagram scheduling platform. 10,000+ brands, a fully-remote team, profitable — and not a dollar of venture capital.',
  },
  {
    org: 'Angel portfolio',
    role: 'Early-stage investor',
    years: '2017 — Now',
    tone: 'purple',
    body: 'Seed & angel cheques where I can actually help — Audience Republic, Cake Equity, EarthAI and more.',
  },
  {
    org: 'SocialSitter',
    role: 'Founder',
    years: '2012 — 2017',
    tone: 'gold',
    body: '24/7 human social-media moderation for brands, governments and pharma — every post reviewed within 15 minutes.',
  },
  {
    org: 'Dialogue Consulting',
    role: 'CEO / Lead Consultant',
    years: '2011 — 2017',
    tone: 'magenta',
    body: 'Specialist digital strategy, risk and analytics across AU, NZ and the USA. Built the brand on careful PR and measurable outcomes.',
  },
  {
    org: 'Mayo Clinic · Center for Social Media',
    role: 'Advisory Board Member',
    years: '2011 — 2017',
    tone: 'cyan',
    body: 'Advised on social strategy, tools and integration in healthcare. The medicine degree, quietly earning its keep.',
  },
] as const;

export const WORK = {
  intro:
    'Two companies I care about most: one I bootstrapped, one I use to back the next lot of founders.',
  items: [
    {
      name: 'Galileo Ventures',
      kind: 'VC · Pre-seed & Seed',
      tone: 'magenta',
      href: LINKS.galileo,
      body: 'Co-founder & General Partner. We write the first cheque — two people and a thesis, before anyone else is brave enough. Fund I landed in the global top decile: 25 companies, 80% raising follow-on within a year, names like Relevance AI, Andromeda and Kite Magnetics doing the heavy lifting. A second, larger fund is in the works.',
      tags: ['First cheque', 'Top-decile Fund I', 'Fund II soon'],
    },
    {
      name: 'Sked Social',
      kind: 'SaaS · Bootstrapped',
      tone: 'cyan',
      href: LINKS.sked,
      body: 'Founder. Started as a scrappy 2013 side-project called Schedugram; collected revenue in month two and never stopped. Grew into a profitable platform used by 10,000+ brands — from corner cafés to Disney, Red Bull and the BBC. All of it bootstrapped.',
      tags: ['10,000+ brands', 'Profitable', 'No VC'],
    },
  ],
} as const;

export const WORDS = {
  intro: 'The occasional long-form argument, plus academic papers from the medicine era — in journals considerably more serious than this website.',
  featured: {
    kicker: 'Galileo Letters № 1',
    title: 'Is Australia’s golden goose really a battery hen?',
    date: '26 Jun 2026',
    dateISO: '2026-06-26',
    blurb:
      'A call-to-arms: Australia risks fumbling the AI revolution through timid, protectionist policy. Four concrete priorities — energy, data infrastructure, entrepreneurship and ASX reform — before the country falls behind.',
    quote: 'We need to decide where we are going to play and where we aren’t — and that needs to be aligned to our strengths.',
    href: LINKS.letter,
  },
  papers: [
    { title: 'Social networking and health', venue: 'The Lancet' },
    { title: 'Social media and the medical profession', venue: 'Medical Journal of Australia' },
    { title: 'Social Media and the Medical Profession: A Guide to Online Professionalism', venue: 'AMA / MJA' },
    { title: 'Minors, confidentiality and healthcare: what crosses the line?', venue: 'Journal article' },
  ],
} as const;

export const CONTACT = {
  heading: 'Let’s chat',
  body: 'Got a startup, a wild idea, or just want to argue about the best synth of 1984? Email me — I actually reply. Or slide into the LinkedIn.',
  primary: { label: 'Say hi ↗', href: `mailto:${LINKS.email}` },
  secondary: { label: 'Find me on LinkedIn ↗', href: LINKS.linkedin },
};

export const SOCIALS = [
  { label: 'Email', value: LINKS.email, href: `mailto:${LINKS.email}` },
  { label: 'LinkedIn', value: '/in/hughstephensau', href: LINKS.linkedin },
  { label: 'X', value: LINKS.xHandle, href: LINKS.x },
  { label: 'Galileo Ventures', value: 'galileo.ventures', href: LINKS.galileo },
  { label: 'Sked Social', value: 'skedsocial.com', href: LINKS.sked },
];

export const MARQUEE = [
  'Disney', 'Red Bull', 'BBC', 'The Lancet', 'Forbes 30 Under 30',
  'Relevance AI', 'Andromeda', 'Kite Magnetics', 'Bootstrapped', '10,000+ Brands',
];
