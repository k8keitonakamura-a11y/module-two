import type { ModuleKey, Question, TestData } from '../types'

const RW_DOMAINS = ['Craft and Structure', 'Information and Ideas', 'Standard English Conventions'] as const
const M_DOMAINS = ['Algebra', 'Advanced Math', 'Geometry and Trigonometry'] as const

function rw(key: ModuleKey): Question[] {
  return RW_DOMAINS.map((domain, i) => ({
    id: `fx-${key}-${i + 1}`,
    type: 'mc',
    domain,
    skill: 'Sample skill',
    difficulty: 'medium',
    passage: `Sample passage ${i + 1} for ${key}. Cost is $5 per item.\n\nA second paragraph with a blank: ______.`,
    prompt: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: ['first', 'second', 'third', 'fourth'],
    answer: (i % 4) as 0 | 1 | 2 | 3,
    explanation: `The answer is choice ${'ABCD'[i % 4]}.`,
  }))
}

function math(key: ModuleKey): Question[] {
  return [
    {
      id: `fx-${key}-1`,
      type: 'mc',
      domain: M_DOMAINS[0],
      skill: 'Linear equations',
      difficulty: 'easy',
      prompt: 'If \\( 3x + 5 = 20 \\), what is the value of \\( x \\)?',
      choices: ['\\( 3 \\)', '\\( 5 \\)', '\\( 15 \\)', '\\( 25 \\)'],
      answer: 1,
      explanation: 'Subtract 5, then divide by 3.',
    },
    {
      id: `fx-${key}-2`,
      type: 'spr',
      domain: M_DOMAINS[1],
      skill: 'Fractions',
      difficulty: 'medium',
      prompt: 'If \\( 3y = 2 \\), what is the value of \\( y \\)?',
      answers: ['2/3'],
      explanation: '\\( y = \\frac{2}{3} \\).',
      figure: { kind: 'table', headers: ['x', 'y'], rows: [['1', '2'], ['2', '4']] },
    },
    {
      id: `fx-${key}-3`,
      type: 'mc',
      domain: M_DOMAINS[2],
      skill: 'Area',
      difficulty: 'hard',
      prompt: 'A rectangle is 4 by 6. What is its area?',
      choices: ['\\( 10 \\)', '\\( 20 \\)', '\\( 24 \\)', '\\( 48 \\)'],
      answer: 2,
      explanation: '\\( 4 \\times 6 = 24 \\).',
      figure: { kind: 'bar', xLabel: 'Side', yLabel: 'Length', points: [{ x: 'width', y: 4 }, { x: 'height', y: 6 }] },
    },
  ]
}

export const FIXTURE: TestData = {
  id: 'fixture',
  title: 'Dev fixture (3 questions per module)',
  kind: 'full',
  modules: {
    rw1: rw('rw1'),
    rw2e: rw('rw2e'),
    rw2h: rw('rw2h'),
    m1: math('m1'),
    m2e: math('m2e'),
    m2h: math('m2h'),
  },
}

export const FIXTURE_RW: TestData = {
  id: 'fixture-rw',
  title: 'Dev fixture, Reading and Writing set (3 questions per module)',
  kind: 'rw',
  modules: {
    rw1: rw('rw1').map((q) => ({ ...q, id: `rw-${q.id}` })),
    rw2e: rw('rw2e').map((q) => ({ ...q, id: `rw-${q.id}` })),
    rw2h: rw('rw2h').map((q) => ({ ...q, id: `rw-${q.id}` })),
    m1: [],
    m2e: [],
    m2h: [],
  },
}

export const FIXTURE_QUICK: TestData = {
  id: 'fixture-quick',
  title: 'Dev fixture, quick try (6 questions)',
  kind: 'quick',
  modules: {
    rw1: rw('rw1').map((q) => ({ ...q, id: `quick-${q.id}` })),
    rw2e: [],
    rw2h: [],
    m1: math('m1').map((q) => ({ ...q, id: `quick-${q.id}` })),
    m2e: [],
    m2h: [],
  },
}
