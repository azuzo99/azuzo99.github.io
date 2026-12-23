// Service pages: /apps/, /consulting/, /training/ (+ /pl/...). One page per offer, so each
// buyer gets a link, a headline and a set of answers written for them.
//
// The offer itself (title, pitch, points, process, proof) still comes from offers.ts - this
// file only adds what a standalone page needs on top: the problems the buyer recognises,
// the questions they ask before booking, and the page furniture.
// Every answer restates something offers.ts, work.ts, community.ts or contact.ts already
// says. No prices, no invented numbers, no testimonials.
//
// NOT WIRED YET: nothing imports this file. See SALES_PAGE_DESIGN.md.
import type { FaqItem } from './home';
import type { ServiceSlug } from './routes';

export interface Landing {
  /** <title>, under ~60 characters */
  metaTitle: string;
  /** meta description, under 155 characters */
  metaDescription: string;
  /** what the buyer is living with today; shown next to "what you get" */
  pains: string[];
  /** heading of the proof section */
  proofHeading: string;
  /** shown after the offer's own objection (offers.ts), which always comes first */
  faq: FaqItem[];
}

export const landing: Record<ServiceSlug, Landing> = {
  apps: {
    metaTitle: 'Apps & automations for small businesses | Adam Zuzo',
    metaDescription:
      'Custom apps, client panels and AI automations for small businesses and solo founders. Fixed scope, a working version every two weeks, full handover.',
    pains: [
      'Client data lives in spreadsheets, notes and message threads.',
      'Bookings, reminders and follow-ups depend on you remembering them.',
      'You pay for several tools that do not talk to each other.',
      'An off-the-shelf app almost fits - and the part that is missing is your whole process.',
    ],
    proofHeading: 'Built for a paying client.',
    faq: [
      {
        q: 'How much does it cost?',
        a: 'I do not publish a price list, because the scope decides the cost. After the free call you get a fixed-scope proposal within 3 working days: what gets built, what it needs from you and what it will not include. You decide with that in hand.',
      },
      {
        q: 'Who owns the app afterwards?',
        a: 'You do. The code, the accounts and a 30-minute walkthrough are yours at handover. No lock-in, no retainer required.',
      },
      {
        q: 'How long does it take?',
        a: 'Most of what I build for small businesses is one app, one automation or one booking flow - a few weeks, not a few quarters. You see a working version every two weeks, not at the end.',
      },
      {
        q: 'What if software is not the answer?',
        a: 'Then I will tell you so on the free call. Scoping the problem comes first, building comes second.',
      },
    ],
  },
  consulting: {
    metaTitle: 'Data & AWS cost consulting with an end date | Adam Zuzo',
    metaDescription:
      'Senior data engineering for companies and data teams: ads and revenue data, AWS cost optimization, AI rollouts. Written scope and end date up front.',
    pains: [
      'The cloud bill keeps growing and nobody can say which workload drives it.',
      'Revenue and ads numbers differ depending on who you ask.',
      'A migration or a platform rebuild is stuck halfway.',
      'The team wants agents and knowledge bases, but the data is not ready for them.',
    ],
    proofHeading: 'Where this has run in production.',
    faq: [
      {
        q: 'How do you bill?',
        a: 'As a fixed-length engagement or a day rate - part-time and remote, agreed up front. The written scope names the question I will answer, the access I need, the deliverable and the end date.',
      },
      {
        q: 'What do we get at the end?',
        a: 'A written findings document and a prioritised plan your own team can execute - not a dependency on me.',
      },
      {
        q: 'Where do you start?',
        a: 'With the free 45-minute call: you describe the stack and the pain, I tell you where I would start. The written scope follows within 3 working days.',
      },
      {
        q: 'Can we see how you think before we talk?',
        a: 'Yes. My 51-minute talk on DataOps and costs covers where money escapes in AWS data systems and the architecture decisions that actually move the bill. It is what the consulting engagement looks like, for free - the recording is on the home page.',
      },
    ],
  },
  training: {
    metaTitle: 'AWS and Claude training on your stack | Adam Zuzo',
    metaDescription:
      'Workshops for engineering teams and 1:1 mentoring for data engineers - built on your stack and your data, taught by someone who ships it in production.',
    pains: [
      'The team has seen the demos, but nothing has reached production.',
      'Generic courses do not match your stack or your data.',
      'A data engineer on the team wants to grow and has no senior to learn from.',
      'A certification or an architecture interview is coming up.',
    ],
    proofHeading: 'I teach what I ship.',
    faq: [
      {
        q: 'What does the format look like?',
        a: 'Workshops run as half-days. 1:1 mentoring runs as a fixed block of sessions, agreed up front, and ends on a set date - you renew only if you want to.',
      },
      {
        q: 'What do we keep afterwards?',
        a: 'The exercises, the notes and the recordings.',
      },
      {
        q: 'Which topics do you cover?',
        a: 'AWS and Claude workshops for engineering teams, 1:1 mentoring for data engineers, and career, architecture and certification prep. On the free call we agree what you or your team should be able to do afterwards.',
      },
      {
        q: 'Why learn this from you?',
        a: 'I teach what I ship in production. I led an 18-person academy team, I mentor engineers at Fandom, I speak at SysOps/DevOps Polska and AWS Community Day, and I co-lead two tech communities.',
      },
    ],
  },
};

/** Page furniture shared by the three service pages. */
export const landingUi = {
  /** breadcrumb link back to the home page's offer section */
  back: 'All services',
  /** hero: label over the proof card */
  proofLabel: 'PROOF',
  endsLabel: 'HOW IT ENDS',
  /** hero: second, low-friction path under the call button (needs links.intakeForm) */
  secondary: 'Not ready for a call? Send me the problem in 2 minutes',
  pains: { num: '(01)', label: 'SOUND FAMILIAR?', heading: 'What you get.' },
  proof: { num: '(02)', seeAll: 'See all selected work', featuresLabel: 'WHAT IT DOES' },
  process: { num: '(03)', heading: 'How it works.', cta: 'Start with step 01' },
  faq: { num: '(04)', heading: 'Before you book.' },
  others: { label: 'OTHER WAYS TO WORK TOGETHER', open: 'See the offer' },
  contactNum: '(05)',
};

/** Same shape as `Chapter` in site.ts, with a free-form id: service pages have their own sections. */
export interface PageChapter {
  id: string;
  label: string;
  num: string;
}

/** Rail, phone menu and scroll-spy labels of a service page, by section. */
export const landingLabels = {
  top: 'Offer',
  what: 'What you get',
  proof: 'Proof',
  process: 'How it works',
  faq: 'FAQ',
  contact: 'Contact',
};

/**
 * Chapters of a service page. The training page proves itself with the community
 * section, which keeps its own id.
 */
export const landingChapters = (slug: ServiceSlug, l: typeof landingLabels): PageChapter[] => [
  { id: 'top', label: l.top, num: '00' },
  { id: 'what', label: l.what, num: '01' },
  { id: slug === 'training' ? 'community' : 'proof', label: l.proof, num: '02' },
  { id: 'process', label: l.process, num: '03' },
  { id: 'faq', label: l.faq, num: '04' },
  { id: 'contact', label: l.contact, num: '05' },
];
