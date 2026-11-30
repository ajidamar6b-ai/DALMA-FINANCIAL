 "use client";
import { useState } from "react";
import Link from "next/link";
export default function LoginPage(){ const [submitted,setSubmitted]=useState(false); return <div className="auth"><div className="auth-card">
 <img src="/logo.svg" alt="DALMA" className="logo"/><h1>Admin access</h1><p className="muted">Frontend demo login. No real authentication or backend is connected in this phase.</p>
 <form onSubmit={e=>{e.preventDefault();setSubmitted(true)}}><div className="field"><label>Email</label><input type="email" placeholder="admin@dalma.local" required/></div><div className="field"><label>Password</label><input type="password" placeholder="••••••••" required/></div><button className="btn btn-primary" style={{width:"100%"}}>Sign in</button></form>
 {submitted&&<div className="disclaimer" style={{marginTop:16}}>Demo login submitted. Opening the dashboard without secure authentication because this is a frontend-only prototype.</div>}
 <div style={{marginTop:18}}><Link className="muted small" href="/">← Back to site</Link></div>
 </div></div>}
