import type { TestData } from '../../types'
import rw1 from './rw1'
import rw2e from './rw2e'
import rw2h from './rw2h'
import m1 from './m1'
import m2e from './m2e'
import m2h from './m2h'

const test: TestData = {
  id: 'test1',
  title: 'Practice test 1',
  kind: 'full',
  modules: { rw1, rw2e, rw2h, m1, m2e, m2h },
}
export default test
