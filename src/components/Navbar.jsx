import { useState, useEffect } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Ecosystem', href: '#ecosystem' },
    { label: 'Islands', href: '#islands' },
    { label: 'Hypernodes', href: '#hypernodes' },
    { label: 'Token', href: '#token' },
    { label: 'Roadmap', href: '#roadmap' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#" className="navbar__logo">
          <div className="navbar__logo-icon">
            <img src="/logo.png" alt="NFX Chain" />
          </div>
          <span className="navbar__logo-text">NFX Chain</span>
        </a>

        <div className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
          {links.map(l => (
            <a key={l.href} href={l.href} className="navbar__link" onClick={() => setMobileOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#token" className="navbar__cta" onClick={() => setMobileOpen(false)}>
            Get NFXT
          </a>
        </div>

        <button className={`navbar__burger ${mobileOpen ? 'navbar__burger--open' : ''}`} onClick={() => setMobileOpen(!mobileOpen)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
