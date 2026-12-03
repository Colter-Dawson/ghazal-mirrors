import { useEffect, useState, type CSSProperties } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { characters, displayName, getCharacter } from '../data'
import Outline from '../components/Outline'
import Poem from '../components/Poem'
import ReadAloud from '../components/ReadAloud'
import type { Character } from '../types'

export default function CharacterPage() {
  const { id } = useParams()
  const [params, setParams] = useSearchParams()
  const subject = getCharacter(id)
  const [showChanges, setShowChanges] = useState(true)

  const povId = params.get('pov')
  const viewer = povId && povId !== subject?.id ? getCharacter(povId) : undefined
  const pov = viewer ? subject?.ghazal.povs[viewer.id] : undefined

  useEffect(() => {
    if (!subject) return
    document.title = viewer ? `${displayName(subject)}, seen by ${displayName(viewer)} · Ghazal Mirrors` : `${subject.name} · Ghazal Mirrors`
  }, [subject, viewer])

  if (!subject) {
    return (
      <div className="page narrow">
        <h1>Character not found</h1>
        <p><Link to="/">Back to the characters</Link></p>
      </div>
    )
  }

  const others = characters.filter((c) => c.id !== subject.id)
  const pronoun = subject.pronoun ?? 'their'
  const heading = viewer ? (
    <>
      {displayName(subject)}, <em>as seen by {displayName(viewer)}</em>
    </>
  ) : (
    <>
      {subject.name}, <em>in {pronoun} own words</em>
    </>
  )
  const plainHeading = viewer ? `${displayName(subject)}, as seen by ${displayName(viewer)}` : `${subject.name}, in ${pronoun} own words`
  const poemText = (pov?.couplets ?? subject.ghazal.self.couplets).map((c) => c.join(' ')).join('\n\n')
  const lensOwner: Character = viewer ?? subject

  const select = (vid: string | null) => {
    const next = new URLSearchParams(params)
    if (vid) next.set('pov', vid)
    else next.delete('pov')
    setParams(next, { replace: false })
  }

  return (
    <div className="page character-page" style={{ '--subject': subject.accent } as CSSProperties}>
      <Link to="/" className="back-link">← All characters</Link>

      <div className="character-layout">
        <section className="poem-column" aria-labelledby="poem-heading">
          <div className="poem-header">
            <Outline character={subject} size="sm" decorative />
            <div>
              <p className="poem-source">{subject.source} · {subject.era}</p>
              <h1 id="poem-heading">{heading}</h1>
            </div>
          </div>

          <div className="poem-tools">
            {viewer && pov && pov.status === 'draft' && (
              <span className="badge" title="This point-of-view version is a draft awaiting the author's approval.">Draft</span>
            )}
            {viewer && pov && (
              <label className="toggle">
                <input type="checkbox" checked={showChanges} onChange={(e) => setShowChanges(e.target.checked)} />
                Show changes
              </label>
            )}
            {(!viewer || pov) && <ReadAloud text={poemText} label={plainHeading} />}
          </div>

          <div className="poem-region" aria-live="polite" aria-atomic="true" aria-label={plainHeading}>
            {viewer && !pov ? (
              <p className="coming-soon">{viewer.name}'s view of {displayName(subject)} is coming soon.</p>
            ) : (
              <div className="fade" key={viewer?.id ?? 'self'}>
                <Poem subject={subject} viewer={viewer} pov={pov} showChanges={showChanges} />
              </div>
            )}
          </div>

          {viewer && pov && showChanges && (
            <p className="hint">Underlined words differ from {displayName(subject)}'s own version. Hover over one, tap it, or tab to it to read why.</p>
          )}

          <details className="lens" style={{ '--accent': lensOwner.accent } as CSSProperties}>
            <summary>{viewer ? `${viewer.shortName ?? viewer.name}'s lens: what this viewer values` : `${subject.shortName ?? subject.name}'s own values`}</summary>
            {lensOwner.lens.summary && <p className="lens-summary">{lensOwner.lens.summary}</p>}
            <div className="lens-grid">
              <div>
                <h3>Values</h3>
                <ul>{lensOwner.lens.values.map((v) => <li key={v}>{v}</li>)}</ul>
              </div>
              <div>
                <h3>Condemns</h3>
                <ul>{lensOwner.lens.condemns.map((v) => <li key={v}>{v}</li>)}</ul>
              </div>
            </div>
            <h3>Sources</h3>
            <ul className="lens-sources">{lensOwner.lens.sources.map((v) => <li key={v}>{v}</li>)}</ul>
            {viewer && (
              <p className="lens-note">
                {viewer.name} never met {displayName(subject)}. This version judges {displayName(subject)} by {viewer.shortName ?? viewer.name}'s values, not by anything they witnessed.
              </p>
            )}
          </details>
        </section>

        <aside className="pov-sidebar" aria-label="Choose a point of view">
          <h2>Point of view</h2>
          <ul>
            <li>
              <button
                type="button"
                className={`pov-item ${!viewer ? 'active' : ''}`}
                aria-current={!viewer ? 'true' : undefined}
                style={{ '--accent': subject.accent } as CSSProperties}
                onClick={() => select(null)}
              >
                <Outline character={subject} size="sm" decorative />
                <span>
                  <span className="pov-name">Self</span>
                  <span className="pov-sub">{displayName(subject)}'s own words</span>
                </span>
              </button>
            </li>
            {others.map((o) => {
              const has = Boolean(subject.ghazal.povs[o.id])
              const active = viewer?.id === o.id
              return (
                <li key={o.id}>
                  <button
                    type="button"
                    className={`pov-item ${active ? 'active' : ''}`}
                    aria-current={active ? 'true' : undefined}
                    style={{ '--accent': o.accent } as CSSProperties}
                    onClick={() => select(o.id)}
                  >
                    <Outline character={o} size="sm" decorative />
                    <span>
                      <span className="pov-name">{o.shortName ?? o.name}</span>
                      <span className="pov-sub">{has ? `as ${o.pronoun === 'her' ? 'she' : o.pronoun === 'his' ? 'he' : 'they'} would see it` : 'Coming soon'}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </aside>
      </div>
    </div>
  )
}
