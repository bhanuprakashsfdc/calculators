import { useMemo, useState } from 'react'
import Meta from '../components/Meta.jsx'
import { emi } from '../utils/finance.js'

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState(1000000)
  const [annualRatePercent, setAnnualRatePercent] = useState(9)
  const [months, setMonths] = useState(240)

  const monthlyEmi = useMemo(() => {
    return emi({ principal, annualRatePercent, months })
  }, [principal, annualRatePercent, months])

  const totalPayable = monthlyEmi * months
  const totalInterest = totalPayable - principal

  const origin = typeof window !== 'undefined' ? window.location.origin : ''

  return (
    <div className="page">
      <Meta
        title="EMI Calculator: Home, Car, and Personal Loans"
        description="Calculate monthly EMI, total interest, and total amount payable for loans."
        canonical={`${origin}/emi`}
      />
      <h1>EMI Calculator</h1>
      <div className="form">
        <label>
          Loan amount (₹)
          <input type="number" min="0" value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} />
        </label>
        <label>
          Annual interest rate (%)
          <input type="number" min="0" step="0.1" value={annualRatePercent} onChange={(e) => setAnnualRatePercent(Number(e.target.value))} />
        </label>
        <label>
          Tenure (months)
          <input type="number" min="1" value={months} onChange={(e) => setMonths(Number(e.target.value))} />
        </label>
      </div>

      <div className="result">
        <h2>Results</h2>
        <p>Monthly EMI: <strong>₹{monthlyEmi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</strong></p>
        <p>Total Payable: <strong>₹{totalPayable.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</strong></p>
        <p>Total Interest: <strong>₹{totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</strong></p>
      </div>
    </div>
  )
}