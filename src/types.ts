export type Couplet = [string, string]

export interface ChangeNote {
  /** 1-based couplet number */
  couplet: number
  /** 1 or 2 */
  line: number
  original: string
  replacement: string
  why: string
}

export interface PovVersion {
  status: 'draft' | 'approved'
  couplets: Couplet[]
  notes: ChangeNote[]
}

export interface Lens {
  values: string[]
  condemns: string[]
  sources: string[]
  /** One-sentence summary of which version of the character is used as a viewer. */
  summary?: string
}

export interface Character {
  id: string
  name: string
  /** Short name used in headers like "as seen by ___". Defaults to name. */
  shortName?: string
  source: string
  era: string
  accent: string
  outline: string
  /** Short form used for the self header, e.g. "in his own words". */
  pronoun?: 'his' | 'her' | 'their'
  order?: number
  lens: Lens
  ghazal: {
    title?: string
    self: { couplets: Couplet[] }
    povs: Record<string, PovVersion>
  }
}
