import Meta from '../components/Meta.jsx'
import { Link } from 'react-router-dom'
import { calculators, PAGE_SIZE } from '../data/calculators.js'
import { useEffect, useMemo, useRef, useState } from 'react'

export default function Home() {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const sentinelRef = useRef(null)

  const items = useMemo(() => calculators.slice(0, visibleCount), [visibleCount])

  useEffect(() => {
    const node = sentinelRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, calculators.length))
        }
      },
      { root: null, rootMargin: '200px', threshold: 0 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [sentinelRef])

  return (
    <div className="page">
      <Meta
        title="Online Financial Calculators: SIP, EMI, and more"
        description="Free calculators for SIP, EMI, and dozens more. Fast, accurate, mobile-friendly, and SEO-optimized."
        canonical={`${origin}/`}
        image="/og-image.svg"
      />
      <h1>Free Online Calculators</h1>
      <p>Explore investment, loan, and finance calculators.</p>
      <img src="/og-image.svg" alt="Calculators banner" className="hero-img" />

      <ul className="grid">
        {items.map((c) => (
          <li key={c.slug} className="card">
            <h2>{c.name}</h2>
            <p>{c.seoDescription}</p>
            <Link to={c.path}>Open {c.name}</Link>
          </li>
        ))}
      </ul>

      {visibleCount < calculators.length && (
        <div ref={sentinelRef} style={{ height: 1 }} aria-hidden="true" />
      )}
    </div>
  )
}