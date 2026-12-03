import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react'
import { diffLine, type Segment } from '../lib/povDiff'
import type { Character, Couplet, PovVersion } from '../types'

interface Props {
  subject: Character
  viewer?: Character
  pov?: PovVersion
  showChanges: boolean
}

interface OpenTip {
  key: string
  seg: Segment
  el: HTMLElement
}

export default function Poem({ subject, viewer, pov, showChanges }: Props) {
  const self = subject.ghazal.self.couplets
  const couplets: Couplet[] = pov?.couplets ?? self
  const tipId = useId()
  const [tip, setTip] = useState<OpenTip | null>(null)
  const lastPointer = useRef<string>('mouse')

  const lines = useMemo(
    () =>
      couplets.map((cp, ci) =>
        cp.map((line, li) =>
          pov ? diffLine(self[ci]?.[li] ?? '', line, pov.notes, ci + 1, li + 1) : [{ text: line, changed: false } as Segment],
        ),
      ),
    [couplets, pov, self],
  )

  const close = useCallback(() => setTip(null), [])

  useEffect(() => {
    if (!tip) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest('.change, .tooltip')) close()
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [tip, close])

  useEffect(() => {
    close()
  }, [pov, showChanges, close])

  const open = (key: string, seg: Segment, el: HTMLElement) => setTip({ key, seg, el })

  const accentStyle = { '--accent': viewer?.accent ?? subject.accent } as CSSProperties

  return (
    <div className={`poem ${showChanges ? 'show-changes' : ''}`} style={accentStyle}>
      {lines.map((couplet, ci) => (
        <p className="couplet" key={ci}>
          <span className="couplet-num" aria-hidden="true">{ci + 1}</span>
          {couplet.map((segs, li) => (
            <span className="line" key={li}>
              {segs.map((seg, si) => {
                const key = `${ci}-${li}-${si}`
                if (!seg.changed || !showChanges) return <span key={si}>{seg.text}</span>
                const lead = seg.text.match(/^\s*/)?.[0] ?? ''
                const trail = seg.text.match(/\s*$/)?.[0] ?? ''
                const word = seg.text.trim()
                const isOpen = tip?.key === key
                return (
                  <span key={si}>
                    {lead}
                    <button
                      type="button"
                      className={`change ${isOpen ? 'open' : ''}`}
                      aria-describedby={isOpen ? tipId : undefined}
                      aria-expanded={isOpen}
                      onPointerDown={(e) => (lastPointer.current = e.pointerType)}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && open(key, seg, e.currentTarget)}
                      onPointerLeave={(e) => e.pointerType === 'mouse' && close()}
                      onFocus={(e) => open(key, seg, e.currentTarget)}
                      onBlur={close}
                      onClick={(e) => {
                        if (lastPointer.current === 'mouse') open(key, seg, e.currentTarget)
                        else if (isOpen) close()
                        else open(key, seg, e.currentTarget)
                        lastPointer.current = 'mouse'
                      }}
                    >
                      {word}
                    </button>
                    {trail}
                  </span>
                )
              })}
            </span>
          ))}
        </p>
      ))}
      {tip && viewer && <Tooltip id={tipId} tip={tip} viewer={viewer} />}
    </div>
  )
}

function Tooltip({ id, tip, viewer }: { id: string; tip: OpenTip; viewer: Character }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null)

  useEffect(() => {
    // Position next to the word; follow it when the page scrolls or resizes.
    const place = () => {
      const el = ref.current
      if (!el) return
      const rect = tip.el.getBoundingClientRect()
      const w = el.offsetWidth
      const h = el.offsetHeight
      const margin = 10
      let left = rect.left + rect.width / 2 - w / 2
      left = Math.max(margin, Math.min(left, window.innerWidth - w - margin))
      let top = rect.bottom + 8
      if (top + h > window.innerHeight - margin) top = rect.top - h - 8
      setPos({ left, top: Math.max(margin, top) })
    }
    place()
    window.addEventListener('scroll', place, { passive: true })
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('scroll', place)
      window.removeEventListener('resize', place)
    }
  }, [tip])

  const original = tip.seg.note?.original || tip.seg.removed
  const replacement = tip.seg.text.trim()
  return (
    <div
      ref={ref}
      id={id}
      role="tooltip"
      className="tooltip"
      style={{ left: pos?.left ?? -9999, top: pos?.top ?? 0, '--accent': viewer.accent } as CSSProperties}
    >
      <p className="tooltip-change">
        {original ? (
          <>
            <span className="tooltip-label">Original</span> <s>{original}</s> → <strong>{tip.seg.note?.replacement || replacement}</strong>
          </>
        ) : (
          <>
            <span className="tooltip-label">Added</span> <strong>{tip.seg.note?.replacement || replacement}</strong>
          </>
        )}
      </p>
      <p className="tooltip-why">{tip.seg.note?.why ?? 'No research note yet.'}</p>
      <p className="tooltip-viewer">{viewer.shortName ?? viewer.name}'s lens</p>
    </div>
  )
}
