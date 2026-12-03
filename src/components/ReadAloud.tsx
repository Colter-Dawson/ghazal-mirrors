import { useEffect, useState } from 'react'

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

/** Reads the given text with the browser's built-in voice (Web Speech API). */
export default function ReadAloud({ text, label }: { text: string; label: string }) {
  const [speaking, setSpeaking] = useState(false)

  // Stop when the poem changes or the page is left.
  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel()
      setSpeaking(false)
    }
  }, [text])

  if (!supported) return null

  function toggle() {
    const synth = window.speechSynthesis
    if (speaking) {
      synth.cancel()
      setSpeaking(false)
      return
    }
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const voice = synth.getVoices().find((v) => v.lang.startsWith('en') && v.localService) ?? synth.getVoices().find((v) => v.lang.startsWith('en'))
    if (voice) u.voice = voice
    u.rate = 0.9
    u.onend = () => setSpeaking(false)
    u.onerror = () => setSpeaking(false)
    setSpeaking(true)
    synth.speak(u)
  }

  return (
    <button type="button" className="tool-btn" onClick={toggle} aria-pressed={speaking} aria-label={speaking ? 'Stop reading' : `Read ${label} aloud`}>
      <span aria-hidden="true">{speaking ? '■' : '▶'}</span> {speaking ? 'Stop' : 'Read aloud'}
    </button>
  )
}
