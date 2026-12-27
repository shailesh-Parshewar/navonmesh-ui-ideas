export interface TimelineStage {
  id: string
  step: string
  title: string
  date: string
  narratorBox: string
  detail: string
  accent: '#F4B942' | '#E63946' | '#00A8E8'
}

export const TIMELINE_DATA: TimelineStage[] = [
  {
    id: 'registration',
    step: '01',
    title: 'REGISTRATION',
    date: 'JAN 10 — FEB 05',
    narratorBox: 'MEANWHILE, SQUADS ASSEMBLE...',
    detail: 'Form a team of 2–4 builders and lock in your track preference at ₹0 entry.',
    accent: '#F4B942',
  },
  {
    id: 'idea-lock',
    step: '02',
    title: 'IDEA LOCK',
    date: 'FEB 12',
    narratorBox: 'THE BLUEPRINT IS SEALED!',
    detail: 'Submit your 1-page problem brief & architecture sketch for shortlisting.',
    accent: '#00A8E8',
  },
  {
    id: 'build-36h',
    step: '03',
    title: '36H BUILD',
    date: 'FEB 26 — FEB 27',
    narratorBox: 'THIRTY-SIX HOURS ON THE CLOCK!',
    detail: 'Check into the Pune arena, meet mentors at midnight, and ship from scratch.',
    accent: '#E63946',
  },
  {
    id: 'demo-day',
    step: '04',
    title: 'DEMO DAY',
    date: 'FEB 28 • MORNING',
    narratorBox: 'CODE MEETS THE JURY!',
    detail: 'Live table demos and rapid-fire technical judging across all four tracks.',
    accent: '#00A8E8',
  },
  {
    id: 'finale',
    step: '05',
    title: 'FINALE',
    date: 'FEB 28 • EVENING',
    narratorBox: 'CHAMPIONS CLAIM THE LOOT!',
    detail: 'Top finalists pitch on the main stage before the grand prize reveal.',
    accent: '#F4B942',
  },
]
