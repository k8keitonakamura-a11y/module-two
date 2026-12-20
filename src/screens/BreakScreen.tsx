import { formatTime } from './TestScreen'

export function BreakScreen({ remainingMs, onResume }: { remainingMs: number; onResume: () => void }) {
  return (
    <main className="break">
      <h1>Break</h1>
      <p className="break-time" aria-live="off">{formatTime(remainingMs)}</p>
      <p>Reading and Writing is done. Math starts when you resume, or when the break ends.</p>
      <p className="small">On test day you can't use your phone or leave the room during the break.</p>
      <button className="btn primary" onClick={onResume} autoFocus>Resume testing</button>
    </main>
  )
}
