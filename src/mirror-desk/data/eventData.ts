export interface MilestoneData {
  id: string
  number: string
  title: string
  date: string
  subtitle: string
  markerType: 'rocket' | 'stamp' | 'envelope' | 'flag'
  position: [number, number, number]
  selectedTeams?: string[]
}

export interface ProblemCategory {
  id: string
  title: string
  tagline: string
  accent: string
  statements: {
    code: string
    title: string
    summary: string
  }[]
}

export const EVENT_DATA = {
  name: 'NAVONMESH',
  tagline: '24-Hour College Hackathon',
  prizePool: {
    total: '₹1,75,000',
    subtitle: 'Total Prize Pool',
    tiers: [
      { label: '1st Place', amount: '₹85,000' },
      { label: '2nd Place', amount: '₹50,000' },
      { label: '3rd Place', amount: '₹25,000' },
      { label: 'Track Specials', amount: '₹15,000' },
    ],
  },
  milestones: [
    {
      id: 'launch',
      number: '01',
      title: 'Hackathon Launch',
      date: '1 January',
      subtitle:
        'Problem statements, rules, and team registration portal go live. Start forming your squad of 2–4 builders.',
      markerType: 'rocket',
      position: [-4.6, 0.06, 2.35],
    },
    {
      id: 'registration-closes',
      number: '02',
      title: 'Registration Closes',
      date: '27 January',
      subtitle:
        'Final deadline to lock your team roster, select a problem track, and submit your initial idea brief.',
      markerType: 'stamp',
      position: [-1.45, 0.06, -0.35],
    },
    {
      id: 'screening-results',
      number: '03',
      title: 'Screening Results & Teams',
      date: 'First Half of February (TBA)',
      subtitle:
        'Shortlisted teams are announced after mentor screening. Selected team names will appear below once published.',
      markerType: 'envelope',
      position: [1.75, 0.06, 2.1],
      selectedTeams: [
        'Team ByteCraft (Results TBA)',
        'Team VoidLoop (Results TBA)',
        'Team PrismForge (Results TBA)',
        'More teams announced in Feb',
      ],
    },
    {
      id: 'hackathon-day',
      number: '04',
      title: 'Hackathon Day',
      date: '27 February',
      subtitle:
        '24 hours of non-stop building, mentor check-ins, midnight chai, and live jury demos on campus.',
      markerType: 'flag',
      position: [4.75, 0.06, -0.55],
    },
  ] satisfies MilestoneData[],
  categories: [
    {
      id: 'healthcare',
      title: 'Healthcare',
      tagline: 'Diagnostics, patient care & rural health access',
      accent: '#F97316',
      statements: [
        {
          code: 'HC-01',
          title: 'Offline Triage Assistant',
          summary:
            'Low-bandwidth symptom screening and regional-language intake tool for primary health centers.',
        },
        {
          code: 'HC-02',
          title: 'Medication Adherence Tracker',
          summary:
            'Simple voice/SMS reminder and prescription scanner for elderly patients.',
        },
      ],
    },
    {
      id: 'sustainability',
      title: 'Sustainability',
      tagline: 'Clean energy, waste reduction & climate action',
      accent: '#FB923C',
      statements: [
        {
          code: 'SU-01',
          title: 'Zero-Waste Campus Tracker',
          summary:
            'Real-time food surplus forecasting and redistribution dashboard for hostel dining halls.',
        },
        {
          code: 'SU-02',
          title: 'Smart Water Leak Monitor',
          summary:
            'Anomaly detection and usage analytics for campus water distribution.',
        },
      ],
    },
    {
      id: 'fintech',
      title: 'FinTech',
      tagline: 'Micro-payments, verification & financial inclusion',
      accent: '#F59E0B',
      statements: [
        {
          code: 'FT-01',
          title: 'Student Club Treasury',
          summary:
            'Transparent expense approval, receipt auditing, and sponsor-grant tracking for student chapters.',
        },
        {
          code: 'FT-02',
          title: 'Phishing & Scam Shield',
          summary:
            'Lightweight checker for suspicious internship offers and cloned payment links.',
        },
      ],
    },
    {
      id: 'industrial-automation',
      title: 'Industrial Automation',
      tagline: 'Predictive maintenance, robotics & smart factories',
      accent: '#EA580C',
      statements: [
        {
          code: 'IA-01',
          title: 'Predictive Machine Health',
          summary:
            'Sensor-driven fault prediction and maintenance scheduling for workshop equipment.',
        },
        {
          code: 'IA-02',
          title: 'Warehouse Vision Inspector',
          summary:
            'Automated defect and barcode verification for assembly-line sorting.',
        },
      ],
    },
    {
      id: 'agritech',
      title: 'AgriTech',
      tagline: 'Crop health, precision irrigation & mandi logistics',
      accent: '#D97706',
      statements: [
        {
          code: 'AG-01',
          title: 'Crop Disease Detector',
          summary:
            'On-device leaf photo diagnosis with localized treatment guidance for farmers.',
        },
        {
          code: 'AG-02',
          title: 'Soil & Irrigation Advisor',
          summary:
            'Weather-aware watering schedule optimizer for small-scale farms.',
        },
      ],
    },
    {
      id: 'bonus-track',
      title: 'Bonus Track',
      tagline: 'Wildcard open innovation & creative builds',
      accent: '#F59E0B',
      statements: [
        {
          code: 'BT-01',
          title: 'Open Innovation Wildcard',
          summary:
            'Pitch your own original problem statement and ship a working prototype in 24 hours.',
        },
      ],
    },
  ] satisfies ProblemCategory[],
  contact: {
    email: 'navonmesh.hackathon@college.edu',
    registrationUrl: '#register',
    socials: [
      { label: 'Instagram', href: '#instagram' },
      { label: 'Discord', href: '#discord' },
      { label: 'GitHub', href: '#github' },
    ],
  },
}
