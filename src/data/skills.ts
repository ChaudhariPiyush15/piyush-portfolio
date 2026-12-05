import type { PlateId } from '@/data/projects'

// TODO: replace with real plate ids once confirmed

interface SkillEntryBase {
  readonly id: string
  readonly name: string
  readonly note: string
  readonly topPick?: boolean
}

export interface ProvenSkillEntry extends SkillEntryBase {
  readonly proofPending?: false
  /** Non-empty tuple enforced at compile time: no proof, no row. */
  readonly usedIn: readonly [PlateId, ...PlateId[]]
}

export interface PendingSkillEntry extends SkillEntryBase {
  readonly proofPending: true
  readonly usedIn: readonly []
}

export type SkillEntry = ProvenSkillEntry | PendingSkillEntry

export const SKILLS: readonly SkillEntry[] = [
  {
    id: 'skill-01',
    name: 'React.js',
    note: 'Modern, component-based web development',
    topPick: true,
    proofPending: true,
    usedIn: [],
  },
  {
    id: 'skill-02',
    name: 'JavaScript',
    note: 'Interactive web applications',
    proofPending: true,
    usedIn: [],
  },
  {
    id: 'skill-03',
    name: 'TypeScript',
    note: 'Type-safe and scalable applications',
    proofPending: true,
    usedIn: [],
  },
  {
    id: 'skill-04',
    name: 'Tailwind CSS',
    note: 'Responsive and modern UI styling',
    proofPending: true,
    usedIn: [],
  },
  {
    id: 'skill-05',
    name: 'C++',
    note: 'DSA and problem-solving',
    proofPending: true,
    usedIn: [],
  },
] as const
