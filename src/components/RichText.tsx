import katex from 'katex'
import 'katex/dist/katex.min.css'
import { Fragment, type ReactNode } from 'react'

function renderInline(text: string, keyBase: string, display = false): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\\\((.+?)\\\)/gs
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  const pushText = (s: string) => {
    s.split('______').forEach((part, j, arr) => {
      if (part) out.push(<Fragment key={`${keyBase}-t${i++}`}>{part}</Fragment>)
      if (j < arr.length - 1) out.push(<span key={`${keyBase}-b${i++}`} className="blank" aria-label="blank" />)
    })
  }
  while ((m = re.exec(text))) {
    pushText(text.slice(last, m.index))
    // Punctuation right after the math joins it; otherwise it can wrap onto a line of its own.
    const punct = /^[.,;:?!]+/.exec(text.slice(m.index + m[0].length))?.[0] ?? ''
    const tex = m[1] + (punct && `\\text{${punct}}`)
    const html = katex.renderToString(display ? `\\displaystyle ${tex}` : tex, { throwOnError: false })
    out.push(<span key={`${keyBase}-m${i++}`} dangerouslySetInnerHTML={{ __html: html }} />)
    last = m.index + m[0].length + punct.length
  }
  pushText(text.slice(last))
  return out
}

function renderLines(text: string, keyBase: string, display = false): ReactNode[] {
  return text.split('\n').flatMap((line, i, arr) => {
    const parts = renderInline(line, `${keyBase}-${i}`, display)
    return i < arr.length - 1 ? [...parts, <br key={`${keyBase}-br${i}`} />] : parts
  })
}

/**
 * Text with \( math \), \n line breaks, blank-line paragraphs and ______ blanks.
 * `display` renders math full size (readable fractions in answer choices).
 */
export function RichText({ text, inline = false, display = false }: { text: string; inline?: boolean; display?: boolean }) {
  if (inline) return <>{renderLines(text, 'i', display)}</>
  return (
    <div className="rich">
      {text.split(/\n{2,}/).map((para, i) => (
        <p key={i}>{renderLines(para, `p${i}`)}</p>
      ))}
    </div>
  )
}
