/** Tiny builders for Lexical rich text, so seed copy reads like prose. */
type Node = Record<string, unknown>

const text = (t: string, bold = false): Node => ({
  type: 'text',
  text: t,
  format: bold ? 1 : 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})

const base = { format: '', indent: 0, version: 1, direction: 'ltr' as const }

/** A paragraph. Wrap words in **double asterisks** for bold. */
export const p = (s: string): Node => ({
  ...base,
  type: 'paragraph',
  textFormat: 0,
  children: s.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((part) =>
    part.startsWith('**') ? text(part.slice(2, -2), true) : text(part),
  ),
})

export const h = (s: string, tag: 'h2' | 'h3' = 'h3'): Node => ({ ...base, type: 'heading', tag, children: [text(s)] })

export const ul = (items: string[]): Node => ({
  ...base,
  type: 'list',
  listType: 'bullet',
  tag: 'ul',
  start: 1,
  children: items.map((item, i) => ({ ...base, type: 'listitem', value: i + 1, children: [text(item)] })),
})

export const rt = (...children: Node[]) => ({ root: { ...base, type: 'root', children } })
