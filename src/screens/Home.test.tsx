// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import { Home } from './Home'
import { FIXTURE, FIXTURE_QUICK, FIXTURE_RW } from '../data/fixture'
import { newSession } from '../engine/session'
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

  it('offers the quick try first, with its length', () => {
    render(<Home tests={[FIXTURE, FIXTURE_RW, FIXTURE_QUICK]} session={null} history={[]} onStart={noop} onResume={noop} onOpenResult={noop} />)
    const first = screen.getAllByRole('region')[0]
    expect(within(first).getByRole('button', { name: 'Start quick try' })).toBeTruthy()
    expect(within(first).getByText(/6 questions, about 14 minutes/)).toBeTruthy()
  })

  it('history shows a quick try as right answers, never as a score', () => {
    render(<Home tests={[FIXTURE_QUICK]} session={null} history={[finished(FIXTURE_QUICK, 1)]} onStart={noop} onResume={noop} onOpenResult={noop} />)
    const cells = within(screen.getAllByRole('row')[1]).getAllByRole('cell').map((c) => c.textContent)
    expect(cells.slice(2, 5)).toEqual(['0 of 6 right', '0/3', '0/3'])
    expect(document.body.textContent).not.toMatch(/\d{3}–\d{3}/)
  })

  it('names the part, not a module, when a quick try is unfinished', () => {
    render(<Home tests={[FIXTURE_QUICK]} session={newSession(FIXTURE_QUICK.id, 0, 'quick')} history={[]} onStart={noop} onResume={noop} onOpenResult={noop} />)
    expect(screen.getByText(/stopped in Reading and Writing with 6:00 left/)).toBeTruthy()
  })

  it('says it is unofficial before the first test, and keeps SAT out of the name', () => {
    render(<Home tests={[FIXTURE]} session={null} history={[]} onStart={noop} onResume={noop} onOpenResult={noop} />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Module Two')
    expect(within(screen.getByRole('banner')).getByText(/Not affiliated with College Board/)).toBeTruthy()
    expect(document.body.textContent!.match(/SAT/g)).toHaveLength(1)
  })
})
