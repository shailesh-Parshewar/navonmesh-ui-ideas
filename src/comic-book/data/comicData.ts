export interface ComicMilestone {
  id: string
  number: string
  date: string
  title: string
  caption: string
  callout: string
  type: 'rocket' | 'stamp' | 'envelope' | 'flag'
  bg: string
  tilt: string
}

export interface ComicCategory {
  id: string
  number: string
  title: string
  description: string
  burstWord: string
  accent: string
  statements: {
    code: string
    title: string
    detail: string
  }[]
}

export const COMIC_DATA = {
  title: 'NAVONMESH',
  issueTag: 'ISSUE #01 • 24H COLLEGE HACKATHON',
  heroCaption: '24 HOURS OF CODE, CHAOS & CREATION • FEB 27–28',
  heroSub: 'Squad up in teams of 2–4, tackle real-world tracks, and ship something unforgettable.',
  prizeAmount: 175000,
  prizeFormatted: '₹1,75,000',
  prizeNote: 'Total Prize Pool across Winner, Runner-Up & Track Specials!',
  about: {
    introCaption: 'CHAPTER 01: THE ORIGIN STORY',
    introBubble: 'WHAT IS NAVONMESH?',
    introText:
      'Navonmesh is a 24-hour college hackathon where student builders, designers, and problem-solvers turn bold ideas into working prototypes overnight.',
    purposeBubble: 'THE MISSION!',
    purposeText:
      'No endless slide decks—build real software or hardware with live mentor feedback, midnight fuel, and a jury of industry engineers.',
    whoCaption: 'WHO CAN ENTER?',
    whoText:
      'College students across all years & branches. Form a squad of 2 to 4 creators—coders, UI/UX designers, and hardware tinkerers welcome!',
    expectBubble: 'EXPECT 24H OF...',
    expectText:
      'Rapid prototyping, mentor checkpoints, surprise mini-challenges, and a shot at ₹1,75,000 in prizes.',
  },
  milestones: [
    {
      id: 'launch',
      number: '01',
      date: 'JANUARY 1',
      title: 'Registrations Open!',
      caption: 'Ignition sequence started. Form your 2–4 member squad and pick your track.',
      callout: 'BLAST OFF!',
      type: 'rocket',
      bg: '#FFD35A',
      tilt: '-rotate-1',
    },
    {
      id: 'close',
      number: '02',
      date: 'JANUARY 27',
      title: 'Registration Closes',
      caption: 'Last call! Lock your team roster and submit your initial idea brief.',
      callout: 'LOCKED IN!',
      type: 'stamp',
      bg: '#F47735',
      tilt: 'rotate-1',
    },
    {
      id: 'screening',
      number: '03',
      date: 'FIRST HALF OF FEBRUARY',
      title: 'Screening Results & Teams',
      caption: 'Judges review abstracts and unveil the shortlisted squads heading to the arena.',
      callout: 'YOU’RE IN!',
      type: 'envelope',
      bg: '#B79AE8',
      tilt: '-rotate-1',
    },
    {
      id: 'hackday',
      number: '04',
      date: 'FEBRUARY 27',
      title: 'Hackathon Day!',
      caption: '24 hours on the clock. Code, test, pitch, and cross the finish line.',
      callout: '24H GO!',
      type: 'flag',
      bg: '#FFF1D6',
      tilt: 'rotate-1',
    },
  ] satisfies ComicMilestone[],
  categories: [
    {
      id: 'healthcare',
      number: '01',
      title: 'Healthcare',
      description: 'Diagnostics, patient care & rural health access.',
      burstWord: 'HEAL!',
      accent: '#F47735',
      statements: [
        {
          code: 'HC-01',
          title: 'Offline Triage Assistant',
          detail: 'Low-bandwidth symptom screening and regional-language intake for primary clinics.',
        },
        {
          code: 'HC-02',
          title: 'Medication Adherence Buddy',
          detail: 'Voice/SMS prescription scanner and reminder system for elderly patients.',
        },
      ],
    },
    {
      id: 'sustainability',
      number: '02',
      title: 'Sustainability',
      description: 'Clean energy, waste reduction & climate action.',
      burstWord: 'GREEN!',
      accent: '#FFD35A',
      statements: [
        {
          code: 'SU-01',
          title: 'Zero-Waste Campus Tracker',
          detail: 'Real-time food surplus forecasting and redistribution for hostel dining halls.',
        },
        {
          code: 'SU-02',
          title: 'Smart Water Leak Monitor',
          detail: 'Anomaly detection and usage analytics for campus water distribution.',
        },
      ],
    },
    {
      id: 'fintech',
      number: '03',
      title: 'FinTech',
      description: 'Micro-payments, verification & financial inclusion.',
      burstWord: 'ZAP!',
      accent: '#B79AE8',
      statements: [
        {
          code: 'FT-01',
          title: 'Student Club Treasury',
          detail: 'Transparent expense approval and sponsor-grant tracking for student chapters.',
        },
        {
          code: 'FT-02',
          title: 'Phishing & Scam Shield',
          detail: 'Lightweight checker for suspicious internship offers and cloned payment links.',
        },
      ],
    },
    {
      id: 'industrial',
      number: '04',
      title: 'Industrial automation',
      description: 'Predictive maintenance, robotics & smart factories.',
      burstWord: 'CLANG!',
      accent: '#F47735',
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
      number: '05',
      title: 'AgriTech',
      description: 'Crop health, precision irrigation & mandi logistics.',
      burstWord: 'GROW!',
      accent: '#FFD35A',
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
      number: '06',
      title: 'Bonus track',
      description: 'Wildcard open innovation & creative 24H builds.',
      burstWord: 'BOOM!',
      accent: '#B79AE8',
      statements: [
        {
          code: 'BT-01',
          title: 'Open Innovation Wildcard',
          detail: 'Pitch your own original problem statement and ship a working prototype in 24 hours.',
        },
      ],
    },
  ] satisfies ComicCategory[],
  contact: {
    team: 'Navonmesh Organizing Committee',
    email: 'navonmesh.hackathon@college.edu',
    socials: [
      { label: 'Instagram', href: '#instagram' },
      { label: 'Discord', href: '#discord' },
      { label: 'GitHub', href: '#github' },
    ],
    registerHref: '#hero',
  },
}
