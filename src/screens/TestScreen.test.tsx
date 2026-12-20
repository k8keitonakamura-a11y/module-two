// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { TestScreen } from './TestScreen'
import { FIXTURE } from '../data/fixture'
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
