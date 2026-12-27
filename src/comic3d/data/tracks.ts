export type TrackCategory = 'ALL' | 'AI/ML' | 'FINTECH' | 'OPEN' | 'HEALTH'

export interface TrackItem {
  id: string
  code: string
  category: Exclude<TrackCategory, 'ALL'>
  title: string
  tagline: string
  accent: '#E63946' | '#00A8E8' | '#F4B942'
  problemFocus: string
  deliverables: string[]
  teamRules: string
}

export const TRACK_FILTERS: TrackCategory[] = ['ALL', 'AI/ML', 'FINTECH', 'OPEN', 'HEALTH']

export const TRACKS_DATA: TrackItem[] = [
  {
    id: 'ai-ml',
    code: 'TRK-01',
    category: 'AI/ML',
    title: 'NEURAL OVERDRIVE',
    tagline: 'Autonomous agents, multimodal workflows & edge intelligence.',
    accent: '#00A8E8',
    problemFocus:
      'Build applied AI systems that solve real campus, civic, or developer bottlenecks with verifiable accuracy, low latency, and transparent reasoning.',
    deliverables: [
      'Working inference demo or agent pipeline',
      'Evaluation metrics or benchmark trace',
      'Open source repo + 3-min live pitch',
    ],
    teamRules: '2–4 builders • Pre-trained open weights allowed • No pre-built solutions.',
  },
  {
    id: 'fintech',
    code: 'TRK-02',
    category: 'FINTECH',
    title: 'LEDGER STRIKE',
    tagline: 'Micro-payments, fraud shields & inclusive student finance.',
    accent: '#F4B942',
    problemFocus:
      'Design transparent payment rails, UPI-native tools, or real-time risk engines that make financial access faster, safer, and legible for everyday users.',
    deliverables: [
      'Interactive sandboxed transaction flow',
      'Clear threat model or compliance notes',
      'API/contract documentation',
    ],
    teamRules: '2–4 builders • Mock bank/UPI sandboxes permitted • Fresh commits only.',
  },
  {
    id: 'health',
    code: 'TRK-03',
    category: 'HEALTH',
    title: 'PULSE GUARD',
    tagline: 'Accessible triage, assistive tech & rural diagnostics.',
    accent: '#E63946',
    problemFocus:
      'Create human-centered health tools—from offline-first symptom triage to wearable telemetry—built for low-connectivity clinics and everyday care.',
    deliverables: [
      'Functional prototype with patient/clinician UI',
      'Privacy & safety boundary notes',
      'Dataset or clinical workflow citation',
    ],
    teamRules: '2–4 builders • Synthetic/public datasets only • No real PII.',
  },
  {
    id: 'open',
    code: 'TRK-04',
    category: 'OPEN',
    title: 'WILDCARD ORIGINS',
    tagline: 'DevTools, hardware hacks, climate & weird creative tech.',
    accent: '#00A8E8',
    problemFocus:
      'No box can hold your idea? Ship a bold developer tool, interactive WebGL utility, sustainability monitor, or hardware-software hybrid.',
    deliverables: [
      'Live runnable build or hardware demo',
      'Architecture diagram in README',
      'Clear problem-to-solution story',
    ],
    teamRules: '1–4 builders • Open hardware & OSS libraries welcome.',
  },
]
