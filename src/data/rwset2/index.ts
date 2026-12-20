import type { TestData } from '../../types'
import rw1 from './rw1'
import rw2e from './rw2e'
import rw2h from './rw2h'

const set: TestData = {
  id: 'rwset2',
  title: 'Reading and Writing set 2',
  kind: 'rw',
  modules: { rw1, rw2e, rw2h, m1: [], m2e: [], m2h: [] },
}
export default set
