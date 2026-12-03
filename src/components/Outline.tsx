import type { CSSProperties } from 'react'
import { assetUrl } from '../data'
import type { Character } from '../types'

/** Draws the character's line-art SVG in their accent color (the SVG is used as a mask). */
export default function Outline({ character, size = 'lg', decorative = false }: { character: Character; size?: 'sm' | 'lg'; decorative?: boolean }) {
  const url = `url("${assetUrl(character.outline)}")`
  const style = { '--mask': url, '--accent': character.accent } as CSSProperties
  return (
    <span
      className={`outline outline-${size}`}
      style={style}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': `Outline drawing of ${character.name}` })}
    />
  )
}
