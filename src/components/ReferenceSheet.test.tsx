// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { ReferenceSheet } from './ReferenceSheet'

describe('ReferenceSheet', () => {
  it('renders every formula without KaTeX errors', () => {
    const { container } = render(<ReferenceSheet onClose={() => {}} />)
    expect(container.querySelectorAll('.katex-error')).toHaveLength(0)
    expect(container.textContent).toContain('radians')
  })
})
