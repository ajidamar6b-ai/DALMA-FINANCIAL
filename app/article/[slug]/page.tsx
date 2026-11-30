import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/lib/data";
export function generateStaticParams(){ return articles.map(a=>({slug:a.slug})); }
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const a=articles.find(x=>x.slug===slug); if(!a) notFound();
 return <div className="page"><div className="container article-page">
  <div className="eyebrow">{a.category}</div><h1>{a.title}</h1><p className="lead">{a.summary}</p>
  <div className="meta" style={{marginTop:18}}><span>By {a.author}</span><span>{a.date}</span><span>{a.read} read</span></div>
  <img className="article-hero" src={a.image} alt="" />
  <div className="toc"><strong>In this article</strong><a href="#context">01 — Market context</a><a href="#framework">02 — Analytical framework</a><a href="#risk">03 — Risk perspective</a></div>
  <div className="prose"><h2 id="context">Market context</h2><p>{a.body[0]}</p><p>{a.body[1]}</p><h2 id="framework">Analytical framework</h2><p>{a.body[2]}</p><h2 id="risk">Risk perspective</h2><p>{a.body[3] || "Use current verified information, define invalidation clearly and size risk before acting. The purpose of this article is education and market context, not a guaranteed outcome."}</p></div>
  <div className="actions" style={{marginTop:28}}><Link className="btn btn-ghost" href="/news">← Back to News</Link></div>
  <div className="disclaimer" style={{marginTop:24}}>DALMA analysis is informational only and is not guaranteed investment advice. This article is part of the frontend demonstration dataset.</div>
 </div></div>
}
