export type Milestone = {
  id: string
  date: string
  title: string
  description?: string
  position: number // world X coordinate in vw units (0..420)
}

export type Prize = {
  id: string
  title: string
  amount?: string
  description?: string
}

export type ProblemStatement = {
  id: string
  title: string
  category: string
  description: string
  detailsUrl?: string
}

export const PLATFORMER_DATA = {
  brand: 'NAVONMESH',
  subtitle: '24-HOUR COLLEGE HACKATHON',
  openingHint: 'SCROLL DOWN TO ADVANCE THROUGH THE LEVEL',
  milestones: [
    {
      id: 'm1',
      date: 'JANUARY 1',
      title: 'REGISTRATIONS OPEN',
      description: 'Form your squad and enter the starting zone.',
      position: 82,
    },
    {
      id: 'm2',
      date: 'JANUARY 27',
      title: 'REGISTRATIONS CLOSE',
      description: 'Final call for team submissions before screening.',
      position: 140,
    },
    {
      id: 'm3',
      date: 'FIRST HALF OF FEBRUARY',
      title: 'SCREENING RESULTS',
      description: 'Participating teams announcement (exact date to be confirmed).',
      position: 198,
    },
  ] as Milestone[],
  prizePool: {
    total: '₹1,75,000',
    headline: 'PRIZE POOL UNLOCKED',
    prizes: [
      {
        id: 'p1',
        title: 'FIRST PRIZE',
        amount: '₹85,000',
        description: 'Grand winner award + mentorship & cloud credits.',
      },
      {
        id: 'p2',
        title: 'RUNNER-UP & TRACKS',
        amount: '₹90,000',
        description: 'Distributed across finalist runners-up and standout track builds.',
      },
    ] as Prize[],
  },
  problemStatements: [
    {
      id: 'ps-1',
      title: 'Healthcare',
      category: 'DOMAIN 01',
      description: 'Accessible triage, diagnostics, and patient-care workflows.',
    },
    {
      id: 'ps-2',
      title: 'Sustainability',
      category: 'DOMAIN 02',
      description: 'Clean energy tracking, waste reduction, and climate tooling.',
    },
    {
      id: 'ps-3',
      title: 'FinTech',
      category: 'DOMAIN 03',
      description: 'Inclusive payments, fraud detection, and financial literacy.',
    },
    {
      id: 'ps-4',
      title: 'Industrial automation',
      category: 'DOMAIN 04',
      description: 'Smart sensors, predictive maintenance, and workflow robotics.',
    },
    {
      id: 'ps-5',
      title: 'AgriTech',
      category: 'DOMAIN 05',
      description: 'Precision farming, crop health, and supply-chain resilience.',
    },
    {
      id: 'ps-6',
      title: 'Bonus track',
      category: 'DOMAIN 06',
      description: 'Open innovation for bold wildcards and developer tools.',
    },
  ] as ProblemStatement[],
}
