import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

/** Renders editor-written rich text with the site's typography. */
export function RichTextView({ data, onNavy = false, className = '' }: { data: unknown; onNavy?: boolean; className?: string }) {
  if (!data || typeof data !== 'object') return null
  return (
    <div className={`prose-dt ${onNavy ? 'text-white/90' : ''} ${className}`}>
      <RichText data={data as SerializedEditorState} />
    </div>
  )
}
