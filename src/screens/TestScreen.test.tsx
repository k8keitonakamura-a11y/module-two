// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { TestScreen } from './TestScreen'
import { FIXTURE, FIXTURE_QUICK, FIXTURE_RW } from '../data/fixture'
import { newSession } from '../engine/session'

const show = (remainingMs: number) =>
  render(<TestScreen session={{ ...newSession('fixture', 0), remainingMs }} test={FIXTURE} update={() => {}} onExit={() => {}} />)

afterEach(cleanup)

describe('timer announcements', () => {
  it('never makes the ticking clock a live region', () => {
    const { container } = show(4 * 60_000 + 30_000)
    const timer = container.querySelector('.timer')!
    expect(timer.getAttribute('aria-live')).not.toBe('polite')
    expect(timer.getAttribute('aria-live')).not.toBe('assertive')
  })

  it('announces fixed milestones in a status region', () => {
    expect(show(4 * 60_000 + 30_000).getByRole('status').textContent).toBe('5 minutes left in this module')
  })

  it('announces the last minute', () => {
    expect(show(40_000).getByRole('status').textContent).toBe('1 minute left in this module')
  })

  it('stays quiet with plenty of time', () => {
    expect(show(20 * 60_000).getByRole('status').textContent).toBe('')
  })
})

describe('last module of a Reading and Writing set', () => {
  it('offers to see results after module 2 of a set', () => {
    const s = { ...newSession(FIXTURE_RW.id, 0), stage: 'rw2' as const, routes: { rw: 'easy' as const }, index: 3 }
    const { getByRole } = render(<TestScreen session={s} test={FIXTURE_RW} update={() => {}} onExit={() => {}} />)
    expect(getByRole('button', { name: 'Submit and see results' })).toBeTruthy()
  })

  it('still says submit module after module 2 of Reading and Writing in a full test', () => {
    const s = { ...newSession('fixture', 0), stage: 'rw2' as const, routes: { rw: 'easy' as const }, index: 3 }
    const { getByRole } = render(<TestScreen session={s} test={FIXTURE} update={() => {}} onExit={() => {}} />)
    expect(getByRole('button', { name: 'Submit module' })).toBeTruthy()
  })
})

describe('quick try', () => {
  it('names the part without a module number and ends after Math', () => {
    const s = { ...newSession(FIXTURE_QUICK.id, 0, 'quick'), stage: 'm1' as const, index: 3 }
    const { getByRole, container } = render(<TestScreen session={s} test={FIXTURE_QUICK} update={() => {}} onExit={() => {}} />)
    expect(getByRole('button', { name: 'Submit and see results' })).toBeTruthy()
    expect(container.querySelector('.exam-title')!.textContent).toBe('Math')
  })
})
