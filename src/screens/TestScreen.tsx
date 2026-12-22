import { useEffect, useState } from 'react'
import type { Question, TestData, TestKind } from '../types'
import { sectionOf } from '../types'
import type { Session } from '../engine/session'
import { finishStage, isExpired, isLastStage, moduleKeyFor, questionsFor, tick } from '../engine/session'
import type { Answer } from '../engine/answers'
import { RichText } from '../components/RichText'
import { FigureView } from '../components/FigureView'
import { ReferenceSheet } from '../components/ReferenceSheet'
import { BreakScreen } from './BreakScreen'
import { ModuleReview } from './ModuleReview'

export type Update = (fn: (s: Session) => Session) => void

export function formatTime(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

const LETTERS = ['A', 'B', 'C', 'D']

/** Fixed milestones only, so screen readers are not flooded by the ticking clock. */
function timeAnnouncement(ms: number): string {
  if (ms <= 60_000) return '1 minute left in this module'
  if (ms <= 5 * 60_000) return '5 minutes left in this module'
  return ''
}
const SPR_CHARS = /^-?[0-9./]*$/

function moduleTitle(s: Session, kind: TestKind): string {
  const key = moduleKeyFor(s)
  if (!key) return ''
  const section = sectionOf(key) === 'rw' ? 'Reading and Writing' : 'Math'
  if (kind === 'quick') return section
  const n = s.stage === 'rw1' || s.stage === 'm1' ? 1 : 2
  return `${section}, module ${n}`
}

export function TestScreen({ session, test, update, onExit }: {
  session: Session
  test: TestData
  update: Update
  onExit: () => void
}) {
  const [hideTimer, setHideTimer] = useState(false)
  const [crossMode, setCrossMode] = useState(false)
  const [showGrid, setShowGrid] = useState(false)
  const [showRef, setShowRef] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      update((s) => {
        const now = Date.now()
        const next = tick(s, now)
        return isExpired(next) ? finishStage(next, test, now) : next
      })
    }, 500)
    return () => clearInterval(id)
  }, [update, test])

  useEffect(() => {
    setShowGrid(false)
    window.scrollTo(0, 0)
  }, [session.index, session.stage])

  if (session.stage === 'break') {
    return <BreakScreen remainingMs={session.remainingMs} onResume={() => update((s) => finishStage(s, test, Date.now()))} />
  }

  const questions = questionsFor(session, test)
  const key = moduleKeyFor(session)!
  const isMath = sectionOf(key) === 'math'
  const onReview = session.index >= questions.length
  const q: Question | undefined = questions[session.index]
  const lowTime = session.remainingMs <= 5 * 60_000

  const go = (index: number) => update((s) => ({ ...s, index }))
  const setAnswer = (id: string, a: Answer) => update((s) => ({ ...s, answers: { ...s.answers, [id]: a } }))
  const toggleMark = (id: string) =>
    update((s) => ({ ...s, marked: s.marked.includes(id) ? s.marked.filter((m) => m !== id) : [...s.marked, id] }))
  const toggleCross = (id: string, i: number) =>
    update((s) => {
      const cur = s.crossed[id] ?? []
      const next = cur.includes(i) ? cur.filter((c) => c !== i) : [...cur, i]
      const answers = s.answers[id] === i && !cur.includes(i) ? { ...s.answers, [id]: null } : s.answers
      return { ...s, answers, crossed: { ...s.crossed, [id]: next } }
    })
  const submit = () => update((s) => finishStage(s, test, Date.now()))

  return (
    <div className="exam">
      <header className="exam-bar">
        <div className="exam-title">{moduleTitle(session, test.kind)}</div>
        <div className={`timer${lowTime ? ' low' : ''}`} aria-live="off">
          {hideTimer && !lowTime ? <span className="timer-hidden">Timer hidden</span> : formatTime(session.remainingMs)}
          {!lowTime && (
            <button className="btn quiet tiny" onClick={() => setHideTimer((h) => !h)}>{hideTimer ? 'Show' : 'Hide'}</button>
          )}
        </div>
        <div role="status" className="visually-hidden">{timeAnnouncement(session.remainingMs)}</div>
        <div className="exam-tools">
          {isMath && <button className="btn quiet" onClick={() => setShowRef(true)}>Reference</button>}
          <button className="btn quiet" onClick={onExit} title="Your answers and time are saved">Save and exit</button>
        </div>
      </header>

      {onReview || !q ? (
        <ModuleReview
          questions={questions}
          session={session}
          title={moduleTitle(session, test.kind)}
          onGo={go}
          onSubmit={submit}
          isLastModule={isLastStage(session.stage, test.kind)}
        />
      ) : (
        <main className={`exam-body${isMath && !q.passage ? ' single' : ''}`}>
          {(q.passage || (!isMath && q.figure)) && (
            <section className="pane passage" aria-label="Passage">
              {q.passage && <RichText text={q.passage} />}
              {q.figure && <FigureView figure={q.figure} />}
            </section>
          )}
          <section className="pane question" aria-label={`Question ${session.index + 1}`}>
            <div className="q-head">
              <span className="q-num">{session.index + 1}</span>
              <button
                className={`flag${session.marked.includes(q.id) ? ' on' : ''}`}
                aria-pressed={session.marked.includes(q.id)}
                onClick={() => toggleMark(q.id)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1v14M3 2h9l-2 3 2 3H3" /></svg>
                Mark for review
              </button>
              {q.type === 'mc' && (
                <button
                  className={`btn quiet tiny cross-toggle${crossMode ? ' on' : ''}`}
                  aria-pressed={crossMode}
                  onClick={() => setCrossMode((c) => !c)}
                  title="Cross out answer choices"
                >
                  <s>ABC</s>
                </button>
              )}
            </div>
            {isMath && !q.passage && q.figure && <FigureView figure={q.figure} />}
            <div className="prompt"><RichText text={q.prompt} /></div>
            {q.type === 'mc' ? (
              <div className="choices" role="radiogroup" aria-label="Answer choices">
                {q.choices.map((c, i) => {
                  const crossed = (session.crossed[q.id] ?? []).includes(i)
                  const selected = session.answers[q.id] === i
                  return (
                    <div key={i} className={`choice-row${crossed ? ' crossed' : ''}`}>
                      <button
                        role="radio"
                        aria-checked={selected}
                        className={`choice${selected ? ' selected' : ''}`}
                        onClick={() => {
                          if (crossed) toggleCross(q.id, i)
                          setAnswer(q.id, selected ? null : i)
                        }}
                      >
                        <span className="bubble" aria-hidden="true">{LETTERS[i]}</span>
                        <span className="choice-text"><RichText inline display text={c} /></span>
                      </button>
                      {crossMode && (
                        <button className="strike" onClick={() => toggleCross(q.id, i)} aria-label={crossed ? `Undo cross out ${LETTERS[i]}` : `Cross out ${LETTERS[i]}`}>
                          {crossed ? 'Undo' : <s>{LETTERS[i]}</s>}
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            ) : (
              <SprInput value={(session.answers[q.id] as string | null) ?? ''} onChange={(v) => setAnswer(q.id, v || null)} />
            )}
          </section>
        </main>
      )}

      <footer className="exam-foot">
        <div />
        <div className="grid-wrap">
          <button className="btn grid-btn" aria-expanded={showGrid} onClick={() => setShowGrid((g) => !g)}>
            {onReview ? 'Review' : `Question ${session.index + 1} of ${questions.length}`}
          </button>
          {showGrid && (
            <div className="grid-pop" role="dialog" aria-label="Go to question">
              <QuestionGrid questions={questions} session={session} onGo={go} />
              <button className="btn quiet" onClick={() => go(questions.length)}>Go to review page</button>
            </div>
          )}
        </div>
        <div className="nav">
          {session.index > 0 && <button className="btn" onClick={() => go(session.index - 1)}>Back</button>}
          {!onReview && <button className="btn primary" onClick={() => go(session.index + 1)}>Next</button>}
        </div>
      </footer>
      {showRef && <ReferenceSheet onClose={() => setShowRef(false)} />}
    </div>
  )
}

function SprInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ok = value === '' || /^-?(\d+\.?\d*|\.\d+|\d+\/\d+)$/.test(value)
  const preview = ok && value.includes('/') ? `\\( \\frac{${value.replace(/^-/, '').split('/')[0]}}{${value.split('/')[1]}} \\)` : value
  return (
    <div className="spr">
      <label htmlFor="spr-input">Your answer</label>
      <input
        id="spr-input"
        inputMode="decimal"
        autoComplete="off"
        maxLength={value.startsWith('-') ? 6 : 5}
        value={value}
        onChange={(e) => {
          const v = e.target.value.replace(/\s/g, '')
          if (SPR_CHARS.test(v)) onChange(v)
        }}
      />
      <div className="spr-preview" aria-live="polite">
        {value && (ok ? <>Answer preview: {value.startsWith('-') && value.includes('/') && '−'}<RichText inline text={preview} /></> : 'Use a number, decimal or fraction, like 7, 2.5 or 2/3.')}
      </div>
      <p className="small">Up to 5 characters, plus a minus sign. Fractions like 2/3 and decimals like .6666 are both fine.</p>
    </div>
  )
}

export function QuestionGrid({ questions, session, onGo }: { questions: Question[]; session: Session; onGo: (i: number) => void }) {
  return (
    <ol className="qgrid">
      {questions.map((q, i) => {
        const a = session.answers[q.id]
        const answered = a !== null && a !== undefined && a !== ''
        const marked = session.marked.includes(q.id)
        const label = `Question ${i + 1}, ${answered ? 'answered' : 'unanswered'}${marked ? ', marked for review' : ''}`
        return (
          <li key={q.id}>
            <button
              className={`cell${answered ? ' answered' : ''}${marked ? ' marked' : ''}${i === session.index ? ' current' : ''}`}
              onClick={() => onGo(i)}
              aria-label={label}
            >
              {i + 1}
            </button>
          </li>
        )
      })}
    </ol>
  )
}
