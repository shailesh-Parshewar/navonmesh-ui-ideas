export const MINECRAFT_DATA = {
  title: 'NAVONMESH',
  tagline: 'A 24-HOUR COLLEGE HACKATHON ADVENTURE',
  milestones: {
    regOpen: {
      date: 'JANUARY 1',
      headline: 'REGISTRATION OPEN',
      detail: 'Squads assemble in the Overworld. Portal opens for team submissions.',
    },
    regClose: {
      date: 'JANUARY 27',
      headline: 'REGISTRATION CLOSED',
      detail: 'Portal seals. Shortlisting begins for the Nether trials.',
    },
    screening: {
      date: 'FIRST HALF OF FEBRUARY (TBC)',
      headline: 'SCREENING RESULTS',
      subhead: 'PARTICIPATING TEAMS ANNOUNCED',
      detail: 'Selected teams advance through the Stronghold toward the Final Challenge.',
    },
    hackathonDay: {
      date: 'FEBRUARY 27',
      headline: 'THE FINAL BATTLE',
      subhead: '24 HOURS. ONE FINAL CHALLENGE.',
      detail: 'Face the 24-hour sprint in The End and ship your winning prototype.',
    },
  },
  categories: [
    { id: '01', name: 'Healthcare' },
    { id: '02', name: 'Sustainability' },
    { id: '03', name: 'FinTech' },
    { id: '04', name: 'Industrial automation' },
    { id: '05', name: 'AgriTech' },
    { id: '06', name: 'Bonus track' },
  ],
  reward: {
    headline: 'SURVIVE THE END.',
    subhead: 'CLAIM THE REWARD.',
    firstPrize: '₹85,000',
    totalPool: '₹1,75,000',
  },
  contact: {
    email: 'hello@navonmesh.dev',
    registrationUrl: '#register',
    venue: 'Campus Innovation Arena',
  },
  stages: [
    { id: 'overworld', label: '01 Overworld', progress: 0.0 },
    { id: 'nether-open', label: '02 Reg Open', progress: 0.18 },
    { id: 'nether-close', label: '03 Reg Close', progress: 0.34 },
    { id: 'bastion', label: '04 Categories', progress: 0.48 },
    { id: 'screening', label: '05 Screening', progress: 0.62 },
    { id: 'stronghold', label: '06 Stronghold', progress: 0.75 },
    { id: 'end-battle', label: '07 The End', progress: 0.86 },
    { id: 'reward', label: '08 Reward', progress: 0.96 },
  ],
} as const
