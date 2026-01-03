import { Route, Routes, Navigate } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import SipCalculator from '../pages/SipCalculator.jsx'
import EmiCalculator from '../pages/EmiCalculator.jsx'
import CalculatorPage from '../pages/CalculatorPage.jsx'
import { calculators } from '../data/calculators.js'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sip.html" element={<SipCalculator />} />
      <Route path="/emi.html" element={<EmiCalculator />} />
      {calculators.filter(c => !['sip','emi'].includes(c.slug)).map(c => (
        <Route key={c.slug} path={c.path} element={<CalculatorPage />} />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}