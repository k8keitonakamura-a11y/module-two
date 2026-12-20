import type { Question } from '../types'
import { isNumericAnswer } from '../data/validate'

/** MC choice index, typed text for grid-in, or null when unanswered. */
export type Answer = number | string | null

const EPS = 1e-9

function parse(s: string): number | null {
  const t = s.trim()
  if (!isNumericAnswer(t)) return null
  if (t.includes('/')) {
    const [n, d] = t.split('/').map(Number)
    return n / d
  }
  return Number(t)
}

/**
 * Grid-in grading, like the real test: exact value, or a decimal that fills
 * the box (5 characters, plus a minus sign) and equals the value truncated
 * or rounded to the decimal places typed.
 */
export function checkSpr(input: string, accepted: string[]): boolean {
  const typed = input.trim()
  const v = parse(typed)
  if (v === null) return false
  const unsigned = typed.replace(/^-/, '')
  const fillsBox = !typed.includes('/') && unsigned.includes('.') && unsigned.length >= 5
  const places = fillsBox ? unsigned.length - unsigned.indexOf('.') - 1 : 0
  for (const a of accepted) {
    const av = parse(a)
    if (av === null) continue
    if (Math.abs(v - av) < EPS) return true
    if (fillsBox) {
      const f = 10 ** places
      const truncated = Math.trunc(av * f) / f
      const rounded = Math.round(av * f) / f
      if (Math.abs(v - truncated) < EPS || Math.abs(v - rounded) < EPS) return true
    }
  }
  return false
}

export function isCorrect(q: Question, a: Answer): boolean {
  if (a === null || a === undefined) return false
  if (q.type === 'mc') return a === q.answer
  return typeof a === 'string' && checkSpr(a, q.answers)
}
