import { describe, expect, it } from 'vitest'
import { checkSpr, isCorrect } from './answers'
import { FIXTURE } from '../data/fixture'

describe('checkSpr', () => {
  it.each([
    ['2/3', ['2/3'], true],
    ['.6666', ['2/3'], true],
    ['.6667', ['2/3'], true],
    ['0.667', ['2/3'], true],
    ['0.666', ['2/3'], true],
    ['.67', ['2/3'], false],
    [' 4 ', ['4'], true],
    ['-1.5', ['-3/2'], true],
    ['5/2', ['2.5'], true],
    ['abc', ['4'], false],
    ['1/0', ['4'], false],
    ['', ['4'], false],
    ['4.0', ['4'], true],
    ['-.6666', ['-2/3'], true],
    ['3', ['4'], false],
  ] as const)('checkSpr(%j, %j) is %s', (input, accepted, expected) => {
    expect(checkSpr(input, [...accepted])).toBe(expected)
  })
})

describe('isCorrect', () => {
  const [mc, spr] = FIXTURE.modules.m1
  it('marks the right MC index correct', () => {
    expect(isCorrect(mc, 1)).toBe(true)
    expect(isCorrect(mc, 0)).toBe(false)
  })
  it('treats unanswered as wrong', () => {
    expect(isCorrect(mc, null)).toBe(false)
    expect(isCorrect(spr, null)).toBe(false)
  })
  it('checks typed answers', () => {
    expect(isCorrect(spr, '.6667')).toBe(true)
    expect(isCorrect(spr, '0.6')).toBe(false)
  })
})
