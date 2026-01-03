import Meta from '../components/Meta.jsx'
import { calculators } from '../data/calculators.js'

export default function CalculatorPage() {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const path = typeof window !== 'undefined' ? window.location.pathname : ''
  const slug = path.replace(/^\//, '').replace(/\.html$/, '')
  const info = calculators.find(c => c.slug === slug)

  if (!info) {
    return (
      <div className="page">
        <Meta title="Calculator Not Found" description="Requested calculator does not exist." canonical={`${origin}${path}`} />
        <h1>Not Found</h1>
        <p>The calculator you requested doesn’t exist.</p>
      </div>
    )
  }

  return (
    <div className="page">
      <Meta title={info.seoTitle} description={info.seoDescription} canonical={`${origin}${info.path}`} />
      <h1>{info.name}</h1>
      <p>{info.seoDescription}</p>
      <p>Detailed calculator coming soon.</p>
    </div>
  )
}