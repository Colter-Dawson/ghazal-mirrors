import type { Character } from '../types'

// Every JSON file in ./characters is a character. Adding one = adding a file + an outline SVG.
const modules = import.meta.glob<{ default: Character }>('./characters/*.json', { eager: true })

export const characters: Character[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.name.localeCompare(b.name))

export function getCharacter(id: string | undefined): Character | undefined {
  return characters.find((c) => c.id === id)
}

export function displayName(c: Character): string {
  return c.shortName ?? c.name
}

/** Resolve an outline path against the deploy base so it works from any subfolder. */
export function assetUrl(path: string): string {
  // Absolute URL, so it also works inside CSS (mask-image), which resolves relative URLs against the stylesheet.
  const base = new URL(import.meta.env.BASE_URL, window.location.href)
  return new URL(path.replace(/^\//, ''), base).href
}
