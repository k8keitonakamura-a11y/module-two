import type { TestData } from '../types'
import { moduleKeysOf } from '../types'
import type { Session } from '../engine/session'
import type { HistoryEntry } from '../engine/storage'
import { formatTime } from './TestScreen'

const STAGE_NAMES: Record<Session['stage'], string> = {
  rw1: 'Reading and Writing, module 1',
  rw2: 'Reading and Writing, module 2',
  break: 'the break',
  m1: 'Math, module 1',
  m2: 'Math, module 2',
  done: 'the end',
}

export function Home({ tests, session, history, onStart, onResume, onOpenResult }: {
  tests: TestData[]
  session: Session | null
  history: HistoryEntry[]
  onStart: (testId: string) => void
  onResume: () => void
  onOpenResult: (entry: HistoryEntry) => void
}) {
  const titleOf = (id: string) => tests.find((t) => t.id === id)?.title ?? id
  return (
    <main className="home">
      <header className="home-head">
        <h1>SAT practice</h1>
        <p className="lede">
          Full-length practice tests in the digital SAT format: two timed Reading and Writing modules, a ten-minute
          break, then two timed Math modules. How you do on each first module decides whether the second one is easier
          or harder. For more English practice, the Reading and Writing sets run that section on its own.
        </p>
      </header>

      {session && (
        <section className="resume" aria-labelledby="resume-h">
          <h2 id="resume-h">Unfinished test</h2>
          <p>
            {titleOf(session.testId)}, stopped in {STAGE_NAMES[session.stage]} with {formatTime(session.remainingMs)} left.
            The clock stays paused until you come back.
          </p>
          <button className="btn primary" onClick={onResume}>Resume test</button>
        </section>
      )}

      <TestList
        id="tests-h"
        heading="Full tests"
        tests={tests.filter((t) => t.kind === 'full')}
        length="about 2 hours 24 minutes with the break"
        session={session}
        history={history}
        onStart={onStart}
        note="Have a calculator ready for Math, or open Desmos in another tab. A formula reference is built in."
      />

      <TestList
        id="sets-h"
        heading="Reading and Writing sets"
        tests={tests.filter((t) => t.kind === 'rw')}
        length="about 1 hour 4 minutes"
        session={session}
        history={history}
        onStart={onStart}
        note="Extra English practice: the Reading and Writing section on its own, then straight to your results."
      />

      <section aria-labelledby="history-h">
        <h2 id="history-h">Past results</h2>
        {history.length === 0 ? (
          <p className="small">Finished tests show up here with your score and every answer to review.</p>
        ) : (
          <table className="history">
            <thead>
              <tr><th scope="col">Date</th><th scope="col">Test</th><th scope="col">Score</th><th scope="col">Reading and Writing</th><th scope="col">Math</th><th /></tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.results.finishedAt}>
                  <td>{new Date(h.results.finishedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td>{titleOf(h.results.testId)}</td>
                  <td className="num">{h.results.math ? `${h.results.total.low}–${h.results.total.high}` : '—'}</td>
                  <td className="num">{h.results.rw.score.low}–{h.results.rw.score.high}</td>
                  <td className="num">{h.results.math ? `${h.results.math.score.low}–${h.results.math.score.high}` : '—'}</td>
                  <td><button className="btn quiet" onClick={() => onOpenResult(h)}>Review answers</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <footer className="home-foot small">Unofficial practice. Not affiliated with College Board. Scores are rough estimates.</footer>
    </main>
  )
}

function TestList({ id, heading, tests, length, session, history, onStart, note }: {
  id: string
  heading: string
  tests: TestData[]
  length: string
  session: Session | null
  history: HistoryEntry[]
  onStart: (testId: string) => void
  note: string
}) {
  if (tests.length === 0) return null
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{heading}</h2>
      <ul className="test-list">
        {tests.map((t) => {
          const last = history.find((h) => h.results.testId === t.id)
          const count = moduleKeysOf(t).filter((k) => k.endsWith('1') || k.endsWith('e')).reduce((n, k) => n + t.modules[k].length, 0)
          return (
            <li key={t.id}>
              <div>
                <h3>{t.title}</h3>
                <p className="small">
                  {count} questions, {length}.
                  {last && ` Last score: ${last.results.total.low}–${last.results.total.high}.`}
                </p>
              </div>
              <button className={`btn${session ? '' : ' primary'}`} onClick={() => onStart(t.id)}>
                {last ? 'Take again' : t.kind === 'rw' ? 'Start set' : 'Start test'}
              </button>
            </li>
          )
        })}
      </ul>
      <p className="small">{note}</p>
    </section>
  )
}
