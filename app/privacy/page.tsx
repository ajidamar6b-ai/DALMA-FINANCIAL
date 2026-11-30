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
          Privacy Policy
        </h1>

        <p
          className="muted"
          style={{
            fontSize: 17,
            lineHeight: 1.8,
          }}
        >
          This prototype does not collect or store account data. Production
          privacy controls should be finalized before deployment.
        </p>
      </div>
    </div>
  );
}
