// Home-page sales sections that are not in the v4 design: the proof strip under the hero,
// the call to action after the work, the shared process and the FAQ.
// Every claim here restates something the offers, the work or the contact section already
// says - no new numbers, no testimonials, no prices.
//
// NOT WIRED YET: nothing imports this file. See SALES_PAGE_DESIGN.md.
import { fandom } from './work';

/** <title> and meta description of the home page. */
export const homeMeta = {
  // Buyers search for a service, not for a job title: "data consultant Poland",
  // "freelance data engineer", "AWS cost optimization consultant", "AWS Claude training".
  title: 'Adam Zuzo - Data & AI Consultant | Poznan, Warsaw, remote',
  // Under 155 chars so Google shows it whole, and "consultant" not "engineer".
  description:
    'Freelance data & AI consultant in Poland. Apps and automations for small businesses, data platform and AWS cost consulting, training on AWS and Claude.',
};

export interface Fact {
  value: string;
  label: string;
}

/** Four facts under the logo strip, each one taken from a section further down the page. */
export const facts = {
  ariaLabel: 'Proof in short',
  items: [
    // read from the Fandom case so the number is stated in exactly one place
    { value: fandom.metrics[0].value, label: `${fandom.metrics[0].label} at Fandom` },
    { value: 'Paying client', label: 'MovePhysiQ - built solo, end to end' },
    { value: '2x AWS certified', label: 'Solutions Architect + Data Analytics Specialty' },
    { value: '2 communities', label: 'co-led: Claude Community Poznan, AWS Poznan & Poland' },
  ] as Fact[],
};

/** Band after the work cards: the moment a visitor has seen the proof and has no next step. */
export const workCta = {
  title: 'Want something like this?',
  text: 'Tell me what you are trying to fix. 45 minutes, free, and you leave with a written next step - whether or not you hire me.',
  /** falls back to the contact section's secondary line when the intake form is published */
  secondary: 'Or send me the problem in 2 minutes',
};

export interface ProcessStep {
  title: string;
  text: string;
}

/** What all three offers have in common; each service page shows its own detailed version. */
export const processSection = {
  num: '(03)',
  heading: 'How it works.',
  lead: 'The same four steps for an app, a consulting engagement or a workshop.',
  steps: [
    {
      title: 'Free 45-minute call',
      text: 'You describe the problem. I tell you where I would start - or that I am not the right person for it.',
    },
    {
      title: 'Written scope',
      text: 'What gets done, what I need from you, what is not included and when it ends - in writing, before anything starts.',
    },
    {
      title: 'Work you can see',
      text: 'A working version every two weeks, a findings document, or a workshop on your own stack - depending on the offer.',
    },
    {
      title: 'Handover',
      text: 'The code, the accounts, the documents and the recordings are yours. No lock-in, no retainer required.',
    },
  ] as ProcessStep[],
  endsLabel: 'HOW IT ENDS',
  ends: 'Every engagement has a written scope and an end date before it starts.',
};

export interface FaqItem {
  q: string;
  a: string;
}

export const faqSection = {
  num: '(07)',
  heading: 'Before you book.',
  lead: 'The questions I hear most often before the first call.',
  items: [
    {
      q: 'How much does it cost?',
      a: 'I do not publish a price list, because the scope decides the cost. The free call is where we scope it. After that you get a written proposal - what gets done, what it needs from you and when it ends - and you decide with that in hand.',
    },
    {
      q: 'What happens on the free 45-minute call?',
      a: 'No slides. You bring the idea or the challenge - an app for your business, a slow pipeline, a scary AWS bill, a team to train - and you leave with a written next step, whether or not you hire me.',
    },
    {
      q: 'Will I depend on you afterwards?',
      a: 'No. An app is handed over with the code, the accounts and a walkthrough. Consulting ends with a written plan your own team can execute. Training materials and recordings stay with you.',
    },
    {
      q: 'Do you take every project?',
      a: 'No. I take a small number of engagements at a time. If I cannot give you the time, or if software is not the answer, I will say so on the call and point you to someone who can help.',
    },
    {
      q: 'Where are you based, and in which language do we talk?',
      a: 'Poznan and Warsaw, remote-friendly. The intro call can be in Polish or in English.',
    },
    {
      q: 'I am not ready for a call. Is there another way?',
      a: 'Yes. Send me the problem through the short form - it takes about two minutes, and I reply to every one within two working days.',
    },
  ] as FaqItem[],
};
