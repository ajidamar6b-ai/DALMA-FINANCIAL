import { ArticleCard } from "@/components/ArticleCard";
import { articles } from "@/lib/data";
export default function AnalysisPage(){ return <div className="page"><div className="container">
 <div className="page-head"><div><div className="eyebrow">Research desk</div><h1>Analysis</h1><p>Structured market research across technical, fundamental, sentiment and risk frameworks.</p></div></div>
 <div className="grid grid-3" style={{marginBottom:30}}>{["Technical Analysis","Fundamental Analysis","Market Outlook","Market Sentiment","Support & Resistance","Risk Management"].map(x=><div className="card card-pad" key={x}><div className="eyebrow">{x}</div><h3 style={{fontFamily:"Manrope"}}>{x}</h3><p className="muted small">A reusable editorial lens for understanding the market without presenting certainty as fact.</p></div>)}</div>
 <div className="section-head"><div><div className="eyebrow">Selected</div><h2>Research articles</h2></div></div>
 <div className="grid grid-3">{articles.slice(4).map(a=><ArticleCard key={a.slug} article={a}/>)}</div>
 <div className="disclaimer" style={{marginTop:24}}>Financial analysis is informational and educational only. Market outcomes are uncertain; nothing on DALMA constitutes a guaranteed investment recommendation.</div>
 </div></div>}
