export interface SponsorAd {
  id: string
  name: string
  tier: string
  tagline: string
  accent: '#F4B942' | '#E63946' | '#00A8E8'
}

export const SPONSORS_DATA: SponsorAd[] = [
  {
    id: 'sp-1',
    name: 'KINETIC CLOUD',
    tier: 'TITLE ALLY',
    tagline: 'Instant GPU sandboxes for every team.',
    accent: '#00A8E8',
  },
  {
    id: 'sp-2',
    name: 'INKWELL DEV',
    tier: 'GOLD PARTNER',
    tagline: 'API observability & rapid deploy.',
    accent: '#F4B942',
  },
  {
    id: 'sp-3',
    name: 'PUNE FOUNDRY',
    tier: 'ARENA HOST',
    tagline: 'Hardware kits & late-night espresso.',
    accent: '#E63946',
  },
  {
    id: 'sp-4',
    name: 'BYTEGUILD',
    tier: 'COMMUNITY',
    tagline: 'Open-source mentorship & swag.',
    accent: '#00A8E8',
  },
]
