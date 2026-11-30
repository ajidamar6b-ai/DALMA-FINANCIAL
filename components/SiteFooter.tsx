import Link from "next/link";
export function SiteFooter() {
 return <footer className="footer"><div className="container footer-grid">
  <div><img src="/logo.svg" alt="DALMA" className="logo"/><p className="muted" style={{maxWidth:360,fontSize:13}}>DALMA — DAILY MARGIN. Financial information and market insights.</p></div>
  <div><h4>Explore</h4><Link href="/markets">Markets</Link><Link href="/news">News</Link><Link href="/analysis">Analysis</Link><Link href="/education">Education</Link></div>
  <div><h4>Company</h4><Link href="/about">About DALMA</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link></div>
  <div><h4>Tools</h4><Link href="/calendar">Economic Calendar</Link><Link href="/login">Admin Login</Link></div>
 </div><div className="container footer-bottom"><span>© 2026 DALMA. All rights reserved.</span><span>Financial analysis is informational and not guaranteed investment advice.</span></div></footer>
}
