// Polish copy for site.ts. Only wording changes; links, ids and numbers come from the
// English file, so the two languages cannot drift apart structurally.
//
// NOT WIRED YET: nothing imports this file. See SALES_PAGE_DESIGN.md.
import { site as en, chapters as enChapters, navItems as enNavItems, ui as enUi, voiceAgent as enVoiceAgent } from '../site';

export const site = { ...en, role: 'Konsultant Data & AI' };

/** By section id. Includes the sections the redesign adds (process, faq). */
export const chapterLabels: Record<string, string> = {
  top: 'Start',
  services: 'Usługi',
  work: 'Realizacje',
  process: 'Jak pracuję',
  about: 'O mnie',
  community: 'Społeczność',
  stack: 'Technologie',
  faq: 'FAQ',
  contact: 'Kontakt',
};

export const chapters = enChapters.map((c) => ({ ...c, label: chapterLabels[c.id] ?? c.label }));
export const navItems = enNavItems.map((n) => ({ ...n, label: chapterLabels[n.id] ?? n.label }));

export const ui = {
  ...enUi,
  railLabel: 'Postęp strony',
  menuLabel: 'Sekcje',
  // must stay short: the header pill has no room at 390px
  bookCall: 'Umów się',
  bookIntro: 'Umów darmową rozmowę (45 min)',
  forLabel: 'DLA',
  // The four keys below have no English counterpart in site.ts yet (the strings are
  // hard-coded in Header.astro, Base.astro and tail.ts): add them there when wiring.
  navLabel: 'Główna',
  skip: 'Przejdź do treści',
  copied: 'Skopiowano do schowka',
  /** link to the same page in the other language: `code` is what the header shows */
  langSwitch: { code: 'EN', label: 'English version' },
};

export const voiceAgent = { ...enVoiceAgent, label: 'Porozmawiaj z moim AI', loading: 'Ładowanie…' };
