export type Route = 'easy' | 'hard'

export interface Score {
  estimate: number
  low: number
  high: number
}

/** Harder second module when at least 60% of module 1 is right. */
export function routeFor(correct: number, total: number): Route {
  return correct >= Math.round(0.6 * total) ? 'hard' : 'easy'
}

const RANGES: Record<Route, [number, number]> = { easy: [200, 620], hard: [380, 800] }

/** Rough section estimate from raw correct over both modules. Not the official scale. */
export function scoreSection(route: Route, correct: number, total: number): Score {
  const [lo, hi] = RANGES[route]
  const frac = total > 0 ? correct / total : 0
  const estimate = Math.round((lo + (hi - lo) * frac) / 10) * 10
  return {
    estimate,
    low: Math.max(200, estimate - 30),
    high: Math.min(800, estimate + 30),
  }
}
