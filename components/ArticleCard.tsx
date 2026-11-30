import Link from "next/link";
import { Article } from "@/lib/data";
export function ArticleCard({article,featured=false}:{article:Article,featured?:boolean}) {
 return <Link href={`/article/${article.slug}`} className={`card article-card ${featured?"story":""}`}>
   <img src={article.image} alt="" className="article-img" style={featured?{height:220}:{}}/>
   <div className="body story-body"><div className="category">{article.category}</div><h3>{article.title}</h3><p className="muted" style={{fontSize:13,margin:"0 0 12px"}}>{article.summary}</p><div className="meta"><span>{article.date}</span><span>{article.read} read</span></div></div>
 </Link>
}
