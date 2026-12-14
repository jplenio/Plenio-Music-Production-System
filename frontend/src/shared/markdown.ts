/**
 * Minimal, safe Markdown rendering for node summaries (headings, lists, bold,
 * inline code, fenced code, pipe tables, https links). Everything is escaped first; no HTML passes through.
 */

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function inline(text: string): string {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    // [text](https://…) - https only (a credit a licence asks for: ACE Music), opened in a new tab
    .replace(/\[([^\]]+)\]\((https:\/\/[^\s()]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
}

// a pipe table row's cells ("| a | b |"); the separator row ("|---|:--|") is null
function tableCells(line: string): string[] | null {
  const cells = line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim())
  return cells.every((cell) => /^:?-{3,}:?$/.test(cell)) ? null : cells
}

export function renderMarkdown(source: string): string {
  const out: string[] = []
  let list = false
  let code: string[] | null = null
  let table: string[][] | null = null
  const closeList = () => {
    if (list) {
      out.push('</ul>')
      list = false
    }
  }
  // the first row is the header (the System Check's tables of templates, model files and hardware)
  const closeTable = () => {
    if (table) {
      const [head, ...body] = table
      const row = (cells: string[], tag: string) => `<tr>${cells.map((cell) => `<${tag}>${inline(cell)}</${tag}>`).join('')}</tr>`
      out.push(`<table><thead>${row(head, 'th')}</thead><tbody>${body.map((cells) => row(cells, 'td')).join('')}</tbody></table>`)
      table = null
    }
  }
  for (const line of source.replace(/\r\n?/g, '\n').split('\n')) {
    if (code !== null) {
      if (line.startsWith('```')) {
        out.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`)
        code = null
      } else {
        code.push(line)
      }
      continue
    }
    if (line.trim().startsWith('|')) {
      closeList()
      const cells = tableCells(line)
      if (cells) (table ??= []).push(cells)
      continue
    }
    closeTable()
    if (line.startsWith('```')) {
      closeList()
      code = []
      continue
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(line)
    if (heading) {
      closeList()
      const level = Math.min(heading[1].length + 2, 6)
      out.push(`<h${level}>${inline(heading[2])}</h${level}>`)
      continue
    }
    const item = /^\s*[-*]\s+(.*)$/.exec(line)
    if (item) {
      if (!list) {
        out.push('<ul>')
        list = true
      }
      out.push(`<li>${inline(item[1])}</li>`)
      continue
    }
    closeList()
    if (line.trim()) out.push(`<p>${inline(line)}</p>`)
  }
  closeList()
  closeTable()
  if (code !== null) out.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`)
  return out.join('')
}
