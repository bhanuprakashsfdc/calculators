import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header" role="banner">
      <div className="brand">
        <Link to="/">Calculators</Link>
      </div>
      <button className="nav-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((v) => !v)}>
        ☰
      </button>
      <nav id="site-nav" className={`nav ${open ? 'open' : ''}`} aria-label="Main Navigation">
        <Link to="/">Home</Link>
        <Link to="/sip.html">SIP</Link>
        <Link to="/emi.html">EMI</Link>
      </nav>
    </header>
  )
}