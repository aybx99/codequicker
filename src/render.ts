import type { CharState } from './engine'
import { tokenize } from './tokenizer'

export interface RenderedCode {
  codeEl: HTMLElement
  caretEl: HTMLElement
  chars: HTMLElement[]
}

export function renderCode(code: string, windowEl: HTMLElement): RenderedCode {
  const types = tokenize(code)
  windowEl.replaceChildren()

  const codeEl = document.createElement('div')
  codeEl.className = 'code'
  const caretEl = document.createElement('div')
  caretEl.className = 'caret'
  codeEl.appendChild(caretEl)

  const chars: HTMLElement[] = []
  let lineEl = newLine(codeEl)

  for (let i = 0; i < code.length; i++) {
    const ch = code[i]
    const span = document.createElement('span')
    if (ch === '\n') {
      span.className = 'char newline pending'
      lineEl.appendChild(span)
      lineEl = newLine(codeEl)
    } else {
      span.className = `char tok-${types[i]} pending`
      span.textContent = ch
      lineEl.appendChild(span)
    }
    chars.push(span)
  }

  windowEl.appendChild(codeEl)
  return { codeEl, caretEl, chars }
}

function newLine(codeEl: HTMLElement): HTMLElement {
  const el = document.createElement('div')
  el.className = 'line'
  codeEl.appendChild(el)
  return el
}

export function setStates(rc: RenderedCode, states: readonly CharState[], indices: number[]) {
  for (const i of indices) {
    const span = rc.chars[i]
    span.classList.remove('pending', 'correct', 'incorrect', 'auto')
    span.classList.add(states[i])
  }
}

export function positionCaret(rc: RenderedCode, pos: number, windowEl: HTMLElement) {
  const last = rc.chars.length - 1
  const target = rc.chars[Math.min(pos, last)]
  const x = target.offsetLeft + (pos > last ? target.offsetWidth : 0)
  const y = target.offsetTop
  rc.caretEl.style.transform = `translate(${x}px, ${y}px)`

  const line = target.parentElement as HTMLElement
  const shift = Math.max(0, line.offsetTop + line.offsetHeight / 2 - windowEl.clientHeight * 0.45)
  rc.codeEl.style.transform = `translateY(${-shift}px)`
}
