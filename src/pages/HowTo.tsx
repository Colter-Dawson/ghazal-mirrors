import { Link } from 'react-router-dom'

export default function HowTo() {
  return (
    <article className="page narrow prose">
      <h1>How to use this site</h1>
      <ol className="steps">
        <li>
          <strong>Pick a character.</strong> On the <Link to="/">home page</Link>, click any character's card.
        </li>
        <li>
          <strong>Read their ghazal.</strong> The poem opens in the character's own words (the "Self" view). Press{' '}
          <em>Read aloud</em> to hear it.
        </li>
        <li>
          <strong>Switch the point of view.</strong> In the sidebar (below the title on a phone), click another
          character's name. The same poem is re-told the way that character would describe the subject.
        </li>
        <li>
          <strong>Read the changes.</strong> Underlined words are the ones that changed. Hover over one, tap it, or reach
          it with the Tab key to see the original word and a short research note. Turn off <em>Show changes</em> for a
          clean reading, and open the <em>lens</em> panel under the poem to see what the viewer values and condemns.
        </li>
      </ol>
      <p>
        Every view has its own link (for example <code>#/character/odysseus?pov=cabeza</code>), so you can share or
        return to a specific version.
      </p>
      <p><Link to="/" className="button">Start reading →</Link></p>
    </article>
  )
}
