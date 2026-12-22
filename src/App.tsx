import { useCallback, useEffect, useState } from 'react'
import { TESTS } from './data'
import { FIXTURE, FIXTURE_QUICK, FIXTURE_RW } from './data/fixture'
import type { Session } from './engine/session'
import { computeResults, newSession, resume } from './engine/session'
import type { HistoryEntry } from './engine/storage'
import { clearSession, loadHistory, loadSession, saveResult, saveSession } from './engine/storage'
import { Home } from './screens/Home'
import { Results } from './screens/Results'
import { TestScreen } from './screens/TestScreen'

const ALL_TESTS = import.meta.env.DEV ? [...TESTS, FIXTURE, FIXTURE_RW, FIXTURE_QUICK] : TESTS

type View = { name: 'home' } | { name: 'test' } | { name: 'results'; entry: HistoryEntry; notSaved?: boolean }

export default function App() {
  const [session, setSession] = useState<Session | null>(() => loadSession())
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory())
  const [view, setView] = useState<View>({ name: 'home' })

  const [saveFailed, setSaveFailed] = useState(false)

  const update = useCallback((fn: (s: Session) => Session) => {
    setSession((prev) => (!prev || prev.stage === 'done' ? prev : fn(prev)))
  }, [])

  useEffect(() => {
    if (session && session.stage !== 'done' && !saveSession(session)) setSaveFailed(true)
  }, [session])

  const test = session ? ALL_TESTS.find((t) => t.id === session.testId) : undefined

  useEffect(() => {
    if (session?.stage !== 'done' || !test) return
    const results = computeResults(session, test, Date.now())
    const saved = saveResult(results, session)
    clearSession()
    setSession(null)
    setHistory(loadHistory())
    setView({ name: 'results', entry: { results, session }, notSaved: !saved })
  }, [session, test])

  const start = (testId: string) => {
    if (session && !confirm('You have an unfinished test. Starting a new one discards it. Continue?')) return
    const s = newSession(testId, Date.now(), ALL_TESTS.find((t) => t.id === testId)?.kind)
    saveSession(s)
    setSession(s)
    setView({ name: 'test' })
  }

  if (view.name === 'test' && session && test && session.stage !== 'done') {
    return (
      <>
        {saveFailed && (
          <p className="save-warning" role="alert">
            This browser isn't letting the app save, so your progress will be lost if you close or refresh this tab. You can keep testing.
          </p>
        )}
        <TestScreen
        session={session}
        test={test}
        update={update}
        onExit={() => {
          saveSession(session)
          setView({ name: 'home' })
        }}
      />
      </>
    )
  }

  if (view.name === 'results') {
    const t = ALL_TESTS.find((x) => x.id === view.entry.results.testId)
    if (t) return <Results entry={view.entry} test={t} notSaved={view.notSaved} onHome={() => setView({ name: 'home' })} />
  }

  return (
    <Home
      tests={ALL_TESTS}
      session={session && ALL_TESTS.some((t) => t.id === session.testId) ? session : null}
      history={history}
      onStart={start}
      onResume={() => {
        if (!session) return
        const s = resume(session, Date.now())
        saveSession(s)
        setSession(s)
        setView({ name: 'test' })
      }}
      onOpenResult={(entry) => setView({ name: 'results', entry })}
    />
  )
}
