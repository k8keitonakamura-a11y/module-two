import { describe, expect, it } from 'vitest'
import type { MCQuestion, ModuleKey, Question, SPRQuestion, TestData } from '../types'
import { validateModule, validateTest } from './validate'

function mc(id: string, over: Partial<MCQuestion> = {}): MCQuestion {
  return {
    id,
    type: 'mc',
    domain: 'Craft and Structure',
    skill: 'Words in Context',
    difficulty: 'medium',
    passage: `Passage for ${id}.`,
    prompt: `Which choice fits ${id}?`,
    choices: ['alpha', 'beta', 'gamma', 'delta'],
    answer: 1,
    explanation: 'Beta fits because...',
    ...over,
  }
}

function spr(id: string, over: Partial<SPRQuestion> = {}): SPRQuestion {
  return {
    id,
    type: 'spr',
    domain: 'Algebra',
    skill: 'Linear equations',
    difficulty: 'medium',
    prompt: `Solve \\( 2x = 4 \\) for ${id}.`,
    answers: ['2'],
    explanation: 'Divide by 2.',
    ...over,
  }
}

function testWith(mods: Partial<Record<ModuleKey, Question[]>>): TestData {
  return {
    id: 't',
    title: 'T',
    modules: { rw1: [], rw2e: [], rw2h: [], m1: [], m2e: [], m2h: [], ...mods },
  }
}

const noCounts = { checkCounts: false }

describe('validateModule', () => {
  it('accepts a valid module', () => {
    expect(validateModule('rw1', [mc('a'), mc('b')], noCounts)).toEqual([])
    expect(validateModule('m1', [spr('c')], noCounts)).toEqual([])
  })

  it('rejects MC with repeated choices', () => {
    const errs = validateModule('rw1', [mc('a', { choices: ['x', 'x', 'y', 'z'] })], noCounts)
    expect(errs.join('\n')).toMatch(/a.*repeated choice/i)
  })

  it('rejects answer out of range', () => {
    const errs = validateModule('rw1', [mc('a', { answer: 4 as never })], noCounts)
    expect(errs.join('\n')).toMatch(/a.*answer/i)
  })

  it('rejects SPR answer that is not a number or fraction', () => {
    const errs = validateModule('m1', [spr('s', { answers: ['x+1'] })], noCounts)
    expect(errs.join('\n')).toMatch(/s.*x\+1/)
  })

  it('accepts SPR fractions, decimals and negatives', () => {
    expect(validateModule('m1', [spr('s', { answers: ['-3/2', '.5', '-1.5', '12'] })], noCounts)).toEqual([])
  })

  it('rejects control characters', () => {
    const errs = validateModule('m1', [spr('ctl', { prompt: 'What is \f rac{1}{2}?' })], noCounts)
    expect(errs.join('\n')).toMatch(/ctl.*control character/i)
  })

  it('rejects unbalanced \\( delimiters', () => {
    const errs = validateModule('m1', [spr('ub', { prompt: 'Find \\( x^2 when x = 3.' })], noCounts)
    expect(errs.join('\n')).toMatch(/ub.*delimiter/i)
  })

  it('rejects empty explanation', () => {
    const errs = validateModule('rw1', [mc('e', { explanation: '  ' })], noCounts)
    expect(errs.join('\n')).toMatch(/e.*explanation/i)
  })

  it('checks domain counts', () => {
    const qs = Array.from({ length: 27 }, (_, i) => mc(`q${i}`))
    const errs = validateModule('rw1', qs)
    expect(errs.join('\n')).toContain('Information and Ideas: expected 7, got 0')
  })

  it('checks module length and SPR count for math', () => {
    const errs = validateModule('m1', [spr('only')])
    expect(errs.join('\n')).toMatch(/expected 22 questions, got 1/)
    expect(errs.join('\n')).toMatch(/expected 5 typed-answer questions, got 1/)
  })

  it('rejects a math domain in a reading module', () => {
    const errs = validateModule('rw1', [mc('wrong', { domain: 'Algebra' })], noCounts)
    expect(errs.join('\n')).toMatch(/wrong.*domain/i)
  })
})

describe('validateTest', () => {
  it('rejects duplicate ids', () => {
    const errs = validateTest(testWith({ rw1: [mc('dup')], rw2e: [mc('dup', { prompt: 'other' })] }), noCounts)
    expect(errs.join('\n')).toMatch(/duplicate id.*dup/i)
  })

  it('rejects duplicate prompt+passage text within a test', () => {
    const errs = validateTest(testWith({ rw1: [mc('a')], rw2e: [mc('b', { prompt: 'Which choice fits a?', passage: 'Passage for a.' })] }), noCounts)
    expect(errs.join('\n')).toMatch(/duplicate question text.*a.*b/i)
  })

  it('requires m2h to have more hard questions than m2e', () => {
    const errs = validateTest(
      testWith({ m2e: [spr('e1', { difficulty: 'hard' })], m2h: [spr('h1', { difficulty: 'easy' })] }),
      noCounts,
    )
    expect(errs.join('\n')).toMatch(/m2h.*more hard/i)
  })
})
