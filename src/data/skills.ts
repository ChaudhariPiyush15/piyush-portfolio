import type { PlateId } from '@/data/projects'

export interface SkillEntry {
  readonly id: string
  readonly name: string
  /** Non-empty tuple enforced at compile time: no proof, no row. */
  readonly usedIn: readonly [PlateId, ...PlateId[]]
}

export const SKILLS: readonly SkillEntry[] = [
  {
    id: 'skill-01',
    name: '[SKILL ONE]',
    usedIn: ['plate-01', 'plate-03'],
  },
  {
    id: 'skill-02',
    name: '[SKILL TWO]',
    usedIn: ['plate-02', 'plate-04'],
  },
  {
    id: 'skill-03',
    name: '[SKILL THREE]',
    usedIn: ['plate-01', 'plate-05'],
  },
  {
    id: 'skill-04',
    name: '[SKILL FOUR]',
    usedIn: ['plate-03', 'plate-04'],
  },
  {
    id: 'skill-05',
    name: '[SKILL FIVE]',
    usedIn: ['plate-02', 'plate-05'],
  },
] as const
