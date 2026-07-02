export interface Settings {
  /** Enter jumps to the next line's indentation instead of typing each space. */
  autoIndent: boolean
  /** Strict: a wrong key doesn't advance — you're stuck until you hit the right one. */
  strict: boolean
}

const KEY = 'codequicker.settings.v1'

const DEFAULTS: Settings = { autoIndent: true, strict: true }

export function loadSettings(): Settings {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return { ...DEFAULTS }
  }
}

export function saveSettings(s: Settings) {
  localStorage.setItem(KEY, JSON.stringify(s))
}
