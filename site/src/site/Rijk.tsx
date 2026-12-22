import { RichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import type { RijkeTekst } from '../lib/types'
import { Foto } from './klein'

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  upload: ({ node }) => {
    const v = node.value as unknown
    if (!v || typeof v !== 'object') return null
    const f = v as { url?: string; alt?: string; width?: number; height?: number }
    return f.url ? <Foto className="rijk__foto" foto={{ url: f.url, alt: f.alt ?? '', width: f.width ?? 1200, height: f.height ?? 800 }} sizes="(max-width: 760px) 100vw, 720px" /> : null
  },
})
export const Rijk = ({ inhoud, className = 'rijk' }: { inhoud: RijkeTekst; className?: string }) => <RichText className={className} converters={converters} data={inhoud as never} />
