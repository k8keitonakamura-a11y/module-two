import { beforeEach, describe, expect, it } from 'vitest'
import { clearSession, loadHistory, loadSession, saveResult, saveSession } from './storage'
import { computeResults, newSession } from './session'
import { FIXTURE } from '../data/fixture'

class MemoryStorage {
  data = new Map<string, string>()
  getItem(k: string) { return this.data.get(k) ?? null }
  setItem(k: string, v: string) { this.data.set(k, v) }
  removeItem(k: string) { this.data.delete(k) }
}

let store: MemoryStorage
beforeEach(() => {
  store = new MemoryStorage()
  ;(globalThis as { localStorage?: unknown }).localStorage = store
})

describe('storage', () => {
  it('round-trips a session', () => {
    const s = { ...newSession('fixture', 5), answers: { a: 2, b: '3/4' }, marked: ['a'] }
    saveSession(s)
    expect(loadSession()).toEqual(s)
    clearSession()
    expect(loadSession()).toBeNull()
  })

  it('returns null on corrupt JSON', () => {
    store.setItem('sat.session', '{not json')
    expect(loadSession()).toBeNull()
  })

  it('keeps a history of finished tests, newest first', () => {
    expect(loadHistory()).toEqual([])
    const s = newSession('fixture', 1)
    saveResult(computeResults(s, FIXTURE, 10), s)
    saveResult(computeResults(s, FIXTURE, 20), s)
    const h = loadHistory()
    expect(h.map((e) => e.results.finishedAt)).toEqual([20, 10])
    expect(h[0].session.testId).toBe('fixture')
  })

  it('returns empty history on corrupt JSON', () => {
    store.setItem('sat.history', 'oops')
    expect(loadHistory()).toEqual([])
  })
})

describe('storage failures', () => {
  it('does not throw when the browser refuses to save', () => {
    store.setItem = () => { throw new Error('QuotaExceededError') }
    const s = newSession('fixture', 1)
    expect(() => saveSession(s)).not.toThrow()
    expect(saveSession(s)).toBe(false)
    expect(() => saveResult(computeResults(s, FIXTURE, 2), s)).not.toThrow()
  })

  it('reports success when saving works', () => {
    expect(saveSession(newSession('fixture', 1))).toBe(true)
  })
})
