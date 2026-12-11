/** Minimal valid content for each block type, used by integration tests and the seed. */
export const lexical = (text: string) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: [
      {
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        textFormat: 0,
        children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
      },
    ],
  },
})

export function minimalBlock(slug: string): Record<string, unknown> {
  switch (slug) {
    case 'hero':
      return { blockType: slug, heading: 'You are not alone.' }
    case 'richText':
      return { blockType: slug, content: lexical('Hello') }
    case 'quote':
      return { blockType: slug, text: 'Broken crayons still color.' }
    case 'ctaBand':
      return { blockType: slug, heading: 'Reach out when you are ready' }
    case 'form':
      return { blockType: slug, formType: 'general' }
    case 'steps':
      return { blockType: slug, items: [{ title: 'You reach out' }] }
    case 'values':
      return { blockType: slug, items: [{ title: 'Dignity' }] }
    default:
      return { blockType: slug }
  }
}
