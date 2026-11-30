 "use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { articles } from "@/lib/data";
import { ArticleCard } from "@/components/ArticleCard";
export default function NewsPage(){
 const [q,setQ]=useState(""); const [cat,setCat]=useState("All");
 const cats=["All","Forex","Gold","Crypto","Stocks","Global Markets","Fundamental Analysis","Technical Analysis"];
 const filtered=useMemo(()=>articles.filter(a=>(cat==="All"||a.category===cat)&&`${a.title} ${a.summary}`.toLowerCase().includes(q.toLowerCase())),[q,cat]);
 return <div className="page"><div className="container">
  <div className="page-head"><div><div className="eyebrow">The newsroom</div><h1>News</h1><p>Financial editorial coverage built around market context. All stories below are demonstration content for the frontend phase.</p></div></div>
  <div className="filters">{cats.map(c=><button key={c} onClick={()=>setCat(c)} className={`filter ${cat===c?"active":""}`}>{c}</button>)}</div>
  <div className="search" style={{marginBottom:20}}><Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search demonstration articles..." /></div>
  <div className="grid grid-3">{filtered.map(a=><ArticleCard key={a.slug} article={a}/>)}</div>
  <div className="disclaimer" style={{marginTop:20}}>Demonstration content only. No external news feeds or scraping are connected in this frontend phase.</div>
 </div></div>
}
