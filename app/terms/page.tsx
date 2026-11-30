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
          Terms of Service
        </h1>

        <p
          className="muted"
          style={{
            fontSize: 17,
            lineHeight: 1.8,
          }}
        >
          This frontend prototype is provided for demonstration. Production
          legal terms should be reviewed before launch.
        </p>
      </div>
    </div>
  );
}
