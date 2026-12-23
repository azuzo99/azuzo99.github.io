// Polish copy for landing.ts (service pages under /pl/).
//
// NOT WIRED YET: nothing imports this file. See SALES_PAGE_DESIGN.md.
import type { Landing } from '../landing';
import type { ServiceSlug } from '../routes';

export const landing: Record<ServiceSlug, Landing> = {
  apps: {
    metaTitle: 'Aplikacje i automatyzacje dla małych firm | Adam Zuzo',
    metaDescription:
      'Aplikacje szyte na miarę, panele klienta i automatyzacje AI dla małych firm. Stały zakres, działająca wersja co dwa tygodnie, pełne przekazanie.',
    pains: [
      'Dane klientów żyją w arkuszach, notatkach i wątkach wiadomości.',
      'Rezerwacje, przypomnienia i follow-upy zależą od tego, czy o nich pamiętasz.',
      'Płacisz za kilka narzędzi, które ze sobą nie rozmawiają.',
      'Gotowa aplikacja prawie pasuje - a brakujący kawałek to cały Twój proces.',
    ],
    proofHeading: 'Zbudowane dla płacącego klienta.',
    faq: [
      {
        q: 'Ile to kosztuje?',
        a: 'Nie publikuję cennika, bo o koszcie decyduje zakres. Po darmowej rozmowie w ciągu 3 dni roboczych dostajesz ofertę ze stałym zakresem: co powstanie, czego potrzebuję od Ciebie i czego zakres nie obejmuje. Decydujesz, mając ją przed sobą.',
      },
      {
        q: 'Kto jest właścicielem aplikacji?',
        a: 'Ty. Przy przekazaniu dostajesz kod, konta i 30-minutowe omówienie. Bez uzależnienia od dostawcy, bez obowiązkowego abonamentu.',
      },
      {
        q: 'Ile to trwa?',
        a: 'Większość tego, co buduję dla małych firm, to jedna aplikacja, jedna automatyzacja albo jeden proces rezerwacji - kilka tygodni, a nie kilka kwartałów. Działającą wersję widzisz co dwa tygodnie, a nie dopiero na końcu.',
      },
      {
        q: 'A jeśli oprogramowanie nie jest rozwiązaniem?',
        a: 'To powiem Ci to na darmowej rozmowie. Najpierw ustalamy, na czym polega problem, dopiero potem cokolwiek budujemy.',
      },
    ],
  },
  consulting: {
    metaTitle: 'Konsulting danych i kosztów AWS z datą końca | Adam Zuzo',
    metaDescription:
      'Seniorska inżynieria danych dla firm i zespołów danych: dane reklamowe i przychodowe, koszty AWS, wdrożenia AI. Zakres i data końca na piśmie.',
    pains: [
      'Rachunek za chmurę rośnie i nikt nie umie wskazać, który workload za to odpowiada.',
      'Liczby o przychodach i reklamach różnią się w zależności od tego, kogo zapytasz.',
      'Migracja albo przebudowa platformy utknęła w połowie.',
      'Zespół chce agentów i baz wiedzy, ale dane nie są na to gotowe.',
    ],
    proofHeading: 'Sprawdzone na produkcji.',
    faq: [
      {
        q: 'Jak się rozliczamy?',
        a: 'Jako projekt o stałej długości albo w stawce dziennej - w niepełnym wymiarze i zdalnie, ustalone z góry. Zakres na piśmie określa pytanie, na które odpowiem, potrzebne dostępy, rezultat i datę końca.',
      },
      {
        q: 'Co dostajemy na koniec?',
        a: 'Pisemny raport z wnioskami i plan z priorytetami, który Twój zespół wykona sam - bez uzależnienia ode mnie.',
      },
      {
        q: 'Od czego zaczynasz?',
        a: 'Od darmowej 45-minutowej rozmowy: opisujesz stack i problem, a ja mówię, od czego bym zaczął. Zakres na piśmie dostajesz w ciągu 3 dni roboczych.',
      },
      {
        q: 'Czy możemy zobaczyć, jak myślisz, zanim porozmawiamy?',
        a: 'Tak. Moje 51-minutowe wystąpienie o DataOps i kosztach pokazuje, którędy uciekają pieniądze w systemach danych na AWS i które decyzje architektoniczne realnie zmieniają rachunek. Tak wygląda współpraca konsultingowa - za darmo. Nagranie jest na stronie głównej.',
      },
    ],
  },
  training: {
    metaTitle: 'Szkolenia z AWS i Claude na Twoim stacku | Adam Zuzo',
    metaDescription:
      'Warsztaty dla zespołów inżynierskich i mentoring 1:1 dla inżynierów danych - na Twoim stacku i Twoich danych, od osoby, która wdraża to na produkcji.',
    pains: [
      'Zespół widział już dema, ale nic nie trafiło na produkcję.',
      'Ogólne kursy nie pasują do Waszego stacku ani danych.',
      'Inżynier danych w zespole chce się rozwijać, a nie ma seniora, od którego mógłby się uczyć.',
      'Zbliża się certyfikacja albo rozmowa architektoniczna.',
    ],
    proofHeading: 'Uczę tego, co wdrażam.',
    faq: [
      {
        q: 'Jak wygląda format?',
        a: 'Warsztaty trwają pół dnia. Mentoring 1:1 to stały pakiet sesji, ustalony z góry, który kończy się w określonym dniu - przedłużasz tylko wtedy, gdy chcesz.',
      },
      {
        q: 'Co zostaje u nas po szkoleniu?',
        a: 'Ćwiczenia, notatki i nagrania.',
      },
      {
        q: 'Jakie tematy obejmujesz?',
        a: 'Warsztaty AWS i Claude dla zespołów inżynierskich, mentoring 1:1 dla inżynierów danych oraz karierę, architekturę i przygotowanie do certyfikacji. Na darmowej rozmowie ustalamy, co Ty albo Twój zespół macie umieć po szkoleniu.',
      },
      {
        q: 'Dlaczego mam się uczyć od Ciebie?',
        a: 'Bo uczę tego, co wdrażam na produkcji. Prowadziłem 18-osobowy zespół akademii, mentoruję inżynierów w Fandomie, występuję na SysOps/DevOps Polska i AWS Community Day i współprowadzę dwie społeczności technologiczne.',
      },
    ],
  },
};

export const landingUi = {
  back: 'Wszystkie usługi',
  proofLabel: 'DOWÓD',
  endsLabel: 'JAK TO SIĘ KOŃCZY',
  secondary: 'Nie chcesz jeszcze rozmawiać? Opisz mi problem w 2 minuty',
  pains: { num: '(01)', label: 'BRZMI ZNAJOMO?', heading: 'Co dostajesz.' },
  proof: { num: '(02)', seeAll: 'Zobacz wszystkie realizacje', featuresLabel: 'CO ROBI' },
  process: { num: '(03)', heading: 'Jak to działa.', cta: 'Zacznij od kroku 01' },
  faq: { num: '(04)', heading: 'Zanim się umówisz.' },
  others: { label: 'INNE SPOSOBY WSPÓŁPRACY', open: 'Zobacz ofertę' },
  contactNum: '(05)',
};

export const landingLabels = {
  top: 'Oferta',
  what: 'Co dostajesz',
  proof: 'Dowody',
  process: 'Proces',
  faq: 'FAQ',
  contact: 'Kontakt',
};
