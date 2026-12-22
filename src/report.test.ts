import { describe, expect, it } from 'vitest'
import { reportUrl } from './report'

describe('reportUrl', () => {
  it('puts the question id into the form link', () => {
    expect(reportUrl('t1-m1-05', 'https://example.com/form?entry.1=QUESTION_ID')).toBe('https://example.com/form?entry.1=t1-m1-05')
  })
  it('gives nothing while no form is set up', () => {
    expect(reportUrl('t1-m1-05', '')).toBeNull()
  })
})
