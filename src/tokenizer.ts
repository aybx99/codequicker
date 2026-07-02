export type TokenType =
  | 'keyword'
  | 'type'
  | 'function'
  | 'string'
  | 'template'
  | 'number'
  | 'comment'
  | 'annotation'
  | 'operator'
  | 'punct'
  | 'ident'
  | 'ws'

const KEYWORDS = new Set([
  'as', 'break', 'class', 'continue', 'do', 'else', 'false', 'for', 'fun',
  'if', 'in', 'interface', 'is', 'null', 'object', 'package', 'return',
  'super', 'this', 'throw', 'true', 'try', 'typealias', 'val', 'var',
  'when', 'while', 'by', 'catch', 'constructor', 'finally', 'get', 'import',
  'init', 'set', 'where', 'abstract', 'annotation', 'companion', 'const',
  'crossinline', 'data', 'enum', 'external', 'final', 'infix', 'inline',
  'inner', 'internal', 'lateinit', 'noinline', 'open', 'operator', 'out',
  'override', 'private', 'protected', 'public', 'reified', 'sealed',
  'suspend', 'tailrec', 'vararg', 'it',
])

const OPERATOR_CHARS = '+-*/%=<>!&|?:.^~\\'
const PUNCT_CHARS = '(){}[],;'

const isIdStart = (ch: string) => /[A-Za-z_]/.test(ch)
const isIdPart = (ch: string) => /[A-Za-z0-9_]/.test(ch)

/** Returns one TokenType per character of `code`. */
export function tokenize(code: string): TokenType[] {
  const types: TokenType[] = new Array(code.length).fill('ws')
  const mark = (start: number, end: number, t: TokenType) => {
    for (let k = start; k < end; k++) types[k] = t
  }

  let i = 0
  let prevWord = ''

  while (i < code.length) {
    const c = code[i]

    if (c === ' ' || c === '\n' || c === '\t' || c === '\r') {
      i++
      continue
    }

    if (c === '/' && code[i + 1] === '/') {
      const s = i
      while (i < code.length && code[i] !== '\n') i++
      mark(s, i, 'comment')
      prevWord = ''
      continue
    }

    if (c === '/' && code[i + 1] === '*') {
      const s = i
      i += 2
      while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) i++
      i = Math.min(code.length, i + 2)
      mark(s, i, 'comment')
      prevWord = ''
      continue
    }

    if (c === '"') {
      const s = i
      if (code.startsWith('"""', i)) {
        i += 3
        while (i < code.length && !code.startsWith('"""', i)) i++
        i = Math.min(code.length, i + 3)
      } else {
        i++
        while (i < code.length && code[i] !== '"' && code[i] !== '\n') {
          if (code[i] === '\\') i++
          i++
        }
        if (code[i] === '"') i++
      }
      mark(s, i, 'string')
      const seg = code.slice(s, i)
      const re = /\$\{[^}]*\}|\$[A-Za-z_][A-Za-z0-9_]*/g
      let m: RegExpExecArray | null
      while ((m = re.exec(seg))) mark(s + m.index, s + m.index + m[0].length, 'template')
      prevWord = ''
      continue
    }

    if (c === "'") {
      const s = i
      i++
      if (code[i] === '\\') i++
      i++
      if (code[i] === "'") i++
      mark(s, Math.min(i, code.length), 'string')
      prevWord = ''
      continue
    }

    if (/[0-9]/.test(c)) {
      const s = i
      if (c === '0' && (code[i + 1] === 'x' || code[i + 1] === 'X')) {
        i += 2
        while (i < code.length && /[0-9a-fA-F_]/.test(code[i])) i++
      } else {
        while (i < code.length && /[0-9_]/.test(code[i])) i++
        if (code[i] === '.' && /[0-9]/.test(code[i + 1] ?? '')) {
          i++
          while (i < code.length && /[0-9_]/.test(code[i])) i++
        }
      }
      if (/[LfF]/.test(code[i] ?? '')) i++
      mark(s, i, 'number')
      prevWord = ''
      continue
    }

    if (c === '@' && isIdStart(code[i + 1] ?? '')) {
      const s = i
      i++
      while (i < code.length && isIdPart(code[i])) i++
      mark(s, i, 'annotation')
      prevWord = ''
      continue
    }

    if (c === '`') {
      const s = i
      i++
      while (i < code.length && code[i] !== '`') i++
      i = Math.min(code.length, i + 1)
      mark(s, i, 'ident')
      prevWord = ''
      continue
    }

    if (isIdStart(c)) {
      const s = i
      while (i < code.length && isIdPart(code[i])) i++
      const word = code.slice(s, i)
      let t: TokenType
      if (KEYWORDS.has(word)) {
        t = 'keyword'
      } else if (prevWord === 'fun') {
        t = 'function'
      } else if (prevWord === 'class' || prevWord === 'object' || prevWord === 'interface') {
        t = 'type'
      } else if (/[A-Z]/.test(word[0])) {
        t = 'type'
      } else {
        let j = i
        while (code[j] === ' ') j++
        // lowercase identifier applied to args or a trailing lambda is a call
        t = code[j] === '(' || code[j] === '{' ? 'function' : 'ident'
      }
      mark(s, i, t)
      prevWord = word
      continue
    }

    if (PUNCT_CHARS.includes(c)) {
      types[i] = 'punct'
      i++
      prevWord = ''
      continue
    }

    const s = i
    while (i < code.length && OPERATOR_CHARS.includes(code[i])) i++
    if (i === s) {
      types[i] = 'ident'
      i++
    } else {
      mark(s, i, 'operator')
    }
    prevWord = ''
  }

  return types
}
