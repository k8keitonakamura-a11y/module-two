import type { ModuleKey, Question, TestData } from '../types'
import { MODULE_KEYS, sectionOf } from '../types'
import { BLUEPRINT } from './blueprint'

export interface ValidateOptions {
  /** Check module length, domain counts and typed-answer count against the blueprint. */
  checkCounts?: boolean
}

const NUMBER = /^-?(\d+\.?\d*|\.\d+)$/
const FRACTION = /^-?\d+\/\d+$/

export function isNumericAnswer(s: string): boolean {
  const t = s.trim()
  if (NUMBER.test(t)) return true
  if (FRACTION.test(t)) return Number(t.split('/')[1]) !== 0
  return false
}

function textsOf(q: Question): string[] {
  const out = [q.prompt, q.explanation, q.passage ?? '', q.skill]
  if (q.type === 'mc') out.push(...q.choices)
  else out.push(...q.answers)
  const f = q.figure
  if (f?.kind === 'table') out.push(f.title ?? '', ...f.headers, ...f.rows.flat())
  else if (f && f.kind !== 'svg') out.push(f.title ?? '', f.xLabel, f.yLabel, ...f.points.map((p) => String(p.x)))
  else if (f?.kind === 'svg') out.push(f.alt)
  return out
}

function balanced(s: string): boolean {
  let open = false
  for (let i = 0; i < s.length - 1; i++) {
    if (s[i] !== '\\') continue
    const n = s[i + 1]
    if (n === '(') {
      if (open) return false
      open = true
      i++
    } else if (n === ')') {
      if (!open) return false
      open = false
      i++
    }
  }
  return !open
}

function checkQuestion(key: ModuleKey, q: Question): string[] {
  const errs: string[] = []
  const at = `${key} ${q.id}`
  const section = sectionOf(key)
  if (!BLUEPRINT[section].domains.some((d) => d.domain === q.domain)) {
    errs.push(`${at}: domain "${q.domain}" does not belong in this section`)
  }
  if (!q.prompt.trim()) errs.push(`${at}: empty prompt`)
  if (!q.explanation.trim()) errs.push(`${at}: empty explanation`)
  if (q.type === 'mc') {
    if (q.choices.length !== 4) errs.push(`${at}: needs exactly 4 choices`)
    const norm = q.choices.map((c) => c.trim().toLowerCase())
    if (new Set(norm).size !== norm.length) errs.push(`${at}: repeated choice`)
    if (norm.some((c) => !c)) errs.push(`${at}: empty choice`)
    if (![0, 1, 2, 3].includes(q.answer)) errs.push(`${at}: answer must be 0-3, got ${q.answer}`)
  } else {
    if (section !== 'math') errs.push(`${at}: typed answers only belong in Math`)
    if (q.answers.length === 0) errs.push(`${at}: no accepted answers`)
    for (const a of q.answers) {
      if (!isNumericAnswer(a)) errs.push(`${at}: accepted answer "${a}" is not a number or fraction`)
    }
  }
  for (const t of textsOf(q)) {
    // eslint-disable-next-line no-control-regex
    if (/[\u0000-\u0009\u000b-\u001f]/.test(t)) {
      errs.push(`${at}: control character found (probably a single backslash, e.g. "\\frac" written as "\frac")`)
      break
    }
  }
  for (const t of textsOf(q)) {
    if (!balanced(t)) {
      errs.push(`${at}: unbalanced \\( \\) math delimiter in "${t.slice(0, 60)}"`)
      break
    }
  }
  return errs
}

export function validateModule(key: ModuleKey, qs: Question[], opts: ValidateOptions = {}): string[] {
  const errs = qs.flatMap((q) => checkQuestion(key, q))
  if (opts.checkCounts ?? true) {
    const bp = BLUEPRINT[sectionOf(key)]
    if (qs.length !== bp.length) errs.push(`${key}: expected ${bp.length} questions, got ${qs.length}`)
    for (const { domain, count } of bp.domains) {
      const got = qs.filter((q) => q.domain === domain).length
      if (got !== count) errs.push(`${key}: ${domain}: expected ${count}, got ${got}`)
    }
    const sprCount = qs.filter((q) => q.type === 'spr').length
    if (sprCount !== bp.spr) errs.push(`${key}: expected ${bp.spr} typed-answer questions, got ${sprCount}`)
  }
  return errs
}

export function validateTest(t: TestData, opts: ValidateOptions = {}): string[] {
  const errs = MODULE_KEYS.flatMap((k) => validateModule(k, t.modules[k], opts))
  const ids = new Map<string, number>()
  const texts = new Map<string, string>()
  for (const k of MODULE_KEYS) {
    for (const q of t.modules[k]) {
      ids.set(q.id, (ids.get(q.id) ?? 0) + 1)
      const text = `${q.passage ?? ''}|${q.prompt}`.trim().toLowerCase()
      const prev = texts.get(text)
      if (prev) errs.push(`${t.id}: duplicate question text in ${prev} and ${q.id}`)
      else texts.set(text, q.id)
    }
  }
  for (const [id, n] of ids) if (n > 1) errs.push(`${t.id}: duplicate id ${id} (${n} times)`)
  const hard = (k: ModuleKey) => t.modules[k].filter((q) => q.difficulty === 'hard').length
  for (const [e, h] of [['rw2e', 'rw2h'], ['m2e', 'm2h']] as const) {
    if (t.modules[e].length + t.modules[h].length > 0 && hard(h) <= hard(e)) {
      errs.push(`${t.id}: ${h} must have more hard questions than ${e} (${hard(h)} vs ${hard(e)})`)
    }
  }
  return errs
}
