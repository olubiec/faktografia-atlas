// Stałe linki strony startowej do stron statycznych (docs/SEO.md D20): rankingi, zestawienia i województwa.
// Bez nich `/` nie prowadziła do żadnej z tych stron, więc Google i AI nie widziały, co jest najważniejsze.
// Te same adresy są w zapasowej treści index.html (bez JS); zgodność i istnienie adresów pilnuje test.

export interface SiteLink { to: string; label: string }
export interface SiteLinkGroup { id: string; title: string; links: readonly SiteLink[] }

const ranking = (slug: string, label: string): SiteLink => ({ to: `/ranking/${slug}/wojewodztwa`, label });
const voivodeship = (slug: string, label: string): SiteLink => ({ to: `/wojewodztwo/${slug}`, label });

export const SITE_LINK_GROUPS: readonly SiteLinkGroup[] = [
  {
    id: 'rankingi',
    title: 'Rankingi województw',
    links: [
      ranking('przecietna-powierzchnia-uzytkowa-1-mieszkania', 'Powierzchnia mieszkania'),
      ranking('przecietna-pow-uzytkowa-mieszkania-na-osobe', 'Metraż mieszkania na osobę'),
      ranking('ludnosc-ogolem', 'Liczba mieszkańców'),
      ranking('stopa-bezrobocia-rejestrowanego', 'Bezrobocie'),
      ranking('przecietne-wynagrodzenie-brutto', 'Średnie wynagrodzenie'),
      ranking('lesistosc', 'Lesistość'),
      { to: '/ranking', label: 'Wszystkie rankingi' },
    ],
  },
  {
    id: 'zestawienia',
    title: 'Zestawienia',
    links: [
      { to: '/zestawienie/powiaty-z-najwyzszymi-zarobkami', label: 'Powiaty z najwyższymi zarobkami' },
      { to: '/zestawienie/powiaty-z-najwyzszym-bezrobociem', label: 'Powiaty z najwyższym bezrobociem' },
      { to: '/zestawienie/wyludniajace-sie-powiaty', label: 'Wyludniające się powiaty' },
      { to: '/zestawienie/najszybciej-rosnace-powiaty', label: 'Najszybciej rosnące powiaty' },
      { to: '/zestawienia', label: 'Wszystkie zestawienia' },
    ],
  },
  {
    id: 'wojewodztwa',
    title: 'Województwa',
    links: [
      voivodeship('dolnoslaskie', 'dolnośląskie'),
      voivodeship('kujawsko-pomorskie', 'kujawsko-pomorskie'),
      voivodeship('lubelskie', 'lubelskie'),
      voivodeship('lubuskie', 'lubuskie'),
      voivodeship('lodzkie', 'łódzkie'),
      voivodeship('malopolskie', 'małopolskie'),
      voivodeship('mazowieckie', 'mazowieckie'),
      voivodeship('opolskie', 'opolskie'),
      voivodeship('podkarpackie', 'podkarpackie'),
      voivodeship('podlaskie', 'podlaskie'),
      voivodeship('pomorskie', 'pomorskie'),
      voivodeship('slaskie', 'śląskie'),
      voivodeship('swietokrzyskie', 'świętokrzyskie'),
      voivodeship('warminsko-mazurskie', 'warmińsko-mazurskie'),
      voivodeship('wielkopolskie', 'wielkopolskie'),
      voivodeship('zachodniopomorskie', 'zachodniopomorskie'),
      { to: '/miejsca', label: 'Powiaty i miasta' },
    ],
  },
];
