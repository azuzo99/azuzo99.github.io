// Polish copy for offers.ts. Icons, links and numbers come from the English file.
//
// NOT WIRED YET: nothing imports this file. See SALES_PAGE_DESIGN.md.
import { offers as en, offersSection as enSection, type Offer } from '../offers';

type Copy = Pick<Offer, 'tag' | 'title' | 'pitch' | 'value' | 'valueCap' | 'cTitle' | 'oneLine' | 'cWho' | 'tabTitle' | 'proof'> & {
  points: string[];
  steps: string[];
  ends: string;
  q: string;
  a: string;
};

const copy: Copy[] = [
  {
    // after "DLA", so in the genitive
    tag: 'Małych i jednoosobowych firm',
    title: 'Aplikacje i automatyzacje szyte na miarę, które rozwijają Twoją firmę',
    pitch: 'Ty prowadzisz firmę, ja buduję oprogramowanie, na którym ona działa - od panelu klienta po aplikację szytą na miarę -',
    value: 'oszczędzając Twój czas i pozwalając Ci rosnąć.',
    valueCap: 'Oszczędzam Twój czas i pozwalam Ci rosnąć.',
    cTitle: 'Aplikacje i automatyzacje',
    oneLine: 'Jedna aplikacja zamiast arkuszy.',
    cWho: 'Mała firma',
    tabTitle: 'Aplikacje i automatyzacje',
    points: [
      'Aplikacje, asystenci i automatyzacje oparte na AI',
      'Aplikacje webowe i panele klienta, instalowane na telefonie',
      'Backend, dane i rezerwacje, które po prostu działają',
    ],
    steps: [
      'Darmowa rozmowa, 45 min - ustalamy, na czym polega problem, i mówię wprost, czy oprogramowanie w ogóle jest rozwiązaniem.',
      'Oferta ze stałym zakresem w 3 dni robocze: co powstanie, czego potrzebuję od Ciebie i czego zakres nie obejmuje.',
      'Budowa w 2-tygodniowych etapach. Działającą wersję widzisz co dwa tygodnie, a nie dopiero na końcu.',
      'Przekazanie: kod, konta i 30-minutowe omówienie są Twoje. Bez uzależnienia od dostawcy, bez obowiązkowego abonamentu.',
    ],
    ends: 'Współpraca kończy się, gdy rozwiązanie działa, a Ty potrafisz korzystać z niego beze mnie.',
    q: 'Czy moja firma nie jest na to za mała?',
    a: 'Nie. Większość tego, co buduję dla małych firm, to jedna aplikacja, jedna automatyzacja albo jeden proces rezerwacji - kilka tygodni, a nie kilka kwartałów. Liczby z dużych firm na tej stronie pokazują, skąd biorą się standardy, a nie minimalną wielkość klienta.',
    proof: 'MovePhysiQ - gabinet fizjoterapii (płacący klient), który prowadzi plany pacjentów, rezerwacje i postępy w jednej aplikacji zamiast w arkuszach. Zbudowane samodzielnie, od początku do końca, z testami E2E.',
  },
  {
    tag: 'Firm i zespołów danych',
    title: 'Seniorska inżynieria danych bez zwiększania etatów',
    pitch: 'Seniorskie wsparcie przy danych, które stoją za Twoimi przychodami - architektura, audyty i praca hands-on,',
    value: 'które obniżają koszty i zmniejszają dług techniczny.',
    valueCap: 'Obniżam koszty i zmniejszam dług techniczny.',
    cTitle: 'Konsulting',
    oneLine: 'Seniorskie wsparcie w danych, z datą końca.',
    cWho: 'Firmy',
    tabTitle: 'Konsulting z datą końca',
    points: [
      'Dane o monetyzacji: skuteczność reklam i analityka przychodów',
      'Optymalizacja kosztów chmury: storage i compute',
      'Wdrożenia AI: agenci, bazy wiedzy, rollout Claude',
    ],
    steps: [
      'Darmowa rozmowa, 45 min - opisujesz stack i problem, a ja mówię, od czego bym zaczął.',
      'Zakres na piśmie w 3 dni robocze: pytanie, na które odpowiem, dostępy, których potrzebuję, rezultat i data końca.',
      'Realizacja jako projekt o stałej długości albo w stawce dziennej - w niepełnym wymiarze i zdalnie, ustalone z góry.',
      'Dostajesz pisemny raport z wnioskami i plan z priorytetami, który Twój zespół wykona sam - bez uzależnienia ode mnie.',
    ],
    ends: 'Każda współpraca ma datę końca zapisaną, zanim się zacznie.',
    q: 'Czy będziesz mieć na to czas?',
    a: 'Prowadzę niewiele projektów jednocześnie, a liczbę godzin i datę końca ustalamy na piśmie przed startem. Jeśli nie będę w stanie poświęcić Ci czasu, powiem to na rozmowie.',
    proof:
      '~1,5 TB surowych logów reklamowych dziennie na produkcji w Fandomie, zamienianych w samoobsługową analitykę przychodów i skuteczności reklam, z której korzystają zespoły monetyzacji | dane brand safety zasilające reklamy dynamiczne | migracja Teradata → Redshift w Onwelo, zweryfikowana tabela po tabeli.',
  },
  {
    tag: 'Zespołów i osób indywidualnych',
    title: 'Twój zespół wdraża AI, a nie buduje dema',
    pitch: 'Uczę tego, co sam wdrażam - realne doświadczenie produkcyjne,',
    value: 'które daje solidne podstawy i praktyczne umiejętności.',
    valueCap: 'Solidne podstawy i praktyczne umiejętności.',
    cTitle: 'Szkolenia i mentoring',
    oneLine: 'Warsztaty i mentoring na Twoim stacku.',
    cWho: 'Zespoły | osoby',
    tabTitle: 'Szkolenia na Twoim stacku',
    points: [
      'Warsztaty AWS + Claude dla zespołów inżynierskich',
      'Mentoring 1:1 dla inżynierów danych',
      'Kariera, architektura i przygotowanie do certyfikacji',
      'Prelegent i panelista na meetupach i konferencjach',
    ],
    steps: [
      'Darmowa rozmowa, 45 min - ustalamy, co Ty albo Twój zespół macie umieć po szkoleniu.',
      'Projektuję materiał pod Twój stack i Twoje realne dane, a nie pod uniwersalną prezentację.',
      'Warsztaty trwają pół dnia; mentoring 1:1 to stały pakiet sesji, ustalony z góry.',
      'Ćwiczenia, notatki i nagrania zostają u Ciebie.',
    ],
    ends: 'Pakiety mentoringowe kończą się w ustalonym dniu. Przedłużasz tylko wtedy, gdy chcesz.',
    q: 'Czy to będzie ogólne szkolenie?',
    a: 'Nie. Każdy warsztat powstaje na Twoim stacku i Twoich danych. Uczę tego, co wdrażam na produkcji, a materiały zostają u Ciebie.',
    proof:
      'Prowadziłem 18-osobowy zespół akademii | mentoruję inżynierów w Fandomie | prelegent SysOps/DevOps Polska i AWS Community Day | współprowadzę dwie społeczności technologiczne.',
  },
];

