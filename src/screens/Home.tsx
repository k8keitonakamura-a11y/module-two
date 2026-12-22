import type { TestData, TestKind } from '../types'
import { moduleKeysOf } from '../types'
import type { SectionResult, Session } from '../engine/session'
import type { Score } from '../engine/scoring'
import type { HistoryEntry } from '../engine/storage'
import { rightOf } from './Results'
import { formatTime } from './TestScreen'

const STAGE_NAMES: Record<Session['stage'], string> = {
  rw1: 'Reading and Writing, module 1',
  rw2: 'Reading and Writing, module 2',
  break: 'the break',
  m1: 'Math, module 1',
  m2: 'Math, module 2',
  done: 'the end',
}

const range = (s: Score) => `${s.low}–${s.high}`
const part = (r: SectionResult, quick: boolean) => (quick ? `${r.correct}/${r.total}` : range(r.score))

export function Home({ tests, session, history, onStart, onResume, onOpenResult }: {
  tests: TestData[]
  session: Session | null
  history: HistoryEntry[]
  onStart: (testId: string) => void
  onResume: () => void
  onOpenResult: (entry: HistoryEntry) => void
}) {
  const titleOf = (id: string) => tests.find((t) => t.id === id)?.title ?? id
  const kindOf = (id: string) => tests.find((t) => t.id === id)?.kind
  // A quick try has no modules to number.
  const stageName = (s: Session) =>
    kindOf(s.testId) === 'quick' ? STAGE_NAMES[s.stage].replace(/, module \d$/, '') : STAGE_NAMES[s.stage]
  return (
    <main className="home">
      <header className="home-head">
        <h1>Module Two</h1>
        <p className="lede">
          Free, timed practice for students taking the digital SAT. Like the real test, how you do on each first module
          decides whether the second one is easier or harder. Every question comes with an explanation.
        </p>
        <p className="small">Unofficial. Not affiliated with College Board or endorsed by it. No sign-up.</p>
      </header>

      {session && (
        <section className="resume" aria-labelledby="resume-h">
          <h2 id="resume-h">Unfinished test</h2>
          <p>
            {titleOf(session.testId)}, stopped in {stageName(session)} with {formatTime(session.remainingMs)} left.
            The clock stays paused until you come back.
          </p>
          <button className="btn primary" onClick={onResume}>Resume test</button>
        </section>
      )}

      <TestList
        id="quick-h"
        heading="Try it first"
        tests={tests.filter((t) => t.kind === 'quick')}
        length="about 14 minutes"
        session={session}
        history={history}
        onStart={onStart}
        note="Half Reading and Writing, half Math, with explanations at the end. Have a calculator ready."
      />

      <TestList
        id="tests-h"
        heading="Full tests"
        tests={tests.filter((t) => t.kind === 'full')}
        length="about 2 hours 24 minutes with the break"
        session={session}
        history={history}
        onStart={onStart}
        note="Two Reading and Writing modules, a ten-minute break, then two Math modules. Have a calculator ready for Math. A formula reference is built in."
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
              {history.map((h) => {
                const quick = kindOf(h.results.testId) === 'quick'
                return (
                <tr key={h.results.finishedAt}>
                  <td>{new Date(h.results.finishedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td>{titleOf(h.results.testId)}</td>
                  <td className="num">{quick ? rightOf(h.results) : h.results.math ? range(h.results.total) : '—'}</td>
                  <td className="num" data-label="Reading and Writing">{part(h.results.rw, quick)}</td>
                  <td className="num" data-label="Math">{h.results.math ? part(h.results.math, quick) : '—'}</td>
                  <td><button className="btn quiet" onClick={() => onOpenResult(h)}>Review answers</button></td>
                </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </section>

      <section aria-labelledby="about-h">
        <h2 id="about-h">About</h2>
        <p>
          Module Two is free. The questions are original, and they were written and checked with AI, so a few mistakes
          may remain. Scores are rough estimates, not official ones.
        </p>
        <p>
          Your answers and results stay in this browser and are never sent anywhere. Clearing your browser's data
          deletes them.
        </p>
      </section>
    </main>
  )
}

const START: Record<TestKind, string> = { full: 'Start test', rw: 'Start set', quick: 'Start quick try' }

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
                  {last && (t.kind === 'quick' ? ` Last time: ${rightOf(last.results)}.` : ` Last score: ${range(last.results.total)}.`)}
                </p>
              </div>
              <button className={`btn${session || t.kind !== 'quick' ? '' : ' primary'}`} onClick={() => onStart(t.id)}>
                {last ? 'Take again' : START[t.kind]}
              </button>
            </li>
          )
        })}
      </ul>
      <p className="small">{note}</p>
    </section>
  )
}
