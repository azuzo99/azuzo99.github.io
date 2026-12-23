// Polish copy for home.ts.
//
// NOT WIRED YET: nothing imports this file. See SALES_PAGE_DESIGN.md.
import { fandom } from '../work';
import type { Fact, FaqItem, ProcessStep } from '../home';

export const homeMeta = {
  title: 'Adam Zuzo - konsultant Data & AI | Poznań, Warszawa, zdalnie',
  // under 155 characters
  description:
    'Niezależny konsultant danych i AI. Aplikacje i automatyzacje dla małych firm, konsulting platform danych i kosztów AWS, szkolenia z AWS i Claude.',
};

export const facts = {
  ariaLabel: 'Dowody w skrócie',
  items: [
    // the number is read from the Fandom case; only the unit and the label are translated
    { value: fandom.metrics[0].value.replace('.', ',').replace('/day', '/dzień'), label: 'surowych logów reklamowych na produkcji w Fandomie' },
    { value: 'Płacący klient', label: 'MovePhysiQ - zbudowane samodzielnie, od początku do końca' },
    { value: '2x certyfikat AWS', label: 'Solutions Architect + Data Analytics Specialty' },
    { value: '2 społeczności', label: 'współprowadzę: Claude Community Poznan, AWS Poznan & Poland' },
  ] as Fact[],
};

export const workCta = {
  title: 'Chcesz coś podobnego?',
  text: 'Opowiedz mi, co chcesz naprawić. 45 minut, za darmo, a wyjdziesz z następnym krokiem na piśmie - niezależnie od tego, czy mnie zatrudnisz.',
  secondary: 'Albo opisz mi problem w 2 minuty',
};

export const processSection = {
  num: '(03)',
  heading: 'Jak pracuję.',
  lead: 'Te same cztery kroki dla aplikacji, projektu konsultingowego i warsztatu.',
  steps: [
    {
      title: 'Darmowa rozmowa, 45 min',
      text: 'Opisujesz problem. Mówię, od czego bym zaczął - albo że nie jestem do tego właściwą osobą.',
    },
    {
      title: 'Zakres na piśmie',
      text: 'Co zostanie zrobione, czego potrzebuję od Ciebie, czego zakres nie obejmuje i kiedy kończymy - na piśmie, zanim cokolwiek ruszy.',
    },
    {
      title: 'Praca, którą widać',
      text: 'Działająca wersja co dwa tygodnie, raport z wnioskami albo warsztat na Twoim stacku - zależnie od oferty.',
    },
    {
      title: 'Przekazanie',
      text: 'Kod, konta, dokumenty i nagrania są Twoje. Bez uzależnienia od dostawcy, bez obowiązkowego abonamentu.',
    },
  ] as ProcessStep[],
  endsLabel: 'JAK TO SIĘ KOŃCZY',
  ends: 'Każda współpraca ma zakres i datę końca na piśmie, zanim się zacznie.',
};

export const faqSection = {
  num: '(07)',
  heading: 'Zanim się umówisz.',
  lead: 'Pytania, które najczęściej słyszę przed pierwszą rozmową.',
  items: [
    {
      q: 'Ile to kosztuje?',
      a: 'Nie publikuję cennika, bo o koszcie decyduje zakres. Ustalamy go na darmowej rozmowie. Potem dostajesz ofertę na piśmie - co zostanie zrobione, czego potrzebuję od Ciebie i kiedy kończymy - i decydujesz, mając ją przed sobą.',
    },
    {
      q: 'Jak wygląda darmowa 45-minutowa rozmowa?',
      a: 'Bez slajdów. Przynosisz pomysł albo problem - aplikację dla firmy, wolny pipeline, przerażający rachunek za AWS, zespół do przeszkolenia - i wychodzisz z następnym krokiem na piśmie, niezależnie od tego, czy mnie zatrudnisz.',
    },
    {
      q: 'Czy będę potem od Ciebie zależny?',
      a: 'Nie. Aplikację przekazuję razem z kodem, kontami i omówieniem. Konsulting kończy się pisemnym planem, który Twój zespół wykona sam. Materiały szkoleniowe i nagrania zostają u Ciebie.',
    },
    {
      q: 'Czy bierzesz każdy projekt?',
      a: 'Nie. Prowadzę niewiele projektów jednocześnie. Jeśli nie będę w stanie poświęcić Ci czasu albo oprogramowanie nie jest rozwiązaniem, powiem to na rozmowie i wskażę kogoś, kto pomoże.',
    },
    {
      q: 'Gdzie pracujesz i w jakim języku rozmawiamy?',
      a: 'Poznań i Warszawa, także zdalnie. Rozmowa wstępna może być po polsku albo po angielsku.',
    },
    {
      q: 'Nie chcę jeszcze rozmawiać. Jest inna droga?',
      a: 'Tak. Opisz mi problem w krótkim formularzu - zajmuje to około dwóch minut, a ja odpowiadam na każde zgłoszenie w ciągu dwóch dni roboczych.',
    },
  ] as FaqItem[],
};
