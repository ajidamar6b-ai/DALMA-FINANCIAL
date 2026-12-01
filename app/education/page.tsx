export default function Page() {
  return (
    <div className="page">
      <div className="container">
        <div className="eyebrow">DALMA EDUCATION</div>

        <h1>Trading Education</h1>

        <p className="muted">
          Learn the foundations of financial markets, market analysis,
          risk management and trading concepts through clear editorial
          content.
        </p>

        <div className="education-grid">
          <div className="card">
            <h2>Market Basics</h2>
            <p className="muted">
              Understand how financial markets work and how major asset
              classes move.
            </p>
          </div>

          <div className="card">
            <h2>Technical Analysis</h2>
            <p className="muted">
              Explore charts, trends, support, resistance and technical
              market concepts.
            </p>
          </div>

          <div className="card">
            <h2>Risk Management</h2>
            <p className="muted">
              Learn the importance of managing risk and protecting trading
              capital.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
