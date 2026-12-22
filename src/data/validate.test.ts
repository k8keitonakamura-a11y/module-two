import { describe, expect, it } from 'vitest'
import type { MCQuestion, ModuleKey, Question, SPRQuestion, TestData } from '../types'
import { answerPatternIssues, validateBank, validateModule, validateTest } from './validate'
import { moduleKeysOf } from '../types'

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

function testWith(mods: Partial<Record<ModuleKey, Question[]>>, over: Partial<TestData> = {}): TestData {
  return {
    id: 't',
    title: 'T',
    kind: 'full',
    ...over,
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

  it('rejects a passage that repeats words every choice already contains', () => {
    const before = mc('a', { passage: 'She packed three items ______ a map and a lamp.', choices: ['items,', 'items;', 'items:', 'items'] })
    const after = mc('b', { passage: 'The tooth was filed ______ the process took years.', choices: ['slowly, the process', 'slowly the process', 'slowly: the process', 'slowly; the process'] })
    const fine = mc('c', { passage: 'She packed three ______ a map and a lamp.', choices: ['items,', 'items;', 'items:', 'items'] })
    expect(validateModule('rw1', [before], noCounts).join('\n')).toMatch(/a: .*"items".*before the blank/)
    expect(validateModule('rw1', [after], noCounts).join('\n')).toMatch(/b: .*"the process".*after the blank/)
    expect(validateModule('rw1', [fine], noCounts)).toEqual([])
  })

  it('rejects punctuation doubled where the key choice meets the passage', () => {
    const q = mc('d', { passage: 'Maren packed the good ______, Lars had not agreed.', choices: ['china; however,', 'china, however,', 'china; however', 'china however,'], answer: 0 })
    expect(validateModule('rw1', [q], noCounts).join('\n')).toMatch(/d: .*punctuation/)
    const ok = mc('e', { passage: 'Maren packed the good ______ Lars had not agreed.', choices: ['china; however,', 'china, however,', 'china; however', 'china however,'], answer: 0 })
    expect(validateModule('rw1', [ok], noCounts)).toEqual([])
  })

  it('treats possessive forms as the same word next to the blank', () => {
    const q = mc('f', { passage: 'The two researchers ______ field notebooks were found.', choices: ["researcher's", 'researchers', "researchers'", "researchers's"], answer: 2 })
    expect(validateModule('rw1', [q], noCounts).join('\n')).toMatch(/f: .*"researchers".*before the blank/)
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

const seq = (letters: string) => [...letters].map((l, i) => mc(`q${i}`, { answer: 'ABCD'.indexOf(l) as 0 | 1 | 2 | 3 }))

describe('test kinds', () => {
  it('moduleKeysOf lists the modules each kind uses', () => {
    expect(moduleKeysOf(testWith({}))).toEqual(['rw1', 'rw2e', 'rw2h', 'm1', 'm2e', 'm2h'])
    expect(moduleKeysOf(testWith({}, { kind: 'rw' }))).toEqual(['rw1', 'rw2e', 'rw2h'])
  })

  it('rejects math questions in a Reading and Writing set', () => {
    const errs = validateTest(testWith({ m1: [spr('x')] }, { kind: 'rw' }), noCounts)
    expect(errs.join('\n')).toMatch(/m1.*Reading and Writing set/i)
  })

  it('does not count-check math modules of a Reading and Writing set', () => {
    const errs = validateTest(testWith({}, { kind: 'rw' }))
    expect(errs.join('\n')).not.toMatch(/m1|m2e|m2h/)
  })
})

describe('answerPatternIssues', () => {
  it('allows a two-letter block three times, which happens by chance', () => {
    expect(answerPatternIssues(seq('DCBCBCBADBADCDBADCBDACBDAAC'))).toEqual([])
  })

  it('passes a balanced shuffled sequence', () => {
    expect(answerPatternIssues(seq('BDACCADBDBACADCBBADCADBCABD'))).toEqual([])
  })

  it('flags a letter that is correct too often', () => {
    expect(answerPatternIssues(seq('AAABACADAAABACADAAABACADAAA')).join('\n')).toMatch(/A is correct 18/)
  })

  it('flags cycles', () => {
    expect(answerPatternIssues(seq('DABCABCABCDBADCDBADCBDACBDA')).join('\n')).toMatch(/repeats ABC/)
    expect(answerPatternIssues(seq('DBCBCBCBCADBADCDBADCBDACBDA')).join('\n')).toMatch(/repeats BC/)
  })
})

describe('validateBank', () => {
  const words = 'the river delta shifted east after the long flood season ended and farmers moved inland'
  it('flags a question id used in two tests', () => {
    const a = testWith({ rw1: [mc('same')] }, { id: 'a' })
    const b = testWith({ rw1: [mc('same', { passage: 'Other.' })] }, { id: 'b' })
    expect(validateBank([a, b]).join('\n')).toMatch(/same.*a.*b/)
  })

  it('flags reused passage across tests', () => {
    const a = testWith({ rw1: [mc('a1', { passage: `Today, ${words}.` })] }, { id: 'a' })
    const b = testWith({ rw2e: [mc('b1', { passage: `In 1890 The River Delta shifted east, after the long flood season ended and farmers moved inland too.` })] }, { id: 'b' })
    expect(validateBank([a, b]).join('\n')).toMatch(/a1.*b1/)
  })

  it('ignores a shared standard lead-in ending in a colon', () => {
    const lead = 'While researching a topic, a student has taken the following notes:\n• '
    const a = testWith({ rw1: [mc('a1', { passage: `${lead}The river shifted.` })] }, { id: 'a' })
    const b = testWith({ rw1: [mc('b1', { passage: `${lead}The bees danced.` })] }, { id: 'b' })
    expect(validateBank([a, b])).toEqual([])
  })

  it('passes distinct passages', () => {
    const a = testWith({ rw1: [mc('a1', { passage: words })] }, { id: 'a' })
    const b = testWith({ rw1: [mc('b1', { passage: 'A completely different passage about bees and their dances.' })] }, { id: 'b' })
    expect(validateBank([a, b])).toEqual([])
  })
})

describe('quick try', () => {
  const rwDomains = ['Craft and Structure', 'Information and Ideas', 'Standard English Conventions', 'Expression of Ideas', 'Craft and Structure'] as const
  const mDomains = ['Algebra', 'Advanced Math', 'Problem-Solving and Data Analysis', 'Geometry and Trigonometry', 'Algebra'] as const
  const rw1 = rwDomains.map((domain, i) => mc(`r${i}`, { domain }))
  const m1 = mDomains.map((domain, i) => spr(`m${i}`, { domain }))

  it('accepts five questions of each kind covering every domain', () => {
    expect(validateTest(testWith({ rw1, m1 }, { kind: 'quick' }))).toEqual([])
  })

  it('rejects a missing question, a missing domain and a second module', () => {
    const errs = validateTest(testWith({ rw1: rw1.slice(0, 4), m1: m1.map((q) => ({ ...q, domain: 'Algebra' as const })), rw2e: [mc('x')] }, { kind: 'quick' })).join('\n')
    expect(errs).toMatch(/rw1: expected 5 questions, got 4/)
    expect(errs).toMatch(/m1: no Advanced Math question/)
    expect(errs).toMatch(/rw2e must be empty/)
  })
})
