import { useMemo, useState } from 'react'
import Meta from '../components/Meta.jsx'
import StructuredData from '../components/StructuredData.jsx'
import { sipFutureValue } from '../utils/finance.js'
import { Link } from 'react-router-dom'

export default function SipCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(10000)
  const [annualRatePercent, setAnnualRatePercent] = useState(12)
  const [years, setYears] = useState(10)

  const result = useMemo(() => {
    return sipFutureValue({ monthlyInvestment, annualRatePercent, years })
  }, [monthlyInvestment, annualRatePercent, years])

  const origin = typeof window !== 'undefined' ? window.location.origin : ''

  return (
    <div className="page">
      <Meta
        title="SIP Calculator — Calculate Monthly SIP Returns & Maturity"
        description="Free SIP calculator to estimate maturity amount, invested total and wealth gain for monthly SIPs. Accurate compounding with effective monthly rate. Mobile-friendly."
        canonical={`${origin}/sip.html`}
        image="/og-image.svg"
      />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          'mainEntity': [
            {
              '@type': 'Question',
              'name': 'What is a SIP calculator?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'A SIP calculator estimates the maturity amount of monthly investments with compounding, based on expected annual return and tenure.'
              }
            },
            {
              '@type': 'Question',
              'name': 'What formula does the SIP calculator use?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'It uses the future value of an annuity formula: FV = P × [((1+i)^n − 1)/i] × (1+i), where P is monthly investment, i is monthly rate, and n is total months.'
              }
            },
            {
              '@type': 'Question',
              'name': 'Does SIP have guaranteed returns?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'No. Returns depend on market performance. The calculator assumes a constant annual rate for estimation only.'
              }
            }
          ]
        }}
      />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'SIP Calculator', item: `${origin}/sip.html` }
          ]
        }}
      />
      <h1>SIP Calculator</h1>
      <p>
        Use this SIP calculator to estimate the <strong>maturity amount</strong> for a monthly investment. Adjust the monthly investment, expected annual return, and tenure to see updated results instantly.
      </p>
      <div className="form">
        <label>
          Monthly investment (₹)
          <input type="number" min="0" value={monthlyInvestment} onChange={(e) => setMonthlyInvestment(Number(e.target.value))} />
        </label>
        <label>
          Expected annual return (%)
          <input type="number" min="0" step="0.1" value={annualRatePercent} onChange={(e) => setAnnualRatePercent(Number(e.target.value))} />
        </label>
        <label>
          Tenure (years)
          <input type="number" min="0" step="0.5" value={years} onChange={(e) => setYears(Number(e.target.value))} />
        </label>
      </div>

      <div className="result">
        <h2>Results</h2>
        <p>
          Maturity amount: <strong>₹{result.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</strong>
        </p>
        <p>
          Total invested: <strong>₹{(monthlyInvestment * Math.round(years * 12)).toLocaleString('en-IN')}</strong>
        </p>
        <p>
          Estimated gains: <strong>₹{(result - monthlyInvestment * Math.round(years * 12)).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</strong>
        </p>
        <details>
          <summary>How this SIP calculation works</summary>
          <p>
            We use the future value of monthly contributions (an annuity) with monthly compounding. For a monthly investment <code>P</code>, monthly rate <code>i</code>, and total months <code>n</code>, the maturity is:
          </p>
          <p>
            <code>FV = P × [((1 + i)^n − 1) / i] × (1 + i)</code>
          </p>
          <p>
            Where <code>i = (1 + annualRate)^{1/12} − 1</code> (effective monthly rate, with <code>annualRate</code> as a decimal) and <code>n = years × 12</code>.
          </p>
        </details>
      </div>

      <h2>Yearly Summary</h2>
      <SIPYearlyTable monthlyInvestment={monthlyInvestment} annualRatePercent={annualRatePercent} years={years} />

      <h2>Related tools</h2>
      <p>
        Try the <Link to="/step-up-sip.html">Step Up SIP Calculator</Link> to model yearly increases in SIP, or
        the <Link to="/lumpsum.html">Lumpsum Calculator</Link> for one-time investments.
      </p>
    </div>
  )
}

function SIPYearlyTable({ monthlyInvestment, annualRatePercent, years }) {
  const rows = useMemo(() => {
    const i = (1 + annualRatePercent / 100) ** (1 / 12) - 1
    const totalMonths = Math.round(years * 12)
    const out = []
    let current = 0
    for (let m = 1; m <= totalMonths; m++) {
      current = current * (1 + i) + monthlyInvestment
      if (m % 12 === 0 || m === totalMonths) {
        const y = Math.ceil(m / 12)
        const invested = monthlyInvestment * m
        out.push({ year: y, invested, value: current })
      }
    }
    return out
  }, [monthlyInvestment, annualRatePercent, years])

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Year</th>
            <th>Invested (₹)</th>
            <th>Value (₹)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.year}>
              <td>{r.year}</td>
              <td>{r.invested.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
              <td>{r.value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}