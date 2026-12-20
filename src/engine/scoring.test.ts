import { describe, expect, it } from 'vitest'
import { routeFor, scoreSection } from './scoring'

describe('routeFor', () => {
  it('sends 60% or better to the harder module', () => {
    expect(routeFor(16, 27)).toBe('hard')
    expect(routeFor(15, 27)).toBe('easy')
    expect(routeFor(13, 22)).toBe('hard')
    expect(routeFor(12, 22)).toBe('easy')
  })
})

describe('scoreSection', () => {
  it('pins the ends of each route', () => {
    expect(scoreSection('hard', 54, 54).estimate).toBe(800)
    expect(scoreSection('easy', 0, 54).estimate).toBe(200)
    expect(scoreSection('easy', 54, 54).estimate).toBe(620)
    expect(scoreSection('hard', 0, 54).estimate).toBe(380)
  })
  it('is linear in between, rounded to 10', () => {
    expect(scoreSection('hard', 27, 54).estimate).toBe(590)
    expect(scoreSection('easy', 22, 44).estimate).toBe(410)
  })
  it('gives a ±30 range clamped to 200-800', () => {
    expect(scoreSection('hard', 54, 54)).toEqual({ estimate: 800, low: 770, high: 800 })
    expect(scoreSection('easy', 0, 54)).toEqual({ estimate: 200, low: 200, high: 230 })
    const s = scoreSection('hard', 40, 54)
    for (const v of [s.estimate, s.low, s.high]) expect(v % 10).toBe(0)
  })
})
