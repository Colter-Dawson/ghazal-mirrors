import { Link } from 'react-router-dom'
import { characters } from '../data'

export default function About() {
  return (
    <article className="page narrow prose">
      <h1>About Ghazal Mirrors</h1>

      <p>
        This project brings together two worlds: software and literature. Four characters from four very different books
        each tell their own story as a ghazal. Then the site lets you hold up a mirror: the same poem, told about the same
        person and the same events, but in the words another character would choose.
      </p>

      <h2>Why it matters</h2>
      <ul>
        <li><strong>How characters see themselves.</strong> Each original ghazal shows a character inside the events of their own book.</li>
        <li><strong>Values change across time and place.</strong> A Greek hero, a Viking warrior, a Spanish conquistador and a nineteenth-century Swedish writer judge courage, revenge, home and mercy in very different ways.</li>
        <li><strong>Many angles on one story.</strong> Each point of view shows what the <em>viewer</em> values. No single version gets the final word.</li>
        <li><strong>Judged by values, not by witness.</strong> These characters never met: Cabeza de Vaca could not have known Thorfinn. Each point-of-view version judges its subject by the viewer's values, never by anything the viewer saw.</li>
      </ul>

      <h2>What is a ghazal?</h2>
      <p>
        The ghazal is a poetic form that began in Arabic and flourished in Persian and Urdu poetry (Hafez, Rumi, Ghalib).
        Its rules are simple to state:
      </p>
      <ul>
        <li><strong>Couplets (sher).</strong> The poem is built from two-line couplets, each able to stand on its own.</li>
        <li><strong>Radif.</strong> A refrain word or phrase that ends both lines of the first couplet and the second line of every couplet after it. Here: <em>man</em>, <em>fighting</em>, <em>in this land</em> and <em>of home</em>.</li>
        <li><strong>Qafia.</strong> A rhyme that comes just before the radif (for example <em>confident</em>, <em>persistent</em>, <em>ardent</em> before <em>fighting</em>).</li>
        <li><strong>Maqta.</strong> The final couplet, where the poet traditionally names themselves or speaks to the subject by name.</li>
      </ul>

      <h2>How the point-of-view versions work</h2>
      <p>
        Every point-of-view version keeps the poem's bones: the same couplets in the same order, the same events, the same
        line shapes, and the same radif, so you can compare versions line by line. Only <strong>descriptive words</strong>{' '}
        change: the adjectives, nouns and verbs that carry judgment. Usually that is one or two words in a line.
      </p>
      <p>
        Each changed word is highlighted, and each has a short research note explaining why that viewer would choose it,
        tied to the viewer's own book. Three of the original ghazals are in the first person; in those, the viewer re-tells
        the subject's own lines in the viewer's vocabulary, like a translator who cannot help editorializing.
      </p>
      <p>
        When a character changes over the course of their book, the viewer is taken at the <strong>end</strong> of their
        story: Thorfinn after his redemption, Cabeza de Vaca after his journey.
      </p>

      <h2>Sources</h2>
      <ul>
        {characters.map((c) => (
          <li key={c.id}>
            <Link to={`/character/${c.id}`}>{c.name}</Link>: <em>{c.source}</em> ({c.era})
          </li>
        ))}
      </ul>

      <h2>Credits</h2>
      <p>
        Original ghazals by Colter Dawson. Point-of-view variations drafted with the help of Claude (AI) and revised
        by Colter. Versions marked <span className="badge">Draft</span> have not been approved yet. Outline drawings are
        original and are not traced from any published artwork. Read-aloud uses your browser's built-in voice.
      </p>
    </article>
  )
}
