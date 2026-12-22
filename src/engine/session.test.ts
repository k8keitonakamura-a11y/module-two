import { describe, expect, it } from 'vitest'
import { FIXTURE, FIXTURE_QUICK, FIXTURE_RW } from '../data/fixture'
import {
  BREAK_MS, MATH_MS, QUICK_MATH_MS, QUICK_RW_MS, RW_MS, computeResults, finishStage, isExpired, moduleKeyFor, newSession, questionsFor, resume, tick,
} from './session'
import type { Session } from './session'

const T0 = 1_000_000

function answerAll(s: Session, right: boolean): Session {
  const answers = { ...s.answers }
  for (const q of questionsFor(s, FIXTURE)) {
    if (q.type === 'mc') answers[q.id] = right ? q.answer : (q.answer + 1) % 4
    else answers[q.id] = right ? q.answers[0] : '999'
  }
  return { ...s, answers }
}

describe('session flow', () => {
  it('starts on rw1 with 32 minutes', () => {
    const s = newSession('fixture', T0)
    expect(s.stage).toBe('rw1')
    expect(s.remainingMs).toBe(RW_MS)
    expect(RW_MS).toBe(1_920_000)
    expect(moduleKeyFor(s)).toBe('rw1')
  })

  it('routes to the harder rw2 after 2 of 3 right', () => {
    let s = newSession('fixture', T0)
    const [q1, q2] = questionsFor(s, FIXTURE) as { id: string; answer: number }[]
    s = { ...s, index: 2, answers: { [q1.id]: q1.answer, [q2.id]: q2.answer } }
    s = finishStage(s, FIXTURE, T0 + 5)
    expect(s.routes.rw).toBe('hard')
    expect(s.stage).toBe('rw2')
    expect(s.index).toBe(0)
    expect(s.remainingMs).toBe(1_920_000)
    expect(s.lastTickAt).toBe(T0 + 5)
    expect(moduleKeyFor(s)).toBe('rw2h')
  })

  it('routes to the easier module when module 1 goes badly', () => {
    let s = answerAll(newSession('fixture', T0), false)
    s = finishStage(s, FIXTURE, T0)
    expect(moduleKeyFor(s)).toBe('rw2e')
  })

  it('goes rw2 → break → m1 → m2 → done with the right times', () => {
    let s = finishStage(newSession('fixture', T0), FIXTURE, T0)
    s = finishStage(s, FIXTURE, T0)
    expect(s.stage).toBe('break')
    expect(s.remainingMs).toBe(BREAK_MS)
    expect(BREAK_MS).toBe(600_000)
    s = finishStage(s, FIXTURE, T0)
    expect(s.stage).toBe('m1')
    expect(s.remainingMs).toBe(MATH_MS)
    expect(MATH_MS).toBe(2_100_000)
    s = finishStage(answerAll(s, true), FIXTURE, T0)
    expect(s.stage).toBe('m2')
    expect(moduleKeyFor(s)).toBe('m2h')
    s = finishStage(s, FIXTURE, T0)
    expect(s.stage).toBe('done')
    expect(moduleKeyFor(s)).toBeNull()
  })
})

describe('timer', () => {
  it('counts down by elapsed time', () => {
    const s = tick(newSession('fixture', T0), T0 + 1500)
    expect(s.remainingMs).toBe(RW_MS - 1500)
    expect(s.lastTickAt).toBe(T0 + 1500)
  })

  it('resume keeps remaining time', () => {
    let s = tick(newSession('fixture', T0), T0 + (RW_MS - 1_000_000))
    expect(s.remainingMs).toBe(1_000_000)
    const later = T0 + 5 * 3600_000
    s = resume(s, later)
    expect(s.remainingMs).toBe(1_000_000)
    s = tick(s, later + 1000)
    expect(s.remainingMs).toBe(999_000)
  })

  it('expired module auto-advances', () => {
    let s = tick(newSession('fixture', T0), T0 + RW_MS + 50_000)
    expect(s.remainingMs).toBe(0)
    expect(isExpired(s)).toBe(true)
    s = finishStage(s, FIXTURE, T0 + RW_MS + 50_000)
    expect(s.stage).toBe('rw2')
    expect(isExpired(s)).toBe(false)
  })
})

