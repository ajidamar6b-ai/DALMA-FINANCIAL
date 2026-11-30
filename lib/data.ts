export type Market = { symbol:string; name:string; category:string; price:string; change:string; up:boolean; points:number[] };
export type Article = { slug:string; title:string; summary:string; category:string; author:string; date:string; read:string; image:string; body:string[] };

export const markets: Market[] = [
  {symbol:"EUR/USD",name:"Euro / US Dollar",category:"Forex",price:"1.0824",change:"+0.42%",up:true,points:[35,44,41,51,46,62,58,70,66,74]},
  {symbol:"GBP/USD",name:"Pound / US Dollar",category:"Forex",price:"1.2718",change:"-0.18%",up:false,points:[70,66,71,59,62,55,60,48,52,44]},
  {symbol:"USD/JPY",name:"US Dollar / Yen",category:"Forex",price:"151.24",change:"+0.27%",up:true,points:[32,36,34,42,39,47,44,52,50,57]},
  {symbol:"XAU/USD",name:"Gold",category:"Gold",price:"2,348.70",change:"+0.86%",up:true,points:[30,35,31,46,44,58,52,64,60,72]},
  {symbol:"BTC/USD",name:"Bitcoin",category:"Crypto",price:"67,120",change:"+1.54%",up:true,points:[25,34,28,42,38,50,44,61,56,69]},
  {symbol:"ETH/USD",name:"Ethereum",category:"Crypto",price:"3,492",change:"-0.63%",up:false,points:[66,61,68,56,59,51,54,47,49,43]},
  {symbol:"BBCA",name:"Bank Central Asia",category:"Indonesian Stocks",price:"9,850",change:"+0.72%",up:true,points:[31,40,37,48,44,55,51,62,59,67]},
  {symbol:"BBRI",name:"Bank Rakyat Indonesia",category:"Indonesian Stocks",price:"5,275",change:"-0.31%",up:false,points:[62,59,64,55,58,50,52,47,49,45]},
  {symbol:"AAPL",name:"Apple",category:"Global Stocks",price:"196.12",change:"+0.35%",up:true,points:[36,42,39,48,44,51,50,58,56,63]},
  {symbol:"NVDA",name:"NVIDIA",category:"Global Stocks",price:"890.14",change:"+1.12%",up:true,points:[28,36,33,45,42,55,48,63,60,71]},
  {symbol:"IHSG",name:"Indonesia Composite",category:"Indices",price:"7,245.31",change:"+0.19%",up:true,points:[40,44,42,48,46,53,51,55,54,59]},
  {symbol:"S&P 500",name:"S&P 500",category:"Indices",price:"5,214.08",change:"-0.12%",up:false,points:[63,58,64,56,59,51,53,49,50,46]}
];

