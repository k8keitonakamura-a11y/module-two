// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { Results } from './Results'
import { FIXTURE, FIXTURE_QUICK, FIXTURE_RW } from '../data/fixture'
import { finished } from './screens-helpers.test-utils'

afterEach(cleanup)

describe('Results', () => {
  it('a set shows only the Reading and Writing score, out of 800', () => {
    render(<Results entry={finished(FIXTURE_RW, 1)} test={FIXTURE_RW} onHome={() => {}} />)
    expect(screen.getByRole('heading', { name: 'Reading and Writing' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'Math' })).toBeNull()
    expect(screen.queryByRole('heading', { name: /^Math, module/ })).toBeNull()
    expect(screen.getByText(/out of 800/)).toBeTruthy()
  })

  it('a full test still shows both sections, out of 1600', () => {
    render(<Results entry={finished(FIXTURE, 1)} test={FIXTURE} onHome={() => {}} />)
    expect(screen.getByRole('heading', { name: 'Math' })).toBeTruthy()
    expect(screen.getByText(/out of 1600/)).toBeTruthy()
  })

  it('a quick try shows how many were right and no score estimate', () => {
    const { container } = render(<Results entry={finished(FIXTURE_QUICK, 1)} test={FIXTURE_QUICK} onHome={() => {}} />)
    expect(screen.getByText('0 of 6 right')).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Math' })).toBeTruthy()
    expect(container.textContent).not.toMatch(/\d{3}–\d{3}|out of 1600|out of 800|second module|module 2/)
  })

  it('warns when the result could not be saved', () => {
    render(<Results entry={finished(FIXTURE, 1)} test={FIXTURE} onHome={() => {}} notSaved />)
    expect(screen.getByRole('alert').textContent).toMatch(/could not be saved/)
  })
})
