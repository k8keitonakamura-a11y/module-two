import { useState } from 'react'
import type { ModuleKey, Question, TestData } from '../types'
import type { HistoryEntry } from '../engine/storage'
import type { Results as TestResults, SectionResult } from '../engine/session'
import { isCorrect } from '../engine/answers'
import type { Answer } from '../engine/answers'
import { RichText } from '../components/RichText'
import { FigureView } from '../components/FigureView'
import { reportUrl } from '../report'

const LETTERS = ['A', 'B', 'C', 'D']

function answerText(q: Question, a: Answer): string {
  if (a === null || a === undefined || a === '') return 'No answer'
  return q.type === 'mc' ? LETTERS[a as number] : String(a)
}

function correctText(q: Question): string {
  return q.type === 'mc' ? LETTERS[q.answer] : q.answers.join(' or ')
}

/** "7 of 10 right", for tests too short to score. */
export function rightOf(r: TestResults): string {
  return `${r.rw.correct + (r.math?.correct ?? 0)} of ${r.rw.total + (r.math?.total ?? 0)} right`
}

function SectionSummary({ name, r, quick }: { name: string; r: SectionResult; quick: boolean }) {
  return (
    <section className="sec-sum">
      <h2>{name}</h2>
      {quick ? (
        <p className="sec-score">{r.correct}/{r.total}</p>
      ) : (
        <>
          <p className="sec-score">{r.score.low}–{r.score.high}</p>
          <p className="small">
            {r.correct} of {r.total} right. You had the {r.route === 'hard' ? 'harder' : 'easier'} second module.
          </p>
        </>
      )}
      <dl className="domains">
        {Object.entries(r.byDomain).map(([d, v]) => (
          <div key={d}>
            <dt>{d}</dt>
            <dd>
              <span className="meter" aria-hidden="true"><span style={{ width: `${(v.correct / v.total) * 100}%` }} /></span>
              {v.correct}/{v.total}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Results({ entry, test, onHome, notSaved = false }: {
  entry: HistoryEntry
  test: TestData
  onHome: () => void
  notSaved?: boolean
}) {
  const [onlyMissed, setOnlyMissed] = useState(true)
  const { results: r, session: s } = entry
  const quick = test.kind === 'quick'
  const modules: [string, ModuleKey][] = quick
    ? [['Reading and Writing questions', 'rw1'], ['Math questions', 'm1']]
    : [
        ['Reading and Writing, module 1', 'rw1'],
        ['Reading and Writing, module 2', r.rw.route === 'hard' ? 'rw2h' : 'rw2e'],
      ]
  if (r.math && !quick) modules.push(['Math, module 1', 'm1'], ['Math, module 2', r.math.route === 'hard' ? 'm2h' : 'm2e'])
  return (
    <main className="results">
      <button className="btn quiet back" onClick={onHome}>Back to tests</button>
      {notSaved && (
        <p className="save-warning" role="alert">
          This result could not be saved in your browser. Look through your answers before you leave this page.
        </p>
      )}
      <header className="results-head">
        <h1>{test.title}</h1>
        {quick ? (
          <>
            <p className="total">{rightOf(r)}</p>
            <p className="small">Ten questions are too few to estimate a score. A full test gives you a rough range.</p>
          </>
        ) : (
          <>
            <p className="total">{r.total.low}–{r.total.high}</p>
            <p className="small">
              {r.math ? 'Estimated total out of 1600.' : 'Estimated Reading and Writing score out of 800.'} This is a rough range, not an official score.
            </p>
          </>
        )}
      </header>
      <div className="sections">
        <SectionSummary name="Reading and Writing" r={r.rw} quick={quick} />
        {r.math && <SectionSummary name="Math" r={r.math} quick={quick} />}
      </div>

      <section className="answers" aria-labelledby="answers-h">
        <div className="answers-head">
          <h2 id="answers-h">Answers and explanations</h2>
          <label className="toggle">
            <input type="checkbox" checked={onlyMissed} onChange={(e) => setOnlyMissed(e.target.checked)} />
            Only show questions I missed
          </label>
        </div>
        {modules.map(([name, key]) => {
          const qs = test.modules[key]
          const shown = qs.map((q, i) => ({ q, i })).filter(({ q }) => !onlyMissed || !isCorrect(q, s.answers[q.id] ?? null))
          return (
            <div key={key} className="answer-mod">
              <h3>{name}</h3>
              {shown.length === 0 ? <p className="small">You got every question here right.</p> : (
                <ol className="answer-list">
                  {shown.map(({ q, i }) => {
                    const a = s.answers[q.id] ?? null
                    const ok = isCorrect(q, a)
                    const report = reportUrl(q.id)
                    return (
                      <li key={q.id} className={ok ? 'right' : 'wrong'}>
                        <details>
                          <summary>
                            <span className="qn">{i + 1}</span>
                            <span className="mark">{ok ? 'Right' : 'Missed'}</span>
                            <span className="skill">{q.skill}</span>
                            <span className="your">Yours: {answerText(q, a)}. Correct: {correctText(q)}</span>
                          </summary>
                          <div className="detail">
                            {q.passage && <RichText text={q.passage} />}
                            {q.figure && <FigureView figure={q.figure} />}
                            <div className="prompt"><RichText text={q.prompt} /></div>
                            {q.type === 'mc' && (
                              <ul className="review-choices">
                                {q.choices.map((c, j) => (
                                  <li key={j} className={`${j === q.answer ? 'is-key' : ''}${a === j && j !== q.answer ? ' is-yours' : ''}`}>
                                    <span className="bubble">{LETTERS[j]}</span> <RichText inline display text={c} />
                                    {j === q.answer && <em> Correct answer</em>}
                                    {a === j && j !== q.answer && <em> Your answer</em>}
                                  </li>
                                ))}
                              </ul>
                            )}
                            <div className="explain"><RichText text={q.explanation} /></div>
                            {report && (
                              <p className="report small">
                                <a href={report} target="_blank" rel="noopener noreferrer">Report a problem with this question</a>
                              </p>
                            )}
                          </div>
                        </details>
                      </li>
                    )
                  })}
                </ol>
              )}
            </div>
          )
        })}
      </section>
    </main>
  )
}
