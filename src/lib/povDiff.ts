import { diffWords } from 'diff'
import type { ChangeNote } from '../types'

export interface Segment {
  text: string
  changed: boolean
  /** Text from the self version that this changed segment replaced (from the diff). */
  removed?: string
  note?: ChangeNote
}

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function findNote(notes: ChangeNote[], couplet: number, line: number, text: string): ChangeNote | undefined {
  const t = normalize(text)
  if (!t) return undefined
  const candidates = notes.filter((n) => n.couplet === couplet && n.line === line)
  return (
    candidates.find((n) => normalize(n.replacement) === t) ??
    candidates.find((n) => ` ${normalize(n.replacement)} `.includes(` ${t} `)) ??
    candidates.find((n) => ` ${t} `.includes(` ${normalize(n.replacement)} `))
  )
}

/**
 * Word-diff one POV line against the matching self line.
 * Returns the POV line split into unchanged and changed segments.
 */
export function diffLine(selfLine: string, povLine: string, notes: ChangeNote[], couplet: number, line: number): Segment[] {
  const parts = diffWords(selfLine, povLine)
  const out: Segment[] = []
  let pendingRemoved = ''
  for (const p of parts) {
    if (p.removed) {
      pendingRemoved += p.value
      continue
    }
    if (p.added) {
      // Punctuation- or space-only changes are not worth highlighting.
      if (!normalize(p.value)) {
        out.push({ text: p.value, changed: false })
      } else {
        out.push({
          text: p.value,
          changed: true,
          removed: pendingRemoved.trim() || undefined,
          note: findNote(notes, couplet, line, p.value),
        })
      }
      pendingRemoved = ''
      continue
    }
    pendingRemoved = ''
    out.push({ text: p.value, changed: false })
  }
  // Merge neighbouring unchanged segments for cleaner markup.
  const merged: Segment[] = []
  for (const s of out) {
    const last = merged[merged.length - 1]
    if (last && !last.changed && !s.changed) last.text += s.text
    else merged.push({ ...s })
  }
  return merged
}
