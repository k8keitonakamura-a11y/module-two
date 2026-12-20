import { TESTS } from '../src/data/index'
import { validateTest } from '../src/data/validate'
import { DIFFICULTY_TARGETS } from '../src/data/blueprint'
import { MODULE_KEYS } from '../src/types'

let total = 0
for (const t of TESTS) {
  const errs = validateTest(t)
  total += errs.length
  for (const e of errs) console.log(`ERROR ${e}`)
  for (const k of MODULE_KEYS) {
    const qs = t.modules[k]
    const got = { easy: 0, medium: 0, hard: 0 }
    for (const q of qs) got[q.difficulty]++
    const want = DIFFICULTY_TARGETS[k]
    if (got.easy !== want.easy || got.medium !== want.medium || got.hard !== want.hard) {
      console.log(`note  ${t.id} ${k}: difficulty ${got.easy}/${got.medium}/${got.hard}, target ${want.easy}/${want.medium}/${want.hard}`)
    }
  }
}
console.log(`${TESTS.length} tests, ${total} errors`)
process.exit(total ? 1 : 0)
