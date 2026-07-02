import './style.css'
import { Engine } from './engine'
import { positionCaret, renderCode, setStates, type RenderedCode } from './render'
import { loadSettings, saveSettings, type Settings } from './settings'
import { SOLUTIONS, type Solution } from './solutions'
import { bestWpm, resultsFor, saveResult } from './stats'

type Screen = 'typing' | 'results' | 'menu'

const $ = (id: string): HTMLElement => document.getElementById(id)!

const els = {
  live: $('live'),
  liveWpm: $('live-wpm'),
  liveAcc: $('live-acc'),
  liveTime: $('live-time'),
  title: $('problem-title'),
  category: $('problem-category'),
  pb: $('problem-pb'),
  window: $('code-window'),
  results: $('results'),
  resTitle: $('res-title'),
  resBadge: $('res-pb-badge'),
  resWpm: $('res-wpm'),
  resDelta: $('res-delta'),
  resAcc: $('res-acc'),
  resTime: $('res-time'),
  resRaw: $('res-raw'),
  resHistory: $('res-history'),
  resSlow: $('res-slow'),
  resMissed: $('res-missed'),
  menu: $('menu'),
  menuList: $('menu-list'),
  menuSettings: $('menu-settings'),
  menuRandom: $('menu-random'),
}

let settings: Settings = loadSettings()
let screen: Screen = 'typing'
let current: Solution
let engine: Engine
let rc: RenderedCode
let flagged = -1
let blinkTimer = 0

function show(next: Screen) {
  screen = next
  els.results.classList.toggle('hidden', next !== 'results')
  els.menu.classList.toggle('hidden', next !== 'menu')
}

function loadProblem(sol: Solution) {
  current = sol
  engine = new Engine(sol.code, settings)
  rc = renderCode(sol.code, els.window)
  flagged = -1
  els.title.textContent = sol.title
  els.category.textContent = sol.category
  const pb = bestWpm(sol.id)
  els.pb.textContent = pb > 0 ? `best ${Math.round(pb)} wpm` : ''
  updateLive()
  positionCaret(rc, 0, els.window)
}

function pickRandom(): Solution {
  return SOLUTIONS[Math.floor(Math.random() * SOLUTIONS.length)]
}

function nextRandom() {
  if (SOLUTIONS.length < 2) {
    loadProblem(current)
    return
  }
  let next = current
  while (next.id === current.id) next = pickRandom()
  loadProblem(next)
}

