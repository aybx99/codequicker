export interface Solution {
  id: string
  title: string
  category: string
  code: string
}

const files = import.meta.glob('./solutions/*.kt', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parse(path: string, raw: string): Solution {
  const id = path.split('/').pop()!.replace(/\.kt$/, '')
  let title = id.replace(/-/g, ' ')
  let category = 'misc'

  const lines = raw.split('\n')
  let start = 0
  for (const line of lines) {
    const m = line.match(/^\/\/\s*(title|category)\s*:\s*(.+)$/)
    if (!m) break
    if (m[1] === 'title') title = m[2].trim()
    else category = m[2].trim()
    start++
  }
  while (start < lines.length && lines[start].trim() === '') start++

  const code = lines
    .slice(start)
    .map((l) => l.replace(/\t/g, '    ').replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n+$/, '')

  return { id, title, category, code }
}

export const SOLUTIONS: Solution[] = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title))
