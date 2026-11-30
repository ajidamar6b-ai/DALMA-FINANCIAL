 "use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { markets } from "@/lib/data";
import { MarketCard } from "@/components/MarketCard";
export default function MarketsPage(){
 const [q,setQ]=useState(""); const [cat,setCat]=useState("All");
 const cats=["All","Forex","Gold","Crypto","Indonesian Stocks","Global Stocks","Indices"];
 const filtered=useMemo(()=>markets.filter(m=>(cat==="All"||m.category===cat)&&`${m.symbol} ${m.name}`.toLowerCase().includes(q.toLowerCase())),[q,cat]);
 return <div className="page"><div className="container">
   <div className="page-head"><div><div className="eyebrow">Market intelligence</div><h1>Markets</h1><p>Explore demonstration pricing and chart behavior across major asset categories.</p></div><span className="demo">DEMO DATA</span></div>
   <div className="filters">{cats.map(c=><button className={`filter ${cat===c?"active":""}`} key={c} onClick={()=>setCat(c)}>{c}</button>)}</div>
   <div className="search" style={{marginBottom:20}}><Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search assets or symbols..." /></div>
   <div className="grid grid-3">{filtered.map(m=><MarketCard key={m.symbol} market={m}/>)}</div>
   {!filtered.length && <div className="card card-pad muted">No demo assets match your search.</div>}
   <div className="disclaimer" style={{marginTop:20}}>All prices, changes and charts on this initial build are sample/demo data. They are not live market prices and should not be used for trading decisions.</div>
 </div></div>
}
