import type { Figure } from '../types'
import { RichText } from './RichText'

const W = 440
const H = 270
const M = { top: 16, right: 16, bottom: 48, left: 56 }

function niceTicks(min: number, max: number, count = 5): number[] {
  if (max === min) max = min + 1
  const raw = (max - min) / count
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((s) => s * mag).find((s) => s >= raw) ?? raw
  const start = Math.floor(min / step) * step
  const ticks: number[] = []
  for (let v = start; v <= max + step * 0.001; v += step) ticks.push(Math.round(v * 1e6) / 1e6)
  if (ticks[ticks.length - 1] < max) ticks.push(ticks[ticks.length - 1] + step)
  return ticks
}

function Chart({ figure }: { figure: Extract<Figure, { kind: 'bar' | 'line' | 'scatter' }> }) {
  const pw = W - M.left - M.right
  const ph = H - M.top - M.bottom
  const ys = figure.points.map((p) => p.y)
  const yTicks = niceTicks(Math.min(0, ...ys), Math.max(...ys))
  const y0 = yTicks[0]
  const y1 = yTicks[yTicks.length - 1]
  const sy = (v: number) => M.top + ph - ((v - y0) / (y1 - y0)) * ph

  const categorical = figure.kind === 'bar' || figure.points.some((p) => typeof p.x === 'string')
  let sx: (x: number | string, i: number) => number
  let xTicks: { v: number | string; pos: number }[]
  if (categorical) {
    const band = pw / figure.points.length
    sx = (_x, i) => M.left + band * i + band / 2
    xTicks = figure.points.map((p, i) => ({ v: p.x, pos: sx(p.x, i) }))
  } else {
    const xs = figure.points.map((p) => Number(p.x))
    const t = niceTicks(Math.min(0, ...xs), Math.max(...xs))
    const scale = (v: number) => M.left + ((v - t[0]) / (t[t.length - 1] - t[0])) * pw
    sx = (x) => scale(Number(x))
    xTicks = t.map((v) => ({ v, pos: scale(v) }))
  }
  const band = pw / Math.max(1, figure.points.length)
  const desc = figure.points.map((p) => `${p.x}: ${p.y}`).join('; ')

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${figure.title ?? figure.kind + ' chart'}. ${figure.xLabel} vs ${figure.yLabel}. ${desc}`}>
      {yTicks.map((v) => (
        <g key={`y${v}`}>
          <line x1={M.left} x2={W - M.right} y1={sy(v)} y2={sy(v)} className="grid" />
          <text x={M.left - 6} y={sy(v)} textAnchor="end" dominantBaseline="middle" className="tick">{v}</text>
        </g>
      ))}
      {xTicks.map(({ v, pos }) => (
        <text key={`x${v}`} x={pos} y={H - M.bottom + 16} textAnchor="middle" className="tick">{v}</text>
      ))}
      <line x1={M.left} x2={W - M.right} y1={sy(y0)} y2={sy(y0)} className="axis" />
      <line x1={M.left} x2={M.left} y1={M.top} y2={M.top + ph} className="axis" />
      {figure.kind === 'bar' &&
        figure.points.map((p, i) => {
          const zero = sy(Math.max(0, y0))
          return <rect key={i} className="bar" x={sx(p.x, i) - band * 0.3} width={band * 0.6} y={Math.min(zero, sy(p.y))} height={Math.abs(zero - sy(p.y))} />
        })}
      {figure.kind === 'line' && (
        <polyline className="series" points={figure.points.map((p, i) => `${sx(p.x, i)},${sy(p.y)}`).join(' ')} />
      )}
      {figure.kind !== 'bar' && figure.points.map((p, i) => <circle key={i} className="dot" cx={sx(p.x, i)} cy={sy(p.y)} r={3.5} />)}
      <text x={M.left + pw / 2} y={H - 8} textAnchor="middle" className="axis-label">{figure.xLabel}</text>
      <text transform={`translate(14 ${M.top + ph / 2}) rotate(-90)`} textAnchor="middle" className="axis-label">{figure.yLabel}</text>
    </svg>
  )
}

export function FigureView({ figure }: { figure: Figure }) {
  if (figure.kind === 'table') {
    return (
      <figure className="figure">
        {figure.title && <figcaption><RichText inline text={figure.title} /></figcaption>}
        <table className="data-table">
          <thead>
            <tr>{figure.headers.map((h, i) => <th key={i} scope="col"><RichText inline text={h} /></th>)}</tr>
          </thead>
          <tbody>
            {figure.rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j}><RichText inline text={c} /></td>)}</tr>
            ))}
          </tbody>
        </table>
      </figure>
    )
  }
  if (figure.kind === 'svg') {
    return (
      <figure className="figure">
        <div className="svg-figure" role="img" aria-label={figure.alt} dangerouslySetInnerHTML={{ __html: figure.svg }} />
      </figure>
    )
  }
  return (
    <figure className="figure">
      {figure.title && <figcaption><RichText inline text={figure.title} /></figcaption>}
      <Chart figure={figure} />
    </figure>
  )
}
