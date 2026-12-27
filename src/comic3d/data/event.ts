export interface PageMeta {
  id: number
  key: 'cover' | 'tracks' | 'timeline' | 'prizes' | 'faq'
  label: string
  spreadTitle: string
  pageCode: string
}

export const COMIC_PAGES: PageMeta[] = [
  { id: 0, key: 'cover', label: 'Cover', spreadTitle: 'NAVONMESH 2027', pageCode: 'COVER' },
  { id: 1, key: 'tracks', label: 'Tracks', spreadTitle: 'THE TRACKS', pageCode: 'PG 01 / 04' },
  { id: 2, key: 'timeline', label: 'Timeline', spreadTitle: 'THE SAGA', pageCode: 'PG 02 / 04' },
  { id: 3, key: 'prizes', label: 'Prizes', spreadTitle: 'THE LOOT', pageCode: 'PG 03 / 04' },
  { id: 4, key: 'faq', label: 'FAQ', spreadTitle: 'ALLIES & FAQ', pageCode: 'PG 04 / 04' },
]

export const EVENT_DATA = {
  brand: 'NAVONMESH',
  issueTag: 'NAVONMESH // #2027',
  issueNumber: 'ISSUE #2027',
  editionStamp: '₹0 ENTRY • PUNE • 2027',
  masthead: 'NAVONMESH 2027',
  subtitle: 'THE 36-HOUR GRAPHIC HACKATHON CHRONICLE',
  coverCaption:
    'Four tracks. Thirty-six relentless hours. One flagship college hackathon where builders turn raw code into mythic prototypes.',
  registerUrl: '#register',
  venue: 'Main Auditorium & Innovation Arena, Pune',
  dates: 'Spring 2027 • 36H Non-Stop Build',
  email: 'hello@navonmesh2027.dev',
  socials: [
    { label: 'GitHub', href: '#github' },
    { label: 'X / Twitter', href: '#twitter' },
    { label: 'Discord', href: '#discord' },
    { label: 'Instagram', href: '#instagram' },
  ],
  legalLinks: [
    { label: 'Code of Conduct', href: '#conduct' },
    { label: 'Hacker Guide', href: '#guide' },
  ],
} as const
