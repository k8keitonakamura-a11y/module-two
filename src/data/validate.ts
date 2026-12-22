import type { ModuleKey, Question, TestData } from '../types'
import { MODULE_KEYS, moduleKeysOf, sectionOf } from '../types'
import { BLUEPRINT, QUICK_LENGTH } from './blueprint'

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

const WORD = /[A-Za-z0-9']+/g
const rawWords = (t: string) => (t.match(WORD) ?? []).map((w) => w.toLowerCase())
// Possessive and plural forms count as the same word: researchers' = researcher's = researchers.
const base = (w: string) => w.replace(/'s$/, '').replace(/'$/, '').replace(/s$/, '')

/** Words right next to the blank that every choice also contains, so the student would read them twice. */
export function wordsRepeatedAtBlank(q: Question): { before: string[]; after: string[] } {
  const none = { before: [], after: [] }
  const p = q.passage ?? ''
  const at = p.indexOf('______')
  if (q.type !== 'mc' || at < 0) return none
  const pre = rawWords(p.slice(0, at))
  const post = rawWords(p.slice(at + 6))
  const choices = q.choices.map(rawWords)
  const same = (a: string[], b: string[]) => a.map(base).join(' ') === b.map(base).join(' ')
  // Longest run of k words that ends the text before the blank and starts every choice (or the mirror image after it).
  const overlap = (side: string[], fromSide: (k: number) => string[], fromChoice: (c: string[], k: number) => string[]) => {
    for (let k = Math.min(side.length, ...choices.map((c) => c.length)); k > 0; k--) {
      if (choices.every((c) => same(fromChoice(c, k), fromSide(k)))) return fromSide(k)
    }
    return []
  }
  return {
    before: overlap(pre, (k) => pre.slice(-k), (c, k) => c.slice(0, k)),
    after: overlap(post, (k) => post.slice(0, k), (c, k) => c.slice(-k)),
  }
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
    const rep = wordsRepeatedAtBlank(q)
    if (rep.before.length) errs.push(`${at}: passage has "${rep.before.join(' ')}" before the blank, but every choice already includes it`)
    if (rep.after.length) errs.push(`${at}: passage has "${rep.after.join(' ')}" after the blank, but every choice already includes it`)
    const p = q.passage ?? ''
    const blank = p.indexOf('______')
    const key = q.choices[q.answer]?.trim() ?? ''
    if (blank >= 0 && /[,;:.!?]$/.test(key) && /^[,;:.]/.test(p.slice(blank + 6))) {
      errs.push(`${at}: punctuation doubled after the blank: the key ends in "${key.slice(-1)}" and the passage continues with "${p[blank + 6]}"`)
    }
    if (blank >= 0 && /^[,;:.]/.test(key) && /[,;:.]\s*$/.test(p.slice(0, blank))) {
      errs.push(`${at}: punctuation doubled before the blank`)
    }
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

/** Answer keys must not lean on one letter or fall into a repeating cycle a student could spot. */
export function answerPatternIssues(qs: Question[]): string[] {
  const letters = qs.flatMap((q) => (q.type === 'mc' ? ['ABCD'[q.answer]] : []))
  const errs: string[] = []
  const limit = Math.ceil(letters.length * 0.37)
  for (const l of 'ABCD') {
    const n = letters.filter((x) => x === l).length
    if (letters.length >= 12 && n > limit) errs.push(`${l} is correct ${n} of ${letters.length} times (at most ${limit})`)
  }
  const s = letters.join('')
  // A two-letter block three times (e.g. CBCBCB) happens by chance in about 1 module in 16, so it needs four.
  for (let len = 2; len <= 4; len++) {
    const times = len === 2 ? 4 : 3
    for (let i = 0; i + len * times <= s.length; i++) {
      const block = s.slice(i, i + len)
      if (new Set(block).size < 2) continue
      if (s.slice(i, i + len * times) === block.repeat(times)) {
        errs.push(`the answer sequence repeats ${block} ${times} times in a row from question ${i + 1}`)
        break
      }
    }
  }
  return errs
}

function quickCounts(key: ModuleKey, qs: Question[]): string[] {
  const errs = qs.length === QUICK_LENGTH ? [] : [`${key}: expected ${QUICK_LENGTH} questions, got ${qs.length}`]
  for (const { domain } of BLUEPRINT[sectionOf(key)].domains) {
    if (!qs.some((q) => q.domain === domain)) errs.push(`${key}: no ${domain} question`)
  }
  return errs
}

export function validateTest(t: TestData, opts: ValidateOptions = {}): string[] {
  const keys = moduleKeysOf(t)
  const quick = t.kind === 'quick'
  const errs = keys.flatMap((k) => validateModule(k, t.modules[k], quick ? { checkCounts: false } : opts))
  if (quick) errs.push(...keys.flatMap((k) => quickCounts(k, t.modules[k])))
  for (const k of keys) {
    if (sectionOf(k) === 'rw') errs.push(...answerPatternIssues(t.modules[k]).map((e) => `${t.id} ${k}: ${e}`))
  }
  for (const k of MODULE_KEYS) {
    if (!keys.includes(k) && t.modules[k].length > 0) errs.push(`${t.id}: ${k} must be empty in ${quick ? 'a quick try' : 'a Reading and Writing set'}`)
  }
  const ids = new Map<string, number>()
  const texts = new Map<string, string>()
  for (const k of keys) {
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

const RUN = 12
// Lead-in lines ending in a colon ("...has taken the following notes:") are standard wording, not passage content.
const wordsOf = (s: string) => s.replace(/^[^\n]*:[ \t]*$/gm, ' ').toLowerCase().replace(/\\\(.*?\\\)/g, ' ').match(/[a-z0-9']+/g) ?? []

/** Checks across every test: an id used twice, or a passage that shares a 12-word run with a passage in another test. */
export function validateBank(tests: TestData[]): string[] {
  const errs: string[] = []
  const idHome = new Map<string, string>()
  const runs = new Map<string, { test: string; id: string }>()
  for (const t of tests) {
    for (const k of moduleKeysOf(t)) {
      for (const q of t.modules[k]) {
        const prev = idHome.get(q.id)
        if (prev && prev !== t.id) errs.push(`question id ${q.id} is used in ${prev} and ${t.id}`)
        else idHome.set(q.id, t.id)
        const w = wordsOf(q.passage ?? '')
        const seen = new Set<string>()
        for (let i = 0; i + RUN <= w.length; i++) {
          const run = w.slice(i, i + RUN).join(' ')
          const other = runs.get(run)
          if (other && other.test !== t.id && !seen.has(other.id)) {
            seen.add(other.id)
            errs.push(`passage of ${other.id} (${other.test}) is reused in ${q.id} (${t.id})`)
          } else if (!other) runs.set(run, { test: t.id, id: q.id })
        }
      }
    }
  }
  return errs
}
