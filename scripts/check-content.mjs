// Content checks for Ghazal Mirrors. Run: npm run check
import fs from 'node:fs'
import path from 'node:path'
import { diffWords } from 'diff'

const MAX_CHANGED_WORDS_PER_LINE = 4
const dir = 'src/data/characters'
const norm = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim()
const words = (s) => norm(s).split(' ').filter(Boolean)

const chars = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))
const ids = chars.map((c) => c.id)
let errors = 0
const err = (m) => { errors++; console.log('  ✗ ' + m) }

// Self text vs ghazals.txt (the source of truth for Colter's wording)
const txt = fs.readFileSync('ghazals.txt', 'utf8').replace(/\r/g, '')
const txtLines = new Set(txt.split('\n').map((l) => l.trim()).filter(Boolean))

for (const c of chars) {
  console.log(`\n${c.name}`)
  const self = c.ghazal.self.couplets
  const radif = words(self.at(-1).at(-1)).at(-1)
  for (const [i, cp] of self.entries()) for (const l of cp) if (!txtLines.has(l)) err(`self couplet ${i + 1} not found verbatim in ghazals.txt: "${l}"`)
  if (!fs.existsSync(path.join('public', c.outline))) err(`missing outline ${c.outline}`)

  for (const viewer of ids.filter((v) => v !== c.id)) {
    const pov = c.ghazal.povs[viewer]
    if (!pov) { console.log(`  · no POV from ${viewer} yet`); continue }
    if (pov.couplets.length !== self.length) err(`${viewer}: ${pov.couplets.length} couplets, self has ${self.length}`)
    let totalChanged = 0
    const usedNotes = new Set()
    pov.couplets.forEach((cp, ci) => cp.forEach((line, li) => {
      const selfLine = self[ci]?.[li] ?? ''
      // The radif (refrain) must be kept wherever the self line ends with it.
      const a = words(selfLine).at(-1), b = words(line).at(-1)
      if (a === radif && b !== radif) err(`${viewer} c${ci + 1}l${li + 1}: refrain "${radif}" dropped (ends "${b}")`)
      let changed = 0
      for (const p of diffWords(selfLine, line)) {
        if (!p.added || !norm(p.value)) continue
        changed += words(p.value).length
        const t = norm(p.value)
        const note = pov.notes.find((n) => n.couplet === ci + 1 && n.line === li + 1 && (norm(n.replacement) === t || ` ${norm(n.replacement)} `.includes(` ${t} `) || ` ${t} `.includes(` ${norm(n.replacement)} `)))
        if (!note) err(`${viewer} c${ci + 1}l${li + 1}: change "${p.value.trim()}" has no note`)
        else usedNotes.add(note)
      }
      if (changed > MAX_CHANGED_WORDS_PER_LINE) err(`${viewer} c${ci + 1}l${li + 1}: ${changed} words changed (max ${MAX_CHANGED_WORDS_PER_LINE})`)
      totalChanged += changed
    }))
    for (const n of pov.notes) if (!usedNotes.has(n)) err(`${viewer}: note "${n.replacement}" (c${n.couplet}l${n.line}) matches no change`)
    const totalWords = pov.couplets.flat().reduce((s, l) => s + words(l).length, 0)
    console.log(`  · ${viewer}: ${totalChanged}/${totalWords} words changed (${Math.round((100 * totalChanged) / totalWords)}%), ${pov.notes.length} notes, ${pov.status}`)
  }
}
console.log(errors ? `\n${errors} problem(s)` : '\nAll checks passed')
process.exit(errors ? 1 : 0)
