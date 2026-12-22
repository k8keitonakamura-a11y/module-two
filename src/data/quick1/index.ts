import type { TestData } from '../../types'
import rw1 from './rw1'
import m1 from './m1'

const test: TestData = {
  id: 'quick1',
  title: 'Quick try',
  kind: 'quick',
  modules: { rw1, rw2e: [], rw2h: [], m1, m2e: [], m2h: [] },
}
export default test
