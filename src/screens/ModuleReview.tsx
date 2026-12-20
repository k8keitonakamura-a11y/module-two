import type { Question } from '../types'
import type { Session } from '../engine/session'
import { QuestionGrid } from './TestScreen'

export function ModuleReview({ questions, session, title, onGo, onSubmit, isLastModule }: {
  questions: Question[]
  session: Session
  title: string
  onGo: (i: number) => void
  onSubmit: () => void
  isLastModule: boolean
}) {
  const unanswered = questions.filter((q) => {
    const a = session.answers[q.id]
    return a === null || a === undefined || a === ''
  }).length
  const marked = questions.filter((q) => session.marked.includes(q.id)).length
  return (
    <main className="review">
      <h1>Check your work</h1>
      <p>
        {title}: {unanswered === 0 ? 'every question is answered' : `${unanswered} unanswered`}
        {marked > 0 && `, ${marked} marked for review`}. Pick a number to go back to it.
      </p>
      <QuestionGrid questions={questions} session={{ ...session, index: -1 }} onGo={onGo} />
      <div className="legend">
        <span><i className="cell answered" /> Answered</span>
        <span><i className="cell" /> Unanswered</span>
        <span><i className="cell marked" /> Marked for review</span>
      </div>
      <p className="small">After you submit, you can't come back to this module.</p>
      <button
        className="btn primary"
        onClick={() => {
          if (unanswered === 0 || confirm(`${unanswered} questions are unanswered. Submit the module anyway?`)) onSubmit()
        }}
      >
        {isLastModule ? 'Submit and see results' : 'Submit module'}
      </button>
    </main>
  )
}