describe('computeResults', () => {
  it('counts unanswered as wrong and fills byDomain', () => {
    let s = newSession('fixture', T0)
    const rw1 = questionsFor(s, FIXTURE)
    const first = rw1[0] as { id: string; answer: number }
    s = { ...s, answers: { [first.id]: first.answer } }
    s = finishStage(s, FIXTURE, T0) // 1/3 → easy
    s = finishStage(s, FIXTURE, T0) // rw2e unanswered
    s = finishStage(s, FIXTURE, T0) // break
    s = finishStage(answerAll(s, true), FIXTURE, T0) // m1 3/3 → hard
    s = finishStage(answerAll(s, true), FIXTURE, T0) // m2h 3/3
    const r = computeResults(s, FIXTURE, T0 + 9)
    expect(r.finishedAt).toBe(T0 + 9)
    expect(r.rw.route).toBe('easy')
    expect(r.rw.correct).toBe(1)
    expect(r.rw.total).toBe(6)
    expect(r.rw.byDomain['Craft and Structure']).toEqual({ correct: 1, total: 2 })
    expect(r.math!.route).toBe('hard')
    expect(r.math!.correct).toBe(6)
    expect(r.math!.score.estimate).toBe(800)
    expect(r.total.estimate).toBe(r.rw.score.estimate + 800)
    expect(r.total.low).toBe(r.rw.score.low + r.math!.score.low)
  })
})

describe('Reading and Writing sets', () => {
  it('rw set ends after module 2', () => {
    let s = answerAll(newSession(FIXTURE_RW.id, T0), true)
    s = finishStage(s, FIXTURE_RW, T0)
    expect(s.stage).toBe('rw2')
    s = finishStage(s, FIXTURE_RW, T0)
    expect(s.stage).toBe('done')
  })

  it('an expired module 2 in a set also ends it', () => {
    let s = finishStage(newSession(FIXTURE_RW.id, T0), FIXTURE_RW, T0)
    s = tick(s, T0 + RW_MS + 5)
    expect(isExpired(s)).toBe(true)
    expect(finishStage(s, FIXTURE_RW, T0 + RW_MS + 5).stage).toBe('done')
  })

  it('a full test still goes to the break after rw2', () => {
    const s = finishStage(finishStage(newSession('fixture', T0), FIXTURE, T0), FIXTURE, T0)
    expect(s.stage).toBe('break')
  })

  it('results for a set have no Math and the total is the Reading and Writing score', () => {
    let s = answerAll(newSession(FIXTURE_RW.id, T0), true)
    s = finishStage(s, FIXTURE_RW, T0)
    s = finishStage(answerAll(s, true), FIXTURE_RW, T0)
    const r = computeResults(s, FIXTURE_RW, T0)
    expect(r.math).toBeUndefined()
    expect(r.total).toEqual(r.rw.score)
    expect(r.rw.total).toBe(6)
  })
})

describe('quick try', () => {
  const start = () => newSession(FIXTURE_QUICK.id, T0, 'quick')

  it('gives 6 minutes for Reading and Writing, then 8 for Math, then ends', () => {
    expect(QUICK_RW_MS).toBe(360_000)
    expect(QUICK_MATH_MS).toBe(480_000)
    let s = start()
    expect(s.stage).toBe('rw1')
    expect(s.remainingMs).toBe(QUICK_RW_MS)
    s = finishStage(s, FIXTURE_QUICK, T0 + 5)
    expect(s.stage).toBe('m1')
    expect(s.remainingMs).toBe(QUICK_MATH_MS)
    expect(s.index).toBe(0)
    s = finishStage(s, FIXTURE_QUICK, T0 + 9)
    expect(s.stage).toBe('done')
  })

  it('moves on when the time runs out', () => {
    const s = tick(start(), T0 + QUICK_RW_MS + 5)
    expect(isExpired(s)).toBe(true)
    expect(finishStage(s, FIXTURE_QUICK, T0).stage).toBe('m1')
  })

  it('counts both parts', () => {
    let s = start()
    const first = questionsFor(s, FIXTURE_QUICK)[0] as { id: string; answer: number }
    s = finishStage({ ...s, answers: { [first.id]: first.answer } }, FIXTURE_QUICK, T0)
    const r = computeResults(finishStage(s, FIXTURE_QUICK, T0), FIXTURE_QUICK, T0)
    expect([r.rw.correct, r.rw.total]).toEqual([1, 3])
    expect([r.math!.correct, r.math!.total]).toEqual([0, 3])
  })
})
