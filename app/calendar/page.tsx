 "use client";
import { useState } from "react";
import { events } from "@/lib/data";
export default function CalendarPage(){ const [filter,setFilter]=useState("This week"); const filters=["Today","This week","This month","High impact","All"];
 return <div className="page"><div className="container">
 <div className="page-head"><div><div className="eyebrow">Macro events</div><h1>Economic Calendar</h1><p>Plan around demonstration macro events with a clean, filterable calendar interface.</p></div><span className="demo">SAMPLE DATA</span></div>
 <div className="calendar-filters">{filters.map(f=><button className={`filter ${filter===f?"active":""}`} onClick={()=>setFilter(f)} key={f}>{f}</button>)}</div>
 <div className="card" style={{overflow:"hidden"}}>{events.map(e=><div className="event" key={e.event}><div><strong>{e.date}</strong><div className="muted small">{e.time}</div></div><div><strong>{e.event}</strong><div className="muted small">{e.country}</div></div><div className={`importance ${e.importance==="High"?"high":e.importance==="Medium"?"medium":"low"}`}>{e.importance}</div><div><div className="muted small">Previous</div>{e.previous}</div><div><div className="muted small">Forecast</div>{e.forecast}</div></div>)}</div>
 <div className="disclaimer" style={{marginTop:20}}>All calendar entries are sample/demo events. Actual, forecast and previous values are not connected to an external economic calendar yet.</div>
 </div></div>}