export const articles: Article[] = [
  {slug:"gold-finds-support-as-yields-ease",title:"Gold Finds Support as Yields Ease: What Traders Are Watching",summary:"A demonstration market note on the forces shaping gold sentiment and the levels traders may monitor next.",category:"Gold",author:"Maya Pratama",date:"01 Dec 2026",read:"6 min",image:"/images/trendre-reference.jpg",body:["Gold markets are often driven by a mix of real yields, currency moves, risk sentiment and expectations around monetary policy. This demonstration article shows how DALMA can frame those drivers without presenting a forecast as certainty.","The first question is context. When yields soften while the dollar loses momentum, gold can receive a relative boost. Traders then look for confirmation in price structure rather than relying on a single macro signal.","For a disciplined workflow, map the broader trend first, define invalidation before entering a trade, and separate the market narrative from the actual evidence on the chart.","The figures and scenarios in this demo are illustrative and are not live market information or investment advice."]},
  {slug:"markets-open-with-risk-in-focus",title:"Markets Open With Risk in Focus as Traders Reprice Growth",summary:"A sample cross-asset morning brief covering equities, FX and crypto positioning.",category:"Global Markets",author:"Raka Wijaya",date:"01 Dec 2026",read:"4 min",image:"/images/dalma-logo-reference.png",body:["This sample newsroom story demonstrates the editorial structure DALMA can use for a cross-asset morning brief.","Instead of chasing every headline, traders can organize the session around a small set of drivers: rates, currency direction, equity breadth and volatility.","The purpose of the briefing is to provide context, not certainty."]},
  {slug:"bitcoin-tests-new-range",title:"Bitcoin Tests a New Range as Momentum Cools",summary:"A demonstration crypto report showing how to describe price structure and momentum without overclaiming.",category:"Crypto",author:"Nadia Sari",date:"30 Nov 2026",read:"5 min",image:"/images/trendre-reference.jpg",body:["Bitcoin has been moving through a demonstration range in this sample dataset. The key editorial task is to distinguish observed price behavior from a prediction.","Range analysis can help readers identify where momentum has accelerated or stalled. Pairing that observation with risk controls keeps the discussion practical.","This page uses sample values only."]},
  {slug:"bank-stocks-watchlist",title:"Indonesian Bank Stocks Enter a New Watchlist",summary:"A sample equity note comparing the role of BBCA and BBRI in a diversified market watchlist.",category:"Stocks",author:"Dimas Arif",date:"30 Nov 2026",read:"7 min",image:"/images/dalma-logo-reference.png",body:["This demonstration note compares two widely followed Indonesian bank tickers using a simplified editorial framework.","A watchlist is not a recommendation. It is a structured way to decide which assets deserve closer research based on liquidity, trend, valuation or catalysts.","Readers should use current market data and their own risk framework before making decisions."]},
  {slug:"technical-analysis-framework",title:"A Practical Framework for Technical Analysis",summary:"How to turn a chart into a repeatable process: structure, levels, confirmation and risk.",category:"Technical Analysis",author:"Maya Pratama",date:"29 Nov 2026",read:"8 min",image:"/images/trendre-reference.jpg",body:["Technical analysis becomes more useful when it is treated as a process rather than a collection of indicators.","Start with market structure. Then identify important support and resistance zones. Only after that should you consider confirmation tools such as momentum or volume.","A strong process also defines invalidation before execution. That makes risk measurable even when the outcome is uncertain."]},
  {slug:"macro-outlook-checklist",title:"The Macro Outlook Checklist Traders Can Reuse",summary:"A demonstration checklist for rates, inflation, currencies, growth and central-bank communication.",category:"Fundamental Analysis",author:"Raka Wijaya",date:"28 Nov 2026",read:"9 min",image:"/images/dalma-logo-reference.png",body:["Macro analysis can become overwhelming when every release is treated as equally important.","A reusable checklist starts with the direction of rates, the inflation trend, growth expectations, currency conditions and central-bank communication.","The framework in this sample is educational and should be combined with current verified information."]}
];

export const trending = [
  {slug:"gold-finds-support-as-yields-ease",title:"Gold Finds Support as Yields Ease",category:"Gold",image:"/images/trendre-reference.jpg"},
  {slug:"markets-open-with-risk-in-focus",title:"Markets Open With Risk in Focus",category:"Global Markets",image:"/images/dalma-logo-reference.png"},
  {slug:"bitcoin-tests-new-range",title:"Bitcoin Tests a New Range",category:"Crypto",image:"/images/trendre-reference.jpg"},
  {slug:"technical-analysis-framework",title:"A Practical Technical Framework",category:"Analysis",image:"/images/dalma-logo-reference.png"}
];

export const categories = [
  {name:"Forex",label:"01",description:"Currency pairs, macro drivers and FX market structure.",href:"/markets?category=Forex"},
  {name:"Gold",label:"02",description:"Precious metals, yields, the dollar and market sentiment.",href:"/markets?category=Gold"},
  {name:"Crypto",label:"03",description:"Bitcoin, Ethereum and the evolving digital-asset market.",href:"/markets?category=Crypto"},
  {name:"Stocks",label:"04",description:"Indonesian and global equities with editorial context.",href:"/markets?category=Stocks"},
  {name:"Indices",label:"05",description:"Major benchmarks and broad market positioning.",href:"/markets?category=Indices"}
];

export const events = [
  {date:"01 Dec",time:"08:30",country:"🇮🇩 ID",event:"Manufacturing PMI",importance:"High",previous:"51.2",forecast:"51.5",actual:"—"},
  {date:"01 Dec",time:"15:00",country:"🇪🇺 EU",event:"CPI Flash Estimate",importance:"High",previous:"2.0%",forecast:"2.1%",actual:"—"},
  {date:"02 Dec",time:"20:15",country:"🇺🇸 US",event:"ADP Employment",importance:"Medium",previous:"183K",forecast:"175K",actual:"—"},
  {date:"03 Dec",time:"19:30",country:"🇺🇸 US",event:"Initial Jobless Claims",importance:"Medium",previous:"213K",forecast:"215K",actual:"—"},
  {date:"04 Dec",time:"19:30",country:"🇺🇸 US",event:"Nonfarm Payrolls",importance:"High",previous:"210K",forecast:"195K",actual:"—"}
];
