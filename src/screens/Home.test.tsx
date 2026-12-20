// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import { Home } from './Home'
import { FIXTURE, FIXTURE_RW } from '../data/fixture'
import { finished } from './screens-helpers.test-utils'

afterEach(cleanup)
const noop = () => {}

describe('Home', () => {
  it('lists full tests and Reading and Writing sets separately', () => {
    render(<Home tests={[FIXTURE, FIXTURE_RW]} session={null} history={[]} onStart={noop} onResume={noop} onOpenResult={noop} />)
    const full = screen.getByRole('region', { name: 'Full tests' })
    const sets = screen.getByRole('region', { name: 'Reading and Writing sets' })
    expect(within(full).getByText(FIXTURE.title)).toBeTruthy()
    expect(within(full).queryByText(FIXTURE_RW.title)).toBeNull()
    expect(within(sets).getByText(FIXTURE_RW.title)).toBeTruthy()
    expect(within(sets).getByText(/6 questions, about 1 hour 4 minutes/)).toBeTruthy()
  })

  it('history shows full test and set rows', () => {
    const history = [finished(FIXTURE_RW, 2000), finished(FIXTURE, 1000)]
    render(<Home tests={[FIXTURE, FIXTURE_RW]} session={null} history={history} onStart={noop} onResume={noop} onOpenResult={noop} />)
    const rows = screen.getAllByRole('row').slice(1)
    expect(rows).toHaveLength(2)
    const setCells = within(rows[0]).getAllByRole('cell').map((c) => c.textContent)
    expect(setCells[1]).toBe(FIXTURE_RW.title)
    expect(setCells[2]).toBe('—')
    expect(setCells[3]).toMatch(/^\d+–\d+$/)
    expect(setCells[4]).toBe('—')
    const fullCells = within(rows[1]).getAllByRole('cell').map((c) => c.textContent)
    expect(fullCells[2]).toMatch(/^\d+–\d+$/)
    expect(fullCells[4]).toMatch(/^\d+–\d+$/)
  })
})
