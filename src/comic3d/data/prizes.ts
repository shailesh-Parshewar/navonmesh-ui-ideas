export interface PrizeTier {
  id: string
  rank: string
  title: string
  amount: string
  perks: string
  badge: string
  accent: '#F4B942' | '#E63946' | '#00A8E8'
  elevation: 'high' | 'mid' | 'base'
}

export const PRIZES_DATA = {
  totalPool: '₹3,00,000',
  headline: 'ISSUE #2027 PRIZE VAULT',
  tiers: [
    {
      id: 'grand-prize',
      rank: '01 // GRAND CHAMPION',
      title: 'GRAND PRIZE',
      amount: '₹1,25,000',
      perks: 'Cash award + cloud credits + fast-track incubation interviews + custom trophy.',
      badge: 'ULTIMATE EDITION',
      accent: '#E63946',
      elevation: 'high',
    },
    {
      id: 'runner-up',
      rank: '02 // FIRST RUNNER-UP',
      title: 'RUNNER-UP',
      amount: '₹75,000',
      perks: 'Cash award + hardware dev kits + mentorship hours with industry leads.',
      badge: 'SILVER FOIL',
      accent: '#00A8E8',
      elevation: 'mid',
    },
    {
      id: 'track-bounties',
      rank: '03 // SPECIALIST AWARDS',
      title: 'TRACK BOUNTIES',
      amount: '₹1,00,000',
      perks: '₹25,000 awarded to the #1 standout build in each of the 4 official tracks.',
      badge: '4X TRACK WINS',
      accent: '#F4B942',
      elevation: 'base',
    },
  ] as PrizeTier[],
}
