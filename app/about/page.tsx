export default function Page() {
  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 900 }}>
        <div className="eyebrow">DALMA</div>

        <h1
          style={{
            fontFamily: "Manrope",
            fontSize: 52,
            letterSpacing: "-.04em",
          }}
        >
          About DALMA
        </h1>

        <p
          className="muted"
          style={{
            fontSize: 17,
            lineHeight: 1.8,
          }}
        >
          DALMA is a financial editorial interface focused on clear market
          context, analysis and trading education.
        </p>
      </div>
    </div>
  );
}
