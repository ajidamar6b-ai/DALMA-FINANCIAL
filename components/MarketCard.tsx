import { Market } from "@/lib/data";
import { Chart } from "./Chart";
export function MarketCard({market}:{market:Market}) {
 return <div className="card market-card"><div className="card-pad">
   <div className="market-top"><div className="asset"><div className="asset-icon">{market.symbol.slice(0,2)}</div><div><div className="asset-name">{market.symbol}</div><div className="asset-code">{market.name}</div></div></div>
   <div className="price"><div>{market.price}</div><div className={`change ${market.up?"up":"down"}`}>{market.change}</div></div></div>
 </div><div className="chart-wrap"><Chart points={market.points}/></div></div>
}
