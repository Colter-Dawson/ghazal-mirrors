import { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import CharacterPage from './pages/CharacterPage'
import About from './pages/About'
import HowTo from './pages/HowTo'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollToTop />
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Ghazal Mirrors, home">
          <svg className="brand-logo" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            <rect width="32" height="32" rx="7" />
            <path d="M13 7c-5 5-5 13 0 18M19 7c5 5 5 13 0 18" />
          </svg>
          <span>Ghazal Mirrors</span>
        </Link>
        <nav aria-label="Site">
          <NavLink to="/" end>Characters</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/how-to">How to use</NavLink>
        </nav>
      </header>
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/character/:id" element={<CharacterPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-to" element={<HowTo />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>Ghazal Mirrors · Comparative Literature final project · Poems by Colter Dawson</p>
      </footer>
    </>
  )
}

function NotFound() {
  return (
    <div className="page narrow">
      <h1>Page not found</h1>
      <p><Link to="/">Back to the characters</Link></p>
    </div>
  )
}
