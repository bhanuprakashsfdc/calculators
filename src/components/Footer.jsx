export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <small>© {new Date().getFullYear()} Calculators</small>
      <div className="footer-links">
        <a href="/sitemap.xml">Sitemap</a>
        <a href="/robots.txt">Robots</a>
      </div>
    </footer>
  )
}