export type Section = 'rw' | 'math'
export type ModuleKey = 'rw1' | 'rw2e' | 'rw2h' | 'm1' | 'm2e' | 'm2h'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type RWDomain =
  | 'Craft and Structure'
  | 'Information and Ideas'
  | 'Standard English Conventions'
  | 'Expression of Ideas'
export type MathDomain =
  | 'Algebra'
  | 'Advanced Math'
  | 'Problem-Solving and Data Analysis'
  | 'Geometry and Trigonometry'

export type Figure =
  | { kind: 'table'; title?: string; headers: string[]; rows: string[][] }
  | {
      kind: 'bar' | 'line' | 'scatter'
      title?: string
      xLabel: string
      yLabel: string
      points: { x: number | string; y: number }[]
    }
  | { kind: 'svg'; svg: string; alt: string }

interface BaseQ {
  id: string
  domain: RWDomain | MathDomain
  skill: string
  difficulty: Difficulty
  passage?: string
  prompt: string
  figure?: Figure
  explanation: string
}

export interface MCQuestion extends BaseQ {
  type: 'mc'
  choices: [string, string, string, string]
  answer: 0 | 1 | 2 | 3
}

export interface SPRQuestion extends BaseQ {
  type: 'spr'
  answers: string[]
}

export type Question = MCQuestion | SPRQuestion

export interface TestData {
  id: string
  title: string
  /** 'full': Reading and Writing, break, Math. 'rw': Reading and Writing only; its Math modules stay empty. */
  kind: 'full' | 'rw'
  modules: Record<ModuleKey, Question[]>
}

export const MODULE_KEYS: ModuleKey[] = ['rw1', 'rw2e', 'rw2h', 'm1', 'm2e', 'm2h']

export function moduleKeysOf(t: TestData): ModuleKey[] {
  return t.kind === 'rw' ? MODULE_KEYS.filter((k) => sectionOf(k) === 'rw') : MODULE_KEYS
}

export function sectionOf(key: ModuleKey): Section {
  return key.startsWith('rw') ? 'rw' : 'math'
}
