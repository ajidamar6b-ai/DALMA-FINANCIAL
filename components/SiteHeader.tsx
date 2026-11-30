use client';
import Link from "next/link";
import { useState } from "react";
import { Menu, Search, UserRound, X } from "lucide-react";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const [open,setOpen] = useState(false);
  const pathname = usePathname();
  const links = [["Home","/"],["Markets","/markets"],["News","/news"],["Analysis","/analysis"],["Education","/education"],["Calendar","/calendar"]];
  return <header className="header">
    <div className="container header-inner">
      <Link href="/" onClick={()=>setOpen(false)}><img src="/logo.svg" alt="DALMA — Daily Margin" className="logo"/></Link>
      <nav className={`nav ${open?"open":""}`}>{links.map(([label,href])=><Link key={href} href={href} className={pathname===href?"active":""} onClick={()=>setOpen(false)}>{label}</Link>)}</nav>
      <div className="header-actions">
        <Link className="icon-btn desktop-only" href="/news"><Search size={17}/></Link>
        <Link className="icon-btn desktop-only" href="/login"><UserRound size={17}/></Link>
        <button className="icon-btn menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X size={18}/>:<Menu size={18}/>}</button>
      </div>
    </div>
  </header>
}
