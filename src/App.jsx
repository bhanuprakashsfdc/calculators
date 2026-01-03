import './App.css'
import AppRoutes from './routes/index.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main">
        <AppRoutes />
      </main>

      <Footer />
    </div>
  )
}

export default App
