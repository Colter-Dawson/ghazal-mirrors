import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { characters } from '../data'
import Outline from '../components/Outline'

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Ghazal Mirrors</h1>
        <p className="subtitle">
          Four travelers from four worlds each tell their story as a ghazal. Then each one is seen through the eyes of
          the others, and a few changed words reveal what every viewer values.
        </p>
      </section>
      <ul className="card-grid" aria-label="Characters">
        {characters.map((c) => (
          <li key={c.id}>
            <Link to={`/character/${c.id}`} className="card" style={{ '--accent': c.accent } as CSSProperties}>
              <Outline character={c} decorative />
              <span className="card-name">{c.name}</span>
              <span className="card-meta">{c.source}</span>
              <span className="card-meta">{c.era}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="home-links">
        New here? Read <Link to="/how-to">how to use this site</Link> or <Link to="/about">what the project is about</Link>.
      </p>
    </div>
  )
}
