export interface RunResult {
  t: number
  wpm: number
  raw: number
  acc: number
  ms: number
  errors: number
}

const KEY = 'codequicker.results.v1'
const MAX_RUNS_PER_PROBLEM = 50

type Store = Record<string, RunResult[]>

function load(): Store {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function resultsFor(id: string): RunResult[] {
  return load()[id] ?? []
}

export function bestWpm(id: string): number {
  return resultsFor(id).reduce((m, r) => Math.max(m, r.wpm), 0)
}

export function saveResult(id: string, r: RunResult) {
  const store = load()
  const list = store[id] ?? []
  list.push(r)
  store[id] = list.slice(-MAX_RUNS_PER_PROBLEM)
  localStorage.setItem(KEY, JSON.stringify(store))
}
