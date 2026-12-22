import type { ModuleKey, Question, Section, TestData, TestKind } from '../types'
import { isCorrect } from './answers'
import type { Answer } from './answers'
import { routeFor, scoreSection } from './scoring'
import type { Route, Score } from './scoring'

export const RW_MS = 32 * 60_000
export const MATH_MS = 35 * 60_000
export const BREAK_MS = 10 * 60_000
export const QUICK_RW_MS = 6 * 60_000
export const QUICK_MATH_MS = 8 * 60_000

export type Stage = 'rw1' | 'rw2' | 'break' | 'm1' | 'm2' | 'done'

export interface Session {
  testId: string
  stage: Stage
  routes: { rw?: Route; math?: Route }
  answers: Record<string, Answer>
  marked: string[]
  crossed: Record<string, number[]>
  index: number
  remainingMs: number
  lastTickAt: number
}

export interface SectionResult {
  route: Route
  correct: number
  total: number
  score: Score
  byDomain: Record<string, { correct: number; total: number }>
}

/** A quick try is too short to score: show its right answers, never `score` or `total`. */
export interface Results {
  testId: string
  finishedAt: number
  rw: SectionResult
  /** Missing for a Reading and Writing set. */
  math?: SectionResult
  total: Score
}

export function newSession(testId: string, now: number, kind: TestKind = 'full'): Session {
  return {
    testId,
    stage: 'rw1',
    routes: {},
    answers: {},
    marked: [],
    crossed: {},
    index: 0,
    remainingMs: kind === 'quick' ? QUICK_RW_MS : RW_MS,
    lastTickAt: now,
  }
}

const second = (r: Route | undefined, easy: ModuleKey, hard: ModuleKey) => (r === 'hard' ? hard : easy)

export function moduleKeyFor(s: Session): ModuleKey | null {
  switch (s.stage) {
    case 'rw1': return 'rw1'
    case 'rw2': return second(s.routes.rw, 'rw2e', 'rw2h')
    case 'm1': return 'm1'
    case 'm2': return second(s.routes.math, 'm2e', 'm2h')
    default: return null
  }
}

export function questionsFor(s: Session, t: TestData): Question[] {
  const key = moduleKeyFor(s)
  return key ? t.modules[key] : []
}

export function tick(s: Session, now: number): Session {
  const elapsed = Math.max(0, now - s.lastTickAt)
  return { ...s, remainingMs: Math.max(0, s.remainingMs - elapsed), lastTickAt: now }
}

/** Reopened after a refresh or closed tab: time did not run while away. */
export function resume(s: Session, now: number): Session {
  return { ...s, lastTickAt: now }
}

export function isExpired(s: Session): boolean {
  return s.stage !== 'done' && s.remainingMs <= 0
}

const countCorrect = (qs: Question[], answers: Record<string, Answer>) =>
  qs.filter((q) => isCorrect(q, answers[q.id] ?? null)).length

const NEXT: Record<Stage, [Stage, number]> = {
  rw1: ['rw2', RW_MS],
  rw2: ['break', BREAK_MS],
  break: ['m1', MATH_MS],
  m1: ['m2', MATH_MS],
  m2: ['done', 0],
  done: ['done', 0],
}

function nextStage(stage: Stage, kind: TestKind): [Stage, number] {
  if (kind === 'quick') return stage === 'rw1' ? ['m1', QUICK_MATH_MS] : ['done', 0]
  if (kind === 'rw' && stage === 'rw2') return ['done', 0]
  return NEXT[stage]
}

/** True when submitting this stage ends the test. */
export function isLastStage(stage: Stage, kind: TestKind): boolean {
  return nextStage(stage, kind)[0] === 'done'
}

export function finishStage(s: Session, t: TestData, now: number): Session {
  const routes = { ...s.routes }
  if (s.stage === 'rw1' || s.stage === 'm1') {
    const qs = questionsFor(s, t)
    const route = routeFor(countCorrect(qs, s.answers), qs.length)
    if (s.stage === 'rw1') routes.rw = route
    else routes.math = route
  }
  const [stage, remainingMs] = nextStage(s.stage, t.kind)
  return { ...s, routes, stage, remainingMs, index: 0, lastTickAt: now }
}

function sectionResult(s: Session, t: TestData, section: Section): SectionResult {
  const route = (section === 'rw' ? s.routes.rw : s.routes.math) ?? 'easy'
  const keys: ModuleKey[] = section === 'rw'
    ? ['rw1', route === 'hard' ? 'rw2h' : 'rw2e']
    : ['m1', route === 'hard' ? 'm2h' : 'm2e']
  const qs = keys.flatMap((k) => t.modules[k])
  const byDomain: SectionResult['byDomain'] = {}
  let correct = 0
  for (const q of qs) {
    const d = (byDomain[q.domain] ??= { correct: 0, total: 0 })
    d.total++
    if (isCorrect(q, s.answers[q.id] ?? null)) {
      d.correct++
      correct++
    }
  }
  return { route, correct, total: qs.length, score: scoreSection(route, correct, qs.length), byDomain }
}

export function computeResults(s: Session, t: TestData, now: number): Results {
  const rw = sectionResult(s, t, 'rw')
  if (t.kind === 'rw') return { testId: s.testId, finishedAt: now, rw, total: rw.score }
  const math = sectionResult(s, t, 'math')
  return {
    testId: s.testId,
    finishedAt: now,
    rw,
    math,
    total: {
      estimate: rw.score.estimate + math.score.estimate,
      low: rw.score.low + math.score.low,
      high: rw.score.high + math.score.high,
    },
  }
}
