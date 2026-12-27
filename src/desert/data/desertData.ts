export interface DesertMilestone {
  code: string
  date: string
  title: string
  brief: string
}

export interface DesertCategory {
  id: string
  code: string
  title: string
  summary: string
  statements: {
    code: string
    title: string
    detail: string
  }[]
}

export const DESERT_DATA = {
  title: 'NAVONMESH',
  tagline: 'SURVIVE THE DESERT.',
  coordinates: 'ARRAKIS SECTOR • 24H EXPEDITION',
  call: {
    code: 'STAGE 02 // THE CALL',
    heading: 'Enter the Trial',
    description:
      'Navonmesh is a 24-hour college hackathon where teams of 2–4 builders cross uncharted technical terrain—architecting working software and hardware prototypes under pressure.',
    eligibility: 'Open to all college students across years & branches (2–4 members per squad).',
    expectation: '24 hours of uninterrupted building, mentor checkpoints, and live jury evaluation.',
  },
  milestones: [
    {
      code: 'PHASE 01',
      date: 'JANUARY 1',
      title: 'Registrations Open',
      brief: 'Expedition channels unlock. Assemble your squad of 2–4 and select a mission track.',
    },
    {
      code: 'PHASE 02',
      date: 'JANUARY 27',
      title: 'Registration Closes',
      brief: 'Final manifest lock. Submit your team roster and initial proposal.',
    },
    {
      code: 'PHASE 03',
      date: 'FIRST HALF OF FEBRUARY',
      title: 'Screening & Participating Teams',
      brief: 'Council review concludes. Selected squads receive clearance for the 24H sector.',
    },
    {
      code: 'PHASE 04',
      date: 'FEBRUARY 27',
      title: 'Hackathon Day',
      brief: '24-hour survival sprint begins. Build, endure, and present before the jury.',
    },
  ] satisfies DesertMilestone[],
  categories: [
    {
      id: 'healthcare',
      code: 'TRK-01',
      title: 'Healthcare',
      summary: 'Diagnostics, patient care & rural health access.',
      statements: [
        {
          code: 'HC-01',
          title: 'Offline Triage Assistant',
          detail: 'Low-bandwidth symptom screening and regional-language intake for primary clinics.',
        },
        {
          code: 'HC-02',
          title: 'Medication Adherence System',
          detail: 'Voice/SMS prescription scanner and reminder cadence for elderly patients.',
        },
      ],
    },
    {
      id: 'sustainability',
      code: 'TRK-02',
      title: 'Sustainability',
      summary: 'Clean energy, waste reduction & climate resilience.',
      statements: [
        {
          code: 'SU-01',
          title: 'Zero-Waste Campus Tracker',
          detail: 'Real-time food surplus forecasting and redistribution for hostel dining halls.',
        },
        {
          code: 'SU-02',
          title: 'Smart Water Leak Monitor',
          detail: 'Anomaly detection and usage telemetry for campus water distribution.',
        },
      ],
    },
    {
      id: 'fintech',
      code: 'TRK-03',
      title: 'FinTech',
      summary: 'Micro-payments, verification & financial trust.',
      statements: [
        {
          code: 'FT-01',
          title: 'Student Club Treasury',
          detail: 'Transparent expense approval and sponsor-grant auditing for student chapters.',
        },
        {
          code: 'FT-02',
          title: 'Phishing & Scam Shield',
          detail: 'Lightweight verifier for suspicious internship offers and cloned payment links.',
        },
      ],
    },
    {
      id: 'industrial',
      code: 'TRK-04',
      title: 'Industrial automation',
      summary: 'Predictive maintenance, robotics & smart factories.',
      statements: [
        {
          code: 'IA-01',
          title: 'Predictive Machine Health',
          detail: 'Sensor-driven fault prediction and maintenance scheduling for workshop equipment.',
        },
        {
          code: 'IA-02',
          title: 'Warehouse Vision Inspector',
          detail: 'Automated defect and barcode verification for assembly-line sorting.',
        },
      ],
    },
    {
      id: 'agritech',
      code: 'TRK-05',
      title: 'AgriTech',
      summary: 'Crop health, precision irrigation & mandi logistics.',
      statements: [
        {
          code: 'AG-01',
          title: 'Crop Disease Detector',
          detail: 'On-device leaf photo diagnosis with localized treatment guidance for farmers.',
        },
        {
          code: 'AG-02',
          title: 'Soil & Irrigation Advisor',
          detail: 'Weather-aware watering schedule optimizer for small-scale farms.',
        },
      ],
    },
    {
      id: 'bonus',
      code: 'TRK-06',
      title: 'Bonus track',
      summary: 'Wildcard open innovation & creative 24H builds.',
      statements: [
        {
          code: 'BT-01',
          title: 'Open Innovation Wildcard',
          detail: 'Pitch your own original problem statement and ship a working prototype in 24 hours.',
        },
      ],
    },
  ] satisfies DesertCategory[],
  reward: {
    firstPrize: '₹85,000',
    totalPool: '₹1,75,000',
    tiers: [
      { label: 'Second Place', amount: '₹50,000' },
      { label: 'Third Place', amount: '₹25,000' },
      { label: 'Track Specials', amount: '₹15,000' },
    ],
  },
  contact: {
    team: 'Navonmesh Organizing Committee',
    email: 'navonmesh.hackathon@college.edu',
    socials: [
      { label: 'Instagram', href: '#instagram' },
      { label: 'Discord', href: '#discord' },
      { label: 'GitHub', href: '#github' },
    ],
  },
}
