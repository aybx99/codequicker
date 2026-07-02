import type { Settings } from './settings'

export type CharState = 'pending' | 'correct' | 'incorrect' | 'auto'

export interface KeyOutcome {
  changed: number[]
  finished: boolean
  wrong: boolean
}

/** Gaps longer than this are treated as pauses and excluded from key timing. */
const PAUSE_CUTOFF_MS = 5000

export class Engine {
  readonly code: string
  readonly states: CharState[]
  pos = 0
  /** Strict mode: the current char was mistyped and is flagged until fixed. */
  errorFlag = false
  startTime = 0
  endTime = 0
  correctPresses = 0
  errorPresses = 0
  private readonly missed = new Map<string, number>()
  private readonly keyTime = new Map<string, { total: number; n: number }>()
  private lastKeyAt = 0

  constructor(code: string, private readonly settings: Settings) {
    this.code = code
    this.states = new Array(code.length).fill('pending')
  }

  get started(): boolean {
    return this.startTime > 0
  }

  get finished(): boolean {
    return this.endTime > 0
  }

  elapsedMs(): number {
    if (!this.started) return 0
    return (this.finished ? this.endTime : Date.now()) - this.startTime
  }

  handleKey(raw: string): KeyOutcome | null {
    if (this.finished) return null
    if (raw === 'Backspace') return this.backspace()
    const key = raw === 'Enter' ? '\n' : raw
    if (key.length !== 1) return null

    if (!this.started) this.startTime = Date.now()
    const now = Date.now()
    const expected = this.code[this.pos]
    const changed: number[] = []
    const wrong = key !== expected

    if (!wrong) {
      this.correctPresses++
      if (this.lastKeyAt > 0) {
        const dt = now - this.lastKeyAt
        if (dt < PAUSE_CUTOFF_MS) {
          const rec = this.keyTime.get(expected) ?? { total: 0, n: 0 }
          rec.total += dt
          rec.n++
          this.keyTime.set(expected, rec)
        }
      }
      this.lastKeyAt = now
      this.errorFlag = false
      this.states[this.pos] = 'correct'
      changed.push(this.pos)
      this.pos++
      this.skipIndent(expected, changed)
    } else {
      this.errorPresses++
      this.missed.set(expected, (this.missed.get(expected) ?? 0) + 1)
      this.lastKeyAt = 0
      if (this.settings.strict) {
        this.errorFlag = true
        return { changed, finished: false, wrong }
      }
      this.states[this.pos] = 'incorrect'
      changed.push(this.pos)
      this.pos++
      this.skipIndent(expected, changed)
    }

    if (this.pos >= this.code.length) {
      this.endTime = now
      return { changed, finished: true, wrong }
    }
    return { changed, finished: false, wrong }
  }

  /** With auto-indent on, leading whitespace after a typed newline is free. */
  private skipIndent(crossed: string, changed: number[]) {
    if (crossed !== '\n' || !this.settings.autoIndent) return
    while (this.pos < this.code.length && this.code[this.pos] === ' ') {
      this.states[this.pos] = 'auto'
      changed.push(this.pos)
      this.pos++
    }
  }

  private backspace(): KeyOutcome | null {
    if (this.errorFlag) {
      this.errorFlag = false
      return { changed: [], finished: false, wrong: false }
    }
    if (this.pos === 0) return null
    const changed: number[] = []
    this.pos--
    while (this.pos > 0 && this.states[this.pos] === 'auto') {
      this.states[this.pos] = 'pending'
      changed.push(this.pos)
      this.pos--
    }
    this.states[this.pos] = 'pending'
    changed.push(this.pos)
    return { changed, finished: false, wrong: false }
  }

  wpm(): number {
    const min = this.elapsedMs() / 60000
    return min > 0 ? this.correctPresses / 5 / min : 0
  }

  rawWpm(): number {
    const min = this.elapsedMs() / 60000
    return min > 0 ? (this.correctPresses + this.errorPresses) / 5 / min : 0
  }

  accuracy(): number {
    const total = this.correctPresses + this.errorPresses
    return total > 0 ? (this.correctPresses / total) * 100 : 100
  }

  slowestKeys(limit = 5): Array<{ key: string; avgMs: number }> {
    return [...this.keyTime.entries()]
      .filter(([, v]) => v.n >= 2)
      .map(([key, v]) => ({ key, avgMs: v.total / v.n }))
      .sort((a, b) => b.avgMs - a.avgMs)
      .slice(0, limit)
  }

  missedKeys(limit = 5): Array<{ key: string; count: number }> {
    return [...this.missed.entries()]
      .map(([key, count]) => ({ key, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit)
  }
}