const channelLabels: Record<string, string> = { 'Book a call': 'Umów rozmowę', Meetups: 'Meetupy' };

export const offers: Offer[] = en.map((o, i) => {
  const c = copy[i];
  if (!c) return o;
  const { points, steps, ends, q, a, ...text } = c;
  return {
    ...o,
    ...text,
    points: o.points.map((p, k) => ({ ...p, t: points[k] ?? p.t })),
    how: { label: 'JAK TO DZIAŁA', steps, ends },
    objection: { q, a },
    channels: o.channels.map((ch) => ({ ...ch, label: channelLabels[ch.label] ?? ch.label })),
  };
});

export const offersSection = {
  ...enSection,
  headingLines: ['Jak mogę', 'Ci pomóc.'],
  lead: 'Trzy sposoby współpracy. Każdy zaczyna się od tej samej darmowej 45-minutowej rozmowy i każdy ma zakres oraz datę końca na piśmie, zanim ruszymy.',
  tapHint: 'DOTKNIJ OFERTY, ABY ZOBACZYĆ SZCZEGÓŁY ↓',
  scrollHint: 'PRZEWIŃ, ABY ZOBACZYĆ KOLEJNE ↓',
  tablistLabel: 'Oferty',
  proofLabel: 'DOWÓD',
  reachLabel: 'Najlepszy kontakt',
  endsLabel: 'JAK TO SIĘ KOŃCZY',
  howSummary: 'Zobacz proces, zakres i datę końca',
  objectionLabel: 'SZCZERA ODPOWIEDŹ',
  // no English counterpart in offers.ts yet: the link from an offer card to its own page
  fullOffer: 'Pełna oferta: dowody, proces, FAQ',
};
