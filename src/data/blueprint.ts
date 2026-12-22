import type { Difficulty, MathDomain, ModuleKey, RWDomain, Section } from '../types'

export interface SectionBlueprint {
  length: number
  domains: { domain: RWDomain | MathDomain; count: number }[]
  spr: number
}

export const BLUEPRINT: Record<Section, SectionBlueprint> = {
  rw: {
    length: 27,
    domains: [
      { domain: 'Craft and Structure', count: 7 },
      { domain: 'Information and Ideas', count: 7 },
      { domain: 'Standard English Conventions', count: 7 },
      { domain: 'Expression of Ideas', count: 6 },
    ],
    spr: 0,
  },
  math: {
    length: 22,
    domains: [
      { domain: 'Algebra', count: 8 },
      { domain: 'Advanced Math', count: 7 },
      { domain: 'Problem-Solving and Data Analysis', count: 4 },
      { domain: 'Geometry and Trigonometry', count: 3 },
    ],
    spr: 5,
  },
}

/** A quick try has this many questions in each part, with every domain covered. */
export const QUICK_LENGTH = 5

/** Target easy/medium/hard counts per module. */
export const DIFFICULTY_TARGETS: Record<ModuleKey, Record<Difficulty, number>> = {
  rw1: { easy: 9, medium: 9, hard: 9 },
  rw2e: { easy: 12, medium: 12, hard: 3 },
  rw2h: { easy: 3, medium: 10, hard: 14 },
  m1: { easy: 7, medium: 8, hard: 7 },
  m2e: { easy: 9, medium: 10, hard: 3 },
  m2h: { easy: 2, medium: 8, hard: 12 },
}