function fmtTime(ms: number): string {
  const s = Math.round(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

function updateLive() {
  els.live.classList.toggle('active', engine.started && !engine.finished)
  els.liveWpm.textContent = String(Math.round(engine.wpm()))
  els.liveAcc.textContent = String(Math.round(engine.accuracy()))
  els.liveTime.textContent = fmtTime(engine.elapsedMs())
}

setInterval(() => {
  if (screen === 'typing' && engine.started && !engine.finished) updateLive()
}, 250)

const KEY_LABELS: Record<string, string> = { ' ': 'space', '\n': 'enter' }
const keyLabel = (k: string) => KEY_LABELS[k] ?? k

function finish() {
  const wpm = engine.wpm()
  const prevBest = bestWpm(current.id)
  const prevRuns = resultsFor(current.id)
  saveResult(current.id, {
    t: Date.now(),
    wpm,
    raw: engine.rawWpm(),
    acc: engine.accuracy(),
    ms: engine.elapsedMs(),
    errors: engine.errorPresses,
  })

  els.resTitle.textContent = current.title
  els.resBadge.classList.toggle('hidden', !(prevBest > 0 && wpm > prevBest))
  els.resWpm.textContent = String(Math.round(wpm))
  els.resAcc.textContent = `${Math.round(engine.accuracy())}%`
  els.resTime.textContent = fmtTime(engine.elapsedMs())
  els.resRaw.textContent = String(Math.round(engine.rawWpm()))

  if (prevBest > 0) {
    const d = Math.round(wpm - prevBest)
    els.resDelta.textContent = `${d > 0 ? '+' : ''}${d} vs best`
    els.resDelta.className = 'tile-delta ' + (d > 0 ? 'up' : d < 0 ? 'down' : '')
  } else {
    els.resDelta.textContent = 'first run'
    els.resDelta.className = 'tile-delta'
  }

  renderHistory([...prevRuns.slice(-9).map((r) => r.wpm), wpm])
  renderKeys(
    els.resSlow,
    engine.slowestKeys().map((k) => [keyLabel(k.key), `${Math.round(k.avgMs)} ms`]),
  )
  renderKeys(
    els.resMissed,
    engine.missedKeys().map((k) => [keyLabel(k.key), `×${k.count}`]),
  )
  show('results')
}

function renderHistory(wpms: number[]) {
  els.resHistory.replaceChildren()
  const max = Math.max(...wpms, 1)
  wpms.forEach((w, i) => {
    const bar = document.createElement('div')
    bar.className = 'bar' + (i === wpms.length - 1 ? ' bar-current' : '')
    bar.style.height = `${Math.max(6, (w / max) * 100)}%`
    bar.title = `${Math.round(w)} wpm`
    els.resHistory.appendChild(bar)
  })
}

function renderKeys(container: HTMLElement, rows: Array<[string, string]>) {
  container.replaceChildren()
  if (rows.length === 0) {
    const none = document.createElement('span')
    none.className = 'key-none'
    none.textContent = 'none — clean run'
    container.appendChild(none)
    return
  }
  for (const [key, value] of rows) {
    const chip = document.createElement('span')
    chip.className = 'key-chip'
    const k = document.createElement('kbd')
    k.textContent = key
    const v = document.createElement('span')
    v.textContent = value
    chip.append(k, v)
    container.appendChild(chip)
  }
}

function buildMenu() {
  els.menuSettings.replaceChildren(
    settingChip(`auto-indent: ${settings.autoIndent ? 'on' : 'off'}`, () => {
      settings = { ...settings, autoIndent: !settings.autoIndent }
      saveSettings(settings)
      loadProblem(current)
      buildMenu()
    }),
    settingChip(`errors: ${settings.strict ? 'strict' : 'relaxed'}`, () => {
      settings = { ...settings, strict: !settings.strict }
      saveSettings(settings)
      loadProblem(current)
      buildMenu()
    }),
  )

  els.menuList.replaceChildren()
  const cats = [...new Set(SOLUTIONS.map((s) => s.category))]
  for (const cat of cats) {
    const head = document.createElement('div')
    head.className = 'menu-cat'
    head.textContent = cat
    els.menuList.appendChild(head)
    for (const sol of SOLUTIONS.filter((s) => s.category === cat)) {
      const row = document.createElement('button')
      row.className = 'menu-item' + (sol.id === current.id ? ' active' : '')
      const name = document.createElement('span')
      name.textContent = sol.title
      const best = document.createElement('span')
      best.className = 'menu-best'
      const pb = bestWpm(sol.id)
      best.textContent = pb > 0 ? `${Math.round(pb)} wpm` : ''
      row.append(name, best)
      row.addEventListener('click', () => {
        loadProblem(sol)
        show('typing')
      })
      els.menuList.appendChild(row)
    }
  }
}

function settingChip(label: string, onClick: () => void): HTMLElement {
  const b = document.createElement('button')
  b.className = 'chip chip-btn'
  b.textContent = label
  b.addEventListener('click', onClick)
  return b
}

els.menuRandom.addEventListener('click', () => {
  nextRandom()
  show('typing')
})
els.menu.addEventListener('click', (e) => {
  if (e.target === els.menu) show('typing')
})

document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return

  if (e.key === 'Tab') {
    e.preventDefault()
    if (screen === 'menu') return
    loadProblem(current)
    show('typing')
    return
  }

  if (e.key === 'Escape') {
    e.preventDefault()
    if (screen === 'menu') {
      show('typing')
    } else {
      buildMenu()
      show('menu')
    }
    return
  }

  if (screen === 'menu') return

  if (screen === 'results') {
    if (e.key === 'Enter') {
      e.preventDefault()
      nextRandom()
      show('typing')
    }
    return
  }

  if (e.key !== 'Backspace' && e.key !== 'Enter' && e.key.length !== 1) return
  e.preventDefault()

  const outcome = engine.handleKey(e.key)
  if (!outcome) return

  rc.caretEl.classList.add('typing')
  window.clearTimeout(blinkTimer)
  blinkTimer = window.setTimeout(() => rc.caretEl.classList.remove('typing'), 600)

  setStates(rc, engine.states, outcome.changed)
  if (flagged >= 0) {
    rc.chars[flagged]?.classList.remove('flagged')
    flagged = -1
  }
  if (engine.errorFlag) {
    flagged = engine.pos
    rc.chars[flagged]?.classList.add('flagged')
  }
  positionCaret(rc, engine.pos, els.window)
  updateLive()
  if (outcome.finished) finish()
})

if (SOLUTIONS.length === 0) {
  document.body.innerHTML =
    '<p style="padding:2rem;font-family:monospace">No solutions found — add .kt files to src/solutions/</p>'
} else {
  loadProblem(pickRandom())
  show('typing')
}

// state handle for automated end-to-end checks
;(window as unknown as Record<string, unknown>).__cq = {
  get engine() {
    return engine
  },
  get current() {
    return current
  },
  get screen() {
    return screen
  },
}
