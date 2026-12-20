import { RichText } from './RichText'

const FORMULAS: [string, string][] = [
  ['Circle', '\\( A = \\pi r^2 \\), \\( C = 2\\pi r \\)'],
  ['Rectangle', '\\( A = \\ell w \\)'],
  ['Triangle', '\\( A = \\frac{1}{2}bh \\)'],
  ['Pythagorean theorem', '\\( c^2 = a^2 + b^2 \\)'],
  ['Special right triangles', '\\( 30°\\text{-}60°\\text{-}90° \\): sides \\( x, x\\sqrt{3}, 2x \\). \\( 45°\\text{-}45°\\text{-}90° \\): sides \\( s, s, s\\sqrt{2} \\)'],
  ['Rectangular prism', '\\( V = \\ell w h \\)'],
  ['Cylinder', '\\( V = \\pi r^2 h \\)'],
  ['Sphere', '\\( V = \\frac{4}{3}\\pi r^3 \\)'],
  ['Cone', '\\( V = \\frac{1}{3}\\pi r^2 h \\)'],
  ['Pyramid', '\\( V = \\frac{1}{3}\\ell w h \\)'],
]

export function ReferenceSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="ref-title" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head">
          <h2 id="ref-title">Reference</h2>
          <button className="btn quiet" onClick={onClose} autoFocus>Close</button>
        </div>
        <dl className="formulas">
          {FORMULAS.map(([name, f]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd><RichText inline text={f} /></dd>
            </div>
          ))}
        </dl>
        <p className="small">
          <RichText inline text={'A circle has 360 degrees of arc, or \\( 2\\pi \\) radians. The angles in a triangle add up to 180 degrees.'} />
        </p>
      </div>
    </div>
  )
}
