export function sipFutureValue({ monthlyInvestment, annualRatePercent, years }) {
  const i = (1 + annualRatePercent / 100) ** (1 / 12) - 1
  const n = Math.round(years * 12)
  if (i === 0) return monthlyInvestment * n
  const fv = monthlyInvestment * (((1 + i) ** n - 1) / i) * (1 + i)
  return fv
}

export function emi({ principal, annualRatePercent, months }) {
  const r = annualRatePercent / 100 / 12
  const n = Math.round(months)
  if (r === 0) return principal / n
  const e = (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1)
  return e
}