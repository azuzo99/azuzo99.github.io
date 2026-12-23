// Polish copy for hero.ts.
//
// NOT WIRED YET: nothing imports this file. See SALES_PAGE_DESIGN.md.
import { hero as en } from '../hero';

const segments = ['Prowadzę małą firmę', 'Szukam konsultanta', 'Chcę szkolenia lub mentoringu'];

export const hero = {
  ...en,
  // two lines, each short enough to stay on one line at the h1 size (see Hero.astro)
  titleLines: ['Dane i AI, które', 'się zwracają.'],
  specializedIn: 'Specjalizacja',
  pills: ['Aplikacje AI', 'Automatyzacje', 'Dane reklamowe i przychodowe', 'Koszty chmury', 'Szkolenia'],
  intro:
    'Buduję systemy danych i AI, na których opierają się przychody - ~1,5 TB surowych logów dziennie na produkcji. Aplikacje i automatyzacje dla małych firm, konsulting dla zespołów danych, szkolenia z AWS i Claude. Ta sama inżynieria, dopasowana do skali.',
  segments: {
    label: 'Co Cię tu sprowadza?',
    items: en.segments.items.map((s, i) => ({ ...s, text: segments[i] ?? s.text })),
  },
};
