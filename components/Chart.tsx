export function Chart({points=[20,30,25,40,34,52,45,60,55,70],variant="small"}:{points?:number[],variant?:"small"|"hero"}) {
 const w=600,h=variant==="hero"?230:110;
 const max=Math.max(...points),min=Math.min(...points);
 const pts=points.map((p,i)=>`${(i/(points.length-1))*w},${h-15-((p-min)/(max-min||1))*(h-30)}`).join(" ");
 const area=`0,${h} ${pts} ${w},${h}`;
 return <svg className="chart-svg" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
   <defs><linearGradient id={`g-${variant}-${points.join("")}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9B82F5" stopOpacity=".5"/><stop offset="100%" stopColor="#9B82F5" stopOpacity="0"/></linearGradient></defs>
   <polygon points={area} fill={`url(#g-${variant}-${points.join("")})`} className="chart-area"/>
   <polyline points={pts} className="chart-line" stroke="#9B82F5"/>
 </svg>
}
