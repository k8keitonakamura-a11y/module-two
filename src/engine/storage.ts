import type { Results, Session } from './session'

const SESSION_KEY = 'sat.session'
const HISTORY_KEY = 'sat.history'

export interface HistoryEntry {
  results: Results
  session: Session
}

function read<T>(key: string): T | null {
  try {
    const raw = globalThis.localStorage?.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function write(key: string, value: unknown): boolean {
  try {
    globalThis.localStorage?.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

/** Returns false when the browser refuses to save (storage full or disabled). */
export function saveSession(s: Session): boolean {
  return write(SESSION_KEY, s)
}

export function loadSession(): Session | null {
  const s = read<Session>(SESSION_KEY)
  return s && typeof s === 'object' && typeof s.testId === 'string' ? s : null
}

export function clearSession(): void {
  globalThis.localStorage?.removeItem(SESSION_KEY)
}

export function loadHistory(): HistoryEntry[] {
  const h = read<HistoryEntry[]>(HISTORY_KEY)
  return Array.isArray(h) ? h : []
}

export function saveResult(results: Results, session: Session): boolean {
  return write(HISTORY_KEY, [{ results, session }, ...loadHistory()])
}
