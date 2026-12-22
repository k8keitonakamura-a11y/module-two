// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { RichText } from './RichText'
import { FigureView } from './FigureView'

describe('RichText', () => {
  it('keeps a literal dollar sign and renders \\( \\) math with KaTeX', () => {
    const { container } = render(<RichText text={'Cost is $5 and \\(x^2\\)'} />)
    expect(container.textContent).toContain('Cost is $5 and')
    expect(container.querySelectorAll('.katex')).toHaveLength(1)
  })

  it('splits paragraphs and marks blanks', () => {
    const { container } = render(<RichText text={'First line\nsecond line\n\nNew paragraph with ______.'} />)
    expect(container.querySelectorAll('p')).toHaveLength(2)
    expect(container.querySelectorAll('br')).toHaveLength(1)
    expect(container.querySelector('.blank')).not.toBeNull()
  })
})

describe('punctuation after math', () => {
  it('stays with the formula, so it cannot start a new line', () => {
    const { container } = render(<RichText inline text={'If \\( x = 5 \\), stop.'} />)
    expect(container.querySelector('.katex-html')!.textContent!.endsWith(',')).toBe(true)
    expect(container.lastChild!.textContent).toBe(' stop.')
  })
})

describe('fraction size', () => {
  it('shrinks inline fractions by default', () => {
    const { container } = render(<RichText inline text={'\\( \\frac{21}{100} \\)'} />)
    expect(container.querySelector('.mfrac .mtight')).not.toBeNull()
  })
  it('renders full-size fractions when asked (answer choices)', () => {
    const { container } = render(<RichText inline display text={'\\( \\frac{21}{100} \\)'} />)
    expect(container.querySelector('.mfrac')).not.toBeNull()
    expect(container.querySelector('.mfrac .mtight')).toBeNull()
  })
})

describe('FigureView', () => {
  it('draws a table', () => {
    const { container } = render(<FigureView figure={{ kind: 'table', headers: ['x', 'y'], rows: [['1', '2']] }} />)
    expect(container.querySelectorAll('th')).toHaveLength(2)
  })
  it('draws one bar per point', () => {
    const { container } = render(
      <FigureView figure={{ kind: 'bar', xLabel: 'X', yLabel: 'Y', points: [{ x: 'a', y: 1 }, { x: 'b', y: 3 }] }} />,
    )
    expect(container.querySelectorAll('rect.bar')).toHaveLength(2)
  })
  it('labels raw svg figures for screen readers', () => {
    const { getByRole } = render(<FigureView figure={{ kind: 'svg', svg: '<svg></svg>', alt: 'A right triangle' }} />)
    expect(getByRole('img', { name: 'A right triangle' })).toBeTruthy()
  })
})
