import type { TestData } from '../types'
import { computeResults, finishStage, newSession } from '../engine/session'
import type { HistoryEntry } from '../engine/storage'

/** Runs a test straight through with no answers and returns its history entry. */
export function finished(t: TestData, at: number): HistoryEntry {
  let s = newSession(t.id, at, t.kind)
  while (s.stage !== 'done') s = finishStage(s, t, at)
  return { results: computeResults(s, t, at), session: s }
}
