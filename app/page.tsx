import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, CalendarDays, Search, TrendingUp } from "lucide-react";
import { markets, articles, trending, categories } from "@/lib/data";
import { MarketCard } from "@/components/MarketCard";
import { ArticleCard } from "@/components/ArticleCard";
import { Chart } from "@/components/Chart";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">Financial intelligence · Daily</div>
            <h1>
              Understand the <span>Market.</span>
            </h1>
            <p>
              Your daily source for financial market insights, trading news,
              and market intelligence — presented with clarity, context, and
              discipline.
            </p>

            <div className="actions">
              <Link className="btn btn-primary" href="/markets">
                Explore Markets <ArrowRight size={16} />
              </Link>

              <Link className="btn btn-ghost" href="/analysis">
                Latest Analysis
              </Link>
            </div>

            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 24,
                alignItems: "center",
              }}
            >
              <span className="demo">DEMO DATA</span>
              <span className="muted small">
                Illustrative prices only — not live market data.
              </span>
            </div>
          </div>

          <div className="card market-visual">
            <div className="visual-stat">
              <div className="eyebrow">Market pulse</div>
              <strong>+2.84%</strong>
              <span>Illustrative daily composite</span>
            </div>

            <div
              style={{
                position: "absolute",
                inset: "30px 20px 92px 20px",
              }}
            >
              <Chart variant="hero" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Markets</div>
              <h2>Market Overview</h2>
            </div>

            <Link href="/markets">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-3">
            {markets
              .slice(0, 6)
              .map((m) => (
                <MarketCard key={m.symbol} market={m} />
              ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div
          className="container grid grid-3"
          style={{ gridTemplateColumns: "1.65fr .85fr" }}
        >
          <ArticleCard article={articles[0]} featured />

          <div className="card card-pad">
            <div className="section-head" style={{ marginBottom: 8 }}>
              <div>
                <div className="eyebrow">Trending</div>
                <h2>Today</h2>
              </div>
            </div>

            <div className="topic-list">
              {trending.map((t, i) => (
                <Link
                  className="topic"
                  href={`/article/${t.slug}`}
                  key={t.slug}
                >
                  <div className="rank">0{i + 1}</div>

                  <img className="thumb" src={t.image} alt="" />

                  <div>
                    <h4>{t.title}</h4>
                    <span>{t.category}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Latest</div>
              <h2>Financial News</h2>
            </div>

            <Link href="/news">
              Browse newsroom <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-3">
            {articles
              .slice(1, 4)
              .map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Explore</div>
              <h2>Market Categories</h2>
            </div>
          </div>

          <div className="grid grid-4 category-grid">
            {categories.map((c) => (
              <Link
                href={c.href}
                className="card category-card"
                key={c.name}
              >
                <div>
                  <div className="eyebrow">{c.label}</div>
                  <h3>{c.name}</h3>
                </div>

                <p>{c.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2">
          <div>
            <div className="section-head">
              <div>
                <div className="eyebrow">Research</div>
                <h2>Latest Analysis</h2>
              </div>

              <Link href="/analysis">All analysis</Link>
            </div>

            <div className="grid">
              {articles
                .slice(4, 6)
                .map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
            </div>
          </div>

          <div>
            <div className="section-head">
              <div>
                <div className="eyebrow">Learn</div>
                <h2>Trading Education</h2>
              </div>

              <Link href="/education">Learning center</Link>
            </div>

            <div className="grid grid-2">
              <Link
                href="/education"
                className="card education-card"
              >
                <span className="eyebrow">Beginner</span>
                <h3>Build your market foundation.</h3>
                <p className="muted small">
                  From spreads and leverage to reading a candlestick.
                </p>
              </Link>

              <Link
                href="/education"
                className="card education-card"
              >
                <span className="eyebrow">Advanced</span>
                <h3>Think in structure and risk.</h3>
                <p className="muted small">
                  Multi-timeframe analysis, liquidity and portfolio risk.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
